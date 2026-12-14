"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.invalidEnhancedInput = void 0;
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var result_js_1 = require("../domain/result.js");
var invalidEnhancedInput = function (name, cause) {
    return Promise.resolve((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(name, { cause: cause })));
};
exports.invalidEnhancedInput = invalidEnhancedInput;
