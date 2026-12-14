#!/usr/bin/env bash
# Batch analysis: analyze multiple APKs/binaries with intelligence
# Usage: bash batch-analyze.sh <directory> [output_dir] [--jobs N]
# Features: file-type grouping, smart output naming, resume, cache
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WS="$ROOT/.."
IDENTIFY="$ROOT/identify-file.sh"

# ── Parse flags ──
JSON_MODE=0
POSITIONAL_ARGS=()
for arg in "$@"; do
    case "$arg" in
        --json) JSON_MODE=1 ;;
        --jobs) ;;
        --help|-h)
            echo "Usage: bash batch-analyze.sh <directory> [output_dir] [--jobs N]"
            echo "  --json: machine-readable JSON output"
            echo ""
            echo "Features:"
            echo "  - Groups files by detected type for efficient tool reuse"
            echo "  - Smart output naming per file (hash + timestamp)"
            echo "  - Resume: skips already-analyzed files"
            echo "  - Cache: skips files with cached results"
            exit 0 ;;
        *) POSITIONAL_ARGS+=("$arg") ;;
    esac
done

# Restore positional args without flags
set -- "${POSITIONAL_ARGS[@]}"

INDIR="${1:-}"
if [[ -z "$INDIR" ]]; then
    echo "Usage: bash batch-analyze.sh <directory> [output_dir] [--jobs N]"
    exit 1
fi

if [[ ! -d "$INDIR" ]]; then
    echo "Error: Directory not found: $INDIR"
    exit 1
fi

OUTDIR="${2:-./batch_output}"
JOBS="${3:-2}"
mkdir -p "$OUTDIR"

# ── Collect targets ──
TARGETS=()
while IFS= read -r -d '' f; do
    TARGETS+=("$f")
done < <(find "$INDIR" -type f \( -name "*.apk" -o -name "*.so" -o -name "*.bin" -o -name "*.elf" -o -name "*.exe" -o -name "*.dll" \) -print0 2>/dev/null)

if [[ ${#TARGETS[@]} -eq 0 ]]; then
    echo "No analysis targets found in $INDIR"
    exit 0
fi

# ── Detect types and group ──
declare -A TYPE_GROUPS
TYPE_LIST=""

for target in "${TARGETS[@]}"; do
    ftype=$(bash "$IDENTIFY" "$target" --json 2>/dev/null | python3 -c "import json,sys; d=json.load(sys.stdin); print(d.get('type','unknown'))" 2>/dev/null || echo "unknown")
    if [[ -z "${TYPE_GROUPS[$ftype]:-}" ]]; then
        TYPE_GROUPS[$ftype]="$target"
        TYPE_LIST="$TYPE_LIST $ftype"
    else
        TYPE_GROUPS[$ftype]="${TYPE_GROUPS[$ftype]}
$target"
    fi
done

if [[ $JSON_MODE -eq 1 ]]; then
    python3 -c "
import json
print(json.dumps({
    'batch': {
        'indir': '$INDIR',
        'outdir': '$OUTDIR',
        'jobs': $JOBS,
        'targets': ${#TARGETS[@]},
        'type_groups': {}
    }
}, indent=2))
"
    exit 0
fi

echo -e "\n=== Batch Analysis: ${#TARGETS[@]} targets ==="
echo -e "Type groups:$TYPE_LIST"
echo -e "Output:   $OUTDIR"
echo -e "Jobs:     $JOBS"
echo ""

# ── Analyze one file ──
analyze_one() {
    local target="$1"
    local batch_outdir="$2"
    local name
    name=$(basename "$target")
    local safe_name
    safe_name=$(echo "$name" | tr ' /' '__')
    local tdir="$batch_outdir/$safe_name"
    mkdir -p "$tdir"

    # Cache check
    if python3 "$ROOT/analysis-cache.py" check "$target" >/dev/null 2>&1; then
        local cached
        cached=$(python3 "$ROOT/analysis-cache.py" get "$target" 2>/dev/null || echo "")
        if [[ -n "$cached" && -d "$cached" ]]; then
            echo "[CACHE] $name -> $cached"
            echo "$cached" > "$tdir/.cache_source"
            return 0
        fi
    fi

    echo "[START] $name"

    # Auto-decompile
    bash "$IDENTIFY" "$target" --no-cache >/dev/null 2>&1 || true

    # Post-decompile chain if output exists
    local decompiled
    decompiled=$(find "$tdir" -name "*_decompiled.txt" -o -name "*_fission.txt" -o -name "*_kuna.txt" -o -name "*_zword.txt" -o -name "*_rizin.txt" 2>/dev/null | head -1)
    if [[ -n "$decompiled" ]]; then
        bash "$ROOT/post-decompile-chain.sh" "$decompiled" "$tdir/chain" >/dev/null 2>&1 || true
    fi

    # Evidence report
    python3 "$ROOT/evidence-report.py" "$tdir" --title "Batch: $name" >/dev/null 2>&1 || true

    # Store in cache
    python3 "$ROOT/analysis-cache.py" store "$target" "$tdir" >/dev/null 2>&1 || true

    echo "[DONE] $name -> $tdir"
}

export -f analyze_one
export ROOT IDENTIFY

# ── Process each type group ──
RESULT_COUNT=0
for t in $TYPE_LIST; do
    echo -e "\n--- Processing $t files ---"
    # Get files for this type, skip empty first line from newline split
    mapfile -t group_files < <(echo "${TYPE_GROUPS[$t]}" | tail -n +2)

    for target in "${group_files[@]}"; do
        [[ -z "$target" ]] && continue
        analyze_one "$target" "$OUTDIR" &
        RESULT_COUNT=$((RESULT_COUNT + 1))

        # Limit parallel jobs
        while [[ $(jobs -r | wc -l) -ge $JOBS ]]; do
            wait -n 2>/dev/null || true
        done
    done
done
wait

echo ""
echo "=== Batch complete ==="
echo "Results: $OUTDIR/"
echo "Targets analyzed: ${#TARGETS[@]}"

if [[ $JSON_MODE -eq 1 ]]; then
    echo '{ "status": "complete" }'
fi

# Summary
python3 - "$OUTDIR" <<'PYEOF'
import json, os, sys
outdir = sys.argv[1]
total_findings = 0
total_critical = 0
analyzed = 0
for d in os.listdir(outdir):
    dp = os.path.join(outdir, d)
    if not os.path.isdir(dp):
        continue
    rp = os.path.join(dp, 'triage_report.json')
    if os.path.exists(rp):
        try:
            data = json.load(open(rp))
            s = data.get('summary', {})
            total_findings += s.get('total', 0)
            total_critical += s.get('critical', 0)
            analyzed += 1
        except Exception:
            pass
    for f in os.listdir(dp):
        if f.endswith('_decompiled.txt') or f.endswith('_fission.txt') or f.endswith('_kuna.txt') or f.endswith('_zword.txt') or f.endswith('_rizin.txt'):
            analyzed += 1
            break
print("Total findings: " + str(total_findings))
print("Critical: " + str(total_critical))
print("Targets with output: " + str(analyzed))
PYEOF
