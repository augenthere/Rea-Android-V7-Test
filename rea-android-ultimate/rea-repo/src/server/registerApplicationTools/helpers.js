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
exports.recordResult = void 0;
var recordResult = function (options, contract, evidence, unknownKind) {
    var _a, _b;
    var recorded = unknownKind === undefined
        ? (_a = options.recordEvidence) === null || _a === void 0 ? void 0 : _a.call(options, evidence)
        : (_b = options.recordEvidenceWithUnknown) === null || _b === void 0 ? void 0 : _b.call(options, evidence, unknownRegistration(evidence, unknownKind));
    return options.delivery.toEvidenceToolResult(evidence, contract, recorded);
};
exports.recordResult = recordResult;
var unknownRegistration = function (evidence, kind) { return ({
    // Scope unknown identity to the comparison while keeping exact replays stable.
    question: "".concat(kind === "application-version-comparison"
        ? "Which application entities remain unmatched or ambiguous across these versions?"
        : kind === "source-to-bundle-comparison"
            ? "Which historical source files remain unmatched or ambiguously mapped to the shipped bundle?"
            : "Which selected JavaScript export return shapes remain dynamic, incomplete, or ambiguously paired?", " (comparison ").concat(evidence.evidence_id, ")"),
    severity: "medium",
    domain: kind,
    supporting_evidence_ids: [evidence.evidence_id],
    contradicting_evidence_ids: [],
    required_authority: "shipped-artifact",
    required_confidence: "observed",
    required_environment: null,
    recommended_probes: __spreadArray([
        {
            operation: "analyze_javascript_application",
            rationale: "Repeat static reconstruction with complete artifacts and source maps when available.",
        }
    ], (kind === "application-version-comparison"
        ? [
            {
                operation: "reconcile_javascript_runtime",
                rationale: "Add passive runtime Evidence without promoting it to static fact.",
            },
        ]
        : []), true),
    relationships: [],
}); };
