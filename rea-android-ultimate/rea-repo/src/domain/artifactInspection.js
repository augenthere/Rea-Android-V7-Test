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
exports.createArtifactInspection = exports.artifactInspectionResultSchema = void 0;
var zod_1 = require("zod");
var artifactGraph_js_1 = require("./artifactGraph.js");
var canonicalDigest_js_1 = require("./canonicalDigest.js");
var canonicalOrdering_js_1 = require("./canonicalOrdering.js");
var evidence_js_1 = require("./evidence.js");
var jsonValue_js_1 = require("./jsonValue.js");
var digests_js_1 = require("./../domain/digests.js");
var textSchema = zod_1.z.string().min(1);
var evidenceIdSchema = (0, digests_js_1.prefixedDigestSchema)("ev");
var artifactIdSchema = (0, digests_js_1.prefixedDigestSchema)("art");
var inspectionObservationSchema = zod_1.z.strictObject({
    observation_id: (0, digests_js_1.prefixedDigestSchema)("aio"),
    kind: zod_1.z.enum(["root-manifest", "integrity"]),
    subject: textSchema,
    value: jsonValue_js_1.jsonValueSchema,
    evidence_id: evidenceIdSchema,
});
var inspectionHypothesisSchema = zod_1.z.strictObject({
    hypothesis_id: (0, digests_js_1.prefixedDigestSchema)("aih"),
    statement: textSchema,
    confidence: zod_1.z.enum(["medium", "low"]),
    basis_evidence_ids: zod_1.z.array(evidenceIdSchema).min(1),
    limitation: textSchema,
});
var inspectionContradictionSchema = zod_1.z.strictObject({
    contradiction_id: (0, digests_js_1.prefixedDigestSchema)("aic"),
    statement: textSchema,
    occurrence_id: (0, digests_js_1.prefixedDigestSchema)("occ"),
    declared_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    observed_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    evidence_id: evidenceIdSchema,
});
var nextProbeSchema = zod_1.z.strictObject({
    operation: textSchema,
    rationale: textSchema,
    authority: zod_1.z.enum([
        "artifact-bytes",
        "managed-static-analysis",
        "native-analysis-provider",
        "ast-static-analysis",
    ]),
});
var unexploredBranchSchema = zod_1.z.strictObject({
    branch_id: (0, digests_js_1.prefixedDigestSchema)("aib"),
    reason: zod_1.z.enum(["format-specific-analysis-required", "unknown-format"]),
    detail: textSchema,
    next_probe: nextProbeSchema.nullable(),
    evidence_id: evidenceIdSchema,
});
/** Provider-neutral inspection result with its atomic source Evidence. */
exports.artifactInspectionResultSchema = zod_1.z.strictObject({
    inspection_id: (0, digests_js_1.prefixedDigestSchema)("ai"),
    subject: zod_1.z.strictObject({
        manifest_id: (0, digests_js_1.prefixedDigestSchema)("agm"),
        root_artifact_id: artifactIdSchema,
        root_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
        root_format: textSchema,
    }),
    substeps: zod_1.z
        .array(zod_1.z.strictObject({
        substep_id: (0, digests_js_1.prefixedDigestSchema)("ais"),
        operation: zod_1.z.literal("inventory_artifact"),
        status: zod_1.z.literal("completed"),
        evidence_id: evidenceIdSchema,
        evidence: evidence_js_1.evidenceSchema.safeExtend({
            operation: zod_1.z.literal("inventory_artifact"),
            normalized_result: artifactGraph_js_1.artifactInventoryResultSchema,
        }),
    }))
        .min(1),
    observations: zod_1.z.array(inspectionObservationSchema),
    hypotheses: zod_1.z.array(inspectionHypothesisSchema),
    contradictions: zod_1.z.array(inspectionContradictionSchema),
    unexplored_branches: zod_1.z.array(unexploredBranchSchema),
    next_probes: zod_1.z.array(nextProbeSchema),
    coverage: zod_1.z.strictObject({
        status: zod_1.z.enum(["complete-within-substeps", "partial", "truncated"]),
        substeps_completed: zod_1.z.number().int().min(1),
        observations_retained: zod_1.z.number().int().min(0),
        observations_omitted: zod_1.z.number().int().min(0),
        hypotheses_retained: zod_1.z.number().int().min(0),
        hypotheses_omitted: zod_1.z.number().int().min(0),
        unexplored_branches_retained: zod_1.z.number().int().min(0),
        unexplored_branches_omitted: zod_1.z.number().int().min(0),
        next_probes_retained: zod_1.z.number().int().min(0),
        next_probes_omitted: zod_1.z.number().int().min(0),
    }),
    evidence_links: zod_1.z.array(evidenceIdSchema).min(1),
    limitations: zod_1.z.array(textSchema),
});
/** Project one successful inventory Evidence record into an inspection report. */
var createArtifactInspection = function (inventoryInput) {
    var inventoryEvidence = parseInventoryEvidence(inventoryInput);
    var inventory = artifactGraph_js_1.artifactInventoryResultSchema.parse(inventoryEvidence.normalized_result);
    var observations = allObservations(inventory, inventoryEvidence.evidence_id);
    var hypotheses = allHypotheses(inventory, inventoryEvidence.evidence_id);
    var nextProbes = probesFor(inventory);
    var branches = allUnexploredBranches(inventory, inventoryEvidence.evidence_id, nextProbes);
    var retained = {
        observations: observations,
        hypotheses: hypotheses,
        branches: branches,
        probes: nextProbes,
    };
    var omissions = {
        observations: 0,
        hypotheses: 0,
        branches: 0,
        probes: 0,
    };
    var semantic = {
        subject: {
            manifest_id: inventory.manifest.manifest_id,
            root_artifact_id: inventory.manifest.root_artifact_id,
            root_sha256: inventory.manifest.root_sha256,
            root_format: inventory.manifest.root_format,
        },
        substeps: [
            {
                substep_id: "ais_".concat((0, canonicalDigest_js_1.digestCanonicalValue)({
                    operation: "inventory_artifact",
                    evidence_id: inventoryEvidence.evidence_id,
                }, "Artifact inspection")),
                operation: "inventory_artifact",
                status: "completed",
                evidence_id: inventoryEvidence.evidence_id,
                evidence: inventoryEvidence,
            },
        ],
        observations: retained.observations,
        hypotheses: retained.hypotheses,
        contradictions: contradictions(inventory, inventoryEvidence.evidence_id),
        unexplored_branches: retained.branches,
        next_probes: retained.probes,
        coverage: {
            status: inspectionCoverage(inventory, omissions),
            substeps_completed: 1,
            observations_retained: retained.observations.length,
            observations_omitted: omissions.observations,
            hypotheses_retained: retained.hypotheses.length,
            hypotheses_omitted: omissions.hypotheses,
            unexplored_branches_retained: retained.branches.length,
            unexplored_branches_omitted: omissions.branches,
            next_probes_retained: retained.probes.length,
            next_probes_omitted: omissions.probes,
        },
        evidence_links: [inventoryEvidence.evidence_id],
        limitations: (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray([], inventory.limitations, true), [
            "Inspection derives bounded static hypotheses and next probes; it does not execute the artifact or claim format-specific semantics.",
        ], false)),
    };
    return exports.artifactInspectionResultSchema.parse(__assign(__assign({}, semantic), { inspection_id: "ai_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(semantic, "Artifact inspection")) }));
};
exports.createArtifactInspection = createArtifactInspection;
var parseInventoryEvidence = function (input) {
    var evidence = (0, evidence_js_1.parseEvidence)(input);
    if (evidence.operation !== "inventory_artifact")
        throw new TypeError("Artifact inspection substep requires inventory_artifact Evidence");
    return evidence;
};
// Artifact, occurrence, and edge records stay in the nested inventory Evidence;
// restating each one here would repeat the complete graph in every result.
var allObservations = function (inventory, evidenceId) { return __spreadArray([
    observation("root-manifest", inventory.manifest.root_artifact_id, inventory.manifest, evidenceId)
], inventory.integrity_contradictions.map(function (value) {
    return observation("integrity", value.contradiction_id, value, evidenceId);
}), true); };
var observation = function (kind, subject, value, evidenceId) {
    var semantic = {
        kind: kind,
        subject: subject,
        value: jsonValue_js_1.jsonValueSchema.parse(value),
        evidence_id: evidenceId,
    };
    return __assign({ observation_id: "aio_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(semantic, "Artifact inspection")) }, semantic);
};
var allHypotheses = function (inventory, evidenceId) {
    var statements = inventory.manifest.root_format === "pe"
        ? [
            "The PE artifact may contain managed CLI metadata or native code; inventory bytes alone do not distinguish them.",
        ]
        : ["asar", "javascript-bundle"].includes(inventory.manifest.root_format)
            ? [
                "The artifact may contain a recoverable JavaScript application graph.",
            ]
            : [];
    return statements.map(function (statement) {
        var semantic = {
            statement: statement,
            confidence: "low",
            basis_evidence_ids: [evidenceId],
            limitation: "Format classification proposes a bounded follow-up; it is not semantic proof.",
        };
        return __assign({ hypothesis_id: "aih_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(semantic, "Artifact inspection")) }, semantic);
    });
};
var contradictions = function (inventory, evidenceId) {
    return inventory.integrity_contradictions.map(function (value) {
        var semantic = {
            statement: "Declared integrity for ".concat(value.logical_path, " contradicts observed bytes."),
            occurrence_id: value.occurrence_id,
            declared_sha256: value.declared_sha256,
            observed_sha256: value.observed_sha256,
            evidence_id: evidenceId,
        };
        return __assign({ contradiction_id: "aic_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(semantic, "Artifact inspection")) }, semantic);
    });
};
var probesFor = function (inventory) {
    var format = inventory.manifest.root_format;
    return format === "directory"
        ? directoryProbes(inventory)
        : probesForFormat(format);
};
// An application bundle directory is only a container, so its probes follow
// the formats it holds: a bundle of Mach-O executables is not a JavaScript tree.
// Formats are ordered so a repeated operation keeps its most general rationale.
var DIRECTORY_MEMBER_FORMATS = [
    "asar",
    "javascript-bundle",
    "mach-o-universal",
    "mach-o",
    "elf",
    "pe",
    "plist",
];
var directoryProbes = function (inventory) {
    // JavaScript acquisition does not follow symlinks. Other probes retain
    // their own applicability rules; plist inspection follows readable links.
    var present = new Set(inventory.occurrences
        .filter(function (_a) {
        var entry_kind = _a.entry_kind, artifact_format = _a.artifact_format;
        return entry_kind !== "symlink" || artifact_format !== "javascript-bundle";
    })
        .map(function (_a) {
        var artifact_format = _a.artifact_format;
        return artifact_format;
    }));
    var members = DIRECTORY_MEMBER_FORMATS.filter(function (memberFormat) {
        return present.has(memberFormat);
    });
    var probes = members.flatMap(probesForFormat);
    return probes.filter(function (probe, index) {
        return probes.findIndex(function (_a) {
            var operation = _a.operation;
            return operation === probe.operation;
        }) ===
            index;
    });
};
var probesForFormat = function (format) {
    if (["asar", "javascript-bundle"].includes(format))
        return [
            {
                operation: "analyze_javascript_application",
                rationale: "Recover bounded JavaScript modules, source maps, Electron boundaries, and application relationships.",
                authority: "ast-static-analysis",
            },
        ];
    if (format === "pe")
        return [
            {
                operation: "inspect_managed_artifact",
                rationale: "Check execution-free CLI metadata before choosing a deep native provider.",
                authority: "managed-static-analysis",
            },
            {
                operation: "open_binary",
                rationale: "Open as native code only when managed inspection reports a native or mixed boundary.",
                authority: "native-analysis-provider",
            },
        ];
    if (["mach-o", "mach-o-universal", "elf"].includes(format))
        return [
            {
                operation: "open_binary",
                rationale: "Bind one deep native provider before function-level analysis.",
                authority: "native-analysis-provider",
            },
        ];
    if (format === "plist")
        return [
            {
                operation: "inspect_plist",
                rationale: "Parse property-list values without executing the artifact.",
                authority: "artifact-bytes",
            },
        ];
    return [];
};
var allUnexploredBranches = function (inventory, evidenceId, nextProbes) {
    var branches = [];
    branches.push.apply(branches, nextProbes.map(function (probe) {
        return branch("format-specific-analysis-required", "".concat(probe.operation, " was not run by provider-neutral artifact inspection."), probe, evidenceId);
    }));
    if (inventory.manifest.root_format === "unknown")
        branches.push(branch("unknown-format", "Artifact bytes did not match an admitted format classifier.", null, evidenceId));
    return branches;
};
var branch = function (reason, detail, nextProbe, evidenceId) {
    var semantic = {
        reason: reason,
        detail: detail,
        next_probe: nextProbe,
        evidence_id: evidenceId,
    };
    return __assign({ branch_id: "aib_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(semantic, "Artifact inspection")) }, semantic);
};
var inspectionCoverage = function (_inventory, omissions) {
    if (Object.values(omissions).some(function (count) { return count > 0; }))
        return "truncated";
    return "complete-within-substeps";
};
