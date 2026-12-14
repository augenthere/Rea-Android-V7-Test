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
exports.compareSourceToBundle = void 0;
var canonicalOrdering_js_1 = require("../canonicalOrdering.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var comparisonSemantics_js_1 = require("../comparisonSemantics.js");
var canonicalDigest_js_1 = require("../canonicalDigest.js");
var sourceToBundleComparisonSchemas_js_1 = require("./sourceToBundleComparisonSchemas.js");
var sourceToBundleSignals_js_1 = require("./sourceToBundleSignals.js");
/** Compare historical source files to static source-bearing application nodes. */
var compareSourceToBundle = function (input) {
    var projection = projectComparison(input);
    var mappings = compareMappings(input, projection);
    var factors = __assign({}, projection.factors);
    var mappedCurrentIds = new Set(mappings.items.flatMap(function (_a) {
        var nodeIds = _a.current_node_ids;
        return nodeIds;
    }));
    var unmappedCurrentNodeIds = projection.currentNodes
        .map(function (_a) {
        var nodeId = _a.node_id;
        return nodeId;
    })
        .filter(function (nodeId) { return !mappedCurrentIds.has(nodeId); });
    var semanticResult = {
        reference: {
            root_sha256: input.reference.root_sha256,
            inventory_state: input.reference.inventory_state,
        },
        application: {
            evidence_id: input.application.evidenceId,
            graph_id: input.application.graph.graph_id,
            root_artifact_sha256: input.application.rootArtifactSha256,
        },
        scoring: scoringModel(),
        summary: comparisonSummary(mappings.items),
        items: mappings.items,
        unmapped_current_node_ids: unmappedCurrentNodeIds,
        coverage: comparisonCoverage(projection, mappings, factors),
        evidence_links: [input.application.evidenceId],
        limitations: comparisonLimitations(factors),
    };
    return sourceToBundleComparisonSchemas_js_1.sourceToBundleComparisonResultSchema.parse(__assign(__assign({}, semanticResult), { comparison_id: "stbc_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(semanticResult, "Source-to-bundle comparison")) }));
};
exports.compareSourceToBundle = compareSourceToBundle;
var projectComparison = function (input) {
    var allSources = (0, sourceToBundleSignals_js_1.historicalSourceFiles)(input.reference);
    var allCurrentNodes = (0, sourceToBundleSignals_js_1.sourceBearingNodes)(input.application.graph.nodes);
    var sources = allSources;
    var currentNodes = allCurrentNodes;
    var index = (0, sourceToBundleSignals_js_1.buildSourceToBundleCandidateIndex)(currentNodes);
    return {
        sources: sources,
        currentNodes: currentNodes,
        index: index,
        absenceComplete: input.reference.inventory_state === "complete" &&
            (0, comparisonSemantics_js_1.absenceClaimable)(input.application.graph.coverage),
        factors: {
            input: input,
        },
    };
};
var compareMappings = function (input, projection) {
    var candidateEvaluations = 0;
    var provisionalItems = [];
    var _loop_1 = function (source) {
        var candidateIds = (0, sourceToBundleSignals_js_1.candidateIdsForSource)(source, projection.index);
        candidateEvaluations += candidateIds.length;
        var scored = candidateIds
            .map(function (nodeId) {
            return (0, sourceToBundleSignals_js_1.scoreSourceToBundleCandidate)(source, nodeId, projection.index);
        })
            .filter(function (candidate) { return candidate !== null; })
            .sort(compareCandidates);
        var classification = classifyMapping(scored, projection.absenceComplete, function (nodeId) {
            return source.sha256 !== null && (0, sourceToBundleSignals_js_1.candidateHasDigest)(projection.index, nodeId);
        });
        var semantic = {
            source_path: source.path,
            source_sha256: source.sha256,
            source_language: source.language,
            status: classification.status,
            confidence: classification.confidence,
            current_node_ids: classification.currentNodeIds,
            candidates: scored,
            limitations: (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray([], source.limitations, true), classification.limitations, true)),
        };
        provisionalItems.push(__assign({ mapping_id: mappingId(input, semantic) }, semantic));
    };
    for (var _i = 0, _a = projection.sources; _i < _a.length; _i++) {
        var source = _a[_i];
        _loop_1(source);
    }
    return {
        items: markMergedMappings(input, provisionalItems),
        candidateEvaluations: candidateEvaluations,
    };
};
var comparisonCoverage = function (projection, mappings, factors) { return ({
    status: coverageStatus(factors),
    reference_inventory_state: factors.input.reference.inventory_state,
    application_graph_status: factors.input.application.graph.coverage.status,
    retained_source_files: projection.sources.length,
    retained_application_nodes: projection.currentNodes.length,
    candidate_evaluations: mappings.candidateEvaluations,
}); };
var scoringModel = function () { return ({
    algorithm: "rea-source-to-bundle-signals",
    minimum_candidate_score: 20,
    weights: sourceToBundleComparisonSchemas_js_1.SOURCE_TO_BUNDLE_SIGNAL_WEIGHTS.map(function (_a) {
        var signal = _a[0], weight = _a[1];
        return ({
            signal: signal,
            weight: weight,
        });
    }),
}); };
var classifyMapping = function (candidates, absenceComplete, digestComparable) {
    var _a, _b, _c;
    var exact = candidates.filter(function (candidate) {
        return hasSignal(candidate, "exact-source-digest");
    });
    if (exact.length === 1)
        return {
            status: "unchanged",
            confidence: "exact",
            currentNodeIds: [(_b = (_a = exact[0]) === null || _a === void 0 ? void 0 : _a.current_node_id) !== null && _b !== void 0 ? _b : ""].filter(Boolean),
            limitations: [
                "Exact byte identity does not establish equivalent load context or runtime behavior.",
            ],
        };
    if (exact.length > 1)
        return {
            status: "duplicated",
            confidence: "exact",
            currentNodeIds: exact.map(function (_a) {
                var nodeId = _a.current_node_id;
                return nodeId;
            }),
            limitations: [
                "The same historical source digest occurs in multiple current graph nodes.",
            ],
        };
    var pathCandidates = candidates.filter(function (candidate) {
        return candidate.signals.some(function (_a) {
            var kind = _a.kind;
            return [
                "source-map-original-path",
                "current-path-exact",
                "current-path-suffix",
            ].includes(kind);
        });
    });
    var topScore = (_c = pathCandidates[0]) === null || _c === void 0 ? void 0 : _c.score;
    var topPathCandidates = topScore === undefined
        ? []
        : pathCandidates.filter(function (_a) {
            var score = _a.score;
            return score === topScore;
        });
    if (topPathCandidates.length === 1) {
        var candidate = topPathCandidates[0];
        if (candidate !== undefined && digestComparable(candidate.current_node_id))
            return {
                status: "modified",
                confidence: candidate.confidence === "high" ? "high" : "medium",
                currentNodeIds: [candidate.current_node_id],
                limitations: [
                    "Location evidence links the source to the current node, but their source digests differ.",
                ],
            };
        return {
            status: "unknown",
            confidence: "unknown",
            currentNodeIds: candidate === undefined ? [] : [candidate.current_node_id],
            limitations: [
                "Location evidence links the source to the current node, but comparable source digests are unavailable.",
            ],
        };
    }
    if (topPathCandidates.length > 1)
        return {
            status: "split",
            confidence: "medium",
            currentNodeIds: topPathCandidates.map(function (_a) {
                var nodeId = _a.current_node_id;
                return nodeId;
            }),
            limitations: [
                "Multiple equally scored current nodes retain the historical source path; this is a static split inference, not runtime proof.",
            ],
        };
    if (candidates.length > 0)
        return {
            status: "unknown",
            confidence: "unknown",
            currentNodeIds: [],
            limitations: [
                candidates.some(function (candidate) {
                    return hasSignal(candidate, "unicode-equivalent-path");
                })
                    ? "Unicode-equivalent paths are inferred candidates only; filesystem paths with distinct Unicode spellings may identify different files, so no mapping was forced."
                    : "Only weak basename or extension signals were available; no mapping was forced.",
            ],
        };
    return absenceComplete
        ? {
            status: "removed",
            confidence: "high",
            currentNodeIds: [],
            limitations: [
                "No retained current node matched exact digest or path signals within complete static inventories.",
            ],
        }
        : {
            status: "unknown",
            confidence: "unknown",
            currentNodeIds: [],
            limitations: [
                "No candidate was observed, but incomplete input or graph coverage prevents a removal claim.",
            ],
        };
};
var markMergedMappings = function (input, items) {
    var _a;
    var sourcesByNode = new Map();
    for (var _i = 0, items_1 = items; _i < items_1.length; _i++) {
        var item = items_1[_i];
        if (item.status !== "unchanged" || item.current_node_ids.length !== 1)
            continue;
        var nodeId = item.current_node_ids[0];
        if (nodeId === undefined)
            continue;
        sourcesByNode.set(nodeId, __spreadArray(__spreadArray([], ((_a = sourcesByNode.get(nodeId)) !== null && _a !== void 0 ? _a : []), true), [item], false));
    }
    var mergedSources = new Set(__spreadArray([], sourcesByNode.values(), true).filter(function (group) { return group.length > 1; })
        .flatMap(function (group) { return group.map(function (_a) {
        var path = _a.source_path;
        return path;
    }); }));
    return items.map(function (item) {
        if (!mergedSources.has(item.source_path))
            return item;
        var previousMappingId = item.mapping_id, base = __rest(item, ["mapping_id"]);
        void previousMappingId;
        var semantic = __assign(__assign({}, base), { status: "merged", confidence: "exact", limitations: (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray([], item.limitations, true), [
                "Multiple historical source paths have exact digest identity with the same current graph node.",
            ], false)) });
        return __assign(__assign({}, semantic), { mapping_id: mappingId(input, semantic) });
    });
};
var mappingId = function (input, item) {
    return "stbc_item_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(__assign({ reference_root_sha256: input.reference.root_sha256, application_graph_id: input.application.graph.graph_id }, item), "Source-to-bundle comparison"));
};
var comparisonSummary = function (items) { return ({
    unchanged: countStatus(items, "unchanged"),
    modified: countStatus(items, "modified"),
    removed: countStatus(items, "removed"),
    split: countStatus(items, "split"),
    merged: countStatus(items, "merged"),
    duplicated: countStatus(items, "duplicated"),
    unknown: countStatus(items, "unknown"),
}); };
var countStatus = function (items, status) { return items.filter(function (item) { return item.status === status; }).length; };
var coverageStatus = function (factors) {
    return factors.input.reference.inventory_state === "complete" &&
        factors.input.application.graph.coverage.status === "complete"
        ? "complete-within-inputs"
        : "partial";
};
var comparisonLimitations = function (factors) {
    return (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray(__spreadArray(__spreadArray([
        "Static digest and location signals do not establish runtime behavior, semantic equivalence, or absence of dynamically generated modules."
    ], factors.input.reference.limitations, true), factors.input.application.graph.limitations, true), (factors.input.reference.inventory_state === "complete"
        ? []
        : [
            "Historical source inventory is ".concat(factors.input.reference.inventory_state, "; unmatched files remain unknown."),
        ]), true), (factors.input.application.graph.coverage.status === "complete"
        ? []
        : [
            "Application graph coverage is ".concat(factors.input.application.graph.coverage.status, "; unmatched files remain unknown."),
        ]), true));
};
var hasSignal = function (candidate, kind) { return candidate.signals.some(function (signal) { return signal.kind === kind; }); };
var compareCandidates = function (left, right) {
    return right.score - left.score ||
        (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.current_node_id, right.current_node_id);
};
