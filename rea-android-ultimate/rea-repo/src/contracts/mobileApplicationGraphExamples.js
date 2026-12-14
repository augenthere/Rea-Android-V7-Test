"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HARMONY_APPLICATION_GRAPH_EXAMPLE = exports.MACOS_APPLICATION_GRAPH_EXAMPLE = exports.APPLE_APPLICATION_GRAPH_EXAMPLE = exports.ANDROID_APPLICATION_GRAPH_EXAMPLE = void 0;
var evidence_js_1 = require("../domain/evidence.js");
var artifactGraph_js_1 = require("../domain/artifactGraph.js");
var artifactIdentity_js_1 = require("../domain/artifactIdentity.js");
var inventory = function (format, digit) {
    var sha = digit.repeat(64);
    var artifactId = (0, artifactIdentity_js_1.artifactIdForContent)(sha);
    var occurrenceId = (0, artifactIdentity_js_1.occurrenceIdForLocation)({
        rootArtifactId: artifactId,
        logicalPath: ".",
        entryKind: "file",
    });
    var nodes = [
        {
            artifact_id: artifactId,
            format: format === "directory" ? "directory" : "zip",
            sha256: sha,
            size: 1,
            media_type: null,
            architecture: null,
            content_state: "materialized",
            limitations: [],
        },
    ];
    var occurrences = [
        {
            occurrence_id: occurrenceId,
            artifact_id: artifactId,
            parent_occurrence_id: null,
            logical_path: ".",
            entry_kind: "file",
            artifact_kind: "resource",
            artifact_format: format,
            declared_size: 1,
            compressed_size: null,
            executable: false,
            encrypted: false,
            hash_status: "verified",
            source_location: null,
            limitations: [],
        },
    ];
    var graphSha256 = (0, artifactIdentity_js_1.artifactGraphDigest)({
        nodes: nodes,
        occurrences: occurrences,
        edges: [],
        contradictions: [],
    });
    return artifactGraph_js_1.artifactInventoryResultSchema.parse({
        manifest: {
            manifest_id: (0, artifactIdentity_js_1.artifactManifestId)(artifactId, graphSha256),
            root_artifact_id: artifactId,
            root_sha256: sha,
            root_format: format,
            graph_sha256: graphSha256,
            node_count: nodes.length,
            occurrence_count: occurrences.length,
            edge_count: 0,
        },
        nodes: nodes,
        occurrences: occurrences,
        edges: [],
        provenance: [],
        integrity_contradictions: [],
        coverage: { scope: "root", status: "complete" },
        limitations: [],
    });
};
var provider = {
    id: "rea-artifact-graph",
    name: "REA safe artifact graph provider",
    version: "1",
};
/** Catalog example for Android application inventory projection. */
exports.ANDROID_APPLICATION_GRAPH_EXAMPLE = {
    inventory_evidence: [
        (0, evidence_js_1.createEvidence)({ path: "Fixture.apk", sha256: "a".repeat(64), format: "apk" }, provider, {
            operation: "inventory_artifact",
            parameters: {},
            result: inventory("apk", "a"),
            confidence: "observed",
            authority: "shipped-artifact",
        }),
    ],
};
/** Catalog example for Apple application inventory projection. */
exports.APPLE_APPLICATION_GRAPH_EXAMPLE = {
    inventory_evidence: [
        (0, evidence_js_1.createEvidence)({ path: "Fixture.ipa", sha256: "b".repeat(64), format: "ipa" }, provider, {
            operation: "inventory_artifact",
            parameters: {},
            result: inventory("ipa", "b"),
            confidence: "observed",
            authority: "shipped-artifact",
        }),
    ],
};
/** Catalog example for a macOS application bundle inventoried as a directory. */
exports.MACOS_APPLICATION_GRAPH_EXAMPLE = {
    inventory_evidence: [
        (0, evidence_js_1.createEvidence)({ path: "Fixture.app", sha256: "c".repeat(64), format: "directory" }, provider, {
            operation: "inventory_artifact",
            parameters: {},
            result: inventory("directory", "c"),
            confidence: "observed",
            authority: "shipped-artifact",
        }),
    ],
};
/** Catalog example for HarmonyOS application inventory projection. */
exports.HARMONY_APPLICATION_GRAPH_EXAMPLE = {
    inventory_evidence: [
        (0, evidence_js_1.createEvidence)({ path: "Fixture.hap", sha256: "d".repeat(64), format: "hap" }, provider, {
            operation: "inventory_artifact",
            parameters: {},
            result: inventory("hap", "d"),
            confidence: "observed",
            authority: "shipped-artifact",
        }),
    ],
};
