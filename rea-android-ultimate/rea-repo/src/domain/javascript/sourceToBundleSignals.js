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
exports.scoreSourceToBundleCandidate = exports.candidateHasDigest = exports.candidateIdsForSource = exports.buildSourceToBundleCandidateIndex = exports.historicalSourceFiles = exports.sourceBearingNodes = void 0;
var node_path_1 = require("node:path");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var sourceToBundleComparisonSchemas_js_1 = require("./sourceToBundleComparisonSchemas.js");
var digests_js_1 = require("../digests.js");
var RELEVANT_NODE_KINDS = new Set([
    // Non-JavaScript source files such as JSON are projected as artifacts.
    // Their content digests and paths still identify historical source files.
    "artifact",
    "javascript-asset",
    "javascript-module",
    "source-module",
]);
var PATH_PROPERTIES = [
    "path",
    "source",
    "original_source",
    "module_path",
    "resolved_path",
    "declared_path",
];
var signalWeight = function (kind) {
    var entry = sourceToBundleComparisonSchemas_js_1.SOURCE_TO_BUNDLE_SIGNAL_WEIGHTS.find(function (_a) {
        var signal = _a[0];
        return signal === kind;
    });
    if (entry === undefined)
        throw new TypeError("Missing source-to-bundle signal weight: ".concat(kind));
    return entry[1];
};
/** Keep source-bearing application nodes in stable identifier order. */
var sourceBearingNodes = function (nodes) {
    return nodes
        .filter(function (_a) {
        var kind = _a.kind;
        return RELEVANT_NODE_KINDS.has(kind);
    })
        .sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.node_id, right.node_id);
    });
};
exports.sourceBearingNodes = sourceBearingNodes;
/** Keep historical source files in stable path order. */
var historicalSourceFiles = function (graph) {
    return graph.entries
        .filter(function (entry) {
        return entry.kind === "file" && entry.classifications.includes("source");
    })
        .sort(function (left, right) { return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.path, right.path); });
};
exports.historicalSourceFiles = historicalSourceFiles;
/** Build deterministic candidate indices without assigning fuzzy matches. */
var buildSourceToBundleCandidateIndex = function (nodes) {
    var projections = nodes.map(projectCurrentNode);
    var byDigest = new Map();
    var byPathSuffix = new Map();
    var byBasename = new Map();
    for (var _i = 0, projections_1 = projections; _i < projections_1.length; _i++) {
        var projection = projections_1[_i];
        for (var _a = 0, _b = projection.digests; _a < _b.length; _a++) {
            var digest = _b[_a];
            addIndexValue(byDigest, digest, projection.node.node_id);
        }
        for (var _c = 0, _d = projection.paths; _c < _d.length; _c++) {
            var path = _d[_c];
            for (var _e = 0, _f = path.allowSuffix
                ? pathSuffixes(path.value)
                : [path.value]; _e < _f.length; _e++) {
                var suffix = _f[_e];
                addIndexValue(byPathSuffix, suffix, projection.node.node_id);
                var canonical = suffix.normalize("NFC");
                if (canonical !== suffix)
                    addIndexValue(byPathSuffix, canonical, projection.node.node_id);
            }
            addIndexValue(byBasename, node_path_1.posix.basename(path.value), projection.node.node_id);
        }
    }
    return {
        nodes: new Map(projections.map(function (projection) { return [projection.node.node_id, projection]; })),
        byDigest: byDigest,
        byPathSuffix: byPathSuffix,
        byBasename: byBasename,
    };
};
exports.buildSourceToBundleCandidateIndex = buildSourceToBundleCandidateIndex;
/** Candidate identifiers ordered by strongest available signal, then ID. */
var candidateIdsForSource = function (source, index) {
    var canonicalPath = source.path.normalize("NFC");
    var groups = [
        source.sha256 === null ? undefined : index.byDigest.get(source.sha256),
        index.byPathSuffix.get(source.path),
        canonicalPath === source.path
            ? undefined
            : index.byPathSuffix.get(canonicalPath),
        index.byBasename.get(node_path_1.posix.basename(source.path)),
    ];
    var seen = new Set();
    var output = [];
    for (var _i = 0, groups_1 = groups; _i < groups_1.length; _i++) {
        var group = groups_1[_i];
        if (group === undefined)
            continue;
        for (var _a = 0, _b = __spreadArray([], group, true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints); _a < _b.length; _a++) {
            var nodeId = _b[_a];
            if (seen.has(nodeId))
                continue;
            seen.add(nodeId);
            output.push(nodeId);
        }
    }
    return output;
};
exports.candidateIdsForSource = candidateIdsForSource;
/** Whether an indexed candidate carries any content digest to compare. */
var candidateHasDigest = function (index, nodeId) { var _a, _b; return ((_b = (_a = index.nodes.get(nodeId)) === null || _a === void 0 ? void 0 : _a.digests.size) !== null && _b !== void 0 ? _b : 0) > 0; };
exports.candidateHasDigest = candidateHasDigest;
/** Score one indexed candidate from explicit, caller-visible signals. */
var scoreSourceToBundleCandidate = function (source, nodeId, index) {
    var projection = index.nodes.get(nodeId);
    if (projection === undefined)
        return null;
    var signals = candidateSignals(source, projection);
    var score = signals.reduce(function (total, signal) { return total + signal.weight; }, 0);
    if (score < 20)
        return null;
    return {
        current_node_id: projection.node.node_id,
        current_node_kind: projection.node.kind,
        score: score,
        confidence: candidateConfidence(signals),
        signals: signals,
    };
};
exports.scoreSourceToBundleCandidate = scoreSourceToBundleCandidate;
var projectCurrentNode = function (node) {
    var _a;
    var digests = new Set();
    var paths = [];
    if (node.identity.strategy === "content-digest")
        digests.add(node.identity.sha256);
    if (node.identity.strategy === "source-map-original") {
        if (node.identity.source_sha256 !== null)
            digests.add(node.identity.source_sha256);
    }
    if (node.identity.strategy === "canonical-path")
        addPath(paths, "canonical-path", node.identity.path, "artifact");
    for (var _i = 0, _b = node.observations; _i < _b.length; _i++) {
        var observation = _b[_i];
        if (node.identity.strategy === "source-map-original") {
            var resolution = (_a = observation.source_map_reference) === null || _a === void 0 ? void 0 : _a.resolution;
            if (resolution !== undefined && resolution.kind !== "unresolved")
                paths.push({
                    kind: "source-map-original",
                    value: resolution.path,
                    allowSuffix: resolution.kind === "suffix",
                });
        }
        else {
            var sourceDigest = observation.properties.source_sha256;
            if (typeof sourceDigest === "string" && (0, digests_js_1.isDigest)(sourceDigest))
                digests.add(sourceDigest);
            for (var _c = 0, PATH_PROPERTIES_1 = PATH_PROPERTIES; _c < PATH_PROPERTIES_1.length; _c++) {
                var key = PATH_PROPERTIES_1[_c];
                // A resolved declaration already has an owning artifact-path fact.
                if (key === "declared_path" &&
                    typeof observation.properties.resolved_path === "string")
                    continue;
                addJsonPath(paths, observation.properties[key], key === "resolved_path" ||
                    ((key === "path" || key === "module_path") &&
                        !(typeof observation.properties[key] === "string" &&
                            SCHEME_URL.test(observation.properties[key])))
                    ? "artifact"
                    : "reference");
            }
        }
    }
    return {
        node: node,
        digests: digests,
        paths: uniquePaths(paths),
    };
};
var candidateSignals = function (source, current) {
    var signals = [];
    if (source.sha256 !== null && current.digests.has(source.sha256))
        signals.push(signal("exact-source-digest", source.sha256, [source.sha256]));
    var sourceMapPaths = matchingPaths(source.path, current.paths.filter(function (_a) {
        var kind = _a.kind;
        return kind === "source-map-original";
    }));
    if (sourceMapPaths.length > 0)
        signals.push(signal("source-map-original-path", source.path, sourceMapPaths));
    var unicodeEquivalentPaths = matchingUnicodePaths(source.path, current.paths);
    if (unicodeEquivalentPaths.length > 0)
        signals.push(signal("unicode-equivalent-path", source.path, unicodeEquivalentPaths));
    var otherPaths = current.paths.filter(function (_a) {
        var kind = _a.kind;
        return kind !== "source-map-original";
    });
    var exactPaths = otherPaths
        .filter(function (_a) {
        var value = _a.value;
        return value === source.path;
    })
        .map(function (_a) {
        var value = _a.value;
        return value;
    });
    if (exactPaths.length > 0)
        signals.push(signal("current-path-exact", source.path, exactPaths));
    var suffixPaths = otherPaths
        .filter(function (_a) {
        var value = _a.value, allowSuffix = _a.allowSuffix;
        return allowSuffix &&
            value !== source.path &&
            value.endsWith("/".concat(source.path));
    })
        .map(function (_a) {
        var value = _a.value;
        return value;
    });
    if (suffixPaths.length > 0)
        signals.push(signal("current-path-suffix", source.path, suffixPaths));
    var basename = node_path_1.posix.basename(source.path);
    var basenamePaths = current.paths
        .filter(function (_a) {
        var value = _a.value;
        return node_path_1.posix.basename(value) === basename;
    })
        .map(function (_a) {
        var value = _a.value;
        return value;
    });
    if (basenamePaths.length > 0)
        signals.push(signal("basename-match", basename, basenamePaths));
    var extension = node_path_1.posix.extname(source.path).toLowerCase();
    var extensionPaths = current.paths
        .filter(function (_a) {
        var value = _a.value;
        return node_path_1.posix.extname(value).toLowerCase() === extension;
    })
        .map(function (_a) {
        var value = _a.value;
        return value;
    });
    if (extension !== "" && extensionPaths.length > 0)
        signals.push(signal("language-extension", extension, extensionPaths));
    return signals;
};
var signal = function (kind, sourceValue, currentValues) { return ({
    kind: kind,
    weight: signalWeight(kind),
    source_value: sourceValue,
    current_values: __spreadArray([], new Set(currentValues), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints),
}); };
var candidateConfidence = function (signals) {
    var kinds = new Set(signals.map(function (_a) {
        var kind = _a.kind;
        return kind;
    }));
    if (kinds.has("exact-source-digest"))
        return "exact";
    if (kinds.has("source-map-original-path") || kinds.has("current-path-exact"))
        return "high";
    return kinds.has("current-path-suffix") ? "medium" : "low";
};
var matchingPaths = function (sourcePath, currentPaths) {
    return currentPaths
        .filter(function (_a) {
        var value = _a.value, allowSuffix = _a.allowSuffix;
        return value === sourcePath ||
            (allowSuffix && value.endsWith("/".concat(sourcePath)));
    })
        .map(function (_a) {
        var value = _a.value;
        return value;
    });
};
var matchingUnicodePaths = function (sourcePath, currentPaths) {
    var canonicalSource = sourcePath.normalize("NFC");
    return currentPaths
        .filter(function (_a) {
        var value = _a.value, allowSuffix = _a.allowSuffix;
        if (value === sourcePath ||
            (allowSuffix && value.endsWith("/".concat(sourcePath))))
            return false;
        var canonicalValue = value.normalize("NFC");
        return (canonicalValue === canonicalSource ||
            (allowSuffix && canonicalValue.endsWith("/".concat(canonicalSource))));
    })
        .map(function (_a) {
        var value = _a.value;
        return value;
    });
};
var addJsonPath = function (paths, value, format) {
    if (typeof value === "string")
        addPath(paths, "observation-path", value, format);
};
var addPath = function (paths, kind, raw, format) {
    var value = normalizeCurrentPath(raw, format);
    if (value !== null)
        paths.push({ kind: kind, value: value, allowSuffix: true });
};
var SCHEME_URL = /^[a-z][a-z0-9+.-]*:\/\//iu;
var SCHEME_URL_PREFIX = /^[a-z][a-z0-9+.-]*:\/\/+/iu;
var normalizeCurrentPath = function (raw, format) {
    var _a;
    var withoutQuery = format === "reference" && SCHEME_URL.test(raw)
        ? ((_a = raw.split(/[?#]/u, 1)[0]) !== null && _a !== void 0 ? _a : "")
        : raw;
    var portable = format === "artifact"
        ? withoutQuery
        : withoutQuery.replace(SCHEME_URL_PREFIX, "").replaceAll("\\", "/");
    var parts = [];
    for (var _i = 0, _b = portable.split("/"); _i < _b.length; _i++) {
        var part = _b[_i];
        if (part === "" || part === ".")
            continue;
        if (part === "..") {
            if (parts.length === 0)
                return null;
            parts.pop();
        }
        else
            parts.push(part);
    }
    if (parts.length === 0)
        return null;
    return parts.join("/");
};
var uniquePaths = function (paths) {
    return __spreadArray([], new Map(paths.map(function (path) { return [
        (0, unicodeCodePointOrder_js_1.compositeKey)([path.kind, path.value, String(path.allowSuffix)]),
        path,
    ]; })).values(), true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)((0, unicodeCodePointOrder_js_1.compositeKey)([left.kind, left.value]), (0, unicodeCodePointOrder_js_1.compositeKey)([right.kind, right.value]));
    });
};
var pathSuffixes = function (path) {
    var parts = path.split("/");
    return parts.map(function (_, index) { return parts.slice(index).join("/"); });
};
var addIndexValue = function (index, key, nodeId) {
    var _a;
    var values = (_a = index.get(key)) !== null && _a !== void 0 ? _a : new Set();
    values.add(nodeId);
    index.set(key, values);
};
