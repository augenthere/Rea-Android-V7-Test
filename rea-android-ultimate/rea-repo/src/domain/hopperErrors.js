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
exports.HopperStartError = exports.HopperProcessError = exports.HopperRemoteError = exports.HopperProtocolError = exports.HopperCancelledError = exports.HopperTimeoutError = exports.HopperError = void 0;
var analysisErrorBase_js_1 = require("./analysisErrorBase.js");
var hopperStartupFailure_js_1 = require("./hopperStartupFailure.js");
/** Base class for failures produced specifically by the Hopper provider. */
var HopperError = /** @class */ (function (_super) {
    __extends(HopperError, _super);
    function HopperError() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    return HopperError;
}(analysisErrorBase_js_1.AnalysisError));
exports.HopperError = HopperError;
/** Hopper did not respond within the configured operation deadline. */
var HopperTimeoutError = /** @class */ (function (_super) {
    __extends(HopperTimeoutError, _super);
    function HopperTimeoutError(timeoutMs, operation, requestId, providerState, stage, launcherOutcome) {
        if (providerState === void 0) { providerState = "not_started"; }
        if (stage === void 0) { stage = operation === undefined
            ? "launch"
            : "analysis"; }
        var _this = _super.call(this, "Hopper ".concat(operation === undefined ? "startup" : operation, " timed out after ").concat(String(timeoutMs), "ms")) || this;
        _this.timeoutMs = timeoutMs;
        _this.operation = operation;
        _this.requestId = requestId;
        _this.providerState = providerState;
        _this.stage = stage;
        _this.launcherOutcome = launcherOutcome;
        _this._tag = "HopperTimeoutError";
        return _this;
    }
    return HopperTimeoutError;
}(HopperError));
exports.HopperTimeoutError = HopperTimeoutError;
/** The caller cancelled a Hopper operation before it completed. */
var HopperCancelledError = /** @class */ (function (_super) {
    __extends(HopperCancelledError, _super);
    function HopperCancelledError() {
        var _this = _super.call(this, "Hopper operation was cancelled") || this;
        _this._tag = "HopperCancelledError";
        return _this;
    }
    return HopperCancelledError;
}(HopperError));
exports.HopperCancelledError = HopperCancelledError;
/** Hopper returned bytes or JSON that do not satisfy the NDJSON RPC contract. */
var HopperProtocolError = /** @class */ (function (_super) {
    __extends(HopperProtocolError, _super);
    function HopperProtocolError() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this._tag = "HopperProtocolError";
        return _this;
    }
    return HopperProtocolError;
}(HopperError));
exports.HopperProtocolError = HopperProtocolError;
var HopperRemoteError = /** @class */ (function (_super) {
    __extends(HopperRemoteError, _super);
    function HopperRemoteError(code, safeMessage, context) {
        if (context === void 0) { context = {}; }
        var _a;
        var _this = _super.call(this, "Hopper request failed (".concat(String(code), "): ").concat(safeMessage), context) || this;
        _this.code = code;
        _this.safeMessage = safeMessage;
        _this._tag = "HopperRemoteError";
        _this.diagnosticType = (_a = context.diagnosticType) !== null && _a !== void 0 ? _a : "remote";
        _this.operation = context.operation;
        _this.requestId = context.requestId;
        return _this;
    }
    return HopperRemoteError;
}(HopperError));
exports.HopperRemoteError = HopperRemoteError;
var HopperProcessError = /** @class */ (function (_super) {
    __extends(HopperProcessError, _super);
    function HopperProcessError(exitCode, context) {
        if (context === void 0) { context = {}; }
        var _a, _b;
        var _this = _super.call(this, "Hopper bridge stopped unexpectedly with code ".concat(String(exitCode)), context) || this;
        _this.exitCode = exitCode;
        _this._tag = "HopperProcessError";
        _this.diagnostic = context.diagnostic;
        _this.operation = context.operation;
        _this.requestId = context.requestId;
        _this.launcherFailure = context.launcherFailure;
        var failure = (0, hopperStartupFailure_js_1.hopperStartupFailure)(exitCode);
        _this.stage =
            (_a = context.stage) !== null && _a !== void 0 ? _a : (failure === undefined
                ? context.operation === undefined
                    ? "connection"
                    : "analysis"
                : "launch");
        _this.failureCode = failure === null || failure === void 0 ? void 0 : failure.code;
        _this.userMessage = failure === null || failure === void 0 ? void 0 : failure.message;
        _this.providerState =
            (_b = context.providerState) !== null && _b !== void 0 ? _b : (exitCode === null ? "unknown" : "exited");
        return _this;
    }
    return HopperProcessError;
}(HopperError));
exports.HopperProcessError = HopperProcessError;
/** Hopper or the repository bridge could not be started. */
var HopperStartError = /** @class */ (function (_super) {
    __extends(HopperStartError, _super);
    function HopperStartError(options) {
        var _this = _super.call(this, "Hopper application bridge could not be started", options) || this;
        _this._tag = "HopperStartError";
        _this.userMessage = options === null || options === void 0 ? void 0 : options.userMessage;
        _this.ownerRunId = options === null || options === void 0 ? void 0 : options.ownerRunId;
        _this.launcherFailure = options === null || options === void 0 ? void 0 : options.launcherFailure;
        _this.launchRejection = options === null || options === void 0 ? void 0 : options.launchRejection;
        return _this;
    }
    return HopperStartError;
}(HopperError));
exports.HopperStartError = HopperStartError;
