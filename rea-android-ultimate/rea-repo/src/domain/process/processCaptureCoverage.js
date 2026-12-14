"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.processSourceTruncated = exports.hasCaptureTruncation = exports.processCaptureTruncationDetailsSchema = exports.filesystemCoverageSchema = void 0;
var zod_1 = require("zod");
var byteRetentionSchema = zod_1.z.strictObject({
    budget_bytes: zod_1.z.number().int().nonnegative(),
    observed_bytes: zod_1.z.number().int().nonnegative(),
    retained_bytes: zod_1.z.number().int().nonnegative(),
    observed_frames: zod_1.z.number().int().nonnegative(),
    retained_frames: zod_1.z.number().int().nonnegative(),
    unknown_size_frames: zod_1.z.number().int().nonnegative().optional(),
});
/** Filesystem enumeration and whole-file digest coverage for one checkpoint. */
exports.filesystemCoverageSchema = zod_1.z.strictObject({
    files_limit: zod_1.z.number().int().nonnegative(),
    depth_limit: zod_1.z.number().int().nonnegative(),
    enumeration_truncated: zod_1.z.boolean(),
    enumeration_reasons: zod_1.z.array(zod_1.z.enum([
        "files_limit",
        "depth_limit",
        "identity_changed",
        "directory_unavailable",
    ])),
    enumeration_omissions: zod_1.z.array(zod_1.z.strictObject({
        path: zod_1.z.string(),
        reason: zod_1.z.literal("directory_unavailable"),
        system_code: zod_1.z.string().nullable(),
    })),
    hash_budget_bytes: zod_1.z.number().int().nonnegative(),
    hashed_bytes: zod_1.z.number().int().nonnegative(),
    hash_omissions: zod_1.z.array(zod_1.z.strictObject({
        path: zod_1.z.string(),
        size_bytes: zod_1.z.number().int().nonnegative(),
        remaining_budget_bytes: zod_1.z.number().int().nonnegative(),
        reason: zod_1.z.enum([
            "file_bytes_budget",
            "file_changed_or_short_read",
            "file_unavailable",
        ]),
        system_code: zod_1.z.string().nullable(),
    })),
});
/** Actual budget accounting; rendered bytes count state and visible lines, not JSON. */
exports.processCaptureTruncationDetailsSchema = zod_1.z.strictObject({
    raw_terminal: byteRetentionSchema.describe("UTF-8 bytes of original PTY chunks; whole chunks are retained or omitted."),
    rendered_terminal: byteRetentionSchema.describe("Cumulative UTF-8 bytes of serialized state plus visible lines, evaluated from retained PTY input; whole frames are retained or omitted. When normalization exceeds a bound before the frame size is known, observed_bytes contains the exact total for size-known frames and unknown_size_frames counts the other omissions."),
    normalized_terminal: zod_1.z
        .strictObject({
        budget_bytes: zod_1.z.number().int().nonnegative(),
        retained_bytes: zod_1.z.number().int().nonnegative(),
        omitted_frames: zod_1.z.number().int().nonnegative(),
    })
        .optional()
        .describe("UTF-8 bytes of normalized raw-chunk text retained under output_bytes; omitted frames can have unknown final size when normalization exceeded an intermediate bound."),
    filesystem_before: exports.filesystemCoverageSchema,
    filesystem_after: exports.filesystemCoverageSchema,
    process: zod_1.z.strictObject({
        sample_limit: zod_1.z.number().int().nonnegative(),
        sampling_partial: zod_1.z.boolean(),
        retained_samples: zod_1.z.number().int().nonnegative(),
        sample_limit_reached: zod_1.z.boolean(),
        sampling_failures: zod_1.z.number().int().nonnegative(),
        first_sampling_failure: zod_1.z.string().nullable(),
        coverage: zod_1.z.literal("sampled"),
    }),
});
var omitted = function (retention) {
    return retention.observed_frames > retention.retained_frames;
};
var filesystemTruncated = function (coverage) {
    return coverage.enumeration_truncated ||
        coverage.enumeration_omissions.length > 0 ||
        coverage.hash_omissions.length > 0;
};
/** Derive the aggregate truncation flag from independent producer observations. */
var hasCaptureTruncation = function (details) {
    var _a, _b, _c;
    return omitted(details.raw_terminal) ||
        omitted(details.rendered_terminal) ||
        ((_b = (_a = details.normalized_terminal) === null || _a === void 0 ? void 0 : _a.omitted_frames) !== null && _b !== void 0 ? _b : 0) > 0 ||
        ((_c = details.rendered_terminal.unknown_size_frames) !== null && _c !== void 0 ? _c : 0) > 0 ||
        filesystemTruncated(details.filesystem_before) ||
        filesystemTruncated(details.filesystem_after) ||
        details.process.sampling_partial;
};
exports.hasCaptureTruncation = hasCaptureTruncation;
/** Whether producer accounting reports a gap in the selected observation source. */
var processSourceTruncated = function (capture, source) {
    var details = capture.truncation_details;
    switch (source) {
        case "terminal_raw":
            return omitted(details.raw_terminal);
        case "terminal_rendered":
            return (omitted(details.raw_terminal) || omitted(details.rendered_terminal));
        case "filesystem":
            return (filesystemTruncated(details.filesystem_before) ||
                filesystemTruncated(details.filesystem_after));
        case "process":
            return details.process.sampling_partial;
        case "interaction":
        case "lifecycle":
            return false;
    }
};
exports.processSourceTruncated = processSourceTruncated;
