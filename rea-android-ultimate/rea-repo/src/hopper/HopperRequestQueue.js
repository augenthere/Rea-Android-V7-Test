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
var _HopperRequestQueue_instances, _HopperRequestQueue_queue, _HopperRequestQueue_active, _HopperRequestQueue_size, _HopperRequestQueue_drain, _HopperRequestQueue_timeoutError, _HopperRequestQueue_expireIfElapsed, _HopperRequestQueue_cancel, _HopperRequestQueue_settleCaller, _HopperRequestQueue_releaseWire, _HopperRequestQueue_report, _HopperRequestQueue_reportUpdate;
Object.defineProperty(exports, "__esModule", { value: true });
exports.HopperRequestQueue = void 0;
var HopperOperationStage_js_1 = require("./HopperOperationStage.js");
var hopperErrors_js_1 = require("../domain/hopperErrors.js");
var result_js_1 = require("../domain/result.js");
/** Node timer ceiling; larger deadlines would be clamped instead of honored. */
var MAX_TIMEOUT_MS = 2147483647;
/** FIFO that keeps the wire serialized until Hopper actually replies. */
var HopperRequestQueue = /** @class */ (function () {
    function HopperRequestQueue(send) {
        _HopperRequestQueue_instances.add(this);
        this.send = send;
        _HopperRequestQueue_queue.set(this, []);
        _HopperRequestQueue_active.set(this, void 0);
    }
    /** Settle the caller on reply, cancellation, or deadline; retain active wire work. */
    HopperRequestQueue.prototype.run = function (id, method, params, options) {
        var _this = this;
        var _a;
        if (((_a = options.signal) === null || _a === void 0 ? void 0 : _a.aborted) === true)
            return Promise.resolve((0, result_js_1.err)(new hopperErrors_js_1.HopperCancelledError()));
        var timeoutMs = options.timeoutMs;
        if (timeoutMs !== undefined &&
            (!Number.isInteger(timeoutMs) ||
                timeoutMs < 0 ||
                timeoutMs > MAX_TIMEOUT_MS))
            return Promise.resolve((0, result_js_1.err)(new hopperErrors_js_1.HopperProtocolError("Hopper timeoutMs must be an integer between 0 and ".concat(String(MAX_TIMEOUT_MS)))));
        if (timeoutMs === 0)
            return Promise.resolve((0, result_js_1.err)(new hopperErrors_js_1.HopperTimeoutError(0, method, id, "not_started", (0, HopperOperationStage_js_1.hopperOperationStage)(method))));
        return new Promise(function (resolve) {
            var _a;
            var entry;
            var onAbort = options.signal === undefined ? undefined : function () { return __classPrivateFieldGet(_this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_cancel).call(_this, entry); };
            entry = {
                id: id,
                method: method,
                params: params,
                signal: options.signal,
                progress: options.progress,
                resolve: resolve,
                onAbort: onAbort,
                callerState: "waiting",
                callerSettled: false,
                transmitted: false,
                startedAt: undefined,
                heartbeat: undefined,
                deadline: undefined,
                deadlineAt: timeoutMs === undefined ? undefined : performance.now() + timeoutMs,
                timeoutMs: timeoutMs,
            };
            __classPrivateFieldGet(_this, _HopperRequestQueue_queue, "f").push(entry);
            if (onAbort !== undefined)
                (_a = options.signal) === null || _a === void 0 ? void 0 : _a.addEventListener("abort", onAbort, { once: true });
            if (timeoutMs !== undefined)
                entry.deadline = setTimeout(function () { return __classPrivateFieldGet(_this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_cancel).call(_this, entry, __classPrivateFieldGet(_this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_timeoutError).call(_this, entry, timeoutMs)); }, timeoutMs);
            if (__classPrivateFieldGet(_this, _HopperRequestQueue_active, "f") !== undefined || __classPrivateFieldGet(_this, _HopperRequestQueue_queue, "f").length > 1)
                __classPrivateFieldGet(_this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_report).call(_this, entry, "".concat(method, " queued behind ").concat(String(__classPrivateFieldGet(_this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_size).call(_this) - 1), " Hopper request(s)"));
            __classPrivateFieldGet(_this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_drain).call(_this);
        });
    };
    /** Settle the active wire request. False identifies an unexpected response id. */
    HopperRequestQueue.prototype.accept = function (id, result) {
        var entry = __classPrivateFieldGet(this, _HopperRequestQueue_active, "f");
        if (entry === undefined || entry.id !== id)
            return false;
        __classPrivateFieldGet(this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_expireIfElapsed).call(this, entry);
        __classPrivateFieldGet(this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_releaseWire).call(this, entry);
        if (!entry.callerSettled)
            __classPrivateFieldGet(this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_settleCaller).call(this, entry, result.ok ? result : (0, result_js_1.err)(withRequestContext(result.error, entry)), "waiting");
        __classPrivateFieldSet(this, _HopperRequestQueue_active, undefined, "f");
        __classPrivateFieldGet(this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_drain).call(this);
        return true;
    };
    /** Forward one correlated bridge event without releasing the wire request. */
    HopperRequestQueue.prototype.acceptEvent = function (event) {
        var entry = __classPrivateFieldGet(this, _HopperRequestQueue_active, "f");
        if (entry === undefined || entry.id !== event.id)
            return false;
        if (event.event.type === "progress" && !entry.callerSettled) {
            if (event.event.terminal === true && entry.heartbeat !== undefined) {
                clearInterval(entry.heartbeat);
                entry.heartbeat = undefined;
            }
            __classPrivateFieldGet(this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_reportUpdate).call(this, entry, __assign({ phase: event.event.phase, completed: event.event.completed, total: event.event.total, message: event.event.message }, (event.event.terminal === undefined
                ? {}
                : { terminal: event.event.terminal })));
        }
        return true;
    };
    /** Fail the active wire request and every request still waiting in the FIFO. */
    HopperRequestQueue.prototype.failAll = function (error) {
        var active = __classPrivateFieldGet(this, _HopperRequestQueue_active, "f");
        __classPrivateFieldSet(this, _HopperRequestQueue_active, undefined, "f");
        if (active !== undefined) {
            __classPrivateFieldGet(this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_releaseWire).call(this, active);
            if (!active.callerSettled)
                __classPrivateFieldGet(this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_settleCaller).call(this, active, (0, result_js_1.err)(withRequestContext(error, active)), "waiting");
        }
        for (var _i = 0, _a = __classPrivateFieldGet(this, _HopperRequestQueue_queue, "f").splice(0); _i < _a.length; _i++) {
            var entry = _a[_i];
            __classPrivateFieldGet(this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_settleCaller).call(this, entry, (0, result_js_1.err)(withRequestContext(error, entry)), "waiting");
        }
    };
    /** Snapshot the one request still occupying Hopper's serial Python thread. */
    HopperRequestQueue.prototype.activity = function () {
        var active = __classPrivateFieldGet(this, _HopperRequestQueue_active, "f");
        if (active === undefined || active.startedAt === undefined)
            return null;
        return {
            requestId: active.id,
            operation: active.method,
            elapsedMs: Math.max(0, Math.round(performance.now() - active.startedAt)),
            callerState: active.callerState,
            queuedRequests: __classPrivateFieldGet(this, _HopperRequestQueue_queue, "f").length,
        };
    };
    /** Return whether an id belongs to a request that has not crossed the wire. */
    HopperRequestQueue.prototype.hasQueued = function (id) {
        return __classPrivateFieldGet(this, _HopperRequestQueue_queue, "f").some(function (entry) { return entry.id === id; });
    };
    /** Number of caller requests waiting behind the active bridge operation. */
    HopperRequestQueue.prototype.queuedCount = function () {
        return __classPrivateFieldGet(this, _HopperRequestQueue_queue, "f").length;
    };
    return HopperRequestQueue;
}());
exports.HopperRequestQueue = HopperRequestQueue;
_HopperRequestQueue_queue = new WeakMap(), _HopperRequestQueue_active = new WeakMap(), _HopperRequestQueue_instances = new WeakSet(), _HopperRequestQueue_size = function _HopperRequestQueue_size() {
    return __classPrivateFieldGet(this, _HopperRequestQueue_queue, "f").length + (__classPrivateFieldGet(this, _HopperRequestQueue_active, "f") === undefined ? 0 : 1);
}, _HopperRequestQueue_drain = function _HopperRequestQueue_drain() {
    var _this = this;
    var _a;
    if (__classPrivateFieldGet(this, _HopperRequestQueue_active, "f") !== undefined)
        return;
    var entry = __classPrivateFieldGet(this, _HopperRequestQueue_queue, "f").shift();
    if (entry === undefined)
        return;
    if (__classPrivateFieldGet(this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_expireIfElapsed).call(this, entry)) {
        __classPrivateFieldGet(this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_drain).call(this);
        return;
    }
    if (((_a = entry.signal) === null || _a === void 0 ? void 0 : _a.aborted) === true) {
        __classPrivateFieldGet(this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_settleCaller).call(this, entry, (0, result_js_1.err)(new hopperErrors_js_1.HopperCancelledError()), "cancelled");
        __classPrivateFieldGet(this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_drain).call(this);
        return;
    }
    __classPrivateFieldSet(this, _HopperRequestQueue_active, entry, "f");
    entry.startedAt = performance.now();
    __classPrivateFieldGet(this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_report).call(this, entry, "".concat(entry.method, " started on Hopper's serial bridge"));
    __classPrivateFieldGet(this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_expireIfElapsed).call(this, entry);
    // A progress observer may cancel or tear down synchronously before send.
    // No native work exists yet, so it is safe to release this reserved slot.
    if (__classPrivateFieldGet(this, _HopperRequestQueue_active, "f") !== entry || entry.callerSettled) {
        if (__classPrivateFieldGet(this, _HopperRequestQueue_active, "f") === entry) {
            __classPrivateFieldSet(this, _HopperRequestQueue_active, undefined, "f");
            __classPrivateFieldGet(this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_releaseWire).call(this, entry);
            __classPrivateFieldGet(this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_drain).call(this);
        }
        return;
    }
    entry.heartbeat = setInterval(function () {
        if (entry.callerSettled || entry.startedAt === undefined)
            return;
        var elapsed = Math.round(performance.now() - entry.startedAt);
        __classPrivateFieldGet(_this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_report).call(_this, entry, "".concat(entry.method, " is still running in Hopper (").concat(String(elapsed), " ms elapsed)"));
    }, 1000);
    try {
        entry.transmitted = true;
        this.send({ id: entry.id, method: entry.method, params: entry.params }, function () {
            return _this.accept(entry.id, (0, result_js_1.err)(new hopperErrors_js_1.HopperProcessError(null, {
                operation: entry.method,
                requestId: entry.id,
                providerState: "unreachable",
                stage: (0, HopperOperationStage_js_1.hopperOperationStage)(entry.method),
            })));
        });
    }
    catch (cause) {
        this.accept(entry.id, (0, result_js_1.err)(new hopperErrors_js_1.HopperProtocolError("Hopper socket write failed", { cause: cause })));
    }
}, _HopperRequestQueue_timeoutError = function _HopperRequestQueue_timeoutError(entry, timeoutMs) {
    return new hopperErrors_js_1.HopperTimeoutError(timeoutMs, entry.method, entry.id, entry.transmitted ? "busy" : "not_started", (0, HopperOperationStage_js_1.hopperOperationStage)(entry.method));
}, _HopperRequestQueue_expireIfElapsed = function _HopperRequestQueue_expireIfElapsed(entry) {
    if (entry.deadlineAt !== undefined &&
        entry.timeoutMs !== undefined &&
        performance.now() >= entry.deadlineAt)
        __classPrivateFieldGet(this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_settleCaller).call(this, entry, (0, result_js_1.err)(__classPrivateFieldGet(this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_timeoutError).call(this, entry, entry.timeoutMs)), "cancelled");
    return entry.callerSettled;
}, _HopperRequestQueue_cancel = function _HopperRequestQueue_cancel(entry, error) {
    if (error === void 0) { error = new hopperErrors_js_1.HopperCancelledError(); }
    if (entry.callerSettled)
        return;
    if (__classPrivateFieldGet(this, _HopperRequestQueue_active, "f") === entry) {
        __classPrivateFieldGet(this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_settleCaller).call(this, entry, (0, result_js_1.err)(error), "cancelled");
        return;
    }
    var index = __classPrivateFieldGet(this, _HopperRequestQueue_queue, "f").indexOf(entry);
    if (index < 0)
        return;
    __classPrivateFieldGet(this, _HopperRequestQueue_queue, "f").splice(index, 1);
    __classPrivateFieldGet(this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_settleCaller).call(this, entry, (0, result_js_1.err)(error), "cancelled");
}, _HopperRequestQueue_settleCaller = function _HopperRequestQueue_settleCaller(entry, result, callerState) {
    if (entry.callerSettled)
        return;
    entry.callerSettled = true;
    entry.callerState = callerState;
    if (entry.deadline !== undefined)
        clearTimeout(entry.deadline);
    entry.deadline = undefined;
    if (__classPrivateFieldGet(this, _HopperRequestQueue_active, "f") === entry && entry.heartbeat !== undefined) {
        clearInterval(entry.heartbeat);
        entry.heartbeat = undefined;
    }
    if (entry.signal !== undefined && entry.onAbort !== undefined)
        entry.signal.removeEventListener("abort", entry.onAbort);
    entry.resolve(result);
}, _HopperRequestQueue_releaseWire = function _HopperRequestQueue_releaseWire(entry) {
    if (entry.heartbeat !== undefined)
        clearInterval(entry.heartbeat);
    entry.heartbeat = undefined;
    if (entry.signal !== undefined && entry.onAbort !== undefined)
        entry.signal.removeEventListener("abort", entry.onAbort);
}, _HopperRequestQueue_report = function _HopperRequestQueue_report(entry, message) {
    __classPrivateFieldGet(this, _HopperRequestQueue_instances, "m", _HopperRequestQueue_reportUpdate).call(this, entry, {
        phase: "hopper_request",
        completed: 0,
        total: 1,
        message: message,
    });
}, _HopperRequestQueue_reportUpdate = function _HopperRequestQueue_reportUpdate(entry, update) {
    var _a;
    try {
        void Promise.resolve((_a = entry.progress) === null || _a === void 0 ? void 0 : _a.report(update)).catch(function (cause) {
            // best-effort cleanup: progress rejection bookkeeping only.
            void cause;
        });
    }
    catch (cause) {
        // Progress observation cannot change the request outcome.
        void cause;
    }
};
var withRequestContext = function (error, entry) {
    var _a, _b, _c, _d;
    if (error instanceof hopperErrors_js_1.HopperProcessError)
        return new hopperErrors_js_1.HopperProcessError(error.exitCode, __assign(__assign({}, error), { cause: error.cause, operation: (_a = error.operation) !== null && _a !== void 0 ? _a : entry.method, requestId: (_b = error.requestId) !== null && _b !== void 0 ? _b : entry.id, stage: error.operation === undefined && error.stage === "connection"
                ? (0, HopperOperationStage_js_1.hopperOperationStage)(entry.method)
                : error.stage }));
    if (error instanceof hopperErrors_js_1.HopperRemoteError)
        return new hopperErrors_js_1.HopperRemoteError(error.code, error.safeMessage, __assign(__assign({}, error), { cause: error.cause, operation: (_c = error.operation) !== null && _c !== void 0 ? _c : entry.method, requestId: (_d = error.requestId) !== null && _d !== void 0 ? _d : entry.id }));
    return error;
};
