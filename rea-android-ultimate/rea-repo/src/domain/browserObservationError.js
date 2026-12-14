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
exports.BrowserObservationError = void 0;
var analysisErrorBase_js_1 = require("./analysisErrorBase.js");
var analysisErrorCore_js_1 = require("./analysisErrorCore.js");
/** A bounded passive browser observation failed at its CDP boundary. */
var BrowserObservationError = /** @class */ (function (_super) {
    __extends(BrowserObservationError, _super);
    function BrowserObservationError(operation, reason, options) {
        var _a, _b, _c;
        var _this = _super.call(this, "Browser observation ".concat(operation, " failed: ").concat(reason), options) || this;
        _this.operation = operation;
        _this.reason = reason;
        _this._tag = "BrowserObservationError";
        _this.userMessage =
            (_a = options === null || options === void 0 ? void 0 : options.detail) !== null && _a !== void 0 ? _a : observationFailureMessage(operation, reason);
        _this.cleanupIncomplete =
            _this.cleanup !== undefined || reason === "cleanup_failed";
        _this.setCleanupResources((_c = (_b = _this.cleanup) === null || _b === void 0 ? void 0 : _b.resources) !== null && _c !== void 0 ? _c : (reason === "cleanup_failed" ? ["browser_transport"] : []));
        _this.userCategory =
            reason === "cancelled" ||
                (options === null || options === void 0 ? void 0 : options.cause) instanceof analysisErrorCore_js_1.AnalysisCancelledError ||
                ((options === null || options === void 0 ? void 0 : options.cause) instanceof analysisErrorBase_js_1.AnalysisError &&
                    options.cause.userCategory === "cancelled")
                ? "cancelled"
                : undefined;
        return _this;
    }
    return BrowserObservationError;
}(analysisErrorBase_js_1.AnalysisError));
exports.BrowserObservationError = BrowserObservationError;
var observationFailureMessage = function (operation, reason) {
    if (reason === "cancelled")
        return "".concat(operation, " was cancelled. Collected observations and cleanup status are reported when available.");
    if (reason === "timeout")
        return "".concat(operation, " exceeded its execution deadline. Review the target's responsiveness and retained observations before retrying.");
    if (reason === "endpoint_unreachable")
        return "".concat(operation, " could not reach the selected loopback debugging endpoint. Verify that the target process is running with debugging enabled and that the endpoint's port matches it, then retry.");
    if (reason === "target_not_found")
        return "".concat(operation, " could not find the selected target at the debugging endpoint. Refresh target discovery for that endpoint and retry with a returned target ID.");
    if (reason === "service_worker_blocked")
        return "".concat(operation, " refused the selected page because it is controlled by or has a registered service worker while the service-worker policy is block. Set environment.service_workers to allow to permit observation, or remove the service worker registration through the browser.");
    if (reason === "disconnected")
        return "".concat(operation, " lost its debugging connection. Verify that the target process is still running, refresh target discovery, and retry the observation.");
    return undefined;
};
