"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyUnknownResolutionInputSchema = exports.listUnknownsInputSchema = exports.processComparisonInputSchema = exports.importEvidenceBundleInputSchema = exports.addressContextInputSchema = exports.navigationContextInputSchema = exports.getEvidenceBundleInputSchema = void 0;
var zod_1 = require("zod");
var node_path_1 = require("node:path");
var localPath_js_1 = require("../domain/localPath.js");
var processTraceSpecification_js_1 = require("../domain/process/processTraceSpecification.js");
var evidence_js_1 = require("../domain/evidence.js");
var digests_js_1 = require("./../domain/digests.js");
var evidenceRecordSummary_js_1 = require("../domain/evidenceRecordSummary.js");
/** Complete retained Evidence, or selected discovery metadata without payloads. */
exports.getEvidenceBundleInputSchema = zod_1.z.strictObject({
    detail: zod_1.z.enum(["complete", "summary"]).default("complete"),
    filters: evidenceRecordSummary_js_1.evidenceRecordFiltersSchema.optional(),
});
/** Optional document selection for volatile navigation context. */
exports.navigationContextInputSchema = zod_1.z.strictObject({
    document: zod_1.z.string().min(1).optional(),
});
/** Explicit reproducible address context query. */
exports.addressContextInputSchema = zod_1.z.strictObject({
    address: zod_1.z.string().min(1),
    document: zod_1.z.string().min(1).optional(),
});
/** Session-owned Evidence bundle import options. */
exports.importEvidenceBundleInputSchema = zod_1.z.strictObject({
    path: localPath_js_1.localPathStringSchema
        .refine(node_path_1.isAbsolute, {
        message: "path must be an absolute local filesystem path (for example /tmp/evidence.json or C:\\rea\\evidence.json)",
    })
        .describe("Absolute local filesystem path for the evidence bundle to import; relative paths are rejected."),
});
/** Evidence references for deterministic process comparison. */
exports.processComparisonInputSchema = zod_1.z.strictObject({
    left: evidence_js_1.evidenceSchema,
    right: evidence_js_1.evidenceSchema,
    trace_spec: processTraceSpecification_js_1.processTraceSpecificationSchema.optional(),
    max_capture_age_ms: zod_1.z.number().int().nonnegative().optional(),
});
/** Residual-unknown list filters. */
exports.listUnknownsInputSchema = zod_1.z.strictObject({
    status: zod_1.z
        .enum(["open", "investigating", "blocked", "contradicted", "resolved"])
        .optional(),
    severity: zod_1.z.enum(["low", "medium", "high", "critical"]).optional(),
    domain: zod_1.z.string().trim().min(1).optional(),
    offset: zod_1.z
        .number()
        .int()
        .min(0)
        .max(Number.MAX_SAFE_INTEGER)
        .default(0)
        .describe("Zero-based offset in the stable filtered unknown ID order."),
    limit: zod_1.z
        .number()
        .int()
        .positive()
        .max(Number.MAX_SAFE_INTEGER)
        .optional()
        .describe("Optional maximum number of heads to return. Omit to return every matching head from offset."),
});
/** Exact residual-unknown identity to revalidate. */
exports.verifyUnknownResolutionInputSchema = zod_1.z.strictObject({
    unknown_id: (0, digests_js_1.prefixedDigestSchema)("unk"),
});
