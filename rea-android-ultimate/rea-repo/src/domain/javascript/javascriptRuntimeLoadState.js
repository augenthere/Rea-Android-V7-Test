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
exports.classifyStaticLoadStates = void 0;
var canonicalOrdering_js_1 = require("../canonicalOrdering.js");
var javascriptRuntimeStaticCandidates_js_1 = require("./javascriptRuntimeStaticCandidates.js");
/** Classify static code presence without claiming bundled module execution. */
var classifyStaticLoadStates = function (layers, runtimeEntities, matches, options) {
    var states = [];
    for (var _i = 0, layers_1 = layers; _i < layers_1.length; _i++) {
        var layer = layers_1[_i];
        var projection = classifyLayer(layer, runtimeEntities, matches, {
            reconciliationComplete: options.reconciliationComplete,
        });
        states.push.apply(states, projection.states);
    }
    return { states: states, omittedStates: 0 };
};
exports.classifyStaticLoadStates = classifyStaticLoadStates;
var classifyLayer = function (layer, runtimeEntities, matches, options) {
    var nodes = layer.graph.nodes.filter(isLoadStateNode);
    var direct = new Map();
    var ambiguous = new Set();
    var incomplete = new Set();
    for (var _i = 0, matches_1 = matches; _i < matches_1.length; _i++) {
        var match = matches_1[_i];
        if (match.status === "matched" &&
            match.static_layer_id === layer.layerId &&
            match.static_node_id !== null)
            append(direct, match.static_node_id, match.runtime_node_id);
        else if (match.status === "ambiguous" || match.status === "unknown") {
            var uncertain = match.status === "ambiguous" ? ambiguous : incomplete;
            for (var _a = 0, _b = match.candidate_static_nodes; _a < _b.length; _a++) {
                var candidate = _b[_a];
                if (candidate.static_layer_id === layer.layerId)
                    uncertain.add(candidate.static_node_id);
            }
        }
    }
    var resident = residentNodes(layer, new Set(direct.keys()));
    var runtimeScope = (0, javascriptRuntimeStaticCandidates_js_1.createStaticRuntimeScope)(layer, runtimeEntities);
    var scopedEntities = runtimeEntities.filter(function (entity) { return (0, javascriptRuntimeStaticCandidates_js_1.mappedRuntimePaths)(layer, entity).length > 0; });
    var layerComplete = options.reconciliationComplete &&
        layer.graph.coverage.status === "complete" &&
        scopedEntities.length > 0 &&
        scopedEntities.every(function (_a) {
            var capture = _a.capture;
            return capture.scriptsCompleteWithinScope;
        });
    var states = nodes.map(function (node) {
        var _a;
        var runtimeNodeIds = (0, canonicalOrdering_js_1.uniqueSorted)((_a = direct.get(node.node_id)) !== null && _a !== void 0 ? _a : []);
        if (runtimeNodeIds.length > 0)
            return state(layer, node, {
                status: "loaded",
                runtimeNodeIds: runtimeNodeIds,
                reason: "runtime-script-correspondence",
            });
        if (resident.has(node.node_id))
            return state(layer, node, {
                status: "resident-in-loaded-asset",
                runtimeNodeIds: [],
                reason: "containing-asset-was-loaded",
            });
        if (incomplete.has(node.node_id) || ambiguous.has(node.node_id))
            return state(layer, node, {
                status: "unknown",
                runtimeNodeIds: [],
                reason: incomplete.has(node.node_id)
                    ? "static-or-runtime-coverage-incomplete"
                    : "ambiguous-runtime-candidate",
            });
        var nodeWithinScope = (0, javascriptRuntimeStaticCandidates_js_1.staticNodeWithinRuntimeScope)(node, runtimeScope);
        if (layerComplete && nodeWithinScope)
            return state(layer, node, {
                status: "not-observed-in-capture",
                runtimeNodeIds: [],
                reason: "not-observed-in-bounded-capture",
            });
        return state(layer, node, {
            status: "unknown",
            runtimeNodeIds: [],
            reason: !nodeWithinScope
                ? "layer-outside-runtime-scope"
                : "static-or-runtime-coverage-incomplete",
        });
    });
    return { states: states };
};
var residentNodes = function (layer, directlyLoaded) {
    var _a;
    var nodeKinds = new Map(layer.graph.nodes.map(function (_a) {
        var id = _a.node_id, kind = _a.kind;
        return [id, kind];
    }));
    var children = new Map();
    for (var _i = 0, _b = layer.graph.edges; _i < _b.length; _i++) {
        var edge = _b[_i];
        if (edge.relation === "contains")
            append(children, edge.source_node_id, edge.target_node_id);
    }
    var pending = __spreadArray([], directlyLoaded, true).filter(function (nodeId) { return nodeKinds.get(nodeId) === "javascript-asset"; });
    var resident = new Set();
    for (var index = 0; index < pending.length; index += 1) {
        var current = pending[index];
        if (current === undefined)
            break;
        for (var _c = 0, _d = (_a = children.get(current)) !== null && _a !== void 0 ? _a : []; _c < _d.length; _c++) {
            var child = _d[_c];
            if (resident.has(child))
                continue;
            resident.add(child);
            pending.push(child);
        }
    }
    return resident;
};
var append = function (values, key, value) {
    var current = values.get(key);
    if (current === undefined)
        values.set(key, [value]);
    else
        current.push(value);
};
var isLoadStateNode = function (node) {
    return node.kind === "javascript-asset" ||
        node.kind === "javascript-chunk" ||
        node.kind === "javascript-module";
};
var state = function (layer, node, input) { return ({
    static_layer_id: layer.layerId,
    static_node_id: node.node_id,
    kind: node.kind,
    status: input.status,
    runtime_node_ids: __spreadArray([], input.runtimeNodeIds, true),
    reason: input.reason,
}); };
