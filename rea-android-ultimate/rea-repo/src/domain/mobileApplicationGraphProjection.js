"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.projectionDigest = exports.projectCartesianCandidates = exports.bridgeCandidateCoverageSchema = exports.unavailableComponents = exports.projectedComponents = exports.projectionCoverage = exports.projectedBridgeCandidateSchema = exports.unavailableComponentSchema = exports.projectedComponentSchema = exports.applicationInventoryProjectionInputSchema = exports.projectionPathSchema = exports.projectionEvidenceIdSchema = void 0;
var node_crypto_1 = require("node:crypto");
var canonicalize_1 = require("canonicalize");
var zod_1 = require("zod");
var artifactInventoryEvidence_js_1 = require("./artifactInventoryEvidence.js");
var evidence_js_1 = require("./evidence.js");
var digests_js_1 = require("./digests.js");
var digests_js_2 = require("./digests.js");
var bridgeCandidateProjection_js_1 = require("./bridgeCandidateProjection.js");
Object.defineProperty(exports, "bridgeCandidateCoverageSchema", { enumerable: true, get: function () { return bridgeCandidateProjection_js_1.bridgeCandidateCoverageSchema; } });
Object.defineProperty(exports, "projectCartesianCandidates", { enumerable: true, get: function () { return bridgeCandidateProjection_js_1.projectCartesianCandidates; } });
/** Evidence-scoped identifier schemas shared by application graph projections. */
exports.projectionEvidenceIdSchema = (0, digests_js_2.prefixedDigestSchema)("ev");
exports.projectionPathSchema = zod_1.z.string().min(1);
/** Inventory pages accepted by every application graph projection. */
exports.applicationInventoryProjectionInputSchema = zod_1.z.strictObject({
    inventory_evidence: zod_1.z.array(evidence_js_1.evidenceSchema).min(1),
});
/** One authenticated inventory entry retained by application graph projections. */
exports.projectedComponentSchema = zod_1.z.strictObject({
    path: exports.projectionPathSchema,
    artifact_id: (0, digests_js_2.prefixedDigestSchema)("art"),
    sha256: digests_js_1.digestSchema,
    format: zod_1.z.string().min(1),
});
/** Inventoried paths whose content identity is unavailable, retained as unknown. */
exports.unavailableComponentSchema = zod_1.z.strictObject({
    path: exports.projectionPathSchema,
    artifact_id: zod_1.z.null(),
    sha256: zod_1.z.null(),
    format: zod_1.z.string().min(1),
    encrypted: zod_1.z.boolean(),
    limitations: zod_1.z.array(zod_1.z.string()),
});
/** Path-pair hypotheses connecting managed content to a native library. */
var projectedBridgeCandidateSchema = function (basis) {
    return zod_1.z.strictObject({
        managed_path: exports.projectionPathSchema,
        native_path: exports.projectionPathSchema,
        basis: zod_1.z.enum(basis),
    });
};
exports.projectedBridgeCandidateSchema = projectedBridgeCandidateSchema;
/** Coverage status combining inventory completeness with a projection budget. */
var projectionCoverage = function (inventory, budgetComplete) { return ({
    status: (0, artifactInventoryEvidence_js_1.hasCompleteInventoryCoverage)(inventory, "container-entries") &&
        budgetComplete
        ? "complete-within-inventory"
        : "partial",
    inventory_complete: inventory.complete,
}); };
exports.projectionCoverage = projectionCoverage;
/** Flatten every inventoried occurrence into authenticated path components. */
var projectedComponents = function (inventory) {
    var nodes = new Map(inventory.nodes.map(function (node) { return [node.artifact_id, node]; }));
    return inventory.occurrences
        .filter(function (occurrence) {
        return occurrence.artifact_id !== null && occurrence.logical_path !== ".";
    })
        .map(function (occurrence) {
        var _a;
        var node = nodes.get((_a = occurrence.artifact_id) !== null && _a !== void 0 ? _a : "");
        if (node === undefined)
            throw new TypeError("Application projection occurrence has no artifact node");
        return {
            path: occurrence.logical_path,
            artifact_id: node.artifact_id,
            sha256: node.sha256,
            format: occurrence.artifact_format,
        };
    });
};
exports.projectedComponents = projectedComponents;
var unavailableComponents = function (inventory) {
    return inventory.occurrences
        .filter(function (occurrence) {
        return occurrence.logical_path !== "." && occurrence.artifact_id === null;
    })
        .map(function (occurrence) { return ({
        path: occurrence.logical_path,
        artifact_id: null,
        sha256: null,
        format: occurrence.artifact_format,
        encrypted: occurrence.encrypted,
        limitations: occurrence.limitations,
    }); });
};
exports.unavailableComponents = unavailableComponents;
/** Digest a canonical JSON projection payload for its stable identifier. */
var projectionDigest = function (value, label) {
    var encoded = (0, canonicalize_1.default)(value);
    if (encoded === undefined)
        throw new TypeError("".concat(label, " is not canonical JSON"));
    return (0, node_crypto_1.createHash)("sha256").update(encoded).digest("hex");
};
exports.projectionDigest = projectionDigest;
