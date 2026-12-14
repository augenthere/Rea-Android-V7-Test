"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.javaScriptSemanticQueryResultSchema = exports.javaScriptSemanticQueryInputSchema = exports.javaScriptSemanticQuerySeedSchema = void 0;
var zod_1 = require("zod");
var javascriptSemanticGraphSchemas_js_1 = require("./javascriptSemanticGraphSchemas.js");
var digests_js_1 = require("../digests.js");
var digests_js_2 = require("../digests.js");
var semanticNodeIdSchema = (0, digests_js_2.prefixedDigestSchema)("jsrg_node");
var literalValueSchema = zod_1.z.union([
    zod_1.z.string(),
    zod_1.z.number(),
    zod_1.z.boolean(),
    zod_1.z.null(),
]);
var literalSeedSchema = zod_1.z.strictObject({
    kind: zod_1.z.literal("literal"),
    value: literalValueSchema,
});
/** Authenticated starting points accepted by semantic tracing. */
exports.javaScriptSemanticQuerySeedSchema = zod_1.z.discriminatedUnion("kind", [
    zod_1.z.strictObject({
        kind: zod_1.z.literal("semantic-node"),
        node_id: semanticNodeIdSchema,
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("application-node"),
        node_id: (0, digests_js_2.prefixedDigestSchema)("jag_node"),
    }),
    literalSeedSchema,
    zod_1.z.strictObject({
        kind: zod_1.z.literal("function"),
        fingerprint_sha256: digests_js_1.digestSchema,
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("property"),
        name: zod_1.z.string(),
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("endpoint"),
        value: zod_1.z.string().min(1),
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("event"),
        name: zod_1.z.string().min(1),
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("boundary-field"),
        field: zod_1.z.string().min(1),
    }),
]);
/** Parsed pure-domain query over one authenticated companion graph. */
exports.javaScriptSemanticQueryInputSchema = zod_1.z.strictObject({
    seed: exports.javaScriptSemanticQuerySeedSchema,
    direction: zod_1.z.enum([
        "backward-provenance",
        "forward-influence",
        "callers",
        "ownership",
    ]),
    allowed_relations: zod_1.z
        .array(zod_1.z.enum(javascriptSemanticGraphSchemas_js_1.JAVASCRIPT_SEMANTIC_RELATIONS))
        .min(1)
        .optional(),
    include_ambiguous_dynamic_edges: zod_1.z.boolean().default(false),
    expected: zod_1.z
        .strictObject({
        role: zod_1.z.enum(["source", "sink"]),
        classes: zod_1.z.array(zod_1.z.enum(javascriptSemanticGraphSchemas_js_1.JAVASCRIPT_SEMANTIC_NODE_KINDS)).min(1),
    })
        .nullable()
        .default(null),
});
/** Deterministic semantic trace result. */
exports.javaScriptSemanticQueryResultSchema = zod_1.z.strictObject({
    query_id: (0, digests_js_2.prefixedDigestSchema)("jsrq"),
    source_graph_id: (0, digests_js_2.prefixedDigestSchema)("jsrg"),
    seed: exports.javaScriptSemanticQuerySeedSchema,
    direction: exports.javaScriptSemanticQueryInputSchema.shape.direction,
    status: zod_1.z.enum(["found", "no-match", "ambiguous", "partial", "unsupported"]),
    seed_node_ids: zod_1.z.array(semanticNodeIdSchema),
    evidence_contexts: zod_1.z.array(javascriptSemanticGraphSchemas_js_1.javaScriptSemanticEvidenceContextSchema),
    nodes: zod_1.z.array(javascriptSemanticGraphSchemas_js_1.javaScriptSemanticNodeSchema),
    relations: zod_1.z.array(javascriptSemanticGraphSchemas_js_1.javaScriptSemanticRelationSchema),
    unknowns: zod_1.z.array(javascriptSemanticGraphSchemas_js_1.javaScriptSemanticUnknownSchema),
    expected_match_node_ids: zod_1.z.array(semanticNodeIdSchema),
    summary: zod_1.z.strictObject({
        total_seed_matches: zod_1.z.number().int().min(0),
        traversed_nodes: zod_1.z.number().int().min(0),
        traversed_relations: zod_1.z.number().int().min(0),
        traversed_functions: zod_1.z.number().int().min(0),
        traversed_modules: zod_1.z.number().int().min(0),
        relevant_unknowns: zod_1.z.number().int().min(0),
    }),
    coverage: zod_1.z.strictObject({
        status: zod_1.z.enum(["complete", "partial", "unavailable"]),
    }),
    limitations: zod_1.z.array(zod_1.z.string().min(1)),
});
