#!/usr/bin/env bash
# Zword decompiler wrapper for Android
# Usage: bash zword-decompile.sh <binary> [output.txt] [--timeout SECONDS]
#
# Zword is a reverse engineering engine built for AI agents.
# It decompiles machine code to clean, typed C.
# 42x faster than Ghidra, 41x less CPU, 44x less memory.
set -euo pipefail
if [[ "${1:-}" == "--help" || "${1:-}" == "-h" ]]; then
    echo "Zword decompiler wrapper"
    echo ''
    echo 'Usage: bash zword-decompile.sh <binary> [output.txt] [--timeout SECONDS]'
    exit 0
fi

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WS="$ROOT/.."
GIBC="/data/local/tmp/androidharness-scratch/glibc-ubuntu/usr/lib/aarch64-linux-gnu"
GIBC_LD="$GIBC/ld-linux-aarch64.so.1"
GIBC_LIB="$GIBC"

# Check if Zword is installed
ZWORD_HOME="/data/local/tmp/androidharness-scratch/zword/zword-v0.2.2-aarch64-unknown-linux-gnu"
if [[ ! -f "$ZWORD_HOME/zword" ]] && [[ ! -f "$ZWORD_HOME/bin/zword" ]]; then
    echo "ERROR: Zword not found at $ZWORD_HOME" >&2
    echo "  Install with: bash setup-v7.sh zword" >&2
    echo "  Or download from: https://github.com/sai2fast/zword/releases" >&2
    exit 1
fi

# Find the binary
ZWORD_BIN=""
if [[ -f "$ZWORD_HOME/bin/zword" ]]; then
    ZWORD_BIN="$ZWORD_HOME/bin/zword"
elif [[ -f "$ZWORD_HOME/zword" ]]; then
    ZWORD_BIN="$ZWORD_HOME/zword"
fi

export ZWORD_HOME
export PATH="$ZWORD_HOME/bin:$PATH"

if [ -z "${1:-}" ]; then
    echo "Usage: bash zword-decompile.sh <binary> [output.txt] [--timeout SECONDS]"
echo "Version: 7.0.0"
    exit 1
fi

BINARY="${1:-}"
OUTPUT="${2:-}"

if [[ -z "$BINARY" ]]; then
    echo "Usage: bash zword-decompile.sh <binary> [output.txt] [--timeout SECONDS]"
    exit 1
fi

[ -f "$BINARY" ] || { echo "ERROR: Binary not found: $BINARY" >&2; exit 1; }

BASENAME="$(basename "$BINARY")"
OUTPUT="${OUTPUT:-${BASENAME}_zword_decompiled.txt}"

echo "=== Zword decompilation: $BASENAME ==="
STORE="/data/local/tmp/androidharness-scratch/zword-store"
rm -rf "$STORE" && mkdir -p "$STORE" && chmod 700 "$STORE"

# Sweep prepare
if ! LD_PRELOAD="/data/local/tmp/androidharness-scratch/linkat_shim.so" LD_LIBRARY_PATH="$GIBC" "$GIBC/ld-linux-aarch64.so.1" "$ZWORD_BIN" sweep-prepare "$BINARY" --store "$STORE" >/dev/null 2>&1; then
    echo "Zword decompilation failed." >&2
    exit 1
fi

# Get sweep ID
SWEEP=$(LD_PRELOAD="/data/local/tmp/androidharness-scratch/linkat_shim.so" LD_LIBRARY_PATH="$GIBC" "$GIBC/ld-linux-aarch64.so.1" "$ZWORD_BIN" sweep-prepare "$BINARY" --store "$STORE" 2>/dev/null | python3 -c 'import sys,json; print(json.load(sys.stdin).get("sweep_id",""))' 2>/dev/null) || {
    echo "Zword decompilation failed." >&2
    exit 1
}

# Sweep run (all candidates)
LD_PRELOAD="/data/local/tmp/androidharness-scratch/linkat_shim.so" LD_LIBRARY_PATH="$GIBC" "$GIBC/ld-linux-aarch64.so.1" "$ZWORD_BIN" sweep-run "$BINARY" "$SWEEP" --store "$STORE" --all >/dev/null 2>&1 || {
    echo "Zword decompilation failed." >&2
    exit 1
}

# Sweep export to output file
rm -f "$OUTPUT"
if ! LD_PRELOAD="/data/local/tmp/androidharness-scratch/linkat_shim.so" LD_LIBRARY_PATH="$GIBC" "$GIBC/ld-linux-aarch64.so.1" "$ZWORD_BIN" sweep-export "$BINARY" --store "$STORE" --output "$OUTPUT" >/dev/null 2>&1; then
    echo "Zword decompilation failed." >&2
    exit 1
fi
echo "Output: $OUTPUT"
