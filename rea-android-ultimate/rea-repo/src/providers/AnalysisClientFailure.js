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
exports.analysisClientFailureForOperation = void 0;
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var ArtifactFileOperation_js_1 = require("../artifacts/ArtifactFileOperation.js");
/** Attribute producer-owned failure facts without inferring interruption. */
var analysisClientFailureForOperation = function (cause, providerId, operation) {
    var _a, _b;
    if (!(cause instanceof analysisErrorBase_js_1.AnalysisError)) {
        var failure = new providerAdapterError_js_1.ProviderAdapterError(providerId, operation, __assign({ cause: cause }, (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause.cleanup !== undefined
            ? { cleanup: cause.cleanup }
            : {})));
        (0, ArtifactFileOperation_js_1.bindArtifactFileCleanup)(cause, failure);
        return failure;
    }
    if (!(cause instanceof analysisErrorCore_js_1.AnalysisCancelledError) &&
        !(cause instanceof providerAdapterError_js_1.ProviderAdapterError) &&
        !(cause instanceof analysisErrorCore_js_1.AnalysisCapabilityUnavailableError) &&
        !(cause instanceof analysisErrorCore_js_1.AnalysisAccessDeniedError) &&
        !(cause instanceof analysisErrorCore_js_1.AnalysisArtifactChangedError) &&
        !(cause instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError))
        return cause;
    var context = __assign(__assign(__assign(__assign(__assign({ cause: cause }, (cause.cleanupPrimary === undefined
        ? {}
        : {
            cleanupPrimary: (0, exports.analysisClientFailureForOperation)(cause.cleanupPrimary, providerId, operation),
        })), (cause.partialObservation === undefined
        ? {}
        : { partialObservation: cause.partialObservation })), (cause.capturedOutput === undefined
        ? {}
        : { capturedOutput: cause.capturedOutput })), (cause.diagnostics === undefined
        ? {}
        : { diagnostics: cause.diagnostics })), (cause.cleanupIncomplete
        ? {
            cleanup: {
                reason: (_b = (_a = cause.cleanup) === null || _a === void 0 ? void 0 : _a.reason) !== null && _b !== void 0 ? _b : cause.message,
                resources: cause.cleanupResources,
            },
        }
        : {}));
    var result;
    if (cause instanceof analysisErrorCore_js_1.AnalysisCancelledError)
        result = new analysisErrorCore_js_1.AnalysisCancelledError(operation, __assign(__assign({}, context), { cause: cause.cause }));
    else if (cause instanceof analysisErrorCore_js_1.AnalysisCapabilityUnavailableError)
        result = new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(cause.providerId, operation, cause.reason, __assign(__assign(__assign({}, context), (cause.userMessage === undefined
            ? {}
            : { userMessage: cause.userMessage })), { retryable: cause.retryable }));
    else if (cause instanceof analysisErrorCore_js_1.AnalysisAccessDeniedError)
        result = new analysisErrorCore_js_1.AnalysisAccessDeniedError(operation, cause.path, cause.systemCode, context);
    else if (cause instanceof analysisErrorCore_js_1.AnalysisArtifactChangedError)
        result = new analysisErrorCore_js_1.AnalysisArtifactChangedError(operation, cause.path, cause.reason, context);
    else if (cause instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError)
        result = new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, cause.resource, cause.reason, cause.reportedLimits, __assign(__assign(__assign({}, context), (cause.retryable === undefined
            ? {}
            : { retryable: cause.retryable })), (cause.remediationAction === undefined
            ? {}
            : { remediationAction: cause.remediationAction })));
    else
        result = new providerAdapterError_js_1.ProviderAdapterError(providerId, operation, __assign(__assign(__assign({}, context), (cause.userMessage === undefined
            ? {}
            : { userMessage: cause.userMessage })), (cause.remediationAction === undefined
            ? {}
            : { remediationAction: cause.remediationAction })));
    return cause.cleanupIncomplete
        ? result.bindCleanupDependencies([cause])
        : result;
};
exports.analysisClientFailureForOperation = analysisClientFailureForOperation;
