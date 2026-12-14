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
var _JadxProvider_instances, _JadxProvider_tail, _JadxProvider_pendingCleanup, _JadxProvider_retained, _JadxProvider_idle, _JadxProvider_shutdown, _JadxProvider_closePromise, _JadxProvider_retire, _JadxProvider_scheduleIdle, _JadxProvider_execute;
Object.defineProperty(exports, "__esModule", { value: true });
exports.JadxProvider = void 0;
var zod_1 = require("zod");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var node_url_1 = require("node:url");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var result_js_1 = require("../domain/result.js");
var JadxWorkspaceRoot_js_1 = require("./JadxWorkspaceRoot.js");
var AndroidTargetSnapshot_js_1 = require("./AndroidTargetSnapshot.js");
var StableFileHash_js_1 = require("../filesystem/StableFileHash.js");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var OwnedRegularFile_js_1 = require("../filesystem/OwnedRegularFile.js");
var JadxConfiguration_js_1 = require("./JadxConfiguration.js");
var JadxSession_js_1 = require("./JadxSession.js");
var BRIDGE_SOURCE = (0, node_url_1.fileURLToPath)(new URL("../../bridge/android/ReaJadxBridge.java", import.meta.url));
var waitForTurn = function (predecessor, request, signal) {
    return new Promise(function (resolve, reject) {
        var abort = function () { return reject(new analysisErrorCore_js_1.AnalysisCancelledError(request.operation)); };
        signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", abort, { once: true });
        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
            abort();
        void predecessor.then(function () {
            signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", abort);
            resolve();
        });
    });
};
var executionError = function (context) {
    var _a;
    var cause = context.cause, request = context.request, timeout = context.timeout, timeoutMs = context.timeoutMs, signal = context.signal, session = context.session;
    var cancellation = (0, OwnedRegularFile_js_1.regularFileCancellation)(cause);
    var cancellationError = cancellation === undefined
        ? undefined
        : timeout.aborted && cancellation.reason === timeout.reason
            ? new analysisErrorCore_js_1.AnalysisTimeoutError(request.operation, timeoutMs, {
                cause: cancellation.reason,
            })
            : new analysisErrorCore_js_1.AnalysisCancelledError(request.operation, {
                cause: cancellation.reason,
            });
    if (cause instanceof OwnedRegularFile_js_1.RegularFileCleanupFailure) {
        var primaryCause = cause.outcome.kind === "failed"
            ? (0, StableFileHash_js_1.stableFileHashCause)(cause.outcome.cause)
            : cause;
        var primary = cancellationError !== null && cancellationError !== void 0 ? cancellationError : (primaryCause instanceof analysisErrorBase_js_1.AnalysisError
            ? primaryCause
            : new providerAdapterError_js_1.ProviderAdapterError("jadx", request.operation, {
                cause: primaryCause,
                userMessage: primaryCause instanceof Error
                    ? primaryCause.message
                    : String(primaryCause),
            }));
        var cleanup_1 = new providerCleanupError_js_1.ProviderCleanupError("jadx", [cause.path], {
            reason: cause.cleanupCause instanceof Error
                ? cause.cleanupCause.message
                : String(cause.cleanupCause),
        }, { operation: request.operation, cause: cause });
        return (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(primary, cleanup_1, request.operation);
    }
    if (cancellationError !== undefined)
        return cancellationError;
    if (cause instanceof StableFileHash_js_1.StableFileHashFailure)
        return new providerAdapterError_js_1.ProviderAdapterError("jadx", request.operation, {
            cause: cause.cause,
            userMessage: cause.message,
        });
    if (cause instanceof analysisErrorBase_js_1.AnalysisError)
        return cause;
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        return new analysisErrorCore_js_1.AnalysisCancelledError(request.operation, { cause: cause });
    if (timeout.aborted)
        return new analysisErrorCore_js_1.AnalysisTimeoutError(request.operation, timeoutMs);
    var protocolFailure = session === null || session === void 0 ? void 0 : session.transport.failureReason();
    if (protocolFailure !== undefined && protocolFailure !== null)
        return new analysisErrorCore_js_1.AnalysisOutputError(request.operation, protocolFailure, {
            cause: cause,
        });
    if (cause instanceof zod_1.z.ZodError)
        return new analysisErrorCore_js_1.AnalysisOutputError(request.operation, "JADX response violated the pinned upstream protocol", { cause: cause });
    if (session !== undefined && !session.initialized()) {
        var stderr = session.transport.diagnostics();
        var reason = "Java could not start REA's Android bridge using ".concat(session.transport.options.command, ": ").concat(cause instanceof Error ? cause.message : String(cause), ".").concat(stderr.length === 0 ? "" : " Java diagnostics: ".concat(stderr), " Select a full JDK including jdk.compiler via JAVA_HOME, or a working java on PATH; verify it with java --list-modules. A JRE cannot compile REA's source bridge. If the JDK works, verify the REA bridge and configured JADX JAR installation.");
        return new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("jadx", request.operation, reason, {
            cause: cause,
            userMessage: reason,
            capturedOutput: {
                stdout: "",
                stderr: stderr,
                truncated: session.transport.diagnosticsTruncated(),
            },
        });
    }
    return new providerAdapterError_js_1.ProviderAdapterError("jadx", request.operation, {
        cause: cause,
        diagnostics: {
            reason: cause instanceof Error ? cause.message : String(cause),
            stderr: (_a = session === null || session === void 0 ? void 0 : session.transport.diagnostics()) !== null && _a !== void 0 ? _a : "",
        },
    });
};
var androidTargetChanged = function (operation, path, cause) {
    return new analysisErrorCore_js_1.AnalysisInputError(operation, cause === undefined ? undefined : { cause: cause }, [
        {
            path: ["path"],
            reason: "invalid_value",
            message: "APK bytes changed after admission at ".concat(path, "; retry against a stable file."),
        },
    ]);
};
var androidSourceChanged = function (operation, source, cause) {
    return new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("jadx", operation, "Selected JADX input bytes changed during admission at ".concat(source, "; retry with a stable installation."), cause === undefined ? undefined : { cause: cause });
};
var hashAndroidSource = function (path, operation, signal, retainFailedClose) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_1, physical;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, StableFileHash_js_1.hashStableFile)(path, { signal: signal, retainFailedClose: retainFailedClose })];
            case 1: return [2 /*return*/, (_a.sent()).sha256];
            case 2:
                cause_1 = _a.sent();
                physical = (0, StableFileHash_js_1.stableFileHashCause)(cause_1);
                if (physical instanceof RegularFile_js_1.RegularFileChangedError)
                    throw androidSourceChanged(operation, path, physical);
                throw cause_1;
            case 3: return [2 /*return*/];
        }
    });
}); };
var cleanup = function (resources) { return __awaiter(void 0, void 0, void 0, function () {
    var session, root, previousError, diagnostics, sessionCloseFailed, sessionCloseCause, cause_2, failedHandles, _i, _a, _b, owner, path, cause_3, cleanupCauses, cleanupResources, cleanupError, cause_4, error;
    var _c, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                session = resources.session, root = resources.root, previousError = resources.previousError;
                diagnostics = {
                    previous_error: previousError === undefined ? null : (0, analysisErrorProjection_js_1.projectAnalysisError)(previousError),
                };
                sessionCloseFailed = false;
                _e.label = 1;
            case 1:
                _e.trys.push([1, 3, , 4]);
                return [4 /*yield*/, (session === null || session === void 0 ? void 0 : session.close())];
            case 2:
                _e.sent();
                resources.session = undefined;
                return [3 /*break*/, 4];
            case 3:
                cause_2 = _e.sent();
                // Still drain independent hash descriptors, but keep the workspace until
                // this session's process ownership is proven stopped.
                sessionCloseFailed = true;
                sessionCloseCause = cause_2;
                return [3 /*break*/, 4];
            case 4:
                failedHandles = [];
                _i = 0, _a = resources.fileHandles;
                _e.label = 5;
            case 5:
                if (!(_i < _a.length)) return [3 /*break*/, 10];
                _b = _a[_i], owner = _b[0], path = _b[1];
                _e.label = 6;
            case 6:
                _e.trys.push([6, 8, , 9]);
                return [4 /*yield*/, owner.close()];
            case 7:
                _e.sent();
                if (resources.operationCause instanceof OwnedRegularFile_js_1.RegularFileCleanupFailure &&
                    resources.operationCause.owner === owner)
                    previousError === null || previousError === void 0 ? void 0 : previousError.resolveCleanup();
                resources.fileHandles.delete(owner);
                return [3 /*break*/, 9];
            case 8:
                cause_3 = _e.sent();
                failedHandles.push({ path: path, owner: owner, cause: cause_3 });
                return [3 /*break*/, 9];
            case 9:
                _i++;
                return [3 /*break*/, 5];
            case 10:
                if (sessionCloseFailed || failedHandles.length > 0) {
                    cleanupCauses = __spreadArray(__spreadArray([], (sessionCloseFailed ? [sessionCloseCause] : []), true), failedHandles.map(function (_a) {
                        var cause = _a.cause;
                        return cause;
                    }), true);
                    cleanupResources = __spreadArray(__spreadArray([], (!sessionCloseFailed
                        ? []
                        : __spreadArray([
                            (_c = session === null || session === void 0 ? void 0 : session.transport.runId) !== null && _c !== void 0 ? _c : "unknown"
                        ], (root ? [root.path] : []), true)), true), failedHandles.map(function (_a) {
                        var path = _a.path;
                        return path;
                    }), true);
                    cleanupError = new providerCleanupError_js_1.ProviderCleanupError("jadx", cleanupResources, __assign(__assign({}, diagnostics), { reason: cleanupCauses
                            .map(function (failure) {
                            return failure instanceof Error ? failure.message : String(failure);
                        })
                            .join("; "), cleanup_causes: cleanupCauses.map(function (failure) {
                            return failure instanceof Error ? failure.message : String(failure);
                        }), provider_cleanup: cleanupCauses.map(function (failure) {
                            var _a;
                            return failure instanceof providerCleanupError_js_1.ProviderCleanupError
                                ? ((_a = failure.diagnostics) !== null && _a !== void 0 ? _a : null)
                                : null;
                        }) }), {
                        cause: new AggregateError(__spreadArray(__spreadArray(__spreadArray([], (previousError === undefined ? [] : [previousError]), true), [
                            resources.operationCause
                        ], false), cleanupCauses, true), "JADX operation and resource cleanup failed"),
                    });
                    if ((previousError === null || previousError === void 0 ? void 0 : previousError.partialObservation) !== undefined)
                        cleanupError.retainPartialObservation(previousError.partialObservation);
                    return [2 /*return*/, (0, result_js_1.err)(cleanupError)];
                }
                _e.label = 11;
            case 11:
                _e.trys.push([11, 13, , 14]);
                return [4 /*yield*/, (root === null || root === void 0 ? void 0 : root.close())];
            case 12:
                _e.sent();
                resources.root = undefined;
                return [3 /*break*/, 14];
            case 13:
                cause_4 = _e.sent();
                error = new providerCleanupError_js_1.ProviderCleanupError("jadx", [(_d = root === null || root === void 0 ? void 0 : root.path) !== null && _d !== void 0 ? _d : "unknown"], __assign(__assign({}, diagnostics), { reason: cause_4 instanceof Error ? cause_4.message : String(cause_4) }), { cause: previousError !== null && previousError !== void 0 ? previousError : cause_4 });
                if ((previousError === null || previousError === void 0 ? void 0 : previousError.partialObservation) !== undefined)
                    error.retainPartialObservation(previousError.partialObservation);
                return [2 /*return*/, (0, result_js_1.err)(error)];
            case 14: return [2 /*return*/, (0, result_js_1.ok)(undefined)];
        }
    });
}); };
/** One serialized, immutable APK session per REA instance, retired on idle or shutdown. */
var JadxProvider = /** @class */ (function () {
    function JadxProvider(environment, launcher) {
        _JadxProvider_instances.add(this);
        this.environment = environment;
        this.launcher = launcher;
        _JadxProvider_tail.set(this, Promise.resolve());
        _JadxProvider_pendingCleanup.set(this, void 0);
        _JadxProvider_retained.set(this, void 0);
        _JadxProvider_idle.set(this, void 0);
        _JadxProvider_shutdown.set(this, new AbortController());
        _JadxProvider_closePromise.set(this, void 0);
    }
    /** Report actual local prerequisites without starting JADX or opening a target. */
    JadxProvider.prototype.inspectAvailability = function (signal) {
        return (0, JadxConfiguration_js_1.inspectJadxAvailability)(this.environment, signal);
    };
    /** Serialize expensive work and bind both raw and normalized results to the APK. */
    JadxProvider.prototype.execute = function (target, request, options) {
        return __awaiter(this, void 0, void 0, function () {
            var signal, predecessor, release, _a, retired, outcome;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (__classPrivateFieldGet(this, _JadxProvider_shutdown, "f").signal.aborted)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(request.operation))];
                        signal = (options === null || options === void 0 ? void 0 : options.signal) === undefined
                            ? __classPrivateFieldGet(this, _JadxProvider_shutdown, "f").signal
                            : AbortSignal.any([options.signal, __classPrivateFieldGet(this, _JadxProvider_shutdown, "f").signal]);
                        predecessor = __classPrivateFieldGet(this, _JadxProvider_tail, "f");
                        release = function () { };
                        __classPrivateFieldSet(this, _JadxProvider_tail, new Promise(function (resolve) {
                            release = resolve;
                        }), "f");
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, waitForTurn(predecessor, request, signal)];
                    case 2:
                        _b.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        _a = _b.sent();
                        void predecessor.then(release);
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(request.operation))];
                    case 4:
                        _b.trys.push([4, , 8, 9]);
                        if (signal.aborted)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(request.operation))];
                        clearTimeout(__classPrivateFieldGet(this, _JadxProvider_idle, "f"));
                        if (!(__classPrivateFieldGet(this, _JadxProvider_pendingCleanup, "f") !== undefined)) return [3 /*break*/, 6];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _JadxProvider_instances, "m", _JadxProvider_retire).call(this)];
                    case 5:
                        retired = _b.sent();
                        if (!retired.ok)
                            return [2 /*return*/, retired];
                        _b.label = 6;
                    case 6: return [4 /*yield*/, __classPrivateFieldGet(this, _JadxProvider_instances, "m", _JadxProvider_execute).call(this, target, request, { signal: signal })];
                    case 7:
                        outcome = _b.sent();
                        if (outcome.ok)
                            __classPrivateFieldGet(this, _JadxProvider_instances, "m", _JadxProvider_scheduleIdle).call(this);
                        return [2 /*return*/, outcome];
                    case 8:
                        release();
                        return [7 /*endfinally*/];
                    case 9: return [2 /*return*/];
                }
            });
        });
    };
    /** Cancel queued/active operations and join the owned engine and workspace cleanup. */
    JadxProvider.prototype.close = function () {
        var _this = this;
        var _a;
        __classPrivateFieldGet(this, _JadxProvider_shutdown, "f").abort();
        clearTimeout(__classPrivateFieldGet(this, _JadxProvider_idle, "f"));
        __classPrivateFieldSet(this, _JadxProvider_closePromise, (_a = __classPrivateFieldGet(this, _JadxProvider_closePromise, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _JadxProvider_tail, "f")
            .then(function () { return __awaiter(_this, void 0, void 0, function () {
            var retired;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _JadxProvider_instances, "m", _JadxProvider_retire).call(this)];
                    case 1:
                        retired = _a.sent();
                        if (!retired.ok)
                            throw retired.error;
                        return [2 /*return*/];
                }
            });
        }); })
            .catch(function (cause) {
            __classPrivateFieldSet(_this, _JadxProvider_closePromise, undefined, "f");
            throw cause;
        }), "f");
        return __classPrivateFieldGet(this, _JadxProvider_closePromise, "f");
    };
    return JadxProvider;
}());
exports.JadxProvider = JadxProvider;
_JadxProvider_tail = new WeakMap(), _JadxProvider_pendingCleanup = new WeakMap(), _JadxProvider_retained = new WeakMap(), _JadxProvider_idle = new WeakMap(), _JadxProvider_shutdown = new WeakMap(), _JadxProvider_closePromise = new WeakMap(), _JadxProvider_instances = new WeakSet(), _JadxProvider_retire = function _JadxProvider_retire() {
    return __awaiter(this, void 0, void 0, function () {
        var pending, result, _i, _a, reportedError;
        var _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    if (__classPrivateFieldGet(this, _JadxProvider_pendingCleanup, "f") === undefined && __classPrivateFieldGet(this, _JadxProvider_retained, "f") !== undefined) {
                        __classPrivateFieldSet(this, _JadxProvider_pendingCleanup, {
                            session: __classPrivateFieldGet(this, _JadxProvider_retained, "f").session,
                            root: __classPrivateFieldGet(this, _JadxProvider_retained, "f").root,
                            fileHandles: new Map(),
                            previousError: undefined,
                            operationCause: undefined,
                            reportedErrors: [],
                        }, "f");
                        __classPrivateFieldSet(this, _JadxProvider_retained, undefined, "f");
                    }
                    if (__classPrivateFieldGet(this, _JadxProvider_pendingCleanup, "f") === undefined)
                        return [2 /*return*/, (0, result_js_1.ok)(undefined)];
                    pending = __classPrivateFieldGet(this, _JadxProvider_pendingCleanup, "f");
                    return [4 /*yield*/, cleanup(pending)];
                case 1:
                    result = _c.sent();
                    if (result.ok) {
                        for (_i = 0, _a = pending.reportedErrors; _i < _a.length; _i++) {
                            reportedError = _a[_i];
                            (_b = reportedError.deref()) === null || _b === void 0 ? void 0 : _b.resolveCleanup();
                        }
                        pending.reportedErrors = [];
                        __classPrivateFieldSet(this, _JadxProvider_pendingCleanup, undefined, "f");
                    }
                    else {
                        pending.reportedErrors = __spreadArray(__spreadArray([], pending.reportedErrors.filter(function (reportedError) { return reportedError.deref() !== undefined; }), true), [
                            new WeakRef(result.error),
                        ], false);
                    }
                    return [2 /*return*/, result];
            }
        });
    });
}, _JadxProvider_scheduleIdle = function _JadxProvider_scheduleIdle() {
    var _this = this;
    __classPrivateFieldSet(this, _JadxProvider_idle, setTimeout(function () {
        __classPrivateFieldSet(_this, _JadxProvider_tail, __classPrivateFieldGet(_this, _JadxProvider_tail, "f").then(function () { return __awaiter(_this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _JadxProvider_instances, "m", _JadxProvider_retire).call(this)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        }); }), "f");
    }, 60000), "f");
    __classPrivateFieldGet(this, _JadxProvider_idle, "f").unref();
}, _JadxProvider_execute = function _JadxProvider_execute(target, request, options) {
    return __awaiter(this, void 0, void 0, function () {
        var timeoutMs, timeout, signal, root, session, fileHandles, retainFailedClose, configuration, jarHash, bridgeHash, targetHash, cause_5, key, retired, retained, workspaceSignal, engine, snapshot_1, bridge, copiedBridgeHash, activeSignal, snapshot, outcome, _a, cause_6, previousError, partialObservation, retired;
        var _b, _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    timeoutMs = (0, JadxConfiguration_js_1.resolveJadxOperationTimeout)(this.environment, request.operation);
                    if (!timeoutMs.ok)
                        return [2 /*return*/, timeoutMs];
                    timeout = AbortSignal.timeout(timeoutMs.value);
                    signal = (options === null || options === void 0 ? void 0 : options.signal) === undefined
                        ? timeout
                        : AbortSignal.any([options.signal, timeout]);
                    fileHandles = new Map();
                    retainFailedClose = function (path) {
                        return function (owner) {
                            fileHandles.set(owner, path);
                        };
                    };
                    _d.label = 1;
                case 1:
                    _d.trys.push([1, 20, , 22]);
                    if (target.format !== "apk")
                        throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("jadx", request.operation, "Target ".concat(target.path, " is ").concat(target.format, "; provide one standalone APK."));
                    return [4 /*yield*/, (0, JadxConfiguration_js_1.resolveJadxConfigurationInputs)(this.environment, request.operation, signal)];
                case 2:
                    configuration = _d.sent();
                    signal.throwIfAborted();
                    return [4 /*yield*/, hashAndroidSource(configuration.jar, request.operation, signal, retainFailedClose(configuration.jar))];
                case 3:
                    jarHash = _d.sent();
                    return [4 /*yield*/, hashAndroidSource(BRIDGE_SOURCE, request.operation, signal, retainFailedClose(BRIDGE_SOURCE))];
                case 4:
                    bridgeHash = _d.sent();
                    targetHash = void 0;
                    _d.label = 5;
                case 5:
                    _d.trys.push([5, 7, , 8]);
                    return [4 /*yield*/, (0, StableFileHash_js_1.hashStableFile)(target.path, {
                            signal: signal,
                            retainFailedClose: retainFailedClose(target.path),
                        })];
                case 6:
                    targetHash = (_d.sent()).sha256;
                    return [3 /*break*/, 8];
                case 7:
                    cause_5 = _d.sent();
                    if (signal.aborted)
                        throw cause_5;
                    if (cause_5 instanceof RegularFile_js_1.RegularFileChangedError)
                        throw androidTargetChanged(request.operation, target.path, cause_5);
                    throw cause_5;
                case 8:
                    if (targetHash !== target.sha256)
                        throw androidTargetChanged(request.operation, target.path);
                    key = JSON.stringify({
                        path: target.path,
                        sha256: target.sha256,
                        jar: configuration.jar,
                        jarHash: jarHash,
                        bridgeHash: bridgeHash,
                        java: configuration.java,
                        arguments: configuration.jvmArguments,
                        options: [
                            this.environment.JAVA_TOOL_OPTIONS,
                            this.environment._JAVA_OPTIONS,
                            this.environment.JDK_JAVA_OPTIONS,
                            this.environment.PATH,
                            this.environment.JAVA_HOME,
                        ],
                    });
                    if (!(__classPrivateFieldGet(this, _JadxProvider_retained, "f") !== undefined && __classPrivateFieldGet(this, _JadxProvider_retained, "f").key !== key)) return [3 /*break*/, 10];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _JadxProvider_instances, "m", _JadxProvider_retire).call(this)];
                case 9:
                    retired = _d.sent();
                    if (!retired.ok)
                        return [2 /*return*/, retired];
                    _d.label = 10;
                case 10:
                    retained = __classPrivateFieldGet(this, _JadxProvider_retained, "f");
                    if (!(retained === undefined)) return [3 /*break*/, 18];
                    return [4 /*yield*/, (0, JadxConfiguration_js_1.validateJadxConfiguration)(configuration, this.environment, request.operation, signal)];
                case 11:
                    _d.sent();
                    return [4 /*yield*/, (0, JadxWorkspaceRoot_js_1.createJadxWorkspaceRoot)()];
                case 12:
                    root = _d.sent();
                    workspaceSignal = root.failureSignal === undefined
                        ? signal
                        : AbortSignal.any([signal, root.failureSignal]);
                    return [4 /*yield*/, (0, AndroidTargetSnapshot_js_1.snapshotAndroidEngine)(configuration.jar, jarHash, root.path, request.operation, workspaceSignal)];
                case 13:
                    engine = _d.sent();
                    return [4 /*yield*/, (0, AndroidTargetSnapshot_js_1.snapshotAndroidTarget)(target.path, target.sha256, root.path, request.operation, workspaceSignal)];
                case 14:
                    snapshot_1 = _d.sent();
                    bridge = (0, node_path_1.join)(root.path, "ReaJadxBridge.java");
                    return [4 /*yield*/, (0, promises_1.copyFile)(BRIDGE_SOURCE, bridge)];
                case 15:
                    _d.sent();
                    return [4 /*yield*/, (0, promises_1.chmod)(bridge, 256)];
                case 16:
                    _d.sent();
                    return [4 /*yield*/, hashAndroidSource(bridge, request.operation, workspaceSignal, retainFailedClose(bridge))];
                case 17:
                    copiedBridgeHash = _d.sent();
                    if (copiedBridgeHash !== bridgeHash)
                        throw androidSourceChanged(request.operation, BRIDGE_SOURCE, undefined);
                    workspaceSignal.throwIfAborted();
                    session = new JadxSession_js_1.JadxSession({
                        command: configuration.java,
                        arguments: __spreadArray(__spreadArray([], configuration.jvmArguments, true), [
                            "--class-path",
                            engine.path,
                            bridge,
                        ], false),
                        cwd: root.path,
                        hostEnvironment: this.environment,
                        signal: workspaceSignal,
                    }, this.launcher);
                    retained = {
                        key: key,
                        root: root,
                        session: session,
                        snapshot: snapshot_1,
                        jarHash: engine.sha256,
                        bridgeHash: bridgeHash,
                    };
                    _d.label = 18;
                case 18:
                    root = retained.root;
                    session = retained.session;
                    activeSignal = root.failureSignal === undefined
                        ? signal
                        : AbortSignal.any([signal, root.failureSignal]);
                    snapshot = retained.snapshot;
                    _a = result_js_1.ok;
                    return [4 /*yield*/, session.execute({
                            request: request,
                            target: target,
                            snapshot: snapshot,
                            jarHash: retained.jarHash,
                            bridgeHash: retained.bridgeHash,
                            signal: activeSignal,
                            timeoutMs: timeoutMs.value,
                        })];
                case 19:
                    outcome = _a.apply(void 0, [_d.sent()]);
                    activeSignal.throwIfAborted();
                    __classPrivateFieldSet(this, _JadxProvider_retained, retained, "f");
                    return [2 /*return*/, outcome];
                case 20:
                    cause_6 = _d.sent();
                    previousError = executionError({
                        cause: cause_6,
                        request: request,
                        timeout: timeout,
                        timeoutMs: timeoutMs.value,
                        signal: options === null || options === void 0 ? void 0 : options.signal,
                        session: session,
                    });
                    partialObservation = session === null || session === void 0 ? void 0 : session.partialObservation();
                    if (partialObservation !== undefined)
                        previousError.retainPartialObservation(partialObservation);
                    // Admission can fail before selecting an existing session for execution.
                    root !== null && root !== void 0 ? root : (root = (_b = __classPrivateFieldGet(this, _JadxProvider_retained, "f")) === null || _b === void 0 ? void 0 : _b.root);
                    session !== null && session !== void 0 ? session : (session = (_c = __classPrivateFieldGet(this, _JadxProvider_retained, "f")) === null || _c === void 0 ? void 0 : _c.session);
                    __classPrivateFieldSet(this, _JadxProvider_retained, undefined, "f");
                    __classPrivateFieldSet(this, _JadxProvider_pendingCleanup, {
                        session: session,
                        root: root,
                        fileHandles: fileHandles,
                        previousError: previousError,
                        operationCause: cause_6,
                        reportedErrors: [],
                    }, "f");
                    return [4 /*yield*/, __classPrivateFieldGet(this, _JadxProvider_instances, "m", _JadxProvider_retire).call(this)];
                case 21:
                    retired = _d.sent();
                    return [2 /*return*/, retired.ok ? (0, result_js_1.err)(previousError) : retired];
                case 22: return [2 /*return*/];
            }
        });
    });
};
