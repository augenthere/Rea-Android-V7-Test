"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.originalCaseDiagnostics = exports.originalCasesFor = void 0;
var ReconstructionObligationAuthority_js_1 = require("./ReconstructionObligationAuthority.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
/** Merge generated and manifest-supplied original observations canonically. */
var originalCasesFor = function (candidate, binding) {
    var _a;
    return __spreadArray([], new Map(__spreadArray(__spreadArray([], candidate.observed_cases, true), ((_a = binding === null || binding === void 0 ? void 0 : binding.original_cases) !== null && _a !== void 0 ? _a : []), true).map(function (observed) { return [
        "".concat(observed.kind, ":").concat(observed.evidence_id, ":").concat(observed.location),
        observed,
    ]; })).values(), true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)("".concat(left.kind, ":").concat(left.evidence_id, ":").concat(left.location), "".concat(right.kind, ":").concat(right.evidence_id, ":").concat(right.location));
    });
};
exports.originalCasesFor = originalCasesFor;
/** Report original cases that are absent or lack comparable Evidence authority. */
var originalCaseDiagnostics = function (candidate, binding, evidenceById) {
    var diagnostics = [];
    var originalCases = (0, exports.originalCasesFor)(candidate, binding);
    var _loop_1 = function (caseKind) {
        var cases = originalCases.filter(function (_a) {
            var kind = _a.kind;
            return kind === caseKind;
        });
        if (cases.length === 0) {
            diagnostics.push({
                code: "missing-original-case",
                detail: "Original ".concat(caseKind, " behavior has not been observed."),
            });
            return "continue";
        }
        // A valid entry for this case kind does not resolve another entry's
        // reference; every referenced Evidence ID must be in the bundle.
        for (var _b = 0, cases_1 = cases; _b < cases_1.length; _b++) {
            var evidenceId = cases_1[_b].evidence_id;
            if (!evidenceById.has(evidenceId))
                diagnostics.push({
                    code: "missing-original-case",
                    detail: "Original ".concat(caseKind, " case references Evidence ").concat(evidenceId, ", which is absent from the bundle."),
                });
        }
        if (!cases.some(function (_a) {
            var evidenceId = _a.evidence_id;
            var evidence = evidenceById.get(evidenceId);
            return (evidence !== undefined &&
                (0, ReconstructionObligationAuthority_js_1.evidenceSupportsOriginalAuthority)(evidence, candidate.required_original_authority));
        }))
            diagnostics.push({
                code: "weak-original-case-authority",
                detail: "Original ".concat(caseKind, " behavior lacks ").concat(candidate.required_original_authority, " Evidence."),
            });
    };
    for (var _i = 0, _a = candidate.required_case_kinds; _i < _a.length; _i++) {
        var caseKind = _a[_i];
        _loop_1(caseKind);
    }
    return diagnostics;
};
exports.originalCaseDiagnostics = originalCaseDiagnostics;
