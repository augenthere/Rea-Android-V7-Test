"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.browserScenarioDiffSchema = exports.BROWSER_SCENARIO_BUILT_IN_NORMALIZATION_RULES = exports.compareBrowserScenariosInputSchema = exports.browserScenarioArtifactKindSchema = void 0;
var zod_1 = require("zod");
var browserScenarioCapture_js_1 = require("./browserScenarioCapture.js");
/** Scenario artifact families compared after step alignment. */
exports.browserScenarioArtifactKindSchema = zod_1.z.enum([
    "action_state",
    "screenshot",
    "dom",
    "accessibility",
    "url",
    "history",
    "storage",
    "events",
]);
var normalizableArtifactKindSchema = zod_1.z.enum([
    "action_state",
    "dom",
    "accessibility",
    "url",
    "history",
    "storage",
    "events",
]);
var normalizationRuleSchema = zod_1.z.strictObject({
    rule_id: zod_1.z
        .string()
        .trim()
        .min(1)
        .describe("Stable rule identity; rules execute in rule_id order."),
    artifacts: zod_1.z
        .array(normalizableArtifactKindSchema)
        .min(1)
        .describe("Artifact families whose durable string fields use this rule."),
    match: zod_1.z
        .string()
        .min(1)
        .describe("Exact public literal to replace; regular expressions are not used."),
    replacement: zod_1.z
        .string()
        .describe("Recorded replacement text used in normalized comparison."),
});
var normalizationInputSchema = zod_1.z
    .strictObject({
    rules: zod_1.z.array(normalizationRuleSchema).default([]),
})
    .superRefine(function (normalization, context) {
    var ruleIds = new Set();
    for (var _i = 0, _a = normalization.rules.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], index = _b[0], rule = _b[1];
        if (ruleIds.has(rule.rule_id))
            context.addIssue({
                code: "custom",
                path: ["rules", index, "rule_id"],
                message: "Normalization rule IDs must be unique",
            });
        ruleIds.add(rule.rule_id);
        if (new Set(rule.artifacts).size !== rule.artifacts.length)
            context.addIssue({
                code: "custom",
                path: ["rules", index, "artifacts"],
                message: "Normalization rule artifact kinds must be unique",
            });
    }
});
/** Input for step-aligned comparison of two browser scenario captures. */
exports.compareBrowserScenariosInputSchema = zod_1.z.strictObject({
    before_scenario: browserScenarioCapture_js_1.browserScenarioCaptureSchema.describe("Earlier complete normalized_result from capture_browser_scenario."),
    after_scenario: browserScenarioCapture_js_1.browserScenarioCaptureSchema.describe("Later complete normalized_result from capture_browser_scenario."),
    normalization: normalizationInputSchema
        .default({ rules: [] })
        .describe("Exact-literal rules committed in the comparison result."),
});
var evidenceStateSchema = zod_1.z.enum([
    "captured",
    "not_requested",
    "missing",
    "truncated",
]);
var artifactDiffSchema = zod_1.z.strictObject({
    artifact: exports.browserScenarioArtifactKindSchema,
    status: zod_1.z.enum(["changed", "unknown"]),
    before_state: evidenceStateSchema,
    after_state: evidenceStateSchema,
    before_sha256: zod_1.z
        .string()
        .regex(/^[a-f0-9]{64}$/u)
        .nullable(),
    after_sha256: zod_1.z
        .string()
        .regex(/^[a-f0-9]{64}$/u)
        .nullable(),
    reason: zod_1.z.string().min(1).nullable(),
});
var alignmentFailureSchema = zod_1.z.strictObject({
    code: zod_1.z.enum([
        "duplicate_before_step_id",
        "duplicate_after_step_id",
        "missing_before_step",
        "missing_after_step",
        "action_mismatch",
        "capture_context_mismatch",
    ]),
    step_id: zod_1.z.string().min(1).nullable(),
    reason: zod_1.z.string().min(1),
});
exports.BROWSER_SCENARIO_BUILT_IN_NORMALIZATION_RULES = [
    "ignore_step_elapsed_ms",
    "ignore_event_sequence",
    "ignore_event_step_index",
    "compare_screenshot_content_digest",
    "compare_normalized_text_content",
    "ignore_capture_local_network_transaction_ids",
    "attribute_network_transactions_to_request_step",
    "compare_network_transactions_as_unordered_collection",
    "preserve_redirect_transaction_ancestry",
];
var builtInNormalizationSchema = zod_1.z.enum(exports.BROWSER_SCENARIO_BUILT_IN_NORMALIZATION_RULES);
/** Step alignment, recorded normalization, and inline artifact differences. */
exports.browserScenarioDiffSchema = zod_1.z.strictObject({
    comparison_kind: zod_1.z.literal("browser_scenario"),
    overall_status: zod_1.z.enum(["changed", "unchanged", "unknown"]),
    normalization: zod_1.z.strictObject({
        built_in_rules: zod_1.z
            .array(builtInNormalizationSchema)
            .length(exports.BROWSER_SCENARIO_BUILT_IN_NORMALIZATION_RULES.length),
        rules: zod_1.z.array(normalizationRuleSchema),
        sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    }),
    alignment: zod_1.z.strictObject({
        status: zod_1.z.enum(["aligned", "partial", "failed"]),
        aligned_steps: zod_1.z.number().int().min(0),
        before_only: zod_1.z.array(zod_1.z.string().min(1)),
        after_only: zod_1.z.array(zod_1.z.string().min(1)),
        failures: zod_1.z.array(alignmentFailureSchema),
    }),
    steps: zod_1.z.array(zod_1.z.strictObject({
        step_id: zod_1.z.string().min(1),
        before_step_index: zod_1.z.number().int().min(0),
        after_step_index: zod_1.z.number().int().min(0),
        before_action: zod_1.z.string().min(1),
        after_action: zod_1.z.string().min(1),
        status: zod_1.z.enum(["changed", "unchanged", "unknown"]),
        artifact_diffs: zod_1.z.array(artifactDiffSchema),
    })),
    artifact_diffs: zod_1.z.strictObject({
        total: zod_1.z.number().int().min(0),
    }),
    limitations: zod_1.z.array(zod_1.z.string().min(1)),
});
