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
exports.addSemanticFallbackRoot = exports.addSemanticGraphUnknown = exports.addSemanticGraphRelation = exports.addSemanticGraphNode = exports.retainSemanticGraphNode = exports.constructSemanticGraphNode = exports.bindSemanticGraphApplicationNodes = exports.createSemanticGraphProjectionState = void 0;
var javascriptAstValues_js_1 = require("../../domain/javascript/javascriptAstValues.js");
var javascriptSemanticGraph_js_1 = require("../../domain/javascript/javascriptSemanticGraph.js");
var JavaScriptSemanticGraphEvidence_js_1 = require("./JavaScriptSemanticGraphEvidence.js");
/** Create empty projection state; application-node links are bound at finish. */
var createSemanticGraphProjectionState = function () { return ({
    nodes: new Map(),
    relations: new Map(),
    unknowns: new Map(),
    evidenceContexts: new javascriptSemanticGraph_js_1.JavaScriptSemanticEvidenceContextRegistry(),
    roots: new Set(),
}); };
exports.createSemanticGraphProjectionState = createSemanticGraphProjectionState;
/** Bind retained semantic identities after all application observations exist. */
var bindSemanticGraphApplicationNodes = function (state, applicationGraph) {
    var _a;
    var applicationNodeIdsByLocation = indexApplicationNodes(applicationGraph.nodes);
    for (var _i = 0, _b = state.nodes; _i < _b.length; _i++) {
        var _c = _b[_i], identifier = _c[0], node = _c[1];
        state.nodes.set(identifier, __assign(__assign({}, node), { application_node_ids: __spreadArray([], ((_a = applicationNodeIdsByLocation.get(applicationLocationKey(node.identity.artifact_sha256, node.identity.module_path, node.identity.source_range))) !== null && _a !== void 0 ? _a : []), true) }));
    }
};
exports.bindSemanticGraphApplicationNodes = bindSemanticGraphApplicationNodes;
/** Construct one canonical semantic node backed by an exact artifact file. */
var constructSemanticGraphNode = function (file, input, state) {
    var _a;
    return (0, javascriptSemanticGraph_js_1.createJavaScriptSemanticGraphNode)({
        kind: input.kind,
        identity: {
            artifact_sha256: file.sha256,
            module_path: file.path,
            source_range: input.location,
            role_key: input.roleKey,
        },
        function_node_id: input.functionNodeId,
        application_node_ids: [],
        label: input.label === null ? null : (0, javascriptAstValues_js_1.javascriptDisplayText)(input.label),
        properties: (_a = input.properties) !== null && _a !== void 0 ? _a : {},
        evidence: (0, JavaScriptSemanticGraphEvidence_js_1.observedSemanticEvidence)(file, input.location),
    }, state.evidenceContexts);
};
exports.constructSemanticGraphNode = constructSemanticGraphNode;
/** Reuse retained identities and reject exhausted budgets before allocation. */
var retainSemanticGraphNode = function (state, file, input) {
    var identifier = (0, javascriptSemanticGraph_js_1.javaScriptSemanticNodeId)({
        kind: input.kind,
        identity: {
            artifact_sha256: file.sha256,
            module_path: file.path,
            source_range: input.location,
            role_key: input.roleKey,
        },
    });
    var existing = state.nodes.get(identifier);
    if (existing !== undefined)
        return existing;
    if (typeof state.fileNodeBudget === "number" && state.fileNodeBudget <= 0) {
        state.fileNodesDropped = true;
        return null;
    }
    return (0, exports.addSemanticGraphNode)(state, (0, exports.constructSemanticGraphNode)(file, input, state));
};
exports.retainSemanticGraphNode = retainSemanticGraphNode;
/** Retain one canonical semantic node. */
var addSemanticGraphNode = function (state, node) {
    var existing = state.nodes.get(node.node_id);
    if (existing !== undefined)
        return existing;
    var budget = state.fileNodeBudget;
    if (typeof budget === "number") {
        if (budget <= 0) {
            state.fileNodesDropped = true;
            return null;
        }
        state.fileNodeBudget = budget - 1;
    }
    state.nodes.set(node.node_id, node);
    return node;
};
exports.addSemanticGraphNode = addSemanticGraphNode;
/** Retain one non-self semantic relationship. */
var addSemanticGraphRelation = function (state, input) {
    var _a, _b, _c;
    if (input.source === undefined ||
        input.source === null ||
        input.target === undefined ||
        input.target === null ||
        input.source.node_id === input.target.node_id)
        return;
    var value = (0, javascriptSemanticGraph_js_1.createJavaScriptSemanticGraphRelation)({
        source_node_id: input.source.node_id,
        target_node_id: input.target.node_id,
        relation: input.relation,
        resolution: (_a = input.resolution) !== null && _a !== void 0 ? _a : "candidate",
        properties: (_b = input.properties) !== null && _b !== void 0 ? _b : {},
        evidence: (_c = input.evidence) !== null && _c !== void 0 ? _c : (0, JavaScriptSemanticGraphEvidence_js_1.inferredSemanticEvidence)(state.evidenceContexts.resolve(input.source.evidence)),
    }, state.evidenceContexts);
    if (state.relations.has(value.relation_id))
        return;
    state.relations.set(value.relation_id, value);
};
exports.addSemanticGraphRelation = addSemanticGraphRelation;
/** Retain one unresolved frontier. */
var addSemanticGraphUnknown = function (state, unknown) {
    if (state.unknowns.has(unknown.unknown_id))
        return;
    state.unknowns.set(unknown.unknown_id, unknown);
};
exports.addSemanticGraphUnknown = addSemanticGraphUnknown;
/** Add a truthful root when no source file could produce semantic IR. */
var addSemanticFallbackRoot = function (rootArtifactSha256, state) {
    var node = (0, exports.addSemanticGraphNode)(state, (0, javascriptSemanticGraph_js_1.createJavaScriptSemanticGraphNode)({
        kind: "module",
        identity: {
            artifact_sha256: rootArtifactSha256,
            module_path: "unknown-semantic-root",
            source_range: null,
            role_key: "artifact-root",
        },
        function_node_id: null,
        application_node_ids: [],
        label: "unavailable semantic root",
        properties: {},
        evidence: (0, JavaScriptSemanticGraphEvidence_js_1.unavailableSemanticRootEvidence)(rootArtifactSha256),
    }, state.evidenceContexts));
    if (node !== null)
        state.roots.add(node.node_id);
};
exports.addSemanticFallbackRoot = addSemanticFallbackRoot;
var indexApplicationNodes = function (nodes) {
    var identifiers = new Map();
    for (var _i = 0, nodes_1 = nodes; _i < nodes_1.length; _i++) {
        var node = nodes_1[_i];
        for (var _a = 0, _b = node.observations; _a < _b.length; _a++) {
            var observation = _b[_a];
            var _c = observation.evidence, artifact = _c.artifact, location_1 = _c.location;
            if (!artifact.available || !location_1.available)
                continue;
            if (location_1.value.kind === "artifact-path") {
                addApplicationNodeIdentifier(identifiers, applicationLocationKey(artifact.sha256, location_1.value.path, null), node.node_id);
            }
            if (location_1.value.kind === "source-range") {
                addApplicationNodeIdentifier(identifiers, applicationLocationKey(artifact.sha256, location_1.value.source, {
                    start: location_1.value.start,
                    end: location_1.value.end,
                }), node.node_id);
            }
        }
    }
    var indexed = new Map(__spreadArray([], identifiers, true).map(function (_a) {
        var key = _a[0], values = _a[1];
        var sorted = __spreadArray([], values, true).sort();
        return [key, sorted];
    }));
    return indexed;
};
var addApplicationNodeIdentifier = function (identifiers, key, nodeId) {
    var _a;
    var values = (_a = identifiers.get(key)) !== null && _a !== void 0 ? _a : new Set();
    values.add(nodeId);
    identifiers.set(key, values);
};
var applicationLocationKey = function (artifactSha256, path, range) {
    return [
        artifactSha256,
        path,
        range === null
            ? "artifact-path"
            : "".concat(range.start.line, ":").concat(range.start.column, "-").concat(range.end.line, ":").concat(range.end.column),
    ].join("\u0000");
};
