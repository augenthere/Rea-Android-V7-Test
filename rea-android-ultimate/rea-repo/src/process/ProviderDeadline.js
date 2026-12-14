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
var _ProviderStartupDeadline_instances, _ProviderStartupDeadline_controller, _ProviderStartupDeadline_deadlineAt, _ProviderStartupDeadline_externalSignal, _ProviderStartupDeadline_onExternalAbort, _ProviderStartupDeadline_timer, _ProviderStartupDeadline_interruption, _ProviderStartupDeadline_abort, _ProviderStartupDeadline_clearTimer, _ProviderStartupDeadline_armDeadlineTimer;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProviderStartupDeadline = exports.waitForAbortableDelay = void 0;
/** Wait for an interval while removing the supplied abort listener on settle. */
var waitForAbortableDelay = function (milliseconds, signal) {
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        return Promise.resolve("aborted");
    return new Promise(function (resolve) {
        var settle = function (result) {
            clearTimeout(timer);
            signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", onAbort);
            resolve(result);
        };
        var onAbort = function () { return settle("aborted"); };
        var timer = setTimeout(function () { return settle("elapsed"); }, Math.max(0, milliseconds));
        signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", onAbort, { once: true });
    });
};
exports.waitForAbortableDelay = waitForAbortableDelay;
/**
 * One absolute deadline shared by every phase of a provider startup handshake.
 *
 * The deadline owns its timer and the listener attached to an optional caller
 * signal. Adapters must dispose it after startup succeeds or fails.
 */
var ProviderStartupDeadline = /** @class */ (function () {
    function ProviderStartupDeadline(timeoutMs, signal) {
        var _this = this;
        _ProviderStartupDeadline_instances.add(this);
        this.timeoutMs = timeoutMs;
        _ProviderStartupDeadline_controller.set(this, new AbortController());
        _ProviderStartupDeadline_deadlineAt.set(this, void 0);
        _ProviderStartupDeadline_externalSignal.set(this, void 0);
        _ProviderStartupDeadline_onExternalAbort.set(this, void 0);
        _ProviderStartupDeadline_timer.set(this, void 0);
        _ProviderStartupDeadline_interruption.set(this, void 0);
        if (!Number.isFinite(timeoutMs) || timeoutMs <= 0)
            throw new RangeError("Provider startup timeout must be positive");
        __classPrivateFieldSet(this, _ProviderStartupDeadline_deadlineAt, performance.now() + timeoutMs, "f");
        __classPrivateFieldSet(this, _ProviderStartupDeadline_externalSignal, signal, "f");
        __classPrivateFieldSet(this, _ProviderStartupDeadline_onExternalAbort, function () {
            if (__classPrivateFieldGet(_this, _ProviderStartupDeadline_controller, "f").signal.aborted)
                return;
            if (performance.now() >= __classPrivateFieldGet(_this, _ProviderStartupDeadline_deadlineAt, "f")) {
                __classPrivateFieldSet(_this, _ProviderStartupDeadline_interruption, "timeout", "f");
                __classPrivateFieldGet(_this, _ProviderStartupDeadline_instances, "m", _ProviderStartupDeadline_abort).call(_this, new DOMException("Provider startup deadline elapsed", "TimeoutError"));
                return;
            }
            __classPrivateFieldSet(_this, _ProviderStartupDeadline_interruption, "cancelled", "f");
            __classPrivateFieldGet(_this, _ProviderStartupDeadline_instances, "m", _ProviderStartupDeadline_abort).call(_this, signal === null || signal === void 0 ? void 0 : signal.reason);
        }, "f");
        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true) {
            __classPrivateFieldGet(this, _ProviderStartupDeadline_onExternalAbort, "f").call(this);
            return;
        }
        signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", __classPrivateFieldGet(this, _ProviderStartupDeadline_onExternalAbort, "f"), { once: true });
        __classPrivateFieldGet(this, _ProviderStartupDeadline_instances, "m", _ProviderStartupDeadline_armDeadlineTimer).call(this, timeoutMs);
    }
    Object.defineProperty(ProviderStartupDeadline.prototype, "signal", {
        /** Composite signal aborted by either the caller or the absolute deadline. */
        get: function () {
            return __classPrivateFieldGet(this, _ProviderStartupDeadline_controller, "f").signal;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(ProviderStartupDeadline.prototype, "interruption", {
        /** First control path that interrupted startup, if any. */
        get: function () {
            var _a;
            return ((_a = __classPrivateFieldGet(this, _ProviderStartupDeadline_interruption, "f")) !== null && _a !== void 0 ? _a : (performance.now() >= __classPrivateFieldGet(this, _ProviderStartupDeadline_deadlineAt, "f") ? "timeout" : undefined));
        },
        enumerable: false,
        configurable: true
    });
    /** Milliseconds still available to the next startup phase. */
    ProviderStartupDeadline.prototype.remainingMs = function () {
        // Node timers can fire a fraction of a millisecond before the monotonic
        // deadline, so an elapsed timer must not report time left to spend. A
        // terminal timeout also cannot regain budget after later clock queries.
        if (__classPrivateFieldGet(this, _ProviderStartupDeadline_interruption, "f") === "timeout")
            return 0;
        return Math.max(0, Math.ceil(__classPrivateFieldGet(this, _ProviderStartupDeadline_deadlineAt, "f") - performance.now()));
    };
    /**
     * Wait for at most one polling interval under the shared deadline signal.
     *
     * Both timers may fire before their monotonic targets. Retain the earlier
     * of the polling target and deadline, and wait again for any residual time.
     */
    ProviderStartupDeadline.prototype.wait = function (milliseconds) {
        var _this = this;
        var startedAt = performance.now();
        // Absolute target: the earlier of the requested polling interval and the
        // absolute monotonic deadline.
        var targetAt = Math.min(startedAt + milliseconds, __classPrivateFieldGet(this, _ProviderStartupDeadline_deadlineAt, "f"));
        var poll = function () {
            var budget = _this.remainingMs();
            var residual = Math.max(0, targetAt - performance.now());
            return (0, exports.waitForAbortableDelay)(Math.min(residual, budget), _this.signal).then(function (result) {
                if (result === "aborted")
                    return "aborted";
                var now = performance.now();
                // The monotonic deadline expired: a full-budget wait resolves as an
                // abort so polling stops at the boundary.
                if (now >= __classPrivateFieldGet(_this, _ProviderStartupDeadline_deadlineAt, "f"))
                    return "aborted";
                // The polling interval elapsed without expiring the deadline.
                if (now >= targetAt)
                    return "elapsed";
                // A timer fired before the absolute target; keep waiting.
                return poll();
            });
        };
        return poll();
    };
    /** Release the deadline timer and external abort listener. */
    ProviderStartupDeadline.prototype.dispose = function () {
        var _a;
        __classPrivateFieldGet(this, _ProviderStartupDeadline_instances, "m", _ProviderStartupDeadline_clearTimer).call(this);
        (_a = __classPrivateFieldGet(this, _ProviderStartupDeadline_externalSignal, "f")) === null || _a === void 0 ? void 0 : _a.removeEventListener("abort", __classPrivateFieldGet(this, _ProviderStartupDeadline_onExternalAbort, "f"));
    };
    return ProviderStartupDeadline;
}());
exports.ProviderStartupDeadline = ProviderStartupDeadline;
_ProviderStartupDeadline_controller = new WeakMap(), _ProviderStartupDeadline_deadlineAt = new WeakMap(), _ProviderStartupDeadline_externalSignal = new WeakMap(), _ProviderStartupDeadline_onExternalAbort = new WeakMap(), _ProviderStartupDeadline_timer = new WeakMap(), _ProviderStartupDeadline_interruption = new WeakMap(), _ProviderStartupDeadline_instances = new WeakSet(), _ProviderStartupDeadline_abort = function _ProviderStartupDeadline_abort(reason) {
    var _a;
    __classPrivateFieldGet(this, _ProviderStartupDeadline_instances, "m", _ProviderStartupDeadline_clearTimer).call(this);
    (_a = __classPrivateFieldGet(this, _ProviderStartupDeadline_externalSignal, "f")) === null || _a === void 0 ? void 0 : _a.removeEventListener("abort", __classPrivateFieldGet(this, _ProviderStartupDeadline_onExternalAbort, "f"));
    __classPrivateFieldGet(this, _ProviderStartupDeadline_controller, "f").abort(reason);
}, _ProviderStartupDeadline_clearTimer = function _ProviderStartupDeadline_clearTimer() {
    if (__classPrivateFieldGet(this, _ProviderStartupDeadline_timer, "f") !== undefined)
        clearTimeout(__classPrivateFieldGet(this, _ProviderStartupDeadline_timer, "f"));
    __classPrivateFieldSet(this, _ProviderStartupDeadline_timer, undefined, "f");
}, _ProviderStartupDeadline_armDeadlineTimer = function _ProviderStartupDeadline_armDeadlineTimer(milliseconds) {
    var _this = this;
    __classPrivateFieldSet(this, _ProviderStartupDeadline_timer, setTimeout(function () {
        __classPrivateFieldSet(_this, _ProviderStartupDeadline_timer, undefined, "f");
        if (__classPrivateFieldGet(_this, _ProviderStartupDeadline_controller, "f").signal.aborted)
            return;
        if (performance.now() >= __classPrivateFieldGet(_this, _ProviderStartupDeadline_deadlineAt, "f")) {
            __classPrivateFieldSet(_this, _ProviderStartupDeadline_interruption, "timeout", "f");
            __classPrivateFieldGet(_this, _ProviderStartupDeadline_instances, "m", _ProviderStartupDeadline_abort).call(_this, new DOMException("Provider startup deadline elapsed", "TimeoutError"));
            return;
        }
        __classPrivateFieldGet(_this, _ProviderStartupDeadline_instances, "m", _ProviderStartupDeadline_armDeadlineTimer).call(_this, _this.remainingMs());
    }, milliseconds), "f");
};
