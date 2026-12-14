"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sourceEvidence = exports.resolveNativeEvidence = exports.resolveManagedBoundaryEvidence = exports.resolveManagedArtifactEvidence = exports.resolveManagedEvidence = void 0;
var evidence_js_1 = require("../../domain/evidence.js");
var evidenceErrors_js_1 = require("../../domain/evidenceErrors.js");
var result_js_1 = require("../../domain/result.js");
var parseExpectedEvidence = function (rawEvidence, expectedOperations) {
    try {
        var evidence = rawEvidence.map(evidence_js_1.parseEvidence);
        for (var _i = 0, evidence_1 = evidence; _i < evidence_1.length; _i++) {
            var record = evidence_1[_i];
            if (!expectedOperations.includes(record.operation) ||
                record.predicate_type !== "rea.analysis")
                throw new TypeError("Expected ".concat(expectedOperations.join(" or "), " Evidence, received ").concat(record.operation));
        }
        return (0, result_js_1.ok)(evidence);
    }
    catch (cause) {
        return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError(cause instanceof Error ? cause.message : "Invalid Evidence"));
    }
};
var resolveManagedEvidence = function (evidence) {
    return parseExpectedEvidence([evidence], ["inspect_managed_members"]);
};
exports.resolveManagedEvidence = resolveManagedEvidence;
var resolveManagedArtifactEvidence = function (evidence) {
    return parseExpectedEvidence([evidence], ["inspect_managed_artifact"]);
};
exports.resolveManagedArtifactEvidence = resolveManagedArtifactEvidence;
var resolveManagedBoundaryEvidence = function (evidence) {
    return parseExpectedEvidence([evidence], ["inspect_managed_native_boundaries"]);
};
exports.resolveManagedBoundaryEvidence = resolveManagedBoundaryEvidence;
var resolveNativeEvidence = function (evidence) {
    return parseExpectedEvidence(evidence, ["inspect_macho", "analyze_function"]);
};
exports.resolveNativeEvidence = resolveNativeEvidence;
var sourceEvidence = function (input) {
    return [
        input.managed_artifact,
        input.managed_members,
        input.managed_native_boundaries,
    ].filter(function (evidence) { return evidence !== undefined; });
};
exports.sourceEvidence = sourceEvidence;
