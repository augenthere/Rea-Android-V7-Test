"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.webScriptExportResultSchema = exports.webScriptExportManifestSchema = exports.exportedWebScriptSchema = exports.exportWebScriptsInputSchema = void 0;
var zod_1 = require("zod");
var browserCompleteness_js_1 = require("./browserCompleteness.js");
var browserScenarioCaptureValues_js_1 = require("./browserScenarioCaptureValues.js");
var digests_js_1 = require("./digests.js");
var localPath_js_1 = require("./localPath.js");
/** Export already captured scripts into one absent, caller-selected directory. */
exports.exportWebScriptsInputSchema = zod_1.z.strictObject({
    capture_path: localPath_js_1.localPathStringSchema.describe("Absolute filesystem path to saved inspect_web_page or capture_browser_scenario JSON, normalized result or complete Evidence"),
    output_directory: localPath_js_1.localPathStringSchema.describe("Absolute absent filesystem directory for verified scripts and manifest; parent directory must exist"),
});
var sourceSchema = zod_1.z.discriminatedUnion("kind", [
    zod_1.z.strictObject({
        kind: zod_1.z.literal("page-script"),
        script_key: zod_1.z.string().min(1),
        frame_id: zod_1.z.string().nullable(),
        is_module: zod_1.z.boolean().nullable(),
        language: zod_1.z.string().nullable(),
        source_map_url: zod_1.z.string().nullable(),
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("scenario-response"),
        transaction_id: zod_1.z.string().min(1),
        request_sequence: zod_1.z.number().int().min(1),
        response_sequence: zod_1.z.number().int().min(1).nullable(),
        status: zod_1.z.number().nullable(),
    }),
]);
/** Exact retained-source identity and publication outcome. */
exports.exportedWebScriptSchema = zod_1.z.strictObject({
    source: sourceSchema,
    url: zod_1.z.string(),
    content: zod_1.z.discriminatedUnion("state", [
        zod_1.z.strictObject({
            state: zod_1.z.literal("exported"),
            relative_path: zod_1.z.string().min(1),
            layout: zod_1.z.enum(["url-path", "isolated"]),
            layout_reason: zod_1.z.string().nullable(),
            sha256: digests_js_1.digestSchema,
            bytes: zod_1.z.number().int().min(0),
            media_type: zod_1.z.string().nullable(),
            redacted: zod_1.z.boolean().nullable(),
            representation: zod_1.z.enum([
                "debugger-source-utf8",
                "playwright-response-body-bytes",
                // Accept already-saved exports from before the response representation
                // was narrowed to the Playwright API result.
                "browser-decoded-response-bytes",
            ]),
        }),
        zod_1.z.strictObject({
            state: zod_1.z.literal("unavailable"),
            reason: zod_1.z.string().min(1),
            message: zod_1.z.string().min(1),
        }),
    ]),
});
/** Persisted manifest, also returned inline without duplicating script bytes. */
exports.webScriptExportManifestSchema = zod_1.z.strictObject({
    capture_path: zod_1.z.string().min(1),
    capture_sha256: digests_js_1.digestSchema,
    capture_kind: zod_1.z.enum(["page-inspection", "browser-scenario"]),
    source_evidence_id: (0, digests_js_1.prefixedDigestSchema)("ev").nullable(),
    capture_completeness: zod_1.z.union([
        browserCompleteness_js_1.browserCompletenessSchema,
        browserScenarioCaptureValues_js_1.browserScenarioCompletenessSchema,
    ]),
    output_directory: zod_1.z.string().min(1),
    analysis_input: zod_1.z
        .strictObject({
        input_path: zod_1.z.string().min(1),
        format: zod_1.z.literal("directory"),
    })
        .nullable(),
    scripts: zod_1.z.array(exports.exportedWebScriptSchema),
    limitations: zod_1.z.array(zod_1.z.string()),
});
/** Verified publication including the digest of the persisted manifest. */
exports.webScriptExportResultSchema = exports.webScriptExportManifestSchema.extend({
    manifest: zod_1.z.strictObject({
        path: zod_1.z.string().min(1),
        sha256: digests_js_1.digestSchema,
        bytes: zod_1.z.number().int().min(0),
    }),
});
