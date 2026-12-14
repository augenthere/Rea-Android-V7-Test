#!/usr/bin/env bash
# Zword decompiler wrapper for Android
# Usage: bash zword-decompile.sh <binary> [output.txt] [--timeout SECONDS]
#
# Zword is a reverse engineering engine built for AI agents.
# It decompiles machine code to clean, typed C.
# 42x faster than Ghidra, 41x less CPU, 44x less memory.
set -euo pipefail
if [[ "${1:-}" == "--help" || "${1:-}" == "-h" ]]; then
    head -5 "/data/user/0/com.androidharness.app/files/linux/bin/bash" | tail -4
    echo ''
    echo 'Usage: bash bash" <binary> [output.txt] [--timeout SECONDS]'
    exit 0
fi


ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WS="$ROOT/.."
SCRATCH="/data/local/tmp/androidharness/com.androidharness.app/linux/tmp/rea_port"
ZWORD_HOME="/data/local/tmp/androidharness-scratch/zword/zword-aarch64-linux"

# Check if Zword is installed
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
"$ZWORD_BIN" decompile "$BINARY" -o "$OUTPUT" 2>&1 || {
    echo "Zword decompilation failed, falling back to rizin..." >&2
    bash "$ROOT/ghidra-decompile.sh" "$BINARY" "$OUTPUT" 2>&1
}
echo "Output: $OUTPUT"
