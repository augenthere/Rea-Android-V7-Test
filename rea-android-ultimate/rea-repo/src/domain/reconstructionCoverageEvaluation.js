"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.evaluateReconstructionPackageProofs = exports.evaluateReconstructionCoverageRisks = exports.evaluateReconstructionClaims = exports.evaluateReconstructionSurfaces = exports.recommendedReconstructionProbes = void 0;
var reconstructionCoverageEvidence_js_1 = require("./reconstructionCoverageEvidence.js");
var offsetDateTime_js_1 = require("./offsetDateTime.js");
var reconstructionCoverageVerifierResults_js_1 = require("./reconstructionCoverageVerifierResults.js");
var recommendedReconstructionProbes = function (reasons) {
    return reasons.map(function (reason) { return ({
        operation: probeOperation(reason.code),
        subject_id: reason.subject_id,
        rationale: reason.detail,
    }); });
};
exports.recommendedReconstructionProbes = recommendedReconstructionProbes;
var probeOperation = function (code) {
    if (code.startsWith("owner-") || code.startsWith("authority-routing"))
        return "reconcile_reconstruction_owner";
    if (code.startsWith("verifier-"))
        return "run_reconstruction_verifier";
    if (code.startsWith("package-proof"))
        return "verify_reconstruction_package";
    if (code === "active-contradiction")
        return "resolve_contradiction";
    if (code === "active-unknown")
        return "probe_residual_unknown";
    return "update_authoritative_inventory";
};
var evaluateReconstructionSurfaces = function (context) {
    for (var _i = 0, _a = context.boundary.required_surface_ids; _i < _a.length; _i++) {
        var surfaceId = _a[_i];
        var surface = context.surfaces.get(surfaceId);
        if (surface === undefined) {
            addReason(context, "surface-missing", surfaceId, "Required surface is absent from the authoritative inventory.");
            continue;
        }
        addEvidence(context, surface.evidence_ids);
        for (var _b = 0, _c = surface.dependency_surface_ids; _b < _c.length; _b++) {
            var dependencyId = _c[_b];
            if (!context.surfaces.has(dependencyId))
                addReason(context, "dependency-surface-missing", surfaceId, "Declared dependency surface is absent: ".concat(dependencyId));
        }
        evaluateOwner(context, surfaceId);
    }
};
exports.evaluateReconstructionSurfaces = evaluateReconstructionSurfaces;
var evaluateOwner = function (context, surfaceId) {
    var _a, _b;
    var owners = (_a = context.ownersBySurface.get(surfaceId)) !== null && _a !== void 0 ? _a : [];
    if (owners.length === 0) {
        addReason(context, "owner-missing", surfaceId, "Required surface has no reconstructed owner or explicit disposition.");
        return;
    }
    if (owners.length > 1) {
        addReason(context, "owner-duplicate", surfaceId, "Required surface has conflicting ownership declarations.");
        return;
    }
    var owner = (_b = owners[0]) === null || _b === void 0 ? void 0 : _b.ownership;
    if (owner === undefined)
        return;
    if (owner.disposition !== "implemented") {
        if (!context.boundary.allowed_dispositions.includes(owner.disposition))
            addReason(context, "disposition-not-allowed", surfaceId, "".concat(owner.disposition, " is not allowed by this completion boundary."));
        return;
    }
    var ownerChecks = [
        [
            owner.path_state === "missing",
            "owner-path-missing",
            "Declared owner path is missing.",
        ],
        [
            owner.path_state === "unknown",
            "owner-path-unknown",
            "Declared owner path has not been checked.",
        ],
        [
            owner.package_state === "missing",
            "owner-undistributed",
            "Declared owner is absent from the distributable.",
        ],
        [
            owner.package_state === "unknown",
            "owner-distribution-unknown",
            "Owner distribution state is unknown.",
        ],
        [
            owner.authority_route === "detected",
            "authority-routing-detected",
            "Reconstructed owner routes into the authority.",
        ],
        [
            owner.authority_route === "unknown",
            "authority-routing-unknown",
            "Authority independence has not been established.",
        ],
    ];
    for (var _i = 0, ownerChecks_1 = ownerChecks; _i < ownerChecks_1.length; _i++) {
        var _c = ownerChecks_1[_i], matches = _c[0], code = _c[1], detail = _c[2];
        if (matches)
            addReason(context, code, surfaceId, detail);
    }
};
var evaluateReconstructionClaims = function (context) {
    var _a;
    var indexes = createVerifierIndexes(context);
    for (var _i = 0, _b = context.boundary.required_claim_ids; _i < _b.length; _i++) {
        var claimId = _b[_i];
        var claim = context.claims.get(claimId);
        if (claim === undefined) {
            addReason(context, "claim-missing", claimId, "Required finite claim is absent.");
            continue;
        }
        var contracts = (_a = indexes.contractsByClaim.get(claimId)) !== null && _a !== void 0 ? _a : [];
        if (contracts.length === 0) {
            addReason(context, "verifier-missing", claimId, "No verifier contract covers this claim.");
            continue;
        }
        if (contracts.length > 1) {
            addReason(context, "verifier-duplicate", claimId, "Multiple verifier contracts claim primary coverage.");
            continue;
        }
        var contract = contracts[0];
        if (contract !== undefined)
            evaluateVerifierResult(context, claim, contract, indexes);
    }
};
exports.evaluateReconstructionClaims = evaluateReconstructionClaims;
var createVerifierIndexes = function (context) {
    var _a;
    var coverage = context.coverage;
    var contractsByClaim = new Map();
    for (var _i = 0, _b = coverage.verifier_contracts; _i < _b.length; _i++) {
        var contract = _b[_i];
        for (var _c = 0, _d = new Set(contract.claim_ids); _c < _d.length; _c++) {
            var claimId = _d[_c];
            var contracts = (_a = contractsByClaim.get(claimId)) !== null && _a !== void 0 ? _a : [];
            contracts.push(contract);
            contractsByClaim.set(claimId, contracts);
        }
    }
    return {
        contractsByClaim: contractsByClaim,
        latestResultsByVerifier: (0, reconstructionCoverageVerifierResults_js_1.latestVerifierObservationsByVerifier)(coverage.verifier_results),
        artifactDigests: new Set(coverage.artifacts.map(function (_a) {
            var value = _a.artifact_sha256;
            return value;
        })),
        ownerDigests: new Set(coverage.owners.flatMap(function (_a) {
            var ownership = _a.ownership;
            return ownership.disposition === "implemented" ? [ownership.owner_sha256] : [];
        })),
        surfaces: context.surfaces,
        artifacts: context.artifacts,
        ownersBySurface: context.ownersBySurface,
    };
};
var evaluateVerifierResult = function (context, claim, contract, indexes) {
    var latestResults = indexes.latestResultsByVerifier.get(contract.verifier_id);
    if (latestResults === undefined) {
        addReason(context, "verifier-result-missing", claim.claim_id, "Verifier has no recorded result.");
        return;
    }
    addEvidence(context, latestResults.flatMap(function (_a) {
        var result = _a.result;
        return result.evidence_ids;
    }));
    var latest = latestResults[0];
    if (latest === undefined)
        return;
    if (!latestResults.every(function (candidate) {
        return (0, reconstructionCoverageVerifierResults_js_1.sameVerifierAssessment)(latest.result, candidate.result);
    })) {
        addReason(context, "verifier-result-ambiguous", claim.claim_id, "Latest verifier observations have conflicting assessment content.");
        return;
    }
    var comparable = latestResults.find(function (_a) {
        var result = _a.result;
        return (0, reconstructionCoverageEvidence_js_1.verifierHasComparableEvidence)(result, contract, context.evidenceById);
    });
    if (comparable === undefined) {
        addReason(context, "verifier-result-incompatible", claim.claim_id, "Latest verifier observation has no cited Evidence with comparable ".concat(contract.authority, " authority and confidence."));
        return;
    }
    var result = comparable.result;
    if (!verifierResultMatchesContract(claim, contract, result, indexes)) {
        addReason(context, "verifier-result-incompatible", claim.claim_id, "Latest verifier result does not match current artifacts, owners, dimensions, authority, normalization, repeats, or contract.");
        return;
    }
    var cutoffEpochMs = context.nowEpochMs - contract.max_age_ms;
    if ((0, offsetDateTime_js_1.compareOffsetDateTimeInstants)(comparable.instant, context.nowInstant) > 0 ||
        (cutoffEpochMs >= -Number.MAX_SAFE_INTEGER &&
            (0, offsetDateTime_js_1.compareOffsetDateTimeInstants)(comparable.instant, (0, offsetDateTime_js_1.offsetDateTimeInstantFromEpochMilliseconds)(cutoffEpochMs)) < 0)) {
        addReason(context, "verifier-result-stale", claim.claim_id, "Latest compatible verifier result is stale.");
        return;
    }
    if (result.status === "fail")
        addReason(context, "verifier-failed", claim.claim_id, "Latest compatible verifier result failed.");
    else if (result.status !== "pass")
        addReason(context, "verifier-unknown", claim.claim_id, "Latest compatible verifier result is ".concat(result.status, "."));
};
var verifierResultMatchesContract = function (claim, contract, result, indexes) {
    var expectedArtifactDigests = claim.surface_ids.flatMap(function (surfaceId) {
        var surface = indexes.surfaces.get(surfaceId);
        var artifact = surface === undefined
            ? undefined
            : indexes.artifacts.get(surface.artifact_id);
        return artifact === undefined ? [] : [artifact.artifact_sha256];
    });
    var expectedOwnerDigests = claim.surface_ids.flatMap(function (surfaceId) {
        var _a;
        return ((_a = indexes.ownersBySurface.get(surfaceId)) !== null && _a !== void 0 ? _a : []).flatMap(function (_a) {
            var ownership = _a.ownership;
            return ownership.disposition === "implemented" ? [ownership.owner_sha256] : [];
        });
    });
    return (result.contract_sha256 === contract.contract_sha256 &&
        result.normalization_sha256 === contract.normalization_sha256 &&
        result.covered_claim_ids.includes(claim.claim_id) &&
        result.covered_claim_ids.every(function (item) {
            return contract.claim_ids.includes(item);
        }) &&
        claim.required_dimensions.every(function (item) {
            return contract.dimensions.includes(item);
        }) &&
        claim.required_dimensions.every(function (item) {
            return result.covered_dimensions.includes(item);
        }) &&
        result.covered_dimensions.every(function (item) {
            return contract.dimensions.includes(item);
        }) &&
        result.artifact_sha256s.every(function (item) {
            return indexes.artifactDigests.has(item);
        }) &&
        expectedArtifactDigests.every(function (item) {
            return result.artifact_sha256s.includes(item);
        }) &&
        result.owner_sha256s.every(function (item) { return indexes.ownerDigests.has(item); }) &&
        expectedOwnerDigests.every(function (item) { return result.owner_sha256s.includes(item); }) &&
        result.repeats >= contract.minimum_repeats &&
        claim.required_authority === contract.authority);
};
var evaluateReconstructionCoverageRisks = function (context) {
    for (var _i = 0, _a = context.coverage.residual_unknown_ids; _i < _a.length; _i++) {
        var unknownId = _a[_i];
        if (!context.boundary.allowed_unknown_ids.includes(unknownId))
            addReason(context, "active-unknown", unknownId, "Active residual unknown is not permitted by the completion boundary.");
    }
    for (var _b = 0, _c = context.coverage.contradictions; _b < _c.length; _b++) {
        var contradiction = _c[_b];
        if (contradiction.status === "active" &&
            (contradiction.surface_ids.some(function (id) {
                return context.boundary.required_surface_ids.includes(id);
            }) ||
                contradiction.claim_ids.some(function (id) {
                    return context.boundary.required_claim_ids.includes(id);
                }))) {
            addEvidence(context, contradiction.evidence_ids);
            addReason(context, "active-contradiction", contradiction.contradiction_id, "Active contradiction affects the completion boundary.");
        }
    }
};
exports.evaluateReconstructionCoverageRisks = evaluateReconstructionCoverageRisks;
var evaluateReconstructionPackageProofs = function (context) {
    var requiredArtifactDigests = context.boundary.required_surface_ids.flatMap(function (surfaceId) {
        var surface = context.surfaces.get(surfaceId);
        var artifact = surface === undefined
            ? undefined
            : context.artifacts.get(surface.artifact_id);
        return artifact === undefined ? [] : [artifact.artifact_sha256];
    });
    var _loop_1 = function (kind) {
        var proofs = context.coverage.package_proofs.filter(function (proof) { return proof.kind === kind; });
        var applicable = function (proof) {
            return requiredArtifactDigests.every(function (digest) {
                return proof.artifact_sha256s.includes(digest);
            }) && (0, reconstructionCoverageEvidence_js_1.packageProofHasComparableEvidence)(proof, context.evidenceById);
        };
        var passing = proofs.find(function (proof) { return proof.status === "pass" && applicable(proof); });
        if (passing !== undefined) {
            addEvidence(context, passing.evidence_ids);
            return "continue";
        }
        var failing = proofs.find(function (proof) { return proof.status === "fail" && applicable(proof); });
        if (failing !== undefined) {
            addEvidence(context, failing.evidence_ids);
            addReason(context, "package-proof-failed", kind, "Required package or integration proof failed.");
        }
        else if (proofs.length > 0) {
            addEvidence(context, proofs.flatMap(function (_a) {
                var evidence_ids = _a.evidence_ids;
                return evidence_ids;
            }));
            addReason(context, "package-proof-unknown", kind, "Required package or integration proof has no qualifying passing Evidence.");
        }
        else
            addReason(context, "package-proof-missing", kind, "Required package or integration proof is missing.");
    };
    for (var _i = 0, _a = context.boundary.required_package_proof_kinds; _i < _a.length; _i++) {
        var kind = _a[_i];
        _loop_1(kind);
    }
};
exports.evaluateReconstructionPackageProofs = evaluateReconstructionPackageProofs;
var addReason = function (context, code, subjectId, detail) {
    context.reasons.push({ code: code, subject_id: subjectId, detail: detail });
};
var addEvidence = function (context, evidenceIds) {
    for (var _i = 0, evidenceIds_1 = evidenceIds; _i < evidenceIds_1.length; _i++) {
        var evidenceId = evidenceIds_1[_i];
        context.evidenceIds.add(evidenceId);
    }
};
