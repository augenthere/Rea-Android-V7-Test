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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalysisArtifactChangedError = exports.AnalysisAccessDeniedError = exports.AnalysisTimeoutError = exports.AnalysisCancelledError = exports.AnalysisCapabilityUnavailableError = exports.AnalysisOutputError = exports.AnalysisInputError = exports.AnalysisProtocolError = exports.AnalysisResourceConstraintError = exports.ANALYSIS_RESOURCE_KINDS = exports.AnalysisUnsupportedTargetError = void 0;
var analysisErrorBase_js_1 = require("./analysisErrorBase.js");
/** A readable supplied artifact lies outside this operation's supported target formats. */
var AnalysisUnsupportedTargetError = /** @class */ (function (_super) {
    __extends(AnalysisUnsupportedTargetError, _super);
    function AnalysisUnsupportedTargetError(operation, path, reason, options) {
        var _this = _super.call(this, "Unsupported target for ".concat(operation, " at ").concat(path, ": ").concat(reason), options) || this;
        _this.operation = operation;
        _this.path = path;
        _this.reason = reason;
        _this._tag = "AnalysisUnsupportedTargetError";
        _this.remediationAction = options === null || options === void 0 ? void 0 : options.remediationAction;
        return _this;
    }
    return AnalysisUnsupportedTargetError;
}(analysisErrorBase_js_1.AnalysisError));
exports.AnalysisUnsupportedTargetError = AnalysisUnsupportedTargetError;
/** An analysis or transport resource failure, distinct from malformed input or unsupported coverage. */
exports.ANALYSIS_RESOURCE_KINDS = [
    "memory",
    "cpu",
    "file-size",
    "transport",
    "capacity",
];
/** A measured resource constraint or bounded admission refusal. */
var AnalysisResourceConstraintError = /** @class */ (function (_super) {
    __extends(AnalysisResourceConstraintError, _super);
    function AnalysisResourceConstraintError(operation, resource, reason, reportedLimits, options) {
        var _this = _super.call(this, "Resource constraint during ".concat(operation, ": ").concat(reason), options) || this;
        _this.operation = operation;
        _this.resource = resource;
        _this.reason = reason;
        _this.reportedLimits = reportedLimits;
        _this._tag = "AnalysisResourceConstraintError";
        _this.remediationAction = options === null || options === void 0 ? void 0 : options.remediationAction;
        _this.retryable = options === null || options === void 0 ? void 0 : options.retryable;
        return _this;
    }
    return AnalysisResourceConstraintError;
}(analysisErrorBase_js_1.AnalysisError));
exports.AnalysisResourceConstraintError = AnalysisResourceConstraintError;
/** Provider-neutral invalid analysis input or output at an application boundary. */
var AnalysisProtocolError = /** @class */ (function (_super) {
    __extends(AnalysisProtocolError, _super);
    function AnalysisProtocolError() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this._tag = "AnalysisProtocolError";
        return _this;
    }
    return AnalysisProtocolError;
}(analysisErrorBase_js_1.AnalysisError));
exports.AnalysisProtocolError = AnalysisProtocolError;
/** Caller input failed provider-neutral application parsing. */
var AnalysisInputError = /** @class */ (function (_super) {
    __extends(AnalysisInputError, _super);
    function AnalysisInputError(operation, options, issues) {
        if (issues === void 0) { issues = []; }
        var _this = _super.call(this, "Invalid analysis input for ".concat(operation), options) || this;
        _this.operation = operation;
        _this.issues = issues;
        _this._tag = "AnalysisInputError";
        _this.userMessage = options === null || options === void 0 ? void 0 : options.userMessage;
        return _this;
    }
    return AnalysisInputError;
}(analysisErrorBase_js_1.AnalysisError));
exports.AnalysisInputError = AnalysisInputError;
/** Provider output failed provider-neutral application parsing. */
var AnalysisOutputError = /** @class */ (function (_super) {
    __extends(AnalysisOutputError, _super);
    function AnalysisOutputError(operation, reason, options) {
        var _a;
        var _this = _super.call(this, "Invalid analysis output for ".concat(operation, ": ").concat(reason), options) || this;
        _this.operation = operation;
        _this.reason = reason;
        _this._tag = "AnalysisOutputError";
        _this.userMessage = options === null || options === void 0 ? void 0 : options.userMessage;
        _this.remediationAction = options === null || options === void 0 ? void 0 : options.remediationAction;
        _this.cleanupOnly = (_a = options === null || options === void 0 ? void 0 : options.cleanupOnly) !== null && _a !== void 0 ? _a : false;
        return _this;
    }
    return AnalysisOutputError;
}(analysisErrorBase_js_1.AnalysisError));
exports.AnalysisOutputError = AnalysisOutputError;
/** Selected provider cannot execute a declared analysis operation. */
var AnalysisCapabilityUnavailableError = /** @class */ (function (_super) {
    __extends(AnalysisCapabilityUnavailableError, _super);
    function AnalysisCapabilityUnavailableError(providerId, operation, reason, options) {
        var _this = _super.call(this, "Provider ".concat(providerId, " cannot execute ").concat(operation, ": ").concat(reason), options) || this;
        _this.providerId = providerId;
        _this.operation = operation;
        _this.reason = reason;
        _this._tag = "AnalysisCapabilityUnavailableError";
        _this.userMessage = options === null || options === void 0 ? void 0 : options.userMessage;
        _this.retryable = (options === null || options === void 0 ? void 0 : options.retryable) === true && !_this.cleanupIncomplete;
        return _this;
    }
    return AnalysisCapabilityUnavailableError;
}(analysisErrorBase_js_1.AnalysisError));
exports.AnalysisCapabilityUnavailableError = AnalysisCapabilityUnavailableError;
/** Caller cancellation won before provider-neutral work completed. */
var AnalysisCancelledError = /** @class */ (function (_super) {
    __extends(AnalysisCancelledError, _super);
    function AnalysisCancelledError(operation, options) {
        var _this = _super.call(this, "Analysis operation was cancelled: ".concat(operation), options) || this;
        _this.operation = operation;
        _this._tag = "AnalysisCancelledError";
        return _this;
    }
    return AnalysisCancelledError;
}(analysisErrorBase_js_1.AnalysisError));
exports.AnalysisCancelledError = AnalysisCancelledError;
/** Provider-neutral operation exceeded its declared execution deadline. */
var AnalysisTimeoutError = /** @class */ (function (_super) {
    __extends(AnalysisTimeoutError, _super);
    function AnalysisTimeoutError(operation, timeoutMs, options) {
        var _this = _super.call(this, "Analysis operation timed out after ".concat(String(timeoutMs), "ms: ").concat(operation), options) || this;
        _this.operation = operation;
        _this.timeoutMs = timeoutMs;
        _this._tag = "AnalysisTimeoutError";
        _this.userMessage = options === null || options === void 0 ? void 0 : options.userMessage;
        _this.remediationAction = options === null || options === void 0 ? void 0 : options.remediationAction;
        return _this;
    }
    return AnalysisTimeoutError;
}(analysisErrorBase_js_1.AnalysisError));
exports.AnalysisTimeoutError = AnalysisTimeoutError;
/** Host filesystem permissions denied the selected read; this is not malformed caller input. */
var AnalysisAccessDeniedError = /** @class */ (function (_super) {
    __extends(AnalysisAccessDeniedError, _super);
    function AnalysisAccessDeniedError(operation, path, systemCode, options) {
        var _this = _super.call(this, "Host filesystem read access denied (".concat(systemCode, ") for ").concat(path, " during ").concat(operation), options) || this;
        _this.operation = operation;
        _this.path = path;
        _this.systemCode = systemCode;
        _this._tag = "AnalysisAccessDeniedError";
        return _this;
    }
    return AnalysisAccessDeniedError;
}(analysisErrorBase_js_1.AnalysisError));
exports.AnalysisAccessDeniedError = AnalysisAccessDeniedError;
/** Selected artifact acquisition observed a change, so no stable identity can be reported. */
var AnalysisArtifactChangedError = /** @class */ (function (_super) {
    __extends(AnalysisArtifactChangedError, _super);
    function AnalysisArtifactChangedError(operation, path, reason, options) {
        var _this = _super.call(this, "Selected artifact changed during acquisition: ".concat(reason), options) || this;
        _this.operation = operation;
        _this.path = path;
        _this.reason = reason;
        _this._tag = "AnalysisArtifactChangedError";
        return _this;
    }
    return AnalysisArtifactChangedError;
}(analysisErrorBase_js_1.AnalysisError));
exports.AnalysisArtifactChangedError = AnalysisArtifactChangedError;
