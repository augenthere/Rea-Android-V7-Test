"use strict";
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
exports.reconstructionObligationLedgerClosureDigest = exports.hasReconstructionObligationDiagnostic = exports.reconstructionObligationEvidenceIds = exports.reconstructionObligationDependencyGraph = exports.reconstructionObligationOwnershipGraph = exports.reconstructionObligationReports = exports.reconstructionObligationCoverage = exports.reconstructionObligationLedgerStatus = exports.summarizeReconstructionObligations = void 0;
var canonicalDigest_js_1 = require("./canonicalDigest.js");
var comparisonSemantics_js_1 = require("./comparisonSemantics.js");
var unicodeCodePointOrder_js_1 = require("./unicodeCodePointOrder.js");
/** Derive the ledger summary from the obligation facts. */
var summarizeReconstructionObligations = function (obligations) { return ({
    total: obligations.length,
    required: obligations.filter(function (_a) {
        var required = _a.required;
        return required;
    }).length,
    verified: obligations.filter(function (_a) {
        var status = _a.status;
        return status === "verified";
    }).length,
    required_open: obligations.filter(function (_a) {
        var required = _a.required, status = _a.status;
        return required && status !== "verified";
    }).length,
    by_status: countBy(obligations, [
        "unowned",
        "characterized",
        "implemented",
        "verified",
        "contradicted",
        "blocked",
        "out-of-scope",
        "unknown",
    ], function (_a) {
        var status = _a.status;
        return status;
    }),
    by_application_layer: countBy(obligations, [
        "cli",
        "protocol",
        "electron",
        "persistence",
        "process",
        "runtime",
        "packaging",
        "native-abi",
        "application",
        "other",
    ], function (_a) {
        var application_layer = _a.application_layer;
        return application_layer;
    }),
    by_evidence_authority: countBy(obligations, ["candidate", "observed", "reviewed", "unknown"], function (_a) {
        var source_state = _a.source_state;
        return source_state;
    }),
}); };
exports.summarizeReconstructionObligations = summarizeReconstructionObligations;
/** Derive closure status from required obligations and their diagnostic facts. */
var reconstructionObligationLedgerStatus = function (obligations, limitations) {
    if (obligations.length === 0)
        return "unknown";
    var requiredOpen = obligations.filter(function (_a) {
        var required = _a.required, status = _a.status;
        return required && status !== "verified";
    });
    if (requiredOpen.some(function (_a) {
        var status = _a.status, diagnostics = _a.diagnostics;
        return status === "contradicted" ||
            (0, exports.hasReconstructionObligationDiagnostic)(diagnostics, "verifier-failed");
    }))
        return "failed";
    if (limitations.length > 0)
        return "unknown";
    if (requiredOpen.some(function (_a) {
        var status = _a.status;
        return status === "unknown";
    }))
        return "unknown";
    return requiredOpen.length === 0 ? "ready" : "open";
};
exports.reconstructionObligationLedgerStatus = reconstructionObligationLedgerStatus;
var reconstructionObligationCoverage = function (limitations) { return ({
    status: limitations.length === 0 ? "complete" : "partial",
}); };
exports.reconstructionObligationCoverage = reconstructionObligationCoverage;
var reconstructionObligationReports = function (obligations) { return ({
    missing_owner_obligation_ids: obligationIdsWith(obligations, "missing-owner"),
    missing_verifier_obligation_ids: obligationIdsWith(obligations, "missing-verifier"),
    contradicted_obligation_ids: obligationIdsWith(obligations, "contradiction"),
    residual_unknown_ids: __spreadArray([], new Set(obligations.flatMap(function (_a) {
        var ids = _a.residual_unknown_ids;
        return ids;
    })), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints),
}); };
exports.reconstructionObligationReports = reconstructionObligationReports;
var reconstructionObligationOwnershipGraph = function (obligations) {
    return obligations
        .flatMap(function (obligation) {
        return obligation.binding === null
            ? []
            : [
                {
                    obligation_id: obligation.obligation_id,
                    module_path: obligation.binding.owner.module_path,
                    symbol: obligation.binding.owner.symbol,
                },
            ];
    })
        .sort(obligationEdgeOrder);
};
exports.reconstructionObligationOwnershipGraph = reconstructionObligationOwnershipGraph;
var reconstructionObligationDependencyGraph = function (obligations) {
    return obligations
        .flatMap(function (obligation) {
        return obligation.dependency_obligation_ids.map(function (dependencyId) { return ({
            obligation_id: obligation.obligation_id,
            depends_on_obligation_id: dependencyId,
        }); });
    })
        .sort(obligationEdgeOrder);
};
exports.reconstructionObligationDependencyGraph = reconstructionObligationDependencyGraph;
/** Evidence attached to facts serialized on an obligation. */
var reconstructionObligationEvidenceIds = function (obligations) {
    return __spreadArray([], new Set(obligations.flatMap(function (obligation) { return __spreadArray(__spreadArray(__spreadArray([], obligation.authority_references.map(function (_a) {
        var id = _a.evidence_id;
        return id;
    }), true), obligation.observed_cases.map(function (_a) {
        var id = _a.evidence_id;
        return id;
    }), true), (obligation.binding === null
        ? []
        : __spreadArray(__spreadArray(__spreadArray([], obligation.binding.original_cases.map(function (_a) {
            var id = _a.evidence_id;
            return id;
        }), true), obligation.binding.fixtures.flatMap(function (_a) {
            var ids = _a.evidence_ids;
            return ids;
        }), true), (obligation.binding.verifier === null
            ? []
            : [obligation.binding.verifier.result_evidence_id]), true)), true); })), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
};
exports.reconstructionObligationEvidenceIds = reconstructionObligationEvidenceIds;
var obligationEdgeOrder = function (left, right) {
    return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)((0, comparisonSemantics_js_1.canonicalJson)(left), (0, comparisonSemantics_js_1.canonicalJson)(right));
};
var obligationIdsWith = function (obligations, code) {
    return obligations
        .filter(function (_a) {
        var diagnostics = _a.diagnostics;
        return (0, exports.hasReconstructionObligationDiagnostic)(diagnostics, code);
    })
        .map(function (_a) {
        var id = _a.obligation_id;
        return id;
    })
        .sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
};
var hasReconstructionObligationDiagnostic = function (diagnostics, code) { return diagnostics.some(function (diagnostic) { return diagnostic.code === code; }); };
exports.hasReconstructionObligationDiagnostic = hasReconstructionObligationDiagnostic;
/** Recompute the closure commitment from the fields carried by a ledger. */
var reconstructionObligationLedgerClosureDigest = function (ledger) {
    return (0, canonicalDigest_js_1.digestCanonicalValue)({
        schema: "ReconstructionObligationClosure",
        status: ledger.status,
        coverage: ledger.coverage,
        summary: ledger.summary,
        reports: ledger.reports,
        ownership_graph: ledger.ownership_graph,
        dependency_graph: ledger.dependency_graph,
        obligations: ledger.obligations,
        evidence_links: ledger.evidence_links,
        limitations: ledger.limitations,
    }, "Reconstruction obligation ledger");
};
exports.reconstructionObligationLedgerClosureDigest = reconstructionObligationLedgerClosureDigest;
var countBy = function (items, values, valueFor) {
    return values.map(function (value) { return ({
        key: value,
        count: items.filter(function (item) { return valueFor(item) === value; }).length,
    }); });
};
