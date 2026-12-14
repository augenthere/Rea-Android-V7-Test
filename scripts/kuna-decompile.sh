#!/usr/bin/env bash
# Kuna headless decompiler wrapper for Android
# Usage: bash kuna-decompile.sh <binary> [output.txt] [--timeout SECONDS]
#
# Kuna is an agent-first decompiler written in Rust, based on Ghidra.
# It is 42x faster than Ghidra with 41x less CPU time and 44x less memory.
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
KUNA_HOME="/data/local/tmp/androidharness-scratch/kuna/kuna-aarch64-linux"

# Check if Kuna is installed
if [[ ! -f "$KUNA_HOME/kuna" ]] && [[ ! -f "$KUNA_HOME/bin/kuna" ]]; then
    echo "ERROR: Kuna not found at $KUNA_HOME" >&2
    echo "  Install with: bash setup-v7.sh kuna" >&2
    echo "  Or download from: https://github.com/Noelo-Lab/kuna/releases" >&2
    exit 1
fi

# Find the binary
KUNA_BIN=""
if [[ -f "$KUNA_HOME/bin/kuna" ]]; then
    KUNA_BIN="$KUNA_HOME/bin/kuna"
elif [[ -f "$KUNA_HOME/kuna" ]]; then
    KUNA_BIN="$KUNA_HOME/kuna"
fi

export KUNA_HOME
export PATH="$KUNA_HOME/bin:$PATH"

if [ -z "${1:-}" ]; then
    echo "Usage: bash kuna-decompile.sh <binary> [output.txt] [--timeout SECONDS]"
echo "Version: 7.0.0"
    exit 1
fi

BINARY="${1:-}"
OUTPUT="${2:-}"

if [[ -z "$BINARY" ]]; then
    echo "Usage: bash kuna-decompile.sh <binary> [output.txt] [--timeout SECONDS]"
    exit 1
fi

[ -f "$BINARY" ] || { echo "ERROR: Binary not found: $BINARY" >&2; exit 1; }

BASENAME="$(basename "$BINARY")"
OUTPUT="${OUTPUT:-${BASENAME}_kuna_decompiled.txt}"

echo "=== Kuna decompilation: $BASENAME ==="
"$KUNA_BIN" decompile "$BINARY" -o "$OUTPUT" 2>&1 || {
    echo "Kuna decompilation failed, falling back to rizin..." >&2
    bash "$ROOT/ghidra-decompile.sh" "$BINARY" "$OUTPUT" 2>&1
}
echo "Output: $OUTPUT"
