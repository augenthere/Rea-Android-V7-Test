"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.providerConfigurationRefusal = void 0;
var analysisErrorCore_js_1 = require("./analysisErrorCore.js");
/** Convert a provider's host configuration failure into actionable refusal evidence. */
var providerConfigurationRefusal = function (providerId, operation, failure) {
    var _a;
    var remediation = (_a = failure.diagnostics) === null || _a === void 0 ? void 0 : _a.remediation;
    var reason = typeof remediation === "string"
        ? "".concat(failure.message, ". ").concat(remediation, ".")
        : "".concat(failure.message, ".");
    return new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(providerId, operation, reason, {
        cause: failure,
        userMessage: reason,
    });
};
exports.providerConfigurationRefusal = providerConfigurationRefusal;
