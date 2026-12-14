"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sameVerifierAssessment = exports.latestVerifierObservationsByVerifier = void 0;
var canonicalOrdering_js_1 = require("./canonicalOrdering.js");
var offsetDateTime_js_1 = require("./offsetDateTime.js");
/** Index each verifier's latest timestamp group without relying on array order. */
var latestVerifierObservationsByVerifier = function (results) {
    var _a;
    var latestByVerifier = new Map();
    for (var _i = 0, results_1 = results; _i < results_1.length; _i++) {
        var result = results_1[_i];
        var observation = {
            result: result,
            instant: (0, offsetDateTime_js_1.parseOffsetDateTimeInstant)(result.observed_at),
        };
        var latest = latestByVerifier.get(result.verifier_id);
        var latestInstant = (_a = latest === null || latest === void 0 ? void 0 : latest[0]) === null || _a === void 0 ? void 0 : _a.instant;
        var comparison = latestInstant === undefined
            ? 1
            : (0, offsetDateTime_js_1.compareOffsetDateTimeInstants)(observation.instant, latestInstant);
        if (latest === undefined || comparison > 0)
            latestByVerifier.set(result.verifier_id, [observation]);
        else if (comparison === 0)
            latest.push(observation);
    }
    return latestByVerifier;
};
exports.latestVerifierObservationsByVerifier = latestVerifierObservationsByVerifier;
/** Compare assessment content while excluding timestamp spelling and provenance. */
var sameVerifierAssessment = function (left, right) {
    return verifierAssessmentIdentity(left) === verifierAssessmentIdentity(right);
};
exports.sameVerifierAssessment = sameVerifierAssessment;
var verifierAssessmentIdentity = function (result) {
    return JSON.stringify({
        verifier_id: result.verifier_id,
        contract_sha256: result.contract_sha256,
        status: result.status,
        covered_claim_ids: (0, canonicalOrdering_js_1.uniqueSorted)(result.covered_claim_ids),
        covered_dimensions: (0, canonicalOrdering_js_1.uniqueSorted)(result.covered_dimensions),
        artifact_sha256s: (0, canonicalOrdering_js_1.uniqueSorted)(result.artifact_sha256s),
        owner_sha256s: (0, canonicalOrdering_js_1.uniqueSorted)(result.owner_sha256s),
        normalization_sha256: result.normalization_sha256,
        repeats: result.repeats,
    });
};
