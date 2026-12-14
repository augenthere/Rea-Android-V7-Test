"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.artifactExtractionResultSchema = exports.artifactInventoryResultSchema = exports.artifactInventoryCoverageSchema = exports.artifactGraphManifestSchema = exports.artifactEdgeSchema = exports.integrityContradictionSchema = exports.artifactOccurrenceSchema = exports.artifactNodeSchema = void 0;
var zod_1 = require("zod");
var digests_js_1 = require("./../domain/digests.js");
var sha256Schema = zod_1.z.string().regex(/^[a-f0-9]{64}$/u);
var artifactIdSchema = (0, digests_js_1.prefixedDigestSchema)("art");
var occurrenceIdSchema = (0, digests_js_1.prefixedDigestSchema)("occ");
var edgeIdSchema = (0, digests_js_1.prefixedDigestSchema)("edge");
var manifestIdSchema = (0, digests_js_1.prefixedDigestSchema)("agm");
var extractionIdSchema = (0, digests_js_1.prefixedDigestSchema)("aex");
var contradictionIdSchema = (0, digests_js_1.prefixedDigestSchema)("ic");
var boundedRelativePathSchema = zod_1.z
    .string()
    .min(1)
    .refine(function (path) {
    return !path.startsWith("/") &&
        path.split("/").every(function (part) { return part !== "" && part !== ".."; });
}, "Expected a normalized relative POSIX path without traversal");
/** Closed artifact categories used to traverse application containers. */
var artifactKindSchema = zod_1.z.enum([
    "container",
    "executable",
    "dynamic-library",
    "framework",
    "native-addon",
    "javascript",
    "source-map",
    "plist",
    "entitlements",
    "resource",
    "universal-slice",
    "package-metadata",
    "unknown",
]);
/** Recognized storage or application formats; unknown bytes remain explicit. */
var artifactFormatSchema = zod_1.z.enum([
    "dmg",
    "zip",
    "pkg",
    "asar",
    "javascript-bundle",
    "source-map",
    "mach-o-universal",
    "mach-o",
    "elf",
    "pe",
    "dos-mz",
    "dos-com",
    "raw-binary",
    "hopper",
    "analysis-database",
    "ipa",
    "apk",
    "msix",
    "appx",
    "hap",
    "hsp",
    "app-pack",
    "plist",
    "entitlements",
    "directory",
    "file",
    "unknown",
]);
/** Formats established from bytes or a virtual directory tree, independent of path roles. */
var artifactContentFormatSchema = artifactFormatSchema.extract([
    "zip",
    "mach-o-universal",
    "mach-o",
    "elf",
    "pe",
    "dos-mz",
    "plist",
    "directory",
    "file",
    "unknown",
]);
/** File byte interval for an artifact derived without writing it to disk. */
var artifactByteRangeSchema = zod_1.z.object({
    offset: zod_1.z.number().int().min(0),
    length: zod_1.z.number().int().min(0),
});
/** External command provenance, including observable side effects. */
var artifactCommandSchema = zod_1.z.object({
    tool: zod_1.z.string().min(1),
    arguments: zod_1.z.array(zod_1.z.string()),
    tool_version: zod_1.z.string().nullable(),
    executable_sha256: sha256Schema.nullable(),
    exit_code: zod_1.z.number().int().nullable(),
    effects: zod_1.z.array(zod_1.z.enum(["read", "write", "mount"])),
});
/** One content-addressed application artifact in deterministic manifest order. */
exports.artifactNodeSchema = zod_1.z.object({
    artifact_id: artifactIdSchema,
    format: artifactContentFormatSchema,
    sha256: sha256Schema,
    size: zod_1.z.number().int().min(0).max(Number.MAX_SAFE_INTEGER),
    media_type: zod_1.z.string().min(1).nullable(),
    architecture: zod_1.z.string().min(1).nullable(),
    content_state: zod_1.z.enum(["materialized", "embedded", "virtual"]),
    limitations: zod_1.z.array(zod_1.z.string()),
});
/** One path or virtual location where an artifact occurs in its parent. */
exports.artifactOccurrenceSchema = zod_1.z.object({
    occurrence_id: occurrenceIdSchema,
    artifact_id: artifactIdSchema.nullable(),
    parent_occurrence_id: occurrenceIdSchema.nullable(),
    logical_path: boundedRelativePathSchema,
    entry_kind: zod_1.z.enum(["file", "directory", "symlink", "slice"]),
    artifact_kind: artifactKindSchema,
    artifact_format: artifactFormatSchema,
    declared_size: zod_1.z
        .number()
        .int()
        .min(0)
        .max(Number.MAX_SAFE_INTEGER)
        .nullable(),
    compressed_size: zod_1.z
        .number()
        .int()
        .min(0)
        .max(Number.MAX_SAFE_INTEGER)
        .nullable(),
    executable: zod_1.z.boolean(),
    encrypted: zod_1.z.boolean(),
    hash_status: zod_1.z.enum(["verified", "mismatched", "not-hashed", "unavailable"]),
    source_location: artifactByteRangeSchema.nullable(),
    limitations: zod_1.z.array(zod_1.z.string()),
});
/** Observed bytes that contradict a container's declared integrity identity. */
exports.integrityContradictionSchema = zod_1.z.object({
    contradiction_id: contradictionIdSchema,
    occurrence_id: occurrenceIdSchema,
    parent_artifact_id: artifactIdSchema,
    logical_path: boundedRelativePathSchema,
    declared_sha256: sha256Schema,
    observed_sha256: sha256Schema,
    entry_kind: zod_1.z.enum(["file", "slice"]),
    unpacked: zod_1.z.boolean(),
    trust: zod_1.z.literal("observed-untrusted"),
    provenance: zod_1.z.literal("container-integrity-metadata-versus-observed-bytes"),
    limitations: zod_1.z.array(zod_1.z.string()).min(1),
});
/**
 * Parent-child derivation relation between two content-addressed artifacts.
 * The child artifact and its logical path are those of the edge's occurrence.
 */
exports.artifactEdgeSchema = zod_1.z.object({
    edge_id: edgeIdSchema,
    ordinal: zod_1.z.number().int().min(0),
    parent_artifact_id: artifactIdSchema,
    relation: zod_1.z.enum([
        "contains",
        "extracts",
        "slice-of",
        "embeds",
        "loads",
        "maps-source",
        "derived-from",
    ]),
    occurrence_id: occurrenceIdSchema,
    producer: artifactCommandSchema.nullable(),
});
/** Stable cryptographic commitment and counts for a complete artifact graph. */
exports.artifactGraphManifestSchema = zod_1.z.object({
    manifest_id: manifestIdSchema,
    root_artifact_id: artifactIdSchema,
    root_sha256: sha256Schema,
    root_format: artifactFormatSchema,
    graph_sha256: sha256Schema,
    node_count: zod_1.z.number().int().min(1),
    occurrence_count: zod_1.z.number().int().min(1),
    edge_count: zod_1.z.number().int().min(0),
});
/** Producer-owned traversal coverage; content certainty remains on each occurrence. */
exports.artifactInventoryCoverageSchema = zod_1.z.strictObject({
    scope: zod_1.z.enum(["root", "container-entries"]),
    status: zod_1.z.enum(["complete", "unknown"]),
});
/** Current inventory observation containing the stable artifact graph. */
exports.artifactInventoryResultSchema = zod_1.z.strictObject({
    manifest: exports.artifactGraphManifestSchema,
    nodes: zod_1.z.array(exports.artifactNodeSchema),
    occurrences: zod_1.z.array(exports.artifactOccurrenceSchema),
    edges: zod_1.z.array(exports.artifactEdgeSchema),
    provenance: zod_1.z.array(artifactCommandSchema),
    integrity_contradictions: zod_1.z.array(exports.integrityContradictionSchema),
    coverage: exports.artifactInventoryCoverageSchema,
    limitations: zod_1.z.array(zod_1.z.string()),
});
/** One safely materialized artifact beneath caller-approved output root. */
var extractedArtifactSchema = zod_1.z.object({
    artifact_id: artifactIdSchema,
    relative_path: boundedRelativePathSchema,
    sha256: sha256Schema,
    bytes_written: zod_1.z.number().int().min(0).max(Number.MAX_SAFE_INTEGER),
    created: zod_1.z.boolean(),
});
/** Path-independent commitment to one selected extraction operation. */
var artifactExtractionManifestSchema = zod_1.z.object({
    extraction_id: extractionIdSchema,
    source_manifest_id: manifestIdSchema,
    selected_occurrence_ids: zod_1.z.array(occurrenceIdSchema),
    files_sha256: sha256Schema,
    output_root_alias: zod_1.z.literal("$OUTPUT_ROOT"),
});
/** Safe extraction observation with containment and cleanup verification. */
exports.artifactExtractionResultSchema = zod_1.z.object({
    manifest: exports.artifactGraphManifestSchema,
    extraction_manifest: artifactExtractionManifestSchema,
    output_root: zod_1.z.string().min(1),
    artifacts: zod_1.z.array(extractedArtifactSchema),
    containment_verified: zod_1.z.boolean(),
    cleanup: zod_1.z.object({
        attempted: zod_1.z.boolean(),
        verified: zod_1.z.boolean(),
        residual_paths: zod_1.z.array(boundedRelativePathSchema),
    }),
    provenance: zod_1.z.array(artifactCommandSchema),
    integrity_contradictions: zod_1.z.array(exports.integrityContradictionSchema),
    limitations: zod_1.z.array(zod_1.z.string()),
});
