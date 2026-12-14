"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.webMcpDiscoverySchema = exports.discoverWebMcpToolsInputSchema = void 0;
var zod_1 = require("zod");
var browserCompleteness_js_1 = require("./browserCompleteness.js");
var browserObservation_js_1 = require("./browserObservation.js");
var browserObservationSchemas_js_1 = require("./browserObservationSchemas.js");
var jsonValue_js_1 = require("./jsonValue.js");
var digests_js_1 = require("./../domain/digests.js");
/** Input for passive discovery of page-registered WebMCP tools. */
exports.discoverWebMcpToolsInputSchema = zod_1.z.strictObject({
    cdp_endpoint: browserObservation_js_1.browserObservationEndpointSchema,
    allowed_origins: browserObservation_js_1.browserAllowedOriginsSchema,
    target_id: zod_1.z.string().trim().min(1),
    observation_ms: zod_1.z.number().int().min(0).default(100),
});
var webMcpToolSchema = zod_1.z.object({
    tool_key: (0, digests_js_1.prefixedDigestSchema)("webmcp"),
    name: zod_1.z.string(),
    description: zod_1.z.string(),
    frame_id: zod_1.z.string(),
    frame_url: zod_1.z.string(),
    owner_origin: zod_1.z.string(),
    declaration_kind: zod_1.z.enum(["declarative", "imperative"]),
    input_schema: jsonValue_js_1.jsonValueSchema.nullable(),
    input_schema_sha256: digests_js_1.digestSchema.nullable(),
    annotations: zod_1.z.object({
        read_only: zod_1.z.boolean().nullable(),
        untrusted_content: zod_1.z.boolean().nullable(),
        // Absent when this annotation was not recorded or its protocol value was invalid; null
        // distinguishes a declaration that omitted it from a declared false.
        consequential: zod_1.z.boolean().nullable().optional(),
        autosubmit: zod_1.z.boolean().nullable(),
    }),
    registration_source: zod_1.z
        .object({
        url: zod_1.z.string(),
        line: zod_1.z.number().int().min(0).nullable(),
        column: zod_1.z.number().int().min(0).nullable(),
    })
        .nullable(),
    trust: zod_1.z.literal("page-declared-untrusted"),
});
/** Passive WebMCP inventory; it intentionally has no invocation surface. */
exports.webMcpDiscoverySchema = zod_1.z.object({
    browser: browserObservationSchemas_js_1.browserVersionSchema,
    target: zod_1.z.object({
        target_id: zod_1.z.string(),
        url: zod_1.z.string(),
        origin: zod_1.z.string(),
    }),
    status: zod_1.z.enum(["available", "unavailable"]),
    tools: zod_1.z.object({
        total: zod_1.z.number().int().min(0),
        items: zod_1.z.array(webMcpToolSchema),
    }),
    completeness: browserCompleteness_js_1.browserCompletenessSchema,
    limitations: zod_1.z.array(zod_1.z.string()),
});
