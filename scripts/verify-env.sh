#!/usr/bin/env bash
# Environment verification script for REA Android V7
# Usage: bash verify-env.sh [--json]
# Verifies the REA Android V7 environment is properly set up.
# Checks: JDK, rizin, aapt2, node, python3, Ghidra, scratch dirs, Shizuku
# Exit codes: 0 = all critical pass, 1 = some checks failed, 2 = usage error
set -uo pipefail

# ── Determine workspace root dynamically ──
# Prefer the directory containing this script so the archive works from any path.
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WS="$(cd "$SCRIPT_DIR/.." && pwd)"
if [[ -n "${REA_HOME:-}" && -d "$REA_HOME" ]]; then
    WS="$REA_HOME"
fi

REPO="$WS/rea-android-ultimate/rea-repo"

# ── Parse flags ──
JSON_MODE=0
for arg in "$@"; do
    case "$arg" in
        --json) JSON_MODE=1 ;;
        --help|-h)
            echo "Usage: bash verify-env.sh [--json]"
            echo ""
            echo "Verifies the REA Android V7 environment is properly set up."
            echo "Checks: JDK, rizin, aapt2, node, python3, Ghidra, scratch dirs, Shizuku"
            echo ""
            echo "Exit codes: 0 = all critical pass, 1 = some checks failed, 2 = usage error"
            exit 0 ;;
        *) echo "Unknown flag: $arg" >&2; exit 2 ;;
    esac
done

# ── Source REA env if available ──
SCRATCH="${REA_TMP:-/data/local/tmp/androidharness/com.androidharness.app/linux/tmp/rea_port}"
REA_ENV="$SCRATCH/rea-env.sh"
if [[ -f "$REA_ENV" ]]; then
    # shellcheck source=/dev/null
    source "$REA_ENV" 2>/dev/null || true
fi
export FONTCONFIG_FILE="${FONTCONFIG_FILE:-$SCRATCH/ghidra/fontconfig/fonts.conf}"
export JAVA_HOME="${JAVA_HOME:-$SCRATCH/.harness/lib/jvm/java-17-openjdk}"

# ── Result storage (temp file to avoid quoting issues) ──
RESULT_FILE="$(mktemp)"
trap 'rm -f "$RESULT_FILE"' EXIT
echo "[]" > "$RESULT_FILE"

PASS=0; FAIL=0; WARN=0; SKIP=0

# ── check helper ──
check() {
    local name="$1"; local cmd="$2"; local classification="${3:-config_drift}"
    local ok=0
    if eval "$cmd" >/dev/null 2>&1; then
        ok=1
        PASS=$((PASS+1))
    else
        FAIL=$((FAIL+1))
    fi

    if [[ $JSON_MODE -eq 1 ]]; then
        python3 - "$RESULT_FILE" "$name" "$ok" "$classification" <<'PYEOF'
import json, sys
result_file, name, ok_str, classification = sys.argv[1:5]
ok = ok_str == "1"
with open(result_file) as f:
    checks = json.load(f)
checks.append({"name": name, "ok": ok, "classification": classification, "detail": ""})
with open(result_file, "w") as f:
    json.dump(checks, f)
PYEOF
    else
        if [[ "$ok" -eq 1 ]]; then
            echo "  PASS  $name"
        else
            echo "  FAIL  $name"
        fi
    fi
}

# ── soft_check: warning, doesn't fail overall ──
soft_check() {
    local name="$1"; local cmd="$2"
    local ok=0
    if eval "$cmd" >/dev/null 2>&1; then
        ok=1
        PASS=$((PASS+1))
    else
        WARN=$((WARN+1))
    fi

    if [[ $JSON_MODE -eq 1 ]]; then
        python3 - "$RESULT_FILE" "$name" "$ok" "informational" <<'PYEOF'
import json, sys
result_file, name, ok_str, classification = sys.argv[1:5]
ok = ok_str == "1"
with open(result_file) as f:
    checks = json.load(f)
checks.append({"name": name, "ok": ok, "classification": classification, "detail": ""})
with open(result_file, "w") as f:
    json.dump(checks, f)
PYEOF
    else
        if [[ "$ok" -eq 1 ]]; then
            echo "  PASS  $name"
        else
            echo "  WARN  $name"
        fi
    fi
}

if [[ $JSON_MODE -eq 0 ]]; then
    echo "=== REA Android V7 Environment Verification ==="
    echo "Version: 7.0.0"
    echo "Scratch: $SCRATCH"
    echo ""
fi

# ── Core tools ──
if [[ $JSON_MODE -eq 0 ]]; then echo "Core tools:"; fi
check "java (JDK)" "java -version 2>&1 | grep -qi 'openjdk\|hotspot\|version'"
soft_check "java (JDK 17)" "/data/local/tmp/androidharness/com.androidharness.app/linux/tmp/rea_port/.harness/lib/jvm/java-17-openjdk/bin/java -version 2>&1 | grep -q '17\.'"
soft_check "java (JDK 21)" "/data/local/tmp/androidharness/com.androidharness.app/linux/tmp/rea_port/.harness/lib/jvm/java-21-openjdk/bin/java -version 2>&1 | grep -q '21\.'"
check "rizin" "rizin -v 2>&1 | grep -qi 'rizin'"
check "aapt2" "aapt2 version 2>&1 | grep -qi 'aapt'"
check "node" "node --version 2>&1 | grep -qi 'v'"
check "python3" "python3 --version 2>&1 | grep -qi 'Python 3'"
check "git" "git --version 2>&1 | grep -qi 'git version'"

if [[ $JSON_MODE -eq 0 ]]; then echo ""; echo "Ghidra:"; fi
GHIDRA_DIR="$SCRATCH/ghidra/ghidra_11.0_DEV"
check "Ghidra dir exists" "test -d '$GHIDRA_DIR'"
check "analyzeHeadless exists" "test -x '$GHIDRA_DIR/support/analyzeHeadless'"
check "Ghidra scripts dir" "test -d '$GHIDRA_DIR/Ghidra/Features/Base/ghidra_scripts'"
soft_check "fontconfig" "FONTCONFIG_FILE='$SCRATCH/ghidra/fontconfig/fonts.conf' fc-list 2>&1 | grep -q '.'"
soft_check "Ghidra tmpdir writable" "test -w '$SCRATCH/ghidra/tmp'"

if [[ $JSON_MODE -eq 0 ]]; then echo ""; echo "REA:"; fi
check "REA repo exists" "test -d '$REPO'"
check "REA CLI exists" "test -f '$REPO/scripts/rea.mjs'"

if [[ $JSON_MODE -eq 0 ]]; then echo ""; echo "Scratch:"; fi
check "rea_port exists" "test -d '$SCRATCH'"
check "scratch writable" "test -w /data/local/tmp/androidharness"

if [[ $JSON_MODE -eq 0 ]]; then echo ""; echo "Shizuku:"; fi
IS_ANDROID=0
if [ -f /system/bin/getprop ]; then IS_ANDROID=1; fi
if [ "$IS_ANDROID" -eq 1 ]; then
    check "Shizuku connected" "test -f \"$SCRATCH/rish\""
else
    if [[ $JSON_MODE -eq 0 ]]; then echo "  SKIP  Shizuku not on Android"; fi
    SKIP=$((SKIP+1))
fi

if [[ $JSON_MODE -eq 0 ]]; then echo ""; echo "Packages:"; fi
package_check() {
    local name="$1"; local test_cmd="$2"
    if eval "$test_cmd" >/dev/null 2>&1; then
        PASS=$((PASS+1))
        if [[ $JSON_MODE -eq 0 ]]; then echo "  PASS  $name installed"; fi
        if [[ $JSON_MODE -eq 1 ]]; then
            python3 - "$RESULT_FILE" "$name" 1 "installed" <<'PYEOF'
import json, sys
result_file, name, ok_str, classification = sys.argv[1:5]
with open(result_file) as f: checks = json.load(f)
checks.append({"name": name, "ok": ok_str == "1", "classification": classification, "detail": "installed"})
with open(result_file, "w") as f: json.dump(checks, f)
PYEOF
        fi
    else
        WARN=$((WARN+1))
        if [[ $JSON_MODE -eq 0 ]]; then echo "  WARN  $name not installed"; fi
        if [[ $JSON_MODE -eq 1 ]]; then
            python3 - "$RESULT_FILE" "$name" 0 "not_installed" <<'PYEOF'
import json, sys
result_file, name, ok_str, classification = sys.argv[1:5]
with open(result_file) as f: checks = json.load(f)
checks.append({"name": name, "ok": ok_str == "1", "classification": classification, "detail": "not installed"})
with open(result_file, "w") as f: json.dump(checks, f)
PYEOF
        fi
    fi
}
package_check "core" "test -f '$REPO/scripts/rea.mjs' && test -d '$REPO/dist'"
package_check "android-tools" "test -f '$SCRATCH/.harness/apktool.jar' && test -x '$SCRATCH/.harness/bin/rizin'"
package_check "ghidra" "test -x '$SCRATCH/ghidra/ghidra_11.0_DEV/support/analyzeHeadless'"
package_check "fission" "test -x '/data/local/tmp/androidharness-scratch/fission-android/fission-aarch64-linux-android/bin/fission_cli'"
package_check "kuna" "test -f '/data/local/tmp/androidharness-scratch/kuna/kuna-v1.1019-linux-arm64/kuna' || test -f '/data/local/tmp/androidharness-scratch/kuna/kuna-v1.1019-linux-arm64/bin/kuna'"
package_check "zword" "test -x '/data/local/tmp/androidharness-scratch/zword/zword-v0.2.2-aarch64-unknown-linux-gnu/zword' || test -x '/data/local/tmp/androidharness-scratch/zword/zword-v0.2.2-aarch64-unknown-linux-gnu/bin/zword'"

# ── Output ──
if [[ $JSON_MODE -eq 1 ]]; then
    HEALTHY="false"
    if [[ $FAIL -eq 0 ]]; then HEALTHY="true"; fi
    TOTAL=$((PASS + FAIL + WARN + SKIP))
    python3 - "$RESULT_FILE" "$HEALTHY" "$TOTAL" "$PASS" "$FAIL" "$WARN" "$SKIP" <<'PYEOF'
import json, sys
result_file, healthy_str, total_str, pass_str, fail_str, warn_str, skip_str = sys.argv[1:8]
healthy = healthy_str == "true"
with open(result_file) as f:
    checks = json.load(f)
d = {
    "healthy": healthy,
    "total": int(total_str),
    "pass": int(pass_str),
    "fail": int(fail_str),
    "warn": int(warn_str),
    "skip": int(skip_str),
    "checks": checks
}
print(json.dumps(d, indent=2))
PYEOF
else
    echo ""
    echo "Results: $PASS PASS, $FAIL FAIL, $WARN WARN, $SKIP SKIP"
    if [[ "$FAIL" -eq 0 ]]; then
        echo "All critical checks passed!"
    else
        echo "Some critical checks failed."
    fi
fi

if [[ "$FAIL" -eq 0 ]]; then
    exit 0
else
    exit 1
fi
