"use strict";
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _ArtifactPathRegistry_root;
Object.defineProperty(exports, "__esModule", { value: true });
exports.destinationCaseCollisionMessage = exports.annotateEnglishUnicodeCaseCollisions = exports.ArtifactPathRegistry = exports.normalizeArtifactPath = exports.DESTINATION_CASE_COLLISION_PREFIX = exports.ENGLISH_UNICODE_CASE_INVENTORY_LIMITATION = void 0;
var node_path_1 = require("node:path");
var artifactIdentity_js_1 = require("../domain/artifactIdentity.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
var ArtifactReader_js_1 = require("./ArtifactReader.js");
var DRIVE_PREFIX = /^[A-Za-z]:/u;
/**
 * English Unicode case folding used only to describe logical names a
 * case-insensitive destination might collapse. It is not a filesystem case table.
 */
var ENGLISH_UNICODE_CASE_NOTE = "This comparison is not a filesystem observation.";
/** Inventory limitation when logical names collide under English Unicode case folding. */
exports.ENGLISH_UNICODE_CASE_INVENTORY_LIMITATION = "Logical archive names collide under English (en-US) Unicode case folding; a case-insensitive destination cannot store both spellings. ".concat(ENGLISH_UNICODE_CASE_NOTE);
/** User-facing prefix for a destination that cannot keep two logical spellings. */
exports.DESTINATION_CASE_COLLISION_PREFIX = "Destination filesystem cannot store both ";
/** Normalize slash-separated logical names; backslashes are literal components. */
var normalizeArtifactPath = function (input) {
    if (input.includes("\0") || input.startsWith("/") || DRIVE_PREFIX.test(input))
        throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Artifact path is absolute or unsafe: ".concat(JSON.stringify(input)));
    var normalized = (0, artifactIdentity_js_1.logicalPathNfc)(input).replace(/\/+$/u, "");
    var parts = normalized.split("/");
    if (normalized.length === 0 ||
        parts.some(function (part) { return part === "" || part === "." || part === ".."; }) ||
        node_path_1.posix.normalize(normalized) !== normalized)
        throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Artifact path is not normalized: ".concat(JSON.stringify(input)));
    return normalized;
};
exports.normalizeArtifactPath = normalizeArtifactPath;
/** Reject exact and same-spelling prefix collisions. Case-distinct names stay distinct. */
var ArtifactPathRegistry = /** @class */ (function () {
    function ArtifactPathRegistry() {
        _ArtifactPathRegistry_root.set(this, { kind: undefined, children: new Map() });
    }
    ArtifactPathRegistry.prototype.add = function (path, kind) {
        var parts = path.split("/");
        var node = __classPrivateFieldGet(this, _ArtifactPathRegistry_root, "f");
        for (var _i = 0, _a = parts.entries(); _i < _a.length; _i++) {
            var _b = _a[_i], index = _b[0], part = _b[1];
            if (node.kind !== undefined && node.kind !== "directory")
                throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Artifact prefix conflict: ".concat(path));
            var child = node.children.get(part);
            if (child === undefined) {
                child = { kind: undefined, children: new Map() };
                node.children.set(part, child);
            }
            node = child;
            if (index === parts.length - 1) {
                if (node.kind !== undefined && node.kind !== kind)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Artifact path collision: ".concat(path));
                if (kind !== "directory" && node.children.size > 0)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Artifact prefix conflict: ".concat(path));
            }
        }
        node.kind = kind;
    };
    return ArtifactPathRegistry;
}());
exports.ArtifactPathRegistry = ArtifactPathRegistry;
_ArtifactPathRegistry_root = new WeakMap();
var emptyCaseNode = function () { return ({
    bySpelling: new Map(),
    spellingsByFold: new Map(),
    terminals: [],
}); };
var englishCaseFold = function (part) {
    return part.toLocaleLowerCase("en-US");
};
/**
 * Record English (en-US) Unicode case collisions on each affected occurrence.
 * Returns the inventory limitation when any logical names collide.
 */
var annotateEnglishUnicodeCaseCollisions = function (occurrences) {
    var _a;
    var collisions = englishUnicodeCaseCollisions(occurrences.map(function (_a) {
        var logical_path = _a.logical_path;
        return logical_path;
    }));
    if (collisions.size === 0)
        return undefined;
    for (var _i = 0, occurrences_1 = occurrences; _i < occurrences_1.length; _i++) {
        var occurrence = occurrences_1[_i];
        for (var _b = 0, _c = (_a = collisions.get(occurrence.logical_path)) !== null && _a !== void 0 ? _a : []; _b < _c.length; _b++) {
            var collision = _c[_b];
            occurrence.limitations.push(caseCollisionLimitation(occurrence.logical_path, collision));
        }
    }
    return exports.ENGLISH_UNICODE_CASE_INVENTORY_LIMITATION;
};
exports.annotateEnglishUnicodeCaseCollisions = annotateEnglishUnicodeCaseCollisions;
var caseCollisionLimitation = function (path, _a) {
    var prefix = _a.prefix, other = _a.other, additional = _a.additional;
    var others = additional === 0
        ? other
        : "".concat(other, " and ").concat(String(additional), " other spelling").concat(additional === 1 ? "" : "s");
    var subject = prefix === path
        ? "Logical path ".concat(path, " collides")
        : "Logical path ".concat(path, " is under ").concat(prefix, ", which collides");
    return "".concat(subject, " under English (en-US) Unicode case folding with ").concat(others, "; a case-insensitive destination cannot store both. ").concat(ENGLISH_UNICODE_CASE_NOTE);
};
/**
 * Name the directory-listing spelling that differs from the requested segment
 * only by English (en-US) Unicode case. Exact matches are the same logical name.
 */
var destinationCaseCollisionMessage = function (requestedPath, existingNames) {
    var slash = requestedPath.lastIndexOf("/");
    var segment = slash < 0 ? requestedPath : requestedPath.slice(slash + 1);
    if (existingNames.includes(segment))
        return undefined;
    var folded = englishCaseFold(segment);
    var existing = existingNames
        .filter(function (name) { return englishCaseFold(name) === folded; })
        .sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints)[0];
    if (existing === undefined)
        return undefined;
    var parent = slash < 0 ? "" : requestedPath.slice(0, slash + 1);
    return "".concat(exports.DESTINATION_CASE_COLLISION_PREFIX).concat(requestedPath, " and ").concat(parent).concat(existing, "; inventory retains both logical names.");
};
exports.destinationCaseCollisionMessage = destinationCaseCollisionMessage;
var englishUnicodeCaseCollisions = function (paths) {
    var _a;
    var root = emptyCaseNode();
    for (var _i = 0, paths_1 = paths; _i < paths_1.length; _i++) {
        var path = paths_1[_i];
        if (path.length === 0 || path === ".")
            continue;
        var node = root;
        for (var _b = 0, _c = path.split("/"); _b < _c.length; _b++) {
            var part = _c[_b];
            var child = node.bySpelling.get(part);
            if (child === undefined) {
                var folded = englishCaseFold(part);
                var spellings = node.spellingsByFold.get(folded);
                if (spellings === undefined)
                    node.spellingsByFold.set(folded, [part]);
                else
                    spellings.push(part);
                child = emptyCaseNode();
                node.bySpelling.set(part, child);
            }
            node = child;
        }
        node.terminals.push(path);
    }
    // A collision is recorded once, at the segment where spellings diverge, and
    // shared down the subtree. Pairing every descendant of one spelling with
    // every descendant of another grew quadratically with the subtree sizes.
    // The walk is iterative because a ZIP name can hold more components than
    // the call stack allows.
    var collisions = new Map();
    var pending = [{ node: root, prefix: undefined, chain: undefined }];
    for (var item = pending.pop(); item !== undefined; item = pending.pop()) {
        var node = item.node, prefix = item.prefix, chain = item.chain;
        if (chain !== undefined)
            for (var _d = 0, _e = node.terminals; _d < _e.length; _d++) {
                var path = _e[_d];
                collisions.set(path, collisionsAlong(chain));
            }
        for (var _f = 0, _g = node.spellingsByFold.values(); _f < _g.length; _f++) {
            var spellings = _g[_f];
            spellings.sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
        }
        for (var _h = 0, _j = node.bySpelling; _h < _j.length; _h++) {
            var _k = _j[_h], spelling = _k[0], child = _k[1];
            var childPrefix = prefix === undefined ? spelling : "".concat(prefix, "/").concat(spelling);
            var spellings = (_a = node.spellingsByFold.get(englishCaseFold(spelling))) !== null && _a !== void 0 ? _a : [];
            var other = spellings[0] === spelling ? spellings[1] : spellings[0];
            pending.push({
                node: child,
                prefix: childPrefix,
                chain: other === undefined
                    ? chain
                    : {
                        collision: {
                            prefix: childPrefix,
                            other: prefix === undefined ? other : "".concat(prefix, "/").concat(other),
                            additional: spellings.length - 2,
                        },
                        parent: chain,
                    },
            });
        }
    }
    return collisions;
};
var collisionsAlong = function (chain) {
    var collisions = [];
    var link = chain;
    while (link !== undefined) {
        collisions.push(link.collision);
        link = link.parent;
    }
    return collisions.reverse();
};
