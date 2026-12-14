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
exports.traceApplicationFeature = void 0;
var canonicalDigest_js_1 = require("../canonicalDigest.js");
var canonicalOrdering_js_1 = require("../canonicalOrdering.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var javascriptApplicationGraph_js_1 = require("./javascriptApplicationGraph.js");
var javascriptFeatureTraceSchemas_js_1 = require("./javascriptFeatureTraceSchemas.js");
var javascriptFeatureSeed_js_1 = require("./javascriptFeatureSeed.js");
var javascriptFeatureTraversal_js_1 = require("./javascriptFeatureTraversal.js");
var javascriptNativeHandoff_js_1 = require("./javascriptNativeHandoff.js");
/** Trace a literal feature through its complete reachable, authority-preserving JAG. */
var traceApplicationFeature = function (source) {
    var input = __assign(__assign({}, source), { seed: javascriptFeatureTraceSchemas_js_1.applicationFeatureSeedSchema.parse(source.seed) });
    var allSeedMatches = (0, javascriptFeatureSeed_js_1.findApplicationFeatureSeeds)(input.graph.nodes, input.seed);
    var seedMatches = allSeedMatches;
    if (seedMatches.length === 0)
        return noMatchResult(input);
    var traversal = (0, javascriptFeatureTraversal_js_1.traverseApplicationFeature)(input.graph, seedMatches.map(function (_a) {
        var id = _a.node_id;
        return id;
    }), input.direction);
    var graph = traceGraph(input, seedMatches, traversal);
    var paths = terminalPaths(traversal, seedMatches);
    var nativeHandoffs = (0, javascriptNativeHandoff_js_1.buildJavaScriptNativeHandoffs)(traversal.nodes, traversal.edges, input.nativeEvidence);
    var evidenceLinks = (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray([
        input.sourceEvidenceId
    ], nativeHandoffs.flatMap(function (_a) {
        var ids = _a.evidence_ids;
        return ids;
    }), true));
    var semantic = {
        source_evidence_id: input.sourceEvidenceId,
        source_graph_id: input.graph.graph_id,
        seed: input.seed,
        direction: input.direction,
        seed_matches: seedMatches,
        graph: graph,
        paths: paths,
        native_handoffs: nativeHandoffs,
        summary: __assign({ matched_seeds: seedMatches.length, traced_nodes: traversal.nodes.length, traced_edges: traversal.edges.length, terminal_paths: paths.length, native_handoffs: nativeHandoffs.length }, factSummary(traversal.nodes, traversal.edges)),
        coverage: {
            status: traceCoverageStatus(input.graph),
            source_graph_status: input.graph.coverage.status,
            total_seed_matches: allSeedMatches.length,
        },
        evidence_links: evidenceLinks,
        limitations: traceLimitations(input.graph),
    };
    return javascriptFeatureTraceSchemas_js_1.applicationFeatureTraceResultSchema.parse(__assign(__assign({}, semantic), { trace_id: "jatr_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(semantic, "Feature trace")) }));
};
exports.traceApplicationFeature = traceApplicationFeature;
var noMatchResult = function (input) {
    var semantic = {
        source_evidence_id: input.sourceEvidenceId,
        source_graph_id: input.graph.graph_id,
        seed: input.seed,
        direction: input.direction,
        seed_matches: [],
        graph: null,
        paths: [],
        native_handoffs: [],
        summary: {
            matched_seeds: 0,
            traced_nodes: 0,
            traced_edges: 0,
            terminal_paths: 0,
            native_handoffs: 0,
            observed_facts: 0,
            inferred_facts: 0,
            unknown_facts: 0,
            unavailable_facts: 0,
        },
        coverage: {
            status: "no-match",
            source_graph_status: input.graph.coverage.status,
            total_seed_matches: 0,
        },
        evidence_links: [input.sourceEvidenceId],
        limitations: (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray([
            "No graph entity matched the literal seed; this is not evidence that the feature is absent."
        ], sourceCoverageLimitations(input.graph), true)),
    };
    return javascriptFeatureTraceSchemas_js_1.applicationFeatureTraceResultSchema.parse(__assign(__assign({}, semantic), { trace_id: "jatr_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(semantic, "Feature trace")) }));
};
var traceGraph = function (input, seedMatches, traversal) {
    return (0, javascriptApplicationGraph_js_1.createJavaScriptApplicationGraph)({
        schema: "JavaScriptApplicationGraph",
        root_node_ids: (0, canonicalOrdering_js_1.uniqueSorted)(seedMatches.map(function (_a) {
            var id = _a.node_id;
            return id;
        })),
        nodes: traversal.nodes,
        edges: traversal.edges,
        coverage: traceGraphCoverage(input.graph),
        limitations: (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray([], input.graph.limitations, true), [
            "Trace edges retain their source authority; graph connectivity does not prove runtime execution or reachability.",
        ], false)),
    });
};
var traceGraphCoverage = function (source) {
    return source.coverage.status === "complete"
        ? { status: "complete", truncated: false, omitted_count: 0, limits: [] }
        : source.coverage;
};
var terminalPaths = function (traversal, seeds) {
    var seedIds = new Set(seeds.map(function (_a) {
        var id = _a.node_id;
        return id;
    }));
    var edgeById = new Map(traversal.edges.map(function (edge) { return [edge.edge_id, edge]; }));
    return traversal.nodes
        .filter(function (node) {
        return isTerminal(node) &&
            (!seedIds.has(node.node_id) || traversal.nodes.length === 1);
    })
        .map(function (node) { return pathTo(node, traversal.predecessors, edgeById); })
        .filter(function (path) { return path !== null; })
        .sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.path_id, right.path_id);
    });
};
var pathTo = function (node, predecessors, edgeById) {
    var _a;
    var nodeIds = [node.node_id];
    var edgeIds = [];
    var current = node.node_id;
    while (predecessors.has(current)) {
        var predecessor = predecessors.get(current);
        if (predecessor === undefined)
            break;
        nodeIds.push(predecessor.previousNodeId);
        edgeIds.push(predecessor.edgeId);
        current = predecessor.previousNodeId;
    }
    nodeIds.reverse();
    edgeIds.reverse();
    var edges = edgeIds
        .map(function (edgeId) { return edgeById.get(edgeId); })
        .filter(function (edge) { return edge !== undefined; });
    if (edges.length !== edgeIds.length)
        return null;
    var semantic = {
        start_node_id: (_a = nodeIds[0]) !== null && _a !== void 0 ? _a : node.node_id,
        end_node_id: node.node_id,
        end_kind: node.kind,
        node_ids: nodeIds,
        edge_ids: edgeIds,
        authorities: (0, canonicalOrdering_js_1.uniqueSorted)(edges.map(function (_a) {
            var evidence = _a.evidence;
            return evidence.authority;
        })),
        contains_inference: edges.some(function (_a) {
            var evidence = _a.evidence;
            return evidence.state === "inferred";
        }),
    };
    return __assign(__assign({}, semantic), { path_id: "jatp_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(semantic, "Feature trace")) });
};
var isTerminal = function (node) {
    return ["endpoint", "storage", "native-addon", "native-export", "unknown"].includes(node.kind) ||
        (node.kind === "javascript-expression" &&
            node.observations.some(function (o) { return o.properties.step_kind === "terminal"; }));
};
var factSummary = function (nodes, edges) {
    var states = __spreadArray(__spreadArray([], nodes.flatMap(function (_a) {
        var observations = _a.observations;
        return observations.map(function (_a) {
            var evidence = _a.evidence;
            return evidence.state;
        });
    }), true), edges.map(function (_a) {
        var evidence = _a.evidence;
        return evidence.state;
    }), true);
    return {
        observed_facts: states.filter(function (state) { return state === "observed"; }).length,
        inferred_facts: states.filter(function (state) { return state === "inferred"; }).length,
        unknown_facts: states.filter(function (state) { return state === "unknown"; }).length,
        unavailable_facts: states.filter(function (state) { return state === "unavailable"; }).length,
    };
};
var traceCoverageStatus = function (graph) {
    return graph.coverage.status === "complete" ? "complete-within-source" : "partial";
};
var traceLimitations = function (graph) {
    return (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray([
        "A trace reports graph relationships, not proof that code executed or that a feature is reachable in every state.",
        "Static, native, passive-runtime, inferred, and unknown facts retain their original authority in the returned graph.",
        "Native handoffs never open a binary or invoke a provider automatically; snapshot reuse remains provider/profile/target exact."
    ], sourceCoverageLimitations(graph), true));
};
var sourceCoverageLimitations = function (graph) {
    return graph.coverage.status === "complete"
        ? []
        : [
            "The source application graph is incomplete; unmatched seeds and frontiers remain unknown.",
        ];
};
