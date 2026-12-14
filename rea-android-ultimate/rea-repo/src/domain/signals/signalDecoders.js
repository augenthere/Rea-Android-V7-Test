"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.signalDecodersSchema = exports.inspectSignalDecodersInputSchema = void 0;
var zod_1 = require("zod");
var signalRecording_js_1 = require("./signalRecording.js");
exports.inspectSignalDecodersInputSchema = zod_1.z.strictObject({
    decoder: zod_1.z
        .string()
        .regex(/^[a-zA-Z0-9_+\x2d]+$/u)
        .max(256)
        .nullable()
        .default(null)
        .describe("Exact installed decoder ID for help; null searches the decoder catalog"),
    query: zod_1.z
        .string()
        .max(8192)
        .default("")
        .describe("Case-insensitive literal substring in decoder ID/name or help lines; empty selects all"),
    offset: zod_1.z
        .number()
        .int()
        .nonnegative()
        .max(Number.MAX_SAFE_INTEGER)
        .default(0)
        .describe("Number of matching decoders or help lines to skip; defaults to 0"),
    limit: zod_1.z
        .number()
        .int()
        .positive()
        .max(Number.MAX_SAFE_INTEGER)
        .nullable()
        .default(50)
        .describe("Maximum matching decoders or help lines returned; null requests all remaining"),
});
exports.signalDecodersSchema = zod_1.z
    .strictObject({
    selection: exports.inspectSignalDecodersInputSchema,
    decoders: zod_1.z.array(zod_1.z.strictObject({ id: zod_1.z.string(), name: zod_1.z.string() })),
    help_lines: zod_1.z.array(zod_1.z.strictObject({
        line_number: zod_1.z.number().int().positive(),
        text: zod_1.z.string(),
    })),
    output_window: zod_1.z.strictObject({
        unit: zod_1.z.enum(["decoders", "help-lines"]),
        examined: zod_1.z.number().int().nonnegative(),
        matching: zod_1.z.number().int().nonnegative(),
        returned: zod_1.z.number().int().nonnegative(),
        has_more: zod_1.z.boolean(),
    }),
    diagnostics: zod_1.z.string(),
    tool: signalRecording_js_1.signalRecordingSchema.shape.tool,
    resource_limiter: signalRecording_js_1.signalRecordingSchema.shape.resource_limiter,
    limits: signalRecording_js_1.signalRecordingSchema.shape.limits,
    hardware_acquisition: zod_1.z.literal("not-performed"),
})
    .superRefine(function (report, context) {
    var _a;
    var w = report.output_window;
    var catalog = report.selection.decoder === null;
    var remaining = Math.max(0, w.matching - report.selection.offset);
    var expected = Math.min(remaining, (_a = report.selection.limit) !== null && _a !== void 0 ? _a : remaining);
    if (w.unit !== (catalog ? "decoders" : "help-lines") ||
        w.matching > w.examined ||
        w.returned !== expected ||
        (catalog ? report.decoders : report.help_lines).length !== expected ||
        (catalog ? report.help_lines : report.decoders).length !== 0 ||
        w.has_more !== remaining > expected)
        context.addIssue({
            code: "custom",
            path: ["output_window"],
            message: "Discovery coverage must match the selected page and result kind",
        });
});
