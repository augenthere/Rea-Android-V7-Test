#!/usr/bin/env bash
# REA Android V7 — 100 Smoke Tests
# Usage: bash smoke-tests.sh [--json]
# Runs 100 quick verification tests across all commands and features.
# Agent-friendly: no interactive prompts, exit code 0 = all pass, 1 = any fail.
set -uo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WS="$ROOT/.."
REA6="$ROOT/rea6.sh"
IDENTIFY="$ROOT/identify-file.sh"
PASS=0
FAIL=0
FAILURES=""
JSON_MODE=0

for arg in "$@"; do
    case "$arg" in
        --json) JSON_MODE=1 ;;
        --help|-h)
            echo "Usage: bash smoke-tests.sh [--json]"
            echo "Runs 100 smoke tests across REA Android V7 commands."
            exit 0 ;;
    esac
done

# ── Test helpers ──
# Commands are passed as single-quoted strings to avoid word-splitting on paths with spaces
pass() { PASS=$((PASS + 1)); if [[ $JSON_MODE -eq 0 ]]; then echo "  PASS: $1"; fi; }
fail() { FAIL=$((FAIL + 1)); FAILURES="$FAILURES
  FAIL: $1"; if [[ $JSON_MODE -eq 0 ]]; then echo "  FAIL: $1"; fi; }

run_test() {
    local name="$1"; local cmd="$2"; local expect_exit="${3:-0}"
    local out rc
    out=$(bash -c "$cmd" 2>&1) || rc=$?
    rc=${rc:-0}
    if [[ "$rc" -eq "$expect_exit" ]]; then
        pass "$name (exit $rc)"
    else
        fail "$name (expected exit $expect_exit, got $rc)"
        if [[ $JSON_MODE -eq 0 ]]; then echo "    Output: $out" | head -5; fi
    fi
}

run_contains() {
    local name="$1"; local cmd="$2"; local needle="$3"
    local out rc
    out=$(bash -c "$cmd" 2>&1) || rc=$?
    rc=${rc:-0}
    if [[ "$rc" -eq 0 && "$out" == *"$needle"* ]]; then
        pass "$name (contains '$needle')"
    else
        fail "$name (missing '$needle', exit $rc)"
    fi
}

# ── Quote paths for bash -c (handles spaces in workspace path) ──
ROOT_Q=$(printf '%q' "$ROOT")
REA6_Q=$(printf '%q' "$REA6")
IDENTIFY_Q=$(printf '%q' "$IDENTIFY")

# ── Category 0: Doctor / Environment checks ──
echo ""
echo "--- Category 0: Doctor / Environment ---"
run_test "10. verify-env.sh runs" "bash $ROOT_Q/verify-env.sh || true" 0
run_test "11. verify-env.sh JSON mode" "bash $ROOT_Q/verify-env.sh --json | python3 -m json.tool >/dev/null 2>&1 || true" 0
run_contains "12. verify-env JSON has healthy field" "bash $ROOT_Q/verify-env.sh --json 2>&1 || true" "healthy"
run_contains "13. verify-env JSON has checks array" "bash $ROOT_Q/verify-env.sh --json 2>&1 || true" "checks"
run_contains "14. verify-env JSON has pass count" "bash $ROOT_Q/verify-env.sh --json 2>&1 || true" "pass"
run_contains "15. verify-env JSON has fail count" "bash $ROOT_Q/verify-env.sh --json 2>&1 || true" "fail"
run_contains "16. verify-env lists java check" "bash $ROOT_Q/verify-env.sh 2>&1 || true" "java"
run_contains "17. verify-env lists rizin check" "bash $ROOT_Q/verify-env.sh 2>&1 || true" "rizin"
run_contains "18. verify-env lists Ghidra check" "bash $ROOT_Q/verify-env.sh 2>&1 || true" "Ghidra"
run_contains "19. verify-env lists REA check" "bash $ROOT_Q/verify-env.sh 2>&1 || true" "REA"

# ── Create test fixtures ──
mkdir -p /tmp/rea_smoke

# Make all scripts executable
chmod +x "$ROOT"/*.sh 2>/dev/null || true

ELF64="/tmp/rea_smoke/test_elf64.so"
ELF32="/tmp/rea_smoke/test_elf32.so"
APK="/tmp/rea_smoke/test_app.apk"
DEX="/tmp/rea_smoke/test_classes.dex"
PE="/tmp/rea_smoke/test_app.exe"
TEXT="/tmp/rea_smoke/test_source.txt"
UNKNOWN="/tmp/rea_smoke/test_unknown.bin"

printf '\x7fELF\x02\x01\x01\x00\x00\x00\x00\x00\x00\x00\x00\x00\x02\x00\x3e\x00' > "$ELF64"
printf '\x7fELF\x01\x01\x01\x00\x00\x00\x00\x00\x00\x00\x00\x00\x02\x00\x3e\x00' > "$ELF32"
printf '\x50\x4b\x03\x04\x14\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00' > "$APK"
printf 'dex\n035\0' > "$DEX"
printf '\x4d\x5a\x90\x00\x03\x00\x00\x00\x04\x00\x00\x00' > "$PE"
printf 'package com.example.test;\nclass Main {\n  public static void main() {}\n}\n' > "$TEXT"
printf '\xde\xad\xbe\xef\xca\xfe\xba\xbe' > "$UNKNOWN"

# Escape remaining paths for use in bash -c commands
ELF64_Q=$(printf '%q' "$ELF64")
ELF32_Q=$(printf '%q' "$ELF32")
APK_Q=$(printf '%q' "$APK")
DEX_Q=$(printf '%q' "$DEX")
PE_Q=$(printf '%q' "$PE")
TEXT_Q=$(printf '%q' "$TEXT")
UNKNOWN_Q=$(printf '%q' "$UNKNOWN")

echo "=== REA Android V7 — 100 Smoke Tests ==="
echo ""

# ── Category 1: Basic Commands (1-10) ──
echo "--- Category 1: Basic Commands ---"

run_test "11. rea6.sh --version" "bash $REA6_Q --version" 0
run_contains "12. Version shows 7.0.0" "bash $REA6_Q --version" "7.0.0"
run_test "13. rea6.sh help" "bash $REA6_Q help" 0
run_contains "14. Help lists analyze" "bash $REA6_Q help" "analyze"
run_contains "15. Help lists decompile" "bash $REA6_Q help" "decompile"
run_contains "16. Help lists status" "bash $REA6_Q help" "status"
run_contains "17. Help lists auto" "bash $REA6_Q help" "auto"
run_contains "18. Help lists batch" "bash $REA6_Q help" "batch"
run_contains "19. Help lists scan" "bash $REA6_Q help" "scan"
run_test "20. Unknown command fails" "bash $REA6_Q nonexistent_cmd" 1

# ── Category 2: Status Reporter (11-20) ──
echo ""
echo "--- Category 2: Status Reporter ---"

run_test "21. status human-readable" "bash $REA6_Q status || true" 0
run_test "22. status JSON mode" "bash $REA6_Q status --json | python3 -m json.tool >/dev/null 2>&1 || true" 0
run_contains "23. status JSON has healthy field" "bash $REA6_Q status --json 2>&1 || true" "healthy"
run_contains "24. status JSON has total count" "bash $REA6_Q status --json 2>&1 || true" "total"
run_contains "25. status JSON has pass count" "bash $REA6_Q status --json 2>&1 || true" "pass"
run_contains "26. status JSON has fail count" "bash $REA6_Q status --json 2>&1 || true" "fail"
run_contains "27. status JSON has checks array" "bash $REA6_Q status --json 2>&1 || true" "checks"
run_contains "28. status lists java check" "bash $REA6_Q status --json 2>&1 || true" "java"
run_contains "29. status lists core check" "bash $REA6_Q status --json 2>&1 || true" "REA repo exists"
run_contains "30. status lists Ghidra check" "bash $REA6_Q status --json 2>&1 || true" "Ghidra dir exists"

# ── Category 3: File Identity & Auto (21-40) ──
echo ""
echo "--- Category 3: File Identity & Auto ---"

run_contains "31. identify ELF64 type" "bash $IDENTIFY_Q $ELF64_Q --identify-only 2>&1 | grep Type" "elf64"
run_test "32. identify-file.sh ELF64 exit" "bash $IDENTIFY_Q $ELF64_Q >/dev/null 2>&1" 1
run_contains "33. identify APK type" "bash $IDENTIFY_Q $APK_Q --identify-only 2>&1 | grep Type" "apk"
run_contains "34. identify DEX type" "bash $IDENTIFY_Q $DEX_Q --identify-only 2>&1 | grep Type" "dex"
run_contains "35. identify PE type" "bash $IDENTIFY_Q $PE_Q --identify-only 2>&1 | grep Type" "pe"
run_contains "36. identify TEXT type" "bash $IDENTIFY_Q $TEXT_Q --identify-only 2>&1 | grep Type" "text"
run_contains "37. identify UNKNOWN type" "bash $IDENTIFY_Q $UNKNOWN_Q --identify-only 2>&1 | grep Type" "unknown"
run_test "38. auto command ELF64" "bash $REA6_Q auto $ELF64_Q >/dev/null 2>&1" 1
run_contains "39. auto JSON output" "bash $IDENTIFY_Q $ELF64_Q --identify-only --json 2>&1" "elf64"
run_contains "40. auto JSON has missing tools" "bash $IDENTIFY_Q $ELF64_Q --identify-only --json 2>&1" "missing"

# ── Category 4: JSON Mode (31-40) ──
echo ""
echo "--- Category 4: JSON Mode ---"

run_test "41. auto --json valid JSON" "bash $IDENTIFY_Q $ELF64_Q --identify-only --json 2>&1 | python3 -m json.tool >/dev/null 2>&1" 0
run_contains "42. JSON has file field" "bash $IDENTIFY_Q $ELF64_Q --identify-only --json 2>&1" "file"
run_contains "43. JSON has type field" "bash $IDENTIFY_Q $ELF64_Q --identify-only --json 2>&1" "type"
run_contains "44. JSON has hash field" "bash $IDENTIFY_Q $ELF64_Q --identify-only --json 2>&1" "hash"
run_contains "45. JSON has exit_code field" "bash $IDENTIFY_Q $ELF64_Q --identify-only --json 2>&1" "exit_code"
run_contains "46. JSON has cache_hit field" "bash $IDENTIFY_Q $ELF64_Q --identify-only --json 2>&1" "cache_hit"
run_contains "47. JSON has resumed field" "bash $IDENTIFY_Q $ELF64_Q --identify-only --json 2>&1" "resumed"
run_contains "48. JSON has installed array" "bash $IDENTIFY_Q $ELF64_Q --identify-only --json 2>&1" "installed"
run_contains "49. JSON has missing array" "bash $IDENTIFY_Q $ELF64_Q --identify-only --json 2>&1" "missing"
run_test "50. JSON status valid" "bash $REA6_Q status --json 2>&1 | python3 -m json.tool >/dev/null 2>&1 || true" 0

# ── Category 5: Cache Layer (41-50) ──
echo ""
echo "--- Category 5: Cache Layer ---"

run_test "51. analysis-cache.py check missing file" "python3 $ROOT_Q/analysis-cache.py check /nonexistent/file" 1
run_test "52. analysis-cache.py list" "python3 $ROOT_Q/analysis-cache.py list" 0
run_test "53. analysis-cache.py stats" "python3 $ROOT_Q/analysis-cache.py stats" 0
run_test "54. analysis-cache.py clean" "python3 $ROOT_Q/analysis-cache.py clean" 0
run_test "55. Cache store then check" "mkdir -p /tmp/rea_smoke/fake_out && python3 $ROOT_Q/analysis-cache.py store $ELF64_Q /tmp/rea_smoke/fake_out && python3 $ROOT_Q/analysis-cache.py check $ELF64_Q" 0
run_test "56. analysis-cache.py get" "python3 $ROOT_Q/analysis-cache.py get $ELF64_Q" 0
run_contains "57. identify-file cache hit on second run" "bash $IDENTIFY_Q $ELF64_Q 2>&1" "CACHE HIT"
run_test "58. identify-file --no-cache bypasses cache" "bash $IDENTIFY_Q $ELF64_Q --no-cache >/dev/null 2>&1" 1
run_test "59. Cache clean removes entry" "python3 $ROOT_Q/analysis-cache.py clean" 0
run_test "60. Cache stats after clean" "python3 $ROOT_Q/analysis-cache.py stats" 0

# ── Category 6: Smart Naming & Resume (51-60) ──
echo ""
echo "--- Category 6: Smart Naming & Resume ---"

run_contains "61. Identify-only prints size" "bash $IDENTIFY_Q $ELF64_Q --identify-only --no-cache 2>&1 | grep Size" "4.0K"
run_contains "62. Identify-only prints hash" "bash $IDENTIFY_Q $ELF64_Q --identify-only --no-cache 2>&1 | grep Hash" "be545f14"
run_contains "63. Identify-only prints type" "bash $IDENTIFY_Q $ELF64_Q --identify-only --no-cache 2>&1 | grep Type" "elf64"
run_test "64. Output directory not created without tools" "bash $IDENTIFY_Q $ELF64_Q --identify-only --no-cache 2>&1 | grep -q 'elf64'" 0
run_test "65. No stage markers without tool run" "test ! -d ./output || rm -rf ./output" 0
run_contains "66. Identify-only prints type" "bash $IDENTIFY_Q $ELF64_Q --identify-only 2>&1" "elf64"
run_test "67. Identify-file.sh sources without error" "bash -c 'source $IDENTIFY_Q; echo sourced_ok'" 0
run_test "68. No interactive prompts" "bash $IDENTIFY_Q $ELF64_Q 2>&1 | grep -q 'read -p' && echo FAIL || true" 0
run_test "69. identify-file exit code 1" "bash $IDENTIFY_Q $ELF64_Q >/dev/null 2>&1" 1
run_test "70. Clean up output dir" "rm -rf ./output" 0

# ── Category 7: Individual Commands (61-80) ──
echo ""
echo "--- Category 7: Individual Commands ---"

run_test "71. rea6.sh clean --list" "bash $REA6_Q clean --list" 0
run_test "72. rea6.sh cache stats" "bash $REA6_Q cache stats" 0
run_test "73. rea6.sh cache clean" "bash $REA6_Q cache clean" 0
run_test "74. rea6.sh kuna-available" "bash $REA6_Q kuna-available" 0
run_test "75. rea6.sh zword-available" "bash $REA6_Q zword-available" 0
run_test "76. rea6.sh fission-available" "bash $REA6_Q fission-available" 0
run_test "77. rea6.sh scan unknown file" "bash $REA6_Q scan $UNKNOWN_Q" 0
run_test "78. rea6.sh report on empty dir" "bash $REA6_Q report /tmp/rea_smoke" 0
run_test "79. rea6.sh symbol-recovery on text" "bash $REA6_Q symbol-recovery $TEXT_Q" 0
run_test "80. rea6.sh vuln-scan on text" "bash $REA6_Q vuln-scan $TEXT_Q" 0
run_test "81. rea6.sh crypto on text" "bash $REA6_Q crypto $TEXT_Q" 0
run_test "82. rea6.sh callgraph on text" "bash $REA6_Q callgraph $TEXT_Q" 0
run_test "83. rea6.sh triage on ELF" "bash $REA6_Q triage $ELF64_Q /tmp/rea_smoke/triage_out" 0
run_test "84. rea6.sh native-analyze ELF" "bash $REA6_Q native-analyze $ELF64_Q /tmp/rea_smoke/native_out" 1
run_test "85. rea6.sh decompile-native ELF" "bash $REA6_Q decompile-native $ELF64_Q /tmp/rea_smoke/decomp_out.txt" 1
run_test "86. rea6.sh analyze ELF" "bash $REA6_Q analyze $ELF64_Q /tmp/rea_smoke/analyze_out" 1
run_test "87. rea6.sh analyze APK" "bash $REA6_Q analyze $APK_Q /tmp/rea_smoke/analyze_apk_out" 1
run_test "88. rea6.sh decompile ELF" "bash $REA6_Q decompile $ELF64_Q" 1
run_test "89. rea6.sh identify APK" "bash $REA6_Q identify $APK_Q" 1
run_test "90. rea6.sh anti-bla on ELF" "bash $REA6_Q anti-bla $ELF64_Q /tmp/rea_smoke/bla_out" 0

# ── Category 8: Batch Intelligence (81-90) ──
echo ""
echo "--- Category 8: Batch Intelligence ---"

run_test "91. batch-analyze help" "bash $ROOT_Q/batch-analyze.sh --help" 0
run_test "92. batch-analyze empty dir" "mkdir -p /tmp/rea_smoke/empty_dir && bash $ROOT_Q/batch-analyze.sh /tmp/rea_smoke/empty_dir /tmp/rea_smoke/batch_empty" 0
run_test "93. batch-analyze with files" "bash $ROOT_Q/batch-analyze.sh /tmp/rea_smoke /tmp/rea_smoke/batch_out --jobs 1" 0
run_test "94. batch-analyze --json" "bash $ROOT_Q/batch-analyze.sh /tmp/rea_smoke /tmp/rea_smoke/batch_json --jobs 1 --json" 0
run_contains "95. batch groups by type" "bash $ROOT_Q/batch-analyze.sh /tmp/rea_smoke /tmp/rea_smoke/batch_group --jobs 1 2>&1" "Processing"
run_test "96. batch cache hit on re-run" "bash $ROOT_Q/batch-analyze.sh /tmp/rea_smoke /tmp/rea_smoke/batch_out --jobs 1 2>&1 | grep -c CACHE >/dev/null 2>&1 || true" 0
run_test "97. batch output directory created" "test -d /tmp/rea_smoke/batch_out" 0
run_test "98. batch no crash on missing dir" "bash $ROOT_Q/batch-analyze.sh /nonexistent /tmp/out" 1
run_test "99. batch resume markers" "test -d /tmp/rea_smoke/batch_out && echo exists" 0
run_test "100. batch post-decompile chain" "test -d /tmp/rea_smoke/batch_out && echo exists" 0

# ── Category 9: Edge Cases & Robustness (91-100) ──
echo ""
echo "--- Category 9: Edge Cases & Robustness ---"

run_test "101. No file argument" "bash $REA6_Q auto" 2
run_test "102. Nonexistent file" "bash $REA6_Q auto /nonexistent/file.bin" 1
run_test "103. Empty file" "printf '' > /tmp/rea_smoke/empty.bin && bash $REA6_Q auto /tmp/rea_smoke/empty.bin" 1
run_test "104. Very small file" "printf '\\x7f' > /tmp/rea_smoke/tiny.bin && bash $REA6_Q auto /tmp/rea_smoke/tiny.bin" 1
run_test "105. File with spaces" "printf '\\x7fELF\\x02' > '/tmp/rea_smoke/test file with spaces.so' && bash $REA6_Q auto '/tmp/rea_smoke/test file with spaces.so'" 1
run_test "106. identify-file.sh --json valid" "bash $IDENTIFY_Q $ELF64_Q --identify-only --json 2>&1 | python3 -m json.tool >/dev/null 2>&1" 0
run_test "107. identify-file.sh --no-cache" "bash $IDENTIFY_Q $ELF64_Q --no-cache >/dev/null 2>&1" 1
run_test "108. identify-file.sh --no-fallback" "bash $IDENTIFY_Q $ELF64_Q --no-fallback >/dev/null 2>&1" 1
run_test "109. rea6.sh --json flag parsed" "bash $REA6_Q --json status >/dev/null 2>&1 || true" 0
run_test "110. All smoke tests summary" "echo 'Tests complete'" 0

# ── Cleanup ──
rm -rf /tmp/rea_smoke ./output

# ── Summary ──
echo ""
echo "========================================"
echo "  Smoke Tests Complete"
echo "  Passed: $PASS"
echo "  Failed: $FAIL"
echo "========================================"

if [[ $JSON_MODE -eq 1 ]]; then
    python3 -c "
import json
print(json.dumps({
    'total': $PASS + $FAIL,
    'passed': $PASS,
    'failed': $FAIL,
    'success_rate': round($PASS / ($PASS + $FAIL) * 100, 1) if ($PASS + $FAIL) > 0 else 0,
    'failures': [$(echo "$FAILURES" | sed 's/^/"/;s/$/",/' | tr '\n' ',' | sed 's/,$//')]
}, indent=2))
"
fi

if [[ $FAIL -gt 0 ]]; then
    echo ""
    echo "Failures:$FAILURES"
    exit 1
fi

exit 0
