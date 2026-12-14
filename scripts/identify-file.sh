#!/usr/bin/env bash
# REA Android V7 — File Identity & Tool Selector (Agent Mode)
# Usage: bash identify-file.sh <file> [--json] [--no-cache] [--no-fallback]
# Auto-detects file type, selects best available tool, runs it.
# If no tool is installed, prints download links.
# No interactive prompts — designed for agent execution.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WS="$ROOT/.."
SCRATCH="${REA_TMP:-/data/local/tmp/androidharness/com.androidharness.app/linux/tmp/rea_port}"
GITHUB_REPO="augenthere/Rea-Android"
REA_CACHE="${REA_CACHE:-$HOME/.rea_cache}"

# ── Parse flags ──
JSON_MODE=0
NO_CACHE=0
NO_FALLBACK=0
SKIP_CACHE=0
IDENTIFY_ONLY=0
TARGET=""

for arg in "$@"; do
    case "$arg" in
        --json) JSON_MODE=1 ;;
        --no-cache) NO_CACHE=1 ;;
        --no-fallback) NO_FALLBACK=1 ;;
        --skip-cache) SKIP_CACHE=1 ;;
        --identify-only) IDENTIFY_ONLY=1 ;;
        -*) echo "Unknown flag: $arg" >&2; exit 2 ;;
        *) TARGET="$arg" ;;
    esac
done

# ── Colours ──
C_RESET='\033[0m'
C_BOLD='\033[1m'
C_GREEN='\033[32m'
C_YELLOW='\033[33m'
C_RED='\033[31m'
C_CYAN='\033[36m'

# ── JSON accumulator ──
JSON_RESULT='{"file":null,"type":null,"size":null,"hash":null,"best_tool":null,"installed":[],"missing":[],"ran_tool":null,"output_dir":null,"downloads":[],"exit_code":null,"error":null,"cache_hit":null,"resumed":null}'

json_set() {
    local key="$1"; local val="$2"
    JSON_RESULT=$(echo "$JSON_RESULT" | python3 -c "
import json,sys
d=json.load(sys.stdin)
key = '$key'
val = $val
d[key] = val
print(json.dumps(d))
" 2>/dev/null || echo "$JSON_RESULT")
}

json_str_set() {
    local key="$1"; local val="$2"
    JSON_RESULT=$(echo "$JSON_RESULT" | python3 -c "
import json,sys
d=json.load(sys.stdin)
key = '$key'
val = '$val'
d[key] = val
print(json.dumps(d))
" 2>/dev/null || echo "$JSON_RESULT")
}

json_arr_append() {
    local key="$1"; local val="$2"
    JSON_RESULT=$(echo "$JSON_RESULT" | python3 -c "
import json,sys
d=json.load(sys.stdin)
key = '$key'
val = '$val'
if val not in d[key]:
    d[key].append(val)
print(json.dumps(d))
" 2>/dev/null || echo "$JSON_RESULT")
}

# ── Output ──
emit_json() {
    echo "$JSON_RESULT"
}

emit_text() {
    echo "$@"
}

# ── Tool availability checks ──
check_ghidra()  { [[ -d "$SCRATCH/ghidra/ghidra_11.0_DEV" ]] && echo "installed" || echo "missing"; }
check_fission() { [[ -f "/data/local/tmp/androidharness-scratch/fission/fission-aarch64-linux-android/bin/fission_cli" ]] && echo "installed" || echo "missing"; }
check_kuna()    { [[ -f "/data/local/tmp/androidharness-scratch/kuna/kuna-aarch64-linux/kuna" || -f "/data/local/tmp/androidharness-scratch/kuna/kuna-aarch64-linux/bin/kuna" ]] && echo "installed" || echo "missing"; }
check_zword()   { [[ -f "/data/local/tmp/androidharness-scratch/zword/zword-aarch64-linux/zword" || -f "/data/local/tmp/androidharness-scratch/zword/zword-aarch64-linux/bin/zword" ]] && echo "installed" || echo "missing"; }
check_rizin()   { command -v rizin >/dev/null 2>&1 && echo "installed" || echo "missing"; }
check_jadx()    { [[ -f "$WS/.harness/jadx/lib/jadx-headless-mcp-0.7.1-all.jar" ]] && echo "installed" || echo "missing"; }
check_apktool() { [[ -f "$WS/.harness/apktool.jar" ]] && echo "installed" || echo "missing"; }
check_aapt2()   { command -v aapt2 >/dev/null 2>&1 && echo "installed" || echo "missing"; }

# ── Dependency pre-checker ──
check_deps_ghidra() {
    local missing=()
    [[ -d "$SCRATCH/ghidra/ghidra_11.0_DEV" ]] || missing+=("ghidra")
    command -v java >/dev/null 2>&1 || missing+=("java")
    [[ -f "$SCRATCH/ghidra/fontconfig/fonts.conf" ]] || missing+=("ghidra-fontconfig")
    if [[ ${#missing[@]} -gt 0 ]]; then
        echo "missing:${missing[*]}"
    else
        echo "ok"
    fi
}

check_deps_fission() {
    [[ -f "/data/local/tmp/androidharness-scratch/fission/fission-aarch64-linux-android/bin/fission_cli" ]] && echo "ok" || echo "missing:fission_binary"
}

check_deps_kuna() {
    ( [[ -f "/data/local/tmp/androidharness-scratch/kuna/kuna-aarch64-linux/kuna" ]] || [[ -f "/data/local/tmp/androidharness-scratch/kuna/kuna-aarch64-linux/bin/kuna" ]] ) && echo "ok" || echo "missing:kuna_binary"
}

check_deps_zword() {
    ( [[ -f "/data/local/tmp/androidharness-scratch/zword/zword-aarch64-linux/zword" ]] || [[ -f "/data/local/tmp/androidharness-scratch/zword/zword-aarch64-linux/bin/zword" ]] ) && echo "ok" || echo "missing:zword_binary"
}

check_deps_rizin() {
    command -v rizin >/dev/null 2>&1 && echo "ok" || echo "missing:rizin"
}

check_deps_jadx() {
    [[ -f "$WS/.harness/jadx/lib/jadx-headless-mcp-0.7.1-all.jar" ]] && command -v java >/dev/null 2>&1 && echo "ok" || echo "missing:jadx_or_java"
}

check_deps_apktool() {
    [[ -f "$WS/.harness/apktool.jar" ]] && command -v java >/dev/null 2>&1 && echo "ok" || echo "missing:apktool_or_java"
}

check_deps_aapt2() {
    command -v aapt2 >/dev/null 2>&1 && echo "ok" || echo "missing:aapt2"
}

# ── File type detection ──
detect_file_type() {
    local target="$1"
    local magic
    magic=$(head -c 4 "$target" | xxd -p 2>/dev/null || echo "")

    if [[ "$magic" == "7f454c46" ]]; then
        local elf_class
        elf_class=$(head -c 5 "$target" | tail -c 1 | xxd -p)
        if [[ "$elf_class" == "01" ]]; then echo "elf32"; else echo "elf64"; fi
        return
    fi

    local dex_magic_hex
    dex_magic_hex=$(head -c 8 "$target" | xxd -p 2>/dev/null || echo "")
    # DEX magic: 64 65 78 0a 30 33 35 00 (dex\n035\0)
    if [[ "$dex_magic_hex" == "6465780a30333500"* ]] || [[ "$dex_magic_hex" == "6465780a30333600"* ]] || [[ "$dex_magic_hex" == "6465780a30333700"* ]]; then
        echo "dex"
        return
    fi

    if [[ "$magic" == "504b0304" ]]; then
        echo "apk"
        return
    fi

    if [[ "$magic" == "4d5a" ]]; then
        echo "pe"
        return
    fi

    local macho_magic
    macho_magic=$(head -c 4 "$target" | xxd -p)
    if [[ "$macho_magic" == "feedface" ]] || [[ "$macho_magic" == "feedfacf" ]] || [[ "$macho_magic" == "cafebabe" ]]; then
        echo "macho"
        return
    fi

    if file "$target" 2>/dev/null | grep -qi "text\|script\|json\|xml\|source"; then
        echo "text"
        return
    fi

    echo "unknown"
}

# ── Tool recommendations by file type ──
recommend_tools() {
    local file_type="$1"
    case "$file_type" in
        elf64|elf32) echo "ghidra|fission|kuna|zword|rizin" ;;
        apk) echo "jadx|apktool|aapt2|rizin" ;;
        dex) echo "jadx|apktool" ;;
        pe) echo "ghidra|rizin" ;;
        macho) echo "ghidra|rizin" ;;
        text) echo "rizin|vuln-scan" ;;
        *) echo "rizin" ;;
    esac
}

# ── GitHub release download URLs ──
get_download_url() {
    local tool="$1"
    case "$tool" in
        ghidra)    echo "https://github.com/$GITHUB_REPO/releases/download/v7.0.0/rea-v7-ghidra.zip" ;;
        fission)   echo "https://github.com/$GITHUB_REPO/releases/download/v7.0.0/rea-v7-fission.zip" ;;
        kuna)      echo "https://github.com/$GITHUB_REPO/releases/download/v7.0.0/rea-v7-kuna.zip" ;;
        zword)     echo "https://github.com/$GITHUB_REPO/releases/download/v7.0.0/rea-v7-zword.zip" ;;
        android-tools) echo "https://github.com/$GITHUB_REPO/releases/download/v7.0.0/rea-v7-android-tools.zip" ;;
        *)         echo "" ;;
    esac
}

# ── Smart output naming ──
# Returns: ./output/<basename>_<sha256_first8>_<timestamp>/
smart_outdir() {
    local target="$1"
    local tool="$2"
    local base
    base=$(basename "$target")
    local hash
    hash=$(sha256sum "$target" 2>/dev/null | cut -c1-8 || echo "00000000")
    local ts
    ts=$(date +%Y%m%d_%H%M%S)
    echo "./output/${base}_${tool}_${hash}_${ts}"
}

# ── Resume marker check ──
# Returns 0 if all stages done, 1 if resume needed, prints stage name to resume from
check_resume() {
    local outdir="$1"
    local stages=("identify" "decompile" "postprocess" "report")
    local resume_from=""
    for stage in "${stages[@]}"; do
        if [[ ! -f "$outdir/.stage_${stage}_done" ]]; then
            resume_from="$stage"
            return 1
        fi
    done
    return 0
}

mark_stage_done() {
    local outdir="$1"; local stage="$2"
    touch "$outdir/.stage_${stage}_done"
    echo "$(date -Iseconds) $stage completed" >> "$outdir/.resume_log" 2>/dev/null || true
}

# ── Cache layer ──
cache_check() {
    local target="$1"
    if [[ $NO_CACHE -eq 1 ]]; then return 1; fi
    python3 "$ROOT/analysis-cache.py" check "$target" >/dev/null 2>&1 && return 0 || return 1
}

cache_get() {
    local target="$1"
    python3 "$ROOT/analysis-cache.py" get "$target" 2>/dev/null || echo ""
}

cache_store() {
    local target="$1"; local outdir="$2"
    python3 "$ROOT/analysis-cache.py" store "$target" "$outdir" >/dev/null 2>&1 || true
}

# ── Run best tool with auto-fallback ──
run_best_tool_with_fallback() {
    local target="$1"; local file_type="$2"; local outdir="$3"
    local recommendations
    recommendations=$(recommend_tools "$file_type")
    IFS='|' read -ra tools <<< "$recommendations"

    local best_available=""
    local missing_tools=()

    for tool in "${tools[@]}"; do
        local status deps
        case "$tool" in
            ghidra)  status=$(check_ghidra); deps=$(check_deps_ghidra) ;;
            fission) status=$(check_fission); deps=$(check_deps_fission) ;;
            kuna)    status=$(check_kuna); deps=$(check_deps_kuna) ;;
            zword)   status=$(check_zword); deps=$(check_deps_zword) ;;
            rizin)   status=$(check_rizin); deps=$(check_deps_rizin) ;;
            jadx)    status=$(check_jadx); deps=$(check_deps_jadx) ;;
            apktool) status=$(check_apktool); deps=$(check_deps_apktool) ;;
            aapt2)   status=$(check_aapt2); deps=$(check_deps_aapt2) ;;
            *)       status="unknown"; deps="ok" ;;
        esac

        if [[ "$status" == "installed" && "$deps" == "ok" ]]; then
            best_available="$tool"
            json_arr_append "installed" "$tool"
        else
            missing_tools+=("$tool")
            json_arr_append "missing" "$tool"
        fi
    done

    json_str_set "best_tool" "$best_available"

    # ── Auto-run with fallback ──
    local ran_tool=""
    local ran_output=""

    if [[ -n "$best_available" ]]; then
        # Try tools in priority order until one succeeds
        for tool in "${tools[@]}"; do
            local status deps
            case "$tool" in
                ghidra)  status=$(check_ghidra); deps=$(check_deps_ghidra) ;;
                fission) status=$(check_fission); deps=$(check_deps_fission) ;;
                kuna)    status=$(check_kuna); deps=$(check_deps_kuna) ;;
                zword)   status=$(check_zword); deps=$(check_deps_zword) ;;
                rizin)   status=$(check_rizin); deps=$(check_deps_rizin) ;;
                jadx)    status=$(check_jadx); deps=$(check_deps_jadx) ;;
                apktool) status=$(check_apktool); deps=$(check_deps_apktool) ;;
                aapt2)   status=$(check_aapt2); deps=$(check_deps_aapt2) ;;
                *)       status="unknown"; deps="ok" ;;
            esac

            if [[ "$status" != "installed" || "$deps" != "ok" ]]; then
                if [[ "$NO_FALLBACK" -eq 1 ]]; then continue; fi
                continue
            fi

            if [[ $JSON_MODE -eq 0 ]]; then
                echo -e "${C_GREEN}[ACTION]${C_RESET} Trying $tool on $target"
            fi

            local tool_out=""
            case "$tool" in
                ghidra)
                    tool_out="${outdir}/${target%.*}_decompiled.txt"
                    bash "$ROOT/ghidra-decompile.sh" "$target" "$tool_out" 2>&1 || true
                    ;;
                fission)
                    tool_out="${outdir}/${target%.*}_fission.txt"
                    source /data/local/tmp/androidharness/com.androidharness.app/linux/tmp/rea_port/rea-env.sh 2>/dev/null || true
                    export FISSION_HOME="/data/local/tmp/androidharness-scratch/fission/fission-aarch64-linux-android"
                    export FISSION_RESOURCE_ROOT="$FISSION_HOME/share/fission"
                    "$FISSION_HOME/bin/fission_cli" --resource-root "$FISSION_RESOURCE_ROOT" decomp "$target" > "$tool_out" 2>&1 || true
                    ;;
                kuna)
                    tool_out="${outdir}/${target%.*}_kuna.txt"
                    bash "$ROOT/kuna-decompile.sh" "$target" > "$tool_out" 2>&1 || true
                    ;;
                zword)
                    tool_out="${outdir}/${target%.*}_zword.txt"
                    bash "$ROOT/zword-decompile.sh" "$target" > "$tool_out" 2>&1 || true
                    ;;
                rizin)
                    tool_out="${outdir}/${target%.*}_rizin.txt"
                    command -v rizin >/dev/null 2>&1 && rizin -q -i "$target" > "$tool_out" 2>&1 || true
                    ;;
                jadx)
                    tool_out="${outdir}/jadx"
                    java -jar "$WS/.harness/jadx/lib/jadx-headless-mcp-0.7.1-all.jar" -d "$tool_out" "$target" 2>&1 || true
                    ;;
                apktool)
                    tool_out="${outdir}/apktool"
                    java -jar "$WS/.harness/apktool.jar" d "$target" -o "$tool_out" 2>&1 || true
                    ;;
                aapt2)
                    tool_out="${outdir}/${target%.*}_aapt2.txt"
                    aapt2 dump badging "$target" > "$tool_out" 2>&1 || true
                    ;;
            esac

            # Check if output was produced
            if [[ -n "$tool_out" ]] && [[ -e "$tool_out" ]]; then
                local out_size
                out_size=$(wc -c < "$tool_out" 2>/dev/null || echo 0)
                if [[ "$out_size" -gt 0 ]]; then
                    ran_tool="$tool"
                    ran_output="$tool_out"
                    json_str_set "ran_tool" "$tool"
                    json_str_set "output_dir" "$outdir"
                    if [[ $JSON_MODE -eq 0 ]]; then
                        echo -e "${C_GREEN}[SUCCESS]${C_RESET} $tool produced output ($out_size bytes)"
                    fi
                    break
                else
                    if [[ $JSON_MODE -eq 0 ]]; then
                        echo -e "${C_YELLOW}[FALLBACK]${C_RESET} $tool produced empty output, trying next..."
                    fi
                fi
            else
                if [[ $JSON_MODE -eq 0 ]]; then
                    echo -e "${C_YELLOW}[FALLBACK]${C_RESET} $tool failed, trying next..."
                fi
            fi
        done
    fi

    # ── No tool worked ──
    if [[ -z "$ran_tool" && ${#missing_tools[@]} -gt 0 ]]; then
        if [[ $JSON_MODE -eq 0 ]]; then
            echo -e "${C_RED}${C_BOLD}No decompiler available for this file type.${C_RESET}"
            echo ""
            echo "Missing tools available for download:"
            for tool in "${missing_tools[@]}"; do
                local url
                url=$(get_download_url "$tool")
                if [[ -n "$url" ]]; then
                echo -e "  ${C_CYAN}$tool${C_RESET}"
                echo -e "    GitHub: $url"
                echo -e "    Install: bash setup-v7.sh $tool"
            fi
            done
            echo ""
            echo -e "Or install everything: ${C_BOLD}bash setup-v7.sh all${C_RESET}"
            echo ""
            echo -e "Remote fallback: ${C_BOLD}bash remote-analyze.sh $target <host>${C_RESET}"
        fi
        json_str_set "exit_code" "1"
        json_str_set "error" "no_decompiler_available"
        return 1
    fi

    return 0
}

# ── Main ──
main() {
    if [[ -z "$TARGET" ]]; then
        if [[ $JSON_MODE -eq 1 ]]; then
            echo '{"error":"no_file_specified","usage":"bash identify-file.sh <file> [--json] [--no-cache] [--no-fallback]"}'
        else
            echo "Usage: bash identify-file.sh <file> [--json] [--no-cache] [--no-fallback]"
            echo "Example: bash identify-file.sh app.apk"
            echo "Example: bash identify-file.sh libfoo.so --json"
        fi
        exit 2
    fi

    if [[ ! -f "$TARGET" ]]; then
        if [[ $JSON_MODE -eq 1 ]]; then
            echo "{\"error\":\"file_not_found\",\"file\":\"$TARGET\"}"
        else
            echo -e "${C_RED}[ERROR]${C_RESET} File not found: $TARGET"
        fi
        exit 1
    fi

    local ftype size hash
    ftype=$(detect_file_type "$TARGET")
    size=$(du -h "$TARGET" | cut -f1)
    hash=$(sha256sum "$TARGET" 2>/dev/null | cut -c1-12 || echo "000000000000")

    json_str_set "file" "$TARGET"
    json_str_set "type" "$ftype"
    json_str_set "size" "$size"
    json_str_set "hash" "$hash"

    if [[ $JSON_MODE -eq 0 ]]; then
        echo -e "${C_BOLD}${C_CYAN}=== REA Android V7 — File Identity & Tool Selector ===${C_RESET}"
        echo ""
        echo -e "Target: ${C_BOLD}$TARGET${C_RESET}"
        echo -e "Size:   $size"
        echo -e "Type:   ${C_BOLD}$ftype${C_RESET}"
        echo -e "Hash:   $hash"
        echo ""
    fi

    # ── Identify-only mode: just print type info and exit ──
    if [[ $IDENTIFY_ONLY -eq 1 ]]; then
        json_str_set "exit_code" "0"
        if [[ $JSON_MODE -eq 1 ]]; then emit_json; fi
        exit 0
    fi

    # ── Cache check ──
    local cache_hit=0
    local cached_dir=""
    if [[ $SKIP_CACHE -eq 0 ]]; then
        if cache_check "$TARGET"; then
            cache_hit=1
            cached_dir=$(cache_get "$TARGET")
            json_str_set "cache_hit" "true"
            if [[ $JSON_MODE -eq 0 ]]; then
                echo -e "${C_GREEN}[CACHE HIT]${C_RESET} Reusing previous analysis: $cached_dir"
            fi
            echo "$cached_dir"
            exit 0
        fi
    fi
    json_str_set "cache_hit" "false"

    # ── Smart output directory ──
    local outdir
    outdir=$(smart_outdir "$TARGET" "analysis")
    mkdir -p "$outdir"

    # ── Resume check ──
    local resume_needed=0
    local resume_from=""
    if check_resume "$outdir"; then
        if [[ $JSON_MODE -eq 0 ]]; then
            echo -e "${C_YELLOW}[RESUME]${C_RESET} All stages already complete in $outdir"
        fi
        json_str_set "resumed" "true"
        json_str_set "output_dir" "$outdir"
        json_str_set "exit_code" "0"
        if [[ $JSON_MODE -eq 1 ]]; then emit_json; fi
        exit 0
    fi
    json_str_set "resumed" "false"

    # ── Run tool selection + execution ──
    if ! run_best_tool_with_fallback "$TARGET" "$ftype" "$outdir"; then
        # Tool run failed or none available
        json_str_set "output_dir" "$outdir"
        if [[ $JSON_MODE -eq 1 ]]; then emit_json; fi
        exit 1
    fi

    mark_stage_done "$outdir" "decompile"

    # ── Post-decompile chain (Feature 3) ──
    if [[ -n "${ran_output:-}" ]] && [[ -f "$ran_output" ]]; then
        if [[ $JSON_MODE -eq 0 ]]; then
            echo ""
            echo -e "${C_BOLD}[CHAIN]${C_RESET} Running post-decompile automation chain..."
        fi
        bash "$ROOT/post-decompile-chain.sh" "$ran_output" "$outdir" 2>&1 || true
        mark_stage_done "$outdir" "postprocess"
    fi

    # ── Evidence report ──
    python3 "$ROOT/evidence-report.py" "$outdir" --title "REA Analysis: $(basename "$TARGET")" 2>&1 || true
    mark_stage_done "$outdir" "report"

    # ── Store in cache ──
    cache_store "$TARGET" "$outdir"

    json_str_set "output_dir" "$outdir"
    json_str_set "exit_code" "0"

    if [[ $JSON_MODE -eq 0 ]]; then
        echo ""
        echo -e "${C_GREEN}${C_BOLD}✅ Analysis complete.${C_RESET}"
        echo -e "Output: $outdir"
        echo -e "Cache: stored for future runs"
    fi

    if [[ $JSON_MODE -eq 1 ]]; then emit_json; fi
    exit 0
}

# Only run main when executed directly, not when sourced
if [[ "${BASH_SOURCE[0]}" == "${0}" ]]; then
    main "$@"
fi
