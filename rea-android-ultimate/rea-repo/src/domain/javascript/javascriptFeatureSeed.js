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
exports.findApplicationFeatureSeeds = void 0;
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var javascriptFeatureTraceSchemas_js_1 = require("./javascriptFeatureTraceSchemas.js");
/** Locate every graph node matching a typed literal seed without regex execution. */
var findApplicationFeatureSeeds = function (nodes, seed) {
    return nodes
        .flatMap(function (node) { return seedMatch(node, seed); })
        .sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)("".concat(left.node_id, "\0").concat(left.basis, "\0").concat(left.field), "".concat(right.node_id, "\0").concat(right.basis, "\0").concat(right.field));
    });
};
exports.findApplicationFeatureSeeds = findApplicationFeatureSeeds;
var seedMatch = function (node, seed) {
    var mode = (0, javascriptFeatureTraceSchemas_js_1.featureSeedMatchMode)(seed);
    var caseSensitive = seed.case_sensitive;
    var query = normalized(seed.value, caseSensitive);
    if (!kindMatches(node, seed.kind))
        return [];
    var requestedEntryPath = seed.kind === "api" && "entry_path" in seed ? seed.entry_path : undefined;
    if (seed.kind === "api" &&
        requestedEntryPath !== undefined &&
        !node.observations.some(function (_a) {
            var properties = _a.properties;
            var entryPath = properties.entry_path;
            return (Array.isArray(entryPath) &&
                entryPath.length === requestedEntryPath.length &&
                entryPath.every(function (segment, index) { return segment === requestedEntryPath[index]; }));
        }))
        return [];
    var match = candidateFields(node, seed.kind).find(function (candidate) {
        var value = normalized(candidate.value, caseSensitive);
        return mode === "exact" ? value === query : value.includes(query);
    });
    return match === undefined
        ? []
        : [
            {
                node_id: node.node_id,
                kind: node.kind,
                basis: match.basis,
                field: match.field,
            },
        ];
};
var kindMatches = function (node, kind) {
    if (kind === "string" || kind === "node-id")
        return true;
    if (kind === "route")
        return (node.kind === "endpoint" &&
            node.observations.some(function (_a) {
                var properties = _a.properties;
                return properties.endpoint_kind === "route";
            }));
    if (kind === "api")
        return (node.kind === "context-bridge-api" ||
            (node.kind === "javascript-expression" &&
                node.observations.some(function (o) { return o.properties.step_kind === "exposure"; })));
    if (kind === "channel")
        return node.kind === "ipc-channel";
    if (kind === "module")
        return ["javascript-asset", "javascript-module", "source-module"].includes(node.kind);
    return node.kind === "native-export";
};
var candidateFields = function (node, seedKind) {
    if (seedKind === "node-id")
        return [{ basis: "node-id", field: "node_id", value: node.node_id }];
    if (seedKind === "route")
        return node.observations.flatMap(function (observation, index) {
            return ["value", "path"].flatMap(function (key) {
                var value = observation.properties[key];
                return typeof value === "string"
                    ? [
                        {
                            basis: "property",
                            field: "observations[".concat(String(index), "].properties.").concat(key),
                            value: value,
                        },
                    ]
                    : [];
            });
        });
    var fields = __spreadArray(__spreadArray([], identityFields(node), true), node.observations.flatMap(function (observation, index) { return __spreadArray(__spreadArray(__spreadArray([], (observation.label === null
        ? []
        : [
            {
                basis: "label",
                field: "observations[".concat(String(index), "].label"),
                value: observation.label,
            },
        ]), true), (observation.source_map_reference !== null &&
        observation.source_map_reference.resolution.kind !== "unresolved"
        ? [
            {
                basis: "property",
                field: "observations[".concat(String(index), "].source_map_reference.resolution.path"),
                value: observation.source_map_reference.resolution.path,
            },
        ]
        : []), true), propertyFields(observation.properties, "observations[".concat(String(index), "].properties")), true); }), true);
    if (seedKind === "string")
        return fields;
    var names = relevantFields[seedKind];
    return fields.filter(function (_a) {
        var field = _a.field, _b = _a.selectionPath, selectionPath = _b === void 0 ? field : _b;
        return names.some(function (name) {
            var path = memberFieldSuffixes.has(name) ? selectionPath : field;
            return path === "identity" || path.endsWith(name);
        });
    });
};
var memberFieldSuffixes = new Set([
    ".members",
    ".methods",
    ".exports",
    ".requested_members",
]);
var relevantFields = {
    route: [".label", ".value", ".path"],
    api: [".label", ".api_name", ".api_key", ".key", ".methods", ".members"],
    channel: [".label", ".channel", ".key"],
    module: [
        ".label",
        ".module_key",
        ".path",
        ".source",
        ".original_source",
        ".source_root",
        ".exports",
    ],
    "native-export": [".label", ".key", ".requested_members", ".members"],
};
var identityFields = function (node) {
    var identity = node.identity;
    if (identity.strategy === "content-digest")
        return [{ basis: "identity", field: "identity", value: identity.sha256 }];
    if (identity.strategy === "source-map-original")
        return __spreadArray([
            {
                basis: "identity",
                field: "identity.original_source",
                value: identity.original_source,
            }
        ], (identity.source_root === null
            ? []
            : [
                {
                    basis: "identity",
                    field: "identity.source_root",
                    value: identity.source_root,
                },
            ]), true);
    if (identity.strategy === "canonical-path")
        return [
            { basis: "identity", field: "identity.path", value: identity.path },
        ];
    if (identity.strategy === "artifact-local-key")
        return [{ basis: "identity", field: "identity.key", value: identity.key }];
    if (identity.strategy === "runtime-instance")
        return [
            {
                basis: "identity",
                field: "identity.runtime_key",
                value: identity.runtime_key,
            },
        ];
    return [];
};
var propertyFields = function (value, prefix) {
    var _a;
    var output = [];
    var pending = [{ current: value, path: prefix, selectionPath: prefix }];
    while (pending.length > 0) {
        var next = pending.pop();
        if (next === undefined)
            continue;
        var current = next.current, path = next.path, selectionPath = next.selectionPath;
        if (typeof current === "string") {
            output.push({
                basis: "property",
                field: path,
                selectionPath: selectionPath,
                value: current,
            });
            continue;
        }
        if (Array.isArray(current)) {
            for (var index = current.length - 1; index >= 0; index -= 1) {
                var item = current[index];
                if (item !== undefined)
                    pending.push({
                        current: item,
                        path: "".concat(path, "[").concat(String(index), "]"),
                        selectionPath: selectionPath,
                    });
            }
            continue;
        }
        if (current !== null && typeof current === "object") {
            for (var _i = 0, _b = Object.keys(current)
                .sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints)
                .reverse(); _i < _b.length; _i++) {
                var key = _b[_i];
                pending.push({
                    current: (_a = current[key]) !== null && _a !== void 0 ? _a : null,
                    path: "".concat(path, ".").concat(key),
                    selectionPath: "".concat(selectionPath, ".").concat(key),
                });
            }
        }
    }
    return output;
};
var normalized = function (value, caseSensitive) {
    var normalizedValue = value.normalize("NFKC");
    return caseSensitive
        ? normalizedValue
        : normalizedValue.toLocaleLowerCase("en-US");
};
