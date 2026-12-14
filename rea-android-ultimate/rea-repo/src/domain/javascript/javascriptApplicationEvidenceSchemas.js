"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applicationNodeIdentitySchema = exports.applicationGraphEvidenceSchema = exports.applicationGraphEvidenceLocationSchema = exports.applicationGraphEvidenceContextSchema = exports.truncatedApplicationCoverage = exports.partialApplicationCoverage = exports.completeApplicationCoverage = exports.applicationCoverageSchema = void 0;
var zod_1 = require("zod");
var digests_js_1 = require("../digests.js");
var digests_js_2 = require("../digests.js");
var boundedTextSchema = zod_1.z.string().min(1);
var boundedKeySchema = zod_1.z.string().min(1);
var unsafePathSegments = new Set(["", ".", ".."]);
var isSafeRelativePath = function (path) {
    if (path.startsWith("/"))
        return false;
    return path.split("/").every(function (part) { return !unsafePathSegments.has(part); });
};
var relativePathSchema = zod_1.z
    .string()
    .min(1)
    .refine(isSafeRelativePath, "Expected a normalized relative POSIX path without traversal");
/** Authority that produced one node observation or relationship. */
var applicationEvidenceAuthoritySchema = zod_1.z.enum([
    "artifact-bytes",
    "ast-static-analysis",
    "static-relationship-inference",
    "passive-cdp-runtime",
    "cross-layer-reconciliation",
    "cross-version-comparison",
    "controlled-replay",
    "native-analysis-provider",
    "managed-static-analysis",
    "historical-reference",
    "user-assertion",
    "unknown",
]);
/** Epistemic state kept separate from the evidence source. */
var applicationFactStateSchema = zod_1.z.enum([
    "observed",
    "inferred",
    "unknown",
    "unavailable",
]);
/** Confidence assigned without promoting inference into observation. */
var applicationConfidenceSchema = zod_1.z.enum([
    "exact",
    "high",
    "medium",
    "low",
    "unknown",
]);
/** Why an artifact or source location was not available to an extractor. */
var applicationUnavailableReasonSchema = zod_1.z.enum([
    "not-applicable",
    "not-observed",
    "truncated",
    "provider-unavailable",
    "unresolved",
    "unknown",
]);
var unavailableFactSchema = zod_1.z.strictObject({
    available: zod_1.z.literal(false),
    reason: applicationUnavailableReasonSchema,
    detail: boundedTextSchema,
});
var availableArtifactSchema = zod_1.z
    .strictObject({
    available: zod_1.z.literal(true),
    artifact_id: (0, digests_js_2.prefixedDigestSchema)("art"),
    sha256: digests_js_1.digestSchema,
})
    .superRefine(function (artifact, context) {
    if (artifact.artifact_id !== "art_".concat(artifact.sha256))
        context.addIssue({
            code: "custom",
            path: ["artifact_id"],
            message: "Artifact identifier must commit the same SHA-256 digest",
        });
});
/** Explicit content-addressed artifact availability for one graph fact. */
var applicationArtifactReferenceSchema = zod_1.z.discriminatedUnion("available", [
    availableArtifactSchema,
    unavailableFactSchema,
]);
var sourceRangeSchema = zod_1.z
    .strictObject({
    kind: zod_1.z.literal("source-range"),
    source: boundedTextSchema,
    start: zod_1.z.strictObject({
        line: zod_1.z.number().int().min(1),
        column: zod_1.z.number().int().min(0),
    }),
    end: zod_1.z.strictObject({
        line: zod_1.z.number().int().min(1),
        column: zod_1.z.number().int().min(0),
    }),
})
    .superRefine(function (location, context) {
    if (location.end.line < location.start.line ||
        (location.end.line === location.start.line &&
            location.end.column < location.start.column))
        context.addIssue({
            code: "custom",
            path: ["end"],
            message: "Source range end must not precede its start",
        });
});
var fileOffsetRangeSchema = zod_1.z
    .strictObject({
    kind: zod_1.z.literal("file-offset-range"),
    start: zod_1.z.number().int().min(0).max(Number.MAX_SAFE_INTEGER),
    end: zod_1.z.number().int().min(0).max(Number.MAX_SAFE_INTEGER),
})
    .superRefine(function (location, context) {
    if (location.end < location.start)
        context.addIssue({
            code: "custom",
            path: ["end"],
            message: "File offset range end must not precede its start",
        });
});
/** A deterministic artifact, source, runtime, package, or native location. */
var applicationLocationSchema = zod_1.z.discriminatedUnion("kind", [
    zod_1.z.strictObject({
        kind: zod_1.z.literal("artifact-path"),
        path: relativePathSchema,
    }),
    sourceRangeSchema,
    fileOffsetRangeSchema,
    zod_1.z.strictObject({
        kind: zod_1.z.literal("url"),
        url: zod_1.z.string().min(1),
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("runtime"),
        capture_sha256: digests_js_1.digestSchema,
        target_key: boundedKeySchema,
        frame_key: boundedKeySchema.nullable(),
        script_key: boundedKeySchema.nullable(),
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("native-address"),
        address: boundedKeySchema,
        symbol: boundedTextSchema.nullable(),
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("package-export"),
        package_name: boundedKeySchema,
        export_path: boundedTextSchema,
    }),
]);
/** Explicit source-location availability for one graph fact. */
var applicationLocationReferenceSchema = zod_1.z.discriminatedUnion("available", [
    zod_1.z.strictObject({
        available: zod_1.z.literal(true),
        value: applicationLocationSchema,
    }),
    unavailableFactSchema,
]);
/** Versioned extractor coordinates attached to every graph fact. */
var applicationExtractorSchema = zod_1.z.strictObject({
    name: zod_1.z.string().min(1),
    version: zod_1.z.string().min(1),
    operation: zod_1.z.string().min(1),
    executable_sha256: digests_js_1.digestSchema.nullable(),
});
var applicationLimitSchema = zod_1.z.strictObject({
    name: zod_1.z.string().min(1),
    value: zod_1.z.number().int().min(0).max(Number.MAX_SAFE_INTEGER),
    unit: zod_1.z.enum([
        "items",
        "bytes",
        "milliseconds",
        "depth",
        "characters",
        "instructions",
        "other",
    ]),
});
/** Bounded collection coverage without treating omission as absence. */
var coverageLimitsSchema = zod_1.z.array(applicationLimitSchema);
var omittedCountSchema = zod_1.z.number().int().min(0).max(Number.MAX_SAFE_INTEGER);
exports.applicationCoverageSchema = zod_1.z.union([
    zod_1.z.strictObject({
        status: zod_1.z.literal("complete"),
        truncated: zod_1.z.literal(false),
        omitted_count: zod_1.z.literal(0),
        limits: coverageLimitsSchema,
    }),
    zod_1.z.strictObject({
        status: zod_1.z.literal("partial"),
        truncated: zod_1.z.literal(false),
        omitted_count: omittedCountSchema.nullable(),
        limits: coverageLimitsSchema,
    }),
    zod_1.z.strictObject({
        status: zod_1.z.literal("partial"),
        truncated: zod_1.z.literal(true),
        omitted_count: zod_1.z.union([omittedCountSchema.positive(), zod_1.z.null()]),
        limits: zod_1.z.array(applicationLimitSchema).min(1),
    }),
    zod_1.z.strictObject({
        status: zod_1.z.enum(["unknown", "unavailable"]),
        truncated: zod_1.z.literal(false),
        omitted_count: zod_1.z.null(),
        limits: coverageLimitsSchema,
    }),
]);
/** Construct complete bounded coverage under the stated configured limits. */
var completeApplicationCoverage = function (limits) {
    if (limits === void 0) { limits = []; }
    return exports.applicationCoverageSchema.parse({
        status: "complete",
        truncated: false,
        omitted_count: 0,
        limits: limits,
    });
};
exports.completeApplicationCoverage = completeApplicationCoverage;
/** Construct partial non-truncated coverage without inventing omissions. */
var partialApplicationCoverage = function (limits, omittedCount) {
    return exports.applicationCoverageSchema.parse({
        status: "partial",
        truncated: false,
        omitted_count: omittedCount,
        limits: limits,
    });
};
exports.partialApplicationCoverage = partialApplicationCoverage;
/** Construct limit-truncated coverage with a named bound. */
var truncatedApplicationCoverage = function (limits, omittedCount) {
    return exports.applicationCoverageSchema.parse({
        status: "partial",
        truncated: true,
        omitted_count: omittedCount,
        limits: limits,
    });
};
exports.truncatedApplicationCoverage = truncatedApplicationCoverage;
var applicationGraphEvidenceBaseSchema = zod_1.z.strictObject({
    authority: applicationEvidenceAuthoritySchema,
    state: applicationFactStateSchema,
    confidence: applicationConfidenceSchema,
    artifact: applicationArtifactReferenceSchema,
    location: applicationLocationReferenceSchema,
    extractor: applicationExtractorSchema,
    coverage: exports.applicationCoverageSchema,
    limitations: zod_1.z.array(boundedTextSchema),
    evidence_ids: zod_1.z.array((0, digests_js_2.prefixedDigestSchema)("ev")),
});
/** Shared provenance fields apart from the fact-specific evidence location. */
exports.applicationGraphEvidenceContextSchema = applicationGraphEvidenceBaseSchema.omit({ location: true });
/** Exact coordinates retained on each graph fact. */
exports.applicationGraphEvidenceLocationSchema = applicationLocationReferenceSchema;
var checkAuthorityState = function (evidence, context) {
    if (evidence.authority === "static-relationship-inference" &&
        evidence.state !== "inferred")
        context.addIssue({
            code: "custom",
            path: ["state"],
            message: "Static relationship authority must remain inferred",
        });
    if (evidence.authority === "cross-layer-reconciliation" &&
        evidence.state !== "inferred")
        context.addIssue({
            code: "custom",
            path: ["state"],
            message: "Cross-layer reconciliation authority must remain inferred",
        });
    if (evidence.authority === "cross-version-comparison" &&
        evidence.state !== "inferred")
        context.addIssue({
            code: "custom",
            path: ["state"],
            message: "Cross-version comparison authority must remain inferred",
        });
    if (evidence.authority === "unknown" &&
        !["unknown", "unavailable"].includes(evidence.state))
        context.addIssue({
            code: "custom",
            path: ["state"],
            message: "Unknown authority cannot claim an observed fact",
        });
};
var checkStateConfidence = function (evidence, context) {
    if (["unknown", "unavailable"].includes(evidence.state) &&
        (evidence.confidence !== "unknown" || evidence.limitations.length === 0))
        context.addIssue({
            code: "custom",
            message: "Unknown and unavailable facts require unknown confidence and an explicit limitation",
        });
    if (evidence.state === "observed" && evidence.confidence === "unknown")
        context.addIssue({
            code: "custom",
            path: ["confidence"],
            message: "Observed facts require a bounded non-unknown confidence",
        });
    if (evidence.state === "inferred" &&
        !["high", "medium", "low"].includes(evidence.confidence))
        context.addIssue({
            code: "custom",
            path: ["confidence"],
            message: "Inferred facts require high, medium, or low confidence",
        });
    if (evidence.confidence === "exact" && evidence.state !== "observed")
        context.addIssue({
            code: "custom",
            path: ["confidence"],
            message: "Exact confidence is reserved for observed facts",
        });
};
var checkTraceability = function (evidence, context) {
    if (evidence.state === "observed" && !evidence.location.available)
        context.addIssue({
            code: "custom",
            path: ["location"],
            message: "Observed facts require an actionable location",
        });
    if (evidence.state === "inferred" && evidence.limitations.length === 0)
        context.addIssue({
            code: "custom",
            path: ["limitations"],
            message: "Inferred facts require an explicit limitation",
        });
    if (evidence.coverage.status !== "complete" &&
        evidence.limitations.length === 0)
        context.addIssue({
            code: "custom",
            path: ["limitations"],
            message: "Non-complete coverage requires an explicit limitation",
        });
};
var checkArtifactBacking = function (evidence, context) {
    var artifactBacked = [
        "artifact-bytes",
        "ast-static-analysis",
        "controlled-replay",
        "native-analysis-provider",
        "managed-static-analysis",
    ].includes(evidence.authority);
    if (artifactBacked &&
        evidence.state !== "unavailable" &&
        !evidence.artifact.available)
        context.addIssue({
            code: "custom",
            path: ["artifact"],
            message: "Artifact-backed facts require a content digest",
        });
};
/** Provenance, authority, uncertainty, and bounds for one graph fact. */
exports.applicationGraphEvidenceSchema = applicationGraphEvidenceBaseSchema.superRefine(function (evidence, context) {
    checkAuthorityState(evidence, context);
    checkStateConfidence(evidence, context);
    checkTraceability(evidence, context);
    checkArtifactBacking(evidence, context);
});
/** Stable node identifier strategies and their explicit scope. */
exports.applicationNodeIdentitySchema = zod_1.z.discriminatedUnion("strategy", [
    zod_1.z.strictObject({
        strategy: zod_1.z.literal("content-digest"),
        stability: zod_1.z.literal("global-exact"),
        sha256: digests_js_1.digestSchema,
    }),
    zod_1.z.strictObject({
        strategy: zod_1.z.literal("source-map-original"),
        stability: zod_1.z.literal("source-map-exact"),
        source_map_sha256: digests_js_1.digestSchema,
        // The exact `sources` entry; `""` is a legal relative reference.
        original_source: zod_1.z.string(),
        // Exact leaf-local root; null means omitted or explicitly null.
        source_root: zod_1.z.string().nullable(),
        source_sha256: digests_js_1.digestSchema.nullable(),
    }),
    zod_1.z.strictObject({
        strategy: zod_1.z.literal("canonical-path"),
        stability: zod_1.z.literal("artifact-version"),
        artifact_sha256: digests_js_1.digestSchema,
        path: relativePathSchema,
    }),
    zod_1.z.strictObject({
        strategy: zod_1.z.literal("structural-fingerprint"),
        stability: zod_1.z.literal("cross-version-inference"),
        algorithm: zod_1.z.string().min(1),
        fingerprint_sha256: digests_js_1.digestSchema,
        basis: zod_1.z
            .array(zod_1.z.enum([
            "syntax-tree",
            "control-flow",
            "imports",
            "exports",
            "literals",
            "api-usage",
        ]))
            .min(1),
    }),
    zod_1.z.strictObject({
        strategy: zod_1.z.literal("artifact-local-key"),
        stability: zod_1.z.literal("artifact-version"),
        artifact_sha256: digests_js_1.digestSchema,
        namespace: boundedKeySchema,
        // The exact artifact-local value, such as `""` from `fetch("")`.
        key: zod_1.z.string(),
    }),
    zod_1.z.strictObject({
        strategy: zod_1.z.literal("runtime-instance"),
        stability: zod_1.z.literal("capture-only"),
        capture_sha256: digests_js_1.digestSchema,
        runtime_key: boundedTextSchema,
    }),
    zod_1.z.strictObject({
        strategy: zod_1.z.literal("observation-fingerprint"),
        stability: zod_1.z.literal("observation-only"),
        observation_sha256: digests_js_1.digestSchema,
        scope: boundedTextSchema,
    }),
]);
