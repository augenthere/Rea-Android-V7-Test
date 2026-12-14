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
exports.classifyArtifactBytes = exports.hasAsarHeader = exports.classifyArtifactContent = exports.classifyArtifactPath = exports.resolveOccurrenceParents = exports.createArtifactEdges = exports.rekeyOccurrences = exports.rootOccurrenceFor = exports.createArtifactNode = exports.createRootNode = exports.materializeDirectoryNodes = exports.noteUnreadContainerSuffix = exports.createOccurrence = exports.indexOccurrencesByPath = void 0;
var unicodeCodePointOrder_js_1 = require("../../domain/unicodeCodePointOrder.js");
var javascriptArtifactFiles_js_1 = require("../../domain/javascript/javascriptArtifactFiles.js");
var canonicalDigest_js_1 = require("../../domain/canonicalDigest.js");
var appleArchiveFormat_js_1 = require("../../domain/apple/appleArchiveFormat.js");
var artifactIdentity_js_1 = require("../../domain/artifactIdentity.js");
var zipPackageFormat_js_1 = require("../../domain/zipPackageFormat.js");
var dosMz_js_1 = require("../../domain/dosMz.js");
var machoContainer_js_1 = require("../../domain/apple/machoContainer.js");
/** Index every occurrence by canonical logical path without choosing an owner. */
var indexOccurrencesByPath = function (occurrences) {
    var byPath = new Map();
    for (var _i = 0, occurrences_1 = occurrences; _i < occurrences_1.length; _i++) {
        var occurrence = occurrences_1[_i];
        var matches = byPath.get(occurrence.logical_path);
        if (matches === undefined)
            byPath.set(occurrence.logical_path, [occurrence]);
        else
            matches.push(occurrence);
    }
    return byPath;
};
exports.indexOccurrencesByPath = indexOccurrencesByPath;
/**
 * Create an occurrence before its bytes are read. A container suffix is not a
 * container family until the bytes are classified, so a member named like a
 * container starts with an unknown format.
 */
var createOccurrence = function (entry, path, parent, duplicateOrdinal) {
    if (duplicateOrdinal === void 0) { duplicateOrdinal = 0; }
    var role = entry.kind === "directory"
        ? {
            kind: path.toLowerCase().endsWith(".framework")
                ? "framework"
                : "container",
            format: "directory",
        }
        : containerSuffixFamily(path) === undefined
            ? (0, exports.classifyArtifactPath)(path)
            : { kind: "unknown", format: "unknown" };
    return {
        occurrence_id: "occ_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(duplicateOrdinal === 0
            ? { path: path, kind: entry.kind }
            : { path: path, kind: entry.kind, duplicate_ordinal: duplicateOrdinal }, "Artifact")),
        artifact_id: null,
        parent_occurrence_id: parent,
        logical_path: path,
        entry_kind: entry.kind,
        artifact_kind: role.kind,
        artifact_format: role.format,
        declared_size: entry.declaredSize,
        compressed_size: entry.compressedSize,
        executable: entry.executable,
        encrypted: entry.encrypted,
        hash_status: entry.encrypted ? "unavailable" : "not-hashed",
        source_location: entry.byteOffset === null || entry.declaredSize === null
            ? null
            : { offset: entry.byteOffset, length: entry.declaredSize },
        limitations: __spreadArray([], entry.limitations, true),
    };
};
exports.createOccurrence = createOccurrence;
/** Record that an unread member's container suffix was not checked against bytes. */
var noteUnreadContainerSuffix = function (occurrence) {
    if (occurrence.entry_kind === "directory")
        return;
    var family = containerSuffixFamily(occurrence.logical_path);
    if (family === undefined)
        return;
    occurrence.limitations.push("The path suffix suggests ".concat(family.toUpperCase(), ", but these bytes were not read, so the container family is unknown."));
};
exports.noteUnreadContainerSuffix = noteUnreadContainerSuffix;
var containerSuffixFamily = function (path) {
    var lower = path.toLowerCase();
    return lower.endsWith(".asar") ? "asar" : (0, zipPackageFormat_js_1.zipPackageFormatForPath)(lower);
};
/** Compare exact child names independently of host locale and traversal order. */
var materializeDirectoryNodes = function (occurrences, nodes) {
    var _a;
    var directories = occurrences
        .filter(function (_a) {
        var kind = _a.entry_kind, hash_status = _a.hash_status;
        return kind === "directory" && hash_status !== "unavailable";
    })
        .sort(function (left, right) { return depth(right.logical_path) - depth(left.logical_path); });
    var childrenByParent = new Map();
    for (var _i = 0, occurrences_2 = occurrences; _i < occurrences_2.length; _i++) {
        var occurrence = occurrences_2[_i];
        if (occurrence.parent_occurrence_id === null)
            continue;
        var children = childrenByParent.get(occurrence.parent_occurrence_id);
        if (children === undefined)
            childrenByParent.set(occurrence.parent_occurrence_id, [occurrence]);
        else
            children.push(occurrence);
    }
    var _loop_1 = function (directory) {
        var children = ((_a = childrenByParent.get(directory.occurrence_id)) !== null && _a !== void 0 ? _a : [])
            .map(function (_a) {
            var logical_path = _a.logical_path, artifact_id = _a.artifact_id, entry_kind = _a.entry_kind;
            return ({
                // Intermediate directory entries may be absent from an archive.
                name: logical_path.slice(directory.logical_path.length + 1),
                artifact_id: artifact_id,
                entry_kind: entry_kind,
            });
        })
            .sort(function (left, right) { return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.name, right.name); });
        var node = (0, exports.createArtifactNode)({
            sha256: (0, canonicalDigest_js_1.digestCanonicalValue)({ kind: "directory", children: children }, "Artifact"),
            size: 0,
            format: "directory",
            contentState: "virtual",
        });
        nodes.set(node.artifact_id, node);
        directory.artifact_id = node.artifact_id;
        directory.hash_status = "verified";
    };
    for (var _b = 0, directories_1 = directories; _b < directories_1.length; _b++) {
        var directory = directories_1[_b];
        _loop_1(directory);
    }
};
exports.materializeDirectoryNodes = materializeDirectoryNodes;
var createRootNode = function (input) {
    var _a, _b, _c, _d;
    return (0, exports.createArtifactNode)({
        sha256: (_b = (_a = input.digest) === null || _a === void 0 ? void 0 : _a.sha256) !== null && _b !== void 0 ? _b : (0, canonicalDigest_js_1.digestCanonicalValue)({
            kind: "directory-root",
            children: input.occurrences
                .map(function (_a) {
                var logical_path = _a.logical_path, artifact_id = _a.artifact_id;
                return ({
                    logical_path: logical_path,
                    artifact_id: artifact_id,
                });
            })
                .sort(function (left, right) {
                return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.logical_path, right.logical_path);
            }),
        }, "Artifact"),
        size: (_d = (_c = input.digest) === null || _c === void 0 ? void 0 : _c.bytes) !== null && _d !== void 0 ? _d : 0,
        format: input.digest === null
            ? "directory"
            : (0, exports.classifyArtifactBytes)(input.digest.prefix, input.digest.bytes),
        contentState: "materialized",
    });
};
exports.createRootNode = createRootNode;
var createArtifactNode = function (input) { return ({
    artifact_id: (0, artifactIdentity_js_1.artifactIdForContent)(input.sha256),
    format: input.format,
    sha256: input.sha256,
    size: input.size,
    media_type: null,
    architecture: null,
    content_state: input.contentState,
    limitations: [],
}); };
exports.createArtifactNode = createArtifactNode;
var rootOccurrenceFor = function (node, metadata) { return ({
    occurrence_id: (0, artifactIdentity_js_1.occurrenceIdForLocation)({
        rootArtifactId: node.artifact_id,
        logicalPath: ".",
        entryKind: metadata.format === "directory" ? "directory" : "file",
    }),
    artifact_id: node.artifact_id,
    parent_occurrence_id: null,
    logical_path: ".",
    entry_kind: metadata.format === "directory" ? "directory" : "file",
    artifact_kind: metadata.format === "directory" ||
        (0, zipPackageFormat_js_1.isZipPackageFormat)(metadata.format) ||
        ["asar", "dmg", "pkg"].includes(metadata.format)
        ? "container"
        : artifactRoleForFormat(metadata.path, metadata.format).kind,
    artifact_format: metadata.format,
    declared_size: metadata.size,
    compressed_size: null,
    executable: metadata.executable,
    encrypted: false,
    hash_status: "verified",
    source_location: null,
    limitations: [],
}); };
exports.rootOccurrenceFor = rootOccurrenceFor;
var rekeyOccurrences = function (rootArtifactId, occurrences) {
    var _a, _b, _c;
    var replacements = new Map();
    var ordinalByPath = new Map();
    for (var _i = 0, occurrences_3 = occurrences; _i < occurrences_3.length; _i++) {
        var occurrence = occurrences_3[_i];
        var ordinal = (_a = ordinalByPath.get(occurrence.logical_path)) !== null && _a !== void 0 ? _a : 0;
        ordinalByPath.set(occurrence.logical_path, ordinal + 1);
        replacements.set(occurrence.occurrence_id, (0, artifactIdentity_js_1.occurrenceIdForLocation)(__assign({ rootArtifactId: rootArtifactId, logicalPath: occurrence.logical_path, entryKind: occurrence.entry_kind }, (ordinal === 0 ? {} : { duplicateOrdinal: ordinal }))));
    }
    for (var _d = 0, occurrences_4 = occurrences; _d < occurrences_4.length; _d++) {
        var occurrence = occurrences_4[_d];
        occurrence.occurrence_id =
            (_b = replacements.get(occurrence.occurrence_id)) !== null && _b !== void 0 ? _b : occurrence.occurrence_id;
        if (occurrence.parent_occurrence_id !== null)
            occurrence.parent_occurrence_id =
                (_c = replacements.get(occurrence.parent_occurrence_id)) !== null && _c !== void 0 ? _c : occurrence.parent_occurrence_id;
    }
};
exports.rekeyOccurrences = rekeyOccurrences;
var createArtifactEdges = function (rootArtifactId, occurrences, producer) {
    var _a, _b, _c, _d, _e;
    var byId = new Map(occurrences.map(function (item) { return [item.occurrence_id, item]; }));
    var byPath = (0, exports.indexOccurrencesByPath)(occurrences);
    var edges = [];
    var limitations = [];
    for (var _i = 0, occurrences_5 = occurrences; _i < occurrences_5.length; _i++) {
        var occurrence = occurrences_5[_i];
        // Use the occurrence's own classification: a directory named `x.map` is
        // a container, not a source map of its sibling.
        var isSourceMap = occurrence.artifact_kind === "source-map";
        var sourcePath = isSourceMap
            ? occurrence.logical_path.slice(0, -".map".length)
            : undefined;
        var sourceCandidates = sourcePath === undefined ? [] : ((_a = byPath.get(sourcePath)) !== null && _a !== void 0 ? _a : []);
        var mappedSource = sourceCandidates.length === 1 && ((_b = sourceCandidates[0]) === null || _b === void 0 ? void 0 : _b.artifact_id) !== null
            ? sourceCandidates[0]
            : undefined;
        if (sourcePath !== undefined) {
            var unknownMapping = sourceCandidates.length > 1
                ? {
                    occurrence: "Source-map target is unknown because multiple occurrences share ".concat(JSON.stringify(sourcePath), "."),
                    coverage: "Source-map relationships are unknown because multiple occurrences share ".concat(JSON.stringify(sourcePath), "."),
                }
                : sourceCandidates.length === 1 && mappedSource === undefined
                    ? {
                        occurrence: "Source-map target identity is unknown because the matching occurrence at ".concat(JSON.stringify(sourcePath), " has no content identity."),
                        coverage: "Source-map relationships are unknown because the matching occurrence at ".concat(JSON.stringify(sourcePath), " has no content identity."),
                    }
                    : undefined;
            if (unknownMapping !== undefined) {
                occurrence.limitations.push(unknownMapping.occurrence);
                limitations.push(unknownMapping.coverage);
            }
        }
        if (occurrence.parent_occurrence_id === null ||
            occurrence.artifact_id === null)
            continue;
        var parentArtifactId = (_e = (_c = mappedSource === null || mappedSource === void 0 ? void 0 : mappedSource.artifact_id) !== null && _c !== void 0 ? _c : (_d = byId.get(occurrence.parent_occurrence_id)) === null || _d === void 0 ? void 0 : _d.artifact_id) !== null && _e !== void 0 ? _e : rootArtifactId;
        var semantic = {
            parent_artifact_id: parentArtifactId,
            relation: occurrence.entry_kind === "slice"
                ? "slice-of"
                : isSourceMap
                    ? mappedSource === undefined
                        ? "contains"
                        : "maps-source"
                    : relationFor(occurrence.logical_path),
            occurrence_id: occurrence.occurrence_id,
        };
        edges.push(__assign(__assign({ edge_id: (0, artifactIdentity_js_1.artifactEdgeId)(semantic, occurrence) }, semantic), { producer: occurrence.entry_kind === "slice" ? (producer !== null && producer !== void 0 ? producer : null) : null, ordinal: edges.length }));
    }
    return { edges: edges, limitations: limitations };
};
exports.createArtifactEdges = createArtifactEdges;
/** Resolve strict observed ancestors without rebuilding every path prefix. */
var resolveOccurrenceParents = function (occurrences, byPath, expandedContainerIds) {
    var _a, _b, _c;
    var root = { children: new Map() };
    for (var _i = 0, _d = byPath.values(); _i < _d.length; _i++) {
        var matches = _d[_i];
        var parents = matches.filter(function (occurrence) {
            return occurrence.entry_kind === "directory" ||
                expandedContainerIds.has(occurrence.occurrence_id);
        });
        if (parents.length === 0)
            continue;
        if (parents.length > 1)
            for (var _e = 0, parents_1 = parents; _e < parents_1.length; _e++) {
                var parent_1 = parents_1[_e];
                if (parent_1.entry_kind === "directory") {
                    parent_1.artifact_id = null;
                    parent_1.hash_status = "unavailable";
                    parent_1.limitations.push("This directory occurrence cannot be materialized because multiple directory entries share its logical path.");
                }
            }
        var path = (_a = matches[0]) === null || _a === void 0 ? void 0 : _a.logical_path;
        if (path === undefined)
            continue;
        var branch = root;
        for (var _f = 0, _g = path.split("/"); _f < _g.length; _f++) {
            var segment = _g[_f];
            var child = branch.children.get(segment);
            if (child === undefined) {
                child = { children: new Map() };
                branch.children.set(segment, child);
            }
            branch = child;
        }
        branch.occurrences = parents;
    }
    var limitations = new Set();
    var unknownParentOccurrences = new Set();
    for (var _h = 0, occurrences_6 = occurrences; _h < occurrences_6.length; _h++) {
        var occurrence = occurrences_6[_h];
        var path = occurrence.logical_path;
        var branch = root;
        var parent_2 = void 0;
        var ambiguousParentPath = void 0;
        var prefix = "";
        // Walk parent segments only. Stop scanning the path once no observed
        // directory or expanded container can be an ancestor.
        for (var start = 0;;) {
            var slash = path.indexOf("/", start);
            if (slash < 0)
                break;
            var segment = path.slice(start, slash);
            var child = branch.children.get(segment);
            if (child === undefined)
                break;
            branch = child;
            prefix = prefix.length === 0 ? segment : "".concat(prefix, "/").concat(segment);
            var candidates = (_b = branch.occurrences) !== null && _b !== void 0 ? _b : [];
            if (candidates.length === 1) {
                parent_2 = candidates[0];
                ambiguousParentPath = undefined;
            }
            else if (candidates.length > 1) {
                parent_2 = undefined;
                ambiguousParentPath = prefix;
            }
            start = slash + 1;
        }
        occurrence.parent_occurrence_id = (_c = parent_2 === null || parent_2 === void 0 ? void 0 : parent_2.occurrence_id) !== null && _c !== void 0 ? _c : null;
        if (ambiguousParentPath !== undefined) {
            var limitation = "The parent occurrence for ".concat(JSON.stringify(path), " is unknown because multiple observed directory or container occurrences share ").concat(JSON.stringify(ambiguousParentPath), ".");
            occurrence.limitations.push(limitation);
            limitations.add(limitation);
            unknownParentOccurrences.add(occurrence);
        }
    }
    return {
        limitations: __spreadArray([], limitations, true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints),
        unknownParentOccurrences: unknownParentOccurrences,
    };
};
exports.resolveOccurrenceParents = resolveOccurrenceParents;
/**
 * Assign a path role hint. Container families are not path roles: ZIP and
 * ASAR families are chosen only after their bytes have been classified.
 */
var classifyArtifactPath = function (path) {
    var lower = path.toLowerCase();
    if (lower.endsWith(".map"))
        return { kind: "source-map", format: "source-map" };
    if ((0, javascriptArtifactFiles_js_1.isJavaScriptSourcePath)(path))
        return { kind: "javascript", format: "javascript-bundle" };
    if (/\.framework(?:\/|$)/u.test(lower))
        return { kind: "framework", format: "file" };
    if (/\.(?:node|dylib|so)$/u.test(lower))
        return {
            kind: lower.endsWith(".node") ? "native-addon" : "dynamic-library",
            format: "file",
        };
    if (lower.endsWith(".plist"))
        return { kind: "plist", format: "plist" };
    if (lower.endsWith(".entitlements"))
        return { kind: "entitlements", format: "entitlements" };
    return { kind: "resource", format: "file" };
};
exports.classifyArtifactPath = classifyArtifactPath;
/** Classify executable formats from bytes while retaining path-specific roles. */
var classifyArtifactContent = function (path, prefix, fileSize) {
    if (fileSize === void 0) { fileSize = prefix.length; }
    var format = (0, exports.classifyArtifactBytes)(prefix, fileSize);
    var byPath = (0, exports.classifyArtifactPath)(path);
    if (format === "plist" &&
        !(0, appleArchiveFormat_js_1.hasBinaryPlistSignature)(prefix) &&
        (["javascript", "source-map", "entitlements"].includes(byPath.kind) ||
            path.toLowerCase().endsWith(".asar")))
        return byPath;
    if (format === "file" &&
        path.toLowerCase().endsWith(".asar") &&
        (0, exports.hasAsarHeader)(prefix))
        return { kind: "container", format: "asar" };
    return artifactRoleForFormat(path, format);
};
exports.classifyArtifactContent = classifyArtifactContent;
/**
 * Electron ASAR starts with a size pickle whose payload is one uint32, then
 * a header pickle whose payload begins with a JSON object.
 */
var hasAsarHeader = function (prefix) {
    if (prefix.length < 17 || prefix.readUInt32LE(0) !== 4)
        return false;
    var headerSize = prefix.readUInt32LE(4);
    var payloadSize = prefix.readUInt32LE(8);
    if (headerSize < 16 || payloadSize !== headerSize - 4)
        return false;
    var stringLength = prefix.readUInt32LE(12);
    return (stringLength >= 2 && stringLength <= payloadSize - 4 && prefix[16] === 0x7b);
};
exports.hasAsarHeader = hasAsarHeader;
var artifactRoleForFormat = function (path, format) {
    var _a;
    var byPath = (0, exports.classifyArtifactPath)(path);
    if (format === "file" || format === byPath.format)
        return byPath;
    if (format === "unknown")
        return { kind: "unknown", format: format };
    if (format === "zip")
        return {
            kind: "container",
            format: (_a = (0, zipPackageFormat_js_1.zipPackageFormatForPath)(path)) !== null && _a !== void 0 ? _a : format,
        };
    if (format === "plist")
        return { kind: "plist", format: format };
    return {
        kind: ["native-addon", "dynamic-library"].includes(byPath.kind)
            ? byPath.kind
            : "executable",
        format: format,
    };
};
/** Classify storage bytes independently of path names, roles, and permissions. */
var classifyArtifactBytes = function (prefix, fileSize) {
    if (fileSize === void 0) { fileSize = prefix.length; }
    if ((0, zipPackageFormat_js_1.hasZipSignature)(prefix))
        return "zip";
    if ((0, appleArchiveFormat_js_1.hasBinaryPlistSignature)(prefix))
        return "plist";
    if ((0, appleArchiveFormat_js_1.hasXmlPlistSignature)(prefix))
        return "plist";
    var fatFormat = classifyFatArtifact(prefix, fileSize);
    if (fatFormat !== null)
        return fatFormat;
    if (prefix.length >= 4) {
        var magic = prefix.readUInt32BE(0);
        if ([0xfeedface, 0xfeedfacf, 0xcefaedfe, 0xcffaedfe].includes(magic))
            return "mach-o";
        if (prefix.subarray(0, 4).equals(Buffer.from([0x7f, 0x45, 0x4c, 0x46])))
            return "elf";
    }
    if (prefix.length >= 2 && prefix[0] === 0x4d && prefix[1] === 0x5a) {
        if (!Number.isSafeInteger(fileSize) ||
            fileSize < prefix.length ||
            prefix.length < Math.min(fileSize, 64))
            return "unknown";
        var windowsHeader = (0, dosMz_js_1.observeMzWindowsHeader)(prefix, fileSize);
        if (windowsHeader.state === "signature-needed")
            return "unknown";
        if (windowsHeader.state === "declared") {
            var windowsOffset = windowsHeader.offset;
            if (windowsHeader.signature === "PE" &&
                windowsOffset >= 64 &&
                windowsOffset <= prefix.length - 4)
                return "pe";
            return "unknown";
        }
        if ((0, dosMz_js_1.parseDosMzHeader)(prefix, fileSize).ok)
            return "dos-mz";
        return "unknown";
    }
    return "file";
};
exports.classifyArtifactBytes = classifyArtifactBytes;
var classifyFatArtifact = function (prefix, fileSize) {
    var fatHeader = (0, machoContainer_js_1.readFatContainerHeader)(prefix, fileSize);
    if (fatHeader.state === "needs-data" || fatHeader.state === "malformed")
        return "unknown";
    if (fatHeader.state === "not-fat")
        return null;
    var identity = (0, machoContainer_js_1.classifyFatContainerIdentity)(fatHeader, function (offset) {
        if (offset >= prefix.length)
            return undefined;
        if (offset + 4 > prefix.length)
            return null;
        return prefix.readUInt32BE(offset);
    });
    return identity.state === "mach-o" ? "mach-o-universal" : "unknown";
};
/** Relation of a non-source-map occurrence to its parent. */
var relationFor = function (path) {
    return path.toLowerCase().includes(".framework/") ? "embeds" : "contains";
};
var depth = function (path) { return path.split("/").length; };
