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
exports.evaluateReconstructionClosure = exports.createReconstructionVerifierContract = exports.reconstructionClosureResultSchema = exports.createReconstructionCoverageData = exports.reconstructionCoverageDataSchema = void 0;
var node_crypto_1 = require("node:crypto");
var canonicalize_1 = require("canonicalize");
var zod_1 = require("zod");
var unicodeCodePointOrder_js_1 = require("./unicodeCodePointOrder.js");
var evidenceBundle_js_1 = require("./evidenceBundle.js");
var reconstructionCoverageEvaluation_js_1 = require("./reconstructionCoverageEvaluation.js");
var digests_js_1 = require("./../domain/digests.js");
var digests_js_2 = require("./../domain/digests.js");
var offsetDateTime_js_1 = require("./offsetDateTime.js");
var evidenceIdSchema = (0, digests_js_2.prefixedDigestSchema)("ev");
var stableIdSchema = zod_1.z
    .string()
    .regex(/^[A-Za-z][A-Za-z0-9._:\x2f\x2d]{0,199}$/u);
var boundedTextSchema = zod_1.z.string().trim().min(1);
var authoritySchema = zod_1.z.enum([
    "observed",
    "derived",
    "inferred",
    "historical",
    "external",
]);
var artifactSchema = zod_1.z.strictObject({
    artifact_id: stableIdSchema,
    artifact_sha256: digests_js_1.digestSchema,
    version: zod_1.z.string().trim().min(1),
    environment_sha256: digests_js_1.digestSchema,
    evidence_ids: zod_1.z.array(evidenceIdSchema).min(1),
});
var surfaceSchema = zod_1.z.strictObject({
    surface_id: stableIdSchema,
    family: zod_1.z.string().trim().min(1),
    artifact_id: stableIdSchema,
    occurrence_id: zod_1.z.string().trim().min(1).nullable(),
    location: boundedTextSchema,
    authority: authoritySchema,
    dependency_surface_ids: zod_1.z.array(stableIdSchema),
    evidence_ids: zod_1.z.array(evidenceIdSchema).min(1),
});
var implementationOwnerSchema = zod_1.z.strictObject({
    disposition: zod_1.z.literal("implemented"),
    owner_path: boundedTextSchema,
    owner_export: zod_1.z.string().trim().min(1).nullable(),
    owner_sha256: digests_js_1.digestSchema,
    path_state: zod_1.z.enum(["present", "missing", "unknown"]),
    package_state: zod_1.z.enum(["distributed", "missing", "unknown"]),
    authority_route: zod_1.z.enum(["none", "detected", "unknown"]),
});
var externalOwnerSchema = zod_1.z.strictObject({
    disposition: zod_1.z.enum(["external", "non-goal"]),
    rationale: boundedTextSchema,
});
var ownerSchema = zod_1.z.strictObject({
    surface_id: stableIdSchema,
    ownership: zod_1.z.discriminatedUnion("disposition", [
        implementationOwnerSchema,
        externalOwnerSchema,
    ]),
});
var claimSchema = zod_1.z.strictObject({
    claim_id: stableIdSchema,
    title: zod_1.z.string().trim().min(1),
    kind: zod_1.z.string().trim().min(1),
    surface_ids: zod_1.z.array(stableIdSchema).min(1),
    required_dimensions: zod_1.z.array(stableIdSchema).min(1),
    required_authority: zod_1.z.enum([
        "shipped-artifact",
        "controlled-replay",
        "live-observation",
        "external",
    ]),
});
var verifierContractBaseSchema = zod_1.z.strictObject({
    verifier_id: stableIdSchema,
    claim_ids: zod_1.z.array(stableIdSchema).min(1),
    dimensions: zod_1.z.array(stableIdSchema).min(1),
    authority: zod_1.z.enum([
        "shipped-artifact",
        "controlled-replay",
        "live-observation",
        "external",
    ]),
    max_age_ms: zod_1.z.number().int().min(1),
    minimum_repeats: zod_1.z.number().int().min(1),
    normalization_sha256: digests_js_1.digestSchema,
    normalization_removes_dimensions: zod_1.z.literal(false),
});
var verifierContractSchema = verifierContractBaseSchema.extend({
    contract_sha256: digests_js_1.digestSchema,
});
var verifierResultSchema = zod_1.z.strictObject({
    verifier_id: stableIdSchema,
    contract_sha256: digests_js_1.digestSchema,
    observed_at: offsetDateTime_js_1.offsetDateTimeSchema,
    status: zod_1.z.enum([
        "pass",
        "fail",
        "unknown",
        "unsupported",
        "truncated",
        "skipped",
    ]),
    covered_claim_ids: zod_1.z.array(stableIdSchema).min(1),
    covered_dimensions: zod_1.z.array(stableIdSchema).min(1),
    artifact_sha256s: zod_1.z.array(digests_js_1.digestSchema).min(1),
    owner_sha256s: zod_1.z.array(digests_js_1.digestSchema),
    normalization_sha256: digests_js_1.digestSchema,
    repeats: zod_1.z.number().int().min(1),
    evidence_ids: zod_1.z.array(evidenceIdSchema).min(1),
});
var contradictionSchema = zod_1.z.strictObject({
    contradiction_id: stableIdSchema,
    status: zod_1.z.enum(["active", "resolved"]),
    surface_ids: zod_1.z.array(stableIdSchema),
    claim_ids: zod_1.z.array(stableIdSchema),
    evidence_ids: zod_1.z.array(evidenceIdSchema).min(2),
});
var packageProofSchema = zod_1.z.strictObject({
    proof_id: stableIdSchema,
    kind: zod_1.z.enum([
        "build",
        "clean-install",
        "package-contents",
        "runtime-routing",
        "authority-independence",
    ]),
    status: zod_1.z.enum(["pass", "fail", "unknown", "unsupported", "skipped"]),
    artifact_sha256s: zod_1.z.array(digests_js_1.digestSchema).min(1),
    evidence_ids: zod_1.z.array(evidenceIdSchema).min(1),
});
var boundarySchema = zod_1.z.strictObject({
    boundary_id: stableIdSchema,
    title: zod_1.z.string().trim().min(1),
    required_surface_ids: zod_1.z.array(stableIdSchema).min(1),
    required_claim_ids: zod_1.z.array(stableIdSchema).min(1),
    required_package_proof_kinds: zod_1.z.array(packageProofSchema.shape.kind).min(1),
    allowed_dispositions: zod_1.z.array(zod_1.z.enum(["external", "non-goal"])),
    allowed_unknown_ids: zod_1.z.array(stableIdSchema),
});
exports.reconstructionCoverageDataSchema = zod_1.z.strictObject({
    evidence_bundle: evidenceBundle_js_1.evidenceBundleSchema,
    artifacts: zod_1.z.array(artifactSchema),
    surfaces: zod_1.z.array(surfaceSchema),
    owners: zod_1.z.array(ownerSchema),
    claims: zod_1.z.array(claimSchema),
    verifier_contracts: zod_1.z.array(verifierContractSchema),
    verifier_results: zod_1.z.array(verifierResultSchema),
    residual_unknown_ids: zod_1.z.array(stableIdSchema),
    contradictions: zod_1.z.array(contradictionSchema),
    package_proofs: zod_1.z.array(packageProofSchema),
    boundaries: zod_1.z.array(boundarySchema),
});
/** Parse inline coverage data and validate every evidence and authority link. */
var createReconstructionCoverageData = function (input) { return parseCoverageData(input).coverage; };
exports.createReconstructionCoverageData = createReconstructionCoverageData;
/** Retain authenticated Evidence facts alongside the validated coverage snapshot. */
var parseCoverageData = function (input) {
    var coverage = exports.reconstructionCoverageDataSchema.parse(input);
    return __assign({ coverage: coverage }, validateCoverageReferences(coverage));
};
var closureReasonSchema = zod_1.z.strictObject({
    code: zod_1.z.enum([
        "surface-missing",
        "owner-missing",
        "owner-duplicate",
        "owner-path-missing",
        "owner-path-unknown",
        "owner-undistributed",
        "owner-distribution-unknown",
        "authority-routing-detected",
        "authority-routing-unknown",
        "disposition-not-allowed",
        "dependency-surface-missing",
        "claim-missing",
        "verifier-missing",
        "verifier-duplicate",
        "verifier-result-missing",
        "verifier-result-stale",
        "verifier-result-incompatible",
        "verifier-result-ambiguous",
        "verifier-failed",
        "verifier-unknown",
        "active-unknown",
        "active-contradiction",
        "package-proof-missing",
        "package-proof-failed",
        "package-proof-unknown",
    ]),
    subject_id: stableIdSchema,
    detail: boundedTextSchema,
});
exports.reconstructionClosureResultSchema = zod_1.z.strictObject({
    boundary_id: stableIdSchema,
    status: zod_1.z.enum(["partial", "failed", "unknown", "ready"]),
    summary: zod_1.z.strictObject({
        required_surfaces: zod_1.z.number().int().min(0),
        required_claims: zod_1.z.number().int().min(0),
        reasons: zod_1.z.number().int().min(0),
    }),
    reasons: zod_1.z.array(closureReasonSchema),
    recommended_probes: zod_1.z.array(zod_1.z.strictObject({
        operation: stableIdSchema,
        subject_id: stableIdSchema,
        rationale: boundedTextSchema,
    })),
    evidence_ids: zod_1.z.array(evidenceIdSchema),
});
/** Build a verifier contract whose digest prevents retrospective coverage edits. */
var createReconstructionVerifierContract = function (input) {
    var parsed = verifierContractBaseSchema.parse(input);
    return verifierContractSchema.parse(__assign(__assign({}, parsed), { contract_sha256: digest(parsed) }));
};
exports.createReconstructionVerifierContract = createReconstructionVerifierContract;
/** Evaluate inline coverage data against one named fail-closed boundary. */
var evaluateReconstructionClosure = function (coverageInput, boundaryId, nowEpochMs) {
    var parsed = parseCoverageData(coverageInput);
    var boundary = parsed.coverage.boundaries.find(function (_a) {
        var id = _a.boundary_id;
        return id === boundaryId;
    });
    if (boundary === undefined)
        throw new TypeError("Unknown reconstruction boundary: ".concat(boundaryId));
    var nowInstant = (0, offsetDateTime_js_1.offsetDateTimeInstantFromEpochMilliseconds)(nowEpochMs);
    var context = __assign(__assign({}, parsed), { boundary: boundary, nowEpochMs: nowEpochMs, nowInstant: nowInstant, reasons: [], evidenceIds: new Set() });
    (0, reconstructionCoverageEvaluation_js_1.evaluateReconstructionSurfaces)(context);
    (0, reconstructionCoverageEvaluation_js_1.evaluateReconstructionClaims)(context);
    (0, reconstructionCoverageEvaluation_js_1.evaluateReconstructionCoverageRisks)(context);
    (0, reconstructionCoverageEvaluation_js_1.evaluateReconstructionPackageProofs)(context);
    var reasons = __spreadArray([], context.reasons, true).sort(reasonOrder);
    return exports.reconstructionClosureResultSchema.parse({
        boundary_id: boundary.boundary_id,
        status: closureStatus(reasons),
        summary: {
            required_surfaces: boundary.required_surface_ids.length,
            required_claims: boundary.required_claim_ids.length,
            reasons: reasons.length,
        },
        reasons: reasons,
        recommended_probes: (0, reconstructionCoverageEvaluation_js_1.recommendedReconstructionProbes)(reasons),
        evidence_ids: __spreadArray([], context.evidenceIds, true).sort(),
    });
};
exports.evaluateReconstructionClosure = evaluateReconstructionClosure;
var validateCoverageReferences = function (workspace) {
    var evidenceBundle = (0, evidenceBundle_js_1.authenticateParsedEvidenceBundle)(workspace.evidence_bundle);
    var evidenceById = new Map(evidenceBundle.records.map(function (record) { return [record.evidence_id, record]; }));
    var unknownIds = new Set(evidenceBundle.unknowns.map(function (_a) {
        var id = _a.unknown_id;
        return id;
    }));
    var artifacts = indexUnique(workspace.artifacts, "artifact_id");
    var surfaces = indexUnique(workspace.surfaces, "surface_id");
    var claims = indexUnique(workspace.claims, "claim_id");
    var contracts = indexUnique(workspace.verifier_contracts, "verifier_id");
    indexUnique(workspace.contradictions, "contradiction_id");
    indexUnique(workspace.package_proofs, "proof_id");
    indexUnique(workspace.boundaries, "boundary_id");
    for (var _i = 0, _a = workspace.verifier_contracts; _i < _a.length; _i++) {
        var contract = _a[_i];
        var contractSha256 = contract.contract_sha256, base = __rest(contract, ["contract_sha256"]);
        if (contractSha256 !== digest(verifierContractBaseSchema.parse(base)))
            throw new TypeError("Verifier contract digest is invalid: ".concat(contract.verifier_id));
    }
    for (var _b = 0, _c = workspace.surfaces; _b < _c.length; _b++) {
        var surface = _c[_b];
        if (!artifacts.has(surface.artifact_id))
            throw new TypeError("Surface artifact is missing: ".concat(surface.surface_id));
    }
    var ownersBySurface = new Map();
    for (var _d = 0, _e = workspace.owners; _d < _e.length; _d++) {
        var owner = _e[_d];
        if (!surfaces.has(owner.surface_id))
            throw new TypeError("Owner surface is missing: ".concat(owner.surface_id));
        var owners = ownersBySurface.get(owner.surface_id);
        if (owners === undefined)
            ownersBySurface.set(owner.surface_id, [owner]);
        else
            owners.push(owner);
    }
    for (var _f = 0, _g = workspace.claims; _f < _g.length; _f++) {
        var claim = _g[_f];
        if (claim.surface_ids.some(function (id) { return !surfaces.has(id); }))
            throw new TypeError("Claim surface is missing: ".concat(claim.claim_id));
    }
    for (var _h = 0, _j = workspace.verifier_contracts; _h < _j.length; _h++) {
        var contract = _j[_h];
        if (contract.claim_ids.some(function (id) { return !claims.has(id); }))
            throw new TypeError("Verifier claim is missing: ".concat(contract.verifier_id));
    }
    for (var _k = 0, _l = workspace.verifier_results; _k < _l.length; _k++) {
        var result = _l[_k];
        if (!contracts.has(result.verifier_id))
            throw new TypeError("Verifier result contract is missing: ".concat(result.verifier_id));
    }
    var referencedEvidenceIds = __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], workspace.artifacts.flatMap(function (_a) {
        var ids = _a.evidence_ids;
        return ids;
    }), true), workspace.surfaces.flatMap(function (_a) {
        var ids = _a.evidence_ids;
        return ids;
    }), true), workspace.verifier_results.flatMap(function (_a) {
        var ids = _a.evidence_ids;
        return ids;
    }), true), workspace.contradictions.flatMap(function (_a) {
        var ids = _a.evidence_ids;
        return ids;
    }), true), workspace.package_proofs.flatMap(function (_a) {
        var ids = _a.evidence_ids;
        return ids;
    }), true);
    var danglingEvidence = referencedEvidenceIds.find(function (id) { return !evidenceById.has(id); });
    if (danglingEvidence !== undefined)
        throw new TypeError("Coverage workspace Evidence is missing: ".concat(danglingEvidence));
    var danglingUnknown = workspace.residual_unknown_ids.find(function (id) { return !unknownIds.has(id); });
    if (danglingUnknown !== undefined)
        throw new TypeError("Coverage workspace residual unknown is missing: ".concat(danglingUnknown));
    return { evidenceById: evidenceById, artifacts: artifacts, surfaces: surfaces, claims: claims, ownersBySurface: ownersBySurface };
};
var indexUnique = function (items, key) {
    var values = new Map();
    for (var _i = 0, items_1 = items; _i < items_1.length; _i++) {
        var item = items_1[_i];
        if (values.has(item[key]))
            throw new TypeError("Duplicate reconstruction coverage ".concat(String(key)));
        values.set(item[key], item);
    }
    return values;
};
var closureStatus = function (reasons) {
    if (reasons.length === 0)
        return "ready";
    if (reasons.some(function (_a) {
        var code = _a.code;
        return [
            "verifier-failed",
            "active-contradiction",
            "authority-routing-detected",
            "owner-path-missing",
            "owner-undistributed",
            "package-proof-failed",
        ].includes(code);
    }))
        return "failed";
    if (reasons.some(function (_a) {
        var code = _a.code;
        return [
            "verifier-result-stale",
            "verifier-result-incompatible",
            "verifier-result-ambiguous",
            "verifier-unknown",
            "active-unknown",
            "owner-path-unknown",
            "owner-distribution-unknown",
            "authority-routing-unknown",
            "package-proof-unknown",
        ].includes(code);
    }))
        return "unknown";
    return "partial";
};
var reasonOrder = function (left, right) {
    return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)((0, unicodeCodePointOrder_js_1.compositeKey)([left.code, left.subject_id]), (0, unicodeCodePointOrder_js_1.compositeKey)([right.code, right.subject_id]));
};
var digest = function (value) {
    var encoded = (0, canonicalize_1.default)(value);
    if (encoded === undefined)
        throw new TypeError("Reconstruction coverage value is not canonical JSON");
    return (0, node_crypto_1.createHash)("sha256").update(encoded).digest("hex");
};
