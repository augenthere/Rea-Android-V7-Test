"use strict";
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _PendingOperations_instances, _PendingOperations_pending, _PendingOperations_finish;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PendingOperations = void 0;
/**
 * Correlates event-driven provider replies with bounded waits.
 *
 * The registry owns optional request timers and cancellation listeners.
 * Settling, timing out, cancelling, or failing removes these before resolution.
 */
var PendingOperations = /** @class */ (function () {
    function PendingOperations() {
        _PendingOperations_instances.add(this);
        _PendingOperations_pending.set(this, new Map());
    }
    Object.defineProperty(PendingOperations.prototype, "size", {
        /** Number of currently correlated operations. */
        get: function () {
            return __classPrivateFieldGet(this, _PendingOperations_pending, "f").size;
        },
        enumerable: false,
        configurable: true
    });
    /** Return whether an operation key is awaiting a protocol reply. */
    PendingOperations.prototype.has = function (key) {
        return __classPrivateFieldGet(this, _PendingOperations_pending, "f").has(key);
    };
    /** Register one unique operation key and await its reply or cancellation. */
    PendingOperations.prototype.wait = function (key, options) {
        var _this = this;
        var _a;
        if (__classPrivateFieldGet(this, _PendingOperations_pending, "f").has(key))
            throw new Error("Pending operation key is already registered");
        if (((_a = options.signal) === null || _a === void 0 ? void 0 : _a.aborted) === true)
            return Promise.resolve(options.cancelledValue());
        return new Promise(function (resolve) {
            var _a;
            var onAbort = options.signal === undefined
                ? undefined
                : function () { return __classPrivateFieldGet(_this, _PendingOperations_instances, "m", _PendingOperations_finish).call(_this, key, options.cancelledValue()); };
            var timer = options.timeoutMs === undefined
                ? undefined
                : setTimeout(function () { return __classPrivateFieldGet(_this, _PendingOperations_instances, "m", _PendingOperations_finish).call(_this, key, options.timeoutValue()); }, options.timeoutMs);
            __classPrivateFieldGet(_this, _PendingOperations_pending, "f").set(key, {
                resolve: resolve,
                timer: timer,
                signal: options.signal,
                onAbort: onAbort,
            });
            if (onAbort !== undefined)
                (_a = options.signal) === null || _a === void 0 ? void 0 : _a.addEventListener("abort", onAbort, { once: true });
        });
    };
    /** Settle one correlated reply; returns false for late or unknown keys. */
    PendingOperations.prototype.settle = function (key, value) {
        return __classPrivateFieldGet(this, _PendingOperations_instances, "m", _PendingOperations_finish).call(this, key, value);
    };
    /** Fail every active operation while releasing all timers and listeners. */
    PendingOperations.prototype.failAll = function (valueFor) {
        for (var _i = 0, _a = __classPrivateFieldGet(this, _PendingOperations_pending, "f").keys(); _i < _a.length; _i++) {
            var key = _a[_i];
            __classPrivateFieldGet(this, _PendingOperations_instances, "m", _PendingOperations_finish).call(this, key, valueFor(key));
        }
    };
    return PendingOperations;
}());
exports.PendingOperations = PendingOperations;
_PendingOperations_pending = new WeakMap(), _PendingOperations_instances = new WeakSet(), _PendingOperations_finish = function _PendingOperations_finish(key, value) {
    var pending = __classPrivateFieldGet(this, _PendingOperations_pending, "f").get(key);
    if (pending === undefined)
        return false;
    __classPrivateFieldGet(this, _PendingOperations_pending, "f").delete(key);
    if (pending.timer !== undefined)
        clearTimeout(pending.timer);
    if (pending.signal !== undefined && pending.onAbort !== undefined)
        pending.signal.removeEventListener("abort", pending.onAbort);
    pending.resolve(value);
    return true;
};
