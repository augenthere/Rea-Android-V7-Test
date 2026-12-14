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
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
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
var _JavaScriptArtifactGraphAccumulator_nodes, _JavaScriptArtifactGraphAccumulator_edges;
Object.defineProperty(exports, "__esModule", { value: true });
exports.JavaScriptArtifactGraphAccumulator = void 0;
var javascriptApplicationGraph_js_1 = require("../../domain/javascript/javascriptApplicationGraph.js");
var unicodeCodePointOrder_js_1 = require("../../domain/unicodeCodePointOrder.js");
/**
 * Own live construction nodes and deduplicate their evidence observations.
 * Consumers retain references but must not mutate the owned observations;
 * nodes() finalizes their canonical order before graph validation/output.
 */
var JavaScriptArtifactGraphAccumulator = /** @class */ (function () {
    function JavaScriptArtifactGraphAccumulator() {
        _JavaScriptArtifactGraphAccumulator_nodes.set(this, new Map());
        _JavaScriptArtifactGraphAccumulator_edges.set(this, new Map());
    }
    /** Merge observations into a stable live node; order is finalized by nodes(). */
    JavaScriptArtifactGraphAccumulator.prototype.addNode = function (input) {
        var created = (0, javascriptApplicationGraph_js_1.createJavaScriptApplicationNode)(displayableNode(input));
        var existing = __classPrivateFieldGet(this, _JavaScriptArtifactGraphAccumulator_nodes, "f").get(created.node_id);
        if (existing === undefined) {
            __classPrivateFieldGet(this, _JavaScriptArtifactGraphAccumulator_nodes, "f").set(created.node_id, {
                node: created,
                observationIndices: new Map(created.observations.map(function (observation, index) { return [
                    observation.observation_id,
                    index,
                ]; })),
                dirty: false,
            });
            return created;
        }
        var observations = existing.node.observations;
        // The first factory input can contain duplicate IDs. As before, a later
        // merge retains only their last occurrences without replacing the array.
        if (existing.observationIndices.size !== observations.length) {
            var retained = 0;
            for (var _i = 0, _a = observations.entries(); _i < _a.length; _i++) {
                var _b = _a[_i], index = _b[0], observation = _b[1];
                if (existing.observationIndices.get(observation.observation_id) !== index)
                    continue;
                observations[retained] = observation;
                existing.observationIndices.set(observation.observation_id, retained);
                retained += 1;
            }
            observations.length = retained;
        }
        for (var _c = 0, _d = created.observations; _c < _d.length; _c++) {
            var observation = _d[_c];
            var index = existing.observationIndices.get(observation.observation_id);
            if (index === undefined) {
                existing.observationIndices.set(observation.observation_id, observations.length);
                observations.push(observation);
                existing.dirty = true;
            }
            else
                observations[index] = observation;
        }
        return existing.node;
    };
    /** Create or replace one canonical edge by semantic identifier. */
    JavaScriptArtifactGraphAccumulator.prototype.addEdge = function (input) {
        var edge = (0, javascriptApplicationGraph_js_1.createJavaScriptApplicationEdge)(input);
        __classPrivateFieldGet(this, _JavaScriptArtifactGraphAccumulator_edges, "f").set(edge.edge_id, edge);
        return edge;
    };
    /** Finalize observation order in place and return all canonical nodes. */
    JavaScriptArtifactGraphAccumulator.prototype.nodes = function () {
        return __spreadArray([], __classPrivateFieldGet(this, _JavaScriptArtifactGraphAccumulator_nodes, "f").values(), true).map(function (entry) {
            if (entry.dirty) {
                entry.node.observations.sort(function (left, right) {
                    return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.observation_id, right.observation_id);
                });
                entry.observationIndices.clear();
                for (var _i = 0, _a = entry.node.observations.entries(); _i < _a.length; _i++) {
                    var _b = _a[_i], index = _b[0], observation = _b[1];
                    entry.observationIndices.set(observation.observation_id, index);
                }
                entry.dirty = false;
            }
            return entry.node;
        });
    };
    /** Return all accumulated canonical edges. */
    JavaScriptArtifactGraphAccumulator.prototype.edges = function () {
        return __spreadArray([], __classPrivateFieldGet(this, _JavaScriptArtifactGraphAccumulator_edges, "f").values(), true);
    };
    return JavaScriptArtifactGraphAccumulator;
}());
exports.JavaScriptArtifactGraphAccumulator = JavaScriptArtifactGraphAccumulator;
_JavaScriptArtifactGraphAccumulator_nodes = new WeakMap(), _JavaScriptArtifactGraphAccumulator_edges = new WeakMap();
/**
 * Static findings can carry legal empty strings, such as `fetch("")`,
 * `require("")`, or a source map's `sources: [""]`. Labels must be nonempty,
 * so an empty value has no label rather than synthetic text that a real value
 * could share; literal feature seeds match labels. Identities and observation
 * properties keep the exact value.
 */
var displayableNode = function (input) { return (__assign(__assign({}, input), { observations: input.observations.map(function (observation) { return (__assign(__assign({}, observation), { label: observation.label === "" ? null : observation.label })); }) })); };
