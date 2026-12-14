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
exports.redactExplicitFailure = exports.redactExplicitPointer = void 0;
var analysisErrorCore_js_1 = require("./analysisErrorCore.js");
var explicitSensitiveValues_js_1 = require("./explicitSensitiveValues.js");
var providerAdapterError_js_1 = require("./providerAdapterError.js");
var providerCleanupError_js_1 = require("./providerCleanupError.js");
/** Keep a real JSON-pointer ancestor when a property identity is explicitly excluded. */
var redactExplicitPointer = function (pointer, values) {
    var parent = "";
    var _loop_1 = function (segment) {
        var decoded = segment.replaceAll("~1", "/").replaceAll("~0", "~");
        var child = "".concat(parent, "/").concat(segment);
        if (values.some(function (literal) { return decoded.includes(literal) || child.includes(literal); }))
            return { value: parent };
        parent = child;
    };
    for (var _i = 0, _a = pointer.split("/").slice(1); _i < _a.length; _i++) {
        var segment = _a[_i];
        var state_1 = _loop_1(segment);
        if (typeof state_1 === "object")
            return state_1.value;
    }
    return parent;
};
exports.redactExplicitPointer = redactExplicitPointer;
/** Exclude explicit literals from common acquisition/decoder failures, preserving typed diagnostics. */
var redactExplicitFailure = function (error, values) {
    var _a;
    if (values.length === 0)
        return error;
    var text = function (value) { return (0, explicitSensitiveValues_js_1.redactExplicitText)(value, values); };
    var path = function (parts, ordinaryNames) {
        var retained = [];
        var _loop_2 = function (part) {
            if (typeof part !== "string") {
                retained.push(part);
            }
            else if (!ordinaryNames && part.startsWith("/")) {
                var pointer = (0, exports.redactExplicitPointer)(part, values);
                retained.push(pointer);
                if (pointer !== part)
                    return "break";
            }
            else {
                if (values.some(function (literal) { return part.includes(literal); }))
                    return "break";
                retained.push(part);
            }
        };
        for (var _i = 0, parts_1 = parts; _i < parts_1.length; _i++) {
            var part = parts_1[_i];
            var state_2 = _loop_2(part);
            if (state_2 === "break")
                break;
        }
        return retained;
    };
    var diagnostics = function (value) {
        return Object.fromEntries(Object.entries(value)
            .filter(function (_a) {
            var key = _a[0];
            return !values.some(function (literal) { return key.includes(literal); });
        })
            .map(function (_a) {
            var key = _a[0], item = _a[1];
            return [key, visit(item)];
        }));
    };
    var visit = function (value) {
        if (typeof value === "string")
            return text(value);
        if (Array.isArray(value))
            return value.map(visit);
        if (typeof value === "object" && value !== null)
            return diagnostics(value);
        return value;
    };
    var context = __assign(__assign(__assign({ cause: error }, (error.diagnostics === undefined
        ? {}
        : { diagnostics: diagnostics(error.diagnostics) })), (error.capturedOutput === undefined
        ? {}
        : {
            capturedOutput: __assign(__assign({}, error.capturedOutput), { stdout: text(error.capturedOutput.stdout), stderr: text(error.capturedOutput.stderr) }),
        })), (error.cleanup === undefined
        ? {}
        : {
            cleanup: {
                reason: text(error.cleanup.reason),
                resources: error.cleanup.resources.map(text),
            },
        }));
    if (error instanceof analysisErrorCore_js_1.AnalysisCancelledError)
        return new analysisErrorCore_js_1.AnalysisCancelledError(error.operation, __assign(__assign({}, context), { partialObservation: error.partialObservation }));
    if (error instanceof analysisErrorCore_js_1.AnalysisTimeoutError)
        return new analysisErrorCore_js_1.AnalysisTimeoutError(error.operation, error.timeoutMs, __assign(__assign({}, context), { partialObservation: error.partialObservation }));
    if (error instanceof analysisErrorCore_js_1.AnalysisAccessDeniedError)
        return new analysisErrorCore_js_1.AnalysisAccessDeniedError(error.operation, text(error.path), error.systemCode, context);
    if (error instanceof analysisErrorCore_js_1.AnalysisArtifactChangedError)
        return new analysisErrorCore_js_1.AnalysisArtifactChangedError(error.operation, text(error.path), text(error.reason), context);
    if (error instanceof analysisErrorCore_js_1.AnalysisInputError)
        return new analysisErrorCore_js_1.AnalysisInputError(error.operation, context, error.issues.map(function (issue) { return (__assign(__assign(__assign(__assign({}, issue), { 
            // Unknown-argument paths contain literal field names, including names
            // beginning with '/'; they are not producer JSON-pointer coordinates.
            path: path(issue.path, issue.reason === "unknown_argument") }), (issue.message === undefined
            ? {}
            : { message: text(issue.message) })), (issue.expected === undefined
            ? {}
            : { expected: visit(issue.expected) }))); }));
    if (error instanceof analysisErrorCore_js_1.AnalysisOutputError)
        return new analysisErrorCore_js_1.AnalysisOutputError(error.operation, text(error.reason), context);
    if (error instanceof analysisErrorCore_js_1.AnalysisCapabilityUnavailableError)
        return new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(error.providerId, error.operation, text(error.reason), __assign(__assign(__assign({}, context), (error.userMessage === undefined
            ? {}
            : { userMessage: text(error.userMessage) })), (error.retryable ? { retryable: true } : {})));
    if (error instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError)
        return new analysisErrorCore_js_1.AnalysisResourceConstraintError(error.operation, error.resource, text(error.reason), error.reportedLimits === null ? null : diagnostics(error.reportedLimits), __assign(__assign(__assign({}, context), (error.remediationAction === undefined
            ? {}
            : { remediationAction: text(error.remediationAction) })), (error.retryable === undefined
            ? {}
            : { retryable: error.retryable })));
    if (error instanceof providerCleanupError_js_1.ProviderCleanupError)
        return new providerCleanupError_js_1.ProviderCleanupError(error.providerId, error.cleanupResources.map(text), diagnostics((_a = error.diagnostics) !== null && _a !== void 0 ? _a : {}), { operation: error.operation, cause: error });
    if (error instanceof providerAdapterError_js_1.ProviderAdapterError)
        return new providerAdapterError_js_1.ProviderAdapterError(error.providerId, error.operation, context);
    return error;
};
exports.redactExplicitFailure = redactExplicitFailure;
