"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.packetFieldsCatalogSchema = exports.packetFieldRecordSchema = exports.inspectPacketFieldsInputSchema = void 0;
var zod_1 = require("zod");
var packetCapture_js_1 = require("./packetCapture.js");
exports.inspectPacketFieldsInputSchema = zod_1.z.strictObject({
    kind: zod_1.z
        .enum(["protocols", "fields"])
        .default("protocols")
        .describe("Return protocol registrations or field definitions; defaults to protocols"),
    protocol: zod_1.z
        .string()
        .min(1)
        .max(8192)
        .nullable()
        .default(null)
        .describe("Exact protocol abbreviation; selects that protocol or its registered fields"),
    query: zod_1.z
        .string()
        .max(8192)
        .default("")
        .describe("Case-insensitive literal substring in name, abbreviation or field description"),
    offset: zod_1.z
        .number()
        .int()
        .nonnegative()
        .max(Number.MAX_SAFE_INTEGER)
        .default(0)
        .describe("Number of matching records to skip; defaults to 0"),
    limit: zod_1.z
        .number()
        .int()
        .positive()
        .max(Number.MAX_SAFE_INTEGER)
        .nullable()
        .default(50)
        .describe("Maximum matches returned; null requests all remaining within the record budget"),
});
exports.packetFieldRecordSchema = zod_1.z.strictObject({
    source_line: zod_1.z.number().int().positive(),
    kind: zod_1.z.enum(["protocol", "field"]),
    name: zod_1.z.string(),
    abbreviation: zod_1.z.string(),
    field_type: zod_1.z.string().nullable(),
    parent_protocol: zod_1.z.string().nullable(),
    display_base: zod_1.z.string().nullable(),
    bitmask: zod_1.z.string().nullable(),
    description: zod_1.z.string().nullable(),
});
exports.packetFieldsCatalogSchema = zod_1.z
    .strictObject({
    selection: exports.inspectPacketFieldsInputSchema,
    records: zod_1.z.array(exports.packetFieldRecordSchema),
    output_window: zod_1.z.strictObject({
        examined: zod_1.z.number().int().nonnegative(),
        matching: zod_1.z.number().int().nonnegative(),
        returned: zod_1.z.number().int().nonnegative(),
        has_more: zod_1.z.boolean(),
    }),
    diagnostics: zod_1.z.string(),
    tool: packetCapture_js_1.packetCaptureSchema.shape.tool,
    resource_limiter: packetCapture_js_1.packetCaptureSchema.shape.resource_limiter,
    limits: packetCapture_js_1.packetCaptureSchema.shape.limits.extend({
        record_budget_bytes: zod_1.z.literal(8388608),
    }),
    configuration: zod_1.z.literal("private-empty-personal-profile"),
    hardware_acquisition: zod_1.z.literal("not-performed"),
})
    .superRefine(function (report, context) {
    var _a;
    var w = report.output_window;
    var remaining = Math.max(0, w.matching - report.selection.offset);
    var expected = Math.min(remaining, (_a = report.selection.limit) !== null && _a !== void 0 ? _a : remaining);
    if (w.matching > w.examined ||
        w.returned !== expected ||
        report.records.length !== expected ||
        w.has_more !== remaining > expected ||
        report.records.some(function (row) {
            return row.kind !==
                (report.selection.kind === "protocols" ? "protocol" : "field");
        }))
        context.addIssue({
            code: "custom",
            path: ["output_window"],
            message: "Field discovery coverage must match the selected page and record kind",
        });
});
