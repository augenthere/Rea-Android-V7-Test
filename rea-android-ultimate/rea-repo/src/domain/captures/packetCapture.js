"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.packetCaptureSchema = exports.packetFieldsSchema = exports.packetCaptureOptionsSchema = exports.inspectPacketCaptureInputSchema = exports.packetCaptureSelectorBudgetIssue = exports.withinPacketCaptureSelectorBudget = void 0;
var zod_1 = require("zod");
var fixedTupleSchema_js_1 = require("../fixedTupleSchema.js");
var localPath_js_1 = require("../localPath.js");
var argument = zod_1.z
    .string()
    .min(1)
    .max(8192)
    .refine(function (value) { return !value.includes("\0"); }, "NUL is not an argument character");
var captureInputShape = zod_1.z.strictObject({
    path: localPath_js_1.localPathStringSchema.describe("Absolute local capture path"),
    fields: zod_1.z
        .array(argument)
        .max(1024)
        .min(1)
        .describe("TShark field names to return, e.g. ip.addr, usb.endpoint_address, btatt.opcode; frame.number is always included"),
    display_filter: argument
        .nullable()
        .default(null)
        .describe("Optional Wireshark display filter (-Y), applied within the read limit"),
    decode_as: zod_1.z
        .array(argument)
        .max(1024)
        .default([])
        .describe("Explicit TShark decode-as selections, e.g. tcp.port==8888,http"),
    packet_limit: zod_1.z
        .number()
        .int()
        .positive()
        .max(2147483647)
        .nullable()
        .default(null)
        .describe("Maximum input packets to read before filtering; omitted scans to EOF within resource limits"),
    two_pass: zod_1.z
        .boolean()
        .default(true)
        .describe("Use two-pass analysis for fields requiring later packets; false requests a single pass"),
    match_offset: zod_1.z
        .number()
        .int()
        .nonnegative()
        .default(0)
        .describe("Skip this many matching packets after filtering; default 0"),
    match_limit: zod_1.z
        .number()
        .int()
        .positive()
        .nullable()
        .default(50)
        .describe("Return at most this many matching packets after filtering; default 50. Null explicitly returns all remaining matches within producer resource limits."),
});
// Bound UTF-8 selector text, terminators, option names and 64-bit argv pointers
// before Set/flatMap expansion. 32 KiB reserves headroom below Linux execve's
// 32-page argv+environment floor; ambient environments can still exhaust it.
var withinPacketCaptureSelectorBudget = function (input) {
    if (input.fields.length > 1024 || input.decode_as.length > 1024)
        return false;
    var bytes = 0;
    for (var _i = 0, _a = [input.fields, input.decode_as]; _i < _a.length; _i++) {
        var selections = _a[_i];
        for (var _b = 0, selections_1 = selections; _b < selections_1.length; _b++) {
            var value = selections_1[_b];
            bytes += Buffer.byteLength(value, "utf8") + 20;
            if (bytes > 32768)
                return false;
        }
    }
    if (input.display_filter !== null)
        bytes += Buffer.byteLength(input.display_filter, "utf8") + 20;
    return bytes <= 32768;
};
exports.withinPacketCaptureSelectorBudget = withinPacketCaptureSelectorBudget;
exports.packetCaptureSelectorBudgetIssue = {
    message: "Packet selectors exceed the 32 KiB encoded argument budget; reduce fields, decode-as rules or filter text.",
};
exports.inspectPacketCaptureInputSchema = captureInputShape.refine(exports.withinPacketCaptureSelectorBudget, exports.packetCaptureSelectorBudgetIssue);
exports.packetCaptureOptionsSchema = captureInputShape
    .omit({ path: true })
    .refine(exports.withinPacketCaptureSelectorBudget, exports.packetCaptureSelectorBudgetIssue);
/** Values remain strings; repeated occurrences remain ordered arrays. */
exports.packetFieldsSchema = zod_1.z
    .object({
    "frame.number": (0, fixedTupleSchema_js_1.fixedTupleSchema)([zod_1.z.string().regex(/^[1-9][0-9]*$/)]),
})
    .catchall(zod_1.z.array(zod_1.z.string()));
exports.packetCaptureSchema = zod_1.z
    .strictObject({
    artifact: zod_1.z.strictObject({
        path: zod_1.z.string(),
        sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/),
        bytes: zod_1.z.number().int().nonnegative(),
    }),
    selection: exports.inspectPacketCaptureInputSchema,
    packets: zod_1.z.array(exports.packetFieldsSchema),
    output_window: zod_1.z.strictObject({
        matching_packets: zod_1.z
            .number()
            .int()
            .nonnegative()
            .describe("Matches in the completed producer output within the indicated input read scope, not total capture packets"),
        returned_packets: zod_1.z.number().int().nonnegative(),
        has_more: zod_1.z.boolean(),
    }),
    read_scope: zod_1.z.enum(["to-eof", "up-to-input-packet-limit"]),
    diagnostics: zod_1.z.string(),
    tool: zod_1.z.strictObject({
        configured_path: zod_1.z.string(),
        path: zod_1.z.string(),
        sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/),
        version_banner: zod_1.z.string(),
        version_diagnostics: zod_1.z.string(),
        arguments: zod_1.z.array(zod_1.z.string()),
    }),
    configuration: zod_1.z.literal("private-empty-personal-profile"),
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
    var remaining = Math.max(report.output_window.matching_packets - report.selection.match_offset, 0);
    var expected = report.selection.match_limit === null
        ? remaining
        : Math.min(remaining, report.selection.match_limit);
    if (report.packets.length !== expected ||
        report.output_window.returned_packets !== expected ||
        report.output_window.has_more !== remaining > expected)
        context.addIssue({
            code: "custom",
            path: ["output_window"],
            message: "Returned packet window must match examined matches and caller-selected offset/limit",
        });
});
