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
exports.capturedWebManifestIdentitySchema = exports.selectedWebScriptArtifactsSchema = exports.webArtifactFileSchema = exports.selectedWebScriptInputSchema = void 0;
var zod_1 = require("zod");
var digests_js_1 = require("./digests.js");
var localPath_js_1 = require("./localPath.js");
var webScriptExport_js_1 = require("./webScriptExport.js");
/** Select one source from an existing captured-script export. */
exports.selectedWebScriptInputSchema = zod_1.z.strictObject({
    manifest_path: localPath_js_1.localPathStringSchema.describe("Absolute export_web_scripts manifest path"),
    script_index: zod_1.z
        .number()
        .int()
        .min(0)
        .describe("Zero-based index in manifest.scripts"),
});
/** Exact identity of one local file, independently read as bytes. */
exports.webArtifactFileSchema = zod_1.z.strictObject({
    path: zod_1.z.string().min(1),
    sha256: digests_js_1.digestSchema,
    bytes: zod_1.z.number().int().min(0),
});
/** Artifact-port report shared by capture-derived analyses. */
exports.selectedWebScriptArtifactsSchema = zod_1.z.strictObject({
    manifest: webScriptExport_js_1.webScriptExportManifestSchema,
    manifestFile: exports.webArtifactFileSchema,
    sourceFile: exports.webArtifactFileSchema,
    source: zod_1.z.string(),
});
/** Preserve original capture authority and completeness alongside the actual manifest identity. */
exports.capturedWebManifestIdentitySchema = exports.webArtifactFileSchema.extend(__assign({ reported_output_directory: zod_1.z.string() }, webScriptExport_js_1.webScriptExportManifestSchema.pick({
    capture_path: true,
    capture_sha256: true,
    capture_kind: true,
    capture_completeness: true,
    source_evidence_id: true,
}).shape));
