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
exports.recordWorkflowEvidence = exports.evidenceClosure = exports.functionEvidenceIds = exports.comparisonClosure = exports.isIncomplete = void 0;
var evidenceErrors_js_1 = require("../../domain/evidenceErrors.js");
var result_js_1 = require("../../domain/result.js");
var recordDerivedEvidence_js_1 = require("../recordDerivedEvidence.js");
var unicodeCodePointOrder_js_1 = require("../../domain/unicodeCodePointOrder.js");
var isIncomplete = function (status) {
    return status === "unknown" || status === "truncated";
};
exports.isIncomplete = isIncomplete;
var comparisonClosure = function (comparisons) {
    return uniqueIds(comparisons.flatMap(function (evidence) { return __spreadArray([
        evidence.evidence_id
    ], evidence.evidence_links, true); }));
};
exports.comparisonClosure = comparisonClosure;
var functionEvidenceIds = function (records) {
    return uniqueIds(records.map(function (_a) {
        var evidence_id = _a.evidence_id;
        return evidence_id;
    }));
};
exports.functionEvidenceIds = functionEvidenceIds;
var uniqueIds = function (ids) {
    return __spreadArray([], new Set(ids), true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left, right);
    });
};
var evidenceClosure = function (session, seedIds) {
    var records = new Map(session
        .exportEvidenceBundle()
        .records.map(function (evidence) { return [evidence.evidence_id, evidence]; }));
    var visited = new Set();
    var pending = __spreadArray([], seedIds, true);
    while (pending.length > 0) {
        var evidenceId = pending.pop();
        if (evidenceId === undefined || visited.has(evidenceId))
            continue;
        var evidence = records.get(evidenceId);
        if (evidence === undefined)
            return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Investigation input has a dangling Evidence link"));
        visited.add(evidenceId);
        pending.push.apply(pending, evidence.evidence_links);
    }
    return (0, result_js_1.ok)(uniqueIds(__spreadArray([], visited, true)));
};
exports.evidenceClosure = evidenceClosure;
var recordWorkflowEvidence = function () {
    var _a = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        _a[_i] = arguments[_i];
    }
    var session = _a[0], evidence = _a[1], unresolved = _a[2], input = _a[3];
    if (!unresolved) {
        return (0, recordDerivedEvidence_js_1.recordDerivedEvidence)(session, evidence, undefined);
    }
    return (0, recordDerivedEvidence_js_1.recordDerivedEvidence)(session, evidence, {
        question: input.question,
        severity: "high",
        domain: input.domain,
        supporting_evidence_ids: [evidence.evidence_id],
        contradicting_evidence_ids: [],
        required_authority: input.requiredAuthority,
        required_confidence: input.requiredConfidence,
        required_environment: null,
        recommended_probes: __spreadArray([], input.probes, true),
        relationships: [],
    });
};
exports.recordWorkflowEvidence = recordWorkflowEvidence;
