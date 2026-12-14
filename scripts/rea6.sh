#!/usr/bin/env bash
# REA Android V7 — Unified launcher (standalone, no REA source changes)
# Usage: bash rea6.sh <command> [args]
# Chains REA + Ghidra + rizin + extras as needed
# Features: auto-fallback, cache, smart naming, deps checker, remote fallback,
#           resume markers, JSON mode, batch intelligence, status reporter
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WS="$ROOT/.."
REA="node $WS/rea-android-ultimate/rea-repo/scripts/rea.mjs"
EXTRAS="$WS/rea-android-ultimate/rea-repo/extras/scripts"
FISSION="$WS/rea-android-ultimate/rea-repo/scripts/fission.sh"
IDENTIFY="$ROOT/identify-file.sh"
CHAIN="$ROOT/post-decompile-chain.sh"

# Colours
C_RESET='\033[0m'
C_BOLD='\033[1m'
C_GREEN='\033[32m'
C_YELLOW='\033[33m'
C_RED='\033[31m'
C_CYAN='\033[36m'

# ── Parse global flags ──
JSON_MODE=0
REMAINING_ARGS=()
for arg in "$@"; do
    case "$arg" in
        --json) JSON_MODE=1 ;;
        *) REMAINING_ARGS+=("$arg") ;;
    esac
done

# Restore positional args without --json
set -- "${REMAINING_ARGS[@]}"

cmd="${1:-help}"; shift 2>/dev/null || true

if [[ "$cmd" == "--version" ]]; then
    if [[ $JSON_MODE -eq 1 ]]; then
        echo '{"name":"REA Android V7","version":"7.0.0","type":"unified_launcher"}'
    else
        echo "REA Android V7 — Unified launcher"
        echo "Version: 7.0.0"
    fi
    exit 0
fi

# ── JSON helper ──
json_emit() {
    echo "$1"
}

# ── Status Reporter (Feature 10) ──
cmd_status() {
    # Delegate to verify-env.sh for comprehensive environment verification
    # Pass --json if global JSON mode is enabled
    if [[ $JSON_MODE -eq 1 ]]; then
        bash "$ROOT/verify-env.sh" --json
    else
        bash "$ROOT/verify-env.sh"
    fi
}

# ── Auto-select best decompiler ──
select_best_tool() {
    local target="$1"
    local file_type
    file_type=$(bash "$IDENTIFY" "$target" --json 2>/dev/null | python3 -c "import json,sys; d=json.load(sys.stdin); print(d.get('type','unknown'))" 2>/dev/null || echo "unknown")

    case "$file_type" in
        elf64|elf32)
            for t in ghidra fission kuna zword rizin; do
                case "$t" in
                    ghidra)  [[ -d "$SCRATCH/ghidra/ghidra_11.0_DEV" ]] && echo "$t" && return 0 ;;
                    fission) [[ -f "/data/local/tmp/androidharness-scratch/fission/fission-aarch64-linux-android/bin/fission_cli" ]] && echo "$t" && return 0 ;;
                    kuna)    ( [[ -f "/data/local/tmp/androidharness-scratch/kuna/kuna-aarch64-linux/kuna" ]] || [[ -f "/data/local/tmp/androidharness-scratch/kuna/kuna-aarch64-linux/bin/kuna" ]] ) && echo "$t" && return 0 ;;
                    zword)   ( [[ -f "/data/local/tmp/androidharness-scratch/zword/zword-aarch64-linux/zword" ]] || [[ -f "/data/local/tmp/androidharness-scratch/zword/zword-aarch64-linux/bin/zword" ]] ) && echo "$t" && return 0 ;;
                    rizin)   command -v rizin >/dev/null 2>&1 && echo "$t" && return 0 ;;
                esac
            done
            ;;
        apk)
            for t in jadx apktool aapt2 rizin; do
                case "$t" in
                    jadx)    [[ -f "$WS/.harness/jadx/lib/jadx-headless-mcp-0.7.1-all.jar" ]] && echo "$t" && return 0 ;;
                    apktool) [[ -f "$WS/.harness/apktool.jar" ]] && echo "$t" && return 0 ;;
                    aapt2)   command -v aapt2 >/dev/null 2>&1 && echo "$t" && return 0 ;;
                    rizin)   command -v rizin >/dev/null 2>&1 && echo "$t" && return 0 ;;
                esac
            done
            ;;
        dex)
            for t in jadx apktool; do
                case "$t" in
                    jadx)    [[ -f "$WS/.harness/jadx/lib/jadx-headless-mcp-0.7.1-all.jar" ]] && echo "$t" && return 0 ;;
                    apktool) [[ -f "$WS/.harness/apktool.jar" ]] && echo "$t" && return 0 ;;
                esac
            done
            ;;
        pe|macho)
            for t in ghidra rizin; do
                case "$t" in
                    ghidra)  [[ -d "$SCRATCH/ghidra/ghidra_11.0_DEV" ]] && echo "$t" && return 0 ;;
                    rizin)   command -v rizin >/dev/null 2>&1 && echo "$t" && return 0 ;;
                esac
            done
            ;;
        text)
            command -v rizin >/dev/null 2>&1 && echo "rizin" && return 0
            ;;
        *)
            command -v rizin >/dev/null 2>&1 && echo "rizin" && return 0
            ;;
    esac
    echo ""
}

SCRATCH="${REA_TMP:-/data/local/tmp/androidharness/com.androidharness.app/linux/tmp/rea_port}"

case "$cmd" in
    analyze)
        # Auto-detect file type and route to best analyzer
        TARGET="${1:-}"
        OUTDIR="${2:-./output}"
        if [[ -z "$TARGET" ]]; then
            echo "Usage: bash rea6.sh analyze <apk|binary> [outdir]"
            exit 1
        fi

        # BLA detection (anti-BLA mode)
        if bash "$EXTRAS/bla-detect.sh" "$TARGET" 2>/dev/null | grep -qi "BLA_CANARY\|BLA_BUDGET\|BLA_SEAL"; then
            echo "⚠️  BLA hardening detected — enabling anti-BLA mode"
            export REA_ANTI_BLA=1
        fi

        # Cache check
        if python3 "$ROOT/analysis-cache.py" check "$TARGET" >/dev/null 2>&1; then
            local cached
            cached=$(python3 "$ROOT/analysis-cache.py" get "$TARGET" 2>/dev/null || echo "")
            echo -e "${C_GREEN}[CACHE HIT]${C_RESET} $TARGET -> $cached"
            exit 0
        fi

        # Auto-select best tool
        BEST=$(select_best_tool "$TARGET")
        if [[ -z "$BEST" ]]; then
            echo -e "${C_RED}No analysis tools available for this file type.${C_RESET}"
            echo "Install tools with: bash setup-v7.sh all"
            echo "Remote fallback: bash remote-analyze.sh $TARGET <host>"
            exit 1
        fi

        echo "🔍 Auto-detected: using $BEST for $TARGET"

        mkdir -p "$OUTDIR"

        case "$BEST" in
            jadx)
                echo "[1/3] JADX decompilation..."
                java -jar "$WS/.harness/jadx/lib/jadx-headless-mcp-0.7.1-all.jar" -d "$OUTDIR/jadx" "$TARGET" 2>/dev/null || true
                ;;
            apktool)
                echo "[1/3] APKTool decompilation..."
                java -jar "$WS/.harness/apktool.jar" d "$TARGET" -o "$OUTDIR/apktool" 2>/dev/null || true
                ;;
            ghidra|fission|kuna|zword|rizin)
                echo "[1/3] Native decompilation with $BEST..."
                bash "$ROOT/full-analysis.sh" "$TARGET" "$OUTDIR" 2>/dev/null || true
                ;;
            *)
                bash "$ROOT/full-analysis.sh" "$TARGET" "$OUTDIR" 2>/dev/null || true
                ;;
        esac

        echo ""
        echo "[2/3] Security scan..."
        python3 "$EXTRAS/lib-detect.py" "$TARGET" 2>/dev/null || true
        python3 "$EXTRAS/secret-scan.py" "$TARGET" 2>/dev/null || true
        python3 "$EXTRAS/manifest-check.py" "$TARGET" 2>/dev/null || true

        echo ""
        echo "[3/3] Evidence report..."
        python3 "$ROOT/evidence-report.py" "$OUTDIR" --title "REA Analysis: $(basename "$TARGET")" 2>/dev/null || true

        # Store in cache
        python3 "$ROOT/analysis-cache.py" store "$TARGET" "$OUTDIR" 2>/dev/null || true

        echo ""
        echo "✅ Analysis complete. Output: $OUTDIR"
        ;;
    decompile)
        # Decompile native binary — auto-selects best available with fallback
        TARGET="${1:-}"
        if [[ -z "$TARGET" ]]; then
            echo "Usage: bash rea6.sh decompile <binary>"
            echo "       (auto-selects best available decompiler with fallback)"
            exit 1
        fi

        # Use identify-file.sh which handles fallback, cache, smart naming
        bash "$IDENTIFY" "$TARGET" --no-cache
        ;;
    decompile-native)
        # Auto-select best native decompiler
        TARGET="${1:-}"
        OUTPUT="${2:-./output.txt}"
        if [[ -z "$TARGET" ]]; then
            echo "Usage: bash rea6.sh decompile-native <binary> [output.txt]"
            exit 1
        fi

        BEST=$(select_best_tool "$TARGET")
        if [[ -z "$BEST" ]]; then
            echo -e "\nNo decompiler available for this file type."
            echo "Install tools with: bash setup-v7.sh all"
            exit 1
        fi

        echo "🔍 Auto-selected: $BEST for native decompilation"

        case "$BEST" in
            ghidra)
                bash "$ROOT/ghidra-decompile.sh" "$TARGET" "$OUTPUT" ;;
            fission)
                source /data/local/tmp/androidharness/com.androidharness.app/linux/tmp/rea_port/rea-env.sh 2>/dev/null || true
                export FISSION_HOME="/data/local/tmp/androidharness-scratch/fission/fission-aarch64-linux-android"
                export FISSION_RESOURCE_ROOT="$FISSION_HOME/share/fission"
                "$FISSION_HOME/bin/fission_cli" --resource-root "$FISSION_RESOURCE_ROOT" decomp "$TARGET" > "$OUTPUT" 2>&1 || true
                ;;
            kuna)
                bash "$ROOT/kuna-decompile.sh" "$TARGET" "$OUTPUT" ;;
            zword)
                bash "$ROOT/zword-decompile.sh" "$TARGET" "$OUTPUT" ;;
            rizin)
                command -v rizin >/dev/null 2>&1 && rizin -q -i "$TARGET" > "$OUTPUT" 2>&1 || echo "rizin not available" ;;
            *)
                bash "$ROOT/ghidra-decompile.sh" "$TARGET" "$OUTPUT" 2>/dev/null || true
                ;;
        esac
        ;;
    identify)
        # REA identify + aapt2
        $REA inspect-android-package "$@" --format json 2>/dev/null | python3 -c "
import sys,json
d=json.load(sys.stdin)
raw=d.get('raw_result',{})
loaded=raw.get('loaded',{})
print('classes:', loaded.get('class_count'))
print('resources:', loaded.get('resource_count'))
for c in raw.get('calls',[]):
    if c['operation']=='get_app_info':
        info=__import__('json').loads(c['response']['content'][0]['text'])
        print('package:', info.get('package'))
        print('version:', info.get('version_name'))
        print('minSdk:', info.get('min_sdk'), 'targetSdk:', info.get('target_sdk'))
" 2>/dev/null || aapt2 dump badging "$1" 2>/dev/null | head -5
        ;;
    auto)
        # Auto-identify file type and select best available decompiler
        bash "$ROOT/identify-file.sh" "$@"
        ;;
    status)
        # Agent status reporter (Feature 10)
        cmd_status
        ;;
    kuna-available)
        if [[ -f /data/local/tmp/androidharness-scratch/kuna/kuna-aarch64-linux/kuna ]] || [[ -f /data/local/tmp/androidharness-scratch/kuna/kuna-aarch64-linux/bin/kuna ]]; then
            echo "Kuna installed"
        else
            echo "Kuna not installed"
        fi
        ;;
    zword-available)
        if [[ -f /data/local/tmp/androidharness-scratch/zword/zword-aarch64-linux/zword ]] || [[ -f /data/local/tmp/androidharness-scratch/zword/zword-aarch64-linux/bin/zword ]]; then
            echo "Zword installed"
        else
            echo "Zword not installed"
        fi
        ;;
    fission-available)
        source /data/local/tmp/androidharness/com.androidharness.app/linux/tmp/rea_port/rea-env.sh 2>/dev/null || true
        export FISSION_HOME="/data/local/tmp/androidharness-scratch/fission/fission-aarch64-linux-android"
        export FISSION_RESOURCE_ROOT="$FISSION_HOME/share/fission"
        "$FISSION_HOME/bin/fission_cli" --resource-root "$FISSION_RESOURCE_ROOT" info /system/lib64/libc.so 2>/dev/null && echo "Fission installed" || echo "Fission not installed"
        ;;
    fission-info)
        source /data/local/tmp/androidharness/com.androidharness.app/linux/tmp/rea_port/rea-env.sh 2>/dev/null || true
        export FISSION_HOME="/data/local/tmp/androidharness-scratch/fission/fission-aarch64-linux-android"
        export FISSION_RESOURCE_ROOT="$FISSION_HOME/share/fission"
        "$FISSION_HOME/bin/fission_cli" --resource-root "$FISSION_RESOURCE_ROOT" info /system/lib64/libc.so 2>/dev/null || true
        ;;
    fission-decomp)
        TARGET="${1:-}"
        shift
        ARGS=("$@")
        source /data/local/tmp/androidharness/com.androidharness.app/linux/tmp/rea_port/rea-env.sh 2>/dev/null || true
        export FISSION_HOME="/data/local/tmp/androidharness-scratch/fission/fission-aarch64-linux-android"
        export FISSION_RESOURCE_ROOT="$FISSION_HOME/share/fission"
        "$FISSION_HOME/bin/fission_cli" --resource-root "$FISSION_RESOURCE_ROOT" decomp "$TARGET" "${ARGS[@]}" 2>&1 || true
        ;;
    fission-decomp-all)
        shift
        TARGET="${1:-}"
        shift
        ARGS=("$@")
        source /data/local/tmp/androidharness/com.androidharness.app/linux/tmp/rea_port/rea-env.sh 2>/dev/null || true
        export FISSION_HOME="/data/local/tmp/androidharness-scratch/fission/fission-aarch64-linux-android"
        export FISSION_RESOURCE_ROOT="$FISSION_HOME/share/fission"
        "$FISSION_HOME/bin/fission_cli" --resource-root "$FISSION_RESOURCE_ROOT" decomp "$TARGET" "${ARGS[@]}" --all 2>&1 || true
        ;;
    fission-choose)
        echo "Fission vs Ghidra comparison:"
        echo "  Ghidra: Mature, Java-based, full GUI, all architectures"
        echo "  Fission: Native Rust, CLI-first, JSON output, MCP-native"
        echo "Running fission-decomp on libc.so as demo..."
        $FISSION decomp /system/lib64/libc.so --addr 0x58040 2>/dev/null | head -30 || true
        ;;
    scan)
        # Security scan — auto-detects file type
        TARGET="${1:-}"
        if [[ -z "$TARGET" ]]; then
            echo "Usage: bash rea6.sh scan <apk|binary>"
            exit 1
        fi

        echo "🔍 Scanning: $TARGET"
        echo ""

        FTYPE=$(bash "$IDENTIFY" "$TARGET" 2>/dev/null | grep -oP 'Type:\s*\K\S+' || echo "unknown")

        case "$FTYPE" in
            apk|dex)
                echo "[1/3] Lib detection..."
                python3 "$EXTRAS/lib-detect.py" "$TARGET" 2>/dev/null || true
                echo ""
                echo "[2/3] Secret scan..."
                python3 "$EXTRAS/secret-scan.py" "$TARGET" 2>/dev/null || true
                echo ""
                echo "[3/3] Manifest check..."
                python3 "$EXTRAS/manifest-check.py" "$TARGET" 2>/dev/null || true
                ;;
            elf64|elf32|pe|macho)
                echo "[1/2] Vuln scan..."
                python3 "$ROOT/vuln-scan.py" "$TARGET" 2>/dev/null || true
                echo ""
                echo "[2/2] Crypto extract..."
                python3 "$ROOT/crypto-extract.py" "$TARGET" 2>/dev/null || true
                ;;
            *)
                echo "[1/1] Vuln scan..."
                python3 "$ROOT/vuln-scan.py" "$TARGET" 2>/dev/null || true
                ;;
        esac

        echo ""
        echo "✅ Scan complete."
        ;;
    clean)
        bash "$ROOT/rea-clean.sh" "$@"
        ;;
    cache)
        python3 "$ROOT/analysis-cache.py" "$@"
        ;;
    ghidra)
        bash "$ROOT/ghidra-decompile.sh" "$@"
        ;;
    kuna)
        bash "$ROOT/kuna-decompile.sh" "$@"
        ;;
    zword)
        bash "$ROOT/zword-decompile.sh" "$@"
        ;;
    native-analyze)
        TARGET="${1:-}"
        OUTDIR="${2:-./native_output}"
        if [[ -z "$TARGET" ]]; then
            echo "Usage: bash rea6.sh native-analyze <binary_or_apk> [output_dir]"
            exit 1
        fi

        BEST=$(select_best_tool "$TARGET")
        if [[ -z "$BEST" ]]; then
            echo -e "\nNo native analysis tools available."
            echo "Install tools with: bash setup-v7.sh all"
            exit 1
        fi

        echo "🔍 Auto-selected: $BEST for native analysis"
        bash "$ROOT/native-analysis.sh" "$TARGET" "$OUTDIR"
        ;;
    report)
        python3 "$ROOT/evidence-report.py" "$@"
        ;;
    triage)
        python3 "$ROOT/triage.py" "$@"
        ;;
    crypto)
        python3 "$ROOT/crypto-extract.py" "$@"
        ;;
    jni-bridge)
        python3 "$ROOT/jni-bridge.py" "$@"
        ;;
    diff)
        bash "$ROOT/binary-diff.sh" "$@"
        ;;
    vuln-scan)
        python3 "$ROOT/vuln-scan.py" "$@"
        ;;
    callgraph)
        python3 "$ROOT/callgraph.py" "$@"
        ;;
    symbol-recovery)
        python3 "$ROOT/symbol-recovery.py" "$@"
        ;;
    tui)
        python3 "$ROOT/rea-tui.py" "$@"
        ;;
    plugins)
        python3 "$ROOT/plugin-runner.py" "$@"
        ;;
    remote)
        bash "$ROOT/remote-analyze.sh" "$@"
        ;;
    batch)
        bash "$ROOT/batch-analyze.sh" "$@"
        ;;
    anti-bla)
        TARGET="${1:-}"
        OUTDIR="${2:-./bla_countermeasure}"
        mkdir -p "$OUTDIR"
        echo "=== B-Bla Countermeasure Pipeline ==="
        echo "Target: $TARGET"
        echo ""
        echo "[1/4] Detecting BLA signatures..."
        python3 "$EXTRAS/bla-detect.sh" "$TARGET" 2>/dev/null || true
        echo ""
        echo "[2/4] Raising budgets..."
        bash "$EXTRAS/bla-budget.sh" "0.9" 2>/dev/null || true
        echo ""
        echo "[3/4] Stripping canaries..."
        bash "$EXTRAS/bla-decanary.sh" "$TARGET" "$OUTDIR/cleaned.txt" 2>/dev/null || true
        echo ""
        echo "[4/4] Neutralizing seals..."
        bash "$EXTRAS/bla-unseal.sh" "$TARGET" 2>/dev/null || true
        echo ""
        echo "=== Anti-BLA complete. Results: $OUTDIR ==="
        ;;
    help|--help|-h)
        echo "REA Android V7 — Unified launcher"
        echo ""
        echo "Commands:"
        echo "  analyze <apk|binary> [outdir]  Full multi-engine analysis (auto-selects best tool)"
        echo "  decompile <binary>             Decompile native binary (auto-selects + fallback)"
        echo "  decompile-native <bin> [out]   Native decompilation (auto-selects best decompiler)"
        echo "  identify <apk>                 Quick APK identification"
        echo "  auto <file> [--json]           Auto-identify + run best tool (no prompts)"
        echo "  scan <apk|binary>              Security scan (auto-routes by file type)"
        echo "  native-analyze <bin|apk> [out] Native analysis pipeline (auto-selects best tool)"
        echo "  status [--json]                Agent status reporter (packages, tools, cache)"
        echo "  clean [--all|--scratch|--logs]  Cleanup temp files"
        echo "  cache <check|store|get|list|clean|stats>  Analysis cache management"
        echo "  ghidra <binary> [output]       Ghidra decompilation"
        echo "  kuna <binary> [output]         Kuna decompilation (agent-first, Rust-based)"
        echo "  zword <binary> [output]        Zword decompilation (fast, AI-agent optimized)"
        echo "  fission-available             Check if Fission decompiler is available"
        echo "  fission-info                   Show decompiler options"
        echo "  kuna-available                Check if Kuna decompiler is available"
        echo "  zword-available               Check if Zword decompiler is available"
        echo "  fission-decomp <binary>       Decompile using Fission"
        echo "  fission-decomp-all <binary>   Decompile all functions using Fission"
        echo "  fission-choose <binary>       Interactive decompiler selection (Ghidra vs Fission)"
        echo "  triage <apk|binary> [outdir]   Automated triage with prioritized findings"
        echo "  crypto <decompiled.txt>        Extract crypto/secrets from native code"
        echo "  jni-bridge <apk> [output]      Reconstruct JNI bridge (Java↔native map)"
        echo "  vuln-scan <file_or_dir>        Vulnerability pattern scanner"
        echo "  callgraph <decompiled.txt>     Interactive HTML call graph"
        echo "  diff <file1> <file2>           Binary/APK diff analysis"
        echo "  batch <dir> [outdir]           Batch analyze multiple targets (type-grouped)"
        echo "  anti-bla <file> [outdir]      Full anti-BLA countermeasure pipeline"
        echo "  report <output_dir> [--title]   Generate HTML evidence report"
        echo "  symbol-recovery <decompiled.txt>  Recover function names from stripped binaries"
        echo "  tui [analysis_dir]              Interactive terminal UI for browsing results"
        echo "  plugins <name> <target>         Run a community plugin"
        echo "  remote <file> <host> [port]     Remote analysis bridge"
        echo ""
        echo "Standalone tools:"
        echo "  bash ghidra-decompile.sh <binary>   Ghidra wrapper"
        echo "  bash rea-clean.sh --list            Show cleanable items"
        echo "  bash bin/full-analysis.sh <target>   Full analysis pipeline"
        echo ""
        echo "REA v5 commands: node rea-android-ultimate/rea-repo/scripts/rea.mjs <cmd>"
        ;;
    *)
        echo "Unknown command: $cmd. Run 'bash rea6.sh help' for usage."
        exit 1
        ;;
esac
