"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.signalRecordingSchema = exports.signalRecordingOptionsSchema = exports.decodeSignalRecordingInputSchema = exports.signalRecordingSelectorBudgetIssue = exports.withinSignalRecordingSelectorBudget = void 0;
var zod_1 = require("zod");
var localPath_js_1 = require("../localPath.js");
var annotationTextWindow_js_1 = require("./annotationTextWindow.js");
// These strings are single sigrok arguments, never shell fragments.
var selection = zod_1.z
    .string()
    .min(1)
    .max(8192)
    .refine(function (value) { return !value.includes("\0"); }, "NUL is not an argument character");
var signalInputShape = zod_1.z.strictObject({
    path: localPath_js_1.localPathStringSchema.describe("Absolute local recording path"),
    decoders: selection.describe("sigrok decoder stack, options and channel assignments, e.g. uart:rx=RX:baudrate=9600"),
    input_format: selection
        .nullable()
        .default(null)
        .describe("Explicit sigrok input format and options; omitted means autodetection"),
    annotations: selection
        .nullable()
        .default(null)
        .describe("Optional annotation selection, e.g. uart=rx-data"),
    line_offset: zod_1.z
        .number()
        .int()
        .nonnegative()
        .default(0)
        .describe("Skip this many literal LF-separated output lines; default 0"),
    line_limit: zod_1.z
        .number()
        .int()
        .positive()
        .nullable()
        .default(50)
        .describe("Return at most this many output lines; default 50. Null explicitly returns all remaining lines within producer limits. Lines are not annotation counts."),
});
var withinSignalRecordingSelectorBudget = function (input) {
    var bytes = 0;
    for (var _i = 0, _a = [
        [input.decoders, "--protocol-decoders="],
        [input.input_format, "--input-format="],
        [input.annotations, "--protocol-decoder-annotations="],
    ]; _i < _a.length; _i++) {
        var _b = _a[_i], value = _b[0], prefix = _b[1];
        if (value !== null)
            bytes +=
                Buffer.byteLength(prefix, "utf8") +
                    Buffer.byteLength(value, "utf8") +
                    9;
    }
    return bytes <= 32768;
};
exports.withinSignalRecordingSelectorBudget = withinSignalRecordingSelectorBudget;
exports.signalRecordingSelectorBudgetIssue = {
    message: "Signal selectors exceed the 32 KiB encoded argument budget; reduce decoder, format or annotation selections.",
};
exports.decodeSignalRecordingInputSchema = signalInputShape.refine(exports.withinSignalRecordingSelectorBudget, exports.signalRecordingSelectorBudgetIssue);
exports.signalRecordingOptionsSchema = signalInputShape
    .omit({ path: true })
    .refine(exports.withinSignalRecordingSelectorBudget, exports.signalRecordingSelectorBudgetIssue);
exports.signalRecordingSchema = zod_1.z
    .strictObject({
    artifact: zod_1.z.strictObject({
        path: zod_1.z.string(),
        sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/),
        bytes: zod_1.z.number().int().nonnegative(),
    }),
    selection: exports.decodeSignalRecordingInputSchema,
    annotations_text: zod_1.z
        .string()
        .describe("Selected literal lines of sigrok display output with unchanged sample ranges and line endings; not a lossless binary protocol representation"),
    output_window: zod_1.z.strictObject({
        total_lines: zod_1.z
            .number()
            .int()
            .nonnegative()
            .describe("Literal LF-separated lines in completed producer output, not annotation or sample counts"),
        returned_lines: zod_1.z.number().int().nonnegative(),
        has_more: zod_1.z.boolean(),
    }),
    diagnostics: zod_1.z.string(),
    tool: zod_1.z.strictObject({
        configured_path: zod_1.z.string(),
        path: zod_1.z.string(),
        sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/),
        version_banner: zod_1.z.string(),
        version_diagnostics: zod_1.z.string(),
        arguments: zod_1.z.array(zod_1.z.string()),
    }),
    resource_limiter: zod_1.z.strictObject({
        configured_path: zod_1.z.string(),
        path: zod_1.z.string(),
        sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/),
        arguments: zod_1.z.array(zod_1.z.string()),
    }),
    limits: zod_1.z.strictObject({
        input_bytes: zod_1.z.number().int().positive(),
        output_bytes: zod_1.z.number().int().positive(),
        command_timeout_ms: zod_1.z.number().int().positive(),
        address_space_bytes: zod_1.z.number().int().nonnegative(),
        file_bytes: zod_1.z.number().int().nonnegative(),
        cpu_seconds: zod_1.z.number().int().nonnegative(),
    }),
    hardware_acquisition: zod_1.z.literal("not-performed"),
})
    .superRefine(function (report, context) {
    var remaining = Math.max(report.output_window.total_lines - report.selection.line_offset, 0);
    var expected = report.selection.line_limit === null
        ? remaining
        : Math.min(remaining, report.selection.line_limit);
    if (report.output_window.returned_lines !== expected ||
        (0, annotationTextWindow_js_1.windowAnnotationText)(report.annotations_text, 0, null).output_window
            .total_lines !== expected ||
        report.output_window.has_more !== remaining > expected)
        context.addIssue({
            code: "custom",
            path: ["output_window"],
            message: "Output text and window must agree with examined lines and selected offset/limit",
        });
});
