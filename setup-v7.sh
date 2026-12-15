#!/system/bin/sh
# REA Android V7 — Modular setup wrapper
# Usage: sh setup-v7.sh [core|android-tools|ghidra|fission|kuna|zword|all]
# Defaults to "core" if no arguments provided.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"
SCRIPT="$ROOT/scripts/setup.sh"

if [[ ! -f "$SCRIPT" ]]; then
    echo "ERROR: $SCRIPT not found. Are you running from the extracted REA-V7 root?" >&2
    exit 1
fi

# Default to core if no args
PACKAGES="${*:-core}"

echo "=== REA Android V7 Modular Setup ==="
echo "Requested packages: $PACKAGES"
echo ""

exec sh "$SCRIPT" "$PACKAGES"
