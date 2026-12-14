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
exports.managedNativeVerificationResultSchema = exports.managedNativeVerificationInputSchema = exports.pinvokeVerificationSchema = void 0;
var zod_1 = require("zod");
var emptyArraySchema_js_1 = require("../emptyArraySchema.js");
var evidence_js_1 = require("../evidence.js");
var managedArtifact_js_1 = require("./managedArtifact.js");
var digests_js_1 = require("../digests.js");
var digests_js_2 = require("../digests.js");
var evidenceIdSchema = (0, digests_js_2.prefixedDigestSchema)("ev");
var tokenSchema = zod_1.z.string().regex(/^0x[0-9a-f]{8}$/u);
var textSchema = zod_1.z.string().min(1);
var nativeSymbolSchema = zod_1.z.strictObject({
    evidence_id: evidenceIdSchema,
    operation: zod_1.z.string().min(1),
    name: zod_1.z.string().min(1),
    address: zod_1.z.string().nullable(),
    module_name: zod_1.z.string().nullable(),
    module_path: zod_1.z.string().nullable(),
    source: zod_1.z.enum(["macho-export", "function-dossier"]),
});
var pinvokeVerificationContextShape = {
    item_id: (0, digests_js_2.prefixedDigestSchema)("mnv_pinvoke"),
    managed: zod_1.z.strictObject({
        token: tokenSchema,
        member_token: tokenSchema.nullable(),
        member_name: zod_1.z.string().nullable(),
        import_name: zod_1.z.string().min(1),
        import_scope_name: zod_1.z.string().nullable(),
        no_mangle: zod_1.z.boolean(),
        char_set: zod_1.z.enum(["not-specified", "ansi", "unicode", "auto", "unknown"]),
        call_convention: zod_1.z.enum([
            "not-specified",
            "winapi",
            "cdecl",
            "stdcall",
            "thiscall",
            "fastcall",
            "unknown",
        ]),
        declaration_verification: zod_1.z.literal("managed-declaration-only"),
    }),
    evidence_links: zod_1.z.array(evidenceIdSchema).min(1),
    limitations: zod_1.z.array(textSchema),
};
var observedCandidatesSchema = zod_1.z
    .tuple([nativeSymbolSchema], nativeSymbolSchema)
    .check(zod_1.z.minLength(1));
exports.pinvokeVerificationSchema = zod_1.z.union([
    zod_1.z.strictObject(__assign(__assign({}, pinvokeVerificationContextShape), { status: zod_1.z.literal("verified"), basis: zod_1.z.enum(["exact-export-name", "exact-function-name"]), confidence: zod_1.z.literal("observed"), matched_native: nativeSymbolSchema, candidates: observedCandidatesSchema })),
    zod_1.z.strictObject(__assign(__assign({}, pinvokeVerificationContextShape), { status: zod_1.z.literal("inferred"), basis: zod_1.z.literal("decorated-name-candidate"), confidence: zod_1.z.literal("inferred"), matched_native: nativeSymbolSchema, candidates: observedCandidatesSchema })),
    zod_1.z.strictObject(__assign(__assign({}, pinvokeVerificationContextShape), { status: zod_1.z.literal("unresolved"), basis: zod_1.z.enum(["no-native-candidate", "unsupported-native-evidence"]), confidence: zod_1.z.literal("unknown"), matched_native: zod_1.z.null(), candidates: emptyArraySchema_js_1.emptyArraySchema })),
    zod_1.z.strictObject(__assign(__assign({}, pinvokeVerificationContextShape), { status: zod_1.z.literal("unresolved"), basis: zod_1.z.literal("module-identity-unknown"), confidence: zod_1.z.literal("unknown"), matched_native: nativeSymbolSchema, candidates: observedCandidatesSchema })),
    zod_1.z.strictObject(__assign(__assign({}, pinvokeVerificationContextShape), { status: zod_1.z.literal("contradicted"), basis: zod_1.z.literal("module-mismatch"), confidence: zod_1.z.literal("unknown"), matched_native: nativeSymbolSchema, candidates: observedCandidatesSchema })),
]);
/** Authenticated managed boundary Evidence plus native observations. */
exports.managedNativeVerificationInputSchema = zod_1.z
    .strictObject({
    managed_boundaries: evidence_js_1.evidenceSchema,
    native_observations: zod_1.z
        .array(evidence_js_1.evidenceSchema)
        .min(1)
        .describe("Native function or export Evidence records"),
})
    .superRefine(function (input, context) {
    var ids = new Set();
    for (var _i = 0, _a = input.native_observations.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], index = _b[0], evidence = _b[1];
        if (evidence.evidence_id === input.managed_boundaries.evidence_id) {
            context.addIssue({
                code: "custom",
                path: ["native_observations", index],
                message: "Native observation Evidence must be distinct from managed boundary Evidence",
            });
        }
        if (ids.has(evidence.evidence_id)) {
            context.addIssue({
                code: "custom",
                path: ["native_observations", index],
                message: "Native observation Evidence IDs must be unique",
            });
        }
        ids.add(evidence.evidence_id);
    }
});
var verificationCoverageSchema = zod_1.z.strictObject({
    status: zod_1.z.enum(["complete-within-inputs", "partial"]),
});
/** Provider-neutral managed/native verification result. */
exports.managedNativeVerificationResultSchema = zod_1.z
    .strictObject({
    verification_id: (0, digests_js_2.prefixedDigestSchema)("mnv"),
    algorithm: zod_1.z.strictObject({
        name: zod_1.z.literal("rea-managed-native-verification"),
        token_identity: zod_1.z.literal("build-local"),
        token_to_address_mapping: zod_1.z.literal("not-inferred"),
    }),
    managed_boundary: zod_1.z.strictObject({
        evidence_id: evidenceIdSchema,
        artifact_sha256: digests_js_1.digestSchema,
        artifact_path: zod_1.z.string().min(1),
        mvid: managedArtifact_js_1.cliMetadataGuidSchema.nullable(),
        metadata_status: zod_1.z.enum(["absent", "complete", "partial", "malformed"]),
        pinvoke_imports_total: zod_1.z.number().int().min(0),
        native_implementations_total: zod_1.z.number().int().min(0),
        coverage_state: zod_1.z.enum(["complete", "partial", "unavailable"]),
    }),
    native_observations: zod_1.z.strictObject({
        total: zod_1.z.number().int().min(1),
        accepted: zod_1.z.number().int().min(0),
        unsupported: zod_1.z.number().int().min(0),
        symbols: zod_1.z.number().int().min(0),
    }),
    summary: zod_1.z.strictObject({
        verified: zod_1.z.number().int().min(0),
        inferred: zod_1.z.number().int().min(0),
        unresolved: zod_1.z.number().int().min(0),
        contradicted: zod_1.z.number().int().min(0),
        native_body_unresolved: zod_1.z.number().int().min(0),
    }),
    pinvoke_imports: zod_1.z.array(exports.pinvokeVerificationSchema),
    native_implementations: zod_1.z.strictObject({
        unresolved: zod_1.z.number().int().min(0),
        reason: textSchema,
    }),
    coverage: verificationCoverageSchema,
    evidence_links: zod_1.z.array(evidenceIdSchema).min(2),
    limitations: zod_1.z.array(textSchema),
})
    .superRefine(function (result, context) {
    var observedNativeCount = result.native_observations.accepted +
        result.native_observations.unsupported;
    if (observedNativeCount !== result.native_observations.total)
        context.addIssue({
            code: "custom",
            path: ["native_observations"],
            message: "Native observation counts must account for the total input",
        });
    var _loop_1 = function (status_1) {
        if (result.summary[status_1] !==
            result.pinvoke_imports.filter(function (item) { return item.status === status_1; }).length)
            context.addIssue({
                code: "custom",
                path: ["summary", status_1],
                message: "P/Invoke ".concat(status_1, " count must match the item results"),
            });
    };
    for (var _i = 0, _a = [
        "verified",
        "inferred",
        "unresolved",
        "contradicted",
    ]; _i < _a.length; _i++) {
        var status_1 = _a[_i];
        _loop_1(status_1);
    }
    if (result.summary.native_body_unresolved !==
        result.native_implementations.unresolved)
        context.addIssue({
            code: "custom",
            path: ["summary", "native_body_unresolved"],
            message: "Native body summary must match unresolved implementations",
        });
})
    .describe("Counts must agree across the result: native accepted plus unsupported equals total; each P/Invoke summary count equals the number of items with that status; and native_body_unresolved equals native_implementations.unresolved. REA checks these cross-field invariants after constructing the result.");
