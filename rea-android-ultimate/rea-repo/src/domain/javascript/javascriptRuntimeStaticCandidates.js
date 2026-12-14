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
exports.staticNodeWithinRuntimeScope = exports.createStaticRuntimeScope = exports.mappedRuntimePaths = exports.collectStaticRuntimeCandidates = void 0;
var node_path_1 = require("node:path");
var artifactIdentity_js_1 = require("../artifactIdentity.js");
var canonicalOrdering_js_1 = require("../canonicalOrdering.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
/** Index statically reconstructed entities that can receive runtime matches. */
var collectStaticRuntimeCandidates = function (layers) {
    return layers
        .flatMap(function (layer) { return candidatesForLayer(layer); })
        .sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.layer.layerId, right.layer.layerId) ||
            (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.node.node_id, right.node.node_id);
    });
};
exports.collectStaticRuntimeCandidates = collectStaticRuntimeCandidates;
/** Translate one already-authorized runtime location into artifact paths. */
var mappedRuntimePaths = function (layer, entity) {
    var paths = [];
    var fileStyle = entity.location.kind === "file"
        ? absoluteFilePathStyle(entity.location.value)
        : null;
    if (entity.location.kind === "file" && layer.result.format === "directory") {
        var path = pathBelowRoot(layer.result.input_path, entity.location.value);
        if (path !== null)
            paths.push({
                path: path,
                fileStyle: fileStyle,
                nativeRelativePath: path,
                artifactPrefix: "",
                basis: "artifact-path",
            });
    }
    for (var _i = 0, _a = layer.runtimeMappings; _i < _a.length; _i++) {
        var mapping = _a[_i];
        var suffix = mapping.kind === "file-root" && entity.location.kind === "file"
            ? pathBelowRoot(mapping.root, entity.location.value)
            : mapping.kind === "url-prefix" && entity.location.kind === "url"
                ? pathBelowUrlPrefix(mapping.prefix, entity.location.value)
                : null;
        if (suffix === null)
            continue;
        var path = safeArtifactPath(mapping.artifact_prefix, suffix);
        if (path === null)
            continue;
        paths.push({
            path: path,
            fileStyle: fileStyle,
            nativeRelativePath: mapping.kind === "file-root" ? suffix : null,
            artifactPrefix: normalizeArtifactPrefix(mapping.artifact_prefix),
            basis: mapping.kind === "file-root"
                ? "operator-file-mapping"
                : "operator-url-mapping",
        });
    }
    return uniqueMappedPaths(paths);
};
exports.mappedRuntimePaths = mappedRuntimePaths;
/** Precompute the artifact prefixes exercised by a bounded runtime set. */
var createStaticRuntimeScope = function (layer, entities) { return ({
    artifactPrefixes: activeArtifactPrefixes(layer, entities),
    pathsByNodeId: indexStaticPaths(layer.graph),
}); };
exports.createStaticRuntimeScope = createStaticRuntimeScope;
/** Whether one static node falls under a mapping exercised by this runtime set. */
var staticNodeWithinRuntimeScope = function (node, scope) {
    var _a;
    return ((_a = scope.pathsByNodeId.get(node.node_id)) !== null && _a !== void 0 ? _a : []).some(function (path) {
        return scope.artifactPrefixes.some(function (prefix) { return pathWithinPrefix(path, prefix); });
    });
};
exports.staticNodeWithinRuntimeScope = staticNodeWithinRuntimeScope;
var candidatesForLayer = function (layer) {
    var graph = layer.graph;
    var pathsByNodeId = indexStaticPaths(graph);
    return graph.nodes.flatMap(function (node) {
        var _a;
        var category = candidateCategory(node);
        if (category === null)
            return [];
        return [
            {
                layer: layer,
                node: node,
                category: category,
                paths: (_a = pathsByNodeId.get(node.node_id)) !== null && _a !== void 0 ? _a : [],
                nativeDeclarationPaths: nativeDeclarationPaths(node),
                digests: candidateDigests(node),
            },
        ];
    });
};
var candidateCategory = function (node) {
    if (node.kind === "electron-renderer")
        return "renderer";
    if (node.kind === "javascript-asset" ||
        (node.kind === "javascript-module" && !isStaticSourceModule(node)))
        return "javascript";
    if (node.kind === "worker")
        return "worker";
    if (node.kind === "service-worker")
        return "service-worker";
    return null;
};
var isStaticSourceModule = function (node) {
    return node.observations.some(function (_a) {
        var properties = _a.properties;
        return properties.semantic_role === "source-module";
    });
};
var indexStaticPaths = function (graph) {
    var nodes = new Map(graph.nodes.map(function (candidate) { return [candidate.node_id, candidate]; }));
    var relatedBySource = new Map();
    for (var _i = 0, _a = graph.edges; _i < _a.length; _i++) {
        var edge = _a[_i];
        if (edge.relation !== "maps_to")
            continue;
        var target = nodes.get(edge.target_node_id);
        if (target === undefined)
            continue;
        var related = relatedBySource.get(edge.source_node_id);
        if (related === undefined)
            relatedBySource.set(edge.source_node_id, [target]);
        else
            related.push(target);
    }
    return new Map(graph.nodes.map(function (node) {
        var _a;
        return [
            node.node_id,
            (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray([], nodePaths(node), true), (usesApplicationFileDeclaration(node)
                ? []
                : ((_a = relatedBySource.get(node.node_id)) !== null && _a !== void 0 ? _a : []).flatMap(nodePaths)), true)),
        ];
    }));
};
var nodePaths = function (node) {
    var paths = [];
    if (node.identity.strategy === "canonical-path")
        paths.push(node.identity.path);
    for (var _i = 0, _a = node.observations; _i < _a.length; _i++) {
        var observation = _a[_i];
        var rawApplicationFile = node.kind === "electron-renderer" &&
            isRawApplicationFileObservation(observation);
        if (typeof observation.properties.path === "string")
            paths.push(observation.properties.path);
        if (rawApplicationFile)
            continue;
        if (typeof observation.properties.resolved_path === "string")
            paths.push(observation.properties.resolved_path);
        var declaration = observation.properties.declared_path;
        if (!hasOwnedArtifactPath(node) &&
            typeof declaration === "string" &&
            !declaration.includes("\\"))
            paths.push(declaration);
        if (observation.evidence.location.available &&
            observation.evidence.location.value.kind === "artifact-path")
            paths.push(observation.evidence.location.value.path);
    }
    return paths
        .map(relativeLogicalPath)
        .filter(function (path) { return path !== null && path !== "artifact-root"; });
};
// Raw filesystem expressions have host syntax only when a captured file location
// establishes that format. Genuinely owned artifact facts take precedence.
var hasOwnedArtifactPath = function (node) {
    return node.identity.strategy === "canonical-path" ||
        node.observations.some(function (_a) {
            var properties = _a.properties;
            return typeof properties.path === "string";
        }) ||
        node.observations.some(function (observation) {
            return !isRawApplicationFileObservation(observation) &&
                typeof observation.properties.resolved_path === "string";
        });
};
// loadFile receives a raw literal here: the syntax producer does not retain
// computed __dirname expressions. Electron resolves this relative to the app
// root, so its source-relative inference is not an owned runtime target.
var isRawApplicationFileObservation = function (observation) {
    return observation.properties.resolution_context === "filesystem-expression" &&
        typeof observation.properties.mechanism === "string" &&
        observation.properties.mechanism.startsWith("call:") &&
        observation.properties.mechanism.endsWith("loadFile");
};
var usesApplicationFileDeclaration = function (node) {
    return node.kind === "electron-renderer" &&
        !hasOwnedArtifactPath(node) &&
        node.observations.some(isRawApplicationFileObservation);
};
var nativeDeclarationPaths = function (node) {
    if (hasOwnedArtifactPath(node))
        return { posix: [], windows: [] };
    var declarations = node.observations.flatMap(function (observation) {
        var properties = observation.properties;
        return properties.resolution_context === "filesystem-expression" &&
            typeof properties.declared_path === "string" &&
            (isRawApplicationFileObservation(observation) ||
                properties.declared_path.includes("\\"))
            ? [
                {
                    path: properties.declared_path,
                    sourcePath: nativeDeclarationSource(observation),
                },
            ]
            : [];
    });
    var normalized = function (windows) {
        var values = declarations.flatMap(function (_a) {
            var path = _a.path, sourcePath = _a.sourcePath;
            if (windows && (node_path_1.win32.isAbsolute(path) || /^[a-z]:/iu.test(path)))
                return [];
            var normalizedPath = relativeLogicalPath(windows ? path.replaceAll("\\", "/") : path);
            return normalizedPath === null
                ? []
                : [{ path: normalizedPath, sourcePath: sourcePath }];
        });
        return __spreadArray([], new Map(values.map(function (value) { return [JSON.stringify(value), value]; })).values(), true).sort(function (left, right) {
            var _a, _b;
            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.path, right.path) ||
                (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)((_a = left.sourcePath) !== null && _a !== void 0 ? _a : "", (_b = right.sourcePath) !== null && _b !== void 0 ? _b : "");
        });
    };
    return { posix: normalized(false), windows: normalized(true) };
};
// A source anchor constrains the selected application namespace; it does not
// supply a module-relative base for the raw filesystem declaration.
var nativeDeclarationSource = function (observation) {
    var location = observation.evidence.location;
    if (!location.available)
        return null;
    var source = location.value.kind === "source-range"
        ? location.value.source
        : location.value.kind === "artifact-path"
            ? location.value.path
            : null;
    return source === null || source === "artifact-root"
        ? null
        : relativeLogicalPath(source);
};
var candidateDigests = function (node) {
    var values = [];
    if (node.kind === "javascript-asset" &&
        node.identity.strategy === "content-digest")
        values.push({
            sha256: node.identity.sha256,
            basis: "content-sha256",
        });
    if (node.kind === "javascript-module")
        for (var _i = 0, _a = node.observations; _i < _a.length; _i++) {
            var observation = _a[_i];
            var digest = observation.properties.source_sha256;
            if (typeof digest === "string" && /^[a-f0-9]{64}$/u.test(digest))
                values.push({ sha256: digest, basis: "module-source-sha256" });
        }
    return __spreadArray([], new Map(values.map(function (value) { return ["".concat(value.basis, ":").concat(value.sha256), value]; })).values(), true);
};
var pathBelowRoot = function (root, value) {
    var rootStyle = absoluteFilePathStyle(root);
    if (rootStyle === null || rootStyle !== absoluteFilePathStyle(value))
        return null;
    var remainder = rootStyle === "windows"
        ? node_path_1.win32.relative(root, value)
        : node_path_1.posix.relative(root, value);
    var portableRemainder = rootStyle === "windows" ? remainder.replaceAll("\\", "/") : remainder;
    if (remainder === "" ||
        (rootStyle === "windows" && node_path_1.win32.isAbsolute(remainder)) ||
        portableRemainder === ".." ||
        portableRemainder.startsWith("../"))
        return null;
    return relativeLogicalPath(portableRemainder);
};
var absoluteFilePathStyle = function (path) {
    if (/^[a-z]:[\\/]/iu.test(path) ||
        /^(?:\\\\|\/\/)[^\\/]+[\\/][^\\/]+(?:[\\/]|$)/u.test(path))
        return "windows";
    return path.startsWith("/") ? "posix" : null;
};
var pathBelowUrlPrefix = function (prefix, value) {
    var base;
    var candidate;
    try {
        base = new URL(prefix);
        candidate = new URL(value);
    }
    catch (cause) {
        // Invalid input is represented by the null return.
        void cause;
        return null;
    }
    if (base.origin !== candidate.origin ||
        !candidate.pathname.startsWith(base.pathname))
        return null;
    try {
        return relativeLogicalPath(decodeURIComponent(candidate.pathname.slice(base.pathname.length)));
    }
    catch (cause) {
        // Undecodable path segments are represented by the null return.
        void cause;
        return null;
    }
};
var activeArtifactPrefixes = function (layer, entities) {
    var prefixes = new Set();
    if (layer.result.format === "directory" &&
        entities.some(function (_a) {
            var location = _a.location;
            return location.kind === "file" &&
                pathBelowRoot(layer.result.input_path, location.value) !== null;
        }))
        prefixes.add("");
    var _loop_1 = function (mapping) {
        if (entities.some(function (_a) {
            var location = _a.location;
            return mapping.kind === "file-root" && location.kind === "file"
                ? pathBelowRoot(mapping.root, location.value) !== null
                : mapping.kind === "url-prefix" && location.kind === "url"
                    ? pathBelowUrlPrefix(mapping.prefix, location.value) !== null
                    : false;
        }))
            prefixes.add(normalizeArtifactPrefix(mapping.artifact_prefix));
    };
    for (var _i = 0, _a = layer.runtimeMappings; _i < _a.length; _i++) {
        var mapping = _a[_i];
        _loop_1(mapping);
    }
    return __spreadArray([], prefixes, true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
};
var normalizeArtifactPrefix = function (prefix) {
    return prefix === "" ? "" : (0, artifactIdentity_js_1.normalizeJoinedLogicalPath)(prefix);
};
var pathWithinPrefix = function (path, prefix) {
    return prefix === "" || path === prefix || path.startsWith("".concat(prefix, "/"));
};
var safeArtifactPath = function (prefix, suffix) {
    return relativeLogicalPath(prefix === "" ? suffix : node_path_1.posix.join(prefix, suffix));
};
var relativeLogicalPath = function (value) {
    // These are artifact names or already parsed runtime paths, not declarations.
    var normalized = (0, artifactIdentity_js_1.normalizeJoinedLogicalPath)(value);
    return normalized !== "" &&
        normalized !== "." &&
        !(0, artifactIdentity_js_1.logicalPathEscapesRoot)(normalized)
        ? normalized
        : null;
};
var uniqueMappedPaths = function (values) {
    return __spreadArray([], new Map(values.map(function (value) { return [
        JSON.stringify([
            value.basis,
            value.path,
            value.fileStyle,
            value.nativeRelativePath,
            value.artifactPrefix,
        ]),
        value,
    ]; })).values(), true).sort(function (left, right) {
        var _a, _b;
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.path, right.path) ||
            (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.basis, right.basis) ||
            (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)((_a = left.nativeRelativePath) !== null && _a !== void 0 ? _a : "", (_b = right.nativeRelativePath) !== null && _b !== void 0 ? _b : "") ||
            (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.artifactPrefix, right.artifactPrefix);
    });
};
