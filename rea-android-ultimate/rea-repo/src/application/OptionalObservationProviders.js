"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.optionalProviderUnavailable = void 0;
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
/** Preserve the module's failure reason through the existing tool error algebra. */
var optionalProviderUnavailable = function (failure, operation) {
    return new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(failure.providerId, operation, "Adapter could not load: ".concat(failure.reason));
};
exports.optionalProviderUnavailable = optionalProviderUnavailable;
