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
exports.findChangedBehavior = exports.changedBehaviorResultSchema = exports.changedBehaviorInputSchema = void 0;
var zod_1 = require("zod");
var artifactComparison_js_1 = require("./artifactComparison.js");
var canonicalOrdering_js_1 = require("./canonicalOrdering.js");
var unicodeCodePointOrder_js_1 = require("./unicodeCodePointOrder.js");
var comparisonSourceEvidence_js_1 = require("./comparisonSourceEvidence.js");
var evidence_js_1 = require("./evidence.js");
var functionComparisonSchemas_js_1 = require("./functionComparisonSchemas.js");
var processEvidenceProvider_js_1 = require("./process/processEvidenceProvider.js");
var processComparison_js_1 = require("./process/processComparison.js");
var digests_js_1 = require("./../domain/digests.js");
var evidenceIdSchema = (0, digests_js_1.prefixedDigestSchema)("ev");
/** Input for aggregating existing comparison Evidence. */
exports.changedBehaviorInputSchema = zod_1.z.strictObject({
    comparisons: zod_1.z.array(evidence_js_1.evidenceSchema).min(1),
});
var findingSchema = zod_1.z.object({
    scope: zod_1.z.enum(["runtime", "protocol", "resource", "static_candidate"]),
    dimension: zod_1.z.string().min(1),
    classification: zod_1.z.enum([
        "observed_change",
        "derived_relationship",
        "contradiction",
        "unresolved_branch",
    ]),
    status: processComparison_js_1.comparisonStatusSchema,
    source_comparison_id: evidenceIdSchema,
    evidence_links: zod_1.z.array(evidenceIdSchema).min(2),
    limitations: zod_1.z.array(zod_1.z.string()),
});
/** Truthful aggregate: runtime observations remain separate from static candidates. */
exports.changedBehaviorResultSchema = zod_1.z
    .object({
    behavior_status: zod_1.z.enum([
        "observed_changed",
        "observed_unchanged",
        "unknown",
        "truncated",
    ]),
    summary: zod_1.z.object({
        observed_changes: zod_1.z.number().int().min(0),
        static_candidates: zod_1.z.number().int().min(0),
        contradictions: zod_1.z.number().int().min(0),
        unresolved: zod_1.z.number().int().min(0),
    }),
    findings: zod_1.z.object({
        items: zod_1.z.array(findingSchema),
    }),
    evidence_links: zod_1.z.array(evidenceIdSchema).min(2),
    limitations: zod_1.z.array(zod_1.z.string()),
})
    .superRefine(function (result, context) {
    var summaryTotal = Object.values(result.summary).reduce(function (total, count) { return total + count; }, 0);
    if (summaryTotal !== result.findings.items.length)
        context.addIssue({
            code: "custom",
            message: "Finding classification counts must equal the finding total",
            path: ["summary"],
        });
    if ((result.behavior_status === "observed_changed" &&
        result.summary.observed_changes === 0) ||
        (result.behavior_status === "observed_unchanged" &&
            result.summary.observed_changes > 0))
        context.addIssue({
            code: "custom",
            message: "Observed-change status must agree with runtime findings",
            path: ["behavior_status"],
        });
});
var EXPECTED_PROVIDERS = {
    compare_process_captures: __assign({ predicates: ["rea.process-comparison"] }, processEvidenceProvider_js_1.PROCESS_PROVIDER),
    compare_artifacts: {
        predicates: ["rea.artifact-comparison"],
        id: "rea-artifact-comparison",
        name: "REA artifact comparison",
        version: "1",
    },
    compare_functions: {
        predicates: ["rea.function-comparison"],
        id: "rea-function-comparison",
        name: "REA function comparison",
        version: "1",
    },
};
var acceptsPredicate = function (expected, actual) { return expected.some(function (predicate) { return predicate === actual; }); };
var findChangedBehavior = function (input) {
    // The public input schema remains available to clients; this internal
    // admission only checks the list shape because parseEvidence below owns
    // validation and authentication of each retained Evidence item.
    var comparisons = zod_1.z
        .strictObject({ comparisons: zod_1.z.array(zod_1.z.unknown()).min(1) })
        .parse(input).comparisons;
    var evidence = comparisons.map(parseComparisonEvidence);
    assertUnique(evidence.map(function (_a) {
        var id = _a.evidence.evidence_id;
        return id;
    }), "comparison Evidence");
    var findings = evidence.flatMap(findingsFor).sort(compareFindings);
    var runtimeStatuses = evidence.flatMap(function (comparison) {
        return comparison.operation === "compare_process_captures"
            ? [comparison.result.status]
            : [];
    });
    var links = (0, canonicalOrdering_js_1.uniqueSorted)(evidence.flatMap(function (_a) {
        var item = _a.evidence;
        return __spreadArray([
            item.evidence_id
        ], item.evidence_links, true);
    }));
    var result = exports.changedBehaviorResultSchema.parse({
        behavior_status: behaviorStatus(runtimeStatuses),
        summary: {
            observed_changes: count(findings, "observed_change"),
            static_candidates: count(findings, "derived_relationship"),
            contradictions: count(findings, "contradiction"),
            unresolved: count(findings, "unresolved_branch"),
        },
        findings: {
            items: findings,
        },
        evidence_links: links,
        limitations: (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray(__spreadArray([], evidence.flatMap(function (_a) {
            var item = _a.evidence;
            return item.limitations;
        }), true), (evidence.some(function (_a) {
            var operation = _a.operation;
            return operation !== "compare_process_captures";
        })
            ? [
                "Static differences are behavior candidates, not runtime observations.",
            ]
            : []), true), (runtimeStatuses.length === 0
            ? ["No process comparison Evidence was supplied."]
            : []), true)),
    });
    return {
        result: result,
        comparisonEvidenceIds: evidence.map(function (_a) {
            var evidence_id = _a.evidence.evidence_id;
            return evidence_id;
        }),
    };
};
exports.findChangedBehavior = findChangedBehavior;
var parseComparisonEvidence = function (input) {
    var evidence = (0, evidence_js_1.parseEvidence)(input);
    if (!(evidence.operation in EXPECTED_PROVIDERS))
        throw new TypeError("Changed-behavior analysis requires process, artifact, or function comparison Evidence");
    var operation = zod_1.z
        .enum([
        "compare_process_captures",
        "compare_artifacts",
        "compare_functions",
    ])
        .parse(evidence.operation);
    var expected = EXPECTED_PROVIDERS[operation];
    if (!acceptsPredicate(expected.predicates, evidence.predicate_type) ||
        (operation === "compare_process_captures"
            ? !(0, processEvidenceProvider_js_1.isProcessEvidenceProvider)(evidence.provider)
            : evidence.provider.id !== expected.id ||
                evidence.provider.name !== expected.name ||
                evidence.provider.version !== expected.version) ||
        evidence.confidence !== "derived" ||
        evidence.authority !== "analyst-inference" ||
        evidence.subject !== null)
        throw new TypeError("Comparison Evidence operation, predicate, and provider disagree");
    if (!(0, comparisonSourceEvidence_js_1.comparisonSourceEvidenceIds)(evidence).every(function (id) {
        return evidence.evidence_links.includes(id);
    }))
        throw new TypeError("Comparison Evidence must cite both selected source observations");
    return parseResult(evidence, operation);
};
var parseResult = function (evidence, operation) {
    if (operation === "compare_process_captures") {
        var result_1 = processComparison_js_1.processCaptureComparisonSchema.parse(evidence.normalized_result);
        var expected = (0, processComparison_js_1.deriveProcessComparisonStatus)(processComparison_js_1.PROCESS_COMPARISON_DIMENSIONS.map(function (dimension) { return result_1[dimension]; }));
        if (result_1.status !== expected)
            throw new TypeError("Process comparison status contradicts its dimensions");
        return { operation: operation, evidence: evidence, result: result_1 };
    }
    if (operation === "compare_functions") {
        var result_2 = functionComparisonSchemas_js_1.functionComparisonResultSchema.parse(evidence.normalized_result);
        (0, comparisonSourceEvidence_js_1.assertComparisonFindingLinks)(evidence, result_2.dimensions.flatMap(function (_a) {
            var links = _a.evidence_links;
            return links;
        }));
        return { operation: operation, evidence: evidence, result: result_2 };
    }
    var result = artifactComparison_js_1.artifactComparisonResultSchema.parse(evidence.normalized_result);
    (0, comparisonSourceEvidence_js_1.assertComparisonFindingLinks)(evidence, result.changes.flatMap(function (_a) {
        var links = _a.evidence_links;
        return links;
    }));
    return { operation: operation, evidence: evidence, result: result };
};
var findingsFor = function (comparison) {
    if (comparison.operation === "compare_process_captures")
        return processFindings(comparison);
    if (comparison.operation === "compare_functions")
        return functionFindings(comparison);
    return artifactFindings(comparison);
};
var processFindings = function (comparison) {
    var evidence = comparison.evidence, result = comparison.result;
    var dimensions = [
        ["terminal", result.terminal, "runtime"],
        ["interaction", result.interaction, "runtime"],
        ["exit", result.exit, "runtime"],
        ["filesystem", result.filesystem, "resource"],
        ["process", result.process, "runtime"],
    ];
    return dimensions.flatMap(function (_a) {
        var dimension = _a[0], status = _a[1], scope = _a[2];
        return status === "unchanged"
            ? []
            : [
                makeFinding({
                    evidence: evidence,
                    dimension: dimension,
                    scope: scope,
                    status: status,
                    classification: isChange(status)
                        ? "observed_change"
                        : "unresolved_branch",
                    limitations: result.limitations,
                }),
            ];
    });
};
var functionFindings = function (comparison) {
    var evidence = comparison.evidence, result = comparison.result;
    return result.dimensions.flatMap(function (dimension) {
        return dimension.status === "unchanged"
            ? []
            : [
                makeFinding({
                    evidence: evidence,
                    dimension: dimension.dimension,
                    scope: "static_candidate",
                    status: dimension.status,
                    classification: dimension.status === "unknown"
                        ? "unresolved_branch"
                        : dimension.conclusion_kind,
                    limitations: dimension.limitations,
                    links: dimension.evidence_links,
                }),
            ];
    });
};
var artifactFindings = function (comparison) {
    var evidence = comparison.evidence, result = comparison.result;
    var changes = result.changes.map(function (change) {
        return makeFinding({
            evidence: evidence,
            dimension: "artifact:".concat(change.logical_path),
            scope: "static_candidate",
            status: change.classification,
            classification: change.classification === "contradiction"
                ? "contradiction"
                : change.classification === "unknown"
                    ? "unresolved_branch"
                    : "derived_relationship",
            limitations: result.limitations,
            links: change.evidence_links,
        });
    });
    return (result.status === "unknown" || result.status === "truncated") &&
        !changes.some(function (_a) {
            var classification = _a.classification;
            return classification === "unresolved_branch";
        })
        ? __spreadArray(__spreadArray([], changes, true), [
            makeFinding({
                evidence: evidence,
                dimension: "artifact:coverage",
                scope: "static_candidate",
                status: result.status,
                classification: "unresolved_branch",
                limitations: result.limitations,
            }),
        ], false) : changes;
};
var makeFinding = function (input) {
    var _a;
    return findingSchema.parse({
        scope: input.scope,
        dimension: input.dimension,
        classification: input.classification,
        status: input.status,
        source_comparison_id: input.evidence.evidence_id,
        evidence_links: (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray([
            input.evidence.evidence_id
        ], ((_a = input.links) !== null && _a !== void 0 ? _a : input.evidence.evidence_links), true)),
        limitations: (0, canonicalOrdering_js_1.uniqueSorted)(input.limitations),
    });
};
var behaviorStatus = function (statuses) {
    if (statuses.length === 0)
        return "unknown";
    if (statuses.includes("truncated"))
        return "truncated";
    if (statuses.includes("unknown"))
        return "unknown";
    return statuses.some(isChange) ? "observed_changed" : "observed_unchanged";
};
var isChange = function (status) {
    return status === "added" || status === "removed" || status === "changed";
};
var count = function (findings, classification) {
    return findings.filter(function (finding) { return finding.classification === classification; })
        .length;
};
var compareFindings = function (left, right) {
    return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)((0, unicodeCodePointOrder_js_1.compositeKey)([left.scope, left.dimension, left.source_comparison_id]), (0, unicodeCodePointOrder_js_1.compositeKey)([right.scope, right.dimension, right.source_comparison_id]));
};
var assertUnique = function (values, label) {
    if (new Set(values).size !== values.length)
        throw new TypeError("Changed-behavior analysis rejects duplicate ".concat(label));
};
