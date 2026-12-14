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
exports.compareManagedMembers = exports.managedMemberComparisonResultSchema = exports.compareManagedMembersInputSchema = void 0;
var zod_1 = require("zod");
var emptyArraySchema_js_1 = require("../emptyArraySchema.js");
var evidence_js_1 = require("../evidence.js");
var managedArtifact_js_1 = require("./managedArtifact.js");
var managedMemberComparisonCoverage_js_1 = require("./managedMemberComparisonCoverage.js");
var managedMemberComparisonItems_js_1 = require("./managedMemberComparisonItems.js");
var managedMemberComparisonMatch_js_1 = require("./managedMemberComparisonMatch.js");
var managedMemberSignatureIdentity_js_1 = require("./managedMemberSignatureIdentity.js");
var digests_js_1 = require("../digests.js");
var digests_js_2 = require("../digests.js");
var evidenceIdSchema = (0, digests_js_2.prefixedDigestSchema)("ev");
var tokenSchema = zod_1.z.string().regex(/^0x[0-9a-f]{8}$/u);
var boundedTextSchema = zod_1.z.string().min(1);
/** Two authenticated managed member observations. */
exports.compareManagedMembersInputSchema = zod_1.z
    .strictObject({
    left: evidence_js_1.evidenceSchema,
    right: evidence_js_1.evidenceSchema,
})
    .superRefine(function (input, context) {
    if (input.left.evidence_id === input.right.evidence_id)
        context.addIssue({
            code: "custom",
            path: ["right"],
            message: "Managed member Evidence must be distinct",
        });
});
var concreteMatchBasisSchema = zod_1.z.enum([
    "exact-il-signature",
    "exact-signature",
    "structural-method-shape",
    "field-signature",
]);
var candidateTokensSchema = zod_1.z.array(tokenSchema).min(1);
var matchedComparisonSchema = zod_1.z.strictObject({
    status: zod_1.z.literal("matched"),
    basis: concreteMatchBasisSchema,
    confidence: zod_1.z.enum(["exact", "high"]),
    candidate_left_tokens: emptyArraySchema_js_1.emptyArraySchema,
    candidate_right_tokens: emptyArraySchema_js_1.emptyArraySchema,
});
var unmatchedComparisonSchema = zod_1.z.strictObject({
    status: zod_1.z.literal("unmatched"),
    basis: zod_1.z.literal("none"),
    confidence: zod_1.z.literal("unknown"),
    candidate_left_tokens: emptyArraySchema_js_1.emptyArraySchema,
    candidate_right_tokens: emptyArraySchema_js_1.emptyArraySchema,
});
var ambiguousComparisonSchema = zod_1.z.strictObject({
    status: zod_1.z.literal("ambiguous"),
    basis: concreteMatchBasisSchema,
    confidence: zod_1.z.literal("unknown"),
    candidate_left_tokens: candidateTokensSchema,
    candidate_right_tokens: candidateTokensSchema,
});
var memberIdentitySchema = zod_1.z.strictObject({
    token: tokenSchema,
    declaring_type: zod_1.z.string().nullable(),
    name: zod_1.z.string(),
    signature_sha256: digests_js_1.digestSchema,
    normalized_il_sha256: digests_js_1.digestSchema.nullable(),
});
var comparisonItemSchema = function (base, identity) {
    return zod_1.z.union([
        zod_1.z.strictObject(__assign(__assign({}, base), { status: zod_1.z.enum(["unchanged", "changed", "unknown"]), left: identity, right: identity, match: matchedComparisonSchema })),
        zod_1.z.strictObject(__assign(__assign({}, base), { status: zod_1.z.enum(["removed", "unknown"]), left: identity, right: zod_1.z.null(), match: unmatchedComparisonSchema })),
        zod_1.z.strictObject(__assign(__assign({}, base), { status: zod_1.z.enum(["added", "unknown"]), left: zod_1.z.null(), right: identity, match: unmatchedComparisonSchema })),
        zod_1.z.strictObject(__assign(__assign({}, base), { status: zod_1.z.literal("unknown"), left: zod_1.z.null(), right: zod_1.z.null(), match: ambiguousComparisonSchema })),
    ]);
};
var comparisonItemContextShape = {
    evidence_links: zod_1.z.array(evidenceIdSchema).length(2),
    limitations: zod_1.z.array(boundedTextSchema),
};
var methodComparisonItemSchema = comparisonItemSchema(__assign(__assign({}, comparisonItemContextShape), { item_id: (0, digests_js_2.prefixedDigestSchema)("mmc_method"), dimensions: zod_1.z.array(zod_1.z.enum([
        "metadata",
        "signature",
        "cil",
        "opcode-shape",
        "call-shape",
        "field-shape",
        "exception-shape",
        "availability",
        "body-coverage",
    ])) }), memberIdentitySchema);
var fieldComparisonItemSchema = comparisonItemSchema(__assign(__assign({}, comparisonItemContextShape), { item_id: (0, digests_js_2.prefixedDigestSchema)("mmc_field") }), memberIdentitySchema.omit({ normalized_il_sha256: true }));
/** Obfuscation-resistant, execution-free managed member comparison. */
exports.managedMemberComparisonResultSchema = zod_1.z.strictObject({
    comparison_id: (0, digests_js_2.prefixedDigestSchema)("mmc"),
    algorithm: zod_1.z.strictObject({
        name: zod_1.z.literal("rea-managed-member-comparison"),
        token_identity: zod_1.z.literal("build-local"),
        name_matching: zod_1.z.literal("exact-signature-fallback"),
    }),
    left: zod_1.z.strictObject({
        evidence_id: evidenceIdSchema,
        artifact_sha256: digests_js_1.digestSchema,
        mvid: managedArtifact_js_1.cliMetadataGuidSchema.nullable(),
        module_name: zod_1.z.string().nullable(),
        metadata_status: zod_1.z.enum(["absent", "complete", "partial", "malformed"]),
        methods_total: zod_1.z.number().int().min(0),
        fields_total: zod_1.z.number().int().min(0),
    }),
    right: zod_1.z.strictObject({
        evidence_id: evidenceIdSchema,
        artifact_sha256: digests_js_1.digestSchema,
        mvid: managedArtifact_js_1.cliMetadataGuidSchema.nullable(),
        module_name: zod_1.z.string().nullable(),
        metadata_status: zod_1.z.enum(["absent", "complete", "partial", "malformed"]),
        methods_total: zod_1.z.number().int().min(0),
        fields_total: zod_1.z.number().int().min(0),
    }),
    summary: zod_1.z.strictObject({
        unchanged: zod_1.z.number().int().min(0),
        changed: zod_1.z.number().int().min(0),
        added: zod_1.z.number().int().min(0),
        removed: zod_1.z.number().int().min(0),
        unknown: zod_1.z.number().int().min(0),
    }),
    matching: zod_1.z.strictObject({
        exact_il_signature: zod_1.z.number().int().min(0),
        exact_signature: zod_1.z.number().int().min(0),
        structural_method_shape: zod_1.z.number().int().min(0),
        field_signature: zod_1.z.number().int().min(0),
        ambiguous: zod_1.z.number().int().min(0),
        unmatched: zod_1.z.number().int().min(0),
    }),
    methods: zod_1.z.array(methodComparisonItemSchema),
    fields: zod_1.z.array(fieldComparisonItemSchema),
    coverage: zod_1.z.strictObject({
        status: zod_1.z.enum(["complete-within-inputs", "partial"]),
        left_status: zod_1.z.enum(["complete", "partial", "unavailable"]),
        right_status: zod_1.z.enum(["complete", "partial", "unavailable"]),
    }),
    evidence_links: zod_1.z.array(evidenceIdSchema).length(2),
    limitations: zod_1.z.array(boundedTextSchema),
});
var selectedTypes = function (result) {
    return result.selection === null ? null : new Set(result.selection.type_names);
};
/** Compare managed members with constrained exact and structural identities. */
var compareManagedMembers = function (left, right) {
    var _a = (0, managedMemberComparisonMatch_js_1.keyMembers)(left, right), methodMatches = _a.methodMatches, fieldMatches = _a.fieldMatches;
    var itemContext = {
        leftEvidenceId: left.evidenceId,
        rightEvidenceId: right.evidenceId,
        leftComplete: left.result.metadata.status === "complete",
        rightComplete: right.result.metadata.status === "complete",
        leftSelection: selectedTypes(left.result),
        rightSelection: selectedTypes(right.result),
        signatureResolutionExamined: (0, managedMemberSignatureIdentity_js_1.hasSignatureResolution)(left.result) &&
            (0, managedMemberSignatureIdentity_js_1.hasSignatureResolution)(right.result),
    };
    var methodItems = (0, managedMemberComparisonItems_js_1.buildMethodItems)(methodMatches, itemContext);
    var fieldItems = (0, managedMemberComparisonItems_js_1.buildFieldItems)(fieldMatches, itemContext);
    var allItems = __spreadArray(__spreadArray([], methodItems, true), fieldItems, true);
    var summary = (0, managedMemberComparisonCoverage_js_1.buildComparisonSummary)(allItems);
    var matching = (0, managedMemberComparisonCoverage_js_1.buildComparisonMatching)(methodItems, fieldItems);
    var coverage = (0, managedMemberComparisonCoverage_js_1.buildComparisonCoverage)({
        left: left.result,
        right: right.result,
    });
    var limitations = (0, managedMemberComparisonCoverage_js_1.comparisonLimitations)(left.result, right.result);
    var result = {
        comparison_id: "mmc_".concat((0, managedMemberComparisonMatch_js_1.sha256)({
            left: left.evidenceId,
            right: right.evidenceId,
            methods: __spreadArray([], methodItems, true),
            fields: __spreadArray([], fieldItems, true),
        })),
        algorithm: {
            name: "rea-managed-member-comparison",
            token_identity: "build-local",
            name_matching: "exact-signature-fallback",
        },
        left: (0, managedMemberComparisonCoverage_js_1.sideManifest)(left),
        right: (0, managedMemberComparisonCoverage_js_1.sideManifest)(right),
        summary: summary,
        matching: matching,
        methods: methodItems,
        fields: fieldItems,
        coverage: coverage,
        evidence_links: [left.evidenceId, right.evidenceId],
        limitations: limitations,
    };
    return exports.managedMemberComparisonResultSchema.parse(result);
};
exports.compareManagedMembers = compareManagedMembers;
