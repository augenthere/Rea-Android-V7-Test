"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analysisViewInputError = exports.INSPECT_ANALYSIS_VIEW_OPERATION = void 0;
var analysisErrorCore_js_1 = require("../analysisErrorCore.js");
exports.INSPECT_ANALYSIS_VIEW_OPERATION = "inspect_analysis_view";
/** Construct a typed input failure for one selected-view constraint. */
var analysisViewInputError = function (issues) {
    return new analysisErrorCore_js_1.AnalysisInputError(exports.INSPECT_ANALYSIS_VIEW_OPERATION, undefined, issues);
};
exports.analysisViewInputError = analysisViewInputError;
