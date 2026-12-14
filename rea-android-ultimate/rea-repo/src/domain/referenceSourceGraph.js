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
exports.parseHistoricalSourceManifest = exports.createHistoricalSourceManifest = exports.computeHistoricalSourceGraphSha256 = exports.parseHistoricalSourceGraph = exports.createHistoricalSourceGraph = exports.historicalSourceManifests = exports.historicalSourceLanguages = exports.historicalSourceParseFailureKey = exports.historicalSourceGraphSchema = void 0;
var node_path_1 = require("node:path");
var zod_1 = require("zod");
var comparisonSemantics_js_1 = require("./comparisonSemantics.js");
var canonicalDigest_js_1 = require("./canonicalDigest.js");
var referenceSourcePathIdentity_js_1 = require("./referenceSourcePathIdentity.js");
var unicodeCodePointOrder_js_1 = require("./unicodeCodePointOrder.js");
var digests_js_1 = require("./../domain/digests.js");
var digests_js_2 = require("./../domain/digests.js");
var boundedTextSchema = zod_1.z.string().min(1);
var relativePathSchema = zod_1.z
    .string()
    .min(1)
    .refine(function (path) {
    return !path.startsWith("/") &&
        !path.includes("\0") &&
        path
            .split("/")
            .every(function (part) { return part !== "" && part !== "." && part !== ".."; });
}, "Expected a normalized relative POSIX path without traversal");
var classificationSchema = zod_1.z.enum([
    "source",
    "test",
    "config",
    "manifest",
    "generated",
    "vendor",
    "documentation",
    "unknown",
]);
var entryBaseShape = {
    path: relativePathSchema,
    classifications: zod_1.z.array(classificationSchema).min(1),
    limitations: zod_1.z.array(boundedTextSchema),
};
var sourceFileBaseShape = __assign(__assign({}, entryBaseShape), { kind: zod_1.z.literal("file"), language: zod_1.z.string().min(1).nullable() });
var sourceFileSchema = zod_1.z.union([
    zod_1.z.strictObject(__assign(__assign({}, sourceFileBaseShape), { sha256: digests_js_1.digestSchema, size: zod_1.z.number().int().min(0).max(Number.MAX_SAFE_INTEGER), content_state: zod_1.z.literal("hashed") })),
    zod_1.z.strictObject(__assign(__assign({}, sourceFileBaseShape), { sha256: zod_1.z.null(), size: zod_1.z.number().int().min(0).max(Number.MAX_SAFE_INTEGER).nullable(), content_state: zod_1.z.enum([
            "redacted-secret",
            "excluded",
            "unreadable",
            "unknown",
        ]) })),
]);
var sourceDirectorySchema = zod_1.z.strictObject(__assign(__assign({}, entryBaseShape), { kind: zod_1.z.literal("directory"), tree_state: zod_1.z.enum([
        "enumerated",
        "partial",
        "excluded",
        "unreadable",
        "unknown",
    ]) }));
var symlinkTargetSchema = zod_1.z
    .string()
    .min(1)
    .refine(function (target) {
    return !target.includes("\0") &&
        ((0, referenceSourcePathIdentity_js_1.isPortableAbsoluteReferenceTarget)(target) ||
            (!target.startsWith("/") && node_path_1.posix.normalize(target) === target));
}, "Expected a normalized POSIX symlink target");
var sourceSymlinkSchema = zod_1.z.union([
    zod_1.z.strictObject(__assign(__assign({}, entryBaseShape), { kind: zod_1.z.literal("symlink"), target: symlinkTargetSchema, target_state: zod_1.z.enum(["internal", "external", "missing"]) })),
    zod_1.z.strictObject(__assign(__assign({}, entryBaseShape), { kind: zod_1.z.literal("symlink"), target: zod_1.z.null(), target_state: zod_1.z.enum(["unreadable", "unknown"]) })),
]);
var sourceEntrySchema = zod_1.z.union([
    sourceFileSchema,
    sourceDirectorySchema,
    sourceSymlinkSchema,
    zod_1.z.strictObject(__assign(__assign({}, entryBaseShape), { kind: zod_1.z.literal("unknown") })),
]);
var sourceRelationshipSchema = zod_1.z.strictObject({
    from_path: relativePathSchema,
    to: zod_1.z.string().min(1),
    kind: zod_1.z.enum(["imports", "requires", "references", "declares-module"]),
    resolution: zod_1.z.enum(["internal", "external", "unresolved", "unknown"]),
    parse_state: zod_1.z.enum(["parsed", "partial", "unknown"]),
});
var parseFailureSchema = zod_1.z.strictObject({
    path: relativePathSchema,
    parser: zod_1.z.string().min(1),
    reason: boundedTextSchema,
});
var exclusionSchema = zod_1.z.discriminatedUnion("reason", [
    zod_1.z.strictObject({
        path: relativePathSchema,
        entry_kind: zod_1.z
            .enum(["file", "directory", "symlink", "other", "unknown"])
            .exactOptional(),
        reason: zod_1.z.enum([
            "configured-secret",
            "project-ignored",
            "default-ignored",
            "caller-excluded",
        ]),
        pattern: boundedTextSchema,
    }),
    zod_1.z.strictObject({
        path: relativePathSchema,
        entry_kind: zod_1.z
            .enum(["file", "directory", "symlink", "other", "unknown"])
            .exactOptional(),
        reason: zod_1.z.enum(["symlink-escape", "unreadable"]),
    }),
]);
var vcsSchema = zod_1.z
    .discriminatedUnion("kind", [
    zod_1.z.strictObject({
        kind: zod_1.z.literal("git"),
        head: zod_1.z.string().regex(/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/u),
        dirty: zod_1.z.boolean().nullable(),
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("none"),
        head: zod_1.z.null(),
        dirty: zod_1.z.null(),
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("unknown"),
        head: zod_1.z.null(),
        dirty: zod_1.z.null(),
    }),
])
    .nullable();
var graphShape = {
    schema: zod_1.z.literal("HistoricalSourceGraph"),
    authority: zod_1.z.literal("historical-reference"),
    root_alias: zod_1.z.literal("$REFERENCE_ROOT"),
    root_sha256: digests_js_1.digestSchema,
    inventory_state: zod_1.z.enum(["complete", "partial", "unknown"]),
    entries: zod_1.z.array(sourceEntrySchema),
    relationships: zod_1.z.array(sourceRelationshipSchema),
    parse_failures: zod_1.z.array(parseFailureSchema),
    exclusions: zod_1.z.array(exclusionSchema),
    languages: zod_1.z.array(zod_1.z.string().min(1)),
    manifests: zod_1.z.array(relativePathSchema),
    vcs: vcsSchema,
    provenance: zod_1.z.strictObject({
        importer: zod_1.z.string().min(1),
        importer_version: zod_1.z.string().min(1).nullable(),
        caller: zod_1.z
            .string()
            .min(1)
            .regex(/^[\w .:@\x2f+\x2d]+$/u),
    }),
    limitations: zod_1.z.array(boundedTextSchema),
};
var historicalSourceGraphStructureSchema = zod_1.z
    .strictObject(graphShape)
    .superRefine(checkGraphInvariants);
exports.historicalSourceGraphSchema = historicalSourceGraphStructureSchema.superRefine(function (graph, context) {
    if (computeRootSha256(graph.entries, graph.exclusions) !== graph.root_sha256)
        context.addIssue({
            code: "custom",
            message: "Historical source root commitment does not match entries",
            path: ["root_sha256"],
        });
});
var historicalSourceGraphInputSchema = zod_1.z.strictObject(__assign(__assign({}, graphShape), { root_sha256: zod_1.z.never().optional() }));
var historicalSourceManifestBaseSchema = zod_1.z.strictObject({
    schema: zod_1.z.literal("HistoricalSourceManifest"),
    authority: zod_1.z.literal("historical-reference"),
    manifest_id: (0, digests_js_2.prefixedDigestSchema)("hsm"),
    graph_sha256: digests_js_1.digestSchema,
    root_sha256: digests_js_1.digestSchema,
    inventory_state: zod_1.z.enum(["complete", "partial", "unknown"]),
    entry_count: zod_1.z.number().int().min(0).max(Number.MAX_SAFE_INTEGER),
    relationship_count: zod_1.z.number().int().min(0).max(Number.MAX_SAFE_INTEGER),
});
/** Stable identity used to sort and deduplicate source parse failures. */
var historicalSourceParseFailureKey = function (failure) { return "".concat(failure.path, "\0").concat(failure.parser, "\0").concat(failure.reason); };
exports.historicalSourceParseFailureKey = historicalSourceParseFailureKey;
var relationshipKey = function (relationship) {
    return "".concat(relationship.from_path, "\0").concat(relationship.to, "\0").concat(relationship.kind, "\0").concat(relationship.resolution, "\0").concat(relationship.parse_state);
};
var checkSortedUnique = function (values, field, context) {
    var _a, _b;
    for (var index = 1; index < values.length; index += 1)
        if ((0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)((_a = values[index - 1]) !== null && _a !== void 0 ? _a : "", (_b = values[index]) !== null && _b !== void 0 ? _b : "") >=
            0) {
            context.addIssue({
                code: "custom",
                message: "".concat(field, " must be sorted and unique by Unicode code point"),
                path: [field, index],
            });
            return;
        }
};
/** Derive the canonical language index from inventoried source files. */
var historicalSourceLanguages = function (entries) {
    return __spreadArray([], new Set(entries.flatMap(function (entry) {
        return entry.kind === "file" && entry.language !== null
            ? [entry.language]
            : [];
    })), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
};
exports.historicalSourceLanguages = historicalSourceLanguages;
/** Derive the canonical manifest path index from inventoried source files. */
var historicalSourceManifests = function (entries) {
    return entries
        .flatMap(function (entry) {
        return entry.kind === "file" && entry.classifications.includes("manifest")
            ? [entry.path]
            : [];
    })
        .sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
};
exports.historicalSourceManifests = historicalSourceManifests;
var checkRelationships = function (graph, paths, context) {
    var files = new Set(graph.entries.flatMap(function (entry) {
        return entry.kind === "file" ? [entry.path] : [];
    }));
    for (var _i = 0, _a = graph.relationships.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], index = _b[0], relationship = _b[1];
        if (!files.has(relationship.from_path))
            context.addIssue({
                code: "custom",
                message: "Relationship source must name an inventoried file",
                path: ["relationships", index, "from_path"],
            });
        if (relationship.resolution !== "internal")
            continue;
        var parsed = relativePathSchema.safeParse(relationship.to);
        if (!parsed.success || !paths.has(parsed.data))
            context.addIssue({
                code: "custom",
                message: "Internal relationship target must be normalized and inventoried",
                path: ["relationships", index, "to"],
            });
    }
};
var checkSymlinks = function (graph, paths, context) {
    var _a;
    var lookupPath = (0, referenceSourcePathIdentity_js_1.createReferenceSourcePathLookup)(paths);
    var excludedPaths = (0, referenceSourcePathIdentity_js_1.createReferenceSourcePathLookup)(graph.exclusions.map(function (_a) {
        var path = _a.path;
        return path;
    }));
    var excludedKinds = new Map();
    for (var _i = 0, _b = graph.exclusions; _i < _b.length; _i++) {
        var _c = _b[_i], path = _c.path, entry_kind = _c.entry_kind;
        var kinds = (_a = excludedKinds.get(path)) !== null && _a !== void 0 ? _a : new Set();
        kinds.add(entry_kind);
        excludedKinds.set(path, kinds);
    }
    for (var _d = 0, _e = graph.entries.entries(); _d < _e.length; _d++) {
        var _f = _e[_d], index = _f[0], entry = _f[1];
        if (entry.kind !== "symlink")
            continue;
        if (entry.target === null)
            continue;
        var resolved = node_path_1.posix.normalize(node_path_1.posix.join(node_path_1.posix.dirname(entry.path), entry.target));
        var escapesRoot = resolved.startsWith("../") || resolved === "..";
        // The root is implicit; every other internal target needs an exact or
        // uniquely Unicode-equivalent recorded inventory identity.
        var inventoried = resolved === "." || lookupPath.resolve(resolved) !== undefined;
        var exactExcluded = excludedPaths.resolve(resolved);
        var excluded = exactExcluded !== undefined;
        for (var candidate = node_path_1.posix.dirname(resolved); candidate !== "." && candidate !== "/"; candidate = node_path_1.posix.dirname(candidate)) {
            var excludedAncestor = excludedPaths.resolve(candidate);
            if (excludedAncestor === undefined)
                continue;
            var kinds = excludedKinds.get(excludedAncestor);
            if ((kinds === null || kinds === void 0 ? void 0 : kinds.size) !== 1 || !kinds.has("directory")) {
                excluded = false;
                break;
            }
            excluded = true;
        }
        var ownedRelativeTarget = !entry.target.startsWith("/") && !escapesRoot && inventoried;
        var absolute = (0, referenceSourcePathIdentity_js_1.isPortableAbsoluteReferenceTarget)(entry.target) &&
            !(entry.target_state === "internal" && ownedRelativeTarget);
        if ((entry.target_state === "external" && !absolute) ||
            (entry.target_state === "internal" && absolute))
            context.addIssue({
                code: "custom",
                message: "Symlink target path does not match its target state",
                path: ["entries", index, "target"],
            });
        if (entry.target_state !== "internal")
            continue;
        if (escapesRoot || (!inventoried && !excluded))
            context.addIssue({
                code: "custom",
                message: "Internal symlink target must resolve to an inventoried entry or a recorded exclusion",
                path: ["entries", index, "target"],
            });
    }
};
var checkCompleteInventory = function (graph, context) {
    if (graph.inventory_state !== "complete")
        return;
    var partialEntry = graph.entries.some(function (entry) {
        return entry.limitations.length > 0 ||
            (entry.kind === "file" && entry.content_state !== "hashed") ||
            (entry.kind === "directory" && entry.tree_state !== "enumerated") ||
            (entry.kind === "symlink" && entry.target_state !== "internal") ||
            entry.kind === "unknown";
    });
    var partialRelationship = graph.relationships.some(function (_a) {
        var parse_state = _a.parse_state, resolution = _a.resolution;
        return parse_state !== "parsed" ||
            ["unresolved", "unknown"].includes(resolution);
    });
    if (!partialEntry &&
        !partialRelationship &&
        graph.parse_failures.length === 0 &&
        graph.exclusions.length === 0 &&
        graph.limitations.length === 0)
        return;
    context.addIssue({
        code: "custom",
        message: "Complete inventory cannot contain partial states, exclusions, failures, or limitations",
        path: ["inventory_state"],
    });
};
function checkGraphInvariants(graph, context) {
    checkSortedUnique(graph.entries.map(function (_a) {
        var path = _a.path;
        return path;
    }), "entries", context);
    for (var _i = 0, _a = graph.entries.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], index = _b[0], entry = _b[1];
        checkSortedUnique(entry.classifications, "entries.".concat(index, ".classifications"), context);
    }
    checkSortedUnique(graph.languages, "languages", context);
    checkSortedUnique(graph.manifests, "manifests", context);
    checkSortedUnique(graph.relationships.map(relationshipKey), "relationships", context);
    checkSortedUnique(graph.parse_failures.map(exports.historicalSourceParseFailureKey), "parse_failures", context);
    checkSortedUnique(graph.exclusions.map(function (exclusion) {
        return "".concat(exclusion.path, "\0").concat(exclusion.reason, "\0").concat("pattern" in exclusion ? exclusion.pattern : "");
    }), "exclusions", context);
    if ((0, comparisonSemantics_js_1.canonicalJson)(graph.languages, "Reference source graph") !==
        (0, comparisonSemantics_js_1.canonicalJson)((0, exports.historicalSourceLanguages)(graph.entries), "Reference source graph"))
        context.addIssue({
            code: "custom",
            message: "languages must be derived from file entries",
            path: ["languages"],
        });
    if ((0, comparisonSemantics_js_1.canonicalJson)(graph.manifests, "Reference source graph") !==
        (0, comparisonSemantics_js_1.canonicalJson)((0, exports.historicalSourceManifests)(graph.entries), "Reference source graph"))
        context.addIssue({
            code: "custom",
            message: "manifests must be derived from classified file entries",
            path: ["manifests"],
        });
    var paths = new Set(graph.entries.map(function (_a) {
        var path = _a.path;
        return path;
    }));
    checkRelationships(graph, paths, context);
    checkSymlinks(graph, paths, context);
    checkCompleteInventory(graph, context);
}
var rootCommitment = function (entries, exclusions) { return ({
    entries: entries.map(function (entry) {
        switch (entry.kind) {
            case "file":
                return {
                    kind: entry.kind,
                    path: entry.path,
                    sha256: entry.sha256,
                    size: entry.size,
                    content_state: entry.content_state,
                };
            case "directory":
                return {
                    kind: entry.kind,
                    path: entry.path,
                    tree_state: entry.tree_state,
                };
            case "symlink":
                return {
                    kind: entry.kind,
                    path: entry.path,
                    target: entry.target,
                    target_state: entry.target_state,
                };
            case "unknown":
                return {
                    kind: entry.kind,
                    path: entry.path,
                };
        }
    }),
    exclusions: exclusions,
}); };
var computeRootSha256 = function (entries, exclusions) {
    return (0, canonicalDigest_js_1.digestCanonicalValue)(rootCommitment(entries, exclusions), "Reference source graph");
};
/** Build and internally commit a normalized historical source graph. */
var createHistoricalSourceGraph = function (input) {
    var parsed = historicalSourceGraphInputSchema.parse(input);
    return exports.historicalSourceGraphSchema.parse(__assign(__assign({}, parsed), { root_sha256: computeRootSha256(parsed.entries, parsed.exclusions) }));
};
exports.createHistoricalSourceGraph = createHistoricalSourceGraph;
/** Parse a graph and reject stale or caller-invented root commitments. */
var parseHistoricalSourceGraph = function (input) { return exports.historicalSourceGraphSchema.parse(input); };
exports.parseHistoricalSourceGraph = parseHistoricalSourceGraph;
/** Compute a deterministic graph commitment containing no absolute root path. */
var computeHistoricalSourceGraphSha256 = function (input) {
    return (0, canonicalDigest_js_1.digestCanonicalValue)((0, exports.parseHistoricalSourceGraph)(input), "Reference source graph");
};
exports.computeHistoricalSourceGraphSha256 = computeHistoricalSourceGraphSha256;
/** Build a deterministic, relocation-independent manifest for a source graph. */
var createHistoricalSourceManifest = function (input) {
    var graph = (0, exports.parseHistoricalSourceGraph)(input);
    var semantic = {
        schema: "HistoricalSourceManifest",
        authority: "historical-reference",
        graph_sha256: (0, exports.computeHistoricalSourceGraphSha256)(graph),
        root_sha256: graph.root_sha256,
        inventory_state: graph.inventory_state,
        entry_count: graph.entries.length,
        relationship_count: graph.relationships.length,
    };
    return historicalSourceManifestBaseSchema.parse(__assign(__assign({}, semantic), { manifest_id: "hsm_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(semantic, "Reference source graph")) }));
};
exports.createHistoricalSourceManifest = createHistoricalSourceManifest;
/** Parse and verify a historical source manifest's semantic identifier. */
var parseHistoricalSourceManifest = function (input) {
    var manifest = historicalSourceManifestBaseSchema.parse(input);
    var manifestId = manifest.manifest_id, semantic = __rest(manifest, ["manifest_id"]);
    if ("hsm_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(semantic, "Reference source graph")) !==
        manifestId)
        throw new TypeError("Historical source manifest identifier does not match");
    return manifest;
};
exports.parseHistoricalSourceManifest = parseHistoricalSourceManifest;
