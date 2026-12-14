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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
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
var _GhidraRequestQueue_instances, _GhidraRequestQueue_queue, _GhidraRequestQueue_active, _GhidraRequestQueue_closedFailure, _GhidraRequestQueue_drain, _GhidraRequestQueue_executeEntry, _GhidraRequestQueue_cancelled, _GhidraRequestQueue_rejectQueued, _GhidraRequestQueue_withUnexpectedCleanupRejection, _GhidraRequestQueue_release;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GhidraRequestQueue = void 0;
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var result_js_1 = require("../domain/result.js");
var GhidraSessionError_js_1 = require("./GhidraSessionError.js");
/** FIFO that admits one Ghidra Program request at a time. */
var GhidraRequestQueue = /** @class */ (function () {
    function GhidraRequestQueue(execute, failure, onActiveCancellation) {
        _GhidraRequestQueue_instances.add(this);
        this.execute = execute;
        this.failure = failure;
        this.onActiveCancellation = onActiveCancellation;
        _GhidraRequestQueue_queue.set(this, []);
        _GhidraRequestQueue_active.set(this, false);
        _GhidraRequestQueue_closedFailure.set(this, void 0);
    }
    /** Queue one request until it completes, is cancelled, or the session closes. */
    GhidraRequestQueue.prototype.run = function (method, parameters, options) {
        var _this = this;
        var _a;
        if (__classPrivateFieldGet(this, _GhidraRequestQueue_closedFailure, "f") !== undefined)
            return Promise.resolve((0, result_js_1.err)(__classPrivateFieldGet(this, _GhidraRequestQueue_closedFailure, "f")));
        if (((_a = options.signal) === null || _a === void 0 ? void 0 : _a.aborted) === true)
            return Promise.resolve((0, result_js_1.err)(__classPrivateFieldGet(this, _GhidraRequestQueue_instances, "m", _GhidraRequestQueue_cancelled).call(this, options.signal)));
        return new Promise(function (resolve) {
            var _a;
            var entry;
            var onAbort = options.signal === undefined
                ? undefined
                : function () {
                    return __classPrivateFieldGet(_this, _GhidraRequestQueue_instances, "m", _GhidraRequestQueue_rejectQueued).call(_this, entry, (0, result_js_1.err)(__classPrivateFieldGet(_this, _GhidraRequestQueue_instances, "m", _GhidraRequestQueue_cancelled).call(_this, options.signal)));
                };
            entry = {
                method: method,
                parameters: parameters,
                options: options,
                resolve: resolve,
                onAbort: onAbort,
            };
            __classPrivateFieldGet(_this, _GhidraRequestQueue_queue, "f").push(entry);
            if (onAbort !== undefined)
                (_a = options.signal) === null || _a === void 0 ? void 0 : _a.addEventListener("abort", onAbort, { once: true });
            __classPrivateFieldGet(_this, _GhidraRequestQueue_instances, "m", _GhidraRequestQueue_drain).call(_this);
        });
    };
    /** Fail requests that have not crossed the socket during session cleanup. */
    GhidraRequestQueue.prototype.failQueued = function (failure) {
        __classPrivateFieldSet(this, _GhidraRequestQueue_closedFailure, failure, "f");
        for (var _i = 0, _a = __classPrivateFieldGet(this, _GhidraRequestQueue_queue, "f").splice(0); _i < _a.length; _i++) {
            var entry = _a[_i];
            __classPrivateFieldGet(this, _GhidraRequestQueue_instances, "m", _GhidraRequestQueue_release).call(this, entry);
            entry.resolve((0, result_js_1.err)(failure));
        }
    };
    /** Admit requests after the owning client completes a new session startup. */
    GhidraRequestQueue.prototype.reopen = function () {
        __classPrivateFieldSet(this, _GhidraRequestQueue_closedFailure, undefined, "f");
    };
    return GhidraRequestQueue;
}());
exports.GhidraRequestQueue = GhidraRequestQueue;
_GhidraRequestQueue_queue = new WeakMap(), _GhidraRequestQueue_active = new WeakMap(), _GhidraRequestQueue_closedFailure = new WeakMap(), _GhidraRequestQueue_instances = new WeakSet(), _GhidraRequestQueue_drain = function _GhidraRequestQueue_drain() {
    var _this = this;
    var _a;
    if (__classPrivateFieldGet(this, _GhidraRequestQueue_active, "f"))
        return;
    var entry = __classPrivateFieldGet(this, _GhidraRequestQueue_queue, "f").shift();
    if (entry === undefined)
        return;
    __classPrivateFieldGet(this, _GhidraRequestQueue_instances, "m", _GhidraRequestQueue_release).call(this, entry);
    if (((_a = entry.options.signal) === null || _a === void 0 ? void 0 : _a.aborted) === true) {
        entry.resolve((0, result_js_1.err)(__classPrivateFieldGet(this, _GhidraRequestQueue_instances, "m", _GhidraRequestQueue_cancelled).call(this, entry.options.signal)));
        __classPrivateFieldGet(this, _GhidraRequestQueue_instances, "m", _GhidraRequestQueue_drain).call(this);
        return;
    }
    __classPrivateFieldSet(this, _GhidraRequestQueue_active, true, "f");
    void __classPrivateFieldGet(this, _GhidraRequestQueue_instances, "m", _GhidraRequestQueue_executeEntry).call(this, entry)
        .then(entry.resolve)
        .finally(function () {
        __classPrivateFieldSet(_this, _GhidraRequestQueue_active, false, "f");
        if (__classPrivateFieldGet(_this, _GhidraRequestQueue_closedFailure, "f") === undefined)
            __classPrivateFieldGet(_this, _GhidraRequestQueue_instances, "m", _GhidraRequestQueue_drain).call(_this);
    });
}, _GhidraRequestQueue_executeEntry = function _GhidraRequestQueue_executeEntry(entry) {
    return __awaiter(this, void 0, void 0, function () {
        var cancellation, onAbort, result, cause_1, primary, cleanup;
        var _this = this;
        var _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    onAbort = function () {
                        _this.failQueued(_this.failure("process", "Ghidra session closed after active request cancellation"));
                        cancellation = {
                            failure: __classPrivateFieldGet(_this, _GhidraRequestQueue_instances, "m", _GhidraRequestQueue_cancelled).call(_this, entry.options.signal),
                            // Capture rejection immediately, including a synchronous callback throw.
                            // Execution and finalization may settle in either order.
                            cleanup: Promise.resolve()
                                .then(function () { return _this.onActiveCancellation(); })
                                .then(function (value) { return ({ kind: "returned", value: value }); }, function (cause) { return ({ kind: "rejected", cause: cause }); }),
                        };
                    };
                    (_a = entry.options.signal) === null || _a === void 0 ? void 0 : _a.addEventListener("abort", onAbort, { once: true });
                    _c.label = 1;
                case 1:
                    _c.trys.push([1, , 7, 8]);
                    result = void 0;
                    _c.label = 2;
                case 2:
                    _c.trys.push([2, 4, , 5]);
                    return [4 /*yield*/, this.execute(entry.method, entry.parameters, entry.options)];
                case 3:
                    result = _c.sent();
                    return [3 /*break*/, 5];
                case 4:
                    cause_1 = _c.sent();
                    result = (0, result_js_1.err)(cause_1 instanceof GhidraSessionError_js_1.GhidraSessionError
                        ? cause_1
                        : this.failure("protocol", "Ghidra serial request execution rejected unexpectedly", cause_1));
                    return [3 /*break*/, 5];
                case 5:
                    if (cancellation === undefined)
                        return [2 /*return*/, result];
                    primary = result.ok ? cancellation.failure : result.error;
                    return [4 /*yield*/, cancellation.cleanup];
                case 6:
                    cleanup = _c.sent();
                    if (cleanup.kind === "rejected")
                        return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _GhidraRequestQueue_instances, "m", _GhidraRequestQueue_withUnexpectedCleanupRejection).call(this, primary, cleanup.cause))];
                    return [2 /*return*/, (0, result_js_1.err)(cleanup.value.ok
                            ? primary
                            : primary.withCleanupFailure(cleanup.value.error))];
                case 7:
                    (_b = entry.options.signal) === null || _b === void 0 ? void 0 : _b.removeEventListener("abort", onAbort);
                    return [7 /*endfinally*/];
                case 8: return [2 /*return*/];
            }
        });
    });
}, _GhidraRequestQueue_cancelled = function _GhidraRequestQueue_cancelled(signal) {
    return this.failure("cancelled", "Ghidra request was cancelled", signal === null || signal === void 0 ? void 0 : signal.reason, signal === undefined ? {} : { cancellation: { reason: signal.reason } });
}, _GhidraRequestQueue_rejectQueued = function _GhidraRequestQueue_rejectQueued(entry, result) {
    var index = __classPrivateFieldGet(this, _GhidraRequestQueue_queue, "f").indexOf(entry);
    if (index < 0)
        return;
    __classPrivateFieldGet(this, _GhidraRequestQueue_queue, "f").splice(index, 1);
    __classPrivateFieldGet(this, _GhidraRequestQueue_instances, "m", _GhidraRequestQueue_release).call(this, entry);
    entry.resolve(result);
}, _GhidraRequestQueue_withUnexpectedCleanupRejection = function _GhidraRequestQueue_withUnexpectedCleanupRejection(primary, cause) {
    var described = this.failure(primary.kind, primary.message, cause);
    var rejection = described.diagnostics.failure_cause;
    var cleanupFailure = new providerCleanupError_js_1.ProviderCleanupError("ghidra", ["Ghidra cancellation cleanup"], {
        reason: "Cancellation cleanup rejected before release was confirmed",
        unexpected_cleanup_rejection: rejection !== null && rejection !== void 0 ? rejection : { type: typeof cause },
    }, { cause: cause });
    return primary.withCleanupFailure(cleanupFailure, __assign(__assign({}, primary.diagnostics), { unexpected_cleanup_rejection: rejection !== null && rejection !== void 0 ? rejection : { type: typeof cause } }));
}, _GhidraRequestQueue_release = function _GhidraRequestQueue_release(entry) {
    if (entry.options.signal !== undefined && entry.onAbort !== undefined)
        entry.options.signal.removeEventListener("abort", entry.onAbort);
};
