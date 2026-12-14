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
var _GhidraWire_instances, _GhidraWire_options, _GhidraWire_cancelled;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GhidraWire = void 0;
var result_js_1 = require("../domain/result.js");
/** Owns the socket write and pending-reply lifecycle for one bridge session. */
var GhidraWire = /** @class */ (function () {
    function GhidraWire(options) {
        _GhidraWire_instances.add(this);
        _GhidraWire_options.set(this, void 0);
        __classPrivateFieldSet(this, _GhidraWire_options, options, "f");
    }
    /** Write one authenticated request and return its correlated reply. */
    GhidraWire.prototype.request = function (method, params, options) {
        return __awaiter(this, void 0, void 0, function () {
            var socket, token, id, timeoutMs, response, result;
            var _this = this;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        socket = __classPrivateFieldGet(this, _GhidraWire_options, "f").getSocket();
                        token = __classPrivateFieldGet(this, _GhidraWire_options, "f").getToken();
                        if (socket === undefined || socket.destroyed || token === undefined)
                            return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _GhidraWire_options, "f").failure("process", "Ghidra bridge is unavailable"))];
                        if (((_a = options.signal) === null || _a === void 0 ? void 0 : _a.aborted) === true)
                            return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _GhidraWire_instances, "m", _GhidraWire_cancelled).call(this, options.signal))];
                        id = __classPrivateFieldGet(this, _GhidraWire_options, "f").nextId();
                        if (options.timeoutMs !== undefined && options.timeoutMs <= 0)
                            return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _GhidraWire_options, "f").failure("timeout", "Ghidra request deadline elapsed", undefined, { timeoutMs: options.timeoutMs }))];
                        timeoutMs = options.timeoutMs;
                        response = __classPrivateFieldGet(this, _GhidraWire_options, "f").pending.wait(id, __assign(__assign(__assign({}, (timeoutMs === undefined
                            ? {}
                            : {
                                timeoutMs: timeoutMs,
                                timeoutValue: function () {
                                    return (0, result_js_1.err)(__classPrivateFieldGet(_this, _GhidraWire_options, "f").failure("timeout", "Ghidra bridge request timed out", undefined, { timeoutMs: timeoutMs }));
                                },
                            })), (options.signal === undefined ? {} : { signal: options.signal })), { cancelledValue: function () { return (0, result_js_1.err)(__classPrivateFieldGet(_this, _GhidraWire_instances, "m", _GhidraWire_cancelled).call(_this, options.signal)); } }));
                        socket.write("".concat(JSON.stringify({ id: id, token: token, method: method, params: params }), "\n"), function (cause) {
                            if (cause !== undefined && cause !== null)
                                __classPrivateFieldGet(_this, _GhidraWire_options, "f").pending.settle(id, (0, result_js_1.err)(__classPrivateFieldGet(_this, _GhidraWire_options, "f").failure("process", "Ghidra bridge write failed", cause)));
                        });
                        return [4 /*yield*/, response];
                    case 1:
                        result = _b.sent();
                        __classPrivateFieldGet(this, _GhidraWire_options, "f").logger[result.ok ? "debug" : "warn"]({ method: method, status: result.ok ? "ok" : "error" }, "Ghidra bridge request completed");
                        return [2 /*return*/, result];
                }
            });
        });
    };
    return GhidraWire;
}());
exports.GhidraWire = GhidraWire;
_GhidraWire_options = new WeakMap(), _GhidraWire_instances = new WeakSet(), _GhidraWire_cancelled = function _GhidraWire_cancelled(signal) {
    return __classPrivateFieldGet(this, _GhidraWire_options, "f").failure("cancelled", "Ghidra request was cancelled", signal === null || signal === void 0 ? void 0 : signal.reason, signal === undefined ? {} : { cancellation: { reason: signal.reason } });
};
