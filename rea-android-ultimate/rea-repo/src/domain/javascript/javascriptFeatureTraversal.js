"use strict";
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
exports.traverseApplicationFeature = void 0;
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
/** Traverse a JAG without treating edge inference as observed reachability. */
var traverseApplicationFeature = function (graph, seedNodeIds, direction) {
    var _a;
    var nodeById = new Map(graph.nodes.map(function (node) { return [node.node_id, node]; }));
    var adjacency = buildAdjacency(graph.edges, direction);
    var visited = new Set(seedNodeIds);
    var retainedEdges = new Map();
    var predecessors = new Map();
    var queue = __spreadArray([], seedNodeIds, true);
    for (var offset = 0; offset < queue.length; offset += 1) {
        var current = queue[offset];
        if (current === undefined)
            continue;
        for (var _i = 0, _b = (_a = adjacency.get(current)) !== null && _a !== void 0 ? _a : []; _i < _b.length; _i++) {
            var entry = _b[_i];
            retainedEdges.set(entry.edge.edge_id, entry.edge);
            if (visited.has(entry.nextNodeId))
                continue;
            if (!nodeById.has(entry.nextNodeId))
                continue;
            visited.add(entry.nextNodeId);
            predecessors.set(entry.nextNodeId, {
                previousNodeId: current,
                edgeId: entry.edge.edge_id,
            });
            queue.push(entry.nextNodeId);
        }
    }
    return {
        nodes: __spreadArray([], visited, true).map(function (nodeId) { return nodeById.get(nodeId); })
            .filter(function (node) { return node !== undefined; })
            .sort(function (left, right) {
            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.node_id, right.node_id);
        }),
        edges: __spreadArray([], retainedEdges.values(), true).sort(function (left, right) {
            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.edge_id, right.edge_id);
        }),
        predecessors: predecessors,
    };
};
exports.traverseApplicationFeature = traverseApplicationFeature;
var buildAdjacency = function (edges, direction) {
    var adjacency = new Map();
    for (var _i = 0, edges_1 = edges; _i < edges_1.length; _i++) {
        var edge = edges_1[_i];
        if (direction !== "incoming")
            addAdjacency(adjacency, edge.source_node_id, {
                edge: edge,
                nextNodeId: edge.target_node_id,
            });
        if (direction !== "outgoing")
            addAdjacency(adjacency, edge.target_node_id, {
                edge: edge,
                nextNodeId: edge.source_node_id,
            });
    }
    for (var _a = 0, _b = adjacency.values(); _a < _b.length; _a++) {
        var entries = _b[_a];
        entries.sort(function (left, right) {
            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)("".concat(left.edge.edge_id, "\0").concat(left.nextNodeId), "".concat(right.edge.edge_id, "\0").concat(right.nextNodeId));
        });
    }
    return adjacency;
};
var addAdjacency = function (adjacency, nodeId, entry) {
    var entries = adjacency.get(nodeId);
    if (entries === undefined)
        adjacency.set(nodeId, [entry]);
    else
        entries.push(entry);
};
