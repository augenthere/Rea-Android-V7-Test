"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sourceToBundleComparisonResultSchema = exports.compareSourceToBundleInputSchema = exports.SOURCE_TO_BUNDLE_SIGNAL_WEIGHTS = void 0;
var zod_1 = require("zod");
var evidence_js_1 = require("../evidence.js");
var javascriptApplicationGraphSchemas_js_1 = require("./javascriptApplicationGraphSchemas.js");
var referenceSourceGraph_js_1 = require("../referenceSourceGraph.js");
var digests_js_1 = require("../digests.js");
var digests_js_2 = require("../digests.js");
var evidenceIdSchema = (0, digests_js_2.prefixedDigestSchema)("ev");
var nodeIdSchema = (0, digests_js_2.prefixedDigestSchema)("jag_node");
var textSchema = zod_1.z.string().min(1);
exports.SOURCE_TO_BUNDLE_SIGNAL_WEIGHTS = [
    ["exact-source-digest", 100],
    ["source-map-original-path", 70],
    ["current-path-exact", 60],
    ["current-path-suffix", 40],
    ["unicode-equivalent-path", 20],
    ["basename-match", 20],
    ["language-extension", 5],
];
var sourceToBundleSignalKindSchema = zod_1.z.enum([
    "exact-source-digest",
    "source-map-original-path",
    "current-path-exact",
    "current-path-suffix",
    "unicode-equivalent-path",
    "basename-match",
    "language-extension",
]);
/** Historical source inventory and authenticated application Evidence. */
exports.compareSourceToBundleInputSchema = zod_1.z.strictObject({
    reference: referenceSourceGraph_js_1.historicalSourceGraphSchema,
    application: evidence_js_1.evidenceSchema,
});
var sourceToBundleSignalSchema = zod_1.z.strictObject({
    kind: sourceToBundleSignalKindSchema,
    weight: zod_1.z.number().int().min(1).max(100),
    source_value: textSchema,
    current_values: zod_1.z.array(textSchema).min(1),
});
var sourceToBundleCandidateSchema = zod_1.z.strictObject({
    current_node_id: nodeIdSchema,
    current_node_kind: zod_1.z.enum(javascriptApplicationGraphSchemas_js_1.JAVASCRIPT_APPLICATION_NODE_KINDS),
    score: zod_1.z.number().int().min(1),
    confidence: zod_1.z.enum(["exact", "high", "medium", "low"]),
    signals: zod_1.z.array(sourceToBundleSignalSchema).min(1),
});
var sourceToBundleItemSchema = zod_1.z.strictObject({
    mapping_id: (0, digests_js_2.prefixedDigestSchema)("stbc_item"),
    source_path: textSchema,
    source_sha256: digests_js_1.digestSchema.nullable(),
    source_language: textSchema.nullable(),
    status: zod_1.z.enum([
        "unchanged",
        "modified",
        "removed",
        "split",
        "merged",
        "duplicated",
        "unknown",
    ]),
    confidence: zod_1.z.enum(["exact", "high", "medium", "unknown"]),
    current_node_ids: zod_1.z.array(nodeIdSchema),
    candidates: zod_1.z.array(sourceToBundleCandidateSchema),
    limitations: zod_1.z.array(textSchema),
});
/** Deterministic, evidence-bearing historical-source to shipped-bundle comparison. */
exports.sourceToBundleComparisonResultSchema = zod_1.z.strictObject({
    comparison_id: (0, digests_js_2.prefixedDigestSchema)("stbc"),
    reference: zod_1.z.strictObject({
        root_sha256: digests_js_1.digestSchema,
        inventory_state: zod_1.z.enum(["complete", "partial", "unknown"]),
    }),
    application: zod_1.z.strictObject({
        evidence_id: evidenceIdSchema,
        graph_id: (0, digests_js_2.prefixedDigestSchema)("jag"),
        root_artifact_sha256: digests_js_1.digestSchema,
    }),
    scoring: zod_1.z.strictObject({
        algorithm: zod_1.z.literal("rea-source-to-bundle-signals"),
        minimum_candidate_score: zod_1.z.literal(20),
        weights: zod_1.z.array(zod_1.z.strictObject({
            signal: sourceToBundleSignalKindSchema,
            weight: zod_1.z.number().int().min(1).max(100),
        })),
    }),
    summary: zod_1.z.strictObject({
        unchanged: zod_1.z.number().int().min(0),
        modified: zod_1.z.number().int().min(0),
        removed: zod_1.z.number().int().min(0),
        split: zod_1.z.number().int().min(0),
        merged: zod_1.z.number().int().min(0),
        duplicated: zod_1.z.number().int().min(0),
        unknown: zod_1.z.number().int().min(0),
    }),
    items: zod_1.z.array(sourceToBundleItemSchema),
    unmapped_current_node_ids: zod_1.z.array(nodeIdSchema),
    coverage: zod_1.z.strictObject({
        status: zod_1.z.enum(["complete-within-inputs", "partial"]),
        reference_inventory_state: zod_1.z.enum(["complete", "partial", "unknown"]),
        application_graph_status: zod_1.z.enum([
            "complete",
            "partial",
            "unknown",
            "unavailable",
        ]),
        retained_source_files: zod_1.z.number().int().min(0),
        retained_application_nodes: zod_1.z.number().int().min(0),
        candidate_evaluations: zod_1.z.number().int().min(0),
    }),
    evidence_links: zod_1.z.array(evidenceIdSchema).length(1),
    limitations: zod_1.z.array(textSchema),
});
