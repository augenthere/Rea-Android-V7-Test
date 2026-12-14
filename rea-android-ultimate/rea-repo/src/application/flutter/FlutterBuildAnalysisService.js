"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FlutterBuildAnalysisService = void 0;
var flutterBuildAnalysis_js_1 = require("../../domain/flutter/flutterBuildAnalysis.js");
var ProviderOperationExecution_js_1 = require("../ProviderOperationExecution.js");
/** Shared CLI/MCP admission, execution, and Evidence composition for Flutter. */
var FlutterBuildAnalysisService = /** @class */ (function () {
    function FlutterBuildAnalysisService(provider) {
        this.provider = provider;
    }
    /** Run one caller-selected Flutter request and retain target identity inline. */
    FlutterBuildAnalysisService.prototype.execute = function (operation, input, options) {
        return (0, ProviderOperationExecution_js_1.executeProviderOperation)(operation, input, options, flutterBuildAnalysis_js_1.flutterRequestSchema, this.provider, "observed");
    };
    return FlutterBuildAnalysisService;
}());
exports.FlutterBuildAnalysisService = FlutterBuildAnalysisService;
