"use strict";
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
exports.buildReconciledApplicationGraph = void 0;
var javascriptApplicationGraph_js_1 = require("./javascriptApplicationGraph.js");
var canonicalOrdering_js_1 = require("../canonicalOrdering.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
/** Merge source graphs, runtime nodes, and inferred mappings into one valid JAG. */
var buildReconciledApplicationGraph = function (input) {
    var merged = mergeNodes(__spreadArray(__spreadArray([], input.layers.flatMap(function (_a) {
        var graph = _a.graph;
        return graph.nodes;
    }), true), input.runtime.nodes, true));
    var allEdges = uniqueEdges(__spreadArray(__spreadArray(__spreadArray([], input.layers.flatMap(function (_a) {
        var graph = _a.graph;
        return graph.edges;
    }), true), input.runtime.edges, true), input.reconciliationEdges, true));
    var bounded = boundGraphContent(input, merged, allEdges);
    var facts = graphCoverageFacts(input, bounded.omittedItems);
    var graph = (0, javascriptApplicationGraph_js_1.createJavaScriptApplicationGraph)({
        schema: "JavaScriptApplicationGraph",
        root_node_ids: bounded.rootNodeIds,
        nodes: bounded.nodes,
        edges: bounded.edges,
        coverage: graphCoverage(input, facts, bounded.nodes.length),
        limitations: (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], input.layers.flatMap(function (_a) {
            var graph = _a.graph;
            return graph.limitations;
        }), true), [
            "Runtime presence is bounded to passive capture windows and does not prove feature execution.",
            "Cross-layer observed_as edges are inferences; digest equality proves byte identity only.",
            "Source-map relationships retain their original static authority and are not promoted into runtime matches."
        ], false), (facts.inputStatus === "truncated"
            ? [
                "One or more source graphs or passive captures were incomplete or truncated.",
            ]
            : []), true), (facts.outputTruncated
            ? [
                "The reconciled graph omitted entities or classifications during projection.",
            ]
            : []), true)),
    });
    return {
        graph: graph,
        omittedGraphItems: bounded.omittedItems,
    };
};
exports.buildReconciledApplicationGraph = buildReconciledApplicationGraph;
var boundGraphContent = function (input, nodes, edges) {
    var allRoots = preferredRootIds(input);
    var rootNodeIds = allRoots;
    var sortedNodes = __spreadArray([], nodes, true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.node_id, right.node_id);
    });
    var retainedNodes = sortedNodes;
    var retainedIds = new Set(retainedNodes.map(function (_a) {
        var id = _a.node_id;
        return id;
    }));
    var retainedEdges = __spreadArray([], edges, true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.edge_id, right.edge_id);
    })
        .filter(function (_a) {
        var source = _a.source_node_id, target = _a.target_node_id;
        return retainedIds.has(source) && retainedIds.has(target);
    });
    return {
        rootNodeIds: rootNodeIds,
        nodes: retainedNodes,
        edges: retainedEdges,
        omittedItems: 0,
    };
};
var preferredRootIds = function (input) {
    var runtime = __spreadArray([], input.runtime.targetNodeByEvidenceId.values(), true).map(function (_a) {
        var id = _a.node_id;
        return id;
    });
    var application = input.layers
        .filter(function (_a) {
        var role = _a.role;
        return role === "application";
    })
        .flatMap(function (_a) {
        var graph = _a.graph;
        return graph.root_node_ids;
    });
    var supplemental = input.layers
        .filter(function (_a) {
        var role = _a.role;
        return role !== "application";
    })
        .flatMap(function (_a) {
        var graph = _a.graph;
        return graph.root_node_ids;
    });
    return __spreadArray([], new Set(__spreadArray(__spreadArray(__spreadArray([], runtime, true), application, true), supplemental, true)), true);
};
var graphCoverageFacts = function (input, omittedNodeObservations) {
    var projectionOmissions = input.runtime.omittedEntities +
        input.omittedReconciliationItems +
        omittedNodeObservations;
    var captureTruncated = input.captures.some(function (_a) {
        var inspection = _a.inspection;
        return inspection.completeness.conditions.includes("truncated");
    });
    var captureHasUnknownOmissions = input.captures.some(function (_a) {
        var inspection = _a.inspection;
        return inspection.completeness.unavailable_sections.length > 0;
    });
    var inputTruncated = input.layers.some(function (_a) {
        var graph = _a.graph;
        return graph.coverage.truncated;
    }) ||
        captureTruncated;
    var inputComplete = input.layers.every(function (_a) {
        var graph = _a.graph;
        return graph.coverage.status === "complete";
    }) &&
        input.captures.every(function (_a) {
            var inspection = _a.inspection;
            return inspection.completeness.status === "complete_within_window";
        });
    var outputTruncated = projectionOmissions > 0;
    var sourceOmissions = input.layers.reduce(function (total, _a) {
        var _b;
        var graph = _a.graph;
        return total + ((_b = graph.coverage.omitted_count) !== null && _b !== void 0 ? _b : 0);
    }, 0);
    var omissionsKnown = !captureTruncated &&
        !captureHasUnknownOmissions &&
        input.layers.every(function (_a) {
            var graph = _a.graph;
            return graph.coverage.omitted_count !== null;
        });
    return {
        projectionOmissions: projectionOmissions,
        knownOmissions: projectionOmissions + sourceOmissions,
        omissionsKnown: omissionsKnown,
        inputStatus: inputTruncated
            ? "truncated"
            : inputComplete
                ? "complete"
                : "partial",
        outputTruncated: outputTruncated,
    };
};
var graphCoverage = function (input, facts, nodeCount) {
    return facts.inputStatus === "complete" && !facts.outputTruncated
        ? { status: "complete", truncated: false, omitted_count: 0, limits: [] }
        : facts.inputStatus === "truncated" || facts.outputTruncated
            ? {
                status: "partial",
                truncated: true,
                omitted_count: facts.omissionsKnown ? facts.knownOmissions : null,
                limits: __spreadArray(__spreadArray([], (facts.inputStatus === "truncated"
                    ? [
                        {
                            name: "runtime-reconciliation-input-coverage",
                            value: input.layers.length + input.captures.length,
                            unit: "items",
                        },
                    ]
                    : []), true), (facts.outputTruncated
                    ? [
                        {
                            name: "runtime-reconciliation-output-limits",
                            value: nodeCount,
                            unit: "items",
                        },
                    ]
                    : []), true),
            }
            : {
                status: "partial",
                truncated: false,
                omitted_count: facts.omissionsKnown ? facts.knownOmissions : null,
                limits: [],
            };
};
var mergeNodes = function (nodes) {
    var grouped = new Map();
    for (var _i = 0, nodes_1 = nodes; _i < nodes_1.length; _i++) {
        var node = nodes_1[_i];
        var group = grouped.get(node.node_id);
        if (group === undefined)
            grouped.set(node.node_id, [node]);
        else
            group.push(node);
    }
    var merged = __spreadArray([], grouped.values(), true).map(function (group) {
        var first = group[0];
        if (first === undefined)
            throw new TypeError("Empty JAG node group");
        if (group.some(function (_a) {
            var kind = _a.kind, identity = _a.identity;
            return kind !== first.kind ||
                JSON.stringify(identity) !== JSON.stringify(first.identity);
        }))
            throw new TypeError("Colliding JAG node identifiers disagree");
        var observations = __spreadArray([], new Map(group
            .flatMap(function (_a) {
            var values = _a.observations;
            return values;
        })
            .map(function (observation) { return [observation.observation_id, observation]; })).values(), true).sort(function (left, right) {
            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.observation_id, right.observation_id);
        });
        return (0, javascriptApplicationGraph_js_1.createJavaScriptApplicationNode)({
            kind: first.kind,
            identity: first.identity,
            observations: observations.map(function (_a) {
                var _id = _a.observation_id, _strategy = _a.identifier_strategy, value = __rest(_a, ["observation_id", "identifier_strategy"]);
                return value;
            }),
        });
    });
    return merged;
};
var uniqueEdges = function (edges) { return __spreadArray([], new Map(edges.map(function (edge) { return [edge.edge_id, edge]; })).values(), true); };
