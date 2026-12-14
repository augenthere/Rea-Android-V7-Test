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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var _CdpRuntimeSession_completion, _CdpRuntimeSession_completionTimer;
Object.defineProperty(exports, "__esModule", { value: true });
exports.runtimeDeadline = exports.CdpRuntimeSession = void 0;
var analysisErrorBase_js_1 = require("../../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var browserObservationError_js_1 = require("../../domain/browserObservationError.js");
var providerCleanupError_js_1 = require("../../domain/providerCleanupError.js");
var analysisErrorCleanup_js_1 = require("../../domain/analysisErrorCleanup.js");
var browserObservation_js_1 = require("../../domain/browserObservation.js");
var webRuntime_js_1 = require("../../domain/webRuntime.js");
var CdpAuthorizedTarget_js_1 = require("../CdpAuthorizedTarget.js");
var CdpAuthorizedMainFrame_js_1 = require("../CdpAuthorizedMainFrame.js");
var CdpEndpoint_js_1 = require("../CdpEndpoint.js");
var CdpTargetSession_js_1 = require("../CdpTargetSession.js");
var CdpRuntimeProtocol_js_1 = require("./CdpRuntimeProtocol.js");
/** Owned transport and instrumentation; the selected browser/page remain externally owned. */
var CdpRuntimeSession = /** @class */ (function () {
    function CdpRuntimeSession(transport, discovery, target, allowedOrigins, operation, options, owner) {
        this.transport = transport;
        this.discovery = discovery;
        this.target = target;
        this.allowedOrigins = allowedOrigins;
        this.operation = operation;
        this.options = options;
        this.owner = owner;
        this.enabledDomains = [];
        this.preciseCoverageMayBeActive = false;
        _CdpRuntimeSession_completion.set(this, void 0);
        _CdpRuntimeSession_completionTimer.set(this, void 0);
    }
    /** Acquire a validated target; failed setup releases its owned socket. */
    CdpRuntimeSession.open = function (input, operation, options, owner) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                return [2 /*return*/, (0, exports.runtimeDeadline)(operation, options.signal, function (signal) { return __awaiter(_this, void 0, void 0, function () {
                        var discovery, _a, target, allowedOrigins, transport, tree, _b, _c, frame, url, cause_1, cleanupCause_1;
                        var _d;
                        return __generator(this, function (_e) {
                            switch (_e.label) {
                                case 0: return [4 /*yield*/, (0, CdpEndpoint_js_1.discoverCdpEndpoint)(input.cdp_endpoint, operation, signal)];
                                case 1:
                                    discovery = _e.sent();
                                    _a = (0, CdpAuthorizedTarget_js_1.authorizeCdpTarget)(discovery, input, operation), target = _a.target, allowedOrigins = _a.allowedOrigins;
                                    return [4 /*yield*/, (0, CdpTargetSession_js_1.openCdpTargetSession)(discovery, target, operation, signal, { maxPayloadBytes: webRuntime_js_1.WEB_RUNTIME_LIMITS.protocolBytes }, owner)];
                                case 2:
                                    transport = _e.sent();
                                    _e.label = 3;
                                case 3:
                                    _e.trys.push([3, 5, , 10]);
                                    _c = (_b = CdpRuntimeProtocol_js_1.runtimeFrameTreeSchema).parse;
                                    return [4 /*yield*/, (0, CdpAuthorizedMainFrame_js_1.authorizedMainFrame)(__assign(__assign({}, transport), { allowedOrigins: allowedOrigins, signal: signal, operation: operation }))];
                                case 4:
                                    tree = _c.apply(_b, [_e.sent()]);
                                    frame = tree.frameTree.frame;
                                    url = (0, browserObservation_js_1.sanitizeBrowserUrl)(frame.url);
                                    if (url.origin === null)
                                        throw new browserObservationError_js_1.BrowserObservationError(operation, "target_not_allowed");
                                    return [2 /*return*/, new CdpRuntimeSession(transport, discovery, {
                                            target_id: target.id,
                                            initial_url: url.url,
                                            origin: url.origin,
                                            frame_id: frame.id,
                                            loader_id: (_d = frame.loaderId) !== null && _d !== void 0 ? _d : null,
                                        }, allowedOrigins, operation, options, owner)];
                                case 5:
                                    cause_1 = _e.sent();
                                    _e.label = 6;
                                case 6:
                                    _e.trys.push([6, 8, , 9]);
                                    return [4 /*yield*/, owner.finish(transport.connection)];
                                case 7:
                                    _e.sent();
                                    return [3 /*break*/, 9];
                                case 8:
                                    cleanupCause_1 = _e.sent();
                                    if (cause_1 instanceof analysisErrorBase_js_1.AnalysisError &&
                                        cleanupCause_1 instanceof analysisErrorBase_js_1.AnalysisError)
                                        throw (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(cause_1, cleanupCause_1, operation);
                                    throw new AggregateError([cause_1, cleanupCause_1], "CDP runtime setup ".concat(operation, " failed and cleanup remains incomplete."), { cause: cause_1 });
                                case 9: throw cause_1;
                                case 10: return [2 /*return*/];
                            }
                        });
                    }); })];
            });
        });
    };
    /** Bound each command separately from the caller-selected observation duration. */
    CdpRuntimeSession.prototype.command = function (method_1) {
        return __awaiter(this, arguments, void 0, function (method, params) {
            var signals, cause_2;
            var _this = this;
            var _a, _b, _c;
            if (params === void 0) { params = {}; }
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        signals = [this.options.signal, (_a = __classPrivateFieldGet(this, _CdpRuntimeSession_completion, "f")) === null || _a === void 0 ? void 0 : _a.signal].filter(function (signal) { return signal !== undefined; });
                        _d.label = 1;
                    case 1:
                        _d.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, (0, exports.runtimeDeadline)(this.operation, signals.length === 0 ? undefined : AbortSignal.any(signals), function (signal) {
                                return _this.transport.connection.send(method, params, _this.transport.sessionId, signal);
                            })];
                    case 2: return [2 /*return*/, _d.sent()];
                    case 3:
                        cause_2 = _d.sent();
                        if (((_b = __classPrivateFieldGet(this, _CdpRuntimeSession_completion, "f")) === null || _b === void 0 ? void 0 : _b.signal.aborted) && !((_c = this.options.signal) === null || _c === void 0 ? void 0 : _c.aborted))
                            throw new analysisErrorCore_js_1.AnalysisTimeoutError(this.operation, webRuntime_js_1.WEB_RUNTIME_LIMITS.commandTimeoutMs);
                        throw cause_2;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    /** Bound the complete inspection/source-join phase as well as each individual command. */
    CdpRuntimeSession.prototype.beginCompletion = function () {
        var _this = this;
        if (__classPrivateFieldGet(this, _CdpRuntimeSession_completion, "f") !== undefined)
            return;
        __classPrivateFieldSet(this, _CdpRuntimeSession_completion, new AbortController(), "f");
        __classPrivateFieldSet(this, _CdpRuntimeSession_completionTimer, setTimeout(function () { var _a; return (_a = __classPrivateFieldGet(_this, _CdpRuntimeSession_completion, "f")) === null || _a === void 0 ? void 0 : _a.abort(); }, webRuntime_js_1.WEB_RUNTIME_LIMITS.commandTimeoutMs), "f");
    };
    /** Register cleanup before sending: cancellation can occur after producer acceptance. */
    CdpRuntimeSession.prototype.enable = function (domain) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.enabledDomains.push(domain);
                        return [4 /*yield*/, this.command("".concat(domain, ".enable"))];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    /** Check document identity before joining any live node or final coverage evidence. */
    CdpRuntimeSession.prototype.assertDocument = function () {
        return __awaiter(this, void 0, void 0, function () {
            var frame, _a, _b, url;
            var _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        _b = (_a = CdpRuntimeProtocol_js_1.runtimeFrameTreeSchema).parse;
                        return [4 /*yield*/, this.command("Page.getFrameTree")];
                    case 1:
                        frame = _b.apply(_a, [_d.sent()]).frameTree.frame;
                        url = (0, browserObservation_js_1.sanitizeBrowserUrl)(frame.url);
                        if (frame.id !== this.target.frame_id ||
                            ((_c = frame.loaderId) !== null && _c !== void 0 ? _c : null) !== this.target.loader_id ||
                            (this.target.loader_id === null && url.url !== this.target.initial_url))
                            throw new browserObservationError_js_1.BrowserObservationError(this.operation, "target_changed", {
                                detail: "Selected target ".concat(this.target.target_id, " changed document during ").concat(this.operation, "."),
                            });
                        if (url.origin === null || !this.allowedOrigins.has(url.origin))
                            throw new browserObservationError_js_1.BrowserObservationError(this.operation, "target_not_allowed", {
                                detail: "Selected target ".concat(this.target.target_id, " moved to an unselected origin during ").concat(this.operation, "."),
                            });
                        return [2 /*return*/];
                }
            });
        });
    };
    /** Cleanup uses its own deadline after caller cancellation, then closes REA's transport. */
    CdpRuntimeSession.prototype.close = function (previousError, objectGroup) {
        return __awaiter(this, void 0, void 0, function () {
            var controller, timer, failures, transportFailure, send, _i, _a, domain, cause_3, cause_4;
            var _this = this;
            var _b, _c, _d, _e;
            return __generator(this, function (_f) {
                switch (_f.label) {
                    case 0:
                        if (__classPrivateFieldGet(this, _CdpRuntimeSession_completionTimer, "f") !== undefined)
                            clearTimeout(__classPrivateFieldGet(this, _CdpRuntimeSession_completionTimer, "f"));
                        controller = new AbortController();
                        timer = setTimeout(function () { return controller.abort(); }, webRuntime_js_1.WEB_RUNTIME_LIMITS.cleanupTimeoutMs);
                        failures = [];
                        send = function (method_1) {
                            var args_1 = [];
                            for (var _i = 1; _i < arguments.length; _i++) {
                                args_1[_i - 1] = arguments[_i];
                            }
                            return __awaiter(_this, __spreadArray([method_1], args_1, true), void 0, function (method, params) {
                                var cause_5;
                                var _a;
                                if (params === void 0) { params = {}; }
                                return __generator(this, function (_b) {
                                    switch (_b.label) {
                                        case 0:
                                            _b.trys.push([0, 2, , 3]);
                                            return [4 /*yield*/, this.transport.connection.send(method, params, this.transport.sessionId, controller.signal)];
                                        case 1:
                                            _b.sent();
                                            return [3 /*break*/, 3];
                                        case 2:
                                            cause_5 = _b.sent();
                                            failures.push("".concat(method, ": ").concat(cause_5 instanceof analysisErrorBase_js_1.AnalysisError ? ((_a = cause_5.userMessage) !== null && _a !== void 0 ? _a : cause_5.message) : cause_5 instanceof Error ? cause_5.message : String(cause_5)));
                                            return [3 /*break*/, 3];
                                        case 3: return [2 /*return*/];
                                    }
                                });
                            });
                        };
                        _f.label = 1;
                    case 1:
                        _f.trys.push([1, , 14, 19]);
                        if (!this.preciseCoverageMayBeActive) return [3 /*break*/, 3];
                        return [4 /*yield*/, send("Profiler.stopPreciseCoverage")];
                    case 2:
                        _f.sent();
                        _f.label = 3;
                    case 3:
                        if (!(objectGroup !== undefined)) return [3 /*break*/, 5];
                        return [4 /*yield*/, send("Runtime.releaseObjectGroup", { objectGroup: objectGroup })];
                    case 4:
                        _f.sent();
                        _f.label = 5;
                    case 5:
                        _i = 0, _a = __spreadArray([], this.enabledDomains, true).reverse();
                        _f.label = 6;
                    case 6:
                        if (!(_i < _a.length)) return [3 /*break*/, 9];
                        domain = _a[_i];
                        return [4 /*yield*/, send("".concat(domain, ".disable"))];
                    case 7:
                        _f.sent();
                        _f.label = 8;
                    case 8:
                        _i++;
                        return [3 /*break*/, 6];
                    case 9:
                        if (!(this.transport.sessionId !== undefined)) return [3 /*break*/, 13];
                        _f.label = 10;
                    case 10:
                        _f.trys.push([10, 12, , 13]);
                        return [4 /*yield*/, this.transport.connection.send("Target.detachFromTarget", { sessionId: this.transport.sessionId }, undefined, controller.signal)];
                    case 11:
                        _f.sent();
                        return [3 /*break*/, 13];
                    case 12:
                        cause_3 = _f.sent();
                        failures.push("Target.detachFromTarget: ".concat(cause_3 instanceof analysisErrorBase_js_1.AnalysisError ? ((_b = cause_3.userMessage) !== null && _b !== void 0 ? _b : cause_3.message) : cause_3 instanceof Error ? cause_3.message : String(cause_3)));
                        return [3 /*break*/, 13];
                    case 13: return [3 /*break*/, 19];
                    case 14:
                        clearTimeout(timer);
                        _f.label = 15;
                    case 15:
                        _f.trys.push([15, 17, , 18]);
                        return [4 /*yield*/, this.owner.finish(this.transport.connection)];
                    case 16:
                        _f.sent();
                        return [3 /*break*/, 18];
                    case 17:
                        cause_4 = _f.sent();
                        transportFailure =
                            cause_4 instanceof analysisErrorBase_js_1.AnalysisError
                                ? cause_4
                                : new providerCleanupError_js_1.ProviderCleanupError("rea-cdp-browser", [this.target.target_id], {
                                    reason: cause_4 instanceof Error ? cause_4.message : String(cause_4),
                                }, { operation: this.operation, cause: cause_4 });
                        failures.push("CDP WebSocket close: ".concat((_c = transportFailure.userMessage) !== null && _c !== void 0 ? _c : transportFailure.message));
                        return [3 /*break*/, 18];
                    case 18: return [7 /*endfinally*/];
                    case 19: return [2 /*return*/, failures.length === 0
                            ? undefined
                            : new providerCleanupError_js_1.ProviderCleanupError("rea-cdp-browser", [this.target.target_id, "runtime-instrumentation"], {
                                target_id: this.target.target_id,
                                cleanup_failures: failures,
                                previous_error: (_e = (_d = previousError === null || previousError === void 0 ? void 0 : previousError.userMessage) !== null && _d !== void 0 ? _d : previousError === null || previousError === void 0 ? void 0 : previousError.message) !== null && _e !== void 0 ? _e : null,
                            }, __assign({ operation: this.operation }, (transportFailure === undefined
                                ? {}
                                : { cause: transportFailure })))];
                }
            });
        });
    };
    return CdpRuntimeSession;
}());
exports.CdpRuntimeSession = CdpRuntimeSession;
_CdpRuntimeSession_completion = new WeakMap(), _CdpRuntimeSession_completionTimer = new WeakMap();
/** Apply a disposable command deadline without turning timeout into caller cancellation. */
var runtimeDeadline = function (operation, signal, run) { return __awaiter(void 0, void 0, void 0, function () {
    var controller, timer, cause_6;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                controller = new AbortController();
                timer = setTimeout(function () { return controller.abort(); }, webRuntime_js_1.WEB_RUNTIME_LIMITS.commandTimeoutMs);
                _a.label = 1;
            case 1:
                _a.trys.push([1, 3, 4, 5]);
                return [4 /*yield*/, run(signal === undefined
                        ? controller.signal
                        : AbortSignal.any([signal, controller.signal]))];
            case 2: return [2 /*return*/, _a.sent()];
            case 3:
                cause_6 = _a.sent();
                if (controller.signal.aborted && (signal === null || signal === void 0 ? void 0 : signal.aborted) !== true)
                    throw new analysisErrorCore_js_1.AnalysisTimeoutError(operation, webRuntime_js_1.WEB_RUNTIME_LIMITS.commandTimeoutMs);
                throw cause_6;
            case 4:
                clearTimeout(timer);
                return [7 /*endfinally*/];
            case 5: return [2 /*return*/];
        }
    });
}); };
exports.runtimeDeadline = runtimeDeadline;
