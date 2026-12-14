"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveArtifactComparisonEvidence = void 0;
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var AnalysisViewService_js_1 = require("../analysisView/AnalysisViewService.js");
var analysisView_js_1 = require("../../domain/analysisView/analysisView.js");
var evidenceErrors_js_1 = require("../../domain/evidenceErrors.js");
var result_js_1 = require("../../domain/result.js");
/** Resolve only an artifact summary's exact retained owner before comparison. */
var resolveArtifactComparisonEvidence = function (evidence, evidenceById) {
    if (evidence.operation !== "inspect_analysis_view")
        return (0, result_js_1.ok)(evidence);
    var summary = analysisView_js_1.artifactInventorySummaryViewResultSchema.safeParse(evidence.normalized_result);
    if (!summary.success)
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("compare_artifacts", undefined, [
            {
                path: ["evidence"],
                reason: "invalid_value",
                message: "Artifact comparison accepts only an artifact inventory summary from inspect_analysis_view.",
            },
        ]));
    var parentId = summary.data.parent_evidence_id;
    var parent = evidenceById === null || evidenceById === void 0 ? void 0 : evidenceById(parentId);
    if (parent === undefined)
        return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceReferenceError(parentId, "missing", "retained complete artifact inventory Evidence", null));
    var reprojected = (0, AnalysisViewService_js_1.inspectAnalysisViewValidated)({
        source: { kind: "retained-evidence", evidence_id: parentId },
        view: { kind: "summary" },
    }, function (evidenceId) { return (evidenceId === parentId ? parent : undefined); });
    if (!reprojected.ok)
        return reprojected;
    if (reprojected.value.evidence_id !== evidence.evidence_id)
        return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Artifact summary does not match its retained parent inventory."));
    return (0, result_js_1.ok)(parent);
};
exports.resolveArtifactComparisonEvidence = resolveArtifactComparisonEvidence;
