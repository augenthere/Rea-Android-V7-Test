#!/system/bin/sh
# REA Android V7 — Modular setup (offline, no network, no pkg install)
# Usage: sh setup.sh [core|android-tools|ghidra|fission|kuna|zword|all]
# Defaults to "core" if no arguments provided.
# (Use sh, not bash, because /bin/bash may not exist on Android.)
set -eu

ROOT="$(cd "$(dirname "$0")" && pwd)"
WS="$(cd "$ROOT/.." && pwd)"
REPO="$WS/rea-android-ultimate/rea-repo"
GHIDRA_TARBALL="$WS/ghidra/ghidra-arm64.tar.gz"
FONTCONFIG_SRC="$WS/ghidra/fontconfig/fonts.conf"

# Portable paths
REA_HOME="${REA_HOME:-$WS/rea-android-ultimate}"
# .harness may be at rea-android-ultimate/.harness (source tree) or not present (zip).
# Also check workspace root and tools/ for extracted package files.
if [ -d "$REA_HOME/.harness" ]; then
    REA_TOOLS="${REA_TOOLS:-$REA_HOME/.harness}"
elif [ -d "$WS/.harness" ]; then
    REA_TOOLS="${REA_TOOLS:-$WS/.harness}"
else
    REA_TOOLS="${REA_TOOLS:-$REA_HOME/.harness}"
fi
# Use the shell-accessible scratch path (not app-UID path)
REA_TMP="/data/local/tmp/androidharness/com.androidharness.app/linux/tmp/rea_port"
SCRATCH="$REA_TMP"
SCRATCH_ALT="${REA_SCRATCH_ALT:-/data/local/tmp/androidharness-scratch}"
HARNESS_LIB="$SCRATCH/.harness/lib"
HARNESS_BIN="$SCRATCH/.harness/bin"

SYS_LIB="/data/local/tmp/androidharness/com.androidharness.app/linux/lib"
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
mkdir -p "$SCRATCH/.harness" "$SCRATCH/.harness/bin" "$SCRATCH/.harness/lib" "$SCRATCH/.harness/lib/jvm"

# 2. Copy/merge bundled toolchain to scratch (shared storage is noexec)
# Always merge to handle re-runs after adding new packages.
if [ -d "$REA_TOOLS" ]; then
  echo "[1/7] Copying/merging bundled toolchain to scratch (noexec-safe)..."
  mkdir -p "$SCRATCH/.harness"
  cp -a "$REA_TOOLS"/* "$SCRATCH/.harness/" 2>/dev/null || true
fi
if [ ! -d "$SCRATCH/.harness" ]; then
  echo "[1/7] No bundled toolchain found; relying on extracted package files."
fi
mkdir -p "$SCRATCH/.harness/lib" 2>/dev/null || true
# Copy libandroid-shmem.so if available (required by OpenJDK on Android)
for shmem_src in "$WS/rea-android-ultimate/.harness/lib/libandroid-shmem.so" "$WS/.harness/lib/libandroid-shmem.so" "$WS/tools/lib/libandroid-shmem.so"; do
    if [ -f "$shmem_src" ] && [ ! -f "$SCRATCH/.harness/lib/libandroid-shmem.so" ]; then
        cp -a "$shmem_src" "$SCRATCH/.harness/lib/libandroid-shmem.so" 2>/dev/null || true
        break
    fi
done
# Copy libandroid-spawn.so if available (required by OpenJDK on Android)
for spawn_src in "$WS/rea-android-ultimate/.harness/lib/libandroid-spawn.so" "$WS/.harness/lib/libandroid-spawn.so" "$WS/tools/lib/libandroid-spawn.so"; do
    if [ -f "$spawn_src" ] && [ ! -f "$SCRATCH/.harness/lib/libandroid-spawn.so" ]; then
        cp -a "$spawn_src" "$SCRATCH/.harness/lib/libandroid-spawn.so" 2>/dev/null || true
        break
    fi
done
chmod +x "$SCRATCH/.harness/bin"/* 2>/dev/null || true
chmod +x "$SCRATCH/.harness/lib/jvm/java-21-openjdk/bin"/* 2>/dev/null || true
find "$SCRATCH/.harness/lib/jvm/java-21-openjdk/bin" -type f -exec chmod +x {} \; 2>/dev/null || true
# libc++_shared.so (required by Ghidra native decompiler)
if [ -f "$WS/tools/libc++/libc++_shared.so" ] && [ ! -f "$SCRATCH/.harness/lib/libc++_shared.so" ]; then
  echo "  Copying libc++_shared.so to scratch..."
  cp -a "$WS/tools/libc++/libc++_shared.so" "$SCRATCH/.harness/lib/libc++_shared.so"
fi

# JDK 21 (required by REA core). Prefer the JDK already copied with the
# toolchain; fall back to the nested tools/jdk layout used by source trees.
JAVA21_SRC="$SCRATCH/.harness/lib/jvm/java-21-openjdk"
if [ ! -d "$JAVA21_SRC" ]; then
    for candidate in "$WS/tools/jdk/java-21-openjdk/java-21-openjdk" "$WS/tools/jdk/java-21-openjdk"; do
        if [ -d "$candidate" ]; then
            JAVA21_SRC="$candidate"
            break
        fi
    done
fi
if [ -d "$JAVA21_SRC" ]; then
    if [ ! -d "$SCRATCH/.harness/lib/jvm/java-21-openjdk" ]; then
        echo "  Copying JDK 21 to scratch..."
        cp -a "$JAVA21_SRC" "$SCRATCH/.harness/lib/jvm/java-21-openjdk"
    fi
    chmod +x "$SCRATCH/.harness/lib/jvm/java-21-openjdk/bin"/* 2>/dev/null || true
    find "$SCRATCH/.harness/lib/jvm/java-21-openjdk/bin" -type f -exec chmod +x {} \; 2>/dev/null || true
else
    echo "  WARNING: JDK 21 not found."
    echo "    Fix: Run setup from a complete V7 archive or extract android-tools into $WS."
fi

# JDK 17 (required by Ghidra 11.0)
if want_package ghidra || want_package all; then
    JAVA17_SRC="$SCRATCH/.harness/lib/jvm/java-17-openjdk"
    if [ ! -d "$JAVA17_SRC" ]; then
        for candidate in "$WS/tools/jdk/java-17-openjdk/java-17-openjdk" "$WS/tools/jdk/java-17-openjdk"; do
            if [ -d "$candidate" ]; then
                JAVA17_SRC="$candidate"
                break
            fi
        done
    fi
    if [ -d "$JAVA17_SRC" ]; then
        if [ ! -d "$SCRATCH/.harness/lib/jvm/java-17-openjdk" ]; then
            echo "  Copying JDK 17 to scratch..."
            cp -a "$JAVA17_SRC" "$SCRATCH/.harness/lib/jvm/java-17-openjdk"
        fi
        chmod +x "$SCRATCH/.harness/lib/jvm/java-17-openjdk/bin"/* 2>/dev/null || true
    else
        echo "  WARNING: JDK 17 not found."
        echo "    Fix: Run setup from a complete V7 archive or extract the ghidra package into $WS."
    fi
fi
JAVA_HOME_17="$SCRATCH/.harness/lib/jvm/java-17-openjdk"

# 3. rish (Shizuku) lives in scratch; it is part of core
if want_package core || want_package all; then
    if [ ! -f "$SCRATCH/rish" ]; then
        for rish_src in "$WS/rea-android-ultimate/rish" "$WS/rish"; do
            if [ -f "$rish_src" ]; then
                cp "$rish_src" "$SCRATCH/rish" 2>/dev/null && break
            fi
        done
        for dex_src in "$WS/rea-android-ultimate/rish_shizuku.dex" "$WS/rish_shizuku.dex"; do
            if [ -f "$dex_src" ]; then
                cp "$dex_src" "$SCRATCH/rish_shizuku.dex" 2>/dev/null && break
            fi
        done
        chmod +x "$SCRATCH/rish" 2>/dev/null || true
    fi
fi

# 4. Android tools (apktool, jadx, rizin, aapt2) - part of android-tools package
if want_package android-tools || want_package all; then
    echo "  Copying Android tools to scratch..."
    mkdir -p "$SCRATCH/.harness/bin"
    cp -a "$REA_HOME/.harness/apktool.jar" "$SCRATCH/.harness/apktool.jar" 2>/dev/null || true
    cp -a "$REA_HOME/.harness/jadx" "$SCRATCH/.harness/jadx" 2>/dev/null || true
    cp -a "$REA_HOME/.harness/bin/rizin" "$SCRATCH/.harness/bin/rizin" 2>/dev/null || true
    cp -a "$REA_HOME/.harness/bin/aapt2" "$SCRATCH/.harness/bin/aapt2" 2>/dev/null || true
    # Copy rizin native libs
    cp -a "$REA_HOME/.harness/lib"/librz_*.so "$SCRATCH/.harness/lib/" 2>/dev/null || true
    # Copy aapt2 native libs
    cp -a "$REA_HOME/.harness/lib"/libfmt.so "$SCRATCH/.harness/lib/" 2>/dev/null || true
    cp -a "$REA_HOME/.harness/lib"/libprotobuf.so "$SCRATCH/.harness/lib/" 2>/dev/null || true
    cp -a "$REA_HOME/.harness/lib"/libabsl_*.so "$SCRATCH/.harness/lib/" 2>/dev/null || true
    chmod +x "$SCRATCH/.harness/bin/aapt2" 2>/dev/null || true
    chmod +x "$SCRATCH/.harness/bin/rizin" 2>/dev/null || true

    # The jadx wrapper uses the bundled jadx jar
    cat > "$SCRATCH/.harness/bin/jadx" <<'JADXEOF'
#!/bin/sh
SCRATCH="${SCRATCH:-/data/local/tmp/androidharness/com.androidharness.app/linux/tmp/rea_port}"
JAVA_HOME="${JAVA_HOME:-$SCRATCH/.harness/lib/jvm/java-17-openjdk}"
exec "$JAVA_HOME/bin/java" -jar "$SCRATCH/.harness/jadx/lib/jadx-headless-mcp-0.7.1-all.jar" "$@"
JADXEOF
    chmod +x "$SCRATCH/.harness/bin/jadx" 2>/dev/null || true
fi

# Extract optional package tarballs if requested and not already extracted
mkdir -p "$SCRATCH_ALT"
# Ghidra tarball
if want_package ghidra || want_package all; then
    if [ ! -d "$SCRATCH/ghidra/ghidra_11.0_DEV" ] && [ -f "$WS/ghidra/ghidra-arm64.tar.gz" ]; then
        echo "  Extracting Ghidra tarball..."
        tar xzf "$WS/ghidra/ghidra-arm64.tar.gz" -C "$SCRATCH/ghidra/" 2>/dev/null || true
        # Copy Ghidra fontconfig
        if [ -f "$WS/ghidra/fontconfig/fonts.conf" ]; then
            mkdir -p "$SCRATCH/ghidra/fontconfig"
            cp -a "$WS/ghidra/fontconfig/fonts.conf" "$SCRATCH/ghidra/fontconfig/fonts.conf" 2>/dev/null || true
        fi
    fi
fi
# Fission tarball
if want_package fission || want_package all; then
    if [ ! -d "$SCRATCH_ALT/fission-aarch64-linux-android" ] && [ -f "$WS/fission-aarch64-linux-android.tar.gz" ]; then
        echo "  Extracting Fission tarball..."
        tar xzf "$WS/fission-aarch64-linux-android.tar.gz" -C "$SCRATCH_ALT/" 2>/dev/null || true
    fi
fi
# Kuna tarball
if want_package kuna || want_package all; then
    if [ ! -d "$SCRATCH_ALT/kuna-v1.1019-linux-arm64" ] && [ -f "$WS/kuna-linux-arm64.tar.gz" ]; then
        echo "  Extracting Kuna tarball..."
        tar xzf "$WS/kuna-linux-arm64.tar.gz" -C "$SCRATCH_ALT/" 2>/dev/null || true
    fi
fi
# Zword tarball
if want_package zword || want_package all; then
    if [ ! -d "$SCRATCH_ALT/zword-v0.2.2-aarch64-unknown-linux-gnu" ] && [ -f "$WS/zword-aarch64-unknown-linux-gnu.tar.gz" ]; then
        echo "  Extracting Zword tarball..."
        tar xzf "$WS/zword-aarch64-unknown-linux-gnu.tar.gz" -C "$SCRATCH_ALT/" 2>/dev/null || true
    fi
fi

# 7. REA skill + client registration
echo "[7/7] Installing REA skill..."
export HOME="$SCRATCH/home"
export TMPDIR="$SCRATCH/tmp"
cd "$REPO"
if [ -d "$REPO/node_modules" ]; then
    sh -c 'node scripts/generate-skill-metadata.mjs' 2>/dev/null || true
    node scripts/rea.mjs setup --yes 2>&1 | tail -2 || true
else
    echo "  (skipping skill setup - run 'npm ci --no-bin-links --ignore-scripts' first)"
    echo "  Then run: cd rea-repo && node scripts/rea.mjs setup --yes"
fi

echo "Refreshing client registration..."
mkdir -p "$SCRATCH/home/.codex"
cat > "$SCRATCH/home/.codex/config.toml" <<CFGEOF
[mcp_servers.rea]
command = "$REPO/scripts/rea.mjs"
args = [ "mcp" ]
startup_timeout_sec = 30
tool_timeout_sec = 450
CFGEOF

# Generate the runtime environment used by every REA command. The shell library
# must stay first so Termux binaries can resolve libandroid-support, while rizin
# and the scratch toolchain remain on PATH.
cat > "$SCRATCH/rea-env.sh" <<ENVEOF
export PATH="$SCRATCH/.harness/bin:$SCRATCH/.harness/lib/jvm/java-17-openjdk/bin:$SCRATCH/.harness/lib/jvm/java-21-openjdk/bin:/data/local/tmp/androidharness/com.androidharness.app/linux/bin:\$PATH"
export LD_LIBRARY_PATH="/data/local/tmp/androidharness/com.androidharness.app/linux/lib:$SCRATCH/.harness/lib:$SCRATCH/ghidra/ghidra_11.0_DEV/Ghidra/Features/Decompiler/os/linux_arm_64:/data/user/0/com.androidharness.app/files/linux/lib:$SYS_LIB"
export JAVA_HOME="$SCRATCH/.harness/lib/jvm/java-17-openjdk"
export REA_JAVA_HOME="\$JAVA_HOME"
export REA_JAVA_17_HOME="$SCRATCH/.harness/lib/jvm/java-17-openjdk"
export REA_APKTOOL_COMMAND="java -jar $SCRATCH/.harness/apktool.jar"
export REA_APKTOOL_JAR="$SCRATCH/.harness/apktool.jar"
export REA_JADX_HOME="$SCRATCH/.harness/jadx"
export GHIDRA_HOME="$SCRATCH/ghidra/ghidra_11.0_DEV"
export GHIDRA_TMPDIR="$SCRATCH/ghidra/tmp"
export GHIDRA_USER_HOME="$SCRATCH/ghidra/home"
export FONTCONFIG_FILE="$SCRATCH/ghidra/fontconfig/fonts.conf"
export HOME="$SCRATCH/home"
export TMPDIR="$SCRATCH/tmp"
export SCRATCH="$SCRATCH"
ENVEOF
chmod +x "$SCRATCH/rea-env.sh"

# Doctor (run manually after npm ci)
echo ""
echo "=== Setup Complete ==="
echo "Next steps:"
echo "  1. cd rea-android-ultimate/rea-repo"
echo "  2. npm ci --no-bin-links --ignore-scripts"
echo "  3. cd ../.."
echo "  4. source /data/local/tmp/androidharness/com.androidharness.app/linux/tmp/rea_port/rea-env.sh"
echo "  5. node rea-android-ultimate/rea-repo/scripts/rea.mjs doctor --format json"

# Ghidra verification
if [ -d "$SCRATCH/ghidra/ghidra_11.0_DEV" ]; then
    echo ""
    echo "=== Ghidra ==="
    export JAVA_HOME="$SCRATCH/.harness/lib/jvm/java-17-openjdk"
    export PATH="$JAVA_HOME_17/bin:$PATH"
    export LD_LIBRARY_PATH="$JAVA_HOME_17/lib:$JAVA_HOME_17/lib/server:$JAVA_HOME_17/lib/jli:$SYS_LIB"
    export HOME="$SCRATCH/ghidra/home"
    export TMPDIR="$SCRATCH/ghidra/tmp"
    export FONTCONFIG_FILE="$SCRATCH/ghidra/fontconfig/fonts.conf"
    export JAVA_TOOL_OPTIONS="-Duser.home=$SCRATCH/ghidra/home -Djava.io.tmpdir=$SCRATCH/ghidra/tmp -Djava.awt.headless=true -Xverify:none"
    export _JAVA_OPTIONS=""
    if "$SCRATCH/ghidra/ghidra_11.0_DEV/support/analyzeHeadless" 2>&1 | grep -q "Headless Analyzer Usage"; then
        echo "  PASS  Ghidra analyzeHeadless"
    else
        echo "  FAIL  Ghidra analyzeHeadless"
        "$SCRATCH/ghidra/ghidra_11.0_DEV/support/analyzeHeadless" 2>&1 | head -20
    fi
fi

echo ""
echo "=== Done ==="
echo "Source env before use:  source $SCRATCH/rea-env.sh"
echo "Run:  cd rea-repo && node scripts/rea.mjs doctor --format json"
echo "Ghidra:  bash ghidra-decompile.sh <binary> [output.txt]"

# Print package installation summary with guidance.
# A package counts as installed only when its runtime artifact is present.
package_installed() {
    case "$1" in
        core)         [ -f "$REPO/scripts/rea.mjs" ] && [ -d "$REPO/dist" ] ;;
        android-tools) [ -f "$SCRATCH/.harness/apktool.jar" ] && [ -x "$SCRATCH/.harness/bin/rizin" ] && [ -f "$SCRATCH/.harness/jadx/lib/jadx-headless-mcp-0.7.1-all.jar" ] ;;
        ghidra)       [ -d "$SCRATCH/ghidra/ghidra_11.0_DEV" ] && [ -f "$SCRATCH/ghidra/ghidra_11.0_DEV/support/analyzeHeadless" ] ;;
        fission)      [ -x "$SCRATCH_ALT/fission-android/fission-aarch64-linux-android/bin/fission_cli" ] ;;
        kuna)         [ -f "$SCRATCH_ALT/kuna/kuna-v1.1019-linux-arm64/kuna" ] || [ -f "$SCRATCH_ALT/kuna/kuna-v1.1019-linux-arm64/bin/kuna" ] ;;
        zword)        [ -x "$SCRATCH_ALT/zword/zword-v0.2.2-aarch64-unknown-linux-gnu/zword" ] || [ -x "$SCRATCH_ALT/zword/zword-v0.2.2-aarch64-unknown-linux-gnu/bin/zword" ] ;;
    esac
}

echo ""
echo "=== Package Summary ==="
for pkg in core android-tools ghidra fission kuna zword; do
    if ! want_package "$pkg"; then
        echo "  ✗ $pkg not installed (download rea-v7-$pkg.zip from GitHub Releases)"
        continue
    fi
    if package_installed "$pkg"; then
        echo "  ✓ $pkg installed"
    else
        echo "  ✗ $pkg not installed (download rea-v7-$pkg.zip from GitHub Releases)"
    fi
done

# Guidance for common missing features
echo ""
echo "=== Next Steps ==="
if ! want_package android-tools; then
    echo "  • For APK analysis (JADX, rizin, aapt2):  sh setup-v7.sh android-tools"
fi
if ! want_package ghidra; then
    echo "  • For native C decompilation (Ghidra):   sh setup-v7.sh ghidra"
fi
if ! want_package fission && ! want_package kuna && ! want_package zword; then
    echo "  • For firmware/ELF analysis:             sh setup-v7.sh fission kuna zword"
fi
if [ ! -d "$REPO/dist" ]; then
    echo "  • To build REA CLI from source:          cd rea-repo && npm ci --no-bin-links && npm run build:cached"
fi
echo ""
echo "See README.md for full documentation."
