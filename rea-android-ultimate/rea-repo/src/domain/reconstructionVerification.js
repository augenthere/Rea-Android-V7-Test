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
exports.verifyReconstruction = void 0;
var node_crypto_1 = require("node:crypto");
var canonicalize_1 = require("canonicalize");
var artifactComparison_js_1 = require("./artifactComparison.js");
var artifactInventoryEvidence_js_1 = require("./artifactInventoryEvidence.js");
var canonicalOrdering_js_1 = require("./canonicalOrdering.js");
var unicodeCodePointOrder_js_1 = require("./unicodeCodePointOrder.js");
var comparisonSourceEvidence_js_1 = require("./comparisonSourceEvidence.js");
var evidence_js_1 = require("./evidence.js");
var evidenceBundle_js_1 = require("./evidenceBundle.js");
var functionComparisonSchemas_js_1 = require("./functionComparisonSchemas.js");
var processEvidenceProvider_js_1 = require("./process/processEvidenceProvider.js");
var hopperValues_js_1 = require("./hopperValues.js");
var functionCallCoverage_js_1 = require("./functionCallCoverage.js");
var processComparison_js_1 = require("./process/processComparison.js");
var processCaptureParsing_js_1 = require("./process/processCaptureParsing.js");
var reconstructionVerificationSchemas_js_1 = require("./reconstructionVerificationSchemas.js");
var reconstructionUnknowns_js_1 = require("./reconstructionUnknowns.js");
var providers = {
    behavioral: __assign({ operation: "compare_process_captures", predicates: ["rea.process-comparison"] }, processEvidenceProvider_js_1.PROCESS_PROVIDER),
    "structural-function": {
        operation: "compare_functions",
        predicates: ["rea.function-comparison"],
        id: "rea-function-comparison",
        name: "REA function comparison",
    },
    "structural-artifact": {
        operation: "compare_artifacts",
        predicates: ["rea.artifact-comparison"],
        id: "rea-artifact-comparison",
        name: "REA artifact comparison",
    },
};
var acceptsPredicate = function (expected, actual) { return expected.some(function (predicate) { return predicate === actual; }); };
/** Verify only explicitly declared claims; no global equivalence is inferred. */
var verifyReconstruction = function (specificationInput, bundleInput) {
    var specification = reconstructionVerificationSchemas_js_1.reconstructionSpecificationSchema.parse(specificationInput);
    var bundle = (0, evidenceBundle_js_1.parseEvidenceBundle)(bundleInput);
    var records = new Map(bundle.records.map(function (item) { return [item.evidence_id, item]; }));
    var heads = (0, reconstructionUnknowns_js_1.reconstructionUnknownHeads)(bundle.unknowns);
    var results = specification.claims
        .map(function (claim) { return evaluateClaim(claim, records, heads); })
        .sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.claim_id, right.claim_id);
    });
    var failed = count(results, "fail");
    var unresolved = count(results, "unknown");
    var probes = (0, reconstructionUnknowns_js_1.reconstructionProbes)(results, heads);
    var evidenceLinks = (0, canonicalOrdering_js_1.uniqueSorted)(results.flatMap(function (_a) {
        var links = _a.evidence_links;
        return links;
    }));
    var output = {
        status: failed > 0 ? "fail" : unresolved > 0 ? "unknown" : "pass",
        specification_sha256: digest(__assign(__assign({}, specification), { claims: __spreadArray([], specification.claims, true).sort(function (left, right) {
                return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.claim_id, right.claim_id);
            }) })),
        summary: {
            total: results.length,
            passed: count(results, "pass"),
            failed: failed,
            unknown: unresolved,
            behavioral: results.filter(function (_a) {
                var kind = _a.kind;
                return kind === "behavioral";
            }).length,
            structural: results.filter(function (_a) {
                var kind = _a.kind;
                return kind !== "behavioral";
            }).length,
        },
        claims: {
            items: results,
        },
        recommended_probes: probes,
        evidence_links: evidenceLinks,
        limitations: [
            "Pass means every declared claim passed; it does not establish global implementation equivalence.",
        ],
    };
    return reconstructionVerificationSchemas_js_1.reconstructionVerificationResultSchema.parse(output);
};
exports.verifyReconstruction = verifyReconstruction;
var evaluateClaim = function (claim, records, heads) {
    var comparison = records.get(claim.comparison_evidence_id);
    if (comparison === undefined)
        throw new TypeError("Missing comparison Evidence ".concat(claim.comparison_evidence_id));
    validateComparisonIdentity(claim, comparison);
    var sides = (0, comparisonSourceEvidence_js_1.comparisonSourceEvidenceSides)(comparison);
    var allSourceIds = (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray([], sides.left, true), sides.right, true));
    if (!sameSet(comparison.evidence_links, allSourceIds))
        throw new TypeError("Comparison Evidence closure disagrees with its parameters");
    var sources = allSourceIds.map(function (id) {
        var source = records.get(id);
        if (source === undefined)
            throw new TypeError("Missing source Evidence ".concat(id));
        return source;
    });
    var functionSourceFacts = readValidatedSourceFacts(claim, sources);
    var observation = comparisonObservation(claim, comparison);
    var observed = observation.status;
    var callCoverage = sourceCallCoverage(claim, functionSourceFacts, observation.hasIndependentFunctionChange === true);
    var blockers = __spreadArray(__spreadArray([], authorityLimitations(claim, sources, sides), true), callCoverage.blockers, true);
    var relatedUnknowns = (0, reconstructionUnknowns_js_1.reconstructionClaimUnknowns)(heads, comparison.evidence_id, allSourceIds, claim.dimension);
    var relevantUnknowns = relatedUnknowns;
    var status = classify(observed, blockers, relevantUnknowns);
    var displayedUnknowns = relevantUnknowns;
    return reconstructionVerificationSchemas_js_1.reconstructionClaimResultSchema.parse({
        claim_id: claim.claim_id,
        kind: claim.kind,
        dimension: claim.dimension,
        status: status,
        observed_status: observed,
        comparison_evidence_id: comparison.evidence_id,
        left_evidence_ids: sides.left,
        right_evidence_ids: sides.right,
        evidence_links: (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray([comparison.evidence_id], allSourceIds, true)),
        unknown_ids: displayedUnknowns.map(function (_a) {
            var id = _a.unknown_id;
            return id;
        }),
        limitations: (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], comparison.limitations, true), observation.limitations, true), blockers, true), callCoverage.diagnostics, true), displayedUnknowns.map(function (_a) {
            var question = _a.question;
            return "Residual unknown: ".concat(question);
        }), true)),
    });
};
var readValidatedSourceFacts = function (claim, sources) {
    var isExpectedType = function (source) {
        if (claim.kind === "behavioral")
            return (source.operation === "capture_process_scenario" &&
                source.predicate_type === "rea.process-capture");
        if (claim.kind === "structural-function")
            return (source.operation === "analyze_function" &&
                source.predicate_type === "rea.analysis");
        return ((source.operation === "inventory_artifact" ||
            source.operation === "inspect_artifact") &&
            source.predicate_type === "rea.analysis");
    };
    if (sources.some(function (source) { return !isExpectedType(source); }))
        throw new TypeError("Comparison source Evidence has an unexpected observation type");
    var functionSources = [];
    for (var _i = 0, sources_1 = sources; _i < sources_1.length; _i++) {
        var source = sources_1[_i];
        if (claim.kind === "behavioral")
            (0, processCaptureParsing_js_1.parseProcessCapture)(source.normalized_result);
        else if (claim.kind === "structural-function") {
            var dossier = hopperValues_js_1.functionDossierSchema.parse(source.normalized_result);
            var callCoverage = (0, functionCallCoverage_js_1.assessFunctionCallCoverage)(source.relationship_coverage, dossier);
            functionSources.push({
                evidence_id: source.evidence_id,
                callCoverageBlockers: callCoverage.blockers,
                callCoverageDiagnostics: callCoverage.diagnostics,
            });
        }
        else
            (0, artifactInventoryEvidence_js_1.parseArtifactInventoryEvidence)(source);
    }
    return functionSources;
};
var validateComparisonIdentity = function (claim, evidence) {
    (0, evidence_js_1.parseEvidence)(evidence);
    var expected = providers[claim.kind];
    if (evidence.operation !== expected.operation ||
        !acceptsPredicate(expected.predicates, evidence.predicate_type) ||
        (claim.kind === "behavioral"
            ? !(0, processEvidenceProvider_js_1.isProcessEvidenceProvider)(evidence.provider)
            : evidence.provider.id !== expected.id ||
                evidence.provider.name !== expected.name ||
                evidence.provider.version !== "1") ||
        evidence.confidence !== "derived" ||
        evidence.authority !== "analyst-inference" ||
        evidence.subject !== null)
        throw new TypeError("Comparison Evidence identity or authority disagrees");
};
var comparisonObservation = function (claim, evidence) {
    if (claim.kind === "behavioral") {
        var result_1 = processComparison_js_1.processCaptureComparisonSchema.parse(evidence.normalized_result);
        if (claim.dimension !== "overall")
            return { status: result_1[claim.dimension], limitations: [] };
        if (result_1.status === "unchanged" &&
            result_1.first_divergence.status === "unknown")
            return {
                status: "unknown",
                limitations: [result_1.first_divergence.reason],
            };
        return {
            status: result_1.status,
            limitations: [],
        };
    }
    if (claim.kind === "structural-function") {
        var result_2 = functionComparisonSchemas_js_1.functionComparisonResultSchema.parse(evidence.normalized_result);
        (0, comparisonSourceEvidence_js_1.assertComparisonFindingLinks)(evidence, result_2.dimensions.flatMap(function (_a) {
            var evidence_links = _a.evidence_links;
            return evidence_links;
        }));
        if (claim.dimension === "overall")
            return {
                status: result_2.status,
                limitations: result_2.dimensions.flatMap(function (_a) {
                    var limitations = _a.limitations;
                    return limitations;
                }),
                // Historical overall changes can be caused only by incomplete call
                // sets. Ignore that aggregate change when independently checking the
                // source call-coverage limitations.
                hasIndependentFunctionChange: result_2.function_match.status === "mismatched" ||
                    (result_2.function_match.status === "matched" &&
                        result_2.dimensions.some(function (dimension) {
                            return dimension.dimension !== "calls" &&
                                dimension.status === "changed";
                        })),
            };
        var dimension = result_2.dimensions.find(function (item) { return item.dimension === claim.dimension; });
        if (dimension === undefined)
            throw new TypeError("Function comparison dimension missing");
        return { status: dimension.status, limitations: dimension.limitations };
    }
    var result = artifactComparison_js_1.artifactComparisonResultSchema.parse(evidence.normalized_result);
    (0, comparisonSourceEvidence_js_1.assertComparisonFindingLinks)(evidence, result.changes.flatMap(function (_a) {
        var evidence_links = _a.evidence_links;
        return evidence_links;
    }));
    return { status: result.status, limitations: [] };
};
var authorityLimitations = function (claim, sources, sides) {
    var _a;
    var requiredAuthority = claim.kind === "behavioral" ? "controlled-replay" : "shipped-artifact";
    var limitations = [];
    if (sides.left.some(function (id) { return sides.right.includes(id); }))
        limitations.push("A source observation appears on both comparison sides; independent original and reconstruction observations are unavailable.");
    if (sources.some(function (source) {
        return source.authority !== requiredAuthority ||
            (claim.kind === "structural-function"
                ? source.confidence === "inferred"
                : source.confidence !== "observed");
    }))
        limitations.push("Source Evidence lacks qualifying ".concat(requiredAuthority, " authority."));
    if (claim.kind !== "behavioral" &&
        sources.some(function (_a) {
            var subject = _a.subject;
            return subject === null;
        }))
        limitations.push("Structural source artifact identity is unavailable.");
    if (claim.kind === "behavioral") {
        var referenceEnvironment_1 = (_a = sources[0]) === null || _a === void 0 ? void 0 : _a.environment;
        if (referenceEnvironment_1 === null ||
            referenceEnvironment_1 === undefined ||
            sources.some(function (_a) {
                var environment = _a.environment;
                return environment === null ||
                    JSON.stringify(environment) !== JSON.stringify(referenceEnvironment_1);
            }))
            limitations.push("Controlled replay environments are unavailable or incompatible.");
    }
    return limitations;
};
var sourceCallCoverage = function (claim, functionSources, hasIndependentFunctionChange) {
    if (claim.kind !== "structural-function" ||
        (claim.dimension !== "calls" &&
            !(claim.dimension === "overall" && !hasIndependentFunctionChange)))
        return { blockers: [], diagnostics: [] };
    return {
        blockers: functionSources.flatMap(function (_a) {
            var evidence_id = _a.evidence_id, callCoverageBlockers = _a.callCoverageBlockers;
            return callCoverageBlockers.map(function (reason) { return "Source ".concat(evidence_id, ": ").concat(reason); });
        }),
        diagnostics: functionSources.flatMap(function (_a) {
            var evidence_id = _a.evidence_id, callCoverageDiagnostics = _a.callCoverageDiagnostics;
            return callCoverageDiagnostics.map(function (reason) { return "Source ".concat(evidence_id, ": ").concat(reason); });
        }),
    };
};
var classify = function (observed, limitations, unknowns) {
    if (limitations.length > 0)
        return "unknown";
    if (["changed", "added", "removed", "contradiction"].includes(observed))
        return "fail";
    if (observed === "unknown" || observed === "truncated" || unknowns.length > 0)
        return "unknown";
    return "pass";
};
var digest = function (value) {
    var encoded = (0, canonicalize_1.default)(value);
    if (encoded === undefined)
        throw new TypeError("Specification canonicalization failed");
    return (0, node_crypto_1.createHash)("sha256").update(encoded).digest("hex");
};
var count = function (items, status) { return items.filter(function (item) { return item.status === status; }).length; };
var sameSet = function (left, right) {
    return (0, canonicalOrdering_js_1.uniqueSorted)(left).length === (0, canonicalOrdering_js_1.uniqueSorted)(right).length &&
        (0, canonicalOrdering_js_1.uniqueSorted)(left).every(function (id, index) { return id === (0, canonicalOrdering_js_1.uniqueSorted)(right)[index]; });
};
