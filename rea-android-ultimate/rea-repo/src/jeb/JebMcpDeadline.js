"use strict";
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _JebMcpDeadline_deadline, _JebMcpDeadline_controller, _JebMcpDeadline_interruption, _JebMcpDeadline_onAbort;
Object.defineProperty(exports, "__esModule", { value: true });
exports.JebMcpDeadline = void 0;
var client_1 = require("@modelcontextprotocol/client");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var ProviderDeadline_js_1 = require("../process/ProviderDeadline.js");
/** SDK 2.3.1 preserves an SdkError abort reason by identity. */
var JebMcpDeadline = /** @class */ (function () {
    function JebMcpDeadline(timeoutMs, signal) {
        var _this = this;
        this.timeoutMs = timeoutMs;
        _JebMcpDeadline_deadline.set(this, void 0);
        _JebMcpDeadline_controller.set(this, new AbortController());
        _JebMcpDeadline_interruption.set(this, new client_1.SdkError(client_1.SdkErrorCode.RequestTimeout, "JEB MCP interrupted"));
        _JebMcpDeadline_onAbort.set(this, function () { return __classPrivateFieldGet(_this, _JebMcpDeadline_controller, "f").abort(__classPrivateFieldGet(_this, _JebMcpDeadline_interruption, "f")); });
        __classPrivateFieldSet(this, _JebMcpDeadline_deadline, new ProviderDeadline_js_1.ProviderStartupDeadline(timeoutMs, signal), "f");
        if (__classPrivateFieldGet(this, _JebMcpDeadline_deadline, "f").signal.aborted)
            __classPrivateFieldGet(this, _JebMcpDeadline_onAbort, "f").call(this);
        else
            __classPrivateFieldGet(this, _JebMcpDeadline_deadline, "f").signal.addEventListener("abort", __classPrivateFieldGet(this, _JebMcpDeadline_onAbort, "f"), {
                once: true,
            });
    }
    Object.defineProperty(JebMcpDeadline.prototype, "signal", {
        get: function () {
            return __classPrivateFieldGet(this, _JebMcpDeadline_controller, "f").signal;
        },
        enumerable: false,
        configurable: true
    });
    JebMcpDeadline.prototype.remainingMs = function () {
        return __classPrivateFieldGet(this, _JebMcpDeadline_deadline, "f").remainingMs();
    };
    /** Classify only the rejection produced by this deadline's exact abort. */
    JebMcpDeadline.prototype.failure = function (operation, cause) {
        if (cause === __classPrivateFieldGet(this, _JebMcpDeadline_interruption, "f")) {
            return __classPrivateFieldGet(this, _JebMcpDeadline_deadline, "f").interruption === "timeout"
                ? new analysisErrorCore_js_1.AnalysisTimeoutError(operation, this.timeoutMs, {
                    cause: __classPrivateFieldGet(this, _JebMcpDeadline_deadline, "f").signal.reason,
                })
                : new analysisErrorCore_js_1.AnalysisCancelledError(operation, {
                    cause: __classPrivateFieldGet(this, _JebMcpDeadline_deadline, "f").signal.reason,
                });
        }
        if (cause instanceof client_1.SdkError && cause.code === client_1.SdkErrorCode.RequestTimeout)
            return new analysisErrorCore_js_1.AnalysisTimeoutError(operation, this.timeoutMs, { cause: cause });
        return cause;
    };
    JebMcpDeadline.prototype.dispose = function () {
        __classPrivateFieldGet(this, _JebMcpDeadline_deadline, "f").signal.removeEventListener("abort", __classPrivateFieldGet(this, _JebMcpDeadline_onAbort, "f"));
        __classPrivateFieldGet(this, _JebMcpDeadline_deadline, "f").dispose();
    };
    return JebMcpDeadline;
}());
exports.JebMcpDeadline = JebMcpDeadline;
_JebMcpDeadline_deadline = new WeakMap(), _JebMcpDeadline_controller = new WeakMap(), _JebMcpDeadline_interruption = new WeakMap(), _JebMcpDeadline_onAbort = new WeakMap();
