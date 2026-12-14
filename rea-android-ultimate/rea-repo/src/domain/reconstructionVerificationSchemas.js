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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.reconstructionVerificationResultSchema = exports.reconstructionClaimResultSchema = exports.reconstructionVerificationInputSchema = exports.reconstructionSpecificationSchema = void 0;
var zod_1 = require("zod");
var stringPatterns_js_1 = require("./stringPatterns.js");
var digests_js_1 = require("./../domain/digests.js");
var digests_js_2 = require("./../domain/digests.js");
var processComparison_js_1 = require("./process/processComparison.js");
var evidenceIdSchema = (0, digests_js_2.prefixedDigestSchema)("ev");
var unknownIdSchema = (0, digests_js_2.prefixedDigestSchema)("unk");
var claimIdSchema = zod_1.z.string().regex(stringPatterns_js_1.IDENTIFIER_PATTERN);
var titleSchema = zod_1.z.string().trim().min(1);
var verificationStatusSchema = zod_1.z.enum(["pass", "fail", "unknown"]);
var commonClaim = {
    claim_id: claimIdSchema,
    title: titleSchema,
    comparison_evidence_id: evidenceIdSchema,
};
var behavioralClaimSchema = zod_1.z.object(__assign(__assign({}, commonClaim), { kind: zod_1.z.literal("behavioral"), dimension: zod_1.z.enum(__spreadArray(["overall"], processComparison_js_1.PROCESS_COMPARISON_DIMENSIONS, true)) }));
var functionClaimSchema = zod_1.z.object(__assign(__assign({}, commonClaim), { kind: zod_1.z.literal("structural-function"), dimension: zod_1.z.enum([
        "overall",
        "identity",
        "pseudocode",
        "assembly",
        "comments",
        "calls",
        "references",
        "strings_names",
        "cfg",
    ]) }));
var artifactClaimSchema = zod_1.z.object(__assign(__assign({}, commonClaim), { kind: zod_1.z.literal("structural-artifact"), dimension: zod_1.z.literal("overall") }));
var reconstructionClaimSchema = zod_1.z.discriminatedUnion("kind", [
    behavioralClaimSchema,
    functionClaimSchema,
    artifactClaimSchema,
]);
/** Finite, typed behavioral and structural specification. */
exports.reconstructionSpecificationSchema = zod_1.z
    .object({
    name: zod_1.z.string().trim().min(1),
    claims: zod_1.z.array(reconstructionClaimSchema).min(1),
})
    .superRefine(function (value, context) {
    var ids = value.claims.map(function (_a) {
        var id = _a.claim_id;
        return id;
    });
    if (new Set(ids).size !== ids.length)
        context.addIssue({ code: "custom", message: "Claim IDs must be unique" });
    var selectors = value.claims.map(function (_a) {
        var kind = _a.kind, id = _a.comparison_evidence_id, dimension = _a.dimension;
        return "".concat(kind, ":").concat(id, ":").concat(dimension);
    });
    if (new Set(selectors).size !== selectors.length)
        context.addIssue({
            code: "custom",
            message: "Claim comparison selectors must be unique",
        });
});
/** Reconstruction-verification input. */
exports.reconstructionVerificationInputSchema = zod_1.z.strictObject({
    specification: exports.reconstructionSpecificationSchema,
});
exports.reconstructionClaimResultSchema = zod_1.z.object({
    claim_id: claimIdSchema,
    kind: zod_1.z.enum(["behavioral", "structural-function", "structural-artifact"]),
    dimension: zod_1.z.string().min(1),
    status: verificationStatusSchema,
    observed_status: zod_1.z.enum([
        "unchanged",
        "added",
        "removed",
        "changed",
        "truncated",
        "unknown",
        "contradiction",
    ]),
    comparison_evidence_id: evidenceIdSchema,
    left_evidence_ids: zod_1.z.array(evidenceIdSchema).min(1),
    right_evidence_ids: zod_1.z.array(evidenceIdSchema).min(1),
    evidence_links: zod_1.z.array(evidenceIdSchema).min(2),
    unknown_ids: zod_1.z.array(unknownIdSchema),
    limitations: zod_1.z.array(zod_1.z.string()),
});
/** Evidence-cited result over every declared claim. */
exports.reconstructionVerificationResultSchema = zod_1.z
    .object({
    status: verificationStatusSchema,
    specification_sha256: digests_js_1.digestSchema,
    summary: zod_1.z.object({
        total: zod_1.z.number().int().min(1),
        passed: zod_1.z.number().int().min(0),
        failed: zod_1.z.number().int().min(0),
        unknown: zod_1.z.number().int().min(0),
        behavioral: zod_1.z.number().int().min(0),
        structural: zod_1.z.number().int().min(0),
    }),
    claims: zod_1.z.object({
        items: zod_1.z.array(exports.reconstructionClaimResultSchema),
    }),
    recommended_probes: zod_1.z.array(zod_1.z.object({
        operation: zod_1.z.string().min(1),
        rationale: zod_1.z.string().min(1),
        claim_ids: zod_1.z.array(claimIdSchema).min(1),
        unknown_ids: zod_1.z.array(unknownIdSchema),
    })),
    evidence_links: zod_1.z.array(evidenceIdSchema).min(2),
    limitations: zod_1.z.array(zod_1.z.string()),
})
    .superRefine(function (result, context) {
    var summary = result.summary;
    var expectedStatus = summary.failed > 0 ? "fail" : summary.unknown > 0 ? "unknown" : "pass";
    var issues = [
        [
            summary.total !== summary.passed + summary.failed + summary.unknown,
            "Claim status counts must equal the summary total",
            ["summary", "total"],
        ],
        [
            summary.total !== summary.behavioral + summary.structural,
            "Claim kind counts must equal the summary total",
            ["summary", "total"],
        ],
        [
            result.claims.items.length !== summary.total,
            "Retained claims must equal the summary total",
            ["claims", "items"],
        ],
        [
            result.status !== expectedStatus,
            "Verification status must summarize claim statuses",
            ["status"],
        ],
    ];
    for (var _i = 0, issues_1 = issues; _i < issues_1.length; _i++) {
        var _a = issues_1[_i], invalid = _a[0], message = _a[1], path = _a[2];
        if (invalid)
            context.addIssue({ code: "custom", message: message, path: __spreadArray([], path, true) });
    }
});
