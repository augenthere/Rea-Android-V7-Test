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
exports.evaluateReconstructionObligationLedger = void 0;
var evidenceBundle_js_1 = require("../domain/evidenceBundle.js");
var reconstructionObligationLedgerSchemas_js_1 = require("../domain/reconstructionObligationLedgerSchemas.js");
var canonicalDigest_js_1 = require("../domain/canonicalDigest.js");
var reconstructionObligationLedgerIntegrity_js_1 = require("../domain/reconstructionObligationLedgerIntegrity.js");
var ReconstructionObligationAuthority_js_1 = require("./ReconstructionObligationAuthority.js");
var ReconstructionObligationLedgerDiagnostics_js_1 = require("./ReconstructionObligationLedgerDiagnostics.js");
var ReconstructionObligationOriginalCases_js_1 = require("./ReconstructionObligationOriginalCases.js");
var ReconstructionObligationLedgerProjection_js_1 = require("./ReconstructionObligationLedgerProjection.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
var evaluateReconstructionObligationLedger = function (_a) {
    var candidatesInput = _a.candidates, bundleInput = _a.bundle, manifest = _a.manifest, generationLimitations = _a.generationLimitations;
    var bundle = (0, evidenceBundle_js_1.parseEvidenceBundle)(bundleInput);
    var allCandidates = __spreadArray([], candidatesInput, true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.obligation_id, right.obligation_id);
    });
    var orphanManifestIds = findOrphanManifestIds(allCandidates, manifest);
    var candidates = allCandidates;
    var context = createEvaluationContext(candidates, bundle, manifest);
    var obligations = applyDependencyDiagnostics(candidates.map(function (candidate) { return evaluateObligation(candidate, context); }), context);
    var ownershipGraph = (0, reconstructionObligationLedgerIntegrity_js_1.reconstructionObligationOwnershipGraph)(obligations);
    var dependencyGraph = (0, reconstructionObligationLedgerIntegrity_js_1.reconstructionObligationDependencyGraph)(obligations);
    var evidenceLinks = (0, ReconstructionObligationLedgerProjection_js_1.obligationLedgerEvidenceLinks)(obligations, manifest);
    var limitations = ledgerLimitations(generationLimitations, allCandidates.length, orphanManifestIds);
    var coverage = (0, reconstructionObligationLedgerIntegrity_js_1.reconstructionObligationCoverage)(limitations);
    var semantic = {
        coverage: coverage,
        summary: (0, reconstructionObligationLedgerIntegrity_js_1.summarizeReconstructionObligations)(obligations),
        reports: (0, reconstructionObligationLedgerIntegrity_js_1.reconstructionObligationReports)(obligations),
        ownership_graph: ownershipGraph,
        dependency_graph: dependencyGraph,
        obligations: obligations,
        evidence_links: evidenceLinks,
        limitations: limitations,
    };
    var status = (0, reconstructionObligationLedgerIntegrity_js_1.reconstructionObligationLedgerStatus)(obligations, limitations);
    var closureDigest = (0, reconstructionObligationLedgerIntegrity_js_1.reconstructionObligationLedgerClosureDigest)(__assign({ status: status }, semantic));
    return reconstructionObligationLedgerSchemas_js_1.reconstructionObligationLedgerSchema.parse(__assign({ schema: "ReconstructionObligationLedger", ledger_id: "rol_".concat((0, canonicalDigest_js_1.digestCanonicalValue)({
            schema: "ReconstructionObligationLedger",
            evidence_ids: bundle.records.map(function (_a) {
                var id = _a.evidence_id;
                return id;
            }),
            obligation_ids: obligations.map(function (_a) {
                var id = _a.obligation_id;
                return id;
            }),
            closure_digest: closureDigest,
        }, "Reconstruction obligation ledger")), closure_digest: closureDigest, status: status }, semantic));
};
exports.evaluateReconstructionObligationLedger = evaluateReconstructionObligationLedger;
var createEvaluationContext = function (candidates, bundle, manifest) { return ({
    candidates: new Map(candidates.map(function (candidate) { return [candidate.obligation_id, candidate]; })),
    evidence: new Map(bundle.records.map(function (evidence) { return [evidence.evidence_id, evidence]; })),
    bindings: (0, ReconstructionObligationLedgerDiagnostics_js_1.groupManifestBindings)(manifest),
    contradictions: (0, ReconstructionObligationLedgerDiagnostics_js_1.groupManifestContradictions)(manifest),
}); };
var findOrphanManifestIds = function (candidates, manifest) {
    var candidateIds = new Set(candidates.map(function (_a) {
        var obligationId = _a.obligation_id;
        return obligationId;
    }));
    return __spreadArray([], new Set(__spreadArray(__spreadArray([], manifest.bindings.map(function (_a) {
        var obligationId = _a.obligation_id;
        return obligationId;
    }), true), manifest.contradictions.map(function (_a) {
        var obligationId = _a.obligation_id;
        return obligationId;
    }), true).filter(function (obligationId) { return !candidateIds.has(obligationId); })), true).sort();
};
var ledgerLimitations = function (generationLimitations, candidateCount, orphanManifestIds) {
    return __spreadArray([], new Set(__spreadArray(__spreadArray(__spreadArray([], generationLimitations, true), (candidateCount === 0
        ? [
            "No reconstruction obligations were derived; closure cannot be claimed.",
        ]
        : []), true), (orphanManifestIds.length > 0
        ? [
            "Manifest entries reference unknown obligations: ".concat(orphanManifestIds.join(", "), "."),
        ]
        : []), true)), true).sort();
};
var evaluateObligation = function (candidate, context) {
    var _a, _b;
    var bindings = (_a = context.bindings.get(candidate.obligation_id)) !== null && _a !== void 0 ? _a : [];
    var binding = bindings.length === 1 ? ((_b = bindings[0]) !== null && _b !== void 0 ? _b : null) : null;
    var diagnostics = [];
    if (candidate.definitionCount > 1)
        (0, ReconstructionObligationLedgerDiagnostics_js_1.addObligationDiagnostic)(diagnostics, "duplicate-definition", "Multiple candidate definitions share this obligation ID.");
    if (bindings.length === 0)
        (0, ReconstructionObligationLedgerDiagnostics_js_1.addObligationDiagnostic)(diagnostics, "missing-owner", "No reconstruction manifest binding owns this obligation.");
    if (bindings.length > 1)
        (0, ReconstructionObligationLedgerDiagnostics_js_1.addObligationDiagnostic)(diagnostics, "ambiguous-owner", "Multiple reconstruction manifest bindings claim this obligation.");
    if (binding !== null)
        evaluateBinding(candidate, binding, context, diagnostics);
    diagnostics.push.apply(diagnostics, (0, ReconstructionObligationOriginalCases_js_1.originalCaseDiagnostics)(candidate, binding, context.evidence));
    evaluateAuthority(candidate, binding, context, diagnostics);
    evaluateDisposition(candidate, diagnostics);
    diagnostics.push.apply(diagnostics, (0, ReconstructionObligationLedgerDiagnostics_js_1.contradictionDiagnostics)(candidate.obligation_id, context.contradictions, context.evidence));
    for (var _i = 0, _c = candidate.residual_unknown_ids; _i < _c.length; _i++) {
        var unknownId = _c[_i];
        (0, ReconstructionObligationLedgerDiagnostics_js_1.addObligationDiagnostic)(diagnostics, "residual-unknown", "Residual unknown remains visible: ".concat(unknownId, "."));
    }
    for (var _d = 0, _e = candidate.unavailable_authority; _d < _e.length; _d++) {
        var unavailable = _e[_d];
        (0, ReconstructionObligationLedgerDiagnostics_js_1.addObligationDiagnostic)(diagnostics, "unavailable-authority", unavailable);
    }
    return {
        obligation_id: candidate.obligation_id,
        obligation_version: candidate.obligation_version,
        title: candidate.title,
        origin: candidate.origin,
        application_layer: candidate.application_layer,
        family: candidate.family,
        target: candidate.target,
        authority_references: candidate.authority_references,
        source_state: candidate.source_state,
        observed_cases: (0, ReconstructionObligationOriginalCases_js_1.originalCasesFor)(candidate, binding),
        required: candidate.required,
        required_case_kinds: candidate.required_case_kinds,
        required_original_authority: candidate.required_original_authority,
        required_fixture_authority: candidate.required_fixture_authority,
        required_verifier_authority: candidate.required_verifier_authority,
        requires_parser_type: candidate.requires_parser_type,
        dependency_obligation_ids: candidate.dependency_obligation_ids,
        residual_unknown_ids: candidate.residual_unknown_ids,
        unavailable_authority: candidate.unavailable_authority,
        required_next_evidence: candidate.required_next_evidence,
        binding: binding,
        status: obligationStatus(candidate, binding, diagnostics),
        diagnostics: (0, ReconstructionObligationLedgerDiagnostics_js_1.uniqueObligationDiagnostics)(diagnostics),
    };
};
var evaluateBinding = function (candidate, binding, context, diagnostics) {
    if (candidate.requires_parser_type && binding.parser_type === null)
        (0, ReconstructionObligationLedgerDiagnostics_js_1.addObligationDiagnostic)(diagnostics, "missing-parser-type", "This boundary requires an explicit parser, schema, and domain type.");
    var _loop_1 = function (caseKind) {
        var fixtures = binding.fixtures.filter(function (_a) {
            var fixtureCase = _a.case_kind;
            return fixtureCase === caseKind;
        });
        if (fixtures.length === 0) {
            (0, ReconstructionObligationLedgerDiagnostics_js_1.addObligationDiagnostic)(diagnostics, "missing-case", "Required ".concat(caseKind, " fixture is missing."));
            return "continue";
        }
        for (var _b = 0, fixtures_1 = fixtures; _b < fixtures_1.length; _b++) {
            var fixture = fixtures_1[_b];
            for (var _c = 0, _d = fixture.evidence_ids; _c < _d.length; _c++) {
                var evidenceId = _d[_c];
                if (!context.evidence.has(evidenceId))
                    (0, ReconstructionObligationLedgerDiagnostics_js_1.addObligationDiagnostic)(diagnostics, "missing-case", "".concat(caseKind, " fixture ").concat(fixture.fixture_id, " references Evidence ").concat(evidenceId, ", which is absent from the bundle."));
            }
        }
        if (!fixtures.some(function (fixture) {
            return (0, ReconstructionObligationAuthority_js_1.proofAuthoritySatisfies)(fixture.authority, candidate.required_fixture_authority) &&
                fixture.evidence_ids.every(function (id) {
                    var evidence = context.evidence.get(id);
                    return (evidence !== undefined &&
                        (0, ReconstructionObligationAuthority_js_1.evidenceAuthoritySupportsProof)(evidence, fixture.authority, {
                            obligationId: candidate.obligation_id,
                            fixtureId: fixture.fixture_id,
                            caseKind: fixture.case_kind,
                        }));
                });
        }))
            (0, ReconstructionObligationLedgerDiagnostics_js_1.addObligationDiagnostic)(diagnostics, "weak-fixture-authority", "".concat(caseKind, " fixture lacks ").concat(candidate.required_fixture_authority, " authority or authenticated Evidence."));
    };
    for (var _i = 0, _a = candidate.required_case_kinds; _i < _a.length; _i++) {
        var caseKind = _a[_i];
        _loop_1(caseKind);
    }
    evaluateVerifier(candidate, binding, context, diagnostics);
};
var evaluateVerifier = function (candidate, binding, context, diagnostics) {
    var verifier = binding.verifier;
    if (verifier === null) {
        (0, ReconstructionObligationLedgerDiagnostics_js_1.addObligationDiagnostic)(diagnostics, "missing-verifier", "No verifier claim is bound to this obligation.");
        return;
    }
    if (!verifier.enumerated_obligation_ids.includes(candidate.obligation_id))
        (0, ReconstructionObligationLedgerDiagnostics_js_1.addObligationDiagnostic)(diagnostics, "verifier-does-not-enumerate", "The verifier claim does not enumerate this obligation ID.");
    var resultEvidence = context.evidence.get(verifier.result_evidence_id);
    if (resultEvidence === undefined)
        (0, ReconstructionObligationLedgerDiagnostics_js_1.addObligationDiagnostic)(diagnostics, "missing-verifier-result", "The latest verifier result Evidence is absent from the bundle.");
    if (!(0, ReconstructionObligationAuthority_js_1.proofAuthoritySatisfies)(verifier.authority, candidate.required_verifier_authority) ||
        (resultEvidence !== undefined &&
            !(0, ReconstructionObligationAuthority_js_1.evidenceAuthoritySupportsProof)(resultEvidence, verifier.authority, {
                obligationId: candidate.obligation_id,
                verifierId: verifier.verifier_id,
                claimId: verifier.claim_id,
            })))
        (0, ReconstructionObligationLedgerDiagnostics_js_1.addObligationDiagnostic)(diagnostics, "weak-verifier-authority", "Verifier authority does not satisfy ".concat(candidate.required_verifier_authority, "."));
    if (verifier.status !== "pass")
        (0, ReconstructionObligationLedgerDiagnostics_js_1.addObligationDiagnostic)(diagnostics, "verifier-failed", "Latest verifier status is ".concat(verifier.status, "."));
};
var evaluateAuthority = function (candidate, binding, context, diagnostics) {
    var referenceSatisfied = candidate.authority_references.some(function (reference) {
        var evidence = context.evidence.get(reference.evidence_id);
        return (evidence !== undefined &&
            (candidate.required_original_authority === "static"
                ? ["candidate", "observed"].includes(reference.state)
                : reference.state === "observed") &&
            (0, ReconstructionObligationAuthority_js_1.evidenceSupportsOriginalAuthority)(evidence, candidate.required_original_authority));
    });
    var caseSatisfied = (0, ReconstructionObligationOriginalCases_js_1.originalCasesFor)(candidate, binding).some(function (_a) {
        var evidenceId = _a.evidence_id;
        var evidence = context.evidence.get(evidenceId);
        return (evidence !== undefined &&
            (0, ReconstructionObligationAuthority_js_1.evidenceSupportsOriginalAuthority)(evidence, candidate.required_original_authority));
    });
    var satisfied = referenceSatisfied || caseSatisfied;
    if (!satisfied)
        (0, ReconstructionObligationLedgerDiagnostics_js_1.addObligationDiagnostic)(diagnostics, "static-only", "No ".concat(candidate.required_original_authority, " authority characterizes the original finite behavior."));
};
var evaluateDisposition = function (candidate, diagnostics) {
    if (candidate.disposition === "blocked")
        (0, ReconstructionObligationLedgerDiagnostics_js_1.addObligationDiagnostic)(diagnostics, "blocked", "Reviewed disposition marks this obligation blocked.");
    if (candidate.disposition === "out-of-scope")
        (0, ReconstructionObligationLedgerDiagnostics_js_1.addObligationDiagnostic)(diagnostics, "out-of-scope", "Reviewed disposition marks this obligation out of scope; it remains visible.");
};
var applyDependencyDiagnostics = function (obligations, context) {
    var evaluated = __spreadArray([], obligations, true);
    var _loop_2 = function (pass) {
        var statuses = new Map(evaluated.map(function (_a) {
            var id = _a.obligation_id, status = _a.status;
            return [id, status];
        }));
        var changed = false;
        evaluated = evaluated.map(function (obligation) {
            var diagnostics = __spreadArray([], obligation.diagnostics, true);
            for (var _i = 0, _a = obligation.dependency_obligation_ids; _i < _a.length; _i++) {
                var dependencyId = _a[_i];
                var missing = !context.candidates.has(dependencyId);
                if (missing || statuses.get(dependencyId) !== "verified")
                    (0, ReconstructionObligationLedgerDiagnostics_js_1.addObligationDiagnostic)(diagnostics, missing ? "dependency-missing" : "dependency-open", "Dependency obligation is ".concat(missing ? "missing" : "not verified", ": ").concat(dependencyId, "."));
            }
            var normalized = (0, ReconstructionObligationLedgerDiagnostics_js_1.uniqueObligationDiagnostics)(diagnostics);
            var status = dependencyStatus(obligation.status, normalized);
            changed || (changed = status !== obligation.status);
            return __assign(__assign({}, obligation), { status: status, diagnostics: normalized });
        });
        if (!changed)
            return "break";
    };
    for (var pass = 0; pass < obligations.length; pass += 1) {
        var state_1 = _loop_2(pass);
        if (state_1 === "break")
            break;
    }
    return evaluated;
};
var obligationStatus = function (candidate, binding, diagnostics) {
    if ((0, reconstructionObligationLedgerIntegrity_js_1.hasReconstructionObligationDiagnostic)(diagnostics, "out-of-scope"))
        return "out-of-scope";
    if ((0, reconstructionObligationLedgerIntegrity_js_1.hasReconstructionObligationDiagnostic)(diagnostics, "blocked"))
        return "blocked";
    if ((0, reconstructionObligationLedgerIntegrity_js_1.hasReconstructionObligationDiagnostic)(diagnostics, "contradiction"))
        return "contradicted";
    if ((0, reconstructionObligationLedgerIntegrity_js_1.hasReconstructionObligationDiagnostic)(diagnostics, "duplicate-definition") ||
        (0, reconstructionObligationLedgerIntegrity_js_1.hasReconstructionObligationDiagnostic)(diagnostics, "residual-unknown") ||
        (0, reconstructionObligationLedgerIntegrity_js_1.hasReconstructionObligationDiagnostic)(diagnostics, "unavailable-authority"))
        return "unknown";
    if (binding === null)
        return "unowned";
    if (diagnostics.length === 0)
        return "verified";
    return "implemented";
};
var dependencyStatus = function (status, diagnostics) {
    return ((0, reconstructionObligationLedgerIntegrity_js_1.hasReconstructionObligationDiagnostic)(diagnostics, "dependency-missing") ||
        (0, reconstructionObligationLedgerIntegrity_js_1.hasReconstructionObligationDiagnostic)(diagnostics, "dependency-open")) &&
        !["contradicted", "out-of-scope"].includes(status)
        ? "blocked"
        : status;
};
