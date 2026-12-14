"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reconstructionObligationLedgerInputSchema = exports.reconstructionObligationLedgerSchema = exports.reconstructionObligationSchema = exports.reviewedReconstructionObligationSchema = exports.reconstructionObligationManifestSchema = exports.reconstructionObligationManifestBindingSchema = exports.obligationOriginalAuthoritySchema = exports.obligationProofAuthoritySchema = exports.obligationCaseKindSchema = exports.obligationLayerSchema = exports.obligationStatusSchema = void 0;
var zod_1 = require("zod");
var stringPatterns_js_1 = require("./stringPatterns.js");
var evidenceBundle_js_1 = require("./evidenceBundle.js");
var digests_js_1 = require("./../domain/digests.js");
var digests_js_2 = require("./../domain/digests.js");
var comparisonSemantics_js_1 = require("./comparisonSemantics.js");
var reconstructionObligationLedgerIntegrity_js_1 = require("./reconstructionObligationLedgerIntegrity.js");
var evidenceIdSchema = (0, digests_js_2.prefixedDigestSchema)("ev");
var stableIdSchema = zod_1.z.string().regex(stringPatterns_js_1.STABLE_IDENTIFIER_PATTERN);
var textSchema = zod_1.z.string().trim().min(1);
var sameProjection = function (actual, expected) {
    var _a;
    if (actual.length !== expected.length)
        return false;
    var counts = new Map();
    for (var _i = 0, actual_1 = actual; _i < actual_1.length; _i++) {
        var value = actual_1[_i];
        var key = (0, comparisonSemantics_js_1.canonicalJson)(value, "Reconstruction obligation ledger");
        counts.set(key, ((_a = counts.get(key)) !== null && _a !== void 0 ? _a : 0) + 1);
    }
    for (var _b = 0, expected_1 = expected; _b < expected_1.length; _b++) {
        var value = expected_1[_b];
        var key = (0, comparisonSemantics_js_1.canonicalJson)(value, "Reconstruction obligation ledger");
        var count = counts.get(key);
        if (count === undefined)
            return false;
        if (count === 1)
            counts.delete(key);
        else
            counts.set(key, count - 1);
    }
    return counts.size === 0;
};
exports.obligationStatusSchema = zod_1.z.enum([
    "unowned",
    "characterized",
    "implemented",
    "verified",
    "contradicted",
    "blocked",
    "out-of-scope",
    "unknown",
]);
exports.obligationLayerSchema = zod_1.z.enum([
    "cli",
    "protocol",
    "electron",
    "persistence",
    "process",
    "runtime",
    "packaging",
    "native-abi",
    "application",
    "other",
]);
exports.obligationCaseKindSchema = zod_1.z.enum([
    "positive",
    "negative",
    "malformed",
    "cancellation",
    "teardown",
]);
exports.obligationProofAuthoritySchema = zod_1.z.enum([
    "unit",
    "integration",
    "protocol",
    "renderer",
    "packaged-process",
    "native-abi",
    "live-observation",
    "external",
]);
exports.obligationOriginalAuthoritySchema = zod_1.z.enum([
    "static",
    "runtime",
    "process",
    "external",
]);
var obligationTargetSchema = zod_1.z.strictObject({
    artifact_sha256: digests_js_1.digestSchema.nullable(),
    application_node_id: zod_1.z
        .string()
        .regex(/^jag_node_[a-f0-9]{64}$/u)
        .nullable(),
    semantic_node_id: zod_1.z
        .string()
        .regex(/^jsrg_node_[a-f0-9]{64}$/u)
        .nullable(),
    location: textSchema,
});
var authorityReferenceSchema = zod_1.z.strictObject({
    evidence_id: evidenceIdSchema,
    authority: zod_1.z.enum([
        "shipped-artifact",
        "controlled-replay",
        "historical-reference",
        "external-service",
        "analyst-inference",
    ]),
    state: zod_1.z.enum(["candidate", "observed", "reviewed", "unknown"]),
    location: textSchema,
});
var observedCaseSchema = zod_1.z.strictObject({
    kind: exports.obligationCaseKindSchema,
    evidence_id: evidenceIdSchema,
    location: textSchema,
});
var ownerBindingSchema = zod_1.z.strictObject({
    module_path: textSchema,
    symbol: textSchema,
    owner_sha256: digests_js_1.digestSchema,
});
var parserTypeBindingSchema = zod_1.z.strictObject({
    parser: textSchema,
    schema: textSchema,
    domain_type: textSchema,
});
var fixtureBindingSchema = zod_1.z.strictObject({
    fixture_id: stableIdSchema,
    case_kind: exports.obligationCaseKindSchema,
    authority: exports.obligationProofAuthoritySchema,
    evidence_ids: zod_1.z.array(evidenceIdSchema).min(1),
});
var nondeterminismSchema = zod_1.z.strictObject({
    mode: zod_1.z.enum(["total-order", "partial-order", "finite-traces"]),
    specification: textSchema,
});
var verifierBindingSchema = zod_1.z.strictObject({
    verifier_id: stableIdSchema,
    claim_id: stableIdSchema,
    command: textSchema,
    authority: exports.obligationProofAuthoritySchema,
    status: zod_1.z.enum(["pass", "fail", "unknown", "unsupported", "skipped"]),
    result_evidence_id: evidenceIdSchema,
    enumerated_obligation_ids: zod_1.z.array(stableIdSchema).min(1),
    nondeterminism: nondeterminismSchema,
});
exports.reconstructionObligationManifestBindingSchema = zod_1.z.strictObject({
    obligation_id: stableIdSchema,
    owner: ownerBindingSchema,
    parser_type: parserTypeBindingSchema.nullable(),
    original_cases: zod_1.z.array(observedCaseSchema),
    fixtures: zod_1.z.array(fixtureBindingSchema),
    verifier: verifierBindingSchema.nullable(),
});
exports.reconstructionObligationManifestSchema = zod_1.z.strictObject({
    bindings: zod_1.z.array(exports.reconstructionObligationManifestBindingSchema),
    contradictions: zod_1.z.array(zod_1.z.strictObject({
        obligation_id: stableIdSchema,
        evidence_ids: zod_1.z.array(evidenceIdSchema).min(2),
    })),
});
exports.reviewedReconstructionObligationSchema = zod_1.z.strictObject({
    obligation_id: stableIdSchema,
    obligation_version: zod_1.z.number().int().min(1),
    title: textSchema,
    application_layer: exports.obligationLayerSchema,
    family: textSchema,
    target: obligationTargetSchema,
    required: zod_1.z.boolean(),
    required_case_kinds: zod_1.z.array(exports.obligationCaseKindSchema).min(1),
    required_original_authority: exports.obligationOriginalAuthoritySchema,
    required_fixture_authority: exports.obligationProofAuthoritySchema,
    required_verifier_authority: exports.obligationProofAuthoritySchema,
    requires_parser_type: zod_1.z.boolean(),
    dependency_obligation_ids: zod_1.z.array(stableIdSchema),
    residual_unknown_ids: zod_1.z.array(stableIdSchema),
    unavailable_authority: zod_1.z.array(textSchema),
    required_next_evidence: zod_1.z.array(textSchema),
    disposition: zod_1.z.enum(["active", "blocked", "out-of-scope"]),
    review_evidence_ids: zod_1.z.array(evidenceIdSchema).min(1),
});
var diagnosticSchema = zod_1.z.strictObject({
    code: zod_1.z.enum([
        "duplicate-definition",
        "missing-owner",
        "ambiguous-owner",
        "missing-parser-type",
        "missing-original-case",
        "weak-original-case-authority",
        "missing-case",
        "weak-fixture-authority",
        "missing-verifier",
        "verifier-does-not-enumerate",
        "missing-verifier-result",
        "weak-verifier-authority",
        "verifier-failed",
        "static-only",
        "contradiction",
        "contradiction-evidence-missing",
        "residual-unknown",
        "dependency-missing",
        "dependency-open",
        "unavailable-authority",
        "blocked",
        "out-of-scope",
    ]),
    detail: textSchema,
});
exports.reconstructionObligationSchema = zod_1.z.strictObject({
    obligation_id: stableIdSchema,
    obligation_version: zod_1.z.number().int().min(1),
    title: textSchema,
    origin: zod_1.z.enum(["generated", "reviewed"]),
    application_layer: exports.obligationLayerSchema,
    family: textSchema,
    target: obligationTargetSchema,
    authority_references: zod_1.z.array(authorityReferenceSchema).min(1),
    source_state: zod_1.z.enum(["candidate", "observed", "reviewed", "unknown"]),
    observed_cases: zod_1.z.array(observedCaseSchema),
    required: zod_1.z.boolean(),
    required_case_kinds: zod_1.z.array(exports.obligationCaseKindSchema).min(1),
    required_original_authority: exports.obligationOriginalAuthoritySchema,
    required_fixture_authority: exports.obligationProofAuthoritySchema,
    required_verifier_authority: exports.obligationProofAuthoritySchema,
    requires_parser_type: zod_1.z.boolean(),
    dependency_obligation_ids: zod_1.z.array(stableIdSchema),
    residual_unknown_ids: zod_1.z.array(stableIdSchema),
    unavailable_authority: zod_1.z.array(textSchema),
    required_next_evidence: zod_1.z.array(textSchema),
    binding: exports.reconstructionObligationManifestBindingSchema.nullable(),
    status: exports.obligationStatusSchema,
    diagnostics: zod_1.z.array(diagnosticSchema),
});
var countBySchema = function (key) {
    return zod_1.z.array(zod_1.z.strictObject({
        key: key,
        count: zod_1.z.number().int().min(0),
    }));
};
var countEntriesMatch = function (actual, expected) {
    var actualCounts = new Map(actual.map(function (_a) {
        var key = _a.key, count = _a.count;
        return [key, count];
    }));
    return (actualCounts.size === actual.length &&
        actual.length === expected.length &&
        expected.every(function (_a) {
            var key = _a.key, count = _a.count;
            return actualCounts.get(key) === count;
        }));
};
var obligationSummariesMatch = function (actual, expected) {
    return actual.total === expected.total &&
        actual.required === expected.required &&
        actual.verified === expected.verified &&
        actual.required_open === expected.required_open &&
        countEntriesMatch(actual.by_status, expected.by_status) &&
        countEntriesMatch(actual.by_application_layer, expected.by_application_layer) &&
        countEntriesMatch(actual.by_evidence_authority, expected.by_evidence_authority);
};
exports.reconstructionObligationLedgerSchema = zod_1.z
    .strictObject({
    schema: zod_1.z.literal("ReconstructionObligationLedger"),
    ledger_id: (0, digests_js_2.prefixedDigestSchema)("rol"),
    closure_digest: digests_js_1.digestSchema,
    status: zod_1.z.enum(["ready", "open", "failed", "unknown"]),
    coverage: zod_1.z.strictObject({
        status: zod_1.z.enum(["complete", "partial"]),
    }),
    summary: zod_1.z.strictObject({
        total: zod_1.z.number().int().min(0),
        required: zod_1.z.number().int().min(0),
        verified: zod_1.z.number().int().min(0),
        required_open: zod_1.z.number().int().min(0),
        by_status: countBySchema(exports.obligationStatusSchema),
        by_application_layer: countBySchema(exports.obligationLayerSchema),
        by_evidence_authority: countBySchema(zod_1.z.enum(["candidate", "observed", "reviewed", "unknown"])),
    }),
    reports: zod_1.z.strictObject({
        missing_owner_obligation_ids: zod_1.z.array(stableIdSchema),
        missing_verifier_obligation_ids: zod_1.z.array(stableIdSchema),
        contradicted_obligation_ids: zod_1.z.array(stableIdSchema),
        residual_unknown_ids: zod_1.z.array(stableIdSchema),
    }),
    ownership_graph: zod_1.z.array(zod_1.z.strictObject({
        obligation_id: stableIdSchema,
        module_path: textSchema,
        symbol: textSchema,
    })),
    dependency_graph: zod_1.z.array(zod_1.z.strictObject({
        obligation_id: stableIdSchema,
        depends_on_obligation_id: stableIdSchema,
    })),
    obligations: zod_1.z.array(exports.reconstructionObligationSchema),
    evidence_links: zod_1.z.array(evidenceIdSchema),
    limitations: zod_1.z.array(textSchema),
})
    .superRefine(function (ledger, context) {
    if (ledger.status !==
        (0, reconstructionObligationLedgerIntegrity_js_1.reconstructionObligationLedgerStatus)(ledger.obligations, ledger.limitations))
        context.addIssue({
            code: "custom",
            path: ["status"],
            message: "Ledger status does not match its obligations",
        });
    if (!obligationSummariesMatch(ledger.summary, (0, reconstructionObligationLedgerIntegrity_js_1.summarizeReconstructionObligations)(ledger.obligations)))
        context.addIssue({
            code: "custom",
            path: ["summary"],
            message: "Ledger summary does not match its obligations",
        });
    if (ledger.closure_digest !==
        (0, reconstructionObligationLedgerIntegrity_js_1.reconstructionObligationLedgerClosureDigest)(ledger))
        context.addIssue({
            code: "custom",
            path: ["closure_digest"],
            message: "Ledger closure digest does not match its contents",
        });
    if (ledger.coverage.status !==
        (0, reconstructionObligationLedgerIntegrity_js_1.reconstructionObligationCoverage)(ledger.limitations).status)
        context.addIssue({
            code: "custom",
            path: ["coverage"],
            message: "Ledger coverage does not match its limitations",
        });
    var expectedReports = (0, reconstructionObligationLedgerIntegrity_js_1.reconstructionObligationReports)(ledger.obligations);
    for (var _i = 0, _a = [
        "missing_owner_obligation_ids",
        "missing_verifier_obligation_ids",
        "contradicted_obligation_ids",
        "residual_unknown_ids",
    ]; _i < _a.length; _i++) {
        var key = _a[_i];
        if (!sameProjection(ledger.reports[key], expectedReports[key]))
            context.addIssue({
                code: "custom",
                path: ["reports", key],
                message: "Ledger report does not match its obligations",
            });
    }
    if (!sameProjection(ledger.ownership_graph, (0, reconstructionObligationLedgerIntegrity_js_1.reconstructionObligationOwnershipGraph)(ledger.obligations)))
        context.addIssue({
            code: "custom",
            path: ["ownership_graph"],
            message: "Ownership graph does not match its obligations",
        });
    if (!sameProjection(ledger.dependency_graph, (0, reconstructionObligationLedgerIntegrity_js_1.reconstructionObligationDependencyGraph)(ledger.obligations)))
        context.addIssue({
            code: "custom",
            path: ["dependency_graph"],
            message: "Dependency graph does not match its obligations",
        });
    var ledgerEvidenceIds = new Set(ledger.evidence_links);
    if (ledgerEvidenceIds.size !== ledger.evidence_links.length)
        context.addIssue({
            code: "custom",
            path: ["evidence_links"],
            message: "Evidence links must be unique",
        });
    if ((0, reconstructionObligationLedgerIntegrity_js_1.reconstructionObligationEvidenceIds)(ledger.obligations).some(function (evidenceId) { return !ledgerEvidenceIds.has(evidenceId); }))
        context.addIssue({
            code: "custom",
            path: ["evidence_links"],
            message: "Evidence links omit Evidence referenced by an obligation",
        });
});
exports.reconstructionObligationLedgerInputSchema = zod_1.z.strictObject({
    evidence_bundle: evidenceBundle_js_1.evidenceBundleSchema,
    reviewed_obligations: zod_1.z.array(exports.reviewedReconstructionObligationSchema),
    manifest: exports.reconstructionObligationManifestSchema,
});
