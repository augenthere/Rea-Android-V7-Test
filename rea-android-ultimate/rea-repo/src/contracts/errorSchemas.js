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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.analysisErrorJsonSchema = exports.analysisCliErrorEnvelopeSchema = exports.analysisErrorProjectionSchema = void 0;
var zod_1 = require("zod");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var categorySchema = zod_1.z.enum([
    "invalid_input",
    "unsupported_provider",
    "unsupported_target",
    "integrity_mismatch",
    "truncated",
    "cancelled",
    "timeout",
    "resource_constraint",
    "unavailable",
    "execution_failure",
]);
var remediationSchema = zod_1.z
    .object({
    action: zod_1.z.string().min(1),
})
    .strict();
var common = {
    category: categorySchema,
    message: zod_1.z.string().min(1),
    retryable: zod_1.z.boolean(),
    remediation: remediationSchema,
};
var genericDetails = zod_1.z.record(zod_1.z.string(), jsonValue_js_1.jsonValueSchema).optional();
var generic = function (code) {
    return zod_1.z
        .object(__assign(__assign({ code: zod_1.z.literal(code) }, common), { details: genericDetails }))
        .strict();
};
/** Stable discriminated schema shared by every CLI and MCP error surface. */
exports.analysisErrorProjectionSchema = zod_1.z.discriminatedUnion("code", [
    generic("invalid_request"),
    generic("access_denied"),
    generic("artifact_changed"),
    generic("unreadable_output"),
    generic("capability_unavailable"),
    generic("unsupported_target"),
    generic("provider_unavailable"),
    generic("provider_timeout"),
    generic("resource_constraint"),
    generic("cancelled"),
    zod_1.z
        .object(__assign(__assign({ code: zod_1.z.literal("artifact_integrity_mismatch") }, common), { details: zod_1.z
            .object({
            logical_path: zod_1.z.string(),
            declared_sha256: zod_1.z.string().nullable(),
            calculated_sha256: zod_1.z.string().nullable(),
            unpacked: zod_1.z.boolean(),
        })
            .strict() }))
        .strict(),
    generic("artifact_operation_failed"),
    generic("evidence_integrity_mismatch"),
    generic("truncated"),
    generic("process_capture_failed"),
    generic("cleanup_incomplete"),
    generic("revision_conflict"),
    generic("configuration_invalid"),
    generic("target_unavailable"),
    generic("execution_failure"),
]);
/** CLI label and input diagnostics surrounding the strict canonical error projection. */
exports.analysisCliErrorEnvelopeSchema = zod_1.z
    .object({
    error: zod_1.z.string().min(1),
    input_path: zod_1.z.string().optional(),
    input_reason: zod_1.z
        .enum(["invalid-json", "read-failed", "too-large"])
        .optional(),
})
    .passthrough()
    .superRefine(function (value, context) {
    var _label = value.error, _inputPath = value.input_path, _inputReason = value.input_reason, projection = __rest(value, ["error", "input_path", "input_reason"]);
    var parsed = exports.analysisErrorProjectionSchema.safeParse(projection);
    if (!parsed.success) {
        context.addIssue({
            code: "custom",
            message: "CLI error envelope must contain a canonical analysis error projection",
        });
    }
});
/** JSON Schema document used by generated API documentation and clients. */
exports.analysisErrorJsonSchema = zod_1.z.toJSONSchema(exports.analysisErrorProjectionSchema);
