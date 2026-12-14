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
var _AnalysisClientCreation_instances, _AnalysisClientCreation_inspectionResources, _AnalysisClientCreation_inspectionOwner, _AnalysisClientCreation_attempt, _AnalysisClientCreation_client, _AnalysisClientCreation_failure, _AnalysisClientCreation_closed, _AnalysisClientCreation_clientLease, _AnalysisClientCreation_closing, _AnalysisClientCreation_closeOptions, _AnalysisClientCreation_createOwned, _AnalysisClientCreation_cleanupInspectionResources, _AnalysisClientCreation_releaseClient;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalysisClientCreation = void 0;
var AnalysisClientFailure_js_1 = require("./AnalysisClientFailure.js");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var ArtifactFileOperation_js_1 = require("../artifacts/ArtifactFileOperation.js");
var AnalysisCleanupLease_js_1 = require("../artifacts/AnalysisCleanupLease.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var result_js_1 = require("../domain/result.js");
var SharedStartupAttempt_js_1 = require("../process/SharedStartupAttempt.js");
var AnalysisClientCleanup_js_1 = require("./AnalysisClientCleanup.js");
/** Own deferred client creation while callers wait independently and close joins it. */
var AnalysisClientCreation = /** @class */ (function () {
    function AnalysisClientCreation(providerId, create) {
        var _this = this;
        _AnalysisClientCreation_instances.add(this);
        this.providerId = providerId;
        this.create = create;
        _AnalysisClientCreation_inspectionResources.set(this, new ArtifactResourceScope_js_1.ArtifactResourceScope());
        _AnalysisClientCreation_inspectionOwner.set(this, {
            retain: function (owner, resource) {
                return __classPrivateFieldGet(_this, _AnalysisClientCreation_inspectionResources, "f").retain({
                    kind: "lease",
                    resource: resource,
                    lease: new AnalysisCleanupLease_js_1.AnalysisCleanupLease(function () { return owner.close(); }, [resource]),
                });
            },
            run: function (operation) { return __classPrivateFieldGet(_this, _AnalysisClientCreation_inspectionResources, "f").run(operation); },
        });
        _AnalysisClientCreation_attempt.set(this, void 0);
        _AnalysisClientCreation_client.set(this, void 0);
        _AnalysisClientCreation_failure.set(this, void 0);
        _AnalysisClientCreation_closed.set(this, false);
        _AnalysisClientCreation_clientLease.set(this, void 0);
        _AnalysisClientCreation_closing.set(this, void 0);
        _AnalysisClientCreation_closeOptions.set(this, void 0);
    }
    Object.defineProperty(AnalysisClientCreation.prototype, "ownedClient", {
        get: function () {
            return __classPrivateFieldGet(this, _AnalysisClientCreation_client, "f");
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AnalysisClientCreation.prototype, "readyClient", {
        get: function () {
            return __classPrivateFieldGet(this, _AnalysisClientCreation_closed, "f") ||
                __classPrivateFieldGet(this, _AnalysisClientCreation_attempt, "f") !== undefined ||
                __classPrivateFieldGet(this, _AnalysisClientCreation_failure, "f") !== undefined
                ? undefined
                : __classPrivateFieldGet(this, _AnalysisClientCreation_client, "f");
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AnalysisClientCreation.prototype, "reusable", {
        get: function () {
            var _a;
            return (!__classPrivateFieldGet(this, _AnalysisClientCreation_closed, "f") &&
                __classPrivateFieldGet(this, _AnalysisClientCreation_attempt, "f") === undefined &&
                __classPrivateFieldGet(this, _AnalysisClientCreation_failure, "f") === undefined &&
                ((_a = __classPrivateFieldGet(this, _AnalysisClientCreation_clientLease, "f")) === null || _a === void 0 ? void 0 : _a.released) !== true);
        },
        enumerable: false,
        configurable: true
    });
    AnalysisClientCreation.prototype.acquire = function (operation, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var ready, attempt, owned_1, waited;
            var _this = this;
            var _a, _b, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: signal.reason }))];
                        if (__classPrivateFieldGet(this, _AnalysisClientCreation_closed, "f"))
                            return [2 /*return*/, (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError(this.providerId, operation, {
                                    diagnostics: { reason: "client_closed" },
                                }))];
                        if ((_a = __classPrivateFieldGet(this, _AnalysisClientCreation_failure, "f")) === null || _a === void 0 ? void 0 : _a.cleanupIncomplete)
                            return [2 /*return*/, (0, result_js_1.err)((0, AnalysisClientFailure_js_1.analysisClientFailureForOperation)(__classPrivateFieldGet(this, _AnalysisClientCreation_failure, "f"), this.providerId, operation))];
                        ready = this.readyClient;
                        if (ready !== undefined && ((_b = __classPrivateFieldGet(this, _AnalysisClientCreation_clientLease, "f")) === null || _b === void 0 ? void 0 : _b.released) !== true)
                            return [2 /*return*/, (0, result_js_1.ok)(ready)];
                        if (((_c = __classPrivateFieldGet(this, _AnalysisClientCreation_clientLease, "f")) === null || _c === void 0 ? void 0 : _c.released) === true) {
                            __classPrivateFieldSet(this, _AnalysisClientCreation_client, undefined, "f");
                            __classPrivateFieldSet(this, _AnalysisClientCreation_clientLease, undefined, "f");
                        }
                        attempt = __classPrivateFieldGet(this, _AnalysisClientCreation_attempt, "f");
                        if (attempt === undefined) {
                            __classPrivateFieldSet(this, _AnalysisClientCreation_failure, undefined, "f");
                            attempt = new SharedStartupAttempt_js_1.SharedStartupAttempt(function (ownerSignal) {
                                return Promise.resolve().then(function () { return __classPrivateFieldGet(_this, _AnalysisClientCreation_instances, "m", _AnalysisClientCreation_createOwned).call(_this, ownerSignal); });
                            });
                            owned_1 = attempt;
                            __classPrivateFieldSet(this, _AnalysisClientCreation_attempt, owned_1, "f");
                            void owned_1.promise.then(function (result) {
                                if (!result.ok)
                                    __classPrivateFieldSet(_this, _AnalysisClientCreation_failure, result.error, "f");
                                if (__classPrivateFieldGet(_this, _AnalysisClientCreation_attempt, "f") === owned_1)
                                    __classPrivateFieldSet(_this, _AnalysisClientCreation_attempt, undefined, "f");
                            });
                        }
                        return [4 /*yield*/, attempt.wait(signal)];
                    case 1:
                        waited = _d.sent();
                        if (waited.status === "cancelled")
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: signal === null || signal === void 0 ? void 0 : signal.reason }))];
                        if (!waited.value.ok)
                            return [2 /*return*/, (0, result_js_1.err)((0, AnalysisClientFailure_js_1.analysisClientFailureForOperation)(waited.value.error, this.providerId, operation))];
                        if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: signal.reason }))];
                        return [2 /*return*/, waited.value];
                }
            });
        });
    };
    AnalysisClientCreation.prototype.close = function (options) {
        var _this = this;
        var _a, _b;
        __classPrivateFieldSet(this, _AnalysisClientCreation_closed, true, "f");
        __classPrivateFieldSet(this, _AnalysisClientCreation_closeOptions, options, "f");
        (_a = __classPrivateFieldGet(this, _AnalysisClientCreation_attempt, "f")) === null || _a === void 0 ? void 0 : _a.close();
        __classPrivateFieldSet(this, _AnalysisClientCreation_closing, (_b = __classPrivateFieldGet(this, _AnalysisClientCreation_closing, "f")) !== null && _b !== void 0 ? _b : Promise.resolve()
            .then(function () { return __awaiter(_this, void 0, void 0, function () {
            var inspections, inspectionFailure, closed;
            var _this = this;
            var _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0: return [4 /*yield*/, ((_a = __classPrivateFieldGet(this, _AnalysisClientCreation_attempt, "f")) === null || _a === void 0 ? void 0 : _a.promise)];
                    case 1:
                        _c.sent();
                        return [4 /*yield*/, __classPrivateFieldGet(this, _AnalysisClientCreation_instances, "m", _AnalysisClientCreation_cleanupInspectionResources).call(this, function () {
                                return __classPrivateFieldGet(_this, _AnalysisClientCreation_inspectionResources, "f").close();
                            })];
                    case 2:
                        inspections = _c.sent();
                        inspectionFailure = inspections.ok
                            ? undefined
                            : inspections.error;
                        return [4 /*yield*/, __classPrivateFieldGet(this, _AnalysisClientCreation_instances, "m", _AnalysisClientCreation_releaseClient).call(this, options)];
                    case 3:
                        closed = _c.sent();
                        if (!closed.ok && inspectionFailure !== undefined)
                            return [2 /*return*/, (0, result_js_1.err)((0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(closed.error, inspectionFailure, "create_analysis_client").bindCleanupDependencies([closed.error, inspectionFailure]))];
                        if (!closed.ok)
                            return [2 /*return*/, closed];
                        if (inspectionFailure !== undefined)
                            return [2 /*return*/, (0, result_js_1.err)(inspectionFailure)];
                        return [2 /*return*/, ((_b = __classPrivateFieldGet(this, _AnalysisClientCreation_failure, "f")) === null || _b === void 0 ? void 0 : _b.cleanupIncomplete) ? (0, result_js_1.err)(__classPrivateFieldGet(this, _AnalysisClientCreation_failure, "f")) : (0, result_js_1.ok)(null)];
                }
            });
        }); })
            .finally(function () {
            __classPrivateFieldSet(_this, _AnalysisClientCreation_closing, undefined, "f");
        }), "f");
        return __classPrivateFieldGet(this, _AnalysisClientCreation_closing, "f");
    };
    return AnalysisClientCreation;
}());
exports.AnalysisClientCreation = AnalysisClientCreation;
_AnalysisClientCreation_inspectionResources = new WeakMap(), _AnalysisClientCreation_inspectionOwner = new WeakMap(), _AnalysisClientCreation_attempt = new WeakMap(), _AnalysisClientCreation_client = new WeakMap(), _AnalysisClientCreation_failure = new WeakMap(), _AnalysisClientCreation_closed = new WeakMap(), _AnalysisClientCreation_clientLease = new WeakMap(), _AnalysisClientCreation_closing = new WeakMap(), _AnalysisClientCreation_closeOptions = new WeakMap(), _AnalysisClientCreation_instances = new WeakSet(), _AnalysisClientCreation_createOwned = function _AnalysisClientCreation_createOwned(signal) {
    return __awaiter(this, void 0, void 0, function () {
        var primary, _a, cause_1, inspections, closed_1;
        var _this = this;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (signal.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("create_analysis_client", {
                                cause: signal.reason,
                            }))];
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, , 4]);
                    _a = [this, _AnalysisClientCreation_client];
                    return [4 /*yield*/, this.create(signal, __classPrivateFieldGet(this, _AnalysisClientCreation_inspectionOwner, "f"))];
                case 2:
                    __classPrivateFieldSet.apply(void 0, _a.concat([_b.sent(), "f"]));
                    return [3 /*break*/, 4];
                case 3:
                    cause_1 = _b.sent();
                    primary =
                        cause_1 instanceof analysisErrorBase_js_1.AnalysisError
                            ? cause_1
                            : new providerAdapterError_js_1.ProviderAdapterError(this.providerId, "create_analysis_client", { cause: cause_1 });
                    return [3 /*break*/, 4];
                case 4: return [4 /*yield*/, __classPrivateFieldGet(this, _AnalysisClientCreation_instances, "m", _AnalysisClientCreation_cleanupInspectionResources).call(this, function () {
                        return __classPrivateFieldGet(_this, _AnalysisClientCreation_inspectionResources, "f").retryCleanup();
                    })];
                case 5:
                    inspections = _b.sent();
                    if (signal.aborted && primary === undefined)
                        primary = new analysisErrorCore_js_1.AnalysisCancelledError("create_analysis_client", {
                            cause: signal.reason,
                        });
                    if (!inspections.ok)
                        primary =
                            primary === undefined
                                ? inspections.error
                                : (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(primary, inspections.error, "create_analysis_client").bindCleanupDependencies([primary, inspections.error]);
                    if (!(primary !== undefined)) return [3 /*break*/, 7];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _AnalysisClientCreation_instances, "m", _AnalysisClientCreation_releaseClient).call(this, __classPrivateFieldGet(this, _AnalysisClientCreation_closeOptions, "f"))];
                case 6:
                    closed_1 = _b.sent();
                    return [2 /*return*/, (0, result_js_1.err)(closed_1.ok
                            ? primary
                            : (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(primary, closed_1.error, "create_analysis_client").bindCleanupDependencies([primary, closed_1.error]))];
                case 7:
                    if (__classPrivateFieldGet(this, _AnalysisClientCreation_client, "f") === undefined)
                        throw new Error("Client creation completed without a client");
                    return [2 /*return*/, (0, result_js_1.ok)(__classPrivateFieldGet(this, _AnalysisClientCreation_client, "f"))];
            }
        });
    });
}, _AnalysisClientCreation_cleanupInspectionResources = function _AnalysisClientCreation_cleanupInspectionResources(cleanup) {
    return __awaiter(this, void 0, void 0, function () {
        var cause_2, observation, failure;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, cleanup()];
                case 1:
                    _a.sent();
                    return [2 /*return*/, (0, result_js_1.ok)(null)];
                case 2:
                    cause_2 = _a.sent();
                    observation = ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause_2, "client prerequisite resources");
                    failure = new providerCleanupError_js_1.ProviderCleanupError(this.providerId, observation.resources, { reason: observation.reason }, { cause: cause_2, operation: "create_analysis_client" });
                    (0, ArtifactFileOperation_js_1.bindArtifactFileCleanup)(cause_2, failure);
                    return [2 /*return*/, (0, result_js_1.err)(failure)];
                case 3: return [2 /*return*/];
            }
        });
    });
}, _AnalysisClientCreation_releaseClient = function _AnalysisClientCreation_releaseClient(options) {
    return __awaiter(this, void 0, void 0, function () {
        var client, cause_3, failure;
        var _this = this;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (__classPrivateFieldGet(this, _AnalysisClientCreation_client, "f") === undefined)
                        return [2 /*return*/, (0, result_js_1.ok)(null)];
                    client = __classPrivateFieldGet(this, _AnalysisClientCreation_client, "f");
                    __classPrivateFieldSet(this, _AnalysisClientCreation_closeOptions, options, "f");
                    __classPrivateFieldSet(this, _AnalysisClientCreation_clientLease, (_a = __classPrivateFieldGet(this, _AnalysisClientCreation_clientLease, "f")) !== null && _a !== void 0 ? _a : new AnalysisCleanupLease_js_1.AnalysisCleanupLease(function () { return __awaiter(_this, void 0, void 0, function () {
                        var result;
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0: return [4 /*yield*/, (0, AnalysisClientCleanup_js_1.closeAnalysisClient)(client, this.providerId, __classPrivateFieldGet(this, _AnalysisClientCreation_closeOptions, "f"))];
                                case 1:
                                    result = _a.sent();
                                    if (!result.ok)
                                        throw result.error;
                                    return [2 /*return*/];
                            }
                        });
                    }); }), "f");
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _AnalysisClientCreation_clientLease, "f").release()];
                case 2:
                    _b.sent();
                    return [2 /*return*/, (0, result_js_1.ok)(null)];
                case 3:
                    cause_3 = _b.sent();
                    failure = new providerCleanupError_js_1.ProviderCleanupError(this.providerId, cause_3 instanceof analysisErrorBase_js_1.AnalysisError && cause_3.cleanupResources.length > 0
                        ? cause_3.cleanupResources
                        : ["provider-client"], __assign({ reason: "Client creation retains its exact client until close confirms release" }, (cause_3 instanceof analysisErrorBase_js_1.AnalysisError
                        ? { client_close_failure: (0, analysisErrorProjection_js_1.projectAnalysisError)(cause_3) }
                        : {})), { cause: cause_3, operation: "create_analysis_client" });
                    failure.bindCleanupResourceOwner(__classPrivateFieldGet(this, _AnalysisClientCreation_clientLease, "f"));
                    __classPrivateFieldGet(this, _AnalysisClientCreation_clientLease, "f").bindCleanupError(failure);
                    return [2 /*return*/, (0, result_js_1.err)(failure)];
                case 4: return [2 /*return*/];
            }
        });
    });
};
