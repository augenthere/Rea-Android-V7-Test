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
exports.ownedApplicationVersionComparisonResultSchema = exports.applicationVersionComparisonResultSchema = exports.compareApplicationVersionsInputSchema = exports.applicationVersionIdentitiesSchema = void 0;
var zod_1 = require("zod");
var emptyArraySchema_js_1 = require("../emptyArraySchema.js");
var evidence_js_1 = require("../evidence.js");
var javascriptApplicationGraph_js_1 = require("./javascriptApplicationGraph.js");
var javascriptApplicationGraphSchemas_js_1 = require("./javascriptApplicationGraphSchemas.js");
var digests_js_1 = require("../digests.js");
var evidenceIdSchema = (0, digests_js_1.prefixedDigestSchema)("ev");
var nodeIdSchema = (0, digests_js_1.prefixedDigestSchema)("jag_node");
var textSchema = zod_1.z.string().min(1);
/** Check paired version identities and per-side native identity uniqueness. */
var validateApplicationVersionIdentities = function (input, context) {
    if (input.left.evidence_id === input.right.evidence_id)
        context.addIssue({
            code: "custom",
            path: ["right"],
            message: "Application version Evidence must be distinct",
        });
    for (var _i = 0, _a = [
        "left_native_observations",
        "right_native_observations",
    ]; _i < _a.length; _i++) {
        var side = _a[_i];
        var ids = input[side].map(function (_a) {
            var id = _a.evidence_id;
            return id;
        });
        if (new Set(ids).size !== ids.length)
            context.addIssue({
                code: "custom",
                path: [side],
                message: "Native observations must be unique on each side",
            });
    }
};
var evidenceIdentitySchema = zod_1.z.object({ evidence_id: evidenceIdSchema });
/** Validate paired version identities without capturing whole analysis graphs. */
exports.applicationVersionIdentitiesSchema = zod_1.z
    .object({
    left: evidenceIdentitySchema,
    right: evidenceIdentitySchema,
    left_native_observations: zod_1.z.array(evidenceIdentitySchema),
    right_native_observations: zod_1.z.array(evidenceIdentitySchema),
})
    .superRefine(validateApplicationVersionIdentities);
/** Two authenticated application versions and their native observations. */
exports.compareApplicationVersionsInputSchema = zod_1.z
    .strictObject({
    left: evidence_js_1.evidenceSchema,
    right: evidence_js_1.evidenceSchema,
    left_native_observations: zod_1.z.array(evidence_js_1.evidenceSchema).default([]),
    right_native_observations: zod_1.z.array(evidence_js_1.evidenceSchema).default([]),
})
    .superRefine(validateApplicationVersionIdentities);
var candidateNodesSchema = zod_1.z
    .tuple([nodeIdSchema], nodeIdSchema)
    .check(zod_1.z.minLength(1));
var exactMatchSchema = zod_1.z.strictObject({
    status: zod_1.z.literal("matched"),
    basis: zod_1.z.enum([
        "exact-node-identity",
        "exact-content-digest",
        "exact-module-source-digest",
    ]),
    confidence: zod_1.z.literal("exact"),
    candidate_left_node_ids: emptyArraySchema_js_1.emptyArraySchema,
    candidate_right_node_ids: emptyArraySchema_js_1.emptyArraySchema,
});
var sourceMapMatchSchema = zod_1.z.strictObject({
    status: zod_1.z.literal("matched"),
    basis: zod_1.z.literal("source-map-identity"),
    confidence: zod_1.z.literal("high"),
    candidate_left_node_ids: emptyArraySchema_js_1.emptyArraySchema,
    candidate_right_node_ids: emptyArraySchema_js_1.emptyArraySchema,
});
var inferredMatchSchema = zod_1.z.strictObject({
    status: zod_1.z.literal("matched"),
    basis: zod_1.z.enum(["structural-fingerprint", "semantic-key"]),
    confidence: zod_1.z.literal("medium"),
    candidate_left_node_ids: emptyArraySchema_js_1.emptyArraySchema,
    candidate_right_node_ids: emptyArraySchema_js_1.emptyArraySchema,
});
var matchedItemMatchSchema = zod_1.z.union([
    exactMatchSchema,
    sourceMapMatchSchema,
    inferredMatchSchema,
]);
var unmatchedItemMatchSchema = zod_1.z.strictObject({
    status: zod_1.z.literal("unmatched"),
    basis: zod_1.z.literal("none"),
    confidence: zod_1.z.literal("unknown"),
    candidate_left_node_ids: emptyArraySchema_js_1.emptyArraySchema,
    candidate_right_node_ids: emptyArraySchema_js_1.emptyArraySchema,
});
var leftAmbiguousMatchSchema = zod_1.z.strictObject({
    status: zod_1.z.literal("ambiguous"),
    basis: zod_1.z.literal("none"),
    confidence: zod_1.z.literal("unknown"),
    candidate_left_node_ids: emptyArraySchema_js_1.emptyArraySchema,
    candidate_right_node_ids: candidateNodesSchema,
});
var rightAmbiguousMatchSchema = zod_1.z.strictObject({
    status: zod_1.z.literal("ambiguous"),
    basis: zod_1.z.literal("none"),
    confidence: zod_1.z.literal("unknown"),
    candidate_left_node_ids: candidateNodesSchema,
    candidate_right_node_ids: emptyArraySchema_js_1.emptyArraySchema,
});
var comparisonItemContextShape = {
    item_id: (0, digests_js_1.prefixedDigestSchema)("javc_item"),
    node_kind: zod_1.z.enum(javascriptApplicationGraphSchemas_js_1.JAVASCRIPT_APPLICATION_NODE_KINDS),
    dimensions: zod_1.z.array(zod_1.z.enum([
        "content",
        "location",
        "properties",
        "relationships",
        "availability",
        "coverage",
    ])),
    evidence_links: zod_1.z.array(evidenceIdSchema).min(2),
    limitations: zod_1.z.array(textSchema),
};
var comparisonItemSchema = zod_1.z.union([
    zod_1.z.strictObject(__assign(__assign({}, comparisonItemContextShape), { status: zod_1.z.enum(["unchanged", "changed", "unknown"]), left_node_id: nodeIdSchema, right_node_id: nodeIdSchema, match: matchedItemMatchSchema })),
    zod_1.z.strictObject(__assign(__assign({}, comparisonItemContextShape), { status: zod_1.z.enum(["removed", "unknown"]), left_node_id: nodeIdSchema, right_node_id: zod_1.z.null(), match: unmatchedItemMatchSchema })),
    zod_1.z.strictObject(__assign(__assign({}, comparisonItemContextShape), { status: zod_1.z.enum(["added", "unknown"]), left_node_id: zod_1.z.null(), right_node_id: nodeIdSchema, match: unmatchedItemMatchSchema })),
    zod_1.z.strictObject(__assign(__assign({}, comparisonItemContextShape), { status: zod_1.z.literal("unknown"), left_node_id: nodeIdSchema, right_node_id: zod_1.z.null(), match: leftAmbiguousMatchSchema })),
    zod_1.z.strictObject(__assign(__assign({}, comparisonItemContextShape), { status: zod_1.z.literal("unknown"), left_node_id: zod_1.z.null(), right_node_id: nodeIdSchema, match: rightAmbiguousMatchSchema })),
]);
var comparisonCoverageSchema = zod_1.z.strictObject({
    left_graph_status: zod_1.z.enum(["complete", "partial", "unknown", "unavailable"]),
    right_graph_status: zod_1.z.enum(["complete", "partial", "unknown", "unavailable"]),
    left_graph_omitted_count: zod_1.z.number().int().min(0).nullable(),
    right_graph_omitted_count: zod_1.z.number().int().min(0).nullable(),
    status: zod_1.z.enum(["complete-within-inputs", "partial", "truncated"]),
});
/** Tiered module/entity matching plus its complete cross-version change graph. */
exports.applicationVersionComparisonResultSchema = zod_1.z
    .strictObject({
    comparison_id: (0, digests_js_1.prefixedDigestSchema)("javc"),
    left: zod_1.z.strictObject({
        evidence_id: evidenceIdSchema,
        graph_id: (0, digests_js_1.prefixedDigestSchema)("jag"),
        root_artifact_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    }),
    right: zod_1.z.strictObject({
        evidence_id: evidenceIdSchema,
        graph_id: (0, digests_js_1.prefixedDigestSchema)("jag"),
        root_artifact_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    }),
    summary: zod_1.z.strictObject({
        unchanged: zod_1.z.number().int().min(0),
        added: zod_1.z.number().int().min(0),
        removed: zod_1.z.number().int().min(0),
        changed: zod_1.z.number().int().min(0),
        unknown: zod_1.z.number().int().min(0),
    }),
    matching: zod_1.z.strictObject({
        exact_node_identity: zod_1.z.number().int().min(0),
        exact_content_digest: zod_1.z.number().int().min(0),
        exact_module_source_digest: zod_1.z.number().int().min(0),
        source_map_identity: zod_1.z.number().int().min(0),
        structural_fingerprint: zod_1.z.number().int().min(0),
        semantic_key: zod_1.z.number().int().min(0),
        ambiguous: zod_1.z.number().int().min(0),
        unmatched: zod_1.z.number().int().min(0),
    }),
    items: zod_1.z.array(comparisonItemSchema),
    graph: javascriptApplicationGraph_js_1.javascriptApplicationGraphSchema,
    coverage: comparisonCoverageSchema,
    evidence_links: zod_1.z.array(evidenceIdSchema).min(2),
    limitations: zod_1.z.array(textSchema),
})
    .superRefine(function (result, context) {
    var sourceGraphsComplete = result.coverage.left_graph_status === "complete" &&
        result.coverage.right_graph_status === "complete";
    if ((result.coverage.status === "complete-within-inputs") !==
        sourceGraphsComplete)
        context.addIssue({
            code: "custom",
            path: ["coverage", "status"],
            message: "Comparison coverage must match source graph completeness",
        });
});
/** Reuse the exact owned change graph while validating the rest of the result. */
exports.ownedApplicationVersionComparisonResultSchema = exports.applicationVersionComparisonResultSchema.safeExtend({
    graph: zod_1.z.custom(javascriptApplicationGraph_js_1.isValidatedImmutableJavaScriptApplicationGraph),
});
