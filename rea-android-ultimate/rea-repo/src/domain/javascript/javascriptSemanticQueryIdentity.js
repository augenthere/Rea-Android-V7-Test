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
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveJavaScriptSemanticQuerySeeds = exports.javaScriptSemanticQueryIdentifier = exports.canonicalJavaScriptSemanticQueryJson = void 0;
var node_crypto_1 = require("node:crypto");
var canonicalize_1 = require("canonicalize");
var canonicalOrdering_js_1 = require("../canonicalOrdering.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
/** Canonical JSON used by semantic query commitments and ordering. */
var canonicalJavaScriptSemanticQueryJson = function (value) {
    var encoded = (0, canonicalize_1.default)(value);
    if (encoded === undefined)
        throw new TypeError("JavaScript semantic query could not canonicalize data");
    return encoded;
};
exports.canonicalJavaScriptSemanticQueryJson = canonicalJavaScriptSemanticQueryJson;
var digest = function (value) {
    return (0, node_crypto_1.createHash)("sha256")
        .update((0, exports.canonicalJavaScriptSemanticQueryJson)(value))
        .digest("hex");
};
/** Derive the stable identity for one graph-bound query. */
var javaScriptSemanticQueryIdentifier = function (graph, input) {
    var semantic = input;
    return "jsrq_".concat(digest(__assign(__assign({ source_graph_id: graph.graph_id }, semantic), { allowed_relations: semantic.allowed_relations === undefined
            ? undefined
            : (0, canonicalOrdering_js_1.uniqueSorted)(semantic.allowed_relations), expected: semantic.expected === null
            ? null
            : __assign(__assign({}, semantic.expected), { classes: (0, canonicalOrdering_js_1.uniqueSorted)(semantic.expected.classes) }) })));
};
exports.javaScriptSemanticQueryIdentifier = javaScriptSemanticQueryIdentifier;
/** Resolve deterministic seed candidates without applying traversal limits. */
var resolveJavaScriptSemanticQuerySeeds = function (graph, input) {
    var fingerprintFunctions = new Set(input.seed.kind === "function"
        ? graph.fingerprints
            .filter(function (_a) {
            var fingerprint_sha256 = _a.fingerprint_sha256;
            return input.seed.kind === "function" &&
                fingerprint_sha256 === input.seed.fingerprint_sha256;
        })
            .map(function (_a) {
            var function_node_id = _a.function_node_id;
            return function_node_id;
        })
        : []);
    return graph.nodes
        .filter(function (node) { return seedMatches(node, input, fingerprintFunctions); })
        .map(function (_a) {
        var node_id = _a.node_id;
        return node_id;
    })
        .sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
};
exports.resolveJavaScriptSemanticQuerySeeds = resolveJavaScriptSemanticQuerySeeds;
var seedMatches = function (node, input, fingerprintFunctions) {
    var seed = input.seed;
    if (seed.kind === "semantic-node")
        return node.node_id === seed.node_id;
    if (seed.kind === "application-node")
        return node.application_node_ids.includes(seed.node_id);
    if (seed.kind === "function")
        return fingerprintFunctions.has(node.node_id);
    if (seed.kind === "literal")
        return node.kind === "literal" && node.properties.value === seed.value;
    if (seed.kind === "property")
        return node.kind === "property-slot" && node.properties.name === seed.name;
    if (seed.kind === "endpoint")
        return ((node.kind === "request" || node.kind === "response") &&
            node.properties.endpoint === seed.value);
    if (seed.kind === "event")
        return (["event", "listener"].includes(node.kind) &&
            node.properties.event_name === seed.name);
    return node.kind === "boundary" && node.properties.field === seed.field;
};
