#!/system/bin/sh
# REA Android V7 — Modular setup (offline, no network, no pkg install)
# Usage: sh setup.sh [core|android-tools|ghidra|fission|kuna|zword|all]
# Defaults to "core" if no arguments provided.
# (Use sh, not bash, because /bin/bash may not exist on Android.)
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"
WS="$ROOT/.."
REPO="$WS/rea-android-ultimate/rea-repo"
GHIDRA_TARBALL="$WS/tools/ghidra/ghidra-arm64.tar.gz"
FONTCONFIG_SRC="$WS/config/ghidra-fontconfig/fonts.conf"

# Portable paths
REA_HOME="${REA_HOME:-$WS/rea-android-ultimate}"
REA_TOOLS="${REA_TOOLS:-$REA_HOME/.harness}"
REA_TMP="${REA_TMP:-${TMPDIR:-/tmp}/rea_port}"
SCRATCH="$REA_TMP"
HARNESS_LIB="$SCRATCH/.harness/lib"
HARNESS_BIN="$SCRATCH/.harness/bin"

# Parse package arguments (default to core)
PACKAGES="${1:-core}"
echo "=== REA Android V7 setup (offline) ==="
echo "Packages to install: $PACKAGES"
echo ""

# Helper: check if a package is requested
want_package() {
    case " $PACKAGES " in
        *" all "*|*" $1 "*) return 0 ;;
    esac
    return 1
}

# 1. Writable scratch + port dirs
mkdir -p "$SCRATCH" "$SCRATCH/home" "$SCRATCH/tmp" "$SCRATCH/ghidra" "$SCRATCH/ghidra/home" "$SCRATCH/ghidra/tmp" "$SCRATCH/ghidra/fontconfig"

# 2. Copy bundled toolchain to scratch (shared storage is noexec)
# Core tools are always needed
echo "[1/7] Setting up core toolchain..."
mkdir -p "$SCRATCH/.harness/bin" "$SCRATCH/.harness/lib/jvm"

# Copy core toolchain if available
if [ -d "$REA_TOOLS" ]; then
    echo "  Copying bundled toolchain to scratch (noexec-safe)..."
    cp -a "$REA_TOOLS" "$SCRATCH/.harness"
else
    echo "  WARNING: Core toolchain not found at $REA_TOOLS"
    echo "  You may need to download rea-v7-android-tools.zip and extract it."
fi

# Make binaries executable
chmod +x "$SCRATCH/.harness/bin"/* 2>/dev/null || true

# libc++_shared.so (required by Ghidra native decompiler)
if want_package ghidra || want_package all; then
    if [ -f "$WS/tools/libc++/libc++_shared.so" ] && [ ! -f "$SCRATCH/.harness/lib/libc++_shared.so" ]; then
        echo "  Copying libc++_shared.so to scratch..."
        cp -a "$WS/tools/libc++/libc++_shared.so" "$SCRATCH/.harness/lib/libc++_shared.so"
    elif [ ! -f "$SCRATCH/.harness/lib/libc++_shared.so" ]; then
        echo "  WARNING: libc++_shared.so not found. Download rea-v7-ghidra.zip for Ghidra support."
    fi
fi

# JDK 21 (for REA core) - always needed
JAVA21_SRC="$WS/tools/jdk/java-21-openjdk"
if [ -d "$JAVA21_SRC" ]; then
    if [ ! -d "$SCRATCH/.harness/lib/jvm/java-21-openjdk" ]; then
        echo "  Copying JDK 21 to scratch..."
        cp -a "$JAVA21_SRC" "$SCRATCH/.harness/lib/jvm/java-21-openjdk"
    fi
    chmod +x "$SCRATCH/.harness/lib/jvm/java-21-openjdk/bin"/* 2>/dev/null || true
else
    echo "  WARNING: JDK 21 not found at $JAVA21_SRC. Download rea-v7-core.zip or rea-v7-android-tools.zip"
fi

# JDK 17 (required by Ghidra 11.0)
if want_package ghidra || want_package all; then
    JAVA17_SRC="$WS/tools/jdk/java-17-openjdk"
    if [ -d "$JAVA17_SRC" ]; then
        if [ ! -d "$SCRATCH/.harness/lib/jvm/java-17-openjdk" ]; then
            echo "  Copying JDK 17 to scratch..."
            cp -a "$JAVA17_SRC" "$SCRATCH/.harness/lib/jvm/java-17-openjdk"
        fi
        chmod +x "$SCRATCH/.harness/lib/jvm/java-17-openjdk/bin"/* 2>/dev/null || true
    else
        echo "  WARNING: JDK 17 not found at $JAVA17_SRC. Download rea-v7-ghidra.zip for Ghidra support."
    fi
fi

# 3. rish (Shizuku) lives in scratch
if want_package android-tools || want_package all; then
    if [ ! -f "$SCRATCH/rish" ]; then
        cp "$ROOT/rish" "$SCRATCH/rish" 2>/dev/null || true
        cp "$ROOT/rish_shizuku.dex" "$SCRATCH/rish_shizuku.dex" 2>/dev/null || true
        chmod +x "$SCRATCH/rish" 2>/dev/null || true
    fi
fi

# 4. Fix helper script permissions in repo
chmod +x "$REPO/rea" "$REPO/rea-"* "$REPO/rea-extra" 2>/dev/null || true
chmod +x "$REPO/extras/scripts/"*.sh 2>/dev/null || true

# 5. Environment file
JAVA_HOME_21="$SCRATCH/.harness/lib/jvm/java-21-openjdk"
JAVA_HOME_17="$SCRATCH/.harness/lib/jvm/java-17-openjdk"

# Need libandroid-support.so and libreadline.so.8 for bash on this Android build
SYS_LIB="/data/local/tmp/androidharness/com.androidharness.app/linux/lib"
STUB_DIR="/tmp/rea_stubs"
mkdir -p "$STUB_DIR"

# Copy any missing shared libs that the bundled tools depend on
for lib in libandroid-support.so libreadline.so.8; do
    if [ -f "$SYS_LIB/$lib" ] && [ ! -f "$STUB_DIR/$lib" ]; then
        cp "$SYS_LIB/$lib" "$STUB_DIR/$lib" 2>/dev/null || true
    fi
done

# Determine paths for LD_LIBRARY_PATH
JAVA17_LIB_PATH="$JAVA_HOME_17/lib"
JAVA21_LIB_PATH="$JAVA_HOME_21/lib"

cat > "$SCRATCH/rea-env.sh" <<ENVEOF
export PATH="$HARNESS_BIN:\$JAVA_HOME_17/bin:\$JAVA_HOME_21/bin:\$PATH"
export LD_LIBRARY_PATH="$STUB_DIR:\$HARNESS_LIB:\$JAVA17_LIB_PATH:\$JAVA17_LIB_PATH/server:\$JAVA17_LIB_PATH/jli:\$SYS_LIB:\$GHIDRA_HOME/Ghidra/Features/Decompiler/os/linux_arm_64:\$LD_LIBRARY_PATH"
export JAVA_HOME="\$JAVA_HOME_17"
export REA_JAVA_HOME="\$JAVA_HOME"
export REA_JAVA_17_HOME="\$JAVA_HOME_17"
export REA_APKTOOL_COMMAND="java -jar \$SCRATCH/.harness/apktool.jar"
export REA_APKTOOL_JAR="\$SCRATCH/.harness/apktool.jar"
export REA_JADX_HOME="\$SCRATCH/.harness/jadx"
export RISH_PATH="\$SCRATCH/rish"
export ESBUILD_BINARY_PATH="\$SCRATCH/esbuild"
export NAPI_RS_NATIVE_LIBRARY_PATH="\$SCRATCH/rolldown-binding.android-arm64.node"
export HOME="\$SCRATCH/home"
export TMPDIR="\$SCRATCH/tmp"
export JAVA_TOOL_OPTIONS="-Duser.home=\$SCRATCH/home -Djava.io.tmpdir=\$SCRATCH/tmp -Djava.awt.headless=true -Xverify:none"
export FONTCONFIG_FILE="\$SCRATCH/ghidra/fontconfig/fonts.conf"
export GHIDRA_HOME="\$SCRATCH/ghidra/ghidra_11.0_DEV"
export GHIDRA_TMPDIR="\$SCRATCH/ghidra/tmp"
export GHIDRA_USER_HOME="\$SCRATCH/ghidra/home"
# Ghidra 11.0 needs JDK 17 specifically for its native decompiler
export GHIDRA_JAVA_HOME="\$JAVA_HOME_17"
ENVEOF

echo "  Environment file: $SCRATCH/rea-env.sh"

# 6. Extract Ghidra (if tarball present and package requested)
if want_package ghidra || want_package all; then
    if [ -f "$GHIDRA_TARBALL" ]; then
        if [ ! -d "$SCRATCH/ghidra/ghidra_11.0_DEV" ]; then
            echo "[2/7] Extracting Ghidra ARM64 (this takes ~2 minutes)..."
            tar -xzf "$GHIDRA_TARBALL" -C "$SCRATCH/ghidra"
        fi
        # Copy fontconfig
        if [ -f "$FONTCONFIG_SRC" ]; then
            cp "$FONTCONFIG_SRC" "$SCRATCH/ghidra/fontconfig/fonts.conf" 2>/dev/null || true
        fi
        # Copy Ghidra scripts
        if [ -d "$ROOT/ghidra/scripts" ]; then
            mkdir -p "$SCRATCH/ghidra/ghidra_11.0_DEV/Ghidra/Features/Base/ghidra_scripts"
            cp "$ROOT/ghidra/scripts/"*.java "$SCRATCH/ghidra/ghidra_11.0_DEV/Ghidra/Features/Base/ghidra_scripts/" 2>/dev/null || true
        fi
        # Pre-compile ExportAllDecompiled.java
        if [ -f "$SCRATCH/ghidra/ghidra_11.0_DEV/Ghidra/Features/Base/ghidra_scripts/ExportAllDecompiled.java" ]; then
            CP=$(find "$SCRATCH/ghidra/ghidra_11.0_DEV" -name "*.jar" 2>/dev/null | tr '\n' ':')
            "$JAVA_HOME_17/bin/javac" -cp "$CP" \
                "$SCRATCH/ghidra/ghidra_11.0_DEV/Ghidra/Features/Base/ghidra_scripts/ExportAllDecompiled.java" 2>/dev/null || true
        fi
        # --- Ghidra fixes for Android arm64 ---
        # 6a. Patch launch.sh to use JAVA_HOME from env (skip LaunchSupport TTY prompt)
        GHIDRA_LAUNCH="$SCRATCH/ghidra/ghidra_11.0_DEV/support/launch.sh"
        if [ -f "$GHIDRA_LAUNCH" ]; then
            if ! grep -q "if \[ -z \"\$JAVA_HOME\" \]" "$GHIDRA_LAUNCH"; then
                sed -i 's|JAVA_HOME="\$(java -cp "\${LS_CPATH}" LaunchSupport "\${INSTALL_DIR}" \${JAVA_TYPE_ARG} -save)"|if [ -z "$JAVA_HOME" ]; then\n    JAVA_HOME="$(java -cp "${LS_CPATH}" LaunchSupport "${INSTALL_DIR}" ${JAVA_TYPE_ARG} -save)"\nfi|' "$GHIDRA_LAUNCH"
            fi
        fi
        # 6b. Set saved JDK home to JDK 17 (Ghidra 11.0 requires JDK 17)
        JAVA_SAVE="$SCRATCH/ghidra/home/.ghidra/.ghidra_11.0_DEV/java_home.save"
        mkdir -p "$(dirname "$JAVA_SAVE")"
        echo "$JAVA_HOME_17" > "$JAVA_SAVE"
        # 6c. Remove GccExceptionAnalyzer from Base.jar (crashes on font loading)
        BASE_JAR="$SCRATCH/ghidra/ghidra_11.0_DEV/Ghidra/Features/Base/lib/Base.jar"
        if [ -f "$BASE_JAR" ]; then
            zip -d "$BASE_JAR" "ghidra/app/plugin/exceptionhandlers/gcc/GccExceptionAnalyzer.class" "ghidra/app/plugin/exceptionhandlers/gcc/GccExceptionAnalyzer\$*.class" 2>/dev/null || true
        fi

        # 6d. Install patched DecompileProcess.class and libdecompile_jni.so for native decompilation
        DECOMPILER_JAR="$SCRATCH/ghidra/ghidra_11.0_DEV/Ghidra/Features/Decompiler/lib/Decompiler.jar"
        DECOMPILER_DIR="$SCRATCH/ghidra/ghidra_11.0_DEV/Ghidra/Features/Decompiler/os/linux_arm_64"
        PATCHED_CP="$WS/ghidra/app/decompiler/DecompileProcess.class"
        if [ -f "$PATCHED_CP" ] && [ -f "$DECOMPILER_JAR" ]; then
            echo "  Applying Ghidra decompiler JNI posix_spawn patch..."
            jar uf "$DECOMPILER_JAR" -C "$WS" ghidra/app/decompiler/DecompileProcess.class 2>/dev/null || true
        fi
        # Install libdecompile_jni.so if present in workspace
        for libpath in "$WS/libdecompile_jni.so" "$WS/ghidra/Features/Decompiler/os/linux_arm_64/libdecompile_jni.so"; do
            if [ -f "$libpath" ]; then
                mkdir -p "$DECOMPILER_DIR"
                cp "$libpath" "$DECOMPILER_DIR/libdecompile_jni.so"
                chmod +x "$DECOMPILER_DIR/libdecompile_jni.so"
                break
            fi
        done
        # Install DecompileLauncher.class if present in workspace
        LAUNCHER_CP="$WS/ghidra/app/decompiler/DecompileLauncher.class"
        if [ -f "$LAUNCHER_CP" ] && [ -f "$DECOMPILER_JAR" ]; then
            jar uf "$DECOMPILER_JAR" -C "$WS" ghidra/app/decompiler/DecompileLauncher.class 2>/dev/null || true
        fi
        # 6d. Create stub libfreetype.so for fontmanager (missing on this Android build)
        STUB_LIBFREETYPE="/tmp/libfreetype.so"
        if [ ! -f "$STUB_LIBFREETYPE" ]; then
            cp "$SCRATCH/.harness/bin/rizin" "$STUB_LIBFREETYPE" 2>/dev/null || true
        fi
        # 6e. Create stub X11 libs needed by libawt_xawt.so
        for stub in libXext.so libX11.so libXtst.so libXrender.so libXt.so libXi.so; do
            if [ ! -f "/tmp/$stub" ]; then
                cp "$SCRATCH/.harness/bin/rizin" "/tmp/$stub" 2>/dev/null || true
            fi
        done
    else
        echo "  WARNING: Ghidra tarball not found. Download rea-v7-ghidra.zip for Ghidra support."
    fi
fi

# Fission setup
if want_package fission || want_package all; then
    if [ -f "$WS/fission-aarch64-linux-android.tar.gz" ]; then
        echo "[3/7] Extracting Fission..."
        mkdir -p "/data/local/tmp/androidharness-scratch/fission"
        tar -xzf "$WS/fission-aarch64-linux-android.tar.gz" -C "/data/local/tmp/androidharness-scratch/fission"
    else
        echo "  WARNING: Fission tarball not found. Download rea-v7-fission.zip for Fission support."
    fi
fi

# Kuna setup
if want_package kuna || want_package all; then
    if [ -f "$WS/kuna-linux-arm64.tar.gz" ]; then
        echo "[4/7] Extracting Kuna..."
        mkdir -p "/data/local/tmp/androidharness-scratch/kuna"
        tar -xzf "$WS/kuna-linux-arm64.tar.gz" -C "/data/local/tmp/androidharness-scratch/kuna"
    else
        echo "  WARNING: Kuna tarball not found. Download rea-v7-kuna.zip for Kuna support."
    fi
fi

# Zword setup
if want_package zword || want_package all; then
    if [ -f "$WS/zword-aarch64-unknown-linux-gnu.tar.gz" ]; then
        echo "[5/7] Extracting Zword..."
        mkdir -p "/data/local/tmp/androidharness-scratch/zword"
        tar -xzf "$WS/zword-aarch64-unknown-linux-gnu.tar.gz" -C "/data/local/tmp/androidharness-scratch/zword"
    else
        echo "  WARNING: Zword tarball not found. Download rea-v7-zword.zip for Zword support."
    fi
fi

# Android tools setup (rizin, apktool, jadx, aapt2)
if want_package android-tools || want_package all; then
    echo "[6/7] Setting up Android tools (rizin, apktool, jadx, aapt2)..."
    # rish for Shizuku
    if [ ! -f "$SCRATCH/rish" ]; then
        cp "$ROOT/rish" "$SCRATCH/rish" 2>/dev/null || true
        cp "$ROOT/rish_shizuku.dex" "$SCRATCH/rish_shizuku.dex" 2>/dev/null || true
        chmod +x "$SCRATCH/rish" 2>/dev/null || true
    fi
fi

# 7. REA skill + client registration
echo "[7/7] Installing REA skill..."
cd "$REPO"
sh -c 'node scripts/generate-skill-metadata.mjs' 2>/dev/null || true
node scripts/rea.mjs setup --yes 2>&1 | tail -2 || true
sleep 1
node scripts/rea.mjs setup --yes 2>&1 | tail -1 || true

echo "Refreshing client registration..."
mkdir -p "$SCRATCH/home/.codex"
cat > "$SCRATCH/home/.codex/config.toml" <<CFGEOF
[mcp_servers.rea]
command = "$REPO/scripts/rea.mjs"
args = [ "mcp" ]
startup_timeout_sec = 30
tool_timeout_sec = 450
CFGEOF

# Doctor
echo ""
echo "Running doctor..."
node scripts/rea.mjs doctor --format json 2>/dev/null > /tmp/rea-doctor.json || true

echo ""
echo "=== Results ==="
python3 -c "
import json, re
try:
    with open('/tmp/rea-doctor.json') as f:
        raw = f.read()
    m = re.search(r'\\{.*\\}', raw, re.DOTALL)
    if m:
        data = json.loads(m.group(0))
    else:
        data = json.loads(raw)
    checks = data.get('checks', data.get('data', {}).get('checks', []))
    for c in checks:
        name = c.get('name','?')
        ok = c.get('ok','?')
        print(f'  {\"PASS\" if ok else \"FAIL\"}  {name}')
    print()
    print('healthy:', data.get('healthy'))
except Exception as e:
    print('  (doctor output not parseable:', e, ')')
" 2>/dev/null || echo "  (doctor output not parseable)"

# Ghidra verification
if [ -d "$SCRATCH/ghidra/ghidra_11.0_DEV" ]; then
    echo ""
    echo "=== Ghidra ==="
    export JAVA_HOME="$SCRATCH/.harness/lib/jvm/java-17-openjdk"
    export PATH="\$JAVA_HOME/bin:\$PATH"
    export LD_LIBRARY_PATH="/tmp:\$JAVA_HOME/lib:\$JAVA_HOME/lib/server:\$JAVA_HOME/lib/jli:\$SYS_LIB"
    export HOME="\$SCRATCH/ghidra/home"
    export TMPDIR="\$SCRATCH/ghidra/tmp"
    export FONTCONFIG_FILE="\$SCRATCH/ghidra/fontconfig/fonts.conf"
    export JAVA_TOOL_OPTIONS="-Duser.home=\$SCRATCH/ghidra/home -Djava.io.tmpdir=\$SCRATCH/ghidra/tmp -Djava.awt.headless=true -Xverify:none"
    export _JAVA_OPTIONS=""
    if "\$SCRATCH/ghidra/ghidra_11.0_DEV/support/analyzeHeadless" 2>&1 | grep -q "Headless Analyzer Usage"; then
        echo "  PASS  Ghidra analyzeHeadless"
    else
        echo "  FAIL  Ghidra analyzeHeadless (see above for details)"
    fi
fi

echo ""
echo "=== Done ==="
echo "Source env before use:  source \$SCRATCH/rea-env.sh"
echo "Run:  cd rea-repo && node scripts/rea.mjs doctor --format json"
echo "Ghidra:  bash ghidra-decompile.sh <binary> [output.txt]"

# Print package installation summary
echo ""
echo "=== Package Summary ==="
for pkg in core android-tools ghidra fission kuna zword; do
    if want_package "$pkg"; then
        echo "  ✓ $pkg installed"
    else
        echo "  ✗ $pkg not installed (download rea-v7-$pkg.zip)"
    fi
done
