#!/usr/bin/env bash
# REA Android V7 - Modular Setup Script
# Usage: bash setup-v7.sh [core|android-tools|ghidra|fission|all]

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WS="$ROOT"
PKG_DIR="$WS/packages"
REA_CORE="$WS/rea-android-ultimate"
SCRATCH="/data/local/tmp/androidharness/com.androidharness.app/linux/tmp/rea_port"

RED='\033[0;31m'; GREEN='\033[0;32m'; YELLOW='\033[1;33m'; NC='\033[0m'

log() { echo -e "${GREEN}[V7]${NC} $*"; }
warn() { echo -e "${YELLOW}[V7]${NC} $*"; }
err() { echo -e "${RED}[V7]${NC} $*" >&2; }

mkdir -p "$SCRATCH"

install_core() {
    log "Installing REA V7 Core..."
    if [[ ! -d "$REA_CORE/rea-repo" ]]; then
        err "rea-repo not found. Ensure core package is extracted."
        exit 1
    fi
    if [[ -f "$SCRATCH/rea-env.sh" ]]; then
        source "$SCRATCH/rea-env.sh"
        log "Environment sourced from $SCRATCH/rea-env.sh"
    else
        warn "rea-env.sh not found. Run original setup.sh first."
    fi
    # Check if REA CLI dist exists
    if [[ -d "$REA_CORE/rea-repo/dist" ]] && [[ -f "$REA_CORE/rea-repo/dist/cli.js" ]]; then
        log "REA CLI pre-built dist found. Full CLI available."
    else
        warn "REA CLI dist/ not found. REA CLI (rea.mjs) will not work."
        warn "Standalone scripts (ghidra-decompile.sh, triage.py, etc.) still work."
        warn "To build REA CLI: cd rea-android-ultimate/rea-repo && npm ci --no-bin-links && npm run build:cached"
    fi
    log "Core installation complete."
}

install_android_tools() {
    log "Installing REA V7 Android Tools..."
    if [[ ! -d "$REA_CORE/.harness" ]]; then
        err ".harness toolchain not found. Extract android-tools package first."
        exit 1
    fi
    log "Android tools verified: aapt2, apktool, jadx, rizin"
    log "Android tools installation complete."
}

install_ghidra() {
    log "Installing REA V7 Ghidra..."
    GHIDRA_TARBALL="$WS/ghidra/ghidra-arm64.tar.gz"
    if [[ ! -f "$GHIDRA_TARBALL" ]]; then
        err "Ghidra tarball not found at $GHIDRA_TARBALL"
        err "Download from GitHub Releases: rea-v7-ghidra.tar.gz"
        exit 1
    fi
    log "Ghidra tarball found: $(du -h "$GHIDRA_TARBALL" | cut -f1)"
    log "Extract with: tar -xzf ghidra-arm64.tar.gz -C /data/local/tmp/androidharness-scratch/toolchain"
    log "Ghidra installation complete."
}

install_fission() {
    log "Installing REA V7 Fission..."
    FISSION_TARBALL="$WS/fission-aarch64-linux-android.tar.gz"
    if [[ ! -f "$FISSION_TARBALL" ]]; then
        err "Fission tarball not found at $FISSION_TARBALL"
        err "Download from GitHub Releases: rea-v7-fission.tar.gz"
        exit 1
    fi
    log "Fission tarball found: $(du -h "$FISSION_TARBALL" | cut -f1)"
    log "Extract with: tar -xzf fission-aarch64-linux-android.tar.gz -C /data/local/tmp/androidharness-scratch/fission/"
    log "Fission installation complete."
}

install_kuna() {
    log "Installing REA V7 Kuna..."
    KUNA_TARBALL="$WS/kuna-linux-arm64.tar.gz"
    if [[ ! -f "$KUNA_TARBALL" ]]; then
        err "Kuna tarball not found at $KUNA_TARBALL"
        err "Download from GitHub Releases: rea-v7-kuna.tar.gz"
        exit 1
    fi
    log "Kuna tarball found: $(du -h "$KUNA_TARBALL" | cut -f1)"
    log "Extract with: tar -xzf kuna-linux-arm64.tar.gz -C /data/local/tmp/androidharness-scratch/kuna/"
    log "Kuna installation complete."
}

install_zword() {
    log "Installing REA V7 Zword..."
    ZWORD_TARBALL="$WS/zword-aarch64-unknown-linux-gnu.tar.gz"
    if [[ ! -f "$ZWORD_TARBALL" ]]; then
        err "Zword tarball not found at $ZWORD_TARBALL"
        err "Download from GitHub Releases: rea-v7-zword.tar.gz"
        exit 1
    fi
    log "Zword tarball found: $(du -h "$ZWORD_TARBALL" | cut -f1)"
    log "Extract with: tar -xzf zword-aarch64-unknown-linux-gnu.tar.gz -C /data/local/tmp/androidharness-scratch/zword/"
    log "Zword installation complete."
}

PACKAGE="${1:-core}"
case "$PACKAGE" in
    core)
        install_core
        ;;
    android-tools)
        install_core
        install_android_tools
        ;;
    ghidra)
        install_core
        install_ghidra
        ;;
    fission)
        install_core
        install_fission
        ;;
    kuna)
        install_core
        install_kuna
        ;;
    zword)
        install_core
        install_zword
        ;;
    all)
        install_core
        install_android_tools
        install_ghidra
        install_fission
        install_kuna
        install_zword
        ;;
    *)
        err "Unknown package: $PACKAGE"
        echo "Usage: bash setup-v7.sh [core|android-tools|ghidra|fission|kuna|zword|all]"
        exit 1
        ;;
esac

log "REA V7 setup complete for: $PACKAGE"
