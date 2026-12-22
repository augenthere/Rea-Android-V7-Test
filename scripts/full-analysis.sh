#!/usr/bin/env bash
# Full multi-engine analysis pipeline: REA + Ghidra + rizin
# Usage: bash full-analysis.sh <apk_or_binary> [output_dir]
set -euo pipefail

if [[ "${1:-}" == "--help" || "${1:-}" == "-h" ]]; then
    echo "Usage: bash full-analysis.sh <apk_or_binary> [output_dir]"
echo "Version: 7.0.0"
    echo ""
    echo "Full multi-engine analysis pipeline: REA + Ghidra + rizin."
    exit 0
fi

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WS="$ROOT/.."

if [ -z "${1:-}" ]; then
    echo "Usage: bash full-analysis.sh <apk_or_binary> [output_dir]"
    exit 1
fi

TARGET="$1"
OUTDIR="${2:-./analysis_output}"

if [ ! -f "$TARGET" ]; then
    echo "Error: File not found: $TARGET"
    exit 1
fi

mkdir -p "$OUTDIR"

# Check file size
if [ -f "$TARGET" ]; then
    size=$(stat -c%s "$TARGET" 2>/dev/null || wc -c < "$TARGET")
    if [ "$size" -gt 104857600 ]; then
        echo "Warning: Large file ($size bytes). Analysis may take longer."
    fi
fi

# Source environment for tool paths
source "/data/local/tmp/androidharness/com.androidharness.app/linux/tmp/rea_port/rea-env.sh" 2>/dev/null || true

echo "========================================"
echo "  Full Analysis: $(basename "$TARGET")"
echo "========================================"
echo ""

# ── 1. REA Identification ────────────────────────────────────────────────────
echo "=== [1/5] REA Identify ==="
bash "$WS/scripts/rea7.sh" identify "$TARGET" 2>/dev/null || true
echo ""

# ── 2. Security Analysis ─────────────────────────────────────────────────────
echo "=== [2/5] Security Analysis ==="
EXTRAS="$WS/rea-android-ultimate/rea-repo/extras/scripts"
echo "-- lib-detect --"
python3 "$EXTRAS/lib-detect.py" "$TARGET" 2>/dev/null || echo "  (skipped)"
echo "-- secret-scan --"
python3 "$EXTRAS/secret-scan.py" "$TARGET" 2>/dev/null || echo "  (skipped)"
echo "-- manifest-check --"
python3 "$EXTRAS/manifest-check.py" "$TARGET" 2>/dev/null || echo "  (skipped)"
echo ""

# ── 3. Native Analysis (Ghidra + rizin) ───────────────────────────────────
echo "=== [3/5] Native Analysis (Ghidra + rizin) ==="
if file "$TARGET" 2>/dev/null | grep -qi "zip\|apk\|archive"; then
    LIBDIR="$OUTDIR/native_libs"
    mkdir -p "$LIBDIR"
    unzip -j "$TARGET" "lib/arm64-v8a/*.so" -d "$LIBDIR" 2>/dev/null || true
    unzip -j "$TARGET" "lib/armeabi-v7a/*.so" -d "$LIBDIR" 2>/dev/null || true
    echo "Extracted $(find "$LIBDIR" -name '*.so' | wc -l) native libs"
    
    for so in "$LIBDIR"/*.so; do
        [ -f "$so" ] || continue
        name=$(basename "$so" .so)
        echo ""
        echo "--- Analyzing: $name ---"
        
        # Ghidra decompile (with rizin fallback inside)
        bash "$WS/scripts/ghidra-decompile.sh" "$so" "$OUTDIR/${name}_decompiled.txt" 2>/dev/null || echo "  Ghidra failed"
        
        # rizin analysis
        if command -v rizin >/dev/null 2>&1; then
            echo "  Exports:"
            rizin -q -c "iE" "$so" 2>/dev/null | head -5 || true
            echo "  Imports:"
            rizin -q -c "ii" "$so" 2>/dev/null | head -10 || true
            echo "  Functions:"
            rizin -q -c "afl" "$so" 2>/dev/null | wc -l || true
        fi
    done
else
    # Direct binary
    name=$(basename "$TARGET")
    echo "Direct binary analysis: $name"
    bash "$WS/scripts/ghidra-decompile.sh" "$TARGET" "$OUTDIR/${name}_decompiled.txt" 2>/dev/null || echo "  Ghidra failed"
    if command -v rizin >/dev/null 2>&1; then
        echo "  Exports:"; rizin -q -c "iE" "$TARGET" 2>/dev/null | head -10 || true
        echo "  Imports:"; rizin -q -c "ii" "$TARGET" 2>/dev/null | head -15 || true
    fi
fi
echo ""

# ── 4. rizin Analysis ────────────────────────────────────────────────────────
echo "=== [4/5] rizin Analysis ==="
if command -v rizin >/dev/null 2>&1; then
    if file "$TARGET" 2>/dev/null | grep -qi "ELF\|shared object"; then
        echo "  Exports:"
        rizin -q -c "iE" "$TARGET" 2>/dev/null | head -10 || true
        echo "  Imports:"
        rizin -q -c "ii" "$TARGET" 2>/dev/null | head -15 || true
    elif [ -n "$LIBDIR" ] && [ -d "$LIBDIR" ]; then
        for so in "$LIBDIR"/*.so; do
            [ -f "$so" ] || continue
            echo "  Exports:"; rizin -q -c "iE" "$so" 2>/dev/null | head -10 || true
        done
    fi
else
    echo "  (rizin not available)"
fi
echo ""

# ── 5. Summary Report ────────────────────────────────────────────────────────
echo "=== [5/5] Summary ==="
echo "  Target: $(basename "$TARGET")"
echo "  Output: $OUTDIR/"
echo "  Files:"
ls -la "$OUTDIR"/ 2>/dev/null | tail -n +2 | while read line; do echo "    $line"; done
echo ""
echo "  Decompiled C files: $(find "$OUTDIR" -name "*_decompiled.txt" 2>/dev/null | wc -l)"
echo "  Native libs: $(find "$OUTDIR" -name "*.so" 2>/dev/null | wc -l)"
echo "========================================"
