"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.packageProofHasComparableEvidence = exports.verifierHasComparableEvidence = void 0;
var evidenceAuthorities = {
    "shipped-artifact": ["shipped-artifact"],
    "controlled-replay": ["controlled-replay"],
    "live-observation": ["controlled-replay", "external-service"],
    external: ["external-service"],
};
var packageAuthorities = {
    build: ["live-observation"],
    "clean-install": ["live-observation"],
    "package-contents": ["shipped-artifact", "live-observation"],
    "runtime-routing": ["live-observation"],
    "authority-independence": ["shipped-artifact", "live-observation"],
};
/** Qualify only the Evidence cited by this verifier observation. */
var verifierHasComparableEvidence = function (result, contract, records) {
    return hasComparableEvidence(result.evidence_ids, [contract.authority], records);
};
exports.verifierHasComparableEvidence = verifierHasComparableEvidence;
/** Runtime package claims need observations; static package audits can be derived. */
var packageProofHasComparableEvidence = function (proof, records) {
    return hasComparableEvidence(proof.evidence_ids, packageAuthorities[proof.kind], records);
};
exports.packageProofHasComparableEvidence = packageProofHasComparableEvidence;
var hasComparableEvidence = function (evidenceIds, requirements, records) {
    return evidenceIds.some(function (id) {
        var evidence = records.get(id);
        if (evidence === undefined)
            return false;
        return requirements.some(function (required) {
            return evidenceAuthorities[required].includes(evidence.authority) &&
                (evidence.confidence === "observed" ||
                    (required === "shipped-artifact" &&
                        evidence.confidence === "derived"));
        });
    });
};
