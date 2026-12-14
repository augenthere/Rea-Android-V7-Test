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
exports.webModuleTraceResultSchema = exports.webModuleResolutionSchema = exports.webModuleImportSchema = exports.webModuleFileSchema = exports.webModuleTraceInputSchema = void 0;
var zod_1 = require("zod");
var digests_js_1 = require("./digests.js");
var localPath_js_1 = require("./localPath.js");
var webScriptExport_js_1 = require("./webScriptExport.js");
/** Inspect one captured script's native ES module relationships. */
exports.webModuleTraceInputSchema = zod_1.z.strictObject({
    manifest_path: localPath_js_1.localPathStringSchema.describe("Absolute path to an export_web_scripts manifest"),
    script_index: zod_1.z
        .number()
        .int()
        .min(0)
        .describe("Zero-based index in manifest.scripts"),
    importer_url: zod_1.z
        .string()
        .min(1)
        .optional()
        .describe("Explicit HTTP(S) module URL; useful when captured inline/base context is unknown"),
    import_map: zod_1.z
        .strictObject({
        path: localPath_js_1.localPathStringSchema.describe("Absolute local import-map JSON path; no fetch"),
        base_url: zod_1.z
            .string()
            .min(1)
            .describe("Explicit HTTP(S) base for the selected map"),
    })
        .optional(),
});
/** Byte identity of one selected local artifact. */
exports.webModuleFileSchema = zod_1.z.strictObject({
    path: zod_1.z.string().min(1),
    sha256: digests_js_1.digestSchema,
    bytes: zod_1.z.number().int().min(0),
});
var positionSchema = zod_1.z.strictObject({
    offset: zod_1.z.number().int().min(0),
    line: zod_1.z.number().int().min(1),
    column: zod_1.z.number().int().min(0),
});
/** Parser observations do not assert that a dependency was loaded. */
exports.webModuleImportSchema = zod_1.z.strictObject({
    kind: zod_1.z.enum(["static-import", "re-export", "dynamic-import"]),
    specifier: zod_1.z.string().nullable(),
    expression: zod_1.z.string(),
    start: positionSchema,
    end: positionSchema,
});
/** Native resolver output, including the engine's exact failure text. */
exports.webModuleResolutionSchema = zod_1.z.discriminatedUnion("state", [
    zod_1.z.strictObject({ state: zod_1.z.literal("resolved"), url: zod_1.z.string().min(1) }),
    zod_1.z.strictObject({ state: zod_1.z.literal("rejected"), message: zod_1.z.string() }),
]);
var candidateSchema = zod_1.z.strictObject({
    script_index: zod_1.z.number().int().min(0),
    match: zod_1.z.enum(["exact-reported-url", "response-url-without-fragment"]),
    script: webScriptExport_js_1.exportedWebScriptSchema,
});
/** Complete outgoing imports with captured candidates and explicit unknowns. */
exports.webModuleTraceResultSchema = zod_1.z.strictObject({
    manifest: exports.webModuleFileSchema.extend(__assign({ reported_output_directory: zod_1.z.string() }, webScriptExport_js_1.webScriptExportManifestSchema.pick({
        capture_path: true,
        capture_sha256: true,
        capture_kind: true,
        capture_completeness: true,
        source_evidence_id: true,
    }).shape)),
    source: exports.webModuleFileSchema.extend({
        script_index: zod_1.z.number().int().min(0),
        script: webScriptExport_js_1.exportedWebScriptSchema,
    }),
    importer: zod_1.z.strictObject({
        url: zod_1.z.string().min(1),
        basis: zod_1.z.enum(["caller-selected", "reported-source-url"]),
    }),
    import_map: exports.webModuleFileSchema
        .extend({ base_url: zod_1.z.string().min(1) })
        .nullable(),
    parser: zod_1.z.strictObject({
        state: zod_1.z.enum(["parsed", "unparseable"]),
        diagnostics: zod_1.z.array(zod_1.z.string()),
        location_units: zod_1.z.literal("UTF-16 offsets and columns; one-based lines"),
    }),
    engine: zod_1.z
        .strictObject({ id: zod_1.z.string().min(1), version: zod_1.z.string().min(1) })
        .nullable(),
    imports: zod_1.z.array(exports.webModuleImportSchema.extend({
        resolution: zod_1.z.union([
            exports.webModuleResolutionSchema,
            zod_1.z.strictObject({
                state: zod_1.z.literal("unknown"),
                reason: zod_1.z.literal("computed-specifier"),
            }),
        ]),
        captured_candidates: zod_1.z.array(candidateSchema),
        execution: zod_1.z.literal("unknown"),
    })),
    diagnostics: zod_1.z.array(zod_1.z.string()),
    limitations: zod_1.z.array(zod_1.z.string()),
});
