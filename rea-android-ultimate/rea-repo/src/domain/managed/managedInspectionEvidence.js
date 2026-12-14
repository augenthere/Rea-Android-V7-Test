"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseManagedInspectionEvidence = exports.managedTokenScopesMatch = void 0;
var evidence_js_1 = require("../evidence.js");
/** Build-local metadata tokens join only under a known, matching module MVID. */
var managedTokenScopesMatch = function (leftMvid, rightMvid) {
    return leftMvid !== null &&
        rightMvid !== null &&
        leftMvid.toLowerCase() === rightMvid.toLowerCase();
};
exports.managedTokenScopesMatch = managedTokenScopesMatch;
/**
 * Parse managed inspection Evidence and bind its artifact to any available subject.
 * A null subject remains valid and means there is no digest to cross-check.
 */
var parseManagedInspectionEvidence = function (rawEvidence, operation, schema) {
    var _a, _b, _c;
    var evidence = (0, evidence_js_1.parseEvidence)(rawEvidence);
    if (evidence.operation !== operation)
        throw new TypeError("Evidence operation is not ".concat(operation));
    var result = schema.parse(evidence.normalized_result);
    var artifactSha256 = result.artifact.sha256;
    var subjectSha256 = (_a = evidence.subject) === null || _a === void 0 ? void 0 : _a.digest.sha256;
    if (subjectSha256 !== undefined && artifactSha256 !== subjectSha256)
        throw new TypeError("Managed Evidence ".concat(operation, " (").concat(evidence.evidence_id, ") subject SHA-256 ").concat(subjectSha256, " does not match normalized artifact SHA-256 ").concat(artifactSha256));
    var scope = result.identity_scope;
    if (scope !== undefined && scope.requires_artifact_sha256 !== artifactSha256)
        throw new TypeError("Managed Evidence ".concat(operation, " (").concat(evidence.evidence_id, ") token scope SHA-256 ").concat(scope.requires_artifact_sha256, " does not match normalized artifact SHA-256 ").concat(artifactSha256));
    var moduleMvid = (_c = (_b = result.module) === null || _b === void 0 ? void 0 : _b.mvid) !== null && _c !== void 0 ? _c : null;
    var scopedMvid = scope === null || scope === void 0 ? void 0 : scope.requires_mvid;
    if (scopedMvid !== undefined &&
        (scopedMvid === null || scopedMvid === void 0 ? void 0 : scopedMvid.toLowerCase()) !== (moduleMvid === null || moduleMvid === void 0 ? void 0 : moduleMvid.toLowerCase()))
        throw new TypeError("Managed Evidence ".concat(operation, " (").concat(evidence.evidence_id, ") token scope MVID ").concat(String(scopedMvid), " does not match module MVID ").concat(String(moduleMvid)));
    return { evidence: evidence, result: result };
};
exports.parseManagedInspectionEvidence = parseManagedInspectionEvidence;
