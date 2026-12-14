"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyzeCapturedWebBundle = void 0;
var webBundleAnalyzerInspection_js_1 = require("./webBundleAnalyzerInspection.js");
var webBundleAnalyzerResult_js_1 = require("./webBundleAnalyzerResult.js");
/** Analyze selected captured JavaScript source without execution. */
var analyzeCapturedWebBundle = function (inspection, sourceMaps) {
    if (sourceMaps === void 0) { sourceMaps = {
        status: "not_requested",
        requested: 0,
        processed: 0,
        items: [],
    }; }
    var accumulator = (0, webBundleAnalyzerInspection_js_1.emptyAccumulator)();
    var sourceScripts = inspection.scripts.items.filter(webBundleAnalyzerInspection_js_1.isIncludedScript);
    for (var _i = 0, sourceScripts_1 = sourceScripts; _i < sourceScripts_1.length; _i++) {
        var script = sourceScripts_1[_i];
        (0, webBundleAnalyzerInspection_js_1.analyzeScript)(script, accumulator);
    }
    return (0, webBundleAnalyzerResult_js_1.buildWebBundleAnalysis)(inspection, sourceScripts, sourceMaps, accumulator);
};
exports.analyzeCapturedWebBundle = analyzeCapturedWebBundle;
