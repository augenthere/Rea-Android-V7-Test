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
exports.firmwareResultSchemas = exports.extractionGap = exports.firmwareRequestSchema = exports.firmwareInputSchemas = void 0;
var zod_1 = require("zod");
var node_path_1 = require("node:path");
var digests_js_1 = require("../digests.js");
var jsonValue_js_1 = require("../jsonValue.js");
var localPath_js_1 = require("../localPath.js");
var bytes = zod_1.z.number().int().min(0).max(Number.MAX_SAFE_INTEGER);
var range = zod_1.z.strictObject({ offset: bytes, length: bytes.positive() });
var target = {
    path: localPath_js_1.localPathStringSchema
        .refine(node_path_1.isAbsolute, {
        message: "path must be an absolute local filesystem path (for example /tmp/firmware.bin or C:\\firmware\\firmware.bin)",
    })
        .describe("Absolute local firmware file; never executed. Relative paths are rejected."),
};
/** Explicit firmware inspection and extraction intent, independent of engines. */
exports.firmwareInputSchemas = {
    inspect_firmware_regions: zod_1.z.strictObject(target),
    extract_firmware: zod_1.z.strictObject(__assign(__assign({}, target), { output_directory: localPath_js_1.localPathStringSchema
            .refine(node_path_1.isAbsolute, {
            message: "output_directory must be an absolute local filesystem path",
        })
            .describe("Absolute, absent output directory; parent must exist"), range: range
            .optional()
            .describe("Explicit file-byte interval; omit to extract the whole file"), max_depth: zod_1.z
            .number()
            .int()
            .min(1)
            .max(10)
            .default(3)
            .describe("Extraction depth; reaching it yields partial analysis"), max_output_bytes: zod_1.z
            .number()
            .int()
            .min(1)
            .max(512 * 1024 * 1024)
            .default(256 * 1024 * 1024)
            .describe("Staging file-byte budget, checked during extraction; transient overshoot is possible"), max_output_files: zod_1.z
            .number()
            .int()
            .min(1)
            .max(100000)
            .default(10000)
            .describe("Staging entry budget, including directories and links") })),
};
/** Validate the operation with its exact input contract. */
exports.firmwareRequestSchema = zod_1.z.discriminatedUnion("operation", [
    zod_1.z.strictObject({
        operation: zod_1.z.literal("inspect_firmware_regions"),
        input: exports.firmwareInputSchemas.inspect_firmware_regions,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("extract_firmware"),
        input: exports.firmwareInputSchemas.extract_firmware,
    }),
]);
var engine = zod_1.z.strictObject({
    name: zod_1.z.string(),
    version: zod_1.z.string(),
    executable_path: zod_1.z.string(),
    executable_sha256: digests_js_1.digestSchema,
    source_revision: zod_1.z.null(),
    worker_count: zod_1.z.literal(1),
});
var selection = zod_1.z.strictObject(__assign(__assign({}, range.shape), { sha256: digests_js_1.digestSchema }));
var chunk = zod_1.z.strictObject({
    input_path: zod_1.z.string(),
    provider_id: zod_1.z.string(),
    range: range,
    handler: zod_1.z.string().nullable(),
    encrypted: zod_1.z.boolean().nullable(),
    root_file_range: range.nullable(),
    /** The producer reported extraction problems for this chunk. */
    extraction_failed: zod_1.z.boolean(),
});
/** One unextracted region or failing task/stage, with a supported continuation
 * using already configured capabilities when one exists. */
exports.extractionGap = zod_1.z.strictObject({
    kind: zod_1.z.enum([
        "missing-extractor-dependency",
        "unknown-chunk-handler",
        "encrypted-chunk",
        "depth-limited",
        "extractor-failure",
        "unpublished-entry",
    ]),
    /** Logical task path from the producer report; `$output/…` for unpublished entries. */
    input_path: zod_1.z.string(),
    relative_path: zod_1.z.string().nullable(),
    handler: zod_1.z.string().nullable(),
    /** Reported chunk or multi-file stage identity; it does not imply a byte range. */
    provider_id: zod_1.z.string().nullable(),
    range: range.nullable(),
    root_file_range: range.nullable(),
    /** Extractor executables named by the producer; empty when it named none. */
    dependencies: zod_1.z.array(zod_1.z.string()),
    /** Lookup key in the result's extraction_continuations table. */
    continuation_id: zod_1.z.string(),
});
/** Portable results retain reported boundaries, unknowns and extraction lineage. */
exports.firmwareResultSchemas = {
    inspect_firmware_regions: zod_1.z.strictObject({
        engine: engine,
        input_size: bytes,
        regions: zod_1.z.array(zod_1.z.strictObject({
            provider_id: zod_1.z.string(),
            offset: bytes,
            reported_size: bytes,
            signature: zod_1.z.string(),
            description: zod_1.z.string(),
            reported_confidence: zod_1.z.number().int().min(0).max(255),
            size_basis: zod_1.z.literal("provider_reported_validation_unknown"),
        })),
        coverage: zod_1.z.literal("signature_scan"),
    }),
    extract_firmware: zod_1.z.strictObject({
        engine: engine,
        selection: selection,
        output_directory: zod_1.z.string(),
        coverage: zod_1.z.enum(["complete", "partial"]),
        files: zod_1.z.array(zod_1.z.strictObject({
            relative_path: zod_1.z.string(),
            path: zod_1.z.string(),
            size: bytes,
            sha256: digests_js_1.digestSchema,
            reported_sha256: digests_js_1.digestSchema.nullable(),
            mime_type: zod_1.z.string().nullable(),
            analysis_depth: bytes.nullable(),
            runtime_address: zod_1.z.null(),
            original_file_range: zod_1.z.null(),
        })),
        unpublished_entries: zod_1.z.array(zod_1.z.strictObject({
            relative_path: zod_1.z.string(),
            kind: zod_1.z.enum(["symlink", "special"]),
            link_target: zod_1.z.string().nullable(),
        })),
        chunks: zod_1.z.array(chunk),
        derivations: zod_1.z.array(zod_1.z.strictObject({
            parent_path: zod_1.z.string(),
            child_path: zod_1.z.string(),
            provider_blob_id: zod_1.z.string(),
            handler: zod_1.z.string().nullable(),
            parent_file_range: range.nullable(),
        })),
        depth_limited_paths: zod_1.z.array(zod_1.z.string()),
        diagnostics: zod_1.z.array(jsonValue_js_1.jsonValueSchema),
        extraction_gaps: zod_1.z.array(exports.extractionGap),
        /** Each distinct recovery instruction is serialized once, shared by gap ID. */
        extraction_continuations: zod_1.z.array(zod_1.z.strictObject({ id: zod_1.z.string(), instruction: zod_1.z.string() })),
        published_bytes: bytes,
    }),
};
