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
exports.buildJavaScriptNativeHandoffs = void 0;
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
/** Build provider-neutral addon targets and link exact-subject native Evidence. */
var buildJavaScriptNativeHandoffs = function (nodes, edges, nativeEvidence) {
    var nodeById;
    return nodes
        .filter(function (_a) {
        var kind = _a.kind;
        return kind === "native-addon";
    })
        .flatMap(function (node) {
        // Observations may describe only a containing archive. A native target
        // requires the node owner's exact byte identity, independently of its
        // path, availability labels or the artifact supporting an observation.
        if (node.identity.strategy !== "content-digest")
            return [];
        var digest = node.identity.sha256;
        var linked = nativeEvidence.filter(function (_a) {
            var subject = _a.subject;
            return (subject === null || subject === void 0 ? void 0 : subject.digest.sha256) === digest;
        });
        nodeById !== null && nodeById !== void 0 ? nodeById : (nodeById = new Map(nodes.map(function (candidate) { return [candidate.node_id, candidate]; })));
        var exportNodes = nativeExportNodes(node, edges, nodeById);
        return [
            {
                native_node_id: node.node_id,
                artifact_sha256: digest,
                artifact_path: artifactPath(node),
                export_node_ids: exportNodes.map(function (_a) {
                    var id = _a.node_id;
                    return id;
                }),
                requested_exports: requestedExports(exportNodes),
                status: linked.length === 0
                    ? "requires-provider-analysis"
                    : "evidence-linked",
                providers: uniqueProviders(linked),
                evidence_ids: linked
                    .map(function (_a) {
                    var id = _a.evidence_id;
                    return id;
                })
                    .sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints),
                recommended_tools: [
                    "open_binary",
                    "binary_overview",
                    "search_procedures",
                    "analyze_function",
                    "xrefs",
                ],
            },
        ];
    })
        .sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.native_node_id, right.native_node_id);
    });
};
exports.buildJavaScriptNativeHandoffs = buildJavaScriptNativeHandoffs;
var artifactPath = function (node) {
    for (var _i = 0, _a = node.observations; _i < _a.length; _i++) {
        var evidence = _a[_i].evidence;
        if (evidence.location.available &&
            evidence.location.value.kind === "artifact-path")
            return evidence.location.value.path;
    }
    return null;
};
var nativeExportNodes = function (addon, edges, nodeById) {
    var ids = edges.flatMap(function (edge) {
        if (edge.source_node_id === addon.node_id &&
            ["contains", "exposes"].includes(edge.relation))
            return [edge.target_node_id];
        if (edge.target_node_id === addon.node_id &&
            ["imports", "loads"].includes(edge.relation))
            return [edge.source_node_id];
        return [];
    });
    return __spreadArray([], new Set(ids), true).map(function (id) { return nodeById.get(id); })
        .filter(function (node) { return (node === null || node === void 0 ? void 0 : node.kind) === "native-export"; })
        .sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.node_id, right.node_id);
    });
};
var requestedExports = function (nodes) {
    var values = nodes.flatMap(function (node) {
        return node.observations.flatMap(function (observation) { return __spreadArray(__spreadArray(__spreadArray([], (observation.label === null ||
            Array.isArray(observation.properties.requested_members)
            ? []
            : [observation.label]), true), stringArray(observation.properties.requested_members), true), stringArray(observation.properties.members), true); });
    });
    return __spreadArray([], new Set(values), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
};
var stringArray = function (value) {
    return Array.isArray(value)
        ? value.filter(function (item) { return typeof item === "string"; })
        : [];
};
var uniqueProviders = function (evidence) {
    return __spreadArray([], new Map(evidence.map(function (_a) {
        var _b;
        var provider = _a.provider;
        return [
            "".concat(provider.id, "\0").concat(provider.name, "\0").concat((_b = provider.version) !== null && _b !== void 0 ? _b : ""),
            provider,
        ];
    })).values(), true).sort(function (left, right) {
        var _a, _b;
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)("".concat(left.id, "\0").concat(left.name, "\0").concat((_a = left.version) !== null && _a !== void 0 ? _a : ""), "".concat(right.id, "\0").concat(right.name, "\0").concat((_b = right.version) !== null && _b !== void 0 ? _b : ""));
    });
};
