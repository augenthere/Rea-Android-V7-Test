"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
exports.normalizeCaptureFailure = exports.processCaptureCancelled = exports.describeProcessCaptureExecutionFailure = exports.ProcessCaptureError = void 0;
var DarwinProcessRunTokenReader_js_1 = require("../DarwinProcessRunTokenReader.js");
var analysisErrorBase_js_1 = require("../../domain/analysisErrorBase.js");
/** Typed application failure produced by controlled process capture. */
var ProcessCaptureError = /** @class */ (function (_super) {
    __extends(ProcessCaptureError, _super);
    function ProcessCaptureError(message, options) {
        var _a, _b, _c;
        var _this = _super.call(this, message, options) || this;
        _this._tag = "ProcessCaptureError";
        _this.userMessage = (_a = options === null || options === void 0 ? void 0 : options.userMessage) !== null && _a !== void 0 ? _a : message;
        _this.userCategory = options === null || options === void 0 ? void 0 : options.userCategory;
        _this.reason =
            (_b = options === null || options === void 0 ? void 0 : options.reason) !== null && _b !== void 0 ? _b : ((options === null || options === void 0 ? void 0 : options.userCategory) === "cancelled" ? "cancelled" : "capture_failed");
        _this.cleanupIncomplete || (_this.cleanupIncomplete = _this.reason === "cleanup_incomplete");
        _this.executionFailure = (_c = options === null || options === void 0 ? void 0 : options.executionFailure) !== null && _c !== void 0 ? _c : message;
        _this.partialObservation = options === null || options === void 0 ? void 0 : options.partialObservation;
        _this.cleanupReport = options === null || options === void 0 ? void 0 : options.cleanupReport;
        return _this;
    }
    /** Add final capture observations while preserving primary facts and cleanup ownership. */
    ProcessCaptureError.prototype.withFinalization = function (options) {
        var _a, _b, _c, _d;
        var secondary = options.cleanupFailure;
        var resources = __spreadArray([], new Set(__spreadArray(__spreadArray([], this.cleanupResources, true), ((_a = secondary === null || secondary === void 0 ? void 0 : secondary.cleanupResources) !== null && _a !== void 0 ? _a : []), true)), true);
        var executionFailure = (_b = this.executionFailure) !== null && _b !== void 0 ? _b : options.executionFailure;
        var partialObservation = (_c = this.partialObservation) !== null && _c !== void 0 ? _c : options.partialObservation;
        var cleanupReport = (_d = this.cleanupReport) !== null && _d !== void 0 ? _d : options.cleanupReport;
        return new ProcessCaptureError(this.message, __assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign({}, (Object.hasOwn(this, "cause") ? { cause: this.cause } : {})), (this.userMessage === undefined
            ? {}
            : { userMessage: this.userMessage })), (this.userCategory === undefined
            ? {}
            : { userCategory: this.userCategory })), { reason: this.reason }), (this.diagnostics === undefined
            ? {}
            : { diagnostics: this.diagnostics })), (this.capturedOutput === undefined
            ? {}
            : { capturedOutput: this.capturedOutput })), (secondary === undefined
            ? this.cleanup === undefined
                ? {}
                : { cleanup: this.cleanup }
            : { cleanup: { reason: secondary.message, resources: resources } })), (executionFailure === undefined ? {} : { executionFailure: executionFailure })), (partialObservation === undefined ? {} : { partialObservation: partialObservation })), (cleanupReport === undefined ? {} : { cleanupReport: cleanupReport }))).bindCleanupDependencies(__spreadArray([
            this
        ], (secondary === undefined ? [] : [secondary]), true));
    };
    return ProcessCaptureError;
}(analysisErrorBase_js_1.AnalysisError));
exports.ProcessCaptureError = ProcessCaptureError;
/** Return one non-recursive, domain-neutral summary of an execution failure. */
var describeProcessCaptureExecutionFailure = function (failure) {
    if (failure instanceof Error)
        return failure.message || failure.name;
    if (typeof failure === "string")
        return failure;
    if (failure === undefined)
        return undefined;
    return "Process capture failed with a non-error rejection.";
};
exports.describeProcessCaptureExecutionFailure = describeProcessCaptureExecutionFailure;
/** Caller-visible cancellation without exposing capture implementation state. */
var processCaptureCancelled = function () {
    return new ProcessCaptureError("process capture was cancelled", {
        userCategory: "cancelled",
        reason: "cancelled",
        userMessage: "Process capture was cancelled. Start it again when ready.",
    });
};
exports.processCaptureCancelled = processCaptureCancelled;
/** Preserve typed process-inspection preflight failures at the capture boundary. */
var normalizeCaptureFailure = function (cause, signal) {
    if (cause instanceof ProcessCaptureError)
        return cause;
    if (cause instanceof DarwinProcessRunTokenReader_js_1.DarwinProcessOwnershipInspectionError) {
        var normalized = new ProcessCaptureError(cause.message, __assign(__assign(__assign({ cause: cause }, (cause.cancellation === undefined
            ? {}
            : { userCategory: "cancelled", reason: "cancelled" })), (cause.cleanupFailure === undefined
            ? {}
            : {
                cleanup: {
                    reason: cause.cleanupFailure.message,
                    resources: cause.cleanupFailure.cleanupResources,
                },
            })), (cause.capturedOutput === undefined
            ? {}
            : { capturedOutput: cause.capturedOutput })));
        return cause.cleanupFailure === undefined
            ? normalized
            : normalized.bindCleanupDependencies([cause.cleanupFailure]);
    }
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true &&
        (cause === signal.reason ||
            (cause instanceof Error && cause.name === "AbortError")))
        return (0, exports.processCaptureCancelled)();
    return cause;
};
exports.normalizeCaptureFailure = normalizeCaptureFailure;
