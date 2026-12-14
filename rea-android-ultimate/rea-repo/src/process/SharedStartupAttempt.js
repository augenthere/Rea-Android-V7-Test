"use strict";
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
var _SharedStartupAttempt_controller, _SharedStartupAttempt_signal, _SharedStartupAttempt_waiters, _SharedStartupAttempt_settlement;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SharedStartupAttempt = exports.STARTUP_OWNER_CLOSED = void 0;
var AbortablePromise_js_1 = require("./AbortablePromise.js");
/** An owner closing a provider is distinct from a caller cancelling its wait. */
exports.STARTUP_OWNER_CLOSED = Symbol("provider startup owner closed");
/** Own one startup operation while its callers wait independently. */
var SharedStartupAttempt = /** @class */ (function () {
    function SharedStartupAttempt(start, 
    /** An owning operation's cancellation is independent of individual waiters. */
    ownerSignal) {
        var _this = this;
        _SharedStartupAttempt_controller.set(this, new AbortController());
        _SharedStartupAttempt_signal.set(this, void 0);
        _SharedStartupAttempt_waiters.set(this, 0);
        _SharedStartupAttempt_settlement.set(this, { status: "pending" });
        __classPrivateFieldSet(this, _SharedStartupAttempt_signal, ownerSignal === undefined
            ? __classPrivateFieldGet(this, _SharedStartupAttempt_controller, "f").signal
            : AbortSignal.any([ownerSignal, __classPrivateFieldGet(this, _SharedStartupAttempt_controller, "f").signal]), "f");
        this.promise = start(__classPrivateFieldGet(this, _SharedStartupAttempt_signal, "f"));
        void this.promise.then(function (value) {
            __classPrivateFieldSet(_this, _SharedStartupAttempt_settlement, { status: "completed", value: value }, "f");
        }, function () {
            __classPrivateFieldSet(_this, _SharedStartupAttempt_settlement, { status: "rejected" }, "f");
        });
    }
    Object.defineProperty(SharedStartupAttempt.prototype, "signal", {
        /** Signal consumed by the startup producer, never by an individual waiter. */
        get: function () {
            return __classPrivateFieldGet(this, _SharedStartupAttempt_signal, "f");
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(SharedStartupAttempt.prototype, "settled", {
        /** Completion includes the producer's final cleanup, not just its abort. */
        get: function () {
            return __classPrivateFieldGet(this, _SharedStartupAttempt_settlement, "f").status !== "pending";
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(SharedStartupAttempt.prototype, "settlement", {
        /** Parsed completion facts are owned here, rather than copied into adapters. */
        get: function () {
            return __classPrivateFieldGet(this, _SharedStartupAttempt_settlement, "f");
        },
        enumerable: false,
        configurable: true
    });
    /** Stop startup when its owning provider closes, regardless of active waits. */
    SharedStartupAttempt.prototype.close = function () {
        if (!this.settled)
            __classPrivateFieldGet(this, _SharedStartupAttempt_controller, "f").abort(exports.STARTUP_OWNER_CLOSED);
    };
    /** A peer's departure leaves the producer running; final departure joins cleanup. */
    SharedStartupAttempt.prototype.wait = function (signal) {
        return __awaiter(this, void 0, void 0, function () {
            var waited;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        __classPrivateFieldSet(this, _SharedStartupAttempt_waiters, __classPrivateFieldGet(this, _SharedStartupAttempt_waiters, "f") + 1, "f");
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, , 4, 5]);
                        return [4 /*yield*/, (0, AbortablePromise_js_1.waitForAbortable)(this.promise, signal)];
                    case 2:
                        waited = _b.sent();
                        if (waited !== AbortablePromise_js_1.ABORTED)
                            return [2 /*return*/, { status: "completed", value: waited }];
                        if (__classPrivateFieldGet(this, _SharedStartupAttempt_waiters, "f") > 1)
                            return [2 /*return*/, { status: "cancelled" }];
                        if (!this.settled)
                            __classPrivateFieldGet(this, _SharedStartupAttempt_controller, "f").abort(signal === null || signal === void 0 ? void 0 : signal.reason);
                        _a = { status: "stopped" };
                        return [4 /*yield*/, this.promise];
                    case 3: return [2 /*return*/, (_a.value = _b.sent(), _a)];
                    case 4:
                        __classPrivateFieldSet(this, _SharedStartupAttempt_waiters, __classPrivateFieldGet(this, _SharedStartupAttempt_waiters, "f") - 1, "f");
                        return [7 /*endfinally*/];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    return SharedStartupAttempt;
}());
exports.SharedStartupAttempt = SharedStartupAttempt;
_SharedStartupAttempt_controller = new WeakMap(), _SharedStartupAttempt_signal = new WeakMap(), _SharedStartupAttempt_waiters = new WeakMap(), _SharedStartupAttempt_settlement = new WeakMap();
