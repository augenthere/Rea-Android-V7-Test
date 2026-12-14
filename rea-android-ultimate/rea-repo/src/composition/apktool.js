"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApktoolResourceAnalysisProvider = void 0;
var ApktoolProvider_js_1 = require("../apktool/ApktoolProvider.js");
/** Construct one Apktool provider bound to the caller-selected launcher. */
var createApktoolResourceAnalysisProvider = function (environment) {
    if (environment === void 0) { environment = process.env; }
    return new ApktoolProvider_js_1.ApktoolProvider({ environment: environment });
};
exports.createApktoolResourceAnalysisProvider = createApktoolResourceAnalysisProvider;
