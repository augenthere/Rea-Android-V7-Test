"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.javascriptApplicationGraphRecordSchema = exports.javascriptApplicationGraphInputSchema = exports.applicationEdgeSchema = exports.applicationEdgeInputSchema = exports.applicationNodeSchema = exports.applicationNodeInputSchema = exports.applicationNodeObservationSchema = exports.JAVASCRIPT_APPLICATION_RELATIONS = exports.JAVASCRIPT_APPLICATION_NODE_KINDS = void 0;
var zod_1 = require("zod");
var javascriptSourceMapPaths_js_1 = require("./javascriptSourceMapPaths.js");
var javascriptApplicationEvidenceSchemas_js_1 = require("./javascriptApplicationEvidenceSchemas.js");
var jsonValue_js_1 = require("../jsonValue.js");
var digests_js_1 = require("../digests.js");
var boundedTextSchema = zod_1.z.string().min(1);
/** Node kinds admitted by JavaScript Application Graph. */
exports.JAVASCRIPT_APPLICATION_NODE_KINDS = [
    "package",
    "installer",
    "artifact",
    "asar-entry",
    "electron-main",
    "electron-preload",
    "electron-renderer",
    "electron-utility",
    "javascript-asset",
    "javascript-chunk",
    "javascript-module",
    "javascript-expression",
    "source-map",
    "source-module",
    "browser-window",
    "frame",
    "target",
    "context-bridge-api",
    "ipc-channel",
    "ipc-handler",
    "worker",
    "service-worker",
    "endpoint",
    "storage",
    "native-addon",
    "native-export",
    "managed-assembly",
    "managed-module",
    "managed-type",
    "managed-method",
    "managed-field",
    "managed-pinvoke-import",
    "managed-native-implementation",
    "runtime-script-instance",
    "unknown",
];
/** Provider-neutral application entity categories. */
var applicationNodeKindSchema = zod_1.z.enum(exports.JAVASCRIPT_APPLICATION_NODE_KINDS);
/** Directed relations admitted by JavaScript Application Graph. */
exports.JAVASCRIPT_APPLICATION_RELATIONS = [
    "contains",
    "loads",
    "imports",
    "maps_to",
    "exposes",
    "sends",
    "invokes",
    "handles",
    "calls",
    "persists_to",
    "observed_as",
    "changed_from",
];
/** Provider-neutral relation categories. */
var applicationRelationSchema = zod_1.z.enum(exports.JAVASCRIPT_APPLICATION_RELATIONS);
var applicationPropertiesSchema = zod_1.z.record(zod_1.z.string().min(1), jsonValue_js_1.jsonValueSchema);
/** One node observation before its semantic identifier is derived. */
var applicationNodeObservationBaseSchema = zod_1.z.strictObject({
    label: zod_1.z.string().min(1).nullable(),
    source_map_reference: javascriptSourceMapPaths_js_1.javascriptSourceMapReferenceSchema.nullable(),
    properties: applicationPropertiesSchema,
    evidence: javascriptApplicationEvidenceSchemas_js_1.applicationGraphEvidenceSchema,
});
var applicationNodeObservationInputSchema = applicationNodeObservationBaseSchema.extend({
    source_map_reference: javascriptSourceMapPaths_js_1.javascriptSourceMapReferenceSchema
        .nullable()
        .default(null),
});
/** One immutable, evidence-bearing observation attached to an entity. */
exports.applicationNodeObservationSchema = applicationNodeObservationBaseSchema.extend({
    observation_id: (0, digests_js_1.prefixedDigestSchema)("jag_observation"),
    identifier_strategy: zod_1.z.strictObject({
        strategy: zod_1.z.literal("semantic-content-sha256"),
        stability: zod_1.z.literal("observation-exact"),
    }),
});
/** One application entity before its stable identifier is derived. */
exports.applicationNodeInputSchema = zod_1.z.strictObject({
    kind: applicationNodeKindSchema,
    identity: javascriptApplicationEvidenceSchemas_js_1.applicationNodeIdentitySchema,
    observations: zod_1.z.array(applicationNodeObservationInputSchema).min(1),
});
/** One stable application entity with one or more bounded observations. */
exports.applicationNodeSchema = zod_1.z.strictObject({
    node_id: (0, digests_js_1.prefixedDigestSchema)("jag_node"),
    kind: applicationNodeKindSchema,
    identity: javascriptApplicationEvidenceSchemas_js_1.applicationNodeIdentitySchema,
    observations: zod_1.z.array(exports.applicationNodeObservationSchema).min(1),
});
/** One directed relationship before its semantic identifier is derived. */
exports.applicationEdgeInputSchema = zod_1.z.strictObject({
    source_node_id: (0, digests_js_1.prefixedDigestSchema)("jag_node"),
    target_node_id: (0, digests_js_1.prefixedDigestSchema)("jag_node"),
    relation: applicationRelationSchema,
    properties: applicationPropertiesSchema,
    evidence: javascriptApplicationEvidenceSchemas_js_1.applicationGraphEvidenceSchema,
});
/** One directed, evidence-bearing application relationship. */
exports.applicationEdgeSchema = exports.applicationEdgeInputSchema.extend({
    edge_id: (0, digests_js_1.prefixedDigestSchema)("jag_edge"),
    identifier_strategy: zod_1.z.strictObject({
        strategy: zod_1.z.literal("semantic-content-sha256"),
        stability: zod_1.z.literal("relationship-exact"),
    }),
});
/** Graph content before its top-level semantic identifier is derived. */
exports.javascriptApplicationGraphInputSchema = zod_1.z.strictObject({
    schema: zod_1.z.literal("JavaScriptApplicationGraph"),
    root_node_ids: zod_1.z.array((0, digests_js_1.prefixedDigestSchema)("jag_node")).min(1),
    nodes: zod_1.z.array(exports.applicationNodeSchema).min(1),
    edges: zod_1.z.array(exports.applicationEdgeSchema),
    coverage: javascriptApplicationEvidenceSchemas_js_1.applicationCoverageSchema,
    limitations: zod_1.z.array(boundedTextSchema),
});
/** Strict stored shape for a JavaScript Application Graph. */
exports.javascriptApplicationGraphRecordSchema = exports.javascriptApplicationGraphInputSchema.extend({
    graph_id: (0, digests_js_1.prefixedDigestSchema)("jag"),
});
