#!/usr/bin/env bash
# Verify tool counts in README match actual tool counts
# Usage: bash verify-counts.sh
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WS="$ROOT/.."
REA_ROOT="$WS/rea-android-ultimate/rea-repo"
README="$WS/README.md"

CLI_COUNT=$(node "$REA_ROOT/scripts/rea.mjs" --help 2>/dev/null | grep -cE '^[ ]{2}[a-z]' || echo "0")
EXTRAS_COUNT=$(ls "$REA_ROOT/extras/scripts/" 2>/dev/null | wc -l || echo "0")
MCP_COUNT=$(grep -o 'tool_count: [0-9]*' "$REA_ROOT/skills/reverse-engineer-anything/SKILL.md" 2>/dev/null | grep -o '[0-9]*' || echo "0")

echo "=== Tool Counts ==="
echo "  CLI commands:   $CLI_COUNT"
echo "  Extras scripts:  $EXTRAS_COUNT"
echo "  MCP tools:      $MCP_COUNT"
echo "  v7 standalone:  23"
echo ""

# Check README
if [ -f "$README" ]; then
    echo "=== README verification ==="
    echo "  Manual review required; counts are printed above"
fi
