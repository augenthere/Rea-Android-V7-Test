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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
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
var _BinarySession_instances, _BinarySession_active, _BinarySession_externalMutationCleanupFailure, _BinarySession_pendingCleanup, _BinarySession_transition, _BinarySession_transitionGeneration, _BinarySession_transitionPending, _BinarySession_calls, _BinarySession_promptCompletionControllers, _BinarySession_providerRouter, _BinarySession_runtimeUnavailability, _BinarySession_availabilityListeners, _BinarySession_tryRetainedFastPath, _BinarySession_open, _BinarySession_withLoadedSnapshot, _BinarySession_openWithinTransition, _BinarySession_closeActive, _BinarySession_retireClient, _BinarySession_retryPendingCleanup, _BinarySession_failedOpen, _BinarySession_restoreAfterFailedOpen, _BinarySession_execute, _BinarySession_observeRuntimeAvailability, _BinarySession_markRuntimeAvailable, _BinarySession_markRuntimeUnavailable, _BinarySession_clearRuntimeAvailability, _BinarySession_emitAvailabilityChanged, _BinarySession_currentRoute, _BinarySession_serialize, _BinarySession_drainCalls, _BinarySession_retainedClientLive, _BinarySession_restore, _BinarySession_waitForTransition;
Object.defineProperty(exports, "__esModule", { value: true });
exports.BinarySession = void 0;
var node_crypto_1 = require("node:crypto");
var analysisProfile_js_1 = require("../../domain/analysisProfile.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var result_js_1 = require("../../domain/result.js");
var evidence_js_1 = require("../../domain/evidence.js");
var officialToolContracts_js_1 = require("../../contracts/officialToolContracts.js");
var enhancedToolContracts_js_1 = require("../../contracts/enhancedToolContracts.js");
var InvestigationRecords_js_1 = require("../investigation/InvestigationRecords.js");
var BinarySessionRecords_js_1 = require("./BinarySessionRecords.js");
var BinarySessionStatus_js_1 = require("./BinarySessionStatus.js");
var BinarySessionOpen_js_1 = require("./BinarySessionOpen.js");
var BinarySessionExecution_js_1 = require("./BinarySessionExecution.js");
var AnalysisClientCleanup_js_1 = require("../../providers/AnalysisClientCleanup.js");
var analysisErrorCleanup_js_1 = require("../../domain/analysisErrorCleanup.js");
var OFFICIAL_OPERATIONS = new Set(officialToolContracts_js_1.OFFICIAL_TOOL_CONTRACTS.map(function (_a) {
    var name = _a.name;
    return name;
}));
var ENHANCED_OPERATIONS = new Set(enhancedToolContracts_js_1.ENHANCED_TOOL_CONTRACTS.map(function (_a) {
    var name = _a.name;
    return name;
}));
/**
 * Owns the single active target shared by CLI and MCP adapters.
 *
 * Target transitions are serialized because switching targets tears down the
 * active provider client. A failed switch recreates the previous target instead
 * of retaining a client whose resources were already shut down.
 */
var BinarySession = /** @class */ (function (_super) {
    __extends(BinarySession, _super);
    function BinarySession(providerRouter, records) {
        if (records === void 0) { records = new InvestigationRecords_js_1.InvestigationRecords(); }
        var _this = _super.call(this, records) || this;
        _BinarySession_instances.add(_this);
        _BinarySession_active.set(_this, void 0);
        _BinarySession_externalMutationCleanupFailure.set(_this, void 0);
        _BinarySession_pendingCleanup.set(_this, void 0);
        _BinarySession_transition.set(_this, Promise.resolve());
        _BinarySession_transitionGeneration.set(_this, 0);
        _BinarySession_transitionPending.set(_this, 0);
        _BinarySession_calls.set(_this, new Map());
        _BinarySession_promptCompletionControllers.set(_this, new Set());
        _BinarySession_providerRouter.set(_this, void 0);
        _BinarySession_runtimeUnavailability.set(_this, new Map());
        _BinarySession_availabilityListeners.set(_this, new Set());
        __classPrivateFieldSet(_this, _BinarySession_providerRouter, providerRouter, "f");
        return _this;
    }
    /** Identify the provider producing evidence for this session. */
    BinarySession.prototype.providerIdentity = function (operation) {
        var _a, _b, _c;
        var route = __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_currentRoute).call(this);
        var selected = (_b = (_a = route.binding) === null || _a === void 0 ? void 0 : _a.identity) !== null && _b !== void 0 ? _b : route.identity;
        if (operation !== undefined) {
            var exact = (_c = route.capabilities.get(operation)) === null || _c === void 0 ? void 0 : _c.provider;
            if (exact !== undefined)
                selected = exact;
            else if (ENHANCED_OPERATIONS.has(operation)) {
                var providers = new Map();
                for (var _i = 0, _d = route.capabilities.values(); _i < _d.length; _i++) {
                    var descriptor = _d[_i];
                    if (descriptor.available &&
                        OFFICIAL_OPERATIONS.has(descriptor.operation))
                        providers.set(descriptor.provider.id, descriptor.provider);
                }
                if (providers.size === 1) {
                    var provider = providers.values().next().value;
                    if (provider !== undefined)
                        selected = provider;
                }
            }
        }
        return structuredClone(selected);
    };
    /** External live state cannot be replayed by a direct or composed CLI workflow. */
    BinarySession.prototype.allowsSnapshotReplay = function (operation) {
        var _a, _b;
        var capabilities = (_a = __classPrivateFieldGet(this, _BinarySession_active, "f")) === null || _a === void 0 ? void 0 : _a.route.capabilities;
        var descriptor = capabilities === null || capabilities === void 0 ? void 0 : capabilities.get(operation);
        if (descriptor !== undefined)
            return descriptor.cachePolicy !== "live";
        return !__spreadArray([], ((_b = capabilities === null || capabilities === void 0 ? void 0 : capabilities.values()) !== null && _b !== void 0 ? _b : []), true).some(function (_a) {
            var cachePolicy = _a.cachePolicy;
            return cachePolicy === "live";
        });
    };
    BinarySession.prototype.invalidateSnapshotForExternalMutation = function () {
        this.invalidateSnapshot();
    };
    /** Return the selected immutable profile, optionally scoped to an operation. */
    BinarySession.prototype.analysisProfile = function (operation) {
        var _a;
        var profile = (_a = __classPrivateFieldGet(this, _BinarySession_active, "f")) === null || _a === void 0 ? void 0 : _a.profile;
        if (profile === null || profile === undefined)
            return undefined;
        if (operation !== undefined &&
            this.providerIdentity(operation).id !== profile.provider.id)
            return undefined;
        return structuredClone(profile);
    };
    /** Observe runtime provider-health changes that affect discovery metadata. */
    BinarySession.prototype.onAvailabilityChanged = function (listener) {
        var _this = this;
        __classPrivateFieldGet(this, _BinarySession_availabilityListeners, "f").add(listener);
        return function () { return __classPrivateFieldGet(_this, _BinarySession_availabilityListeners, "f").delete(listener); };
    };
    /** Resolve a target and provider profile without creating a provider client. */
    BinarySession.prototype.previewTarget = function (target, options) {
        var _this = this;
        if (options === void 0) { options = {}; }
        if (isAborted(options.signal))
            return Promise.resolve((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary")));
        return (0, BinarySessionOpen_js_1.resolveSessionTarget)({
            router: __classPrivateFieldGet(this, _BinarySession_providerRouter, "f"),
            current: __classPrivateFieldGet(this, _BinarySession_active, "f"),
            target: target,
            options: options,
            stagedSnapshotMatches: function (target, profile) {
                return _this.matchesSnapshot(target, profile);
            },
        }).then(function (resolved) {
            var _a;
            return resolved.ok && isAborted(options.signal)
                ? (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary", {
                    cause: (_a = options.signal) === null || _a === void 0 ? void 0 : _a.reason,
                }))
                : resolved;
        });
    };
    /**
     * Open or switch targets after draining calls against the current target.
     * Returns the switch failure even if best-effort restoration also fails.
     */
    BinarySession.prototype.open = function (path, options) {
        var _this = this;
        if (options === void 0) { options = {}; }
        return __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_open).call(this, function (admitted) {
            return (0, BinarySessionOpen_js_1.resolveSessionOpen)({
                router: __classPrivateFieldGet(_this, _BinarySession_providerRouter, "f"),
                current: __classPrivateFieldGet(_this, _BinarySession_active, "f"),
                path: path,
                options: admitted,
                stagedSnapshotMatches: function (target, profile) {
                    return _this.matchesSnapshot(target, profile);
                },
            });
        }, options);
    };
    /** Open a previewed target without repeating parsing or provider profile discovery. */
    BinarySession.prototype.openResolvedTarget = function (resolved, options) {
        var _this = this;
        if (options === void 0) { options = {}; }
        return __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_open).call(this, function () {
            return Promise.resolve((0, BinarySessionOpen_js_1.validateResolvedSessionTarget)(__assign(__assign({}, resolved), { current: __classPrivateFieldGet(_this, _BinarySession_active, "f"), options: options, stagedSnapshotMatches: function (target, profile) {
                    return _this.matchesSnapshot(target, profile);
                } })));
        }, options);
    };
    /** Serialize an external mutation and retire the potentially stale analysis. */
    BinarySession.prototype.withAdmittedExternalMutation = function (_path, signal, operation, retirementFailure, operationName, cleanupRecovery) {
        var _this = this;
        if (operationName === void 0) { operationName = "execute_rizin_command"; }
        return __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_serialize).call(this, function (admittedThrough) { return __awaiter(_this, void 0, void 0, function () {
            var recovered, pendingCleanup, activeAtDispatch, retireTarget, value, retired;
            var _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        if (isAborted(signal))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operationName))];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_drainCalls).call(this, admittedThrough)];
                    case 1:
                        _c.sent();
                        if (isAborted(signal))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operationName))];
                        if (!(((_a = __classPrivateFieldGet(this, _BinarySession_externalMutationCleanupFailure, "f")) === null || _a === void 0 ? void 0 : _a.cleanupIncomplete) === true)) return [3 /*break*/, 3];
                        if (cleanupRecovery === undefined)
                            return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _BinarySession_externalMutationCleanupFailure, "f"))];
                        return [4 /*yield*/, cleanupRecovery(__classPrivateFieldGet(this, _BinarySession_externalMutationCleanupFailure, "f"))];
                    case 2:
                        recovered = _c.sent();
                        if (!recovered.ok)
                            return [2 /*return*/, recovered];
                        if (__classPrivateFieldGet(this, _BinarySession_externalMutationCleanupFailure, "f").cleanupIncomplete)
                            return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _BinarySession_externalMutationCleanupFailure, "f"))];
                        __classPrivateFieldSet(this, _BinarySession_externalMutationCleanupFailure, undefined, "f");
                        _c.label = 3;
                    case 3: return [4 /*yield*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_retryPendingCleanup).call(this)];
                    case 4:
                        pendingCleanup = _c.sent();
                        if (!pendingCleanup.ok)
                            return [2 /*return*/, pendingCleanup];
                        activeAtDispatch = __classPrivateFieldGet(this, _BinarySession_active, "f");
                        if (((_b = activeAtDispatch === null || activeAtDispatch === void 0 ? void 0 : activeAtDispatch.route.binding) === null || _b === void 0 ? void 0 : _b.identity.id) === "ghidra")
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operationName, "Close the active Ghidra session explicitly before an external mutation; rebinding would discard its ephemeral analysis edits."))];
                        retireTarget = activeAtDispatch !== undefined;
                        this.invalidateSnapshot();
                        return [4 /*yield*/, operation()];
                    case 5:
                        value = _c.sent();
                        __classPrivateFieldSet(this, _BinarySession_externalMutationCleanupFailure, !value.ok && value.error.cleanupIncomplete ? value.error : undefined, "f");
                        if (!retireTarget)
                            return [2 /*return*/, (0, result_js_1.ok)(value)];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_closeActive).call(this, {}, false)];
                    case 6:
                        retired = _c.sent();
                        if (!retired.ok)
                            return [2 /*return*/, (0, result_js_1.err)(retirementFailure(value, retired.error))];
                        return [2 /*return*/, (0, result_js_1.ok)(value)];
                }
            });
        }); });
    };
    /** Close the active target, if any. */
    BinarySession.prototype.close = function (options) {
        var _this = this;
        if (options === void 0) { options = {}; }
        return __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_serialize).call(this, function (admittedThrough) { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_drainCalls).call(this, admittedThrough)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_closeActive).call(this, options)];
                }
            });
        }); });
    };
    /** Drain earlier requests, save an immutable snapshot, and close under one lifecycle lock. */
    BinarySession.prototype.closeWithSnapshot = function (path, overwrite, options) {
        var _this = this;
        if (options === void 0) { options = {}; }
        return __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_serialize).call(this, function (admittedThrough) { return __awaiter(_this, void 0, void 0, function () {
            var snapshot, written, closed;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_drainCalls).call(this, admittedThrough)];
                    case 1:
                        _a.sent();
                        snapshot = this.exportAnalysisSnapshot();
                        if (!snapshot.ok)
                            return [2 /*return*/, snapshot];
                        return [4 /*yield*/, this.writeAnalysisSnapshot(snapshot.value, path, overwrite)];
                    case 2:
                        written = _a.sent();
                        if (!written.ok)
                            return [2 /*return*/, written];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_closeActive).call(this, options)];
                    case 3:
                        closed = _a.sent();
                        return [2 /*return*/, closed.ok
                                ? (0, result_js_1.ok)(__assign(__assign({}, written.value), { primitive_entries: snapshot.value.entries.length, workflow_entries: snapshot.value.workflow_entries.length, evidence_records: snapshot.value.evidence_bundle.records.length }))
                                : closed];
                }
            });
        }); });
    };
    /** Describe the active binary session. */
    BinarySession.prototype.status = function (options) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j;
        if (options === void 0) { options = {}; }
        var run = (_a = __classPrivateFieldGet(this, _BinarySession_active, "f")) !== null && _a !== void 0 ? _a : (_b = __classPrivateFieldGet(this, _BinarySession_pendingCleanup, "f")) === null || _b === void 0 ? void 0 : _b.run;
        var client = run === null || run === void 0 ? void 0 : run.client;
        return (0, BinarySessionStatus_js_1.binarySessionStatus)(__assign(__assign({}, options), { target: (_c = __classPrivateFieldGet(this, _BinarySession_active, "f")) === null || _c === void 0 ? void 0 : _c.target, route: __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_currentRoute).call(this), router: __classPrivateFieldGet(this, _BinarySession_providerRouter, "f"), runtimeUnavailability: __classPrivateFieldGet(this, _BinarySession_runtimeUnavailability, "f"), runId: run === null || run === void 0 ? void 0 : run.runId, runtimeLineageSnapshots: (_e = (_d = client === null || client === void 0 ? void 0 : client.runtimeLineageSnapshots) === null || _d === void 0 ? void 0 : _d.call(client)) !== null && _e !== void 0 ? _e : [], requestActivitySnapshots: (_g = (_f = client === null || client === void 0 ? void 0 : client.requestActivitySnapshots) === null || _f === void 0 ? void 0 : _f.call(client)) !== null && _g !== void 0 ? _g : [], providerOperationHealth: (_j = (_h = client === null || client === void 0 ? void 0 : client.operationHealthSnapshot) === null || _h === void 0 ? void 0 : _h.call(client)) !== null && _j !== void 0 ? _j : null, cleanupPending: __classPrivateFieldGet(this, _BinarySession_pendingCleanup, "f") !== undefined ||
                this.hasPendingFileResources ||
                __classPrivateFieldGet(this, _BinarySession_providerRouter, "f").hasPendingOwnedResources() }));
    };
    /** Return the immutable artifact identity captured before its provider started. */
    BinarySession.prototype.activeTarget = function () {
        return __classPrivateFieldGet(this, _BinarySession_active, "f") === undefined
            ? undefined
            : structuredClone(__classPrivateFieldGet(this, _BinarySession_active, "f").target);
    };
    BinarySession.prototype.activeAnalysisBinding = function () {
        return __classPrivateFieldGet(this, _BinarySession_active, "f");
    };
    /**
     * Invoke a provider operation against the active target.
     * Calls may overlap, but a pending target transition prevents new calls from
     * entering until the transition has settled.
     */
    BinarySession.prototype.execute = function (name, arguments_, options) {
        var _this = this;
        var generation = __classPrivateFieldGet(this, _BinarySession_transitionGeneration, "f");
        var call = __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_execute).call(this, name, arguments_, options, __classPrivateFieldGet(this, _BinarySession_transition, "f"));
        __classPrivateFieldGet(this, _BinarySession_calls, "f").set(call, generation);
        return call.finally(function () { return __classPrivateFieldGet(_this, _BinarySession_calls, "f").delete(call); });
    };
    /** Run a prompt lookup only against an already connected provider child. */
    BinarySession.prototype.executeIfProviderReady = function (name, arguments_, options) {
        var _this = this;
        var active = __classPrivateFieldGet(this, _BinarySession_active, "f");
        if (__classPrivateFieldGet(this, _BinarySession_transitionPending, "f") > 0 ||
            active === undefined ||
            active.client.executeIfReady === undefined)
            return Promise.resolve(undefined);
        var controller = new AbortController();
        __classPrivateFieldGet(this, _BinarySession_promptCompletionControllers, "f").add(controller);
        var signal = (options === null || options === void 0 ? void 0 : options.signal) === undefined
            ? controller.signal
            : AbortSignal.any([controller.signal, options.signal]);
        var generation = __classPrivateFieldGet(this, _BinarySession_transitionGeneration, "f");
        var call = active.client.executeIfReady(name, arguments_, __assign(__assign({}, options), { signal: signal }));
        __classPrivateFieldGet(this, _BinarySession_calls, "f").set(call, generation);
        return call.finally(function () {
            __classPrivateFieldGet(_this, _BinarySession_calls, "f").delete(call);
            __classPrivateFieldGet(_this, _BinarySession_promptCompletionControllers, "f").delete(controller);
        });
    };
    /** Admit one composed request until its result and session bookkeeping settle. */
    BinarySession.prototype.withAdmittedAnalysis = function (operationName, signal, operation) {
        var _this = this;
        var generation = __classPrivateFieldGet(this, _BinarySession_transitionGeneration, "f");
        var transition = __classPrivateFieldGet(this, _BinarySession_transition, "f");
        var call = (function () { return __awaiter(_this, void 0, void 0, function () {
            var admission, _a;
            var _this = this;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_waitForTransition).call(this, operationName, signal, transition)];
                    case 1:
                        admission = _b.sent();
                        if (!admission.ok)
                            return [2 /*return*/, admission];
                        _a = result_js_1.ok;
                        return [4 /*yield*/, operation({
                                execute: function (name, arguments_, options) {
                                    return __classPrivateFieldGet(_this, _BinarySession_instances, "m", _BinarySession_execute).call(_this, name, arguments_, options, Promise.resolve());
                                },
                            })];
                    case 2: return [2 /*return*/, _a.apply(void 0, [_b.sent()])];
                }
            });
        }); })();
        // Register synchronously before a lifecycle transition can snapshot calls.
        __classPrivateFieldGet(this, _BinarySession_calls, "f").set(call, generation);
        return call.finally(function () { return __classPrivateFieldGet(_this, _BinarySession_calls, "f").delete(call); });
    };
    return BinarySession;
}(BinarySessionRecords_js_1.BinarySessionRecords));
exports.BinarySession = BinarySession;
_BinarySession_active = new WeakMap(), _BinarySession_externalMutationCleanupFailure = new WeakMap(), _BinarySession_pendingCleanup = new WeakMap(), _BinarySession_transition = new WeakMap(), _BinarySession_transitionGeneration = new WeakMap(), _BinarySession_transitionPending = new WeakMap(), _BinarySession_calls = new WeakMap(), _BinarySession_promptCompletionControllers = new WeakMap(), _BinarySession_providerRouter = new WeakMap(), _BinarySession_runtimeUnavailability = new WeakMap(), _BinarySession_availabilityListeners = new WeakMap(), _BinarySession_instances = new WeakSet(), _BinarySession_tryRetainedFastPath = function _BinarySession_tryRetainedFastPath(retained, target, options) {
    return __awaiter(this, void 0, void 0, function () {
        var live, imported;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_retainedClientLive).call(this, retained.client, options)];
                case 1:
                    live = _a.sent();
                    if (isAborted(options.signal))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary"))];
                    if (!live)
                        return [2 /*return*/, undefined];
                    if (options.snapshot !== undefined) {
                        imported = this.importAnalysisSnapshot(options.snapshot);
                        if (!imported.ok)
                            return [2 /*return*/, imported];
                    }
                    return [2 /*return*/, (0, result_js_1.ok)(target)];
            }
        });
    });
}, _BinarySession_open = function _BinarySession_open(resolve, options) {
    var _this = this;
    return __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_serialize).call(this, function (admittedThrough) { return __awaiter(_this, void 0, void 0, function () {
        var admitted;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_withLoadedSnapshot).call(this, options)];
                case 1:
                    admitted = _a.sent();
                    if (!admitted.ok)
                        return [2 /*return*/, admitted];
                    return [2 /*return*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_openWithinTransition).call(this, admittedThrough, function () { return resolve(admitted.value); }, admitted.value)];
            }
        });
    }); });
}, _BinarySession_withLoadedSnapshot = function _BinarySession_withLoadedSnapshot(options) {
    return __awaiter(this, void 0, void 0, function () {
        var loaded, _loaded, rest;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (options.loadSnapshot === undefined)
                        return [2 /*return*/, (0, result_js_1.ok)(options)];
                    if (isAborted(options.signal))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary"))];
                    return [4 /*yield*/, options.loadSnapshot()];
                case 1:
                    loaded = _a.sent();
                    if (!loaded.ok)
                        return [2 /*return*/, loaded];
                    _loaded = options.loadSnapshot, rest = __rest(options, ["loadSnapshot"]);
                    return [2 /*return*/, (0, result_js_1.ok)(__assign(__assign({}, rest), { snapshot: loaded.value }))];
            }
        });
    });
}, _BinarySession_openWithinTransition = function _BinarySession_openWithinTransition(admittedThrough, resolve, options) {
    return __awaiter(this, void 0, void 0, function () {
        var resolved, _a, target, route, sameTarget, profile, activeProfile, sameProfile, pendingClosed, retained, fastPath, previous, closed_1, _b, runId, client, run, started, _c, _d, imported, _e;
        var _f, _g;
        return __generator(this, function (_h) {
            switch (_h.label) {
                case 0:
                    if (((_f = __classPrivateFieldGet(this, _BinarySession_externalMutationCleanupFailure, "f")) === null || _f === void 0 ? void 0 : _f.cleanupIncomplete) === true)
                        return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _BinarySession_externalMutationCleanupFailure, "f"))];
                    if (isAborted(options.signal))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary"))];
                    return [4 /*yield*/, resolve()];
                case 1:
                    resolved = _h.sent();
                    if (!resolved.ok)
                        return [2 /*return*/, resolved];
                    _a = resolved.value, target = _a.target, route = _a.route, sameTarget = _a.sameTarget;
                    profile = route.profile;
                    if (isAborted(options.signal))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary"))];
                    activeProfile = (_g = __classPrivateFieldGet(this, _BinarySession_active, "f")) === null || _g === void 0 ? void 0 : _g.profile;
                    sameProfile = activeProfile === null || activeProfile === undefined
                        ? profile === null
                        : profile !== null && (0, analysisProfile_js_1.analysisProfilesEqual)(activeProfile, profile);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_drainCalls).call(this, admittedThrough)];
                case 2:
                    _h.sent();
                    if (isAborted(options.signal))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary"))];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_retryPendingCleanup).call(this)];
                case 3:
                    pendingClosed = _h.sent();
                    if (!pendingClosed.ok)
                        return [2 /*return*/, pendingClosed];
                    if (isAborted(options.signal))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary"))];
                    retained = sameTarget && sameProfile ? __classPrivateFieldGet(this, _BinarySession_active, "f") : undefined;
                    if (!(retained !== undefined)) return [3 /*break*/, 5];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_tryRetainedFastPath).call(this, retained, target, options)];
                case 4:
                    fastPath = _h.sent();
                    if (fastPath !== undefined)
                        return [2 /*return*/, fastPath];
                    _h.label = 5;
                case 5:
                    previous = __classPrivateFieldGet(this, _BinarySession_active, "f");
                    __classPrivateFieldSet(this, _BinarySession_active, undefined, "f");
                    if (!(previous !== undefined)) return [3 /*break*/, 7];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_retireClient).call(this, previous)];
                case 6:
                    closed_1 = _h.sent();
                    if (!closed_1.ok) {
                        // A failed open retires the provider cache, not the investigation.
                        // Preserve Evidence and Unknown history for export and recovery.
                        this.clearSnapshot();
                        __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_clearRuntimeAvailability).call(this);
                        return [2 /*return*/, closed_1];
                    }
                    _h.label = 7;
                case 7:
                    if (!isAborted(options.signal)) return [3 /*break*/, 9];
                    _b = result_js_1.err;
                    return [4 /*yield*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_restoreAfterFailedOpen).call(this, previous, new analysisErrorCore_js_1.AnalysisCancelledError("open_binary"))];
                case 8: return [2 /*return*/, _b.apply(void 0, [_h.sent()])];
                case 9:
                    runId = (0, node_crypto_1.randomUUID)();
                    client = route.createClient(target, {
                        runId: runId,
                    });
                    run = { client: client, route: route, runId: runId };
                    return [4 /*yield*/, client.execute("health", {}, options)];
                case 10:
                    started = _h.sent();
                    if (!!started.ok) return [3 /*break*/, 12];
                    _c = result_js_1.err;
                    return [4 /*yield*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_failedOpen).call(this, run, previous, started.error)];
                case 11: return [2 /*return*/, _c.apply(void 0, [_h.sent()])];
                case 12:
                    if (!isAborted(options.signal)) return [3 /*break*/, 14];
                    _d = result_js_1.err;
                    return [4 /*yield*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_failedOpen).call(this, run, previous, new analysisErrorCore_js_1.AnalysisCancelledError("open_binary"))];
                case 13: return [2 /*return*/, _d.apply(void 0, [_h.sent()])];
                case 14:
                    __classPrivateFieldSet(this, _BinarySession_active, __assign(__assign({ target: target, profile: profile }, run), { nativeSourceAdmitted: false }), "f");
                    __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_clearRuntimeAvailability).call(this);
                    this.resetSnapshotInvalidation();
                    if (options.snapshot === undefined) {
                        if (profile === null)
                            this.clearSnapshot();
                        else
                            this.selectSnapshot(target, profile);
                    }
                    if (!(options.snapshot !== undefined)) return [3 /*break*/, 16];
                    imported = this.importAnalysisSnapshot(options.snapshot);
                    if (!!imported.ok) return [3 /*break*/, 16];
                    __classPrivateFieldSet(this, _BinarySession_active, undefined, "f");
                    _e = result_js_1.err;
                    return [4 /*yield*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_failedOpen).call(this, run, previous, imported.error)];
                case 15: return [2 /*return*/, _e.apply(void 0, [_h.sent()])];
                case 16: return [2 /*return*/, (0, result_js_1.ok)(target)];
            }
        });
    });
}, _BinarySession_closeActive = function _BinarySession_closeActive(options_1) {
    return __awaiter(this, arguments, void 0, function (options, clearRecords) {
        var previous, closed, _a, fileResources, candidateResources, resourceFailures, resourceFailure, _i, _b, next;
        if (clearRecords === void 0) { clearRecords = true; }
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    previous = __classPrivateFieldGet(this, _BinarySession_active, "f");
                    __classPrivateFieldSet(this, _BinarySession_active, undefined, "f");
                    if (!(previous === undefined)) return [3 /*break*/, 2];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_retryPendingCleanup).call(this, options.progress, options.retainProviderDocuments)];
                case 1:
                    _a = _c.sent();
                    return [3 /*break*/, 4];
                case 2: return [4 /*yield*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_retireClient).call(this, previous, __assign(__assign({}, (options.progress === undefined
                        ? {}
                        : { progress: options.progress })), (options.retainProviderDocuments === true
                        ? { retainDocument: true }
                        : {})))];
                case 3:
                    _a = _c.sent();
                    _c.label = 4;
                case 4:
                    closed = _a;
                    if (clearRecords)
                        this.clearSessionRecords();
                    __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_clearRuntimeAvailability).call(this);
                    return [4 /*yield*/, this.closeWriteResources()];
                case 5:
                    fileResources = _c.sent();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _BinarySession_providerRouter, "f").closeOwnedResources()];
                case 6:
                    candidateResources = _c.sent();
                    resourceFailures = __spreadArray(__spreadArray([], (fileResources.ok ? [] : [fileResources.error]), true), (candidateResources.ok ? [] : [candidateResources.error]), true);
                    resourceFailure = resourceFailures[0];
                    for (_i = 0, _b = resourceFailures.slice(1); _i < _b.length; _i++) {
                        next = _b[_i];
                        if (resourceFailure !== undefined)
                            resourceFailure = (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(resourceFailure, next, "close_binary");
                    }
                    if (!closed.ok && resourceFailure !== undefined)
                        return [2 /*return*/, (0, result_js_1.err)((0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(closed.error, resourceFailure, "close_binary"))];
                    if (!closed.ok)
                        return [2 /*return*/, closed];
                    return [2 /*return*/, resourceFailure === undefined ? (0, result_js_1.ok)(null) : (0, result_js_1.err)(resourceFailure)];
            }
        });
    });
}, _BinarySession_retireClient = function _BinarySession_retireClient(run_1) {
    return __awaiter(this, arguments, void 0, function (run, options) {
        if (options === void 0) { options = {}; }
        return __generator(this, function (_a) {
            __classPrivateFieldSet(this, _BinarySession_pendingCleanup, {
                run: run,
                retainDocument: options.retainDocument === true,
            }, "f");
            return [2 /*return*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_retryPendingCleanup).call(this, options.progress)];
        });
    });
}, _BinarySession_retryPendingCleanup = function _BinarySession_retryPendingCleanup(progress, retainDocument) {
    return __awaiter(this, void 0, void 0, function () {
        var pending, closed;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    pending = __classPrivateFieldGet(this, _BinarySession_pendingCleanup, "f");
                    if (pending === undefined)
                        return [2 /*return*/, (0, result_js_1.ok)(null)];
                    if (retainDocument !== undefined) {
                        pending = __assign(__assign({}, pending), { retainDocument: retainDocument });
                        __classPrivateFieldSet(this, _BinarySession_pendingCleanup, pending, "f");
                    }
                    return [4 /*yield*/, (0, AnalysisClientCleanup_js_1.closeAnalysisClient)(pending.run.client, pending.run.route.identity.id, __assign(__assign({}, (progress === undefined ? {} : { progress: progress })), (pending.retainDocument ? { retainDocument: true } : {})))];
                case 1:
                    closed = _a.sent();
                    if (closed.ok)
                        __classPrivateFieldSet(this, _BinarySession_pendingCleanup, undefined, "f");
                    return [2 /*return*/, closed];
            }
        });
    });
}, _BinarySession_failedOpen = function _BinarySession_failedOpen(run, previous, primary) {
    return __awaiter(this, void 0, void 0, function () {
        var closed;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_retireClient).call(this, run)];
                case 1:
                    closed = _a.sent();
                    if (!closed.ok)
                        return [2 /*return*/, (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(primary, closed.error, "open_binary")];
                    return [2 /*return*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_restoreAfterFailedOpen).call(this, previous, primary)];
            }
        });
    });
}, _BinarySession_restoreAfterFailedOpen = function _BinarySession_restoreAfterFailedOpen(previous, primary) {
    return __awaiter(this, void 0, void 0, function () {
        var restored;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_restore).call(this, previous)];
                case 1:
                    restored = _a.sent();
                    return [2 /*return*/, restored.ok
                            ? primary
                            : (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(primary, restored.error, "open_binary")];
            }
        });
    });
}, _BinarySession_execute = function _BinarySession_execute(name, arguments_, options, transition) {
    return __awaiter(this, void 0, void 0, function () {
        var transitioned, prepared, _a, active, capability, profile, cacheable, cached, call, result, profiled, execution, evidence, recorded;
        var _this = this;
        var _b, _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_waitForTransition).call(this, name, options === null || options === void 0 ? void 0 : options.signal, transition)];
                case 1:
                    transitioned = _d.sent();
                    if (!transitioned.ok)
                        return [2 /*return*/, transitioned];
                    prepared = (0, BinarySessionExecution_js_1.prepareSessionExecution)({
                        active: __classPrivateFieldGet(this, _BinarySession_active, "f"),
                        operation: name,
                        parameters: arguments_,
                        nativeSourceAdmitted: ((_b = __classPrivateFieldGet(this, _BinarySession_active, "f")) === null || _b === void 0 ? void 0 : _b.nativeSourceAdmitted) === true,
                        unboundOperationError: function (operation, route) {
                            return __classPrivateFieldGet(_this, _BinarySession_providerRouter, "f").unboundOperationError(operation, route);
                        },
                        lookupSnapshot: function (target, profile, operation, parameters) {
                            return operation === "decode_interface_builder" ||
                                operation === "inspect_asset_catalog" ||
                                operation === "inspect_keyed_archive" ||
                                operation === "trace_dylib_resolution"
                                ? undefined
                                : _this.lookupSnapshot(target, profile, operation, parameters);
                        },
                    });
                    if (!prepared.ok)
                        return [2 /*return*/, prepared];
                    _a = prepared.value, active = _a.active, capability = _a.capability, profile = _a.profile, cacheable = _a.cacheable, cached = _a.cached;
                    if (cached !== undefined)
                        return [2 /*return*/, (0, result_js_1.ok)(cached)];
                    // A failed reply cannot prove that a dispatched metadata write rolled back.
                    // Stop replay before dispatch, including reads overlapping the write.
                    if (capability.effects.mutatesArtifact)
                        this.invalidateSnapshot();
                    call = active.client.execute(name, arguments_, options);
                    return [4 /*yield*/, call];
                case 2:
                    result = _d.sent();
                    profiled = (0, BinarySessionExecution_js_1.bindExecutionTarget)((0, BinarySessionExecution_js_1.commitExecutionProfile)(name, result, profile), name, active.target);
                    execution = profiled.ok &&
                        (name === "procedure_callers" || name === "procedure_callees") &&
                        profiled.value.relationshipCoverage === undefined
                        ? (0, result_js_1.ok)(__assign(__assign({}, profiled.value), { relationshipCoverage: {
                                status: "unknown",
                                reason: "Provider did not report relationship coverage for this observation.",
                            } }))
                        : profiled;
                    // A successful Ghidra operation proves this client's native source snapshot
                    // was admitted; a composite health response and parsed path do not.
                    if (execution.ok &&
                        capability.provider.id === "ghidra" &&
                        __classPrivateFieldGet(this, _BinarySession_active, "f") === active)
                        __classPrivateFieldGet(this, _BinarySession_active, "f").nativeSourceAdmitted = true;
                    __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_observeRuntimeAvailability).call(this, name, execution);
                    if (execution.ok &&
                        cacheable &&
                        profile !== undefined &&
                        name !== "decode_interface_builder" &&
                        name !== "inspect_asset_catalog" &&
                        name !== "inspect_keyed_archive" &&
                        name !== "trace_dylib_resolution") {
                        evidence = (0, evidence_js_1.createEvidence)((_c = execution.value.subject) !== null && _c !== void 0 ? _c : active.target, execution.value.provider, __assign(__assign({ operation: name, parameters: arguments_, result: execution.value.result, analysisProfile: profile, rawResult: execution.value.rawResult, limitations: execution.value.limitations }, (execution.value.relationshipCoverage === undefined
                            ? {}
                            : {
                                relationshipCoverage: execution.value.relationshipCoverage,
                            })), { locations: execution.value.locations }));
                        recorded = this.recordEvidence(evidence);
                        if (!recorded.ok)
                            return [2 /*return*/, recorded];
                        this.recordSnapshot({
                            target: active.target,
                            profile: profile,
                            operation: name,
                            parameters: arguments_,
                            execution: execution.value,
                        });
                    }
                    return [2 /*return*/, execution];
            }
        });
    });
}, _BinarySession_observeRuntimeAvailability = function _BinarySession_observeRuntimeAvailability(operation, result) {
    var _a, _b, _c;
    if (result.ok) {
        if (__classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_markRuntimeAvailable).call(this, operation))
            __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_emitAvailabilityChanged).call(this);
        return;
    }
    if (result.error._tag === "AnalysisCapabilityUnavailableError") {
        if (__classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_markRuntimeUnavailable).call(this, operation, result.error.message))
            __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_emitAvailabilityChanged).call(this);
        return;
    }
    if ([
        "ProviderAdapterError",
        "HopperProcessError",
        "HopperStartError",
    ].includes(result.error._tag)) {
        var capabilities = (_a = __classPrivateFieldGet(this, _BinarySession_active, "f")) === null || _a === void 0 ? void 0 : _a.route.capabilities;
        var providerId = (_b = capabilities === null || capabilities === void 0 ? void 0 : capabilities.get(operation)) === null || _b === void 0 ? void 0 : _b.provider.id;
        var changed = false;
        for (var _i = 0, _d = (_c = capabilities === null || capabilities === void 0 ? void 0 : capabilities.values()) !== null && _c !== void 0 ? _c : []; _i < _d.length; _i++) {
            var descriptor = _d[_i];
            if (providerId !== undefined && descriptor.provider.id === providerId)
                changed =
                    __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_markRuntimeUnavailable).call(this, descriptor.operation, "".concat(result.error._tag, ": ").concat(result.error.message)) || changed;
        }
        if (changed)
            __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_emitAvailabilityChanged).call(this);
    }
}, _BinarySession_markRuntimeAvailable = function _BinarySession_markRuntimeAvailable(operation) {
    return __classPrivateFieldGet(this, _BinarySession_runtimeUnavailability, "f").delete(operation);
}, _BinarySession_markRuntimeUnavailable = function _BinarySession_markRuntimeUnavailable(operation, reason) {
    var current = __classPrivateFieldGet(this, _BinarySession_runtimeUnavailability, "f").get(operation);
    if ((current === null || current === void 0 ? void 0 : current.reason) === reason)
        return false;
    __classPrivateFieldGet(this, _BinarySession_runtimeUnavailability, "f").set(operation, { reason: reason });
    return true;
}, _BinarySession_clearRuntimeAvailability = function _BinarySession_clearRuntimeAvailability() {
    if (__classPrivateFieldGet(this, _BinarySession_runtimeUnavailability, "f").size === 0)
        return;
    __classPrivateFieldGet(this, _BinarySession_runtimeUnavailability, "f").clear();
    __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_emitAvailabilityChanged).call(this);
}, _BinarySession_emitAvailabilityChanged = function _BinarySession_emitAvailabilityChanged() {
    for (var _i = 0, _a = __classPrivateFieldGet(this, _BinarySession_availabilityListeners, "f"); _i < _a.length; _i++) {
        var listener = _a[_i];
        try {
            var notification = listener();
            if (notification !== undefined) {
                // best-effort cleanup: async observer notifications must not reject
                // unhandled; state transitions and other listeners continue.
                void notification.catch(function () { return undefined; });
            }
        }
        catch (cause) {
            // External observers are best-effort notifications. Contain only the
            // callback failure so state transitions and other listeners continue.
            void cause;
        }
    }
}, _BinarySession_currentRoute = function _BinarySession_currentRoute() {
    var _a, _b;
    return (_b = (_a = __classPrivateFieldGet(this, _BinarySession_active, "f")) === null || _a === void 0 ? void 0 : _a.route) !== null && _b !== void 0 ? _b : __classPrivateFieldGet(this, _BinarySession_providerRouter, "f").initialRoute();
}, _BinarySession_serialize = function _BinarySession_serialize(operation) {
    var _this = this;
    var _a, _b;
    for (var _i = 0, _c = __classPrivateFieldGet(this, _BinarySession_promptCompletionControllers, "f"); _i < _c.length; _i++) {
        var controller = _c[_i];
        controller.abort();
    }
    __classPrivateFieldSet(this, _BinarySession_transitionPending, __classPrivateFieldGet(this, _BinarySession_transitionPending, "f") + 1, "f");
    // Later calls wait for this transition and must not be included in its drain.
    var admittedThrough = (__classPrivateFieldSet(this, _BinarySession_transitionGeneration, (_b = __classPrivateFieldGet(this, _BinarySession_transitionGeneration, "f"), _a = _b++, _b), "f"), _a);
    var result = __classPrivateFieldGet(this, _BinarySession_transition, "f").then(function () { return operation(admittedThrough); }, function () { return operation(admittedThrough); });
    __classPrivateFieldSet(this, _BinarySession_transition, result.then(function () { return undefined; }, function () { return undefined; }), "f");
    void result.then(function () {
        __classPrivateFieldSet(_this, _BinarySession_transitionPending, __classPrivateFieldGet(_this, _BinarySession_transitionPending, "f") - 1, "f");
    }, function () {
        __classPrivateFieldSet(_this, _BinarySession_transitionPending, __classPrivateFieldGet(_this, _BinarySession_transitionPending, "f") - 1, "f");
    });
    return result;
}, _BinarySession_drainCalls = function _BinarySession_drainCalls(admittedThrough) {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, Promise.allSettled(__spreadArray([], __classPrivateFieldGet(this, _BinarySession_calls, "f"), true).filter(function (_a) {
                        var generation = _a[1];
                        return generation <= admittedThrough;
                    })
                        .map(function (_a) {
                        var call = _a[0];
                        return call;
                    }))];
                case 1:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    });
}, _BinarySession_retainedClientLive = function _BinarySession_retainedClientLive(client, options) {
    return __awaiter(this, void 0, void 0, function () {
        var snapshot, _a;
        var _b, _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    if (((_b = client.reuseReadiness) === null || _b === void 0 ? void 0 : _b.call(client)) === "blocked")
                        return [2 /*return*/, false];
                    snapshot = (_c = client.operationHealthSnapshot) === null || _c === void 0 ? void 0 : _c.call(client);
                    if (snapshot !== undefined)
                        return [2 /*return*/, snapshot.state === "idle" || snapshot.state === "busy"];
                    _d.label = 1;
                case 1:
                    _d.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, client.execute("health", {}, options)];
                case 2: return [2 /*return*/, (_d.sent()).ok];
                case 3:
                    _a = _d.sent();
                    return [2 /*return*/, false];
                case 4: return [2 /*return*/];
            }
        });
    });
}, _BinarySession_restore = function _BinarySession_restore(previous) {
    return __awaiter(this, void 0, void 0, function () {
        var runId, client, run, started, closed;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (previous === undefined)
                        return [2 /*return*/, (0, result_js_1.ok)(null)];
                    runId = (0, node_crypto_1.randomUUID)();
                    client = previous.route.createClient(previous.target, {
                        runId: runId,
                    });
                    run = { client: client, route: previous.route, runId: runId };
                    return [4 /*yield*/, client.execute("health", {})];
                case 1:
                    started = _a.sent();
                    if (started.ok) {
                        __classPrivateFieldSet(this, _BinarySession_active, __assign(__assign({ target: previous.target, profile: previous.profile }, run), { nativeSourceAdmitted: false }), "f");
                        __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_clearRuntimeAvailability).call(this);
                        return [2 /*return*/, (0, result_js_1.ok)(null)];
                    }
                    return [4 /*yield*/, __classPrivateFieldGet(this, _BinarySession_instances, "m", _BinarySession_retireClient).call(this, run)];
                case 2:
                    closed = _a.sent();
                    return [2 /*return*/, closed.ok
                            ? (0, result_js_1.ok)(null)
                            : (0, result_js_1.err)((0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(started.error, closed.error, "open_binary"))];
            }
        });
    });
}, _BinarySession_waitForTransition = function _BinarySession_waitForTransition(operation, signal, transition) {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                    if (!(signal === undefined)) return [3 /*break*/, 2];
                    return [4 /*yield*/, transition];
                case 1:
                    _a.sent();
                    return [2 /*return*/, (0, result_js_1.ok)(undefined)];
                case 2: return [2 /*return*/, new Promise(function (resolve) {
                        var onAbort = function () {
                            resolve((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation)));
                        };
                        signal.addEventListener("abort", onAbort, { once: true });
                        transition.then(function () {
                            signal.removeEventListener("abort", onAbort);
                            resolve(signal.aborted
                                ? (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))
                                : (0, result_js_1.ok)(undefined));
                        }, function () {
                            signal.removeEventListener("abort", onAbort);
                            resolve(signal.aborted
                                ? (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))
                                : (0, result_js_1.ok)(undefined));
                        });
                    })];
            }
        });
    });
};
var isAborted = function (signal) {
    return (signal === null || signal === void 0 ? void 0 : signal.aborted) === true;
};
