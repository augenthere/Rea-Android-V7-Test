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
exports.updateResidualUnknown = exports.createResidualUnknown = exports.updateUnknownInputSchema = exports.recordUnknownInputSchema = exports.residualUnknownSchema = void 0;
var node_crypto_1 = require("node:crypto");
var canonicalize_1 = require("canonicalize");
var zod_1 = require("zod");
var unicodeCodePointOrder_js_1 = require("./unicodeCodePointOrder.js");
var digests_js_1 = require("./../domain/digests.js");
var functionComparisonSchemas_js_1 = require("./functionComparisonSchemas.js");
var evidenceIdSchema = (0, digests_js_1.prefixedDigestSchema)("ev");
var unknownIdSchema = (0, digests_js_1.prefixedDigestSchema)("unk");
var text = zod_1.z.string().trim().min(1);
var environmentRequirementSchema = zod_1.z.strictObject({
    id: zod_1.z.string().min(1).nullable(),
    platform: zod_1.z.string().min(1).nullable(),
    architecture: zod_1.z.string().min(1).nullable(),
    isolation: zod_1.z
        .enum(["none", "process", "container", "virtual-machine"])
        .nullable(),
});
var stableUnknownId = function (question, domain, scopeDigest, comparisonConclusionScope) {
    return "unk_".concat((0, node_crypto_1.createHash)("sha256")
        .update(canonicalJson(__assign({ domain: domain.trim(), question: question.replace(/\s+/gu, " ").trim(), scope_digest: scopeDigest }, (comparisonConclusionScope === undefined
        ? {}
        : { comparison_conclusion_scope: comparisonConclusionScope }))))
        .digest("hex"));
};
var probeSchema = zod_1.z.strictObject({
    operation: zod_1.z.string().min(1),
    rationale: text,
});
var comparisonConclusionScopeSchema = zod_1.z
    .object({
    comparison_evidence_id: evidenceIdSchema,
    dimensions: zod_1.z
        .array(zod_1.z.union([zod_1.z.literal("overall"), functionComparisonSchemas_js_1.functionComparisonDimensionNameSchema]))
        .min(1),
})
    .strict()
    .superRefine(function (_a, context) {
    var dimensions = _a.dimensions;
    if (!sameOrderedValues(dimensions, sortedUnique(dimensions)))
        context.addIssue({
            code: "custom",
            message: "Comparison dimensions must be sorted and unique",
        });
});
var relationshipSchema = zod_1.z.strictObject({
    type: zod_1.z.enum(["depends-on", "related-to", "contradicts"]),
    unknown_id: unknownIdSchema,
});
var resolutionSchema = zod_1.z.discriminatedUnion("disposition", [
    zod_1.z.strictObject({
        disposition: zod_1.z.literal("verified"),
        rationale: text,
        evidence_ids: zod_1.z.array(evidenceIdSchema).min(1),
    }),
    zod_1.z.strictObject({
        disposition: zod_1.z.enum(["withdrawn", "out-of-scope"]),
        rationale: text,
        evidence_ids: zod_1.z.array(evidenceIdSchema),
    }),
]);
/** Strict durable record for one unresolved or evidence-qualified question. */
var residualUnknownObjectSchema = zod_1.z.strictObject({
    unknown_id: unknownIdSchema,
    revision: zod_1.z.number().int().min(1),
    previous_revision_digest: zod_1.z
        .string()
        .regex(/^[a-f0-9]{64}$/u)
        .nullable(),
    revision_digest: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    scope_digest: zod_1.z
        .string()
        .regex(/^[a-f0-9]{64}$/u)
        .nullable(),
    question: text,
    status: zod_1.z.enum([
        "open",
        "investigating",
        "blocked",
        "contradicted",
        "resolved",
    ]),
    severity: zod_1.z.enum(["low", "medium", "high", "critical"]),
    domain: text,
    comparison_conclusion_scope: comparisonConclusionScopeSchema.exactOptional(),
    supporting_evidence_ids: zod_1.z.array(evidenceIdSchema),
    contradicting_evidence_ids: zod_1.z.array(evidenceIdSchema),
    required_authority: zod_1.z
        .enum([
        "shipped-artifact",
        "controlled-replay",
        "historical-reference",
        "external-service",
        "analyst-inference",
    ])
        .nullable(),
    required_confidence: zod_1.z.enum(["observed", "derived", "inferred"]),
    required_environment: environmentRequirementSchema.nullable(),
    recommended_probes: zod_1.z.array(probeSchema),
    relationships: zod_1.z.array(relationshipSchema),
    resolution: resolutionSchema.nullable(),
    mutation_evidence_ids: zod_1.z.array(evidenceIdSchema).min(1),
});
var refineRevision = function (value, context) {
    if (value.unknown_id !==
        stableUnknownId(value.question, value.domain, value.scope_digest, value.comparison_conclusion_scope))
        context.addIssue({
            code: "custom",
            message: "Residual unknown ID does not match its immutable identity",
            path: ["unknown_id"],
        });
    if ((value.revision === 1) !== (value.previous_revision_digest === null))
        context.addIssue({
            code: "custom",
            message: "Only the first revision has no predecessor",
            path: ["previous_revision_digest"],
        });
    if ((value.status === "resolved") !== (value.resolution !== null))
        context.addIssue({
            code: "custom",
            message: "Only resolved unknowns carry a resolution",
            path: ["resolution"],
        });
    if (value.status === "contradicted" &&
        value.contradicting_evidence_ids.length === 0)
        context.addIssue({
            code: "custom",
            message: "Contradicted status requires contradicting evidence",
            path: ["contradicting_evidence_ids"],
        });
    if (value.relationships.some(function (relationship) { return relationship.unknown_id === value.unknown_id; }))
        context.addIssue({
            code: "custom",
            message: "An unknown cannot relate to itself",
            path: ["relationships"],
        });
    for (var _i = 0, _a = [
        value.supporting_evidence_ids,
        value.contradicting_evidence_ids,
        value.mutation_evidence_ids,
    ]; _i < _a.length; _i++) {
        var ids = _a[_i];
        if (new Set(ids).size !== ids.length)
            context.addIssue({
                code: "custom",
                message: "Evidence IDs must be unique",
            });
    }
    if (value.comparison_conclusion_scope !== undefined &&
        !__spreadArray(__spreadArray([], value.supporting_evidence_ids, true), value.contradicting_evidence_ids, true).includes(value.comparison_conclusion_scope.comparison_evidence_id))
        context.addIssue({
            code: "custom",
            message: "Scoped comparison Evidence must support or contradict the unknown",
            path: ["comparison_conclusion_scope"],
        });
    if (value.comparison_conclusion_scope !== undefined &&
        value.domain !== "function-comparison")
        context.addIssue({
            code: "custom",
            message: "Comparison conclusion scope requires function-comparison domain",
            path: ["comparison_conclusion_scope"],
        });
    var contradictingEvidence = new Set(value.contradicting_evidence_ids);
    if (value.supporting_evidence_ids.some(function (id) { return contradictingEvidence.has(id); }))
        context.addIssue({
            code: "custom",
            message: "Evidence cannot simultaneously support and contradict",
        });
    var relationships = value.relationships.map(function (relationship) { return "".concat(relationship.type, ":").concat(relationship.unknown_id); });
    if (new Set(relationships).size !== relationships.length)
        context.addIssue({
            code: "custom",
            message: "Relationships must be unique",
            path: ["relationships"],
        });
};
var residualUnknownValidatedSchema = residualUnknownObjectSchema.superRefine(function (value, context) {
    if (computeRevisionDigest(value) !== value.revision_digest)
        context.addIssue({
            code: "custom",
            message: "Residual unknown revision digest does not match",
            path: ["revision_digest"],
        });
    refineRevision(value, context);
});
exports.residualUnknownSchema = residualUnknownValidatedSchema;
var generatedRevisionSchema = residualUnknownObjectSchema
    .omit({ revision_digest: true })
    .superRefine(refineRevision);
/** Input for deterministic creation of one residual unknown. */
exports.recordUnknownInputSchema = residualUnknownObjectSchema
    .omit({
    unknown_id: true,
    revision: true,
    previous_revision_digest: true,
    revision_digest: true,
    scope_digest: true,
    status: true,
    supporting_evidence_ids: true,
    contradicting_evidence_ids: true,
    resolution: true,
    mutation_evidence_ids: true,
})
    .extend({
    supporting_evidence_ids: zod_1.z.array(evidenceIdSchema).default([]),
    contradicting_evidence_ids: zod_1.z.array(evidenceIdSchema).default([]),
})
    .strict();
/** Explicit optimistic-concurrency update command for one unknown. */
exports.updateUnknownInputSchema = zod_1.z.strictObject({
    unknown_id: unknownIdSchema,
    expected_revision: zod_1.z.number().int().min(1),
    status: residualUnknownObjectSchema.shape.status,
    severity: residualUnknownObjectSchema.shape.severity,
    supporting_evidence_ids: zod_1.z.array(evidenceIdSchema),
    contradicting_evidence_ids: zod_1.z.array(evidenceIdSchema),
    required_authority: residualUnknownObjectSchema.shape.required_authority,
    required_confidence: residualUnknownObjectSchema.shape.required_confidence,
    required_environment: environmentRequirementSchema.nullable(),
    recommended_probes: zod_1.z.array(probeSchema),
    relationships: zod_1.z.array(relationshipSchema),
    resolution: resolutionSchema.nullable(),
});
/** Create stable identity from immutable question and domain fields. */
var createResidualUnknown = function (input, mutationEvidenceId, scopeDigest) {
    var question = input.question.replace(/\s+/gu, " ").trim();
    var domain = input.domain.trim();
    var comparisonConclusionScope = input.comparison_conclusion_scope === undefined
        ? undefined
        : {
            comparison_evidence_id: input.comparison_conclusion_scope.comparison_evidence_id,
            dimensions: input.comparison_conclusion_scope.dimensions,
        };
    var revision = __assign(__assign(__assign({ unknown_id: stableUnknownId(question, domain, scopeDigest, comparisonConclusionScope), revision: 1, previous_revision_digest: null, scope_digest: scopeDigest, question: question, status: input.contradicting_evidence_ids.length > 0 ? "contradicted" : "open", domain: domain }, (comparisonConclusionScope === undefined
        ? {}
        : { comparison_conclusion_scope: comparisonConclusionScope })), projectRevisionDetails(input)), { resolution: null, mutation_evidence_ids: [mutationEvidenceId] });
    return createRevision(revision);
};
exports.createResidualUnknown = createResidualUnknown;
/** Apply a complete, revision-guarded replacement while preserving identity. */
var updateResidualUnknown = function (current, input, mutationEvidenceId) {
    var revision = __assign(__assign(__assign({ unknown_id: current.unknown_id, revision: current.revision + 1, previous_revision_digest: current.revision_digest, scope_digest: current.scope_digest, question: current.question, status: input.status, domain: current.domain }, (current.comparison_conclusion_scope === undefined
        ? {}
        : { comparison_conclusion_scope: current.comparison_conclusion_scope })), projectRevisionDetails(input)), { resolution: input.resolution, mutation_evidence_ids: sortedUnique(__spreadArray(__spreadArray([], current.mutation_evidence_ids, true), [
            mutationEvidenceId,
        ], false)) });
    return createRevision(revision);
};
exports.updateResidualUnknown = updateResidualUnknown;
/** Validate and normalize owned revision fields before computing their digest. */
var createRevision = function (value) {
    var revision = generatedRevisionSchema.parse(value);
    return __assign(__assign({}, revision), { revision_digest: computeRevisionDigest(revision) });
};
var projectRevisionDetails = function (input) { return ({
    severity: input.severity,
    supporting_evidence_ids: sortedUnique(input.supporting_evidence_ids),
    contradicting_evidence_ids: sortedUnique(input.contradicting_evidence_ids),
    required_authority: input.required_authority,
    required_confidence: input.required_confidence,
    required_environment: input.required_environment,
    recommended_probes: __spreadArray([], input.recommended_probes, true),
    relationships: sortedRelationships(input.relationships),
}); };
var computeRevisionDigest = function (value) {
    var _a = "revision_digest" in value ? value : __assign(__assign({}, value), { revision_digest: "" }), _revisionDigest = _a.revision_digest, semantic = __rest(_a, ["revision_digest"]);
    void _revisionDigest;
    return (0, node_crypto_1.createHash)("sha256").update(canonicalJson(semantic)).digest("hex");
};
var canonicalJson = function (value) {
    var serialized = (0, canonicalize_1.default)(value);
    if (serialized === undefined)
        throw new TypeError("Unknown identity failed");
    return serialized;
};
var sortedUnique = function (values) {
    return __spreadArray([], new Set(values), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
};
var sameOrderedValues = function (left, right) {
    return left.length === right.length &&
        left.every(function (value, index) { return value === right[index]; });
};
var sortedRelationships = function (values) {
    return __spreadArray([], values, true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)((0, unicodeCodePointOrder_js_1.compositeKey)([left.type, left.unknown_id]), (0, unicodeCodePointOrder_js_1.compositeKey)([right.type, right.unknown_id]));
    });
};
