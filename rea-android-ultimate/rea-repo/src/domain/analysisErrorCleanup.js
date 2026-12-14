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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.analysisErrorWithCleanupFailure = void 0;
var providerAdapterError_js_1 = require("./providerAdapterError.js");
var analysisErrorProjection_js_1 = require("./analysisErrorProjection.js");
/** Preserve the original lifecycle failure alongside incomplete cleanup. */
var analysisErrorWithCleanupFailure = function (primary, cleanup, operation) {
    if (operation === void 0) { operation = "close_binary"; }
    var projected = (0, analysisErrorProjection_js_1.projectAnalysisError)(cleanup);
    return new providerAdapterError_js_1.ProviderAdapterError(cleanup instanceof providerAdapterError_js_1.ProviderAdapterError ? cleanup.providerId : "rea", operation, __assign(__assign(__assign({ cleanupPrimary: primary, cause: new AggregateError([primary, cleanup], "Analysis failed and cleanup remains incomplete.", { cause: primary }), userMessage: (0, analysisErrorProjection_js_1.projectAnalysisError)(primary).message, remediationAction: projected.remediation.action }, (primary.capturedOutput === undefined
        ? {}
        : { capturedOutput: primary.capturedOutput })), (primary.partialObservation === undefined
        ? {}
        : { partialObservation: primary.partialObservation })), { cleanup: {
            reason: projected.message,
            resources: __spreadArray([], new Set(__spreadArray(__spreadArray([], (primary.cleanupIncomplete ? primary.cleanupResources : []), true), cleanup.cleanupResources, true)), true),
        }, diagnostics: {
            primary_error: (0, analysisErrorProjection_js_1.projectAnalysisError)(primary),
            cleanup_error: projected,
        } }));
};
exports.analysisErrorWithCleanupFailure = analysisErrorWithCleanupFailure;
