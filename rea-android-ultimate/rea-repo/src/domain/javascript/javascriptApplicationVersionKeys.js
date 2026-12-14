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
exports.matchJavaScriptApplicationVersions = void 0;
var comparisonSemantics_js_1 = require("../comparisonSemantics.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var matchTiers = function () { return [
    {
        match: { basis: "exact-content-digest", confidence: "exact" },
        key: contentDigestKey,
    },
    {
        match: { basis: "exact-module-source-digest", confidence: "exact" },
        key: moduleSourceDigestKey,
    },
    {
        match: { basis: "exact-node-identity", confidence: "exact" },
        key: nodeIdentityKey,
    },
    {
        match: { basis: "source-map-identity", confidence: "high" },
        key: sourceMapKey,
    },
    {
        match: { basis: "structural-fingerprint", confidence: "medium" },
        key: structuralFingerprintKey,
    },
    {
        match: { basis: "semantic-key", confidence: "medium" },
        key: semanticKey,
    },
]; };
/** Apply ordered, unique-only matching tiers without fuzzy pairing. */
var matchJavaScriptApplicationVersions = function (leftNodes, rightNodes) {
    var left = new Map(leftNodes.map(function (node) { return [node.node_id, node]; }));
    var right = new Map(rightNodes.map(function (node) { return [node.node_id, node]; }));
    var pairs = [];
    var ambiguousGroups = [];
    for (var _i = 0, _a = matchTiers(); _i < _a.length; _i++) {
        var tier = _a[_i];
        applyTier({ left: left, right: right, pairs: pairs, ambiguousGroups: ambiguousGroups, tier: tier });
    }
    var remainingLeft = sortedNodes(left.values());
    var remainingRight = sortedNodes(right.values());
    var leftCandidates = new Map();
    var rightCandidates = new Map();
    // Later tiers can pair members of an ambiguous group. Expand only survivors,
    // without pairing groups that became unique after those later matches.
    for (var _b = 0, ambiguousGroups_1 = ambiguousGroups; _b < ambiguousGroups_1.length; _b++) {
        var group = ambiguousGroups_1[_b];
        var leftGroup = group.left.filter(function (node) { return left.has(node.node_id); });
        if (leftGroup.length === 0)
            continue;
        var rightGroup = group.right.filter(function (node) { return right.has(node.node_id); });
        if (rightGroup.length === 0)
            continue;
        recordCandidates(leftGroup, rightGroup, leftCandidates, rightCandidates);
    }
    return {
        pairs: pairs.sort(function (a, b) {
            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)("".concat(a.left.node_id, "\0").concat(a.right.node_id), "".concat(b.left.node_id, "\0").concat(b.right.node_id));
        }),
        unmatchedLeft: remainingLeft,
        unmatchedRight: remainingRight,
        candidatesForLeft: sortedCandidates(leftCandidates),
        candidatesForRight: sortedCandidates(rightCandidates),
    };
};
exports.matchJavaScriptApplicationVersions = matchJavaScriptApplicationVersions;
var applyTier = function (context) {
    var _a;
    var leftByKey = nodesByKey(context.left.values(), context.tier.key);
    var rightByKey = nodesByKey(context.right.values(), context.tier.key);
    for (var _i = 0, _b = __spreadArray([], leftByKey.keys(), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints); _i < _b.length; _i++) {
        var key = _b[_i];
        var leftGroup = (_a = leftByKey.get(key)) !== null && _a !== void 0 ? _a : [];
        var rightGroup = rightByKey.get(key);
        if (rightGroup === undefined)
            continue;
        if (leftGroup.length !== 1 || rightGroup.length !== 1) {
            context.ambiguousGroups.push({ left: leftGroup, right: rightGroup });
            continue;
        }
        var leftNode = leftGroup[0];
        var rightNode = rightGroup[0];
        if (leftNode === undefined || rightNode === undefined)
            continue;
        context.pairs.push(__assign({ left: leftNode, right: rightNode }, context.tier.match));
        context.left.delete(leftNode.node_id);
        context.right.delete(rightNode.node_id);
    }
};
var nodesByKey = function (nodes, keyFor) {
    var output = new Map();
    for (var _i = 0, nodes_1 = nodes; _i < nodes_1.length; _i++) {
        var node = nodes_1[_i];
        var key = keyFor(node);
        if (key === null)
            continue;
        var group = output.get(key);
        if (group === undefined)
            output.set(key, [node]);
        else
            group.push(node);
    }
    return output;
};
var recordCandidates = function (left, right, leftCandidates, rightCandidates) {
    var _a, _b;
    for (var _i = 0, left_1 = left; _i < left_1.length; _i++) {
        var leftNode = left_1[_i];
        var candidates = (_a = leftCandidates.get(leftNode.node_id)) !== null && _a !== void 0 ? _a : new Set();
        for (var _c = 0, right_1 = right; _c < right_1.length; _c++) {
            var rightNode = right_1[_c];
            candidates.add(rightNode.node_id);
        }
        leftCandidates.set(leftNode.node_id, candidates);
    }
    for (var _d = 0, right_2 = right; _d < right_2.length; _d++) {
        var rightNode = right_2[_d];
        var candidates = (_b = rightCandidates.get(rightNode.node_id)) !== null && _b !== void 0 ? _b : new Set();
        for (var _e = 0, left_2 = left; _e < left_2.length; _e++) {
            var leftNode = left_2[_e];
            candidates.add(leftNode.node_id);
        }
        rightCandidates.set(rightNode.node_id, candidates);
    }
};
var sortedCandidates = function (candidates) {
    return new Map(__spreadArray([], candidates.entries(), true).map(function (_a) {
        var nodeId = _a[0], values = _a[1];
        return [
            nodeId,
            __spreadArray([], values, true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints),
        ];
    }));
};
var nodeIdentityKey = function (node) {
    return "node\0".concat(node.kind, "\0").concat(node.node_id);
};
var contentDigestKey = function (node) {
    return node.identity.strategy === "content-digest"
        ? "content\0".concat(node.kind, "\0").concat(node.identity.sha256)
        : null;
};
var moduleSourceDigestKey = function (node) {
    if (node.kind !== "javascript-module")
        return null;
    var value = uniqueStringProperty(node, "source_sha256");
    return value === null ? null : "module-source\0".concat(node.kind, "\0").concat(value);
};
var sourceMapKey = function (node) {
    return node.kind === "source-module" &&
        node.identity.strategy === "source-map-original"
        ? "source-map\0".concat((0, comparisonSemantics_js_1.canonicalJson)([node.identity.source_root, node.identity.original_source]))
        : null;
};
var structuralFingerprintKey = function (node) {
    if (node.kind !== "javascript-module")
        return null;
    var digest = uniqueStringProperty(node, "structural_fingerprint_sha256");
    var algorithm = uniqueStringProperty(node, "structural_fingerprint_algorithm");
    return digest === null || algorithm === null
        ? null
        : "structural\0".concat(node.kind, "\0").concat(algorithm, "\0").concat(digest);
};
var semanticKey = function (node) {
    if ([
        "javascript-module",
        "javascript-chunk",
        "runtime-script-instance",
        "unknown",
    ].includes(node.kind))
        return null;
    var properties = firstProperties(node);
    var value = semanticValue(node, properties);
    return value === null ? null : "semantic\0".concat(node.kind, "\0").concat(value);
};
var semanticValue = function (node, properties) {
    var _a, _b, _c, _d, _e, _f;
    if (node.kind === "endpoint") {
        var kind = nonEmptyString(properties.endpoint_kind);
        var value = exactString(properties.value);
        return kind === null || value === null ? null : "".concat(kind, "\0").concat(value);
    }
    if (node.kind === "storage")
        return joined(properties.storage_kind, (_a = properties.name) !== null && _a !== void 0 ? _a : properties.mechanism);
    if (node.kind === "ipc-channel")
        return properties.resolution === "dynamic"
            ? null
            : ((_b = exactString(properties.channel)) !== null && _b !== void 0 ? _b : firstLabel(node));
    if (node.kind === "context-bridge-api")
        return ((_d = (_c = firstLabel(node)) !== null && _c !== void 0 ? _c : exactString(properties.api_key)) !== null && _d !== void 0 ? _d : nonEmptyString(properties.api_name));
    if (node.kind === "native-export")
        return ((_e = joined(properties.specifier, (0, unicodeCodePointOrder_js_1.compositeKey)([
            stringList(properties.requested_members),
            typeof properties.namespace_access === "boolean"
                ? properties.namespace_access
                : null,
            typeof properties.dynamic_member_access === "boolean"
                ? properties.dynamic_member_access
                : null,
        ]))) !== null && _e !== void 0 ? _e : firstLabel(node));
    if ([
        "electron-main",
        "electron-preload",
        "electron-renderer",
        "electron-utility",
    ].includes(node.kind))
        return joined(properties.declared_path, properties.resolved_path);
    if (node.kind === "package")
        return nonEmptyString(properties.name);
    return (_f = canonicalPath(node)) !== null && _f !== void 0 ? _f : nonEmptyString(properties.path);
};
var canonicalPath = function (node) {
    return node.identity.strategy === "canonical-path" ? node.identity.path : null;
};
var firstProperties = function (node) { var _a, _b; return (_b = (_a = node.observations[0]) === null || _a === void 0 ? void 0 : _a.properties) !== null && _b !== void 0 ? _b : {}; };
var firstLabel = function (node) { var _a, _b; return (_b = (_a = node.observations.find(function (_a) {
    var label = _a.label;
    return label !== null;
})) === null || _a === void 0 ? void 0 : _a.label) !== null && _b !== void 0 ? _b : null; };
var uniqueStringProperty = function (node, name) {
    var _a;
    var values = __spreadArray([], new Set(node.observations
        .map(function (_a) {
        var properties = _a.properties;
        return properties[name];
    })
        .filter(function (value) { return typeof value === "string"; })), true);
    return values.length === 1 ? ((_a = values[0]) !== null && _a !== void 0 ? _a : null) : null;
};
var joined = function () {
    var values = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        values[_i] = arguments[_i];
    }
    var strings = values.map(nonEmptyString);
    return strings.some(function (value) { return value === null; }) ? null : (0, unicodeCodePointOrder_js_1.compositeKey)(strings);
};
var nonEmptyString = function (value) {
    return typeof value === "string" && value !== "" ? value : null;
};
/** A literal value such as `ipcMain.handle("")` keeps its exact empty text. */
var exactString = function (value) {
    return typeof value === "string" ? value : null;
};
var stringList = function (value) {
    return Array.isArray(value)
        ? value
            .filter(function (item) { return typeof item === "string"; })
            .sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints)
        : [];
};
var sortedNodes = function (nodes) {
    return __spreadArray([], nodes, true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.node_id, right.node_id);
    });
};
