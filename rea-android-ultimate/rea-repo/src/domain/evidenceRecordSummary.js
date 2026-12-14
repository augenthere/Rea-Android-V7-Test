"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.summarizeEvidenceBundle = exports.evidenceBundleSummarySchema = exports.evidenceRecordFiltersSchema = void 0;
var zod_1 = require("zod");
var digests_js_1 = require("./digests.js");
var evidence_js_1 = require("./evidence.js");
/** Exact retained-record selectors; selection never resolves a provider address. */
exports.evidenceRecordFiltersSchema = zod_1.z.strictObject({
    evidence_id: (0, digests_js_1.prefixedDigestSchema)("ev").optional(),
    operation: zod_1.z.string().min(1).optional(),
    target_sha256: digests_js_1.digestSchema.optional(),
    analysis_profile_digest: digests_js_1.digestSchema.optional(),
    procedure_address: zod_1.z.string().min(1).optional(),
});
var countSchema = zod_1.z.number().int().nonnegative();
var nativeMetadataSchema = zod_1.z.object({
    procedure: zod_1.z.object({ address: zod_1.z.string(), name: zod_1.z.string().nullish() }),
    native_value_flow: zod_1.z.unknown().optional(),
});
var valueFlowMetadataSchema = zod_1.z.union([
    zod_1.z.object({
        available: zod_1.z.literal(true),
        truncated: zod_1.z.boolean(),
        omitted_operations_lower_bound: countSchema.optional(),
        known_omitted_inputs: countSchema.optional(),
        known_omitted_edges: countSchema.optional(),
    }),
    zod_1.z.object({ available: zod_1.z.literal(false), reason: zod_1.z.string() }),
]);
var nativeSummarySchema = zod_1.z.discriminatedUnion("available", [
    zod_1.z.strictObject({
        available: zod_1.z.literal(true),
        procedure_address: zod_1.z.string(),
        procedure_name: zod_1.z.string().nullable(),
        value_flow: zod_1.z.discriminatedUnion("status", [
            zod_1.z.strictObject({
                status: zod_1.z.literal("observed"),
                truncated: zod_1.z.boolean(),
                omitted_operations_lower_bound: countSchema.nullable(),
                known_omitted_inputs: countSchema.nullable(),
                known_omitted_edges: countSchema.nullable(),
            }),
            zod_1.z.strictObject({ status: zod_1.z.literal("unavailable"), reason: zod_1.z.string() }),
            zod_1.z.strictObject({ status: zod_1.z.literal("not-recorded") }),
            zod_1.z.strictObject({ status: zod_1.z.literal("unknown"), reason: zod_1.z.string() }),
        ]),
    }),
    zod_1.z.strictObject({
        available: zod_1.z.literal(false),
        reason: zod_1.z.enum(["different-operation", "not-recorded-or-incompatible"]),
    }),
]);
/** Metadata for complete retained records, independent of analysis completeness. */
exports.evidenceBundleSummarySchema = zod_1.z.strictObject({
    kind: zod_1.z.literal("evidence-bundle-summary"),
    filters: zod_1.z.record(zod_1.z.string(), zod_1.z.string()),
    total_retained_records: countSchema,
    matching_records: countSchema,
    unknown_revisions: countSchema,
    records: zod_1.z.array(zod_1.z.strictObject({
        evidence_id: evidence_js_1.evidenceSchema.shape.evidence_id,
        subject: evidence_js_1.evidenceSchema.shape.subject,
        provider: evidence_js_1.evidenceSchema.shape.provider,
        operation: evidence_js_1.evidenceSchema.shape.operation,
        confidence: evidence_js_1.evidenceSchema.shape.confidence,
        authority: evidence_js_1.evidenceSchema.shape.authority,
        analysis_profile_digest: digests_js_1.digestSchema.nullable(),
        retention: zod_1.z.literal("complete-record"),
        limitation_count: countSchema,
        native_dossier: nativeSummarySchema,
    })),
});
var nativeSummary = function (evidence) {
    var _a, _b, _c, _d;
    if (evidence.operation !== "analyze_function")
        return { available: false, reason: "different-operation" };
    // Read only producer metadata. Parsing the full dossier would allocate every
    // large collection merely to discover its already authenticated parent ID.
    var parsed = nativeMetadataSchema.safeParse(evidence.normalized_result);
    if (!parsed.success)
        return { available: false, reason: "not-recorded-or-incompatible" };
    var flow = valueFlowMetadataSchema.safeParse(parsed.data.native_value_flow);
    return {
        available: true,
        procedure_address: parsed.data.procedure.address,
        procedure_name: (_a = parsed.data.procedure.name) !== null && _a !== void 0 ? _a : null,
        value_flow: parsed.data.native_value_flow == null
            ? { status: "not-recorded" }
            : !flow.success
                ? {
                    status: "unknown",
                    reason: "Value-flow metadata has an incompatible representation.",
                }
                : flow.data.available
                    ? {
                        status: "observed",
                        truncated: flow.data.truncated,
                        omitted_operations_lower_bound: (_b = flow.data.omitted_operations_lower_bound) !== null && _b !== void 0 ? _b : null,
                        known_omitted_inputs: (_c = flow.data.known_omitted_inputs) !== null && _c !== void 0 ? _c : null,
                        known_omitted_edges: (_d = flow.data.known_omitted_edges) !== null && _d !== void 0 ? _d : null,
                    }
                    : { status: "unavailable", reason: flow.data.reason },
    };
};
/** Discover retained Evidence without reading or copying its complete payloads. */
var summarizeEvidenceBundle = function (bundle, filters) {
    var _a, _b, _c, _d;
    if (filters === void 0) { filters = {}; }
    var selectedFilters = {};
    for (var _i = 0, _e = Object.entries(filters); _i < _e.length; _i++) {
        var _f = _e[_i], field = _f[0], value = _f[1];
        if (value !== undefined)
            selectedFilters[field] = value;
    }
    var records = [];
    for (var _g = 0, _h = bundle.records; _g < _h.length; _g++) {
        var evidence = _h[_g];
        if ((filters.evidence_id !== undefined &&
            filters.evidence_id !== evidence.evidence_id) ||
            (filters.operation !== undefined &&
                filters.operation !== evidence.operation) ||
            (filters.target_sha256 !== undefined &&
                filters.target_sha256 !== ((_a = evidence.subject) === null || _a === void 0 ? void 0 : _a.digest.sha256)) ||
            (filters.analysis_profile_digest !== undefined &&
                filters.analysis_profile_digest !== ((_b = evidence.analysis_profile) === null || _b === void 0 ? void 0 : _b.digest)))
            continue;
        var native = nativeSummary(evidence);
        if (filters.procedure_address !== undefined &&
            (!native.available ||
                filters.procedure_address !== native.procedure_address))
            continue;
        records.push({
            evidence_id: evidence.evidence_id,
            subject: evidence.subject,
            provider: evidence.provider,
            operation: evidence.operation,
            confidence: evidence.confidence,
            authority: evidence.authority,
            analysis_profile_digest: (_d = (_c = evidence.analysis_profile) === null || _c === void 0 ? void 0 : _c.digest) !== null && _d !== void 0 ? _d : null,
            retention: "complete-record",
            limitation_count: evidence.limitations.length,
            native_dossier: native,
        });
    }
    return {
        kind: "evidence-bundle-summary",
        filters: selectedFilters,
        total_retained_records: bundle.records.length,
        matching_records: records.length,
        unknown_revisions: bundle.unknowns.length,
        records: records,
    };
};
exports.summarizeEvidenceBundle = summarizeEvidenceBundle;
