"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.javascriptRecoveryResultSchema = exports.javascriptRecoveryInputSchema = void 0;
var zod_1 = require("zod");
var digests_js_1 = require("../digests.js");
var javascriptApplicationAnalysis_js_1 = require("./javascriptApplicationAnalysis.js");
var localPath_js_1 = require("../localPath.js");
/** Recover derived readable modules from explicitly selected local scripts. */
exports.javascriptRecoveryInputSchema = zod_1.z.strictObject({
    path: localPath_js_1.localPathStringSchema.describe("Absolute path to a UTF-8 JavaScript file; never executed"),
    additional_paths: zod_1.z
        .array(localPath_js_1.localPathStringSchema)
        .max(16)
        .optional()
        .describe("Additional absolute UTF-8 JavaScript files recovered together with path; each is snapshotted separately so imports can resolve across related chunks. All inputs share a 64 MiB total budget"),
    output_directory: localPath_js_1.localPathStringSchema.describe("Absolute absent output directory; parent must exist"),
    extraction_mode: zod_1.z
        .enum(["structural", "heuristic", "inspection"])
        .default("structural")
        .describe("Structural module boundaries, heuristic fallback, or finer inspection-only regions"),
    rewrite_level: zod_1.z
        .enum(["minimal", "standard", "aggressive"])
        .default("standard")
        .describe("Upstream syntax recovery level; runtime equivalence remains unverified"),
});
var fileSchema = zod_1.z.strictObject({
    path: zod_1.z.string().min(1),
    sha256: digests_js_1.digestSchema,
    bytes: zod_1.z.number().int().nonnegative(),
});
var rangeSchema = zod_1.z.strictObject({
    start: zod_1.z.number().int().nonnegative(),
    end: zod_1.z.number().int().nonnegative(),
});
var sourceSchema = fileSchema.extend({
    snapshot_path: zod_1.z.string().min(1),
    published_copy: fileSchema,
});
/** Complete published artifacts and exact producer provenance for source recovery. */
exports.javascriptRecoveryResultSchema = zod_1.z.strictObject({
    source: sourceSchema,
    additional_sources: zod_1.z.array(sourceSchema).optional(),
    engine: zod_1.z.strictObject({
        id: zod_1.z.string().min(1),
        version: zod_1.z.string().min(1),
        executable: fileSchema,
        audited_source_revision: zod_1.z.string().min(1),
        executed_source_revision: zod_1.z.string().nullable(),
    }),
    options: zod_1.z.strictObject({
        extraction_mode: exports.javascriptRecoveryInputSchema.shape.extraction_mode.removeDefault(),
        rewrite_level: exports.javascriptRecoveryInputSchema.shape.rewrite_level.removeDefault(),
    }),
    status: zod_1.z.enum(["complete", "partial"]),
    detected_formats: zod_1.z.array(zod_1.z.string()),
    reported_safety: zod_1.z.string(),
    reported_strategy: zod_1.z.string(),
    reported_format: zod_1.z.string(),
    total: zod_1.z.number().int().nonnegative(),
    failed: zod_1.z.number().int().nonnegative(),
    modules: zod_1.z.array(zod_1.z.strictObject({
        reported_filename: zod_1.z.string().min(1),
        reported_status: zod_1.z.string().min(1),
        artifact: fileSchema,
        source_map: fileSchema.nullable(),
        provenance: zod_1.z.strictObject({
            reported_input: zod_1.z.string(),
            original_path: zod_1.z.string(),
            original_sha256: digests_js_1.digestSchema,
            extraction: zod_1.z.string(),
            byte_ranges: zod_1.z.array(rangeSchema),
            context_byte_ranges: zod_1.z.array(rangeSchema),
            range_semantics: zod_1.z.literal("half-open-utf8-bytes"),
        }),
    })),
    warnings: zod_1.z.array(zod_1.z.strictObject({
        filename: zod_1.z.string(),
        kind: zod_1.z.string(),
        is_error: zod_1.z.boolean(),
        message: zod_1.z.string(),
    })),
    report: fileSchema,
    provenance: fileSchema,
    manifest: fileSchema,
    analysis_input: zod_1.z
        .strictObject({
        input_path: javascriptApplicationAnalysis_js_1.analyzeJavaScriptApplicationInputSchema.shape.input_path,
        format: zod_1.z.literal("directory"),
    })
        .nullable(),
    runtime_equivalence: zod_1.z.literal("unknown"),
    limitations: zod_1.z.array(zod_1.z.string()),
});
