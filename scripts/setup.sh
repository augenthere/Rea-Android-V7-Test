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

# 2. Copy bundled toolchain to scratch (shared storage is noexec)
if [ ! -d "$SCRATCH/.harness" ]; then
  echo "[1/7] Copying bundled toolchain to scratch (noexec-safe)..."
  cp -a "$REA_TOOLS" "$SCRATCH/.harness"
fi
chmod +x "$SCRATCH/.harness/bin"/* 2>/dev/null || true
chmod +x "$SCRATCH/.harness/lib/jvm/java-21-openjdk/bin"/* 2>/dev/null || true
find "$SCRATCH/.harness/lib/jvm/java-21-openjdk/bin" -type f -exec chmod +x {} \; 2>/dev/null || true
# libc++_shared.so (required by Ghidra native decompiler)
if [ -f "$WS/tools/libc++/libc++_shared.so" ] && [ ! -f "$SCRATCH/.harness/lib/libc++_shared.so" ]; then
  echo "  Copying libc++_shared.so to scratch..."
  cp -a "$WS/tools/libc++/libc++_shared.so" "$SCRATCH/.harness/lib/libc++_shared.so"
fi

# JDK 21 (required by REA core)
JAVA21_SRC="$WS/tools/jdk/java-21-openjdk"
if [ -d "$JAVA21_SRC" ]; then
    if [ ! -d "$SCRATCH/.harness/lib/jvm/java-21-openjdk" ]; then
        echo "  Copying JDK 21 to scratch..."
        cp -a "$JAVA21_SRC" "$SCRATCH/.harness/lib/jvm/java-21-openjdk"
    fi
    chmod +x "$SCRATCH/.harness/lib/jvm/java-21-openjdk/bin"/* 2>/dev/null || true
    find "$SCRATCH/.harness/lib/jvm/java-21-openjdk/bin" -type f -exec chmod +x {} \; 2>/dev/null || true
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
JAVA_HOME_17="$SCRATCH/.harness/lib/jvm/java-17-openjdk"

# 3. rish (Shizuku) lives in scratch
if want_package android-tools || want_package all; then
    if [ ! -f "$SCRATCH/rish" ]; then
        cp "$ROOT/rish" "$SCRATCH/rish" 2>/dev/null || true
        cp "$ROOT/rish_shizuku.dex" "$SCRATCH/rish_shizuku.dex" 2>/dev/null || true
        chmod +x "$SCRATCH/rish" 2>/dev/null || true
    fi
    
    # Copy Android tools from repo to scratch
    echo "  Copying Android tools to scratch..."
    cp -a "$ROOT/.harness/apktool.jar" "$SCRATCH/.harness/apktool.jar" 2>/dev/null || true
    cp -a "$ROOT/.harness/jadx" "$SCRATCH/.harness/jadx" 2>/dev/null || true
    cp -a "$ROOT/.harness/bin/rizin" "$SCRATCH/.harness/bin/rizin" 2>/dev/null || true
    cp -a "$ROOT/.harness/bin/aapt2" "$SCRATCH/.harness/bin/aapt2" 2>/dev/null || true
    chmod +x "$SCRATCH/.harness/bin/aapt2" 2>/dev/null || true
    chmod +x "$SCRATCH/.harness/bin/rizin" 2>/dev/null || true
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
python3 /tmp/doctor_parser.py 2>/dev/null || echo "  (doctor output not parseable)"

# Ghidra verification
if [ -d "$SCRATCH/ghidra/ghidra_11.0_DEV" ]; then
    echo ""
    echo "=== Ghidra ==="
    export JAVA_HOME="$SCRATCH/.harness/lib/jvm/java-17-openjdk"
    export PATH="$JAVA_HOME_17/bin:$PATH"
    export LD_LIBRARY_PATH="/tmp:$JAVA_HOME_17/lib:$JAVA_HOME_17/lib/server:$JAVA_HOME_17/lib/jli:$SYS_LIB"
    export HOME="$SCRATCH/ghidra/home"
    export TMPDIR="$SCRATCH/ghidra/tmp"
    export FONTCONFIG_FILE="$SCRATCH/ghidra/fontconfig/fonts.conf"
    export JAVA_TOOL_OPTIONS="-Duser.home=$SCRATCH/ghidra/home -Djava.io.tmpdir=$SCRATCH/ghidra/tmp -Djava.awt.headless=true -Xverify:none"
    export _JAVA_OPTIONS=""
    if "$SCRATCH/ghidra/ghidra_11.0_DEV/support/analyzeHeadless" 2>&1 | grep -q "Headless Analyzer Usage"; then
        echo "  PASS  Ghidra analyzeHeadless"
    else
        echo "  FAIL  Ghidra analyzeHeadless (see above for details)"
    fi
fi

echo ""
echo "=== Done ==="
echo "Source env before use:  source $SCRATCH/rea-env.sh"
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
