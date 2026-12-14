"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applicationFeatureTraceResultSchema = exports.traceApplicationFeatureInputSchema = exports.applicationTraceIdentitiesSchema = exports.applicationFeatureSeedSchema = exports.featureSeedMatchMode = void 0;
var zod_1 = require("zod");
var evidence_js_1 = require("../evidence.js");
var javascriptApplicationGraph_js_1 = require("./javascriptApplicationGraph.js");
var digests_js_1 = require("../digests.js");
var digests_js_2 = require("../digests.js");
var evidenceIdSchema = (0, digests_js_2.prefixedDigestSchema)("ev");
var nodeIdSchema = (0, digests_js_2.prefixedDigestSchema)("jag_node");
var edgeIdSchema = (0, digests_js_2.prefixedDigestSchema)("jag_edge");
var boundedTextSchema = zod_1.z.string().min(1);
/** Matching mode for a literal seed: string seeds default to containment. */
var featureSeedMatchMode = function (seed) { var _a; return (_a = seed.match) !== null && _a !== void 0 ? _a : (seed.kind === "string" ? "contains" : "exact"); };
exports.featureSeedMatchMode = featureSeedMatchMode;
var apiSeedSchema = zod_1.z.union([
    zod_1.z.strictObject({
        kind: zod_1.z.literal("api"),
        value: boundedTextSchema,
        match: zod_1.z.enum(["exact", "contains"]).nullable().default(null),
        case_sensitive: zod_1.z.boolean().default(false),
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("api"),
        value: zod_1.z.literal(""),
        match: zod_1.z.literal("exact"),
        case_sensitive: zod_1.z.boolean().default(false),
    }),
]);
var apiPathSeedSchema = zod_1.z.union([
    zod_1.z.strictObject({
        kind: zod_1.z.literal("api"),
        value: boundedTextSchema,
        match: zod_1.z.enum(["exact", "contains"]).nullable().default(null),
        case_sensitive: zod_1.z.boolean().default(false),
        entry_path: zod_1.z.array(zod_1.z.string()).min(1),
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("api"),
        value: zod_1.z.literal(""),
        match: zod_1.z.literal("exact"),
        case_sensitive: zod_1.z.boolean().default(false),
        entry_path: zod_1.z.array(zod_1.z.string()).min(1),
    }),
]);
/**
 * Literal starting point for one application feature trace. An empty value,
 * such as the channel in `ipcMain.handle("")`, must be an explicit exact
 * literal seed: empty containment would select every node.
 */
exports.applicationFeatureSeedSchema = zod_1.z.union([
    zod_1.z.strictObject({
        kind: zod_1.z.enum([
            "node-id",
            "route",
            "string",
            "channel",
            "module",
            "native-export",
        ]),
        value: boundedTextSchema,
        match: zod_1.z.enum(["exact", "contains"]).nullable().default(null),
        case_sensitive: zod_1.z.boolean().default(false),
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.enum(["route", "string", "channel", "module", "native-export"]),
        value: zod_1.z.literal(""),
        match: zod_1.z.literal("exact"),
        case_sensitive: zod_1.z.boolean().default(false),
    }),
    apiSeedSchema,
    apiPathSeedSchema,
]);
/** Check unique native identities before projecting an application trace. */
var validateApplicationTraceIdentities = function (input, context) {
    var ids = input.native_observations.map(function (_a) {
        var id = _a.evidence_id;
        return id;
    });
    if (new Set(ids).size !== ids.length)
        context.addIssue({
            code: "custom",
            path: ["native_observations"],
            message: "Native observations must be unique",
        });
};
/** Validate native trace identities without capturing their complete Evidence. */
exports.applicationTraceIdentitiesSchema = zod_1.z
    .object({
    native_observations: zod_1.z.array(zod_1.z.object({ evidence_id: evidenceIdSchema })),
})
    .superRefine(validateApplicationTraceIdentities);
/** Evidence-backed application graph and feature seed. */
exports.traceApplicationFeatureInputSchema = zod_1.z
    .strictObject({
    application: evidence_js_1.evidenceSchema,
    native_observations: zod_1.z.array(evidence_js_1.evidenceSchema).default([]),
    seed: exports.applicationFeatureSeedSchema,
    direction: zod_1.z.enum(["outgoing", "incoming", "both"]).default("both"),
})
    .superRefine(validateApplicationTraceIdentities);
var seedMatchSchema = zod_1.z.strictObject({
    node_id: nodeIdSchema,
    kind: zod_1.z.string().min(1),
    basis: zod_1.z.enum(["node-id", "label", "identity", "property"]),
    field: zod_1.z.string().min(1),
});
var tracePathSchema = zod_1.z.strictObject({
    path_id: (0, digests_js_2.prefixedDigestSchema)("jatp"),
    start_node_id: nodeIdSchema,
    end_node_id: nodeIdSchema,
    end_kind: zod_1.z.string().min(1),
    node_ids: zod_1.z.array(nodeIdSchema).min(1),
    edge_ids: zod_1.z.array(edgeIdSchema),
    authorities: zod_1.z.array(zod_1.z.string().min(1)),
    contains_inference: zod_1.z.boolean(),
});
var nativeHandoffSchema = zod_1.z.strictObject({
    native_node_id: nodeIdSchema,
    artifact_sha256: digests_js_1.digestSchema,
    artifact_path: zod_1.z.string().min(1).nullable(),
    export_node_ids: zod_1.z.array(nodeIdSchema),
    requested_exports: zod_1.z.array(boundedTextSchema),
    status: zod_1.z.enum(["evidence-linked", "requires-provider-analysis"]),
    providers: zod_1.z.array(evidence_js_1.providerSchema),
    evidence_ids: zod_1.z.array(evidenceIdSchema),
    recommended_tools: zod_1.z.array(zod_1.z.enum([
        "open_binary",
        "binary_overview",
        "search_procedures",
        "analyze_function",
        "xrefs",
    ])),
});
/** Evidence-preserving complete reachable subgraph and native-analysis handoffs. */
exports.applicationFeatureTraceResultSchema = zod_1.z.strictObject({
    trace_id: (0, digests_js_2.prefixedDigestSchema)("jatr"),
    source_evidence_id: evidenceIdSchema,
    source_graph_id: (0, digests_js_2.prefixedDigestSchema)("jag"),
    seed: exports.applicationFeatureSeedSchema,
    direction: zod_1.z.enum(["outgoing", "incoming", "both"]),
    seed_matches: zod_1.z.array(seedMatchSchema),
    graph: javascriptApplicationGraph_js_1.javascriptApplicationGraphSchema.nullable(),
    paths: zod_1.z.array(tracePathSchema),
    native_handoffs: zod_1.z.array(nativeHandoffSchema),
    summary: zod_1.z.strictObject({
        matched_seeds: zod_1.z.number().int().min(0),
        traced_nodes: zod_1.z.number().int().min(0),
        traced_edges: zod_1.z.number().int().min(0),
        terminal_paths: zod_1.z.number().int().min(0),
        native_handoffs: zod_1.z.number().int().min(0),
        observed_facts: zod_1.z.number().int().min(0),
        inferred_facts: zod_1.z.number().int().min(0),
        unknown_facts: zod_1.z.number().int().min(0),
        unavailable_facts: zod_1.z.number().int().min(0),
    }),
    coverage: zod_1.z.strictObject({
        status: zod_1.z.enum(["complete-within-source", "partial", "no-match"]),
        source_graph_status: zod_1.z.enum([
            "complete",
            "partial",
            "unknown",
            "unavailable",
        ]),
        total_seed_matches: zod_1.z.number().int().min(0),
    }),
    evidence_links: zod_1.z.array(evidenceIdSchema).min(1),
    limitations: zod_1.z.array(boundedTextSchema),
});
