#!/usr/bin/env bash
# REA Android V7 — Post-Decompile Automation Chain
# Usage: bash post-decompile-chain.sh <decompiled_file> <output_dir>
# Runs: symbol-recovery → vuln-scan → crypto-extract → callgraph
# Designed for agent execution — no interactive prompts.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WS="$ROOT/.."
EXTRAS="$WS/rea-android-ultimate/rea-repo/extras/scripts"

DECOMPILED="$1"
OUTDIR="$2"

if [[ -z "$DECOMPILED" || ! -f "$DECOMPILED" ]]; then
    echo "Usage: bash post-decompile-chain.sh <decompiled.txt> <output_dir>"
    exit 1
fi

if [[ -z "$OUTDIR" ]]; then
    OUTDIR="./chain_output"
fi
mkdir -p "$OUTDIR"

BASENAME=$(basename "$DECOMPILED")
BASENAME_NOEXT="${BASENAME%.*}"

echo -e "\n=== REA V7 Post-Decompile Chain ==="
echo "Input:  $DECOMPILED"
echo "Output: $OUTDIR"
echo ""

CHAIN_STAGE=0
mark_stage() {
    CHAIN_STAGE=$((CHAIN_STAGE + 1))
    echo -e "\n--- Chain Stage $CHAIN_STAGE: $1 ---"
}

# ── Stage 1: Symbol Recovery ──
mark_stage "Symbol Recovery"
SYM_OUT="$OUTDIR/${BASENAME_NOEXT}_symbols.json"
python3 "$ROOT/symbol-recovery.py" "$DECOMPILED" "$SYM_OUT" 2>&1 || true
if [[ -f "$SYM_OUT" ]]; then
    echo "Symbol recovery complete: $SYM_OUT"
else
    echo "Symbol recovery: no output (tool may need tuning)"
fi

# ── Stage 2: Vulnerability Scan ──
mark_stage "Vulnerability Scan"
VULN_OUT="$OUTDIR/${BASENAME_NOEXT}_vulns.json"
python3 "$ROOT/vuln-scan.py" "$DECOMPILED" "$VULN_OUT" 2>&1 || true
if [[ -f "$VULN_OUT" ]]; then
    VULN_COUNT=$(python3 -c "import json; d=json.load(open('$VULN_OUT')); print(len(d.get('findings',[])))" 2>/dev/null || echo 0)
    echo "Vulnerability scan complete: $VULN_COUNT findings → $VULN_OUT"
else
    echo "Vulnerability scan: no output"
fi

# ── Stage 3: Crypto/Secret Extraction ──
mark_stage "Crypto & Secret Extraction"
CRYPTO_OUT="$OUTDIR/${BASENAME_NOEXT}_crypto.json"
python3 "$ROOT/crypto-extract.py" "$DECOMPILED" "$CRYPTO_OUT" 2>&1 || true
if [[ -f "$CRYPTO_OUT" ]]; then
    CRYPTO_COUNT=$(python3 -c "import json; d=json.load(open('$CRYPTO_OUT')); print(len(d))" 2>/dev/null || echo 0)
    echo "Crypto extraction complete: $CRYPTO_COUNT findings → $CRYPTO_OUT"
else
    echo "Crypto extraction: no output"
fi

# ── Stage 4: Call Graph ──
mark_stage "Call Graph Generation"
CALLGRAPH_OUT="$OUTDIR/${BASENAME_NOEXT}_callgraph.html"
python3 "$ROOT/callgraph.py" "$DECOMPILED" "$CALLGRAPH_OUT" 2>&1 || true
if [[ -f "$CALLGRAPH_OUT" ]]; then
    echo "Call graph generated: $CALLGRAPH_OUT"
else
    echo "Call graph: no output"
fi

# ── Chain Summary ──
echo -e "\n=== Chain Complete ==="
echo "Output files in: $OUTDIR"
ls -la "$OUTDIR" 2>/dev/null || true
echo ""
