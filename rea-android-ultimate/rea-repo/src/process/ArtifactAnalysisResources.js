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
var _ArtifactAnalysisResources_instances, _ArtifactAnalysisResources_artifacts, _ArtifactAnalysisResources_pending, _ArtifactAnalysisResources_cleanupFailures, _ArtifactAnalysisResources_tail, _ArtifactAnalysisResources_busy, _ArtifactAnalysisResources_closed, _ArtifactAnalysisResources_resourcesFor, _ArtifactAnalysisResources_pendingResources_get, _ArtifactAnalysisResources_closeResources, _ArtifactAnalysisResources_resolveCleanupFailures, _ArtifactAnalysisResources_trackCleanupFailure, _ArtifactAnalysisResources_artifactFailure;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ArtifactAnalysisResources = void 0;
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var result_js_1 = require("../domain/result.js");
var OwnedCommand_js_1 = require("./OwnedCommand.js");
/** Own admission, artifact descriptors, producer cleanup and private workspaces together. */
var ArtifactAnalysisResources = /** @class */ (function () {
    function ArtifactAnalysisResources(providerId, operation, readArtifact, readKernelLimits, capacity) {
        _ArtifactAnalysisResources_instances.add(this);
        this.providerId = providerId;
        this.operation = operation;
        this.readArtifact = readArtifact;
        this.readKernelLimits = readKernelLimits;
        this.capacity = capacity;
        _ArtifactAnalysisResources_artifacts.set(this, void 0);
        _ArtifactAnalysisResources_pending.set(this, new Map());
        _ArtifactAnalysisResources_cleanupFailures.set(this, new Map());
        _ArtifactAnalysisResources_tail.set(this, Promise.resolve());
        _ArtifactAnalysisResources_busy.set(this, false);
        _ArtifactAnalysisResources_closed.set(this, false);
        __classPrivateFieldSet(this, _ArtifactAnalysisResources_artifacts, { scope: new ArtifactResourceScope_js_1.ArtifactResourceScope(), operation: operation }, "f");
    }
    ArtifactAnalysisResources.prototype.run = function (work, signal, operation) {
        var _this = this;
        if (operation === void 0) { operation = this.operation; }
        if (__classPrivateFieldGet(this, _ArtifactAnalysisResources_closed, "f") || (signal === null || signal === void 0 ? void 0 : signal.aborted))
            return Promise.resolve((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation)));
        if (__classPrivateFieldGet(this, _ArtifactAnalysisResources_busy, "f"))
            return Promise.resolve((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "capacity", this.capacity.message, this.capacity.details)));
        __classPrivateFieldSet(this, _ArtifactAnalysisResources_busy, true, "f");
        var running = __classPrivateFieldGet(this, _ArtifactAnalysisResources_tail, "f")
            .then(function () {
            return __classPrivateFieldGet(_this, _ArtifactAnalysisResources_artifacts, "f").scope.run(function () {
                // Failed descriptor cleanup still belongs to the preceding request until
                // this scope has drained it and admits acquisition for the new request.
                __classPrivateFieldGet(_this, _ArtifactAnalysisResources_artifacts, "f").operation = operation;
                __classPrivateFieldGet(_this, _ArtifactAnalysisResources_instances, "m", _ArtifactAnalysisResources_resolveCleanupFailures).call(_this);
                return work();
            });
        })
            .catch(function (cause) { return (0, result_js_1.err)(__classPrivateFieldGet(_this, _ArtifactAnalysisResources_instances, "m", _ArtifactAnalysisResources_artifactFailure).call(_this, cause)); })
            .finally(function () {
            __classPrivateFieldSet(_this, _ArtifactAnalysisResources_busy, false, "f");
        });
        __classPrivateFieldSet(this, _ArtifactAnalysisResources_tail, running.then(function () { return undefined; }, function () { return undefined; }), "f");
        return running;
    };
    ArtifactAnalysisResources.prototype.read = function (path, maximumBytes, signal) {
        return this.readArtifact(path, maximumBytes, signal, undefined, __classPrivateFieldGet(this, _ArtifactAnalysisResources_artifacts, "f").scope);
    };
    ArtifactAnalysisResources.prototype.readLimits = function (limits) {
        return this.readKernelLimits(limits, __classPrivateFieldGet(this, _ArtifactAnalysisResources_artifacts, "f").scope);
    };
    ArtifactAnalysisResources.prototype.retain = function (root, owner) {
        var _a, _b;
        __classPrivateFieldGet(this, _ArtifactAnalysisResources_pending, "f").set(root, {
            owner: owner,
            operation: (_b = (_a = __classPrivateFieldGet(this, _ArtifactAnalysisResources_pending, "f").get(root)) === null || _a === void 0 ? void 0 : _a.operation) !== null && _b !== void 0 ? _b : __classPrivateFieldGet(this, _ArtifactAnalysisResources_artifacts, "f").operation,
        });
    };
    Object.defineProperty(ArtifactAnalysisResources.prototype, "pendingPaths", {
        get: function () {
            return __spreadArray([], __classPrivateFieldGet(this, _ArtifactAnalysisResources_pending, "f").keys(), true).map(function (root) { return root.path; });
        },
        enumerable: false,
        configurable: true
    });
    ArtifactAnalysisResources.prototype.release = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _i, _a, _b, root, retained, owner, stopped, cleanup, cause_1, diagnostics;
            var _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        _i = 0, _a = __classPrivateFieldGet(this, _ArtifactAnalysisResources_pending, "f");
                        _d.label = 1;
                    case 1:
                        if (!(_i < _a.length)) return [3 /*break*/, 8];
                        _b = _a[_i], root = _b[0], retained = _b[1];
                        _d.label = 2;
                    case 2:
                        _d.trys.push([2, 6, , 7]);
                        owner = retained.owner;
                        if (!(owner !== undefined)) return [3 /*break*/, 4];
                        return [4 /*yield*/, owner.stop()];
                    case 3:
                        stopped = _d.sent();
                        if (stopped.status === "incomplete") {
                            cleanup = stopped.cleanupResult;
                            throw new providerCleanupError_js_1.ProviderCleanupError(this.providerId, __classPrivateFieldGet(this, _ArtifactAnalysisResources_instances, "m", _ArtifactAnalysisResources_resourcesFor).call(this, root), __assign(__assign({ reason: stopped.reason }, ((cleanup === null || cleanup === void 0 ? void 0 : cleanup.failures) === undefined
                                ? {}
                                : {
                                    failures: cleanup.failures.map(function (failure) { return (__assign({}, failure)); }),
                                })), ((cleanup === null || cleanup === void 0 ? void 0 : cleanup.unverified) === undefined
                                ? {}
                                : {
                                    unverified: cleanup.unverified.map(function (process) { return (__assign({}, process)); }),
                                })), { operation: retained.operation });
                        }
                        __classPrivateFieldGet(this, _ArtifactAnalysisResources_pending, "f").set(root, __assign(__assign({}, retained), { owner: undefined }));
                        _d.label = 4;
                    case 4:
                        if (__classPrivateFieldGet(this, _ArtifactAnalysisResources_artifacts, "f").scope.hasPending)
                            throw new providerCleanupError_js_1.ProviderCleanupError(this.providerId, [root.path], {
                                reason: "Artifact descriptors remain open; the private runtime root is retained until descriptor cleanup succeeds.",
                            }, { operation: retained.operation });
                        return [4 /*yield*/, root.close()];
                    case 5:
                        _d.sent();
                        __classPrivateFieldGet(this, _ArtifactAnalysisResources_pending, "f").delete(root);
                        __classPrivateFieldGet(this, _ArtifactAnalysisResources_instances, "m", _ArtifactAnalysisResources_resolveCleanupFailures).call(this, root);
                        return [3 /*break*/, 7];
                    case 6:
                        cause_1 = _d.sent();
                        diagnostics = cause_1 instanceof providerCleanupError_js_1.ProviderCleanupError ? cause_1.diagnostics : undefined;
                        throw new providerCleanupError_js_1.ProviderCleanupError(this.providerId, __classPrivateFieldGet(this, _ArtifactAnalysisResources_instances, "m", _ArtifactAnalysisResources_resourcesFor).call(this, root), __assign(__assign({}, diagnostics), { reason: cause_1 instanceof providerCleanupError_js_1.ProviderCleanupError
                                ? String((_c = diagnostics === null || diagnostics === void 0 ? void 0 : diagnostics.reason) !== null && _c !== void 0 ? _c : cause_1.message)
                                : String(cause_1) }), { operation: retained.operation, cause: cause_1 });
                    case 7:
                        _i++;
                        return [3 /*break*/, 1];
                    case 8: return [2 /*return*/];
                }
            });
        });
    };
    ArtifactAnalysisResources.prototype.cleanupFailure = function (observation, cause, capturedOutput, operation) {
        if (operation === void 0) { operation = this.operation; }
        var failure = new providerCleanupError_js_1.ProviderCleanupError(this.providerId, observation.resources, __assign({ reason: observation.reason }, (capturedOutput === undefined
            ? {}
            : { captured_output: __assign({}, capturedOutput) })), { operation: operation, cause: cause });
        __classPrivateFieldGet(this, _ArtifactAnalysisResources_instances, "m", _ArtifactAnalysisResources_trackCleanupFailure).call(this, failure, [], failure, true);
        return failure;
    };
    ArtifactAnalysisResources.prototype.commandFailure = function (cause, limits, effectiveLimits, operation) {
        var _a, _b, _c, _d, _e;
        if (operation === void 0) { operation = this.operation; }
        var capturedOutput = cause.snapshot === null
            ? undefined
            : {
                stdout: cause.snapshot.stdout.text,
                stderr: cause.snapshot.stderr.text,
                truncated: (_a = cause.snapshot.diagnosticTruncated) !== null && _a !== void 0 ? _a : false,
                exit_code: (_b = cause.snapshot.exitCode) !== null && _b !== void 0 ? _b : null,
                signal: (_c = cause.snapshot.signal) !== null && _c !== void 0 ? _c : null,
            };
        var detail = __assign({ cause: cause }, (capturedOutput === undefined ? {} : { capturedOutput: capturedOutput }));
        if (cause.reason === "cancelled")
            return new analysisErrorCore_js_1.AnalysisCancelledError(operation, detail);
        if (cause.reason === "timeout")
            return new analysisErrorCore_js_1.AnalysisTimeoutError(operation, limits.command_timeout_ms, detail);
        if (cause.reason === "output-limit")
            return new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "memory", cause.message, { output_bytes: limits.output_bytes }, detail);
        if (cause.reason === "process" &&
            (((_d = cause.snapshot) === null || _d === void 0 ? void 0 : _d.signal) === "SIGXFSZ" ||
                ((_e = cause.snapshot) === null || _e === void 0 ? void 0 : _e.signal) === "SIGXCPU"))
            return new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, cause.snapshot.signal === "SIGXFSZ" ? "file-size" : "cpu", "Producer terminated with ".concat(cause.snapshot.signal, "; the signal's exact cause is not independently established."), effectiveLimits === undefined ? null : __assign({}, effectiveLimits), detail);
        return new analysisErrorCore_js_1.AnalysisOutputError(operation, cause.message, detail);
    };
    ArtifactAnalysisResources.prototype.finish = function (result_1, observation_1) {
        return __awaiter(this, arguments, void 0, function (result, observation, operation) {
            var cause_2, partialObservation, cleanupDiagnostics, cleanupFailure, primaryFailure;
            var _a;
            if (operation === void 0) { operation = this.operation; }
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.release()];
                    case 1:
                        _b.sent();
                        return [2 /*return*/, result];
                    case 2:
                        cause_2 = _b.sent();
                        partialObservation = result.ok
                            ? observation(result.value)
                            : result.error.partialObservation;
                        cleanupDiagnostics = cause_2 instanceof providerCleanupError_js_1.ProviderCleanupError ? cause_2.diagnostics : undefined;
                        cleanupFailure = new providerCleanupError_js_1.ProviderCleanupError(this.providerId, __spreadArray([], new Set(__spreadArray(__spreadArray([], (!result.ok && result.error.cleanupIncomplete
                            ? result.error.cleanupResources
                            : []), true), __classPrivateFieldGet(this, _ArtifactAnalysisResources_instances, "a", _ArtifactAnalysisResources_pendingResources_get), true)), true), __assign(__assign({}, cleanupDiagnostics), { reason: cause_2 instanceof providerCleanupError_js_1.ProviderCleanupError
                                ? String((_a = cleanupDiagnostics === null || cleanupDiagnostics === void 0 ? void 0 : cleanupDiagnostics.reason) !== null && _a !== void 0 ? _a : cause_2.message)
                                : String(cause_2), previous_error: result.ok ? null : (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error) }), __assign({ operation: operation, cause: result.ok
                                ? cause_2
                                : new AggregateError([result.error, cause_2], "Analysis failed and artifact cleanup remains incomplete.", { cause: result.error }) }, (partialObservation === undefined ? {} : { partialObservation: partialObservation })));
                        primaryFailure = result.ok ? undefined : result.error;
                        __classPrivateFieldGet(this, _ArtifactAnalysisResources_instances, "m", _ArtifactAnalysisResources_trackCleanupFailure).call(this, cleanupFailure, __spreadArray([], __classPrivateFieldGet(this, _ArtifactAnalysisResources_pending, "f").keys(), true), (primaryFailure === null || primaryFailure === void 0 ? void 0 : primaryFailure.cleanupIncomplete) === true ? primaryFailure : undefined, false);
                        return [2 /*return*/, (0, result_js_1.err)(cleanupFailure)];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    ArtifactAnalysisResources.prototype.close = function () {
        var _this = this;
        __classPrivateFieldSet(this, _ArtifactAnalysisResources_closed, true, "f");
        var work = __classPrivateFieldGet(this, _ArtifactAnalysisResources_tail, "f").then(function () { return __classPrivateFieldGet(_this, _ArtifactAnalysisResources_instances, "m", _ArtifactAnalysisResources_closeResources).call(_this); });
        __classPrivateFieldSet(this, _ArtifactAnalysisResources_tail, work.catch(function () { return undefined; }), "f");
        return work;
    };
    return ArtifactAnalysisResources;
}());
exports.ArtifactAnalysisResources = ArtifactAnalysisResources;
_ArtifactAnalysisResources_artifacts = new WeakMap(), _ArtifactAnalysisResources_pending = new WeakMap(), _ArtifactAnalysisResources_cleanupFailures = new WeakMap(), _ArtifactAnalysisResources_tail = new WeakMap(), _ArtifactAnalysisResources_busy = new WeakMap(), _ArtifactAnalysisResources_closed = new WeakMap(), _ArtifactAnalysisResources_instances = new WeakSet(), _ArtifactAnalysisResources_resourcesFor = function _ArtifactAnalysisResources_resourcesFor(root) {
    var _a, _b;
    var ownership = (_b = (_a = __classPrivateFieldGet(this, _ArtifactAnalysisResources_pending, "f").get(root)) === null || _a === void 0 ? void 0 : _a.owner) === null || _b === void 0 ? void 0 : _b.launch.ownership;
    return ownership === undefined
        ? [root.path]
        : (0, OwnedCommand_js_1.ownedCommandResources)(ownership, root.path);
}, _ArtifactAnalysisResources_pendingResources_get = function _ArtifactAnalysisResources_pendingResources_get() {
    var _this = this;
    return __spreadArray([], __classPrivateFieldGet(this, _ArtifactAnalysisResources_pending, "f").keys(), true).flatMap(function (root) {
        return __classPrivateFieldGet(_this, _ArtifactAnalysisResources_instances, "m", _ArtifactAnalysisResources_resourcesFor).call(_this, root);
    });
}, _ArtifactAnalysisResources_closeResources = function _ArtifactAnalysisResources_closeResources() {
    return __awaiter(this, void 0, void 0, function () {
        var descriptorFailure, cause_3, cause_4;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _ArtifactAnalysisResources_artifacts, "f").scope.close()];
                case 1:
                    _a.sent();
                    __classPrivateFieldGet(this, _ArtifactAnalysisResources_instances, "m", _ArtifactAnalysisResources_resolveCleanupFailures).call(this);
                    return [3 /*break*/, 3];
                case 2:
                    cause_3 = _a.sent();
                    descriptorFailure = __classPrivateFieldGet(this, _ArtifactAnalysisResources_instances, "m", _ArtifactAnalysisResources_artifactFailure).call(this, cause_3);
                    return [3 /*break*/, 3];
                case 3:
                    _a.trys.push([3, 5, , 6]);
                    return [4 /*yield*/, this.release()];
                case 4:
                    _a.sent();
                    return [3 /*break*/, 6];
                case 5:
                    cause_4 = _a.sent();
                    if (descriptorFailure !== undefined && cause_4 instanceof analysisErrorBase_js_1.AnalysisError)
                        throw (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(descriptorFailure, cause_4, __classPrivateFieldGet(this, _ArtifactAnalysisResources_artifacts, "f").operation);
                    throw cause_4;
                case 6:
                    if (descriptorFailure !== undefined)
                        throw descriptorFailure;
                    return [2 /*return*/];
            }
        });
    });
}, _ArtifactAnalysisResources_resolveCleanupFailures = function _ArtifactAnalysisResources_resolveCleanupFailures(releasedRoot) {
    var _a, _b;
    for (var _i = 0, _c = __classPrivateFieldGet(this, _ArtifactAnalysisResources_cleanupFailures, "f"); _i < _c.length; _i++) {
        var _d = _c[_i], failure = _d[0], binding = _d[1];
        if (releasedRoot !== undefined)
            binding.roots.delete(releasedRoot);
        if (binding.roots.size > 0)
            continue;
        if (binding.scopeOwner && __classPrivateFieldGet(this, _ArtifactAnalysisResources_artifacts, "f").scope.hasPending)
            continue;
        if (binding.scopeOwner)
            (_a = binding.primaryFailure) === null || _a === void 0 ? void 0 : _a.resolveCleanup();
        if (((_b = binding.primaryFailure) === null || _b === void 0 ? void 0 : _b.cleanupIncomplete) === true)
            continue;
        failure.resolveCleanup();
        __classPrivateFieldGet(this, _ArtifactAnalysisResources_cleanupFailures, "f").delete(failure);
    }
}, _ArtifactAnalysisResources_trackCleanupFailure = function _ArtifactAnalysisResources_trackCleanupFailure(failure, roots, primaryFailure, scopeOwner) {
    __classPrivateFieldGet(this, _ArtifactAnalysisResources_cleanupFailures, "f").set(failure, {
        roots: new Set(roots),
        primaryFailure: primaryFailure,
        scopeOwner: scopeOwner,
    });
    __classPrivateFieldGet(this, _ArtifactAnalysisResources_instances, "m", _ArtifactAnalysisResources_resolveCleanupFailures).call(this);
}, _ArtifactAnalysisResources_artifactFailure = function _ArtifactAnalysisResources_artifactFailure(cause, operation) {
    if (operation === void 0) { operation = __classPrivateFieldGet(this, _ArtifactAnalysisResources_artifacts, "f").operation; }
    if (cause instanceof analysisErrorBase_js_1.AnalysisError)
        return cause;
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause.cleanup !== undefined)
        return this.cleanupFailure(cause.cleanup, cause, undefined, operation);
    return new providerAdapterError_js_1.ProviderAdapterError(this.providerId, operation, {
        cause: cause,
        diagnostics: { stage: "artifact-resources", reason: String(cause) },
    });
};
