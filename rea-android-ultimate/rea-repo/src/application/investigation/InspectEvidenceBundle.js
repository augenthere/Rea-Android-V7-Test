"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inspectEvidenceBundle = void 0;
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var result_js_1 = require("../../domain/result.js");
var evidenceRecordSummary_js_1 = require("../../domain/evidenceRecordSummary.js");
/** Select complete bundle delivery or discovery metadata without analysis payloads. */
var inspectEvidenceBundle = function (bundle, options) {
    if (options.detail === "complete" && options.filters !== undefined)
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("get_evidence_bundle", undefined, [
            {
                path: ["filters"],
                reason: "invalid_value",
                message: "Record filters require detail: summary; complete returns the canonical bundle.",
                expected: "detail: summary",
            },
        ]));
    return (0, result_js_1.ok)(options.detail === "summary"
        ? (0, evidenceRecordSummary_js_1.summarizeEvidenceBundle)(bundle, options.filters)
        : bundle);
};
exports.inspectEvidenceBundle = inspectEvidenceBundle;
