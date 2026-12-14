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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var _AnalysisProviderRegistry_instances, _AnalysisProviderRegistry_providers, _AnalysisProviderRegistry_byId, _AnalysisProviderRegistry_declaredOperations, _AnalysisProviderRegistry_defaultSelector, _AnalysisProviderRegistry_selections, _AnalysisProviderRegistry_discoveries, _AnalysisProviderRegistry_selectionCleanup, _AnalysisProviderRegistry_profileFiles, _AnalysisProviderRegistry_profileFileOwner, _AnalysisProviderRegistry_closing, _AnalysisProviderRegistry_closeOwnedResources, _AnalysisProviderRegistry_discoverCandidates, _AnalysisProviderRegistry_selectTarget, _AnalysisProviderRegistry_selectConcrete, _AnalysisProviderRegistry_selectAutomatically;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalysisProviderRegistry = void 0;
var ProviderInspectionScope_js_1 = require("../../providers/ProviderInspectionScope.js");
var AnalysisCleanupLease_js_1 = require("../../artifacts/AnalysisCleanupLease.js");
var ArtifactResourceScope_js_1 = require("../../artifacts/ArtifactResourceScope.js");
var ArtifactReader_js_1 = require("../../artifacts/ArtifactReader.js");
var ArtifactFileOperation_js_1 = require("../../artifacts/ArtifactFileOperation.js");
var SharedStartupAttempt_js_1 = require("../../process/SharedStartupAttempt.js");
var providerAdapterError_js_1 = require("../../domain/providerAdapterError.js");
var analysisErrorProjection_js_1 = require("../../domain/analysisErrorProjection.js");
var providerCleanupError_js_1 = require("../../domain/providerCleanupError.js");
var providerSelection_js_1 = require("../../contracts/providerSelection.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var analysisErrorBase_js_1 = require("../../domain/analysisErrorBase.js");
var providerSelectionError_js_1 = require("../../domain/providerSelectionError.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var result_js_1 = require("../../domain/result.js");
var AnalysisProviderEvaluation_js_1 = require("./AnalysisProviderEvaluation.js");
var unicodeCodePointOrder_js_1 = require("../../domain/unicodeCodePointOrder.js");
/**
 * Discover and select overlapping deep providers without starting their clients.
 * Registration order never affects selection or caller-visible output.
 */
var AnalysisProviderRegistry = /** @class */ (function () {
    function AnalysisProviderRegistry(providers, defaultSelector, canInspectWithoutDeepProvider) {
        if (defaultSelector === void 0) { defaultSelector = "auto"; }
        var _this = this;
        _AnalysisProviderRegistry_instances.add(this);
        this.canInspectWithoutDeepProvider = canInspectWithoutDeepProvider;
        _AnalysisProviderRegistry_providers.set(this, void 0);
        _AnalysisProviderRegistry_byId.set(this, void 0);
        _AnalysisProviderRegistry_declaredOperations.set(this, void 0);
        _AnalysisProviderRegistry_defaultSelector.set(this, void 0);
        _AnalysisProviderRegistry_selections.set(this, new Set());
        _AnalysisProviderRegistry_discoveries.set(this, new Set());
        _AnalysisProviderRegistry_selectionCleanup.set(this, new Set());
        _AnalysisProviderRegistry_profileFiles.set(this, new ArtifactResourceScope_js_1.ArtifactResourceScope());
        _AnalysisProviderRegistry_profileFileOwner.set(this, {
            retain: function (owner, resource) {
                return __classPrivateFieldGet(_this, _AnalysisProviderRegistry_profileFiles, "f").retain({
                    kind: "lease",
                    resource: resource,
                    lease: new AnalysisCleanupLease_js_1.AnalysisCleanupLease(function () { return owner.close(); }, [resource]),
                });
            },
            run: function (operation) { return __classPrivateFieldGet(_this, _AnalysisProviderRegistry_profileFiles, "f").run(operation); },
        });
        _AnalysisProviderRegistry_closing.set(this, void 0);
        __classPrivateFieldSet(this, _AnalysisProviderRegistry_defaultSelector, providerSelection_js_1.analysisProviderSelectorSchema.parse(defaultSelector), "f");
        var byId = new Map();
        var declaredOperations = new Set();
        for (var _i = 0, providers_1 = providers; _i < providers_1.length; _i++) {
            var provider = providers_1[_i];
            var identity = provider.identity();
            if (!providerSelection_js_1.analysisProviderIdSchema.safeParse(identity.id).success)
                throw new TypeError("Invalid analysis provider ID: ".concat(identity.id));
            if (byId.has(identity.id))
                throw new TypeError("Duplicate analysis provider ID: ".concat(identity.id));
            var providerOperations = new Set();
            for (var _a = 0, _b = provider.capabilities(); _a < _b.length; _a++) {
                var capability = _b[_a];
                if (capability.provider.id !== identity.id ||
                    capability.provider.name !== identity.name ||
                    capability.provider.version !== identity.version)
                    throw new TypeError("Provider ".concat(identity.id, " published mismatched capability provenance for ").concat(capability.operation));
                if (providerOperations.has(capability.operation))
                    throw new TypeError("Provider ".concat(identity.id, " declares operation ").concat(capability.operation, " more than once"));
                providerOperations.add(capability.operation);
                declaredOperations.add(capability.operation);
            }
            byId.set(identity.id, provider);
        }
        __classPrivateFieldSet(this, _AnalysisProviderRegistry_providers, Object.freeze(__spreadArray([], providers, true).sort(function (left, right) {
            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.identity().id, right.identity().id);
        })), "f");
        __classPrivateFieldSet(this, _AnalysisProviderRegistry_byId, byId, "f");
        __classPrivateFieldSet(this, _AnalysisProviderRegistry_declaredOperations, Object.freeze(__spreadArray([], declaredOperations, true).sort(function (left, right) {
            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left, right);
        })), "f");
    }
    /** Return the configured default without interpreting it as priority. */
    AnalysisProviderRegistry.prototype.defaultSelector = function () {
        return __classPrivateFieldGet(this, _AnalysisProviderRegistry_defaultSelector, "f");
    };
    /** List configured candidate identities in canonical provider-ID order. */
    AnalysisProviderRegistry.prototype.identities = function () {
        return __classPrivateFieldGet(this, _AnalysisProviderRegistry_providers, "f").map(function (provider) {
            return structuredClone(provider.identity());
        });
    };
    /** Report retained candidate resources without retrying cleanup. */
    AnalysisProviderRegistry.prototype.hasPendingOwnedResources = function () {
        return (__classPrivateFieldGet(this, _AnalysisProviderRegistry_selections, "f").size > 0 ||
            __classPrivateFieldGet(this, _AnalysisProviderRegistry_discoveries, "f").size > 0 ||
            __classPrivateFieldGet(this, _AnalysisProviderRegistry_profileFiles, "f").hasPending ||
            __spreadArray([], __classPrivateFieldGet(this, _AnalysisProviderRegistry_selectionCleanup, "f"), true).some(function (error) { return error.cleanupIncomplete; }) ||
            __classPrivateFieldGet(this, _AnalysisProviderRegistry_providers, "f").some(function (provider) { var _a; return ((_a = provider.hasPendingOwnedResources) === null || _a === void 0 ? void 0 : _a.call(provider)) === true; }));
    };
    /** Close candidate-owned resources even when no target client was opened. */
    AnalysisProviderRegistry.prototype.closeOwnedResources = function () {
        var _this = this;
        var _a;
        __classPrivateFieldSet(this, _AnalysisProviderRegistry_closing, (_a = __classPrivateFieldGet(this, _AnalysisProviderRegistry_closing, "f")) !== null && _a !== void 0 ? _a : Promise.resolve()
            .then(function () { return __classPrivateFieldGet(_this, _AnalysisProviderRegistry_instances, "m", _AnalysisProviderRegistry_closeOwnedResources).call(_this); })
            .finally(function () {
            __classPrivateFieldSet(_this, _AnalysisProviderRegistry_closing, undefined, "f");
        }), "f");
        return __classPrivateFieldGet(this, _AnalysisProviderRegistry_closing, "f");
    };
    /** List the unique deep-operation declarations without probing candidates. */
    AnalysisProviderRegistry.prototype.declaredOperations = function () {
        return __spreadArray([], __classPrivateFieldGet(this, _AnalysisProviderRegistry_declaredOperations, "f"), true);
    };
    /** Discover candidates for status without resolving profiles or starting clients. */
    AnalysisProviderRegistry.prototype.candidates = function (target_1) {
        return __awaiter(this, arguments, void 0, function (target, options) {
            var scope, discovery, result;
            var _this = this;
            var _a;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if ((_a = options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                            throw new analysisErrorCore_js_1.AnalysisCancelledError("binary_session", {
                                cause: options.signal.reason,
                            });
                        if (__classPrivateFieldGet(this, _AnalysisProviderRegistry_closing, "f") !== undefined)
                            return [2 /*return*/, __classPrivateFieldGet(this, _AnalysisProviderRegistry_providers, "f").map(function (provider) {
                                    return projectCandidateStatus(provider, target, {
                                        availability: {
                                            status: "unknown",
                                            code: null,
                                            reason: "Provider ownership finalization is in progress; readiness has not been re-observed.",
                                            diagnostics: { finalization: "in_progress" },
                                        },
                                        capabilities: provider.capabilities(),
                                    });
                                })];
                        scope = new ProviderInspectionScope_js_1.ProviderInspectionScope();
                        discovery = new SharedStartupAttempt_js_1.SharedStartupAttempt(function (signal) {
                            return Promise.resolve().then(function () {
                                return __classPrivateFieldGet(_this, _AnalysisProviderRegistry_instances, "m", _AnalysisProviderRegistry_discoverCandidates).call(_this, target, {
                                    signal: signal,
                                    scope: scope,
                                    operation: "binary_session",
                                });
                            });
                        }, options.signal);
                        __classPrivateFieldGet(this, _AnalysisProviderRegistry_discoveries, "f").add(discovery);
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, , 3, 4]);
                        return [4 /*yield*/, discovery.promise];
                    case 2:
                        result = _b.sent();
                        if (!result.ok)
                            throw result.error;
                        if (discovery.signal.aborted)
                            throw new analysisErrorCore_js_1.AnalysisCancelledError("binary_session", {
                                cause: discovery.signal.reason,
                                diagnostics: {
                                    readiness_candidates: jsonValue_js_1.jsonValueSchema.parse(result.value),
                                },
                            });
                        return [2 /*return*/, result.value];
                    case 3:
                        scope.close();
                        __classPrivateFieldGet(this, _AnalysisProviderRegistry_discoveries, "f").delete(discovery);
                        return [7 /*endfinally*/];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    /** Select one whole deep-operation family for a parsed target. */
    AnalysisProviderRegistry.prototype.select = function (target_1, requestedSelector_1) {
        return __awaiter(this, arguments, void 0, function (target, requestedSelector, options) {
            var closed_1, _i, _a, failure, closed_2, selection, waited;
            var _this = this;
            var _b, _c, _d;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_e) {
                switch (_e.label) {
                    case 0:
                        if (signalIsAborted(options.signal))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary", {
                                    cause: (_b = options.signal) === null || _b === void 0 ? void 0 : _b.reason,
                                }))];
                        if (!(__classPrivateFieldGet(this, _AnalysisProviderRegistry_closing, "f") !== undefined)) return [3 /*break*/, 2];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _AnalysisProviderRegistry_closing, "f")];
                    case 1:
                        closed_1 = _e.sent();
                        if (!closed_1.ok)
                            return [2 /*return*/, closed_1];
                        _e.label = 2;
                    case 2:
                        for (_i = 0, _a = __classPrivateFieldGet(this, _AnalysisProviderRegistry_selectionCleanup, "f"); _i < _a.length; _i++) {
                            failure = _a[_i];
                            if (!failure.cleanupIncomplete)
                                __classPrivateFieldGet(this, _AnalysisProviderRegistry_selectionCleanup, "f").delete(failure);
                        }
                        if (!__spreadArray([], __classPrivateFieldGet(this, _AnalysisProviderRegistry_selectionCleanup, "f"), true).some(function (failure) { return failure.cleanupIncomplete; })) return [3 /*break*/, 4];
                        // A retry may release retained owners; never stop another live selection
                        // merely because a new caller wants admission.
                        if (__classPrivateFieldGet(this, _AnalysisProviderRegistry_selections, "f").size > 0 || __classPrivateFieldGet(this, _AnalysisProviderRegistry_discoveries, "f").size > 0)
                            return [2 /*return*/, (0, result_js_1.err)(__spreadArray([], __classPrivateFieldGet(this, _AnalysisProviderRegistry_selectionCleanup, "f"), true).find(function (failure) { return failure.cleanupIncomplete; }))];
                        return [4 /*yield*/, this.closeOwnedResources()];
                    case 3:
                        closed_2 = _e.sent();
                        if (!closed_2.ok)
                            return [2 /*return*/, closed_2];
                        _e.label = 4;
                    case 4:
                        if (signalIsAborted(options.signal))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary", {
                                    cause: (_c = options.signal) === null || _c === void 0 ? void 0 : _c.reason,
                                }))];
                        selection = new SharedStartupAttempt_js_1.SharedStartupAttempt(function (signal) {
                            return Promise.resolve().then(function () {
                                return __classPrivateFieldGet(_this, _AnalysisProviderRegistry_instances, "m", _AnalysisProviderRegistry_selectTarget).call(_this, target, requestedSelector, signal);
                            });
                        }, options.signal);
                        __classPrivateFieldGet(this, _AnalysisProviderRegistry_selections, "f").add(selection);
                        void selection.promise.then(function (result) {
                            __classPrivateFieldGet(_this, _AnalysisProviderRegistry_selections, "f").delete(selection);
                            if (!result.ok && result.error.cleanupIncomplete)
                                __classPrivateFieldGet(_this, _AnalysisProviderRegistry_selectionCleanup, "f").add(result.error);
                        }, function () {
                            __classPrivateFieldGet(_this, _AnalysisProviderRegistry_selections, "f").delete(selection);
                        });
                        return [4 /*yield*/, selection.wait(options.signal)];
                    case 5:
                        waited = _e.sent();
                        if (waited.status !== "cancelled") {
                            if (!waited.value.ok)
                                return [2 /*return*/, waited.value];
                            if (!selection.signal.aborted)
                                return [2 /*return*/, waited.value];
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary", {
                                    cause: selection.signal.reason,
                                }))];
                        }
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary", {
                                cause: (_d = options.signal) === null || _d === void 0 ? void 0 : _d.reason,
                            }))];
                }
            });
        });
    };
    /** Explain why a deep operation is unavailable on an unbound target. */
    AnalysisProviderRegistry.prototype.unboundOperationError = function (operation, selection) {
        var reason = selection.candidates.length > 0 &&
            selection.candidates.every(function (_a) {
                var targetSupport = _a.targetSupport;
                return targetSupport.status === "unsupported";
            })
            ? "target_unsupported"
            : "provider_unavailable";
        return selectionError(reason, selection.requestedProviderId, selection.candidates, operation);
    };
    return AnalysisProviderRegistry;
}());
exports.AnalysisProviderRegistry = AnalysisProviderRegistry;
_AnalysisProviderRegistry_providers = new WeakMap(), _AnalysisProviderRegistry_byId = new WeakMap(), _AnalysisProviderRegistry_declaredOperations = new WeakMap(), _AnalysisProviderRegistry_defaultSelector = new WeakMap(), _AnalysisProviderRegistry_selections = new WeakMap(), _AnalysisProviderRegistry_discoveries = new WeakMap(), _AnalysisProviderRegistry_selectionCleanup = new WeakMap(), _AnalysisProviderRegistry_profileFiles = new WeakMap(), _AnalysisProviderRegistry_profileFileOwner = new WeakMap(), _AnalysisProviderRegistry_closing = new WeakMap(), _AnalysisProviderRegistry_instances = new WeakSet(), _AnalysisProviderRegistry_closeOwnedResources = function _AnalysisProviderRegistry_closeOwnedResources() {
    return __awaiter(this, void 0, void 0, function () {
        var selections, discoveries, _i, discoveries_1, discovery, _a, selections_1, selection, failures, cause_1, cleanup, failure, _b, _c, provider, result, _d, _e, failure, distinct;
        return __generator(this, function (_f) {
            switch (_f.label) {
                case 0:
                    selections = __spreadArray([], __classPrivateFieldGet(this, _AnalysisProviderRegistry_selections, "f"), true);
                    discoveries = __spreadArray([], __classPrivateFieldGet(this, _AnalysisProviderRegistry_discoveries, "f"), true);
                    for (_i = 0, discoveries_1 = discoveries; _i < discoveries_1.length; _i++) {
                        discovery = discoveries_1[_i];
                        discovery.close();
                    }
                    for (_a = 0, selections_1 = selections; _a < selections_1.length; _a++) {
                        selection = selections_1[_a];
                        selection.close();
                    }
                    return [4 /*yield*/, Promise.allSettled(__spreadArray(__spreadArray([], discoveries.map(function (discovery) { return discovery.promise; }), true), selections.map(function (selection) { return selection.promise; }), true))];
                case 1:
                    _f.sent();
                    failures = [];
                    _f.label = 2;
                case 2:
                    _f.trys.push([2, 4, , 5]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _AnalysisProviderRegistry_profileFiles, "f").retryCleanup()];
                case 3:
                    _f.sent();
                    return [3 /*break*/, 5];
                case 4:
                    cause_1 = _f.sent();
                    cleanup = ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause_1, "provider profile files");
                    failure = new providerCleanupError_js_1.ProviderCleanupError("rea", cleanup.resources, { reason: cleanup.reason }, { cause: cause_1 });
                    (0, ArtifactFileOperation_js_1.bindArtifactFileCleanup)(cause_1, failure);
                    failures.push(failure);
                    return [3 /*break*/, 5];
                case 5:
                    _b = 0, _c = __classPrivateFieldGet(this, _AnalysisProviderRegistry_providers, "f");
                    _f.label = 6;
                case 6:
                    if (!(_b < _c.length)) return [3 /*break*/, 9];
                    provider = _c[_b];
                    if (provider.closeOwnedResources === undefined)
                        return [3 /*break*/, 8];
                    return [4 /*yield*/, provider.closeOwnedResources()];
                case 7:
                    result = _f.sent();
                    if (!result.ok)
                        failures.push(result.error);
                    _f.label = 8;
                case 8:
                    _b++;
                    return [3 /*break*/, 6];
                case 9:
                    for (_d = 0, _e = __classPrivateFieldGet(this, _AnalysisProviderRegistry_selectionCleanup, "f"); _d < _e.length; _d++) {
                        failure = _e[_d];
                        if (failure.cleanupIncomplete)
                            failures.push(failure);
                        else
                            __classPrivateFieldGet(this, _AnalysisProviderRegistry_selectionCleanup, "f").delete(failure);
                    }
                    distinct = __spreadArray([], new Set(failures), true);
                    if (distinct.length === 0)
                        return [2 /*return*/, (0, result_js_1.ok)(null)];
                    if (distinct.length === 1)
                        return [2 /*return*/, (0, result_js_1.err)(distinct[0])];
                    return [2 /*return*/, (0, result_js_1.err)(new providerCleanupError_js_1.ProviderCleanupError("rea", __spreadArray([], new Set(distinct.flatMap(function (failure) { return failure.cleanupResources; })), true), { reason: distinct.map(function (failure) { return failure.message; }).join("; ") }, { cause: new AggregateError(distinct) }).bindCleanupDependencies(distinct.filter(function (failure) { return failure.cleanupIncomplete; })))];
            }
        });
    });
}, _AnalysisProviderRegistry_discoverCandidates = function _AnalysisProviderRegistry_discoverCandidates(target, context) {
    return __awaiter(this, void 0, void 0, function () {
        var signal, operation, results, statuses, failures, _i, _a, _b, index, result, _c, failures_1, error;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    signal = context.signal, operation = context.operation;
                    if (signal.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: signal.reason }))];
                    return [4 /*yield*/, Promise.allSettled(__classPrivateFieldGet(this, _AnalysisProviderRegistry_providers, "f").map(function (provider) {
                            return candidateStatus(provider, target, context);
                        }))];
                case 1:
                    results = _d.sent();
                    statuses = [];
                    failures = [];
                    for (_i = 0, _a = results.entries(); _i < _a.length; _i++) {
                        _b = _a[_i], index = _b[0], result = _b[1];
                        if (result.status === "fulfilled")
                            statuses.push(result.value);
                        else
                            failures.push({
                                providerId: __classPrivateFieldGet(this, _AnalysisProviderRegistry_providers, "f")[index].identity().id,
                                error: result.reason instanceof analysisErrorBase_js_1.AnalysisError
                                    ? result.reason
                                    : new providerAdapterError_js_1.ProviderAdapterError(__classPrivateFieldGet(this, _AnalysisProviderRegistry_providers, "f")[index].identity().id, operation, { cause: result.reason }),
                            });
                    }
                    for (_c = 0, failures_1 = failures; _c < failures_1.length; _c++) {
                        error = failures_1[_c].error;
                        if (error.cleanupIncomplete)
                            __classPrivateFieldGet(this, _AnalysisProviderRegistry_selectionCleanup, "f").add(error);
                    }
                    if (failures.length > 0)
                        return [2 /*return*/, (0, result_js_1.err)(providerInspectionFailure(failures, { operation: operation, candidates: statuses }, signal))];
                    return [2 /*return*/, (0, result_js_1.ok)(statuses)];
            }
        });
    });
}, _AnalysisProviderRegistry_selectTarget = function _AnalysisProviderRegistry_selectTarget(target, requestedSelector, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var scope, discovery, baseline, parsedRequest, request, selector;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    scope = new ProviderInspectionScope_js_1.ProviderInspectionScope();
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, , 6, 7]);
                    if (signalIsAborted(signal))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary", { cause: signal.reason }))];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _AnalysisProviderRegistry_instances, "m", _AnalysisProviderRegistry_discoverCandidates).call(this, target, {
                            signal: signal,
                            scope: scope,
                            operation: "open_binary",
                        })];
                case 2:
                    discovery = _b.sent();
                    if (!discovery.ok)
                        return [2 /*return*/, discovery];
                    baseline = discovery.value;
                    parsedRequest = requestedSelector === undefined
                        ? undefined
                        : providerSelection_js_1.analysisProviderSelectorSchema.safeParse(requestedSelector);
                    if (parsedRequest !== undefined && !parsedRequest.success)
                        return [2 /*return*/, (0, result_js_1.err)(selectionError("invalid_options", typeof requestedSelector === "string"
                                ? requestedSelector
                                : "<invalid>", baseline))];
                    request = parsedRequest === null || parsedRequest === void 0 ? void 0 : parsedRequest.data;
                    selector = request !== null && request !== void 0 ? request : __classPrivateFieldGet(this, _AnalysisProviderRegistry_defaultSelector, "f");
                    if (signalIsAborted(signal))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary", { cause: signal.reason }))];
                    if (selector === "auto" && ((_a = this.canInspectWithoutDeepProvider) === null || _a === void 0 ? void 0 : _a.call(this, target)))
                        return [2 /*return*/, (0, result_js_1.ok)({
                                requestedProviderId: selector,
                                binding: null,
                                candidates: baseline,
                            })];
                    if (request === undefined &&
                        __classPrivateFieldGet(this, _AnalysisProviderRegistry_byId, "f").has(selector) &&
                        baseline.length > 0 &&
                        baseline.every(function (_a) {
                            var targetSupport = _a.targetSupport;
                            return targetSupport.status === "unsupported";
                        }))
                        return [2 /*return*/, (0, result_js_1.ok)({
                                requestedProviderId: selector,
                                binding: null,
                                candidates: baseline,
                            })];
                    if (!(selector !== "auto")) return [3 /*break*/, 4];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _AnalysisProviderRegistry_instances, "m", _AnalysisProviderRegistry_selectConcrete).call(this, {
                            target: target,
                            baseline: baseline,
                            signal: signal,
                            scope: scope,
                        }, selector, request === undefined ? "environment" : "request")];
                case 3: return [2 /*return*/, _b.sent()];
                case 4: return [4 /*yield*/, __classPrivateFieldGet(this, _AnalysisProviderRegistry_instances, "m", _AnalysisProviderRegistry_selectAutomatically).call(this, {
                        target: target,
                        baseline: baseline,
                        signal: signal,
                        scope: scope,
                    })];
                case 5: return [2 /*return*/, _b.sent()];
                case 6:
                    scope.close();
                    return [7 /*endfinally*/];
                case 7: return [2 /*return*/];
            }
        });
    });
}, _AnalysisProviderRegistry_selectConcrete = function _AnalysisProviderRegistry_selectConcrete(context, providerId, source) {
    return __awaiter(this, void 0, void 0, function () {
        var baseline, signal, target, scope, provider, initial, evaluation, evaluated, statuses;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    baseline = context.baseline, signal = context.signal, target = context.target, scope = context.scope;
                    provider = __classPrivateFieldGet(this, _AnalysisProviderRegistry_byId, "f").get(providerId);
                    if (provider === undefined)
                        return [2 /*return*/, (0, result_js_1.err)(selectionError("unknown_provider", providerId, baseline))];
                    initial = baseline.find(function (_a) {
                        var identity = _a.provider;
                        return identity.id === providerId;
                    });
                    if (initial === undefined)
                        throw new TypeError("Registered provider is absent from discovery output");
                    if (initial.targetSupport.status !== "supported")
                        return [2 /*return*/, (0, result_js_1.err)(selectionError("target_unsupported", providerId, baseline))];
                    if (initial.availability.status === "unavailable")
                        return [2 /*return*/, (0, result_js_1.err)(selectionError("provider_unavailable", providerId, baseline))];
                    return [4 /*yield*/, (0, AnalysisProviderEvaluation_js_1.evaluateAnalysisProviderCandidate)(provider, initial, target, { signal: signal, fileCloseResources: __classPrivateFieldGet(this, _AnalysisProviderRegistry_profileFileOwner, "f"), scope: scope })];
                case 1:
                    evaluation = _a.sent();
                    if (!evaluation.ok)
                        return [2 /*return*/, evaluation];
                    evaluated = evaluation.value;
                    if (evaluated.profileError !== undefined)
                        return [2 /*return*/, (0, result_js_1.err)(evaluated.profileError)];
                    statuses = replaceCandidate(baseline, evaluated.status);
                    if (evaluated.profile === undefined)
                        return [2 /*return*/, (0, result_js_1.err)(selectionError("provider_unavailable", providerId, statuses))];
                    return [2 /*return*/, (0, result_js_1.ok)(selectedResult(providerId, source, __assign(__assign({}, evaluated), { profile: evaluated.profile }), statuses))];
            }
        });
    });
}, _AnalysisProviderRegistry_selectAutomatically = function _AnalysisProviderRegistry_selectAutomatically(context) {
    return __awaiter(this, void 0, void 0, function () {
        var baseline, signal, target, scope, results, evaluations, failures, statuses, usable, selected;
        var _this = this;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    baseline = context.baseline, signal = context.signal, target = context.target, scope = context.scope;
                    return [4 /*yield*/, Promise.all(__classPrivateFieldGet(this, _AnalysisProviderRegistry_providers, "f").map(function (provider) { return __awaiter(_this, void 0, void 0, function () {
                            var status;
                            return __generator(this, function (_a) {
                                status = baseline.find(function (_a) {
                                    var identity = _a.provider;
                                    return identity.id === provider.identity().id;
                                });
                                if (status === undefined)
                                    throw new TypeError("Registered provider is absent from discovery output");
                                return [2 /*return*/, status.availability.status === "available" &&
                                        status.targetSupport.status === "supported"
                                        ? (0, AnalysisProviderEvaluation_js_1.evaluateAnalysisProviderCandidate)(provider, status, target, {
                                            signal: signal,
                                            fileCloseResources: __classPrivateFieldGet(this, _AnalysisProviderRegistry_profileFileOwner, "f"),
                                            scope: scope,
                                        })
                                        : (0, result_js_1.ok)({
                                            candidate: provider,
                                            status: status,
                                        })];
                            });
                        }); }))];
                case 1:
                    results = _a.sent();
                    evaluations = results.flatMap(function (result) {
                        return result.ok ? [result.value] : [];
                    });
                    failures = results.flatMap(function (result, index) {
                        var error = result.ok ? result.value.profileError : result.error;
                        return error === undefined
                            ? []
                            : [{ providerId: __classPrivateFieldGet(_this, _AnalysisProviderRegistry_providers, "f")[index].identity().id, error: error }];
                    });
                    if (results.some(function (result) { return !result.ok; }) ||
                        failures.some(function (_a) {
                            var error = _a.error;
                            return error.cleanupIncomplete;
                        }) ||
                        signalIsAborted(signal))
                        return [2 /*return*/, (0, result_js_1.err)(providerInspectionFailure(failures, { operation: "resolve_analysis_profile" }, signal))];
                    statuses = evaluations.map(function (_a) {
                        var status = _a.status;
                        return status;
                    });
                    usable = evaluations.filter(function (evaluation) { return evaluation.profile !== undefined; });
                    if (usable.length === 0)
                        return [2 /*return*/, (0, result_js_1.ok)({
                                requestedProviderId: "auto",
                                binding: null,
                                candidates: statuses,
                            })];
                    if (usable.length > 1)
                        return [2 /*return*/, (0, result_js_1.err)(selectionError("ambiguous", "auto", statuses))];
                    selected = usable[0];
                    if (selected === undefined)
                        throw new TypeError("Usable provider selection disappeared");
                    return [2 /*return*/, (0, result_js_1.ok)(selectedResult("auto", "auto-single-candidate", selected, statuses))];
            }
        });
    });
};
var candidateStatus = function (provider, target, context) { return __awaiter(void 0, void 0, void 0, function () {
    var signal, scope, operation, readiness, _a;
    var _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                signal = context.signal, scope = context.scope, operation = context.operation;
                if (signal.aborted)
                    throw new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: signal.reason });
                if (!(provider.inspectReadinessSnapshot === undefined)) return [3 /*break*/, 2];
                _b = {};
                return [4 /*yield*/, provider.inspectAvailability({ signal: signal, scope: scope })];
            case 1:
                _a = (_b.availability = _c.sent(),
                    _b.capabilities = provider.capabilities(),
                    _b);
                return [3 /*break*/, 4];
            case 2: return [4 /*yield*/, provider.inspectReadinessSnapshot({ signal: signal, scope: scope })];
            case 3:
                _a = _c.sent();
                _c.label = 4;
            case 4:
                readiness = _a;
                return [2 /*return*/, projectCandidateStatus(provider, target, readiness)];
        }
    });
}); };
var projectCandidateStatus = function (provider, target, readiness) {
    return {
        provider: structuredClone(provider.identity()),
        availability: cloneAvailability(readiness.availability),
        targetSupport: target === undefined
            ? {
                status: "unknown",
                code: null,
                reason: "No target is open.",
                diagnostics: {},
            }
            : cloneTargetSupport(provider.inspectTargetSupport(target)),
        selected: false,
        capabilities: readiness.capabilities.map(function (capability) {
            return structuredClone(capability);
        }),
    };
};
var signalIsAborted = function (signal) {
    return (signal === null || signal === void 0 ? void 0 : signal.aborted) === true;
};
var selectedResult = function (requestedProviderId, source, evaluated, statuses) {
    var identity = evaluated.profile.provider;
    var capabilities = evaluated.status.capabilities.map(function (capability) { return (__assign(__assign({}, capability), { provider: structuredClone(identity) })); });
    var selectedStatus = __assign(__assign({}, evaluated.status), { provider: structuredClone(identity), selected: true, capabilities: capabilities });
    return {
        requestedProviderId: requestedProviderId,
        binding: {
            provider: evaluated.candidate,
            identity: structuredClone(identity),
            selectionSource: source,
            profile: structuredClone(evaluated.profile),
            capabilities: capabilities,
        },
        candidates: replaceCandidate(statuses, selectedStatus),
    };
};
var replaceCandidate = function (statuses, replacement) {
    return statuses.map(function (status) {
        return status.provider.id === replacement.provider.id ? replacement : status;
    });
};
var selectionError = function (reason, requestedProviderId, candidates, operation) {
    if (operation === void 0) { operation = "open_binary"; }
    return new providerSelectionError_js_1.ProviderSelectionError({
        operation: operation,
        reason: reason,
        requestedProviderId: requestedProviderId,
        candidateIds: candidates.map(function (_a) {
            var provider = _a.provider;
            return provider.id;
        }),
        rejections: candidateRejections(candidates),
    });
};
var candidateRejections = function (candidates) {
    return candidates.flatMap(function (candidate) {
        return __spreadArray(__spreadArray([], (candidate.availability.status === "unavailable"
            ? [candidate.availability]
            : []), true), (candidate.targetSupport.status === "unsupported"
            ? [candidate.targetSupport]
            : []), true).map(function (rejection) { return ({
            providerId: candidate.provider.id,
            code: rejection.code,
            reason: rejection.reason,
            diagnostics: structuredClone(rejection.diagnostics),
        }); });
    });
};
var cloneAvailability = function (availability) { return (__assign(__assign({}, availability), { diagnostics: jsonValue_js_1.jsonObjectSchema.parse(availability.diagnostics) })); };
var cloneTargetSupport = function (support) { return (__assign(__assign({}, support), { diagnostics: jsonValue_js_1.jsonObjectSchema.parse(support.diagnostics) })); };
/** Every terminal child remains attributed; cleanup is conjunctive across owners. */
var providerInspectionFailure = function (failures, context, signal) {
    var _a;
    var _b;
    var primary = (_b = failures.find(function (_a) {
        var error = _a.error;
        return !(error instanceof analysisErrorCore_js_1.AnalysisCancelledError);
    })) !== null && _b !== void 0 ? _b : failures[0];
    if (primary === undefined)
        return new analysisErrorCore_js_1.AnalysisCancelledError(context.operation === "resolve_analysis_profile"
            ? "open_binary"
            : context.operation, { cause: signal === null || signal === void 0 ? void 0 : signal.reason });
    if (failures.length === 1 &&
        (context.operation === "resolve_analysis_profile" ||
            context.candidates.length === 0))
        return primary.error;
    var cleanupFailures = failures
        .filter(function (_a) {
        var error = _a.error;
        return error.cleanupIncomplete;
    })
        .map(function (_a) {
        var error = _a.error;
        return error;
    });
    var options = __assign(__assign(__assign({ diagnostics: __assign((_a = {}, _a[context.operation === "resolve_analysis_profile"
            ? "profile_errors"
            : "readiness_errors"] = failures.map(function (_a) {
            var providerId = _a.providerId, error = _a.error;
            return ({
                provider_id: providerId,
                error: (0, analysisErrorProjection_js_1.projectAnalysisError)(error),
            });
        }), _a), (context.operation === "resolve_analysis_profile"
            ? {}
            : { readiness_candidates: jsonValue_js_1.jsonValueSchema.parse(context.candidates) })) }, (primary.error.capturedOutput === undefined
        ? {}
        : { capturedOutput: primary.error.capturedOutput })), (primary.error.partialObservation === undefined
        ? {}
        : { partialObservation: primary.error.partialObservation })), (cleanupFailures.length === 0
        ? {}
        : {
            cleanupPrimary: primary.error,
            cleanup: {
                reason: cleanupFailures.map(function (error) { return error.message; }).join("; "),
                resources: __spreadArray([], new Set(cleanupFailures.flatMap(function (error) { return error.cleanupResources; })), true),
            },
        }));
    var failure = primary.error instanceof analysisErrorCore_js_1.AnalysisCancelledError
        ? new analysisErrorCore_js_1.AnalysisCancelledError(context.operation === "resolve_analysis_profile"
            ? "open_binary"
            : context.operation, __assign(__assign({}, options), { cause: primary.error.cause }))
        : new providerAdapterError_js_1.ProviderAdapterError("rea", context.operation, __assign(__assign({}, options), { userMessage: (0, analysisErrorProjection_js_1.projectAnalysisError)(primary.error).message, cause: new AggregateError(failures.map(function (_a) {
                var error = _a.error;
                return error;
            }), "Provider inspections failed", { cause: primary.error }) }));
    return failure.bindCleanupDependencies(cleanupFailures);
};
