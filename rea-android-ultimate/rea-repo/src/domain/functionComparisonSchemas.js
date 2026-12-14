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
exports.functionComparisonResultSchema = exports.functionComparisonInputSchema = exports.functionComparisonDimensionNameSchema = void 0;
var zod_1 = require("zod");
var functionComparisonResults_js_1 = require("./functionComparisonResults.js");
var evidence_js_1 = require("./evidence.js");
var digests_js_1 = require("./../domain/digests.js");
var digests_js_2 = require("./../domain/digests.js");
var comparisonStatusSchema = zod_1.z.enum(["unchanged", "changed", "unknown"]);
exports.functionComparisonDimensionNameSchema = zod_1.z.enum([
    "identity",
    "pseudocode",
    "assembly",
    "comments",
    "calls",
    "references",
    "strings_names",
    "cfg",
]);
var evidenceIdSchema = (0, digests_js_2.prefixedDigestSchema)("ev");
/** Inputs for explicit function-to-function comparison. */
exports.functionComparisonInputSchema = zod_1.z.strictObject({
    left: evidence_js_1.evidenceSchema,
    right: evidence_js_1.evidenceSchema,
});
var textDeltaSchema = zod_1.z.object({
    added_lines: zod_1.z.number().int().min(0),
    removed_lines: zod_1.z.number().int().min(0),
    hunks: zod_1.z.number().int().min(0),
});
var functionDimensionContextShape = {
    dimension: exports.functionComparisonDimensionNameSchema,
    left_count: zod_1.z.number().int().min(0).nullable(),
    right_count: zod_1.z.number().int().min(0).nullable(),
    evidence_links: zod_1.z.array(evidenceIdSchema).min(2),
    limitations: zod_1.z.array(zod_1.z.string()),
};
var functionDimensionSchema = zod_1.z.union([
    zod_1.z.object(__assign(__assign({}, functionDimensionContextShape), { status: zod_1.z.literal("unchanged"), left_digest: digests_js_1.digestSchema, right_digest: digests_js_1.digestSchema, text_delta: textDeltaSchema.nullable(), conclusion_kind: zod_1.z.literal("derived_relationship") })),
    zod_1.z.object(__assign(__assign({}, functionDimensionContextShape), { status: zod_1.z.literal("changed"), left_digest: digests_js_1.digestSchema, right_digest: digests_js_1.digestSchema, text_delta: textDeltaSchema.nullable(), conclusion_kind: zod_1.z.enum(["derived_relationship", "contradiction"]) })),
    zod_1.z.object(__assign(__assign({}, functionDimensionContextShape), { status: zod_1.z.literal("unknown"), left_digest: zod_1.z.null(), right_digest: zod_1.z.null(), text_delta: zod_1.z.null(), conclusion_kind: zod_1.z.literal("unresolved_branch") })),
]);
var functionMatchSchema = zod_1.z.union([
    zod_1.z.object({
        status: zod_1.z.literal("matched"),
        method: zod_1.z.literal("symbol"),
        left_name: zod_1.z.string(),
        right_name: zod_1.z.string(),
    }),
    zod_1.z.object({
        status: zod_1.z.enum(["mismatched", "ambiguous"]),
        method: zod_1.z.literal("explicit"),
        left_name: zod_1.z.string(),
        right_name: zod_1.z.string(),
    }),
]);
/** Deterministic dimension-classified function comparison Evidence payload. */
exports.functionComparisonResultSchema = zod_1.z
    .object({
    status: comparisonStatusSchema,
    function_match: functionMatchSchema,
    left_subject_sha256: digests_js_1.digestSchema,
    right_subject_sha256: digests_js_1.digestSchema,
    summary: zod_1.z.object({
        unchanged: zod_1.z.number().int().min(0),
        changed: zod_1.z.number().int().min(0),
        unknown: zod_1.z.number().int().min(0),
    }),
    dimensions: zod_1.z.array(functionDimensionSchema).length(8),
    changes: zod_1.z.array(functionDimensionSchema),
    limitations: zod_1.z.array(zod_1.z.string()),
})
    .superRefine(function (result, context) {
    if (result.status !==
        (0, functionComparisonResults_js_1.overallStatus)(result.dimensions, result.function_match.status))
        context.addIssue({
            code: "custom",
            path: ["status"],
            message: "Function comparison status contradicts its dimensions or function match.",
        });
});
