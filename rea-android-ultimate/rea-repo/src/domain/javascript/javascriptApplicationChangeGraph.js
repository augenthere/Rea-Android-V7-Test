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
exports.buildJavaScriptApplicationChangeGraph = void 0;
var javascriptApplicationGraph_js_1 = require("./javascriptApplicationGraph.js");
var canonicalOrdering_js_1 = require("../canonicalOrdering.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
/** Merge compared nodes and add inferred right-to-left changed_from edges. */
var buildJavaScriptApplicationChangeGraph = function (input) {
    var _a;
    var allNodes = nodeCandidates(input);
    var preferredRoots = (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray([], input.right.root_node_ids, true), input.left.root_node_ids, true)).filter(function (nodeId) { return allNodes.has(nodeId); });
    var orderedNodeIds = (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray([], preferredRoots, true), input.items.flatMap(function (_a) {
        var left = _a.left_node_id, right = _a.right_node_id;
        return __spreadArray(__spreadArray([], (right === null ? [] : [right]), true), (left === null ? [] : [left]), true);
    }), true));
    var retained = new Set(orderedNodeIds);
    var mergedNodes = mergeNodes(orderedNodeIds.flatMap(function (nodeId) { var _a; return (_a = allNodes.get(nodeId)) !== null && _a !== void 0 ? _a : []; }));
    var sourceEdges = uniqueEdges(__spreadArray(__spreadArray([], input.left.edges, true), input.right.edges, true)).filter(function (_a) {
        var source = _a.source_node_id, target = _a.target_node_id;
        return retained.has(source) && retained.has(target);
    });
    var leftById = new Map(input.left.nodes.map(function (node) { return [node.node_id, node]; }));
    var rightById = new Map(input.right.nodes.map(function (node) { return [node.node_id, node]; }));
    var comparisonEdges = input.items.flatMap(function (item) {
        return changedFromEdge(item, input, retained, leftById, rightById);
    });
    var candidateEdges = uniqueEdges(__spreadArray(__spreadArray([], sourceEdges, true), comparisonEdges, true));
    var rootNodeIds = preferredRoots.filter(function (nodeId) { return retained.has(nodeId); });
    var fallbackRoot = (_a = mergedNodes[0]) === null || _a === void 0 ? void 0 : _a.node_id;
    var steps = (0, javascriptApplicationGraph_js_1.createImmutableJavaScriptApplicationGraphSteps)({
        schema: "JavaScriptApplicationGraph",
        root_node_ids: rootNodeIds.length > 0
            ? rootNodeIds
            : fallbackRoot === undefined
                ? []
                : [fallbackRoot],
        nodes: mergedNodes,
        edges: candidateEdges,
        coverage: changeGraphCoverage(input),
        limitations: (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray(__spreadArray([], input.left.limitations.map(function (value) { return "Left: ".concat(value); }), true), input.right.limitations.map(function (value) { return "Right: ".concat(value); }), true), [
            "changed_from edges are cross-version inferences and never promote structural or semantic matches to exact identity.",
            "The change graph contains compared entities and their retained relationships; it is not an executable application.",
        ], false)),
    });
    var next = steps.next();
    while (!next.done)
        next = steps.next();
    return { graph: next.value };
};
exports.buildJavaScriptApplicationChangeGraph = buildJavaScriptApplicationChangeGraph;
var nodeCandidates = function (input) {
    var _a;
    var required = new Set(__spreadArray(__spreadArray(__spreadArray([], input.left.root_node_ids, true), input.right.root_node_ids, true), input.items.flatMap(function (_a) {
        var left = _a.left_node_id, right = _a.right_node_id;
        return __spreadArray(__spreadArray([], (left === null ? [] : [left]), true), (right === null ? [] : [right]), true);
    }), true));
    var output = new Map();
    for (var _i = 0, _b = __spreadArray(__spreadArray([], input.left.nodes, true), input.right.nodes, true); _i < _b.length; _i++) {
        var node = _b[_i];
        if (required.has(node.node_id))
            output.set(node.node_id, __spreadArray(__spreadArray([], ((_a = output.get(node.node_id)) !== null && _a !== void 0 ? _a : []), true), [node], false));
    }
    return output;
};
var changedFromEdge = function (item, input, retained, leftById, rightById) {
    var left = item.left_node_id;
    var right = item.right_node_id;
    if (item.match.status !== "matched" ||
        item.status === "unchanged" ||
        left === null ||
        right === null ||
        left === right ||
        !retained.has(left) ||
        !retained.has(right))
        return [];
    var evidence = comparisonEvidence(item, input, leftById.get(left), rightById.get(right));
    return [
        (0, javascriptApplicationGraph_js_1.createJavaScriptApplicationEdge)({
            source_node_id: right,
            target_node_id: left,
            relation: "changed_from",
            properties: {
                comparison_item_id: item.item_id,
                status: item.status,
                match_basis: item.match.basis,
                match_confidence: item.match.confidence,
                dimensions: item.dimensions,
            },
            evidence: evidence,
        }),
    ];
};
var comparisonEvidence = function (item, input, left, right) {
    var _a, _b, _c, _d, _e;
    var source = (_b = (_a = right === null || right === void 0 ? void 0 : right.observations[0]) === null || _a === void 0 ? void 0 : _a.evidence) !== null && _b !== void 0 ? _b : (_c = left === null || left === void 0 ? void 0 : left.observations[0]) === null || _c === void 0 ? void 0 : _c.evidence;
    var complete = input.left.coverage.status === "complete" &&
        input.right.coverage.status === "complete";
    return {
        authority: "cross-version-comparison",
        state: "inferred",
        confidence: item.match.confidence === "medium" ? "medium" : "high",
        artifact: (_d = source === null || source === void 0 ? void 0 : source.artifact) !== null && _d !== void 0 ? _d : {
            available: false,
            reason: "unresolved",
            detail: "Compared node has no artifact-backed observation.",
        },
        location: (_e = source === null || source === void 0 ? void 0 : source.location) !== null && _e !== void 0 ? _e : {
            available: false,
            reason: "unresolved",
            detail: "Compared node has no actionable source location.",
        },
        extractor: {
            name: "rea-application-version-comparison",
            version: "1",
            operation: "compare_application_versions",
            executable_sha256: null,
        },
        coverage: complete
            ? {
                status: "complete",
                truncated: false,
                omitted_count: 0,
                limits: sourceCoverageLimits(input),
            }
            : {
                status: "partial",
                truncated: input.left.coverage.truncated || input.right.coverage.truncated,
                omitted_count: combineOmittedCounts(input.left.coverage.omitted_count, input.right.coverage.omitted_count),
                limits: sourceCoverageLimits(input),
            },
        limitations: __spreadArray([
            "Cross-version pairing is inferred from the stated match basis; changed_from does not prove runtime reachability."
        ], item.limitations, true),
        evidence_ids: [input.leftEvidenceId, input.rightEvidenceId],
    };
};
var changeGraphCoverage = function (input) {
    if (input.left.coverage.status === "complete" &&
        input.right.coverage.status === "complete")
        return {
            status: "complete",
            truncated: false,
            omitted_count: 0,
            limits: sourceCoverageLimits(input),
        };
    return {
        status: "partial",
        truncated: input.left.coverage.truncated || input.right.coverage.truncated,
        omitted_count: combineOmittedCounts(input.left.coverage.omitted_count, input.right.coverage.omitted_count),
        limits: sourceCoverageLimits(input),
    };
};
var sourceCoverageLimits = function (input) {
    return __spreadArray([], new Map(__spreadArray(__spreadArray([], input.left.coverage.limits, true), input.right.coverage.limits, true).map(function (limit) { return ["".concat(limit.name, "\0").concat(limit.value, "\0").concat(limit.unit), limit]; })).values(), true).sort(function (left, right) { return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.name, right.name); });
};
var combineOmittedCounts = function (left, right) {
    return left === null || right === null ? null : left + right;
};
var mergeNodes = function (nodes) {
    var _a;
    var groups = new Map();
    for (var _i = 0, nodes_1 = nodes; _i < nodes_1.length; _i++) {
        var node = nodes_1[_i];
        groups.set(node.node_id, __spreadArray(__spreadArray([], ((_a = groups.get(node.node_id)) !== null && _a !== void 0 ? _a : []), true), [node], false));
    }
    var merged = __spreadArray([], groups.values(), true).map(function (group) {
        var first = group[0];
        if (first === undefined)
            throw new TypeError("Empty change-graph node group");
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
    return merged.sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.node_id, right.node_id);
    });
};
var uniqueEdges = function (edges) {
    return __spreadArray([], new Map(edges.map(function (edge) { return [edge.edge_id, edge]; })).values(), true).sort(function (left, right) { return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.edge_id, right.edge_id); });
};
