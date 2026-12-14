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
var _CdpTargetSessionOwner_instances, _CdpTargetSessionOwner_connections, _CdpTargetSessionOwner_closing, _CdpTargetSessionOwner_admissions, _CdpTargetSessionOwner_closePromise, _CdpTargetSessionOwner_admissionWaiters, _CdpTargetSessionOwner_closeAll;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CdpTargetSessionOwner = exports.bindCdpTransportCleanup = void 0;
var AnalysisCleanupLease_js_1 = require("../artifacts/AnalysisCleanupLease.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var CdpConnection_js_1 = require("./CdpConnection.js");
/** Typed ownership facts shared by transport errors and their adapter projections. */
var CdpTransportCleanupFailure = /** @class */ (function (_super) {
    __extends(CdpTransportCleanupFailure, _super);
    function CdpTransportCleanupFailure(cleanupLeases, failure) {
        var _this = _super.call(this, "rea-cdp-browser", failure.resources, failure.diagnostics, {
            operation: failure.operation,
            cause: failure.cause,
        }) || this;
        _this.cleanupLeases = cleanupLeases;
        new AnalysisCleanupLease_js_1.AnalysisCleanupLeaseGroup(_this, cleanupLeases);
        return _this;
    }
    return CdpTransportCleanupFailure;
}(providerCleanupError_js_1.ProviderCleanupError));
/** Bind a translated error without interpreting diagnostic cause chains. */
var bindCdpTransportCleanup = function (cause, failure) {
    if (cause instanceof CdpTransportCleanupFailure)
        new AnalysisCleanupLease_js_1.AnalysisCleanupLeaseGroup(failure, cause.cleanupLeases);
    return failure;
};
exports.bindCdpTransportCleanup = bindCdpTransportCleanup;
/** Retains exact REA-owned CDP transports until their close is observed. */
var CdpTargetSessionOwner = /** @class */ (function () {
    function CdpTargetSessionOwner() {
        _CdpTargetSessionOwner_instances.add(this);
        _CdpTargetSessionOwner_connections.set(this, new Map());
        _CdpTargetSessionOwner_closing.set(this, false);
        _CdpTargetSessionOwner_admissions.set(this, 0);
        _CdpTargetSessionOwner_closePromise.set(this, void 0);
        _CdpTargetSessionOwner_admissionWaiters.set(this, new Set());
    }
    /** Admit and own one WebSocket from handshake completion onward. */
    CdpTargetSessionOwner.prototype.connect = function (url, operation, options, resource, limits) {
        return __awaiter(this, void 0, void 0, function () {
            var connection, cause_1, cleanupCause_1, _i, _a, resolve;
            var _this = this;
            var _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        if (__classPrivateFieldGet(this, _CdpTargetSessionOwner_closing, "f"))
                            throw new providerCleanupError_js_1.ProviderCleanupError("rea-cdp-browser", [resource], { reason: "CDP provider is closing and cannot admit another session." }, { operation: operation });
                        return [4 /*yield*/, this.retryPending()];
                    case 1:
                        _c.sent();
                        if (__classPrivateFieldGet(this, _CdpTargetSessionOwner_closing, "f"))
                            throw new providerCleanupError_js_1.ProviderCleanupError("rea-cdp-browser", [resource], { reason: "CDP provider is closing and cannot admit another session." }, { operation: operation });
                        if (((_b = options.signal) === null || _b === void 0 ? void 0 : _b.aborted) === true)
                            throw new analysisErrorCore_js_1.AnalysisCancelledError(operation, {
                                cause: options.signal.reason,
                            });
                        __classPrivateFieldSet(this, _CdpTargetSessionOwner_admissions, __classPrivateFieldGet(this, _CdpTargetSessionOwner_admissions, "f") + 1, "f");
                        _c.label = 2;
                    case 2:
                        _c.trys.push([2, 4, 9, 10]);
                        return [4 /*yield*/, CdpConnection_js_1.CdpConnection.connect(url, operation, options.signal, limits, function (opened) {
                                connection = opened;
                                _this.register(opened, operation, resource);
                            })];
                    case 3: return [2 /*return*/, _c.sent()];
                    case 4:
                        cause_1 = _c.sent();
                        if (connection === undefined)
                            throw cause_1;
                        _c.label = 5;
                    case 5:
                        _c.trys.push([5, 7, , 8]);
                        return [4 /*yield*/, this.finish(connection)];
                    case 6:
                        _c.sent();
                        return [3 /*break*/, 8];
                    case 7:
                        cleanupCause_1 = _c.sent();
                        if (cause_1 instanceof analysisErrorBase_js_1.AnalysisError &&
                            cleanupCause_1 instanceof analysisErrorBase_js_1.AnalysisError)
                            throw (0, exports.bindCdpTransportCleanup)(cleanupCause_1, (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(cause_1, cleanupCause_1, operation));
                        throw new AggregateError([cause_1, cleanupCause_1], "CDP operation ".concat(operation, " failed during handshake and cleanup remains incomplete."), { cause: cause_1 });
                    case 8: throw cause_1;
                    case 9:
                        __classPrivateFieldSet(this, _CdpTargetSessionOwner_admissions, __classPrivateFieldGet(this, _CdpTargetSessionOwner_admissions, "f") - 1, "f");
                        if (__classPrivateFieldGet(this, _CdpTargetSessionOwner_admissions, "f") === 0) {
                            for (_i = 0, _a = __classPrivateFieldGet(this, _CdpTargetSessionOwner_admissionWaiters, "f"); _i < _a.length; _i++) {
                                resolve = _a[_i];
                                resolve();
                            }
                            __classPrivateFieldGet(this, _CdpTargetSessionOwner_admissionWaiters, "f").clear();
                        }
                        return [7 /*endfinally*/];
                    case 10: return [2 /*return*/];
                }
            });
        });
    };
    /** Register synchronously before awaiting the WebSocket handshake. */
    CdpTargetSessionOwner.prototype.register = function (connection, operation, resource) {
        var settle = function () { return undefined; };
        var settled = new Promise(function (resolve) {
            settle = resolve;
        });
        __classPrivateFieldGet(this, _CdpTargetSessionOwner_connections, "f").set(connection, {
            connection: connection,
            operation: operation,
            resource: resource,
            cleanupLease: new AnalysisCleanupLease_js_1.AnalysisCleanupLease(function () { return connection.close(); }, [resource]),
            active: true,
            settled: settled,
            settle: settle,
            cleanup: undefined,
            cleanupAttempted: false,
            failure: undefined,
        });
    };
    /** Finish one admitted operation, retaining a failed transport for retry. */
    CdpTargetSessionOwner.prototype.finish = function (connection, cleanup) {
        return __awaiter(this, void 0, void 0, function () {
            var record, cause_2, failure;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        record = __classPrivateFieldGet(this, _CdpTargetSessionOwner_connections, "f").get(connection);
                        if (record === undefined)
                            return [2 /*return*/];
                        if (record.failure !== undefined)
                            throw record.failure;
                        (_a = record.cleanup) !== null && _a !== void 0 ? _a : (record.cleanup = cleanup);
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 5, 6, 7]);
                        if (!(!record.cleanupAttempted && record.cleanup !== undefined)) return [3 /*break*/, 3];
                        record.cleanupAttempted = true;
                        return [4 /*yield*/, record.cleanup()];
                    case 2:
                        _b.sent();
                        _b.label = 3;
                    case 3: return [4 /*yield*/, record.cleanupLease.release()];
                    case 4:
                        _b.sent();
                        __classPrivateFieldGet(this, _CdpTargetSessionOwner_connections, "f").delete(connection);
                        return [3 /*break*/, 7];
                    case 5:
                        cause_2 = _b.sent();
                        failure = cleanupError(record, cause_2);
                        record.failure = failure;
                        throw failure;
                    case 6:
                        record.active = false;
                        record.settle();
                        return [7 /*endfinally*/];
                    case 7: return [2 /*return*/];
                }
            });
        });
    };
    /** Retry only retained failed transports; active peers finish their own cleanup. */
    CdpTargetSessionOwner.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        __classPrivateFieldSet(this, _CdpTargetSessionOwner_closing, true, "f");
                        __classPrivateFieldSet(this, _CdpTargetSessionOwner_closePromise, (_a = __classPrivateFieldGet(this, _CdpTargetSessionOwner_closePromise, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _CdpTargetSessionOwner_instances, "m", _CdpTargetSessionOwner_closeAll).call(this).catch(function (cause) {
                            __classPrivateFieldSet(_this, _CdpTargetSessionOwner_closePromise, undefined, "f");
                            throw cause;
                        }), "f");
                        return [4 /*yield*/, __classPrivateFieldGet(this, _CdpTargetSessionOwner_closePromise, "f")];
                    case 1: return [2 /*return*/, _b.sent()];
                }
            });
        });
    };
    /** Retry retained failures without touching concurrently active sessions. */
    CdpTargetSessionOwner.prototype.retryPending = function () {
        return __awaiter(this, void 0, void 0, function () {
            var failures, _i, _a, record, cause_3, failure;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        failures = [];
                        _i = 0, _a = __classPrivateFieldGet(this, _CdpTargetSessionOwner_connections, "f").values();
                        _b.label = 1;
                    case 1:
                        if (!(_i < _a.length)) return [3 /*break*/, 6];
                        record = _a[_i];
                        if (record.active || record.failure === undefined)
                            return [3 /*break*/, 5];
                        _b.label = 2;
                    case 2:
                        _b.trys.push([2, 4, , 5]);
                        return [4 /*yield*/, record.cleanupLease.release()];
                    case 3:
                        _b.sent();
                        __classPrivateFieldGet(this, _CdpTargetSessionOwner_connections, "f").delete(record.connection);
                        return [3 /*break*/, 5];
                    case 4:
                        cause_3 = _b.sent();
                        failure = cleanupError(record, cause_3);
                        record.failure = failure;
                        failures.push(failure);
                        return [3 /*break*/, 5];
                    case 5:
                        _i++;
                        return [3 /*break*/, 1];
                    case 6:
                        if (failures.length === 1)
                            throw failures[0];
                        if (failures.length > 1)
                            throw aggregateCleanupFailures(failures);
                        return [2 /*return*/];
                }
            });
        });
    };
    return CdpTargetSessionOwner;
}());
exports.CdpTargetSessionOwner = CdpTargetSessionOwner;
_CdpTargetSessionOwner_connections = new WeakMap(), _CdpTargetSessionOwner_closing = new WeakMap(), _CdpTargetSessionOwner_admissions = new WeakMap(), _CdpTargetSessionOwner_closePromise = new WeakMap(), _CdpTargetSessionOwner_admissionWaiters = new WeakMap(), _CdpTargetSessionOwner_instances = new WeakSet(), _CdpTargetSessionOwner_closeAll = function _CdpTargetSessionOwner_closeAll() {
    return __awaiter(this, void 0, void 0, function () {
        var active, failures, _i, _a, record, cause_4, failure;
        var _this = this;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (!(__classPrivateFieldGet(this, _CdpTargetSessionOwner_admissions, "f") > 0)) return [3 /*break*/, 2];
                    return [4 /*yield*/, new Promise(function (resolve) { return __classPrivateFieldGet(_this, _CdpTargetSessionOwner_admissionWaiters, "f").add(resolve); })];
                case 1:
                    _b.sent();
                    return [3 /*break*/, 0];
                case 2:
                    if (!true) return [3 /*break*/, 4];
                    active = __spreadArray([], __classPrivateFieldGet(this, _CdpTargetSessionOwner_connections, "f").values(), true).filter(function (_a) {
                        var active = _a.active;
                        return active;
                    });
                    if (active.length === 0)
                        return [3 /*break*/, 4];
                    return [4 /*yield*/, Promise.all(active.map(function (_a) {
                            var settled = _a.settled;
                            return settled;
                        }))];
                case 3:
                    _b.sent();
                    return [3 /*break*/, 2];
                case 4:
                    failures = [];
                    _i = 0, _a = __classPrivateFieldGet(this, _CdpTargetSessionOwner_connections, "f").values();
                    _b.label = 5;
                case 5:
                    if (!(_i < _a.length)) return [3 /*break*/, 10];
                    record = _a[_i];
                    _b.label = 6;
                case 6:
                    _b.trys.push([6, 8, , 9]);
                    return [4 /*yield*/, record.cleanupLease.release()];
                case 7:
                    _b.sent();
                    __classPrivateFieldGet(this, _CdpTargetSessionOwner_connections, "f").delete(record.connection);
                    return [3 /*break*/, 9];
                case 8:
                    cause_4 = _b.sent();
                    failure = cleanupError(record, cause_4);
                    record.failure = failure;
                    failures.push(failure);
                    return [3 /*break*/, 9];
                case 9:
                    _i++;
                    return [3 /*break*/, 5];
                case 10:
                    if (failures.length === 1)
                        throw failures[0];
                    if (failures.length > 1)
                        throw aggregateCleanupFailures(failures);
                    return [2 /*return*/];
            }
        });
    });
};
var cleanupError = function (record, cause) {
    var _a;
    return new CdpTransportCleanupFailure([record.cleanupLease], {
        resources: [record.resource],
        operation: record.operation,
        cause: cause,
        diagnostics: {
            reason: cause instanceof analysisErrorBase_js_1.AnalysisError
                ? ((_a = cause.userMessage) !== null && _a !== void 0 ? _a : cause.message)
                : cause instanceof Error
                    ? cause.message
                    : String(cause),
        },
    });
};
var aggregateCleanupFailures = function (failures) {
    return new CdpTransportCleanupFailure(failures.flatMap(function (failure) { return failure.cleanupLeases; }), {
        resources: failures.flatMap(function (_a) {
            var cleanupResources = _a.cleanupResources;
            return cleanupResources;
        }),
        operation: "close_cdp_transports",
        cause: new AggregateError(failures, "One or more REA-owned CDP transports remain open."),
        diagnostics: {
            failures: failures.map(function (_a) {
                var message = _a.message, diagnostics = _a.diagnostics;
                return ({
                    message: message,
                    diagnostics: diagnostics !== null && diagnostics !== void 0 ? diagnostics : {},
                });
            }),
        },
    });
};
