"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.javascriptModuleReferenceSchema = exports.javascriptModuleReferencesRequestSchema = void 0;
var zod_1 = require("zod");
var digests_js_1 = require("../digests.js");
var javascriptApplicationEvidenceSchemas_js_1 = require("../javascript/javascriptApplicationEvidenceSchemas.js");
var moduleKindSchema = zod_1.z.enum([
    "javascript-asset",
    "javascript-module",
    "source-module",
]);
/** Exact filters over retained owner facts; paths are not filesystem lookups. */
exports.javascriptModuleReferencesRequestSchema = zod_1.z.strictObject({
    kind: zod_1.z.literal("javascript"),
    collection: zod_1.z.literal("modules"),
    projection: zod_1.z.literal("references"),
    where: zod_1.z
        .strictObject({
        path: zod_1.z.string().nullable().optional(),
        kind: moduleKindSchema.optional(),
    })
        .default({}),
    offset: zod_1.z.number().int().nonnegative().default(0),
    limit: zod_1.z.number().int().positive().default(64),
});
/** Unique support states, without promoting mixed observations to one fact. */
var basisSchema = zod_1.z.strictObject({
    authority: javascriptApplicationEvidenceSchemas_js_1.applicationGraphEvidenceSchema.shape.authority,
    state: javascriptApplicationEvidenceSchemas_js_1.applicationGraphEvidenceSchema.shape.state,
    confidence: javascriptApplicationEvidenceSchemas_js_1.applicationGraphEvidenceSchema.shape.confidence,
});
/** Reusable facts rather than task-specific dependency interpretations. */
exports.javascriptModuleReferenceSchema = zod_1.z.strictObject({
    node_id: (0, digests_js_1.prefixedDigestSchema)("jag_node"),
    kind: moduleKindSchema,
    path: zod_1.z.string().nullable(),
    identity: javascriptApplicationEvidenceSchemas_js_1.applicationNodeIdentitySchema,
    retained_source_range_count: zod_1.z.number().int().nonnegative(),
    basis: zod_1.z.array(basisSchema).min(1),
});
