"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.unknownSemanticEvidence = exports.unavailableSemanticRootEvidence = exports.inferredSemanticEvidenceAt = exports.inferredSemanticEvidence = exports.observedSemanticEvidence = void 0;
var INFERENCE_LIMITATION = "This relationship is a conservative static candidate; it does not prove runtime execution or causal flow.";
/** Exact artifact-backed syntax evidence for one semantic graph node. */
var observedSemanticEvidence = function (file, location) { return ({
    authority: "ast-static-analysis",
    state: "observed",
    confidence: "exact",
    artifact: {
        available: true,
        artifact_id: "art_".concat(file.sha256),
        sha256: file.sha256,
    },
    location: location === null
        ? { available: true, value: { kind: "artifact-path", path: file.path } }
        : {
            available: true,
            value: __assign({ kind: "source-range", source: file.path }, location),
        },
    extractor: {
        name: "rea-javascript-semantic-analysis",
        version: "1",
        operation: "analyze_javascript_application",
        executable_sha256: null,
    },
    coverage: {
        status: "complete",
        truncated: false,
        omitted_count: 0,
        limits: [],
    },
    limitations: [],
    evidence_ids: [],
}); };
exports.observedSemanticEvidence = observedSemanticEvidence;
/** Conservative static relationship evidence derived from one syntax node. */
var inferredSemanticEvidence = function (source) { return (__assign(__assign({}, source), { authority: "static-relationship-inference", state: "inferred", confidence: "high", limitations: [INFERENCE_LIMITATION] })); };
exports.inferredSemanticEvidence = inferredSemanticEvidence;
/** Static relationship evidence anchored at the syntax that proves the link. */
var inferredSemanticEvidenceAt = function (file, location) { return (__assign(__assign({}, (0, exports.observedSemanticEvidence)(file, location)), { authority: "static-relationship-inference", state: "inferred", confidence: "high", limitations: [INFERENCE_LIMITATION] })); };
exports.inferredSemanticEvidenceAt = inferredSemanticEvidenceAt;
/** Explicit absence of semantic syntax for an artifact-level fallback root. */
var unavailableSemanticRootEvidence = function (rootArtifactSha256) { return ({
    authority: "unknown",
    state: "unavailable",
    confidence: "unknown",
    artifact: {
        available: true,
        artifact_id: "art_".concat(rootArtifactSha256),
        sha256: rootArtifactSha256,
    },
    location: {
        available: false,
        reason: "not-observed",
        detail: "No admitted JavaScript source produced semantic IR.",
    },
    extractor: {
        name: "rea-javascript-semantic-analysis",
        version: "1",
        operation: "analyze_javascript_application",
        executable_sha256: null,
    },
    coverage: {
        status: "unavailable",
        truncated: false,
        omitted_count: null,
        limits: [],
    },
    limitations: ["This synthetic graph root does not claim a source location."],
    evidence_ids: [],
}); };
exports.unavailableSemanticRootEvidence = unavailableSemanticRootEvidence;
/** Explicit unknown evidence at one unresolved dynamic syntax location. */
var unknownSemanticEvidence = function (file, location) { return (__assign(__assign({}, (0, exports.observedSemanticEvidence)(file, location)), { authority: "unknown", state: "unknown", confidence: "unknown", limitations: ["Dynamic syntax prevents an exact static relationship."] })); };
exports.unknownSemanticEvidence = unknownSemanticEvidence;
