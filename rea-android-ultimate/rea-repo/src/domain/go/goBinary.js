"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.goBinarySchema = exports.goBuildInfoSchema = exports.inspectGoBinaryInputSchema = exports.goModuleMetadataSchema = exports.goModuleSchema = void 0;
var zod_1 = require("zod");
var digests_js_1 = require("../digests.js");
var localPath_js_1 = require("../localPath.js");
var stringPatterns_js_1 = require("../stringPatterns.js");
var sourceRangeSchema = zod_1.z.strictObject({
    offset: zod_1.z.number().int().nonnegative(),
    bytes: zod_1.z.number().int().nonnegative(),
});
var moduleIdentitySchema = zod_1.z.strictObject({
    path: zod_1.z.string(),
    version: zod_1.z.string(),
    sum: zod_1.z.string().nullable(),
});
/** Module identities retain development versions, local replacements and missing sums verbatim. */
exports.goModuleSchema = moduleIdentitySchema.extend({
    replacement: moduleIdentitySchema.nullable(),
});
/** Parsed records alongside unrecognized text lines and exact non-UTF-8 line bytes. */
exports.goModuleMetadataSchema = zod_1.z.strictObject({
    path: zod_1.z.string().nullable(),
    main: exports.goModuleSchema.nullable(),
    dependencies: zod_1.z.array(exports.goModuleSchema),
    settings: zod_1.z.array(zod_1.z.strictObject({ key: zod_1.z.string(), value: zod_1.z.string() })),
    unparsed_lines: zod_1.z.array(zod_1.z.string()),
    unparsed_line_bytes_base64: zod_1.z.array(zod_1.z.string().regex(stringPatterns_js_1.CANONICAL_BASE64_PATTERN)),
    complete: zod_1.z.boolean(),
});
/** One exact local artifact, independent of any active disassembler target. */
exports.inspectGoBinaryInputSchema = zod_1.z.strictObject({
    path: localPath_js_1.localPathStringSchema.describe("Absolute filesystem path to the selected executable or library"),
});
/** Compiler-written build information and its original file-backed source ranges. */
exports.goBuildInfoSchema = zod_1.z.strictObject({
    header_offset: zod_1.z.number().int().nonnegative(),
    encoding: zod_1.z.enum(["inline", "pointer"]),
    go_version: zod_1.z.string().nullable(),
    go_version_bytes_base64: zod_1.z.string().regex(stringPatterns_js_1.CANONICAL_BASE64_PATTERN),
    module_text: zod_1.z.string().nullable(),
    module_bytes_base64: zod_1.z.string().regex(stringPatterns_js_1.CANONICAL_BASE64_PATTERN),
    version_location: sourceRangeSchema,
    module_location: sourceRangeSchema,
    module: exports.goModuleMetadataSchema,
});
/** Complete bounded build-metadata observation; absence does not identify a binary as non-Go. */
exports.goBinarySchema = zod_1.z
    .strictObject({
    artifact: zod_1.z.strictObject({
        path: localPath_js_1.localPathStringSchema,
        sha256: digests_js_1.digestSchema,
        bytes: zod_1.z.number().int().nonnegative(),
    }),
    format: zod_1.z.enum(["elf", "pe", "macho"]),
    architecture: zod_1.z.string(),
    bits: zod_1.z.union([zod_1.z.literal(32), zod_1.z.literal(64)]),
    byte_order: zod_1.z.enum(["little", "big"]),
    build_info: exports.goBuildInfoSchema.nullable(),
    limitations: zod_1.z.array(zod_1.z.string()),
})
    .superRefine(function (report, context) {
    var info = report.build_info;
    if (info === null)
        return;
    if (info.header_offset > report.artifact.bytes - 32)
        context.addIssue({
            code: "custom",
            path: ["build_info", "header_offset"],
            message: "Build-info header is outside the selected artifact.",
        });
    for (var _i = 0, _a = ["version_location", "module_location"]; _i < _a.length; _i++) {
        var field = _a[_i];
        var range = info[field];
        if (range.offset > report.artifact.bytes ||
            range.bytes > report.artifact.bytes - range.offset)
            context.addIssue({
                code: "custom",
                path: ["build_info", field],
                message: "Build-info source range is outside the selected artifact.",
            });
    }
    for (var _b = 0, _c = [
        ["go_version_bytes_base64", info.version_location, "compiler"],
        ["module_bytes_base64", info.module_location, "module"],
    ]; _b < _c.length; _b++) {
        var _d = _c[_b], field = _d[0], range = _d[1], description = _d[2];
        var encoded = info[field];
        var padding = encoded.endsWith("==")
            ? 2
            : encoded.endsWith("=")
                ? 1
                : 0;
        if ((encoded.length / 4) * 3 - padding !== range.bytes)
            context.addIssue({
                code: "custom",
                path: ["build_info", field],
                message: "Encoded ".concat(description, " bytes do not match their reported source length."),
            });
    }
});
