"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withPlaywrightExecutionBoundary = void 0;
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var OPERATION = "capture_browser_scenario";
var withPlaywrightExecutionBoundary = function (work, timeoutMs, signal) {
    if (timeoutMs !== undefined && timeoutMs <= 0)
        return Promise.reject(new analysisErrorCore_js_1.AnalysisTimeoutError(OPERATION, timeoutMs));
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        return Promise.reject(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION));
    return new Promise(function (resolve, reject) {
        var settled = false;
        var timer;
        var deadline = timeoutMs === undefined ? undefined : performance.now() + timeoutMs;
        var scheduleTimeout = function () {
            if (deadline === undefined)
                return;
            var remaining = deadline - performance.now();
            if (remaining <= 0) {
                fail(new analysisErrorCore_js_1.AnalysisTimeoutError(OPERATION, timeoutMs !== null && timeoutMs !== void 0 ? timeoutMs : 0));
                return;
            }
            timer = setTimeout(scheduleTimeout, Math.min(remaining, 2147483647));
            timer.unref();
        };
        var cleanup = function () {
            if (timer !== undefined)
                clearTimeout(timer);
            signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", onAbort);
        };
        var succeed = function (value) {
            if (settled)
                return;
            settled = true;
            cleanup();
            resolve(value);
        };
        var fail = function (error) {
            if (settled)
                return;
            settled = true;
            cleanup();
            reject(error);
        };
        var onAbort = function () {
            fail(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION));
        };
        scheduleTimeout();
        signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", onAbort, { once: true });
        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true) {
            onAbort();
            return;
        }
        void work().then(succeed, fail);
    });
};
exports.withPlaywrightExecutionBoundary = withPlaywrightExecutionBoundary;
