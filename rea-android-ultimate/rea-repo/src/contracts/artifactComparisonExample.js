"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ARTIFACT_COMPARISON_EXAMPLE = void 0;
var artifactIdentity_js_1 = require("../domain/artifactIdentity.js");
var evidence_js_1 = require("../domain/evidence.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var inventory = function (digit) {
    var sha = digit.repeat(64);
    var artifactId = (0, artifactIdentity_js_1.artifactIdForContent)(sha);
    var nodes = [
        {
            artifact_id: artifactId,
            format: "file",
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
            occurrence_id: (0, artifactIdentity_js_1.occurrenceIdForLocation)({
                rootArtifactId: artifactId,
                logicalPath: ".",
                entryKind: "file",
            }),
            artifact_id: artifactId,
            parent_occurrence_id: null,
            logical_path: ".",
            entry_kind: "file",
            artifact_kind: "resource",
            artifact_format: "file",
            declared_size: 1,
            compressed_size: null,
            executable: false,
            encrypted: false,
            hash_status: "verified",
            source_location: null,
            limitations: [],
        },
    ];
    var edges = [];
    var integrityContradictions = [];
    var graphSha256 = (0, artifactIdentity_js_1.artifactGraphDigest)({
        nodes: nodes,
        occurrences: occurrences,
        edges: edges,
        contradictions: integrityContradictions,
    });
    return jsonValue_js_1.jsonValueSchema.parse({
        manifest: {
            manifest_id: (0, artifactIdentity_js_1.artifactManifestId)(artifactId, graphSha256),
            root_artifact_id: artifactId,
            root_sha256: sha,
            root_format: "file",
            graph_sha256: graphSha256,
            node_count: nodes.length,
            occurrence_count: occurrences.length,
            edge_count: edges.length,
        },
        nodes: nodes,
        occurrences: occurrences,
        edges: edges,
        provenance: [],
        integrity_contradictions: integrityContradictions,
        coverage: { scope: "root", status: "complete" },
        limitations: [],
    });
};
var provider = {
    id: "rea-artifact",
    name: "REA artifact graph",
    version: "1",
};
/** Canonical complete inputs used to advertise artifact comparison. */
exports.ARTIFACT_COMPARISON_EXAMPLE = {
    left: (0, evidence_js_1.createEvidence)({ path: "fixture-left", sha256: "0".repeat(64), format: "file" }, provider, {
        operation: "inventory_artifact",
        parameters: {},
        result: inventory("0"),
        confidence: "observed",
        authority: "shipped-artifact",
    }),
    right: (0, evidence_js_1.createEvidence)({ path: "fixture-right", sha256: "1".repeat(64), format: "file" }, provider, {
        operation: "inventory_artifact",
        parameters: {},
        result: inventory("1"),
        confidence: "observed",
        authority: "shipped-artifact",
    }),
};
