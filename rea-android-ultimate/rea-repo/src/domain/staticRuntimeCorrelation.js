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
exports.correlateStaticAndRuntime = exports.staticRuntimeCorrelationResultSchema = exports.staticRuntimeCorrelationInputSchema = void 0;
var node_crypto_1 = require("node:crypto");
var canonicalize_1 = require("canonicalize");
var zod_1 = require("zod");
var artifactComparison_js_1 = require("./artifactComparison.js");
var canonicalOrdering_js_1 = require("./canonicalOrdering.js");
var unicodeCodePointOrder_js_1 = require("./unicodeCodePointOrder.js");
var comparisonSourceEvidence_js_1 = require("./comparisonSourceEvidence.js");
var evidence_js_1 = require("./evidence.js");
var functionComparisonSchemas_js_1 = require("./functionComparisonSchemas.js");
var processEvidenceProvider_js_1 = require("./process/processEvidenceProvider.js");
var processComparison_js_1 = require("./process/processComparison.js");
var processComparison_js_2 = require("./process/processComparison.js");
var digests_js_1 = require("./../domain/digests.js");
var evidenceIdSchema = (0, digests_js_1.prefixedDigestSchema)("ev");
var functionDimensionSchema = zod_1.z.enum([
    "identity",
    "pseudocode",
    "assembly",
    "comments",
    "calls",
    "references",
    "strings_names",
    "cfg",
]);
var runtimeDimensionSchema = zod_1.z.enum(processComparison_js_2.PROCESS_COMPARISON_DIMENSIONS);
var expectedPatternSchema = zod_1.z.enum([
    "cochanged",
    "static_only",
    "runtime_only",
    "both_unchanged",
]);
var observedPatternSchema = zod_1.z.enum(__spreadArray(__spreadArray([], expectedPatternSchema.options, true), [
    "unknown",
    "truncated",
], false));
var artifactSelectorSchema = zod_1.z
    .object({
    kind: zod_1.z.literal("artifact"),
    logical_path: zod_1.z.string().min(1),
})
    .strict();
var functionSelectorSchema = zod_1.z
    .object({ kind: zod_1.z.literal("function"), dimension: functionDimensionSchema })
    .strict();
var staticSelectorSchema = zod_1.z.discriminatedUnion("kind", [
    artifactSelectorSchema,
    functionSelectorSchema,
]);
var mappingSchema = zod_1.z
    .object({
    static: zod_1.z
        .object({
        comparison_evidence_id: evidenceIdSchema,
        selector: staticSelectorSchema,
    })
        .strict(),
    runtime: zod_1.z
        .object({
        comparison_evidence_id: evidenceIdSchema,
        dimension: runtimeDimensionSchema,
    })
        .strict(),
    side_alignment: zod_1.z.enum(["left_to_left", "left_to_right"]),
    hypothesis: zod_1.z
        .object({
        statement: zod_1.z.string().trim().min(1),
        expected_pattern: expectedPatternSchema,
    })
        .strict(),
})
    .strict();
/** Strict input for explicit static/runtime hypothesis correlation. */
exports.staticRuntimeCorrelationInputSchema = zod_1.z
    .object({
    static_comparisons: zod_1.z.array(evidence_js_1.evidenceSchema).min(1),
    runtime_comparisons: zod_1.z.array(evidence_js_1.evidenceSchema).min(1),
    mappings: zod_1.z.array(mappingSchema).min(1),
})
    .strict();
var correlationItemSchema = zod_1.z.object({
    correlation_id: (0, digests_js_1.prefixedDigestSchema)("cor"),
    static: zod_1.z.object({
        comparison_evidence_id: evidenceIdSchema,
        selector: staticSelectorSchema,
        status: processComparison_js_1.comparisonStatusSchema,
        conclusion_kind: zod_1.z.enum([
            "derived_relationship",
            "contradiction",
            "unresolved_branch",
        ]),
    }),
    runtime: zod_1.z.object({
        comparison_evidence_id: evidenceIdSchema,
        dimension: runtimeDimensionSchema,
        status: processComparison_js_1.comparisonStatusSchema,
    }),
    side_alignment: zod_1.z.enum(["left_to_left", "left_to_right"]),
    hypothesis: zod_1.z.object({
        statement: zod_1.z.string().min(1),
        expected_pattern: expectedPatternSchema,
    }),
    observed_pattern: observedPatternSchema,
    classification: zod_1.z.enum(["hypothesis", "contradiction", "unresolved_branch"]),
    evidence_links: zod_1.z.array(evidenceIdSchema).min(2),
    limitations: zod_1.z.array(zod_1.z.string()),
});
/** Deterministic static/runtime correlation payload. */
exports.staticRuntimeCorrelationResultSchema = zod_1.z.object({
    status: zod_1.z.enum(["correlated", "contradicted", "unknown", "truncated"]),
    summary: zod_1.z.object({
        hypotheses: zod_1.z.number().int().min(0),
        contradictions: zod_1.z.number().int().min(0),
        unresolved: zod_1.z.number().int().min(0),
    }),
    correlations: zod_1.z.object({
        items: zod_1.z.array(correlationItemSchema),
    }),
    evidence_links: zod_1.z.array(evidenceIdSchema).min(2),
    limitations: zod_1.z.array(zod_1.z.string()),
});
var EXPECTED = {
    compare_artifacts: [
        "rea.artifact-comparison",
        "rea-artifact-comparison",
        "REA artifact comparison",
    ],
    compare_functions: [
        "rea.function-comparison",
        "rea-function-comparison",
        "REA function comparison",
    ],
    compare_process_captures: [
        "rea.process-comparison",
        processEvidenceProvider_js_1.PROCESS_PROVIDER.id,
        processEvidenceProvider_js_1.PROCESS_PROVIDER.name,
    ],
};
/** Correlate only caller-declared static/runtime hypotheses. */
var correlateStaticAndRuntime = function (input) {
    var parsed = exports.staticRuntimeCorrelationInputSchema.parse(input);
    var staticEvidence = parsed.static_comparisons.map(parseStatic);
    var runtimeEvidence = parsed.runtime_comparisons.map(parseRuntime);
    assertUnique(staticEvidence, "static comparison Evidence");
    assertUnique(runtimeEvidence, "runtime comparison Evidence");
    var staticById = byId(staticEvidence);
    var runtimeById = byId(runtimeEvidence);
    var correlations = parsed.mappings
        .map(function (mapping) { return correlate(mapping, staticById, runtimeById); })
        .sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.correlation_id, right.correlation_id);
    });
    if (new Set(correlations.map(function (_a) {
        var id = _a.correlation_id;
        return id;
    })).size !==
        correlations.length)
        throw new TypeError("Static/runtime correlation rejects duplicate mappings");
    var links = (0, canonicalOrdering_js_1.uniqueSorted)(correlations.flatMap(function (_a) {
        var evidenceLinks = _a.evidence_links;
        return evidenceLinks;
    }));
    var unresolved = correlations.filter(function (_a) {
        var classification = _a.classification;
        return classification === "unresolved_branch";
    });
    var contradictions = correlations.filter(function (_a) {
        var classification = _a.classification;
        return classification === "contradiction";
    });
    return exports.staticRuntimeCorrelationResultSchema.parse({
        status: correlations.some(function (_a) {
            var pattern = _a.observed_pattern;
            return pattern === "truncated";
        })
            ? "truncated"
            : unresolved.length > 0
                ? "unknown"
                : contradictions.length > 0
                    ? "contradicted"
                    : "correlated",
        summary: {
            hypotheses: correlations.length - contradictions.length - unresolved.length,
            contradictions: contradictions.length,
            unresolved: unresolved.length,
        },
        correlations: {
            items: correlations,
        },
        evidence_links: links,
        limitations: [
            "Mappings are caller-declared hypotheses; consistency does not establish causality.",
            "Only explicit mappings were evaluated; similar unmapped observations were not correlated.",
        ],
    });
};
exports.correlateStaticAndRuntime = correlateStaticAndRuntime;
var correlate = function (mapping, staticById, runtimeById) {
    var staticEvidence = required(staticById, mapping.static.comparison_evidence_id, "static comparison");
    var runtimeEvidence = required(runtimeById, mapping.runtime.comparison_evidence_id, "runtime comparison");
    var _a = selectStatic(staticEvidence, mapping.static.selector), selectedLimitations = _a.limitations, selectedStatic = __rest(_a, ["limitations"]);
    var process = processComparison_js_1.processCaptureComparisonSchema.parse(runtimeEvidence.normalized_result);
    var runtimeStatus = process[mapping.runtime.dimension];
    var pattern = observedPattern(selectedStatic.status, runtimeStatus);
    var classification = pattern === "unknown" || pattern === "truncated"
        ? "unresolved_branch"
        : pattern === mapping.hypothesis.expected_pattern
            ? "hypothesis"
            : "contradiction";
    var projection = {
        static: mapping.static,
        runtime: mapping.runtime,
        side_alignment: mapping.side_alignment,
        hypothesis: mapping.hypothesis,
    };
    return correlationItemSchema.parse({
        correlation_id: "cor_".concat(sha256(canonicalJson(projection))),
        static: __assign(__assign({}, mapping.static), selectedStatic),
        runtime: __assign(__assign({}, mapping.runtime), { status: runtimeStatus }),
        side_alignment: mapping.side_alignment,
        hypothesis: mapping.hypothesis,
        observed_pattern: pattern,
        classification: classification,
        evidence_links: (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray(__spreadArray([
            staticEvidence.evidence_id
        ], staticEvidence.evidence_links, true), [
            runtimeEvidence.evidence_id
        ], false), runtimeEvidence.evidence_links, true)),
        limitations: (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], staticEvidence.limitations, true), selectedLimitations, true), runtimeEvidence.limitations, true), process.limitations, true), [
            "This correlation tests an explicit hypothesis and does not establish causality.",
            "Side alignment is caller-declared and was not independently validated against source subjects or environments.",
        ], false)),
    });
};
var selectStatic = function (evidence, selector) {
    if (selector.kind === "function") {
        if (evidence.operation !== "compare_functions")
            throw new TypeError("Function selector requires function comparison Evidence");
        var result_1 = functionComparisonSchemas_js_1.functionComparisonResultSchema.parse(evidence.normalized_result);
        var matches_1 = result_1.dimensions.filter(function (_a) {
            var dimension = _a.dimension;
            return dimension === selector.dimension;
        });
        var match_1 = matches_1.at(0);
        if (matches_1.length !== 1 || match_1 === undefined)
            throw new TypeError("Function selector must resolve exactly once");
        return {
            status: match_1.status,
            conclusion_kind: match_1.conclusion_kind,
            limitations: match_1.limitations,
        };
    }
    if (evidence.operation !== "compare_artifacts")
        throw new TypeError("Artifact selector requires artifact comparison Evidence");
    var result = artifactComparison_js_1.artifactComparisonResultSchema.parse(evidence.normalized_result);
    var matches = result.changes.filter(function (_a) {
        var path = _a.logical_path;
        return path === selector.logical_path;
    });
    var match = matches.at(0);
    if (matches.length !== 1 || match === undefined)
        throw new TypeError("Artifact selector must resolve exactly one reported delta");
    var status = match.classification;
    return {
        status: status,
        limitations: [],
        conclusion_kind: status === "contradiction"
            ? "contradiction"
            : status === "unknown"
                ? "unresolved_branch"
                : "derived_relationship",
    };
};
var parseStatic = function (input) {
    var evidence = (0, evidence_js_1.parseEvidence)(input);
    if (evidence.operation !== "compare_artifacts" &&
        evidence.operation !== "compare_functions")
        throw new TypeError("Static/runtime correlation requires artifact or function comparison Evidence");
    assertComparisonIdentity(evidence);
    if (evidence.operation === "compare_artifacts") {
        var result = artifactComparison_js_1.artifactComparisonResultSchema.parse(evidence.normalized_result);
        (0, comparisonSourceEvidence_js_1.assertComparisonFindingLinks)(evidence, result.changes.flatMap(function (_a) {
            var links = _a.evidence_links;
            return links;
        }));
    }
    else {
        var result = functionComparisonSchemas_js_1.functionComparisonResultSchema.parse(evidence.normalized_result);
        (0, comparisonSourceEvidence_js_1.assertComparisonFindingLinks)(evidence, result.dimensions.flatMap(function (_a) {
            var links = _a.evidence_links;
            return links;
        }));
    }
    return evidence;
};
var parseRuntime = function (input) {
    var evidence = (0, evidence_js_1.parseEvidence)(input);
    if (evidence.operation !== "compare_process_captures")
        throw new TypeError("Static/runtime correlation requires process comparison Evidence");
    assertComparisonIdentity(evidence);
    processComparison_js_1.processCaptureComparisonSchema.parse(evidence.normalized_result);
    return evidence;
};
var assertComparisonIdentity = function (evidence) {
    var expected = EXPECTED[evidence.operation];
    if (expected === undefined ||
        !(Array.isArray(expected[0])
            ? expected[0].includes(evidence.predicate_type)
            : evidence.predicate_type === expected[0]) ||
        (evidence.operation === "compare_process_captures"
            ? !(0, processEvidenceProvider_js_1.isProcessEvidenceProvider)(evidence.provider)
            : evidence.provider.id !== expected[1] ||
                evidence.provider.name !== expected[2] ||
                evidence.provider.version !== "1") ||
        evidence.confidence !== "derived" ||
        evidence.authority !== "analyst-inference" ||
        evidence.subject !== null)
        throw new TypeError("Comparison Evidence operation, predicate, provider, or citations disagree");
    var expectedLinks = (0, comparisonSourceEvidence_js_1.comparisonSourceEvidenceIds)(evidence);
    var actualLinks = (0, canonicalOrdering_js_1.uniqueSorted)(evidence.evidence_links);
    if (expectedLinks.length !== actualLinks.length ||
        expectedLinks.some(function (id, index) { return id !== actualLinks[index]; }))
        throw new TypeError("Comparison Evidence closure disagrees with its source parameters");
};
var observedPattern = function (staticStatus, runtimeStatus) {
    if (staticStatus === "truncated" || runtimeStatus === "truncated")
        return "truncated";
    if (staticStatus === "unknown" || runtimeStatus === "unknown")
        return "unknown";
    var staticChanged = staticStatus !== "unchanged";
    var runtimeChanged = runtimeStatus !== "unchanged";
    if (staticChanged && runtimeChanged)
        return "cochanged";
    if (staticChanged)
        return "static_only";
    if (runtimeChanged)
        return "runtime_only";
    return "both_unchanged";
};
var required = function (values, id, label) {
    var value = values.get(id);
    if (value === undefined)
        throw new TypeError("Mapping references absent ".concat(label, " Evidence"));
    return value;
};
var byId = function (evidence) {
    return new Map(evidence.map(function (item) { return [item.evidence_id, item]; }));
};
var assertUnique = function (evidence, label) {
    if (new Set(evidence.map(function (_a) {
        var id = _a.evidence_id;
        return id;
    })).size !== evidence.length)
        throw new TypeError("Static/runtime correlation rejects duplicate ".concat(label));
};
var sha256 = function (value) {
    return (0, node_crypto_1.createHash)("sha256").update(value).digest("hex");
};
var canonicalJson = function (value) {
    var serialized = (0, canonicalize_1.default)(value);
    if (serialized === undefined)
        throw new TypeError("RFC 8785 canonicalization rejected correlation mapping");
    return serialized;
};
