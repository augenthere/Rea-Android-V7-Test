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
exports.artifactEdgeId = exports.artifactContradictionId = exports.artifactManifestId = exports.artifactGraphDigest = exports.occurrenceIdForLocation = exports.artifactIdForContent = exports.logicalPathEscapesRoot = exports.normalizeJoinedLogicalPath = exports.logicalPathNfc = void 0;
var node_path_1 = require("node:path");
var canonicalDigest_js_1 = require("./canonicalDigest.js");
/** NFC spelling of a logical archive path. Inventory and path joins share it. */
var logicalPathNfc = function (value) { return value.normalize("NFC"); };
exports.logicalPathNfc = logicalPathNfc;
/**
 * Lexical join against an inventoried logical path. The result is NFC.
 * `"."` is the archive root. A path that escapes the root, or that contains
 * NUL, is left in a form the caller can report; `logicalPathEscapesRoot`
 * is then true.
 */
var normalizeJoinedLogicalPath = function (value) {
    if (value.includes("\0"))
        return value;
    return (0, exports.logicalPathNfc)(node_path_1.posix.normalize(value).replace(/^\.\//u, ""));
};
exports.normalizeJoinedLogicalPath = normalizeJoinedLogicalPath;
/** Whether a joined logical path leaves the archive root. */
var logicalPathEscapesRoot = function (path) {
    return path.includes("\0") ||
        path === ".." ||
        path.startsWith("../") ||
        path.startsWith("/");
};
exports.logicalPathEscapesRoot = logicalPathEscapesRoot;
/** Content-address an artifact independently of where it was observed. */
var artifactIdForContent = function (sha256) {
    return "art_".concat((0, canonicalDigest_js_1.digestCanonicalValue)({ sha256: sha256 }, "Artifact"));
};
exports.artifactIdForContent = artifactIdForContent;
/** Identify an occurrence by its root and exact logical location. */
var occurrenceIdForLocation = function (input) {
    return input.logicalPath === "."
        ? "occ_".concat((0, canonicalDigest_js_1.digestCanonicalValue)({ root: input.rootArtifactId }, "Artifact"))
        : "occ_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(__assign({ root_artifact_id: input.rootArtifactId, logical_path: input.logicalPath, entry_kind: input.entryKind }, (input.duplicateOrdinal === undefined
            ? {}
            : { duplicate_ordinal: input.duplicateOrdinal })), "Artifact"));
};
exports.occurrenceIdForLocation = occurrenceIdForLocation;
/** Commit to graph members in the ordering established by the inventory owner. */
var artifactGraphDigest = function (input) {
    return (0, canonicalDigest_js_1.digestCanonicalValue)({
        nodes: input.nodes,
        occurrences: input.occurrences,
        edges: input.edges,
        integrity_contradictions: input.contradictions,
    }, "Artifact");
};
exports.artifactGraphDigest = artifactGraphDigest;
/** Bind a root artifact to its graph commitment. */
var artifactManifestId = function (rootArtifactId, graphSha256) {
    return "agm_".concat((0, canonicalDigest_js_1.digestCanonicalValue)({ root_artifact_id: rootArtifactId, graph_sha256: graphSha256 }, "Artifact"));
};
exports.artifactManifestId = artifactManifestId;
/** Identify one integrity disagreement at its observed logical path. */
var artifactContradictionId = function (input) {
    return "ic_".concat((0, canonicalDigest_js_1.digestCanonicalValue)({
        root_artifact_id: input.rootArtifactId,
        logical_path: input.logicalPath,
        declared_sha256: input.declaredSha256,
        observed_sha256: input.observedSha256,
    }, "Artifact"));
};
exports.artifactContradictionId = artifactContradictionId;
/**
 * Identify an edge by its semantic relationship and exact occurrence. The
 * child artifact and logical path come from that occurrence.
 */
var artifactEdgeId = function (edge, occurrence) {
    return "edge_".concat((0, canonicalDigest_js_1.digestCanonicalValue)({
        parent_artifact_id: edge.parent_artifact_id,
        child_artifact_id: occurrence.artifact_id,
        relation: edge.relation,
        occurrence_id: edge.occurrence_id,
        logical_path: occurrence.logical_path,
    }, "Artifact"));
};
exports.artifactEdgeId = artifactEdgeId;
