"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.webSourceLocationResultSchema = exports.WEB_SOURCE_MAP_LIMITS = exports.webSourceMapReportSchema = exports.webSourceMapMatchSchema = exports.webSourceLocationInputSchema = exports.webSourcePositionSchema = void 0;
var zod_1 = require("zod");
var digests_js_1 = require("./digests.js");
var localPath_js_1 = require("./localPath.js");
var webScriptExport_js_1 = require("./webScriptExport.js");
var webScriptArtifacts_js_1 = require("./webScriptArtifacts.js");
/** JavaScript source-map positions use UTF-16 columns and one-based lines. */
exports.webSourcePositionSchema = zod_1.z.strictObject({
    line: zod_1.z.number().int().min(1),
    column: zod_1.z.number().int().min(0),
});
/** Trace one explicit generated position through an explicitly paired local map. */
exports.webSourceLocationInputSchema = webScriptArtifacts_js_1.selectedWebScriptInputSchema.extend({
    source_map: zod_1.z.strictObject({
        path: localPath_js_1.localPathStringSchema.describe("Absolute local source-map path; no fetch"),
        url: zod_1.z
            .string()
            .min(1)
            .describe("Explicit source-map URL context used to resolve original source names"),
    }),
    generated_position: exports.webSourcePositionSchema,
});
var originalContentSchema = zod_1.z.discriminatedUnion("state", [
    zod_1.z.strictObject({
        state: zod_1.z.literal("embedded"),
        text: zod_1.z.string(),
        utf8_sha256: digests_js_1.digestSchema,
        utf8_bytes: zod_1.z.number().int().min(0),
        representation: zod_1.z.literal("UTF-8 encoding of decoded sourcesContent text"),
    }),
    zod_1.z.strictObject({
        state: zod_1.z.literal("unavailable"),
        reason: zod_1.z.literal("sourcesContent-not-retained"),
    }),
]);
/** Keep every matching segment, including anonymous mappings and duplicate URLs. */
exports.webSourceMapMatchSchema = zod_1.z.discriminatedUnion("state", [
    zod_1.z.strictObject({ state: zod_1.z.literal("generated-only") }),
    zod_1.z.strictObject({
        state: zod_1.z.literal("mapped"),
        flattened_source_index: zod_1.z.number().int().min(0),
        section_path: zod_1.z.array(zod_1.z.number().int().min(0)),
        source_index: zod_1.z.number().int().min(0),
        reported_source: zod_1.z.string().nullable(),
        reported_source_root: zod_1.z.string().nullable(),
        resolved_url: zod_1.z.string().nullable(),
        ignored: zod_1.z.boolean(),
        content: originalContentSchema,
        original_position: exports.webSourcePositionSchema.extend({
            offset: zod_1.z.number().int().min(0).nullable(),
            content_position: zod_1.z.enum([
                "verified-in-embedded-text",
                "outside-embedded-text",
                "content-unavailable",
            ]),
        }),
        name: zod_1.z.string().nullable(),
    }),
]);
/** Codec observations; map association and deployment authenticity remain selected context. */
exports.webSourceMapReportSchema = zod_1.z.strictObject({
    source_map_sha256: digests_js_1.digestSchema,
    url_context: zod_1.z.string().min(1),
    engine: zod_1.z.strictObject({ id: zod_1.z.string().min(1), version: zod_1.z.string().min(1) }),
    runtime: zod_1.z.discriminatedUnion("id", [
        zod_1.z.strictObject({
            id: zod_1.z.literal("node-v8"),
            version: zod_1.z.string().min(1),
            v8_heap_limit_bytes: zod_1.z.number().int().min(1),
        }),
        // Bun reports V8-shaped heap statistics but does not enforce V8 heap flags.
        // On Windows REA instead enforces a Job Object commit limit on the codec.
        zod_1.z.strictObject({
            id: zod_1.z.literal("bun"),
            version: zod_1.z.string().min(1),
            node_compatibility_version: zod_1.z.string().min(1),
            v8_heap_limit_bytes: zod_1.z.null(),
            process_memory_limit_bytes: zod_1.z.number().int().min(1).nullable(),
        }),
    ]),
    format: zod_1.z.enum(["regular", "indexed"]),
    reported_file: zod_1.z.string().nullable(),
    lookup: zod_1.z.strictObject({
        requested: exports.webSourcePositionSchema,
        matched_generated_position: exports.webSourcePositionSchema.nullable(),
        semantics: zod_1.z.literal("greatest generated position <= requested, across lines; all equal-position segments"),
        location_units: zod_1.z.literal("one-based lines; zero-based UTF-16 columns"),
    }),
    matches: zod_1.z.array(exports.webSourceMapMatchSchema),
    diagnostics: zod_1.z.array(zod_1.z.string()),
});
/** Bounds for complete source-map evidence and upstream decoded layouts. */
exports.WEB_SOURCE_MAP_LIMITS = {
    mapBytes: 4 * 1024 * 1024,
    outputBytes: 32 * 1024 * 1024,
    decodedRows: 262144,
    decodedSegments: 262144,
    decodedRecords: 262144,
    sectionDepth: 64,
    decodeTimeoutMs: 20000,
    /** V8 old-generation heap for the codec, and its Bun process budget. */
    codecHeapMiB: 192,
};
/** Selected capture/map byte identities and complete point attribution inline. */
exports.webSourceLocationResultSchema = exports.webSourceMapReportSchema.extend({
    manifest: webScriptArtifacts_js_1.capturedWebManifestIdentitySchema,
    source: webScriptArtifacts_js_1.webArtifactFileSchema.extend({
        script_index: zod_1.z.number().int().min(0),
        script: webScriptExport_js_1.exportedWebScriptSchema,
    }),
    source_map: webScriptArtifacts_js_1.webArtifactFileSchema.extend({
        url: zod_1.z.string().min(1),
        association: zod_1.z.literal("caller-selected"),
    }),
    generated_offset: zod_1.z.number().int().min(0),
    source_authenticity: zod_1.z.literal("unknown"),
    execution: zod_1.z.literal("unknown"),
    limitations: zod_1.z.array(zod_1.z.string()),
});
