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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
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
exports.parseReferenceSourceEntries = exports.projectReferenceSourceEntryFailure = void 0;
var node_crypto_1 = require("node:crypto");
var node_path_1 = require("node:path");
var artifactIdentity_js_1 = require("../domain/artifactIdentity.js");
var referenceSourcePathIdentity_js_1 = require("../domain/referenceSourcePathIdentity.js");
var referenceSourceClassification_js_1 = require("../domain/referenceSourceClassification.js");
var referenceSourceImportParsing_js_1 = require("../domain/referenceSourceImportParsing.js");
var TypeScriptEmittedSourceCandidates_js_1 = require("./TypeScriptEmittedSourceCandidates.js");
/** Preserve the observed reader failure and add entry-specific recovery guidance. */
var projectReferenceSourceEntryFailure = function (entry) { return "".concat(entry.message, " ").concat(entryRecoveryGuidance(entry)); };
exports.projectReferenceSourceEntryFailure = projectReferenceSourceEntryFailure;
var entryRecoveryGuidance = function (entry) {
    if (entry.code === "cancelled")
        return "This entry was not read because the import was cancelled. Start the import again when ready.";
    if (entry.code === "unsupported")
        return "Exclude this entry or replace it with a regular file.";
    if (entry.kind === "directory")
        return "This directory could not be read. Check its permissions, then try again.";
    if (entry.kind === "symlink")
        return "This symbolic link could not be read safely. Check the link and its permissions, then try again.";
    if (entry.kind === "unknown")
        return "This entry's type could not be determined. Check the parent directory and try again.";
    return "This file could not be read. Check its permissions, then try again.";
};
var hashBytes = function (bytes) {
    return (0, node_crypto_1.createHash)("sha256").update(bytes).digest("hex");
};
var failedEntry = function (entry) {
    var _a;
    var classifications = (0, referenceSourceClassification_js_1.classifyReferenceSourcePath)(entry.path);
    var limitation = (0, exports.projectReferenceSourceEntryFailure)(entry);
    if (entry.kind === "directory")
        return {
            path: entry.path,
            kind: "directory",
            classifications: classifications,
            tree_state: "unreadable",
            limitations: [limitation],
        };
    if (entry.kind === "symlink")
        return {
            path: entry.path,
            kind: "symlink",
            target: null,
            target_state: "unreadable",
            classifications: classifications,
            limitations: [limitation],
        };
    if (entry.kind === "unknown" || entry.kind === "other")
        return {
            path: entry.path,
            kind: "unknown",
            classifications: ["unknown"],
            limitations: [limitation],
        };
    return {
        path: entry.path,
        kind: "file",
        sha256: null,
        size: (_a = entry.size) !== null && _a !== void 0 ? _a : null,
        language: null,
        classifications: entry.kind === "file" ? classifications : ["unknown"],
        content_state: "unreadable",
        limitations: [limitation],
    };
};
/**
 * Read each inventoried `package.json` once. Node selects a non-empty string
 * `main` before a directory index; an unreadable or invalid manifest leaves
 * that selection unknown.
 */
var readPackageMains = function (read) {
    var mains = new Map();
    var manifestPaths = [];
    for (var _i = 0, _a = read.entries; _i < _a.length; _i++) {
        var entry = _a[_i];
        if (node_path_1.posix.basename(entry.path) !== "package.json")
            continue;
        manifestPaths.push(entry.path);
        var directory = node_path_1.posix.dirname(entry.path);
        if (mains.has(directory)) {
            mains.set(directory, { state: "unknown" });
            continue;
        }
        if (entry.status !== "read" || entry.kind !== "file") {
            mains.set(directory, { state: "unknown" });
            continue;
        }
        try {
            var manifest = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(entry.bytes));
            var main = typeof manifest === "object" && manifest !== null
                ? Reflect.get(manifest, "main")
                : undefined;
            mains.set(directory, typeof main === "string" && main !== ""
                ? { state: "declared", main: main }
                : { state: "none" });
        }
        catch (_b) {
            mains.set(directory, { state: "unknown" });
        }
    }
    return {
        mains: mains,
        pathLookup: (0, referenceSourcePathIdentity_js_1.createReferenceSourcePathLookup)(manifestPaths),
    };
};
/**
 * Extension slots in probe order. Within a slot, files precede directory
 * indexes. The CommonJS loader tries `X.json` after `X.js` and before any
 * directory index; ESM and TypeScript require an explicit `.json`.
 */
var RESOLUTION_SUFFIXES = [
    [""],
    [".ts"],
    [".mts"],
    [".cts"],
    [".js"],
    [".mjs"],
    [".cjs"],
    [".tsx"],
    [".jsx"],
];
var REQUIRE_RESOLUTION_SUFFIXES = RESOLUTION_SUFFIXES.map(function (slot) {
    return slot.includes(".js") ? __spreadArray(__spreadArray([], slot, true), [".json"], false) : slot;
});
var NODE_REQUIRE_SUFFIXES = ["", ".js", ".json", ".node"];
var resolutionSuffixes = function (mode) {
    return mode === "source-require" ? REQUIRE_RESOLUTION_SUFFIXES : RESOLUTION_SUFFIXES;
};
var nodeRequireFileCandidates = function (path) {
    return NODE_REQUIRE_SUFFIXES.map(function (suffix) { return "".concat(path).concat(suffix); });
};
var nodeRequireIndexCandidates = function (directory) {
    return NODE_REQUIRE_SUFFIXES.filter(function (suffix) { return suffix !== ""; }).map(function (suffix) {
        return node_path_1.posix.join(directory, "index".concat(suffix));
    });
};
var packageMainForDirectory = function (directory, context) {
    var manifestPath = context.packageManifestPathLookup.resolve(node_path_1.posix.join(directory, "package.json"));
    if (manifestPath !== undefined) {
        var manifestDirectory = node_path_1.posix.dirname(manifestPath);
        var main = context.packageMains.get(manifestDirectory);
        return main === undefined
            ? undefined
            : { directory: manifestDirectory, main: main };
    }
    return context.packageManifestPathLookup.has(node_path_1.posix.join(directory, "package.json"))
        ? { directory: directory, main: { state: "unknown" } }
        : undefined;
};
/** Apply a package main, retaining an existing index as the fallback target. */
var selectPackageMain = function (directory, indexFallback, context, mode) {
    var _a;
    var packageSelection = packageMainForDirectory(directory, context);
    var packageDirectory = (_a = packageSelection === null || packageSelection === void 0 ? void 0 : packageSelection.directory) !== null && _a !== void 0 ? _a : directory;
    var manifest = packageSelection === null || packageSelection === void 0 ? void 0 : packageSelection.main;
    if (manifest === undefined || manifest.state === "none")
        return indexFallback === undefined
            ? { to: directory, resolution: "unresolved" }
            : { to: indexFallback, resolution: "internal" };
    if (manifest.state === "unknown")
        return { to: packageDirectory, resolution: "unresolved" };
    // Node resolves `main` with path.resolve: an absolute main leaves the
    // package, and a trailing separator does not make the entry a directory.
    if (node_path_1.posix.isAbsolute(manifest.main))
        return { to: node_path_1.posix.normalize(manifest.main), resolution: "unresolved" };
    var target = node_path_1.posix
        .normalize(node_path_1.posix.join(packageDirectory, manifest.main))
        .replace(/(?<=.)\/+$/u, "");
    // Node would load a declared entry outside the imported root.
    if ((0, artifactIdentity_js_1.logicalPathEscapesRoot)(target))
        return { to: target, resolution: "unresolved" };
    var slots = resolutionSuffixes(mode);
    var candidates = mode === "runtime-require"
        ? __spreadArray(__spreadArray([], nodeRequireFileCandidates(target), true), nodeRequireIndexCandidates(target), true) : __spreadArray(__spreadArray([], slots.flatMap(function (slot) {
        return slot.map(function (suffix) { return "".concat(target).concat(suffix); });
    }), true), slots
        .flat()
        .filter(function (suffix) { return suffix !== ""; })
        .map(function (suffix) { return node_path_1.posix.join(target, "index".concat(suffix)); }), true);
    var selected = context.lookupPath.resolveCandidates(candidates);
    return selected === undefined
        ? indexFallback === undefined
            ? { to: packageDirectory, resolution: "unresolved" }
            : { to: indexFallback, resolution: "internal" }
        : { to: selected, resolution: "internal" };
};
var resolveInternalSpecifier = function (fromPath, specifier, context, mode) {
    if (node_path_1.posix.isAbsolute(specifier))
        return { to: specifier, resolution: "unresolved" };
    var normalized = node_path_1.posix.normalize(node_path_1.posix.join(node_path_1.posix.dirname(fromPath), specifier));
    if ((0, artifactIdentity_js_1.logicalPathEscapesRoot)(normalized))
        return { to: normalized, resolution: "unresolved" };
    // Preserve directory intent before normalization removes terminal dot segments.
    var directoryReference = specifier.endsWith("/") || [".", ".."].includes(node_path_1.posix.basename(specifier));
    // A directory resolves only to an index with an extension; neither Node nor
    // TypeScript selects an extensionless `index` file.
    var slots = resolutionSuffixes(mode);
    var candidates = mode === "runtime-require"
        ? __spreadArray(__spreadArray([], (directoryReference ? [] : nodeRequireFileCandidates(normalized)), true), nodeRequireIndexCandidates(normalized), true) : slots.flatMap(function (slot) { return __spreadArray(__spreadArray([], (directoryReference
        ? []
        : slot.map(function (suffix) { return "".concat(normalized).concat(suffix); })), true), slot
        .filter(function (suffix) { return suffix !== ""; })
        .map(function (suffix) { return node_path_1.posix.join(normalized, "index".concat(suffix)); }), true); });
    // Retain present runtime files first; substitute only a missing counterpart.
    // Counterparts cover explicit filenames, not directory/index resolution.
    if (!directoryReference)
        candidates.push.apply(candidates, (0, TypeScriptEmittedSourceCandidates_js_1.typescriptEmittedSourceCandidates)(fromPath, normalized).map(function (_a) {
            var path = _a.path;
            return path;
        }));
    var match = context.lookupPath.resolveCandidates(candidates);
    if (match === undefined)
        return packageMainForDirectory(normalized, context) !== undefined
            ? selectPackageMain(normalized, undefined, context, mode)
            : { to: normalized, resolution: "unresolved" };
    var resolvedThroughIndex = node_path_1.posix.basename(match).startsWith("index.") &&
        node_path_1.posix.dirname(match).normalize("NFC") === normalized.normalize("NFC");
    return resolvedThroughIndex
        ? selectPackageMain(node_path_1.posix.dirname(match), match, context, mode)
        : { to: match, resolution: "internal" };
};
var appendFile = function (entry, context, output) {
    var _a;
    var _b;
    var language = (0, referenceSourceClassification_js_1.detectReferenceSourceLanguage)(entry.path);
    var parsed = language === null || !referenceSourceImportParsing_js_1.PARSEABLE_REFERENCE_SOURCE_LANGUAGES.has(language)
        ? undefined
        : (0, referenceSourceImportParsing_js_1.parseReferenceSourceImports)(entry.path, entry.bytes, language);
    output.entries.push({
        path: entry.path,
        kind: "file",
        sha256: hashBytes(entry.bytes),
        size: entry.size,
        language: language,
        classifications: (0, referenceSourceClassification_js_1.classifyReferenceSourcePath)(entry.path),
        content_state: "hashed",
        limitations: __spreadArray([], ((_b = parsed === null || parsed === void 0 ? void 0 : parsed.limitations) !== null && _b !== void 0 ? _b : []), true),
    });
    if (parsed === undefined)
        return;
    for (var _i = 0, _c = parsed.relationships; _i < _c.length; _i++) {
        var relationship = _c[_i];
        var resolutionStrategy = relationship.resolutionStrategy, graphRelationship = __rest(relationship, ["resolutionStrategy"]);
        if (graphRelationship.resolution !== "internal") {
            output.relationships.push(graphRelationship);
            continue;
        }
        var mode = resolutionStrategy === "runtime-require"
            ? "runtime-require"
            : graphRelationship.kind === "requires"
                ? "source-require"
                : "source-import";
        var resolved = resolveInternalSpecifier(graphRelationship.from_path, graphRelationship.to, context, mode);
        output.relationships.push(__assign(__assign({}, graphRelationship), { to: resolved.to, resolution: resolved.resolution }));
    }
    (_a = output.parseFailures).push.apply(_a, parsed.parse_failures);
};
var appendReadEntry = function (entry, context, output) {
    if (entry.kind === "file") {
        appendFile(entry, context, output);
        return;
    }
    var classifications = (0, referenceSourceClassification_js_1.classifyReferenceSourcePath)(entry.path);
    if (entry.kind === "directory") {
        output.entries.push({
            path: entry.path,
            kind: "directory",
            classifications: classifications,
            tree_state: "enumerated",
            limitations: [],
        });
        return;
    }
    output.entries.push({
        path: entry.path,
        kind: "symlink",
        // The reader resolves inventory identities from its root; the persisted
        // graph represents relative symlink targets from the link's directory.
        target: entry.targetState === "internal" ||
            (entry.targetState === "missing" &&
                !(0, referenceSourcePathIdentity_js_1.isPortableAbsoluteReferenceTarget)(entry.target))
            ? node_path_1.posix.relative(node_path_1.posix.dirname(entry.path), entry.target) || "."
            : entry.target,
        target_state: entry.targetState,
        classifications: classifications,
        limitations: [],
    });
};
/** Convert bounded reader observations into graph entries and parsed edges. */
var parseReferenceSourceEntries = function (read, filePaths, signal) {
    var output = {
        entries: [],
        relationships: [],
        parseFailures: [],
        limitations: __spreadArray([], read.limitations, true),
    };
    var packageMainInventory = readPackageMains(read);
    var context = {
        lookupPath: (0, referenceSourcePathIdentity_js_1.createReferenceSourcePathLookup)(filePaths),
        packageMains: packageMainInventory.mains,
        packageManifestPathLookup: packageMainInventory.pathLookup,
    };
    for (var _i = 0, _a = read.entries; _i < _a.length; _i++) {
        var entry = _a[_i];
        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
            break;
        if (entry.status === "failed")
            output.entries.push(failedEntry(entry));
        else
            appendReadEntry(entry, context, output);
    }
    return output;
};
exports.parseReferenceSourceEntries = parseReferenceSourceEntries;
