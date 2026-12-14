"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reconstructionReadinessReportSchema = exports.reconstructionReadinessInputSchema = exports.readinessStageIdSchema = exports.readinessStatusSchema = void 0;
var zod_1 = require("zod");
var stringPatterns_js_1 = require("./stringPatterns.js");
var evidenceBundle_js_1 = require("./evidenceBundle.js");
var reconstructionObligationLedgerSchemas_js_1 = require("./reconstructionObligationLedgerSchemas.js");
var digests_js_1 = require("./../domain/digests.js");
var digests_js_2 = require("./../domain/digests.js");
var evidenceIdSchema = (0, digests_js_2.prefixedDigestSchema)("ev");
var stableIdSchema = zod_1.z.string().regex(stringPatterns_js_1.STABLE_IDENTIFIER_PATTERN);
var boundedTextSchema = zod_1.z.string().trim().min(1);
exports.readinessStatusSchema = zod_1.z.enum([
    "pass",
    "fail",
    "unknown",
    "unsupported",
    "truncated",
    "skipped",
]);
exports.readinessStageIdSchema = zod_1.z.enum([
    "discover-classify",
    "diagnose-environment",
    "acquire-authority",
    "static-analysis",
    "reactive-scenarios",
    "compare-authority-candidate",
    "preserve-contradictions",
    "verify-reconstruction-closure",
    "export-replay",
]);
var versionObservationSchema = zod_1.z.strictObject({
    component: stableIdSchema,
    version: boundedTextSchema.nullable(),
    digest: digests_js_1.digestSchema.nullable(),
    state: zod_1.z.enum(["current", "stale", "unavailable"]),
    remediation: boundedTextSchema.nullable(),
});
var providerIdentitySchema = zod_1.z.strictObject({
    provider_id: stableIdSchema,
    version: boundedTextSchema.nullable(),
    digest: digests_js_1.digestSchema.nullable(),
    state: zod_1.z.enum(["available", "unavailable", "incompatible", "broken-host"]),
    reason_code: stableIdSchema.nullable(),
});
var limitSchema = zod_1.z.strictObject({
    name: stableIdSchema,
    value: zod_1.z.number().finite().nonnegative(),
    unit: zod_1.z.enum(["count", "bytes", "milliseconds", "ratio"]),
});
var capabilitySchema = zod_1.z.strictObject({
    capability_id: stableIdSchema,
    available: zod_1.z.boolean(),
    bounded: zod_1.z.boolean(),
    side_effect: zod_1.z.enum([
        "none",
        "reads-target",
        "launches-process",
        "writes-workspace",
        "network-observation",
    ]),
    authority_scopes: zod_1.z.array(stableIdSchema),
    limits: zod_1.z.array(limitSchema),
    unavailable_reason: boundedTextSchema.nullable(),
});
var fixtureSchema = zod_1.z.strictObject({
    fixture_id: stableIdSchema,
    kind: zod_1.z.enum([
        "native",
        "javascript-cli",
        "electron",
        "incomplete-reconstruction",
        "broken-runtime",
    ]),
    artifact_sha256: digests_js_1.digestSchema,
    environment_id: stableIdSchema,
    deliberate_faults: zod_1.z.array(stableIdSchema).min(1),
});
var workflowCandidateSchema = zod_1.z.strictObject({
    fixture_id: stableIdSchema,
    workflow_id: stableIdSchema,
    provider_id: stableIdSchema.nullable(),
    selected: zod_1.z.boolean(),
    invoked: zod_1.z.boolean(),
    compatibility: zod_1.z.enum(["compatible", "incompatible", "unavailable"]),
    reason_code: stableIdSchema,
});
var grantSchema = zod_1.z.strictObject({
    grant_id: stableIdSchema,
    scope: stableIdSchema,
    decision: zod_1.z.enum(["granted", "denied", "cancelled", "restart-required"]),
    launched_process: zod_1.z.boolean(),
    evidence_ids: zod_1.z.array(evidenceIdSchema),
});
var comparisonSchema = zod_1.z.strictObject({
    comparison_id: stableIdSchema,
    verdict: zod_1.z.enum(["equivalent", "different", "unknown"]),
    schedule_semantics: zod_1.z.enum(["total-order", "partial-order", "finite-traces"]),
    concurrent: zod_1.z.boolean(),
    truncated: zod_1.z.boolean(),
    unavailable_authority: zod_1.z.boolean(),
    unstable: zod_1.z.boolean(),
    deliberate_divergence_ref: boundedTextSchema.nullable(),
    divergence_refs: zod_1.z.array(boundedTextSchema),
    contradiction_ids: zod_1.z.array(stableIdSchema),
    evidence_ids: zod_1.z.array(evidenceIdSchema).min(1),
});
var contradictionSchema = zod_1.z.strictObject({
    contradiction_id: stableIdSchema,
    declared_sha256: digests_js_1.digestSchema,
    observed_sha256: digests_js_1.digestSchema,
    policy: zod_1.z.literal("record-and-continue"),
    affected_comparison_ids: zod_1.z.array(stableIdSchema).min(1),
    evidence_ids: zod_1.z.array(evidenceIdSchema).min(2),
});
var operationOutcomeSchema = zod_1.z.strictObject({
    sequence: zod_1.z.number().int().min(0),
    operation: stableIdSchema,
    surface: zod_1.z.enum(["cli", "mcp"]),
    call_kind: zod_1.z.enum([
        "valid",
        "malformed",
        "over-limit",
        "incompatible-provider",
        "setup",
        "permission",
        "operation",
    ]),
    expected_success: zod_1.z.boolean(),
    cli_exit_code: zod_1.z.number().int().min(0).nullable(),
    mcp_status: zod_1.z.enum(["success", "non-success"]).nullable(),
    error_code: stableIdSchema.nullable(),
    recovered: zod_1.z.boolean(),
    evidence_ids: zod_1.z.array(evidenceIdSchema),
});
var cleanupSchema = zod_1.z.strictObject({
    run_id: stableIdSchema,
    cancelled: zod_1.z.boolean(),
    owned_resources_remaining: zod_1.z.number().int().min(0),
    diagnostic_evidence_ids: zod_1.z.array(evidenceIdSchema),
});
var closureObservationSchema = zod_1.z.strictObject({
    sequence: zod_1.z.number().int().min(0),
    ledger_digest: digests_js_1.digestSchema,
    status: zod_1.z.enum(["ready", "open", "failed", "unknown"]),
    required_open: zod_1.z.number().int().min(0),
    newly_verified_obligation_ids: zod_1.z.array(stableIdSchema),
    evidence_ids: zod_1.z.array(evidenceIdSchema).min(1),
});
var delegationCheckSchema = zod_1.z.strictObject({
    candidate_id: stableIdSchema,
    delegates_to_authority: zod_1.z.boolean(),
    evidence_ids: zod_1.z.array(evidenceIdSchema).min(1),
});
var stageCheckSchema = zod_1.z.strictObject({
    check_id: stableIdSchema,
    status: exports.readinessStatusSchema,
    detail: boundedTextSchema,
    evidence_ids: zod_1.z.array(evidenceIdSchema),
});
var stageSchema = zod_1.z.strictObject({
    stage_id: exports.readinessStageIdSchema,
    required: zod_1.z.boolean(),
    status: exports.readinessStatusSchema,
    capability_issue: stableIdSchema.nullable(),
    next_action: boundedTextSchema.nullable(),
    evidence_ids: zod_1.z.array(evidenceIdSchema),
    checks: zod_1.z.array(stageCheckSchema),
});
var replaySchema = zod_1.z.strictObject({
    expected_source_digest: digests_js_1.digestSchema.nullable(),
    deterministic: zod_1.z.boolean(),
    tamper_detected: zod_1.z.boolean(),
    stale_input_detected: zod_1.z.boolean(),
    evidence_ids: zod_1.z.array(evidenceIdSchema),
});
exports.reconstructionReadinessInputSchema = zod_1.z.strictObject({
    identity: zod_1.z.strictObject({
        cli_version: boundedTextSchema,
        server_version: boundedTextSchema,
        catalog_digest: digests_js_1.digestSchema,
        skill_digest: digests_js_1.digestSchema.nullable(),
        versions: zod_1.z.array(versionObservationSchema).min(1),
        providers: zod_1.z.array(providerIdentitySchema),
    }),
    client: zod_1.z.strictObject({
        name: boundedTextSchema,
        version: boundedTextSchema,
        negotiated_capabilities: zod_1.z.array(stableIdSchema),
    }),
    capabilities: zod_1.z.array(capabilitySchema).min(1),
    fixtures: zod_1.z.array(fixtureSchema).min(1),
    workflow_candidates: zod_1.z.array(workflowCandidateSchema).min(1),
    grants: zod_1.z.array(grantSchema),
    evidence_bundle: evidenceBundle_js_1.evidenceBundleSchema,
    comparisons: zod_1.z.array(comparisonSchema),
    contradictions: zod_1.z.array(contradictionSchema),
    obligation_ledger: reconstructionObligationLedgerSchemas_js_1.reconstructionObligationLedgerSchema,
    operation_outcomes: zod_1.z.array(operationOutcomeSchema),
    cleanup: zod_1.z.array(cleanupSchema),
    closure_history: zod_1.z.array(closureObservationSchema).min(2),
    delegation_checks: zod_1.z.array(delegationCheckSchema).min(1),
    replay: replaySchema,
    stages: zod_1.z
        .array(stageSchema)
        .length(9)
        .superRefine(function (stages, context) {
        var seen = new Set();
        stages.forEach(function (stage, index) {
            if (seen.has(stage.stage_id))
                context.addIssue({
                    code: "custom",
                    path: [index, "stage_id"],
                    message: "Readiness stage IDs must be unique",
                });
            seen.add(stage.stage_id);
        });
    }),
});
var findingSchema = zod_1.z.strictObject({
    code: stableIdSchema,
    stage_id: exports.readinessStageIdSchema,
    status: zod_1.z.enum(["fail", "unknown"]),
    detail: boundedTextSchema,
    evidence_ids: zod_1.z.array(evidenceIdSchema),
});
exports.reconstructionReadinessReportSchema = zod_1.z.strictObject({
    schema: zod_1.z.literal("ReconstructionReadinessReport"),
    report_id: (0, digests_js_2.prefixedDigestSchema)("rr"),
    source_digest: digests_js_1.digestSchema,
    report_digest: digests_js_1.digestSchema,
    status: exports.readinessStatusSchema,
    summary: zod_1.z.strictObject({
        stages: zod_1.z.number().int().min(0),
        required_stages: zod_1.z.number().int().min(0),
        passed_required_stages: zod_1.z.number().int().min(0),
        findings: zod_1.z.number().int().min(0),
        failed_findings: zod_1.z.number().int().min(0),
        unknown_findings: zod_1.z.number().int().min(0),
    }),
    metrics: zod_1.z.strictObject({
        first_valid_workflow_selection_rate: zod_1.z.number().min(0).max(1),
        malformed_or_over_limit_call_rate: zod_1.z.number().min(0).max(1),
        incompatible_provider_invocations: zod_1.z.number().int().min(0),
        failed_calls_before_prerequisites: zod_1.z.number().int().min(0),
        recovery_rate: zod_1.z.number().min(0).max(1),
        divergence_localization_precision: zod_1.z.number().min(0).max(1),
        false_equivalence_count: zod_1.z.number().int().min(0),
        unowned_obligation_count: zod_1.z.number().int().min(0),
        cleanup_leak_count: zod_1.z.number().int().min(0),
        nondeterministic_replay_count: zod_1.z.number().int().min(0),
    }),
    stages: zod_1.z
        .array(stageSchema)
        .length(9)
        .superRefine(function (stages, context) {
        var seen = new Set();
        stages.forEach(function (stage, index) {
            if (seen.has(stage.stage_id))
                context.addIssue({
                    code: "custom",
                    path: [index, "stage_id"],
                    message: "Readiness stage IDs must be unique",
                });
            seen.add(stage.stage_id);
        });
    }),
    findings: zod_1.z.array(findingSchema),
    evidence_links: zod_1.z.array(evidenceIdSchema),
    snapshot: exports.reconstructionReadinessInputSchema,
});
