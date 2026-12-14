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
exports.nativeApiInspectionResultSchema = exports.nativeApiBoundarySchema = void 0;
var zod_1 = require("zod");
var inferenceConfidenceSchema = zod_1.z.enum(["low", "medium", "high"]);
var inferenceEvidenceSchema = zod_1.z
    .object({
    kind: zod_1.z.enum([
        "signature-source",
        "decompiler-type",
        "type-lock",
        "calling-convention",
        "jump-table",
    ]),
    source: zod_1.z.string().min(1),
    detail: zod_1.z.string().min(1),
})
    .strict();
var inferredBoundaryTypeFacts = {
    ordinal: zod_1.z.number().int().min(0).nullable(),
    name: zod_1.z.string().min(1).nullable(),
    data_type: zod_1.z.string().min(1),
    size_bytes: zod_1.z.number().int().min(0).nullable(),
    storage: zod_1.z.string().min(1).nullable(),
    confidence: inferenceConfidenceSchema,
    evidence: zod_1.z.array(inferenceEvidenceSchema).min(1),
    decompiler_artifacts: zod_1.z.array(zod_1.z.enum([
        "recovered-signature",
        "register-or-stack-storage",
        "compiler-generated-variable",
    ])),
};
var inferredReturnTypeSchema = zod_1.z.strictObject(__assign(__assign({}, inferredBoundaryTypeFacts), { role: zod_1.z.literal("return"), ordinal: zod_1.z.null(), name: zod_1.z.null() }));
var inferredParameterTypeSchema = zod_1.z.strictObject(__assign(__assign({}, inferredBoundaryTypeFacts), { role: zod_1.z.literal("parameter"), ordinal: zod_1.z.number().int().min(0) }));
var jumpTableDataSourceSchema = zod_1.z
    .object({
    address: zod_1.z.string().min(1),
    provenance: zod_1.z.enum([
        "ghidra-decompiler-load-table",
        "ghidra-dispatch-block-data-reference",
        "ghidra-aarch64-byte-table",
        "ghidra-aarch64-halfword-table",
    ]),
    entry_size_bytes: zod_1.z.number().int().min(1).nullable(),
    entry_count: zod_1.z.number().int().min(0).nullable(),
    confidence: inferenceConfidenceSchema,
    evidence: zod_1.z.array(inferenceEvidenceSchema).min(1),
})
    .strict();
var jumpTableMappingSchema = zod_1.z
    .object({
    case_value: zod_1.z.number().int().nullable(),
    target_address: zod_1.z.string().min(1),
    confidence: inferenceConfidenceSchema,
    evidence: zod_1.z.array(inferenceEvidenceSchema).min(1),
})
    .strict();
var jumpTableDefaultTargetSchema = zod_1.z.strictObject({
    target_address: zod_1.z.string().min(1),
    confidence: inferenceConfidenceSchema,
    evidence: zod_1.z.array(inferenceEvidenceSchema).min(1),
});
var inferredJumpTableSchema = zod_1.z
    .object({
    dispatch_address: zod_1.z.string().min(1),
    data_sources: zod_1.z.array(jumpTableDataSourceSchema),
    mappings: zod_1.z.array(jumpTableMappingSchema),
    default_targets: zod_1.z.array(jumpTableDefaultTargetSchema),
    limitations: zod_1.z.array(zod_1.z.string()),
})
    .strict();
var availableNativeApiBoundarySchema = zod_1.z
    .object({
    available: zod_1.z.literal(true),
    provenance: zod_1.z.string().min(1),
    signature_source: zod_1.z.string().min(1),
    calling_convention: zod_1.z.string().min(1),
    return_type: inferredReturnTypeSchema,
    parameters: zod_1.z.array(inferredParameterTypeSchema),
    jump_tables: zod_1.z.array(inferredJumpTableSchema),
    pseudocode: zod_1.z
        .object({
        classification: zod_1.z.literal("decompiler-generated-non-source"),
        compilable: zod_1.z.literal(false),
    })
        .strict(),
    decompiler_artifacts: zod_1.z.array(zod_1.z.enum([
        "recovered-signature",
        "register-and-stack-variables",
        "compiler-generated-control-flow",
        "pointer-arithmetic",
        "pseudocode",
    ])),
    limitations: zod_1.z.array(zod_1.z.string()),
})
    .strict();
var unavailableNativeApiBoundarySchema = zod_1.z
    .object({
    available: zod_1.z.literal(false),
    reason: zod_1.z.string().min(1),
    residual_unknowns: zod_1.z.array(zod_1.z.string().min(1)).min(1),
})
    .strict();
/** Provider-neutral native API boundary observations attached to a function dossier. */
exports.nativeApiBoundarySchema = zod_1.z.discriminatedUnion("available", [
    unavailableNativeApiBoundarySchema,
    availableNativeApiBoundarySchema,
]);
var nativeApiInspectionSubstepSchema = zod_1.z
    .object({
    operation: zod_1.z.enum([
        "analyze_function",
        "project_native_api_boundary",
        "preserve_residual_unknowns",
    ]),
    status: zod_1.z.enum(["completed", "unsupported"]),
    observations: zod_1.z.array(zod_1.z.string().min(1)),
})
    .strict();
/** Agent-facing projection of structured native API reconstruction substeps. */
exports.nativeApiInspectionResultSchema = zod_1.z
    .object({
    procedure: zod_1.z
        .object({
        address: zod_1.z.string().min(1),
        name: zod_1.z.string().min(1),
    })
        .strict(),
    boundary: exports.nativeApiBoundarySchema,
    substeps: zod_1.z.array(nativeApiInspectionSubstepSchema).length(3),
    unsupported_branches: zod_1.z.array(zod_1.z.string().min(1)),
    residual_unknowns: zod_1.z.array(zod_1.z.string().min(1)),
})
    .strict();
