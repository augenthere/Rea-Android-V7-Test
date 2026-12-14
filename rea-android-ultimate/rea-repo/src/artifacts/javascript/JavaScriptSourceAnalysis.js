"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createJavaScriptSourceAnalysis = void 0;
var JavaScriptAnalysisWorker_js_1 = require("../../javascript/analysis/JavaScriptAnalysisWorker.js");
/** Construct the inert artifact analyzer; resources are acquired on the first source. */
var createJavaScriptSourceAnalysis = function (limits, sourceCount) {
    return new JavaScriptAnalysisWorker_js_1.JavaScriptAnalysisWorker(limits, undefined, sourceCount);
};
exports.createJavaScriptSourceAnalysis = createJavaScriptSourceAnalysis;
