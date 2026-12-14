"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseLinuxPrivateDisplayDiagnostic = exports.LINUX_PRIVATE_DISPLAY_DIAGNOSTIC_PREFIX = void 0;
var zod_1 = require("zod");
var hopperStartupFailure_js_1 = require("../domain/hopperStartupFailure.js");
var safeJson_js_1 = require("../domain/safeJson.js");
exports.LINUX_PRIVATE_DISPLAY_DIAGNOSTIC_PREFIX = "REA_X11_DIAGNOSTIC=";
var diagnosticContextSchema = zod_1.z.object({
    component: zod_1.z.literal("hopper_private_display"),
    operation: zod_1.z.enum(["probe", "launch"]),
    reason: zod_1.z.string().regex(/^[a-z0-9_]+$/u),
    socket_directory: zod_1.z.literal("/tmp/.X11-unix"),
    socket_directory_mode: zod_1.z
        .string()
        .regex(/^[0-7]{4}$/u)
        .nullable(),
    mount_read_only: zod_1.z.boolean().nullable(),
    effective_socket_directory_mode: zod_1.z
        .string()
        .regex(/^[0-7]{4}$/u)
        .nullable(),
    effective_mount_read_only: zod_1.z.boolean().nullable(),
    wsl: zod_1.z.boolean(),
    strategy: zod_1.z.enum(["direct", "user-mount-namespace", "unavailable"]),
    fallback_reason: zod_1.z
        .string()
        .regex(/^[a-z0-9_]+$/u)
        .nullable(),
    xvfb_stderr_bytes: zod_1.z.number().int().nonnegative().safe(),
});
var failureCodeSchema = zod_1.z.string().transform(function (value, context) {
    if ((0, hopperStartupFailure_js_1.isHopperStartupFailureCode)(value))
        return value;
    context.addIssue({
        code: "custom",
        message: "Unknown startup failure code",
    });
    return zod_1.z.NEVER;
});
var diagnosticSchema = zod_1.z.discriminatedUnion("status", [
    diagnosticContextSchema
        .extend({ status: zod_1.z.literal("ready"), failure_code: zod_1.z.null() })
        .strict(),
    diagnosticContextSchema
        .extend({ status: zod_1.z.literal("error"), failure_code: failureCodeSchema })
        .strict(),
]);
/** Parse exactly one helper diagnostic from stderr. */
var parseLinuxPrivateDisplayDiagnostic = function (stderr) {
    var records = stderr
        .split("\n")
        .filter(function (line) { return line.startsWith(exports.LINUX_PRIVATE_DISPLAY_DIAGNOSTIC_PREFIX); });
    if (records.length === 0)
        return { ok: false, reason: "diagnostic_missing" };
    if (records.length !== 1)
        return { ok: false, reason: "diagnostic_multiple" };
    var record = records[0];
    if (record === undefined)
        return { ok: false, reason: "diagnostic_missing" };
    var decoded = (0, safeJson_js_1.safeParseJson)(record.slice(exports.LINUX_PRIVATE_DISPLAY_DIAGNOSTIC_PREFIX.length));
    if (!decoded.ok)
        return { ok: false, reason: "diagnostic_malformed" };
    var parsed = diagnosticSchema.safeParse(decoded.value);
    if (!parsed.success)
        return { ok: false, reason: "diagnostic_malformed" };
    return { ok: true, value: parsed.data };
};
exports.parseLinuxPrivateDisplayDiagnostic = parseLinuxPrivateDisplayDiagnostic;
