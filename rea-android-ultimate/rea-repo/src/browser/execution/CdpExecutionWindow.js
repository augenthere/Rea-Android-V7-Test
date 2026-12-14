"use strict";
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var _CdpExecutionWindow_timer, _CdpExecutionWindow_resolve, _CdpExecutionWindow_reject, _CdpExecutionWindow_failure, _CdpExecutionWindow_removeAbort;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CdpExecutionWindow = void 0;
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
/** One finite document-scoped window, with an actual armed point and event-driven termination. */
var CdpExecutionWindow = /** @class */ (function () {
    function CdpExecutionWindow(session) {
        this.session = session;
        _CdpExecutionWindow_timer.set(this, void 0);
        _CdpExecutionWindow_resolve.set(this, void 0);
        _CdpExecutionWindow_reject.set(this, void 0);
        _CdpExecutionWindow_failure.set(this, void 0);
        _CdpExecutionWindow_removeAbort.set(this, void 0);
    }
    /** Collection ends on a main-document replacement, never follows source URLs into another context. */
    CdpExecutionWindow.prototype.ingest = function (event) {
        if (event.method === "Target.detachedFromTarget" ||
            event.method === "Inspector.targetCrashed") {
            this.end("target_terminated");
            return;
        }
        if (!this.active)
            return;
        if (event.method === "Runtime.executionContextsCleared")
            this.end("document_changed");
        if (event.method === "Page.frameNavigated" &&
            typeof event.params === "object" &&
            event.params !== null &&
            "frame" in event.params) {
            var frame = event.params.frame;
            if (typeof frame === "object" && frame !== null && !("parentId" in frame))
                this.end("document_changed");
        }
        if (event.method === "Page.frameDetached" &&
            typeof event.params === "object" &&
            event.params !== null &&
            "frameId" in event.params &&
            event.params.frameId === this.session.target.frame_id)
            this.end("document_changed");
    };
    Object.defineProperty(CdpExecutionWindow.prototype, "active", {
        /** Metadata before arming is inventory; request events outside the window are excluded. */
        get: function () {
            return (this.armedAt !== undefined &&
                this.reason === undefined &&
                this.endedAt === undefined);
        },
        enumerable: false,
        configurable: true
    });
    /** The timer starts at arming, before progress delivery can delay the external action. */
    CdpExecutionWindow.prototype.start = function (duration) {
        var _this = this;
        this.armedAt = new Date().toISOString();
        if (__classPrivateFieldGet(this, _CdpExecutionWindow_failure, "f") !== undefined)
            return Promise.reject(__classPrivateFieldGet(this, _CdpExecutionWindow_failure, "f"));
        if (this.reason !== undefined)
            return Promise.resolve(this.reason);
        return new Promise(function (resolve, reject) {
            __classPrivateFieldSet(_this, _CdpExecutionWindow_resolve, resolve, "f");
            __classPrivateFieldSet(_this, _CdpExecutionWindow_reject, reject, "f");
            __classPrivateFieldSet(_this, _CdpExecutionWindow_timer, setTimeout(function () { return _this.end("window_elapsed"); }, duration), "f");
            var signal = _this.session.options.signal;
            var abort = function () {
                var _a;
                _this.endedAt = new Date().toISOString();
                _this.dispose();
                (_a = __classPrivateFieldGet(_this, _CdpExecutionWindow_reject, "f")) === null || _a === void 0 ? void 0 : _a.call(_this, new analysisErrorCore_js_1.AnalysisCancelledError(_this.session.operation));
            };
            __classPrivateFieldSet(_this, _CdpExecutionWindow_removeAbort, function () { return signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", abort); }, "f");
            signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", abort, { once: true });
            if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                abort();
        });
    };
    /** Transport loss ends the window; instrumentation cleanup still requires confirmation. */
    CdpExecutionWindow.prototype.end = function (reason) {
        var _a;
        if (this.reason !== undefined || __classPrivateFieldGet(this, _CdpExecutionWindow_failure, "f") !== undefined)
            return;
        this.reason = reason;
        this.endedAt = new Date().toISOString();
        this.dispose();
        (_a = __classPrivateFieldGet(this, _CdpExecutionWindow_resolve, "f")) === null || _a === void 0 ? void 0 : _a.call(this, reason);
    };
    /** Invalid producer data ends instrumentation immediately with its original failure. */
    CdpExecutionWindow.prototype.fail = function (error) {
        var _a;
        if (this.reason !== undefined || __classPrivateFieldGet(this, _CdpExecutionWindow_failure, "f") !== undefined)
            return;
        __classPrivateFieldSet(this, _CdpExecutionWindow_failure, error, "f");
        this.endedAt = new Date().toISOString();
        this.dispose();
        (_a = __classPrivateFieldGet(this, _CdpExecutionWindow_reject, "f")) === null || _a === void 0 ? void 0 : _a.call(this, error);
    };
    /** Surface a failure recorded before local arming without emitting misleading progress. */
    CdpExecutionWindow.prototype.check = function () {
        if (__classPrivateFieldGet(this, _CdpExecutionWindow_failure, "f") !== undefined)
            throw __classPrivateFieldGet(this, _CdpExecutionWindow_failure, "f");
    };
    /** Release local timer and abort listener on every setup/failure path. */
    CdpExecutionWindow.prototype.dispose = function () {
        var _a;
        if (__classPrivateFieldGet(this, _CdpExecutionWindow_timer, "f") !== undefined)
            clearTimeout(__classPrivateFieldGet(this, _CdpExecutionWindow_timer, "f"));
        (_a = __classPrivateFieldGet(this, _CdpExecutionWindow_removeAbort, "f")) === null || _a === void 0 ? void 0 : _a.call(this);
    };
    return CdpExecutionWindow;
}());
exports.CdpExecutionWindow = CdpExecutionWindow;
_CdpExecutionWindow_timer = new WeakMap(), _CdpExecutionWindow_resolve = new WeakMap(), _CdpExecutionWindow_reject = new WeakMap(), _CdpExecutionWindow_failure = new WeakMap(), _CdpExecutionWindow_removeAbort = new WeakMap();
