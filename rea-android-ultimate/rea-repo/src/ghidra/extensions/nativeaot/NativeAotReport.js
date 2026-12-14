"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateNativeAotReport = void 0;
var zod_1 = require("zod");
var report = zod_1.z
    .object({
    id: zod_1.z.literal("nativeaot"),
    integration_api: zod_1.z.literal(1),
    source_revision: zod_1.z.literal("effeb734fc570c32650f88b159608979dc7b423e"),
    source_revision_authority: zod_1.z.literal("build-reported-unattested"),
    status: zod_1.z.enum([
        "complete",
        "partial",
        "not_applicable",
        "unsupported",
        "failed",
    ]),
    reason: zod_1.z.string().nullable(),
    method_tables: zod_1.z.number().int().nonnegative(),
    diagnostics: zod_1.z.array(zod_1.z.string()),
    header_address: zod_1.z
        .string()
        .regex(/^0x[0-9a-f]+$/u)
        .optional(),
    discovery: zod_1.z.enum(["symbol", "signature-heuristic"]).optional(),
    format_major: zod_1.z.number().int().optional(),
    format_minor: zod_1.z.number().int().optional(),
    derived_memory: zod_1.z
        .object({
        address: zod_1.z.string().regex(/^0x[0-9a-f]+$/u),
        size_bytes: zod_1.z.number().int().nonnegative(),
        sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
        file_offset: zod_1.z.null(),
    })
        .optional(),
    coverage: zod_1.z
        .strictObject({
        frozen_object_candidates: zod_1.z.number().int().nonnegative(),
        frozen_objects_annotated: zod_1.z.number().int().nonnegative(),
        basis: zod_1.z.literal("rehydrated-pointer-candidates-and-committed-instance-types"),
    })
        .optional(),
    types: zod_1.z
        .array(zod_1.z.object({
        address: zod_1.z.string().regex(/^0x[0-9a-f]+$/u),
        type: zod_1.z.string().min(1),
    }))
        .optional(),
})
    .strict();
var validateNonRecoveryMetadata = function (value, recovered) {
    if (recovered)
        return null;
    if (value.reason === null || value.reason.trim().length === 0)
        return "NativeAOT non-recovery status omits its required reason.";
    return value.method_tables !== 0 ||
        value.types !== undefined ||
        value.derived_memory !== undefined ||
        value.coverage !== undefined
        ? "NativeAOT non-recovery status carries recovered metadata."
        : null;
};
/** Validate the pinned producer representation before its result enters Evidence. */
var validateNativeAotReport = function (value) {
    if (value.status === "failed" &&
        typeof value.result.loader_failure === "string" &&
        value.result.loader_failure === value.reason)
        return null;
    var parsed = report.safeParse(value.result);
    if (!parsed.success ||
        parsed.data.status !== value.status ||
        parsed.data.reason !== value.reason)
        return "NativeAOT extension returned a malformed or inconsistent producer report.";
    return validateRecoveredMetadata(parsed.data);
};
exports.validateNativeAotReport = validateNativeAotReport;
var validateRecoveredMetadata = function (value) {
    var _a, _b;
    var recovered = ["complete", "partial"].includes(value.status);
    if (recovered &&
        (value.method_tables === 0 ||
            value.format_major !== 9 ||
            value.format_minor !== 1 ||
            ((_a = value.types) === null || _a === void 0 ? void 0 : _a.length) !== value.method_tables ||
            value.derived_memory === undefined ||
            value.header_address === undefined ||
            value.discovery === undefined ||
            value.coverage === undefined ||
            value.reason !== null))
        return "NativeAOT recovery omitted its supported format, method-table inventory or derived-memory identity.";
    var nonRecoveryInvalid = validateNonRecoveryMetadata(value, recovered);
    if (nonRecoveryInvalid !== null)
        return nonRecoveryInvalid;
    var coverage = value.coverage;
    if (coverage !== undefined &&
        (coverage.frozen_objects_annotated > coverage.frozen_object_candidates ||
            (value.status === "complete" &&
                coverage.frozen_objects_annotated !==
                    coverage.frozen_object_candidates)))
        return "NativeAOT recovery coverage contradicts its reported completion status.";
    var types = (_b = value.types) !== null && _b !== void 0 ? _b : [];
    if (new Set(types.map(function (type) { return type.address; })).size !== types.length)
        return "NativeAOT recovery repeated a method-table identity.";
    return null;
};
