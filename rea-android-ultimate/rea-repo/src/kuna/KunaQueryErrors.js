"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.kunaQueryFailureForCaller = void 0;
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
/** Keep one producer failure immutable while each waiter receives its context. */
var kunaQueryFailureForCaller = function (source, operation) {
    if (!("operation" in source) ||
        typeof source.operation !== "string" ||
        source.operation === operation)
        return source;
    var diagnostics = __assign(__assign({}, source.diagnostics), { producer_operation: source.operation });
    var options = __assign(__assign(__assign(__assign(__assign({ cause: source, diagnostics: diagnostics }, (source.capturedOutput === undefined
        ? {}
        : { capturedOutput: source.capturedOutput })), (source.cleanup === undefined ? {} : { cleanup: source.cleanup })), (source.partialObservation === undefined
        ? {}
        : { partialObservation: source.partialObservation })), (source.userMessage === undefined
        ? {}
        : { userMessage: source.userMessage })), ("remediationAction" in source &&
        typeof source.remediationAction === "string"
        ? { remediationAction: source.remediationAction }
        : {}));
    // The command owner keeps the original cleanup failure and its supervisor.
    // This contextual diagnostic retains that source as its cause and every resource.
    if (source instanceof providerCleanupError_js_1.ProviderCleanupError)
        return new providerCleanupError_js_1.ProviderCleanupError(source.providerId, source.cleanupResources, diagnostics, __assign({ operation: operation, cause: source }, (source.partialObservation === undefined
            ? {}
            : { partialObservation: source.partialObservation })));
    if (source instanceof analysisErrorCore_js_1.AnalysisTimeoutError)
        return new analysisErrorCore_js_1.AnalysisTimeoutError(operation, source.timeoutMs, options);
    if (source instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError)
        return new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, source.resource, source.reason, source.reportedLimits, __assign(__assign({}, options), (source.retryable === undefined
            ? {}
            : { retryable: source.retryable })));
    if (source instanceof analysisErrorCore_js_1.AnalysisOutputError)
        return new analysisErrorCore_js_1.AnalysisOutputError(operation, source.reason, __assign(__assign({}, options), { cleanupOnly: source.cleanupOnly }));
    if (source instanceof providerAdapterError_js_1.ProviderAdapterError)
        return new providerAdapterError_js_1.ProviderAdapterError(source.providerId, operation, options);
    if (source instanceof analysisErrorCore_js_1.AnalysisCancelledError)
        return new analysisErrorCore_js_1.AnalysisCancelledError(operation, options);
    if (source instanceof analysisErrorCore_js_1.AnalysisArtifactChangedError)
        return new analysisErrorCore_js_1.AnalysisArtifactChangedError(operation, source.path, source.reason, options);
    // Preserve unfamiliar error variants rather than flattening their semantics.
    return source;
};
exports.kunaQueryFailureForCaller = kunaQueryFailureForCaller;
