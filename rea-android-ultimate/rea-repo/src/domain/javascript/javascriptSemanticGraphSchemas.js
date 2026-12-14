"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.javaScriptSemanticGraphRecordSchema = exports.javaScriptSemanticGraphInputSchema = exports.javaScriptSemanticFingerprintSchema = exports.javaScriptSemanticFingerprintInputSchema = exports.javaScriptSemanticUnknownSchema = exports.javaScriptSemanticUnknownInputSchema = exports.JAVASCRIPT_SEMANTIC_UNKNOWN_REASONS = exports.javaScriptSemanticRelationSchema = exports.javaScriptSemanticRelationInputSchema = exports.javaScriptSemanticNodeSchema = exports.javaScriptSemanticNodeInputSchema = exports.JAVASCRIPT_SEMANTIC_RELATION_FAMILY = exports.JAVASCRIPT_SEMANTIC_RELATIONS = exports.JAVASCRIPT_SEMANTIC_RELATION_FAMILIES = exports.JAVASCRIPT_SEMANTIC_NODE_KINDS = exports.javaScriptSemanticEvidenceReferenceSchema = exports.javaScriptSemanticEvidenceContextSchema = void 0;
var zod_1 = require("zod");
var javascriptApplicationEvidenceSchemas_js_1 = require("./javascriptApplicationEvidenceSchemas.js");
var jsonValue_js_1 = require("../jsonValue.js");
var digests_js_1 = require("../digests.js");
var digests_js_2 = require("../digests.js");
var boundedTextSchema = zod_1.z.string().min(1);
var semanticNodeIdSchema = (0, digests_js_2.prefixedDigestSchema)("jsrg_node");
var semanticRelationIdSchema = zod_1.z
    .string()
    .regex(/^jsrg_relation_[a-f0-9]{64}$/u);
var semanticUnknownIdSchema = zod_1.z
    .string()
    .regex(/^jsrg_unknown_[a-f0-9]{64}$/u);
var semanticEvidenceContextIdSchema = zod_1.z
    .string()
    .regex(/^jsrg_evidence_[a-f0-9]{64}$/u);
/** One canonical owner for provenance shared by semantic graph facts. */
exports.javaScriptSemanticEvidenceContextSchema = javascriptApplicationEvidenceSchemas_js_1.applicationGraphEvidenceContextSchema.extend({
    context_id: semanticEvidenceContextIdSchema,
});
/** Location-specific reference to one exact graph-level evidence context. */
exports.javaScriptSemanticEvidenceReferenceSchema = zod_1.z.strictObject({
    context_id: semanticEvidenceContextIdSchema,
    location: javascriptApplicationEvidenceSchemas_js_1.applicationGraphEvidenceLocationSchema,
});
/** Semantic entity kinds admitted by JavaScript Semantic Relation Graph. */
exports.JAVASCRIPT_SEMANTIC_NODE_KINDS = [
    "module",
    "function",
    "parameter",
    "binding",
    "expression",
    "literal",
    "property-slot",
    "call-site",
    "return-site",
    "closure-capture",
    "promise",
    "task",
    "event",
    "listener",
    "timer",
    "child-process",
    "stdio",
    "signal",
    "config-source",
    "request",
    "response",
    "boundary",
    "resource",
    "unknown-frontier",
];
/** Required semantic-analysis coverage families. */
exports.JAVASCRIPT_SEMANTIC_RELATION_FAMILIES = [
    "boundary",
    "call-flow",
    "child-process",
    "closure",
    "configuration",
    "data-flow",
    "event",
    "object-flow",
    "promise-ownership",
    "request",
    "resource-lifecycle",
    "timer",
];
/** Directed semantic relations admitted by the graph. */
exports.JAVASCRIPT_SEMANTIC_RELATIONS = [
    "acquires",
    "aggregates",
    "aliases",
    "argument-to-parameter",
    "awaits",
    "calls",
    "cancels-timer",
    "captures",
    "chains",
    "coerces",
    "connects-stdio",
    "consumed-by",
    "constructs-request",
    "creates-promise",
    "defaults",
    "defines",
    "destructures",
    "detaches-task",
    "dispatches-candidate",
    "forwards-signal",
    "listens-error",
    "listens-exit",
    "owns",
    "overrides",
    "parses",
    "reads",
    "reads-argv",
    "reads-config",
    "reads-environment",
    "reads-property",
    "registers-listener",
    "releases",
    "removes-listener",
    "returns-task",
    "returns-to-call",
    "schedules-timer",
    "spawns",
    "spreads",
    "supplies-argv",
    "supplies-env",
    "supplies-request-field",
    "validates",
    "writes",
    "writes-property",
];
/** Map each semantic relation to its coverage family. */
exports.JAVASCRIPT_SEMANTIC_RELATION_FAMILY = {
    acquires: "resource-lifecycle",
    aggregates: "promise-ownership",
    aliases: "data-flow",
    "argument-to-parameter": "call-flow",
    awaits: "promise-ownership",
    calls: "call-flow",
    "cancels-timer": "timer",
    captures: "closure",
    chains: "promise-ownership",
    coerces: "boundary",
    "connects-stdio": "child-process",
    "consumed-by": "request",
    "constructs-request": "request",
    "creates-promise": "promise-ownership",
    defaults: "configuration",
    defines: "data-flow",
    destructures: "object-flow",
    "detaches-task": "promise-ownership",
    "dispatches-candidate": "event",
    "forwards-signal": "child-process",
    "listens-error": "child-process",
    "listens-exit": "child-process",
    owns: "promise-ownership",
    overrides: "configuration",
    parses: "boundary",
    reads: "data-flow",
    "reads-argv": "configuration",
    "reads-config": "configuration",
    "reads-environment": "configuration",
    "reads-property": "object-flow",
    "registers-listener": "event",
    releases: "resource-lifecycle",
    "removes-listener": "event",
    "returns-task": "promise-ownership",
    "returns-to-call": "call-flow",
    "schedules-timer": "timer",
    spawns: "child-process",
    spreads: "object-flow",
    "supplies-argv": "child-process",
    "supplies-env": "child-process",
    "supplies-request-field": "request",
    validates: "boundary",
    writes: "data-flow",
    "writes-property": "object-flow",
};
var relativePathSchema = zod_1.z
    .string()
    .min(1)
    .refine(function (path) {
    return !path.startsWith("/") &&
        path.split("/").every(function (part) { return !["", ".", ".."].includes(part); });
}, "Expected a normalized relative POSIX path without traversal");
var sourcePointSchema = zod_1.z.strictObject({
    line: zod_1.z.number().int().min(1),
    column: zod_1.z.number().int().min(0),
});
var sourceRangeSchema = zod_1.z
    .strictObject({ start: sourcePointSchema, end: sourcePointSchema })
    .superRefine(function (range, context) {
    if (range.end.line < range.start.line ||
        (range.end.line === range.start.line &&
            range.end.column < range.start.column))
        context.addIssue({
            code: "custom",
            path: ["end"],
            message: "Source range end must not precede its start",
        });
});
var semanticPropertiesSchema = zod_1.z.record(zod_1.z.string().min(1), jsonValue_js_1.jsonValueSchema);
var semanticNodeIdentitySchema = zod_1.z.strictObject({
    artifact_sha256: digests_js_1.digestSchema,
    module_path: relativePathSchema,
    source_range: sourceRangeSchema.nullable(),
    role_key: zod_1.z.string().min(1),
});
/** One semantic entity before its canonical identifier is derived. */
exports.javaScriptSemanticNodeInputSchema = zod_1.z.strictObject({
    kind: zod_1.z.enum(exports.JAVASCRIPT_SEMANTIC_NODE_KINDS),
    identity: semanticNodeIdentitySchema,
    function_node_id: semanticNodeIdSchema.nullable(),
    application_node_ids: zod_1.z.array((0, digests_js_2.prefixedDigestSchema)("jag_node")),
    label: zod_1.z.string().min(1).nullable(),
    properties: semanticPropertiesSchema,
    evidence: javascriptApplicationEvidenceSchemas_js_1.applicationGraphEvidenceSchema,
});
/** One exact, artifact-version semantic entity. */
exports.javaScriptSemanticNodeSchema = exports.javaScriptSemanticNodeInputSchema.extend({
    evidence: exports.javaScriptSemanticEvidenceReferenceSchema,
    node_id: semanticNodeIdSchema.describe("SHA-256 of the node kind and identity; stable for one artifact version."),
});
/** One directed semantic relationship before its ID is derived. */
exports.javaScriptSemanticRelationInputSchema = zod_1.z.strictObject({
    source_node_id: semanticNodeIdSchema,
    target_node_id: semanticNodeIdSchema,
    relation: zod_1.z.enum(exports.JAVASCRIPT_SEMANTIC_RELATIONS),
    resolution: zod_1.z.enum(["resolved", "candidate"]),
    properties: semanticPropertiesSchema,
    evidence: javascriptApplicationEvidenceSchemas_js_1.applicationGraphEvidenceSchema,
});
/** One canonical directed semantic relationship. */
exports.javaScriptSemanticRelationSchema = exports.javaScriptSemanticRelationInputSchema.extend({
    evidence: exports.javaScriptSemanticEvidenceReferenceSchema,
    relation_id: semanticRelationIdSchema.describe("SHA-256 of the exact relation content, including its evidence reference."),
});
/** Reasons semantic analysis can leave an explicit frontier. */
exports.JAVASCRIPT_SEMANTIC_UNKNOWN_REASONS = [
    "ambiguous-target",
    "bound-reached",
    "dynamic-call",
    "dynamic-property",
    "dynamic-scope",
    "eval-or-generated-code",
    "incomplete-module",
    "missing-source",
    "resource-limit",
    "unknown-value",
    "unsupported-syntax",
];
/** One unresolved semantic frontier before its ID is derived. */
exports.javaScriptSemanticUnknownInputSchema = zod_1.z.strictObject({
    node_id: semanticNodeIdSchema.nullable(),
    family: zod_1.z.enum(exports.JAVASCRIPT_SEMANTIC_RELATION_FAMILIES),
    relation_kinds: zod_1.z.array(zod_1.z.enum(exports.JAVASCRIPT_SEMANTIC_RELATIONS)).min(1),
    reason: zod_1.z.enum(exports.JAVASCRIPT_SEMANTIC_UNKNOWN_REASONS),
    detail: boundedTextSchema,
    candidate_node_ids: zod_1.z.array(semanticNodeIdSchema),
    evidence: javascriptApplicationEvidenceSchemas_js_1.applicationGraphEvidenceSchema,
});
/** One canonical unresolved semantic frontier. */
exports.javaScriptSemanticUnknownSchema = exports.javaScriptSemanticUnknownInputSchema.extend({
    evidence: exports.javaScriptSemanticEvidenceReferenceSchema,
    unknown_id: semanticUnknownIdSchema,
});
var fingerprintComponentsSchema = zod_1.z.strictObject({
    parameter_arity: zod_1.z.number().int().min(0),
    normalized_ast_sha256: digests_js_1.digestSchema,
    control_flow_sha256: digests_js_1.digestSchema,
    relation_shape_sha256: digests_js_1.digestSchema,
    literal_set_sha256: digests_js_1.digestSchema,
    effects: zod_1.z.array(zod_1.z.enum([
        "async",
        "child-process",
        "event",
        "network",
        "promise",
        "resource",
        "timer",
    ])),
});
/** One bounded rename-resistant function fingerprint. */
exports.javaScriptSemanticFingerprintInputSchema = zod_1.z.strictObject({
    function_node_id: semanticNodeIdSchema,
    algorithm: zod_1.z.literal("rea.javascript-semantic-function"),
    status: zod_1.z.enum(["complete", "partial", "unavailable"]),
    components: fingerprintComponentsSchema,
    limitations: zod_1.z.array(boundedTextSchema),
    evidence: javascriptApplicationEvidenceSchemas_js_1.applicationGraphEvidenceSchema,
});
/** One canonical function fingerprint record. */
exports.javaScriptSemanticFingerprintSchema = exports.javaScriptSemanticFingerprintInputSchema.extend({
    evidence: exports.javaScriptSemanticEvidenceReferenceSchema,
    fingerprint_id: (0, digests_js_2.prefixedDigestSchema)("jsrg_fingerprint"),
    fingerprint_sha256: digests_js_1.digestSchema,
});
var familyCoverageSchema = zod_1.z.strictObject({
    family: zod_1.z.enum(exports.JAVASCRIPT_SEMANTIC_RELATION_FAMILIES),
    status: zod_1.z.enum(["complete", "partial", "unknown", "unsupported"]),
    retained_relations: zod_1.z.number().int().min(0),
    omitted_relations: zod_1.z.number().int().min(0).nullable(),
    unknown_ids: zod_1.z.array(semanticUnknownIdSchema),
});
var graphCoverageSchema = zod_1.z.strictObject({
    status: zod_1.z.enum(["complete", "partial", "unknown", "unavailable"]),
    truncated: zod_1.z.boolean(),
    omitted_nodes: zod_1.z.number().int().min(0).nullable(),
    omitted_relations: zod_1.z.number().int().min(0).nullable(),
    limits: zod_1.z.array(zod_1.z.strictObject({
        name: zod_1.z.string().min(1),
        value: zod_1.z.number().int().min(0),
        unit: zod_1.z.enum(["items", "bytes", "milliseconds", "depth", "other"]),
    })),
    families: zod_1.z.array(familyCoverageSchema).length(12),
});
/** Graph content before its top-level commitment is derived. */
exports.javaScriptSemanticGraphInputSchema = zod_1.z.strictObject({
    schema: zod_1.z.literal("JavaScriptSemanticRelationGraph"),
    root_artifact_sha256: digests_js_1.digestSchema,
    application_graph_id: (0, digests_js_2.prefixedDigestSchema)("jag"),
    root_node_ids: zod_1.z.array(semanticNodeIdSchema).min(1),
    evidence_contexts: zod_1.z.array(exports.javaScriptSemanticEvidenceContextSchema),
    nodes: zod_1.z.array(exports.javaScriptSemanticNodeSchema).min(1),
    relations: zod_1.z.array(exports.javaScriptSemanticRelationSchema),
    fingerprints: zod_1.z.array(exports.javaScriptSemanticFingerprintSchema),
    unknowns: zod_1.z.array(exports.javaScriptSemanticUnknownSchema),
    coverage: graphCoverageSchema,
    limitations: zod_1.z.array(boundedTextSchema),
});
/** Stored JavaScript Semantic Relation Graph. */
exports.javaScriptSemanticGraphRecordSchema = exports.javaScriptSemanticGraphInputSchema.extend({
    graph_id: (0, digests_js_2.prefixedDigestSchema)("jsrg"),
});
