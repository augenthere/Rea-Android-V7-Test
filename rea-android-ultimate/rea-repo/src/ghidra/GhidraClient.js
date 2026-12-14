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
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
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
var _GhidraClient_instances, _GhidraClient_options, _GhidraClient_logger, _GhidraClient_pending, _GhidraClient_socket, _GhidraClient_detachSocket, _GhidraClient_launch, _GhidraClient_process, _GhidraClient_runtimeRoot, _GhidraClient_socketRoot, _GhidraClient_endpointPath, _GhidraClient_snapshotPath, _GhidraClient_snapshotOwners, _GhidraClient_fileResources, _GhidraClient_cleanupFailures, _GhidraClient_targetAdmission, _GhidraClient_token, _GhidraClient_authenticationTokens, _GhidraClient_runId, _GhidraClient_lineage, _GhidraClient_nextId, _GhidraClient_closing, _GhidraClient_processSnapshot, _GhidraClient_startupOutputCheckpoint, _GhidraClient_activeOutputCheckpoint, _GhidraClient_outputDrainPromise, _GhidraClient_outputDrainIncomplete, _GhidraClient_lastDiagnostics, _GhidraClient_startupAttempt, _GhidraClient_closePromise, _GhidraClient_failure, _GhidraClient_wire, _GhidraClient_requestQueue, _GhidraClient_responseRouter, _GhidraClient_responseBuffer, _GhidraClient_onSocketData, _GhidraClient_onSocketError, _GhidraClient_onSocketClose, _GhidraClient_waitForStartup, _GhidraClient_retryAfterAbortedStartup, _GhidraClient_reportStartupWait, _GhidraClient_withTargetSnapshot, _GhidraClient_startupWaitCancellation, _GhidraClient_startupSucceeded, _GhidraClient_cleanupError, _GhidraClient_startupFailure, _GhidraClient_requestClose, _GhidraClient_stopAfterActiveCancellation, _GhidraClient_start, _GhidraClient_hasOwnedResources, _GhidraClient_startWithin, _GhidraClient_connectAndHandshake, _GhidraClient_connect, _GhidraClient_parseSessionInfo, _GhidraClient_close, _GhidraClient_cleanup, _GhidraClient_removeRuntimeRoots, _GhidraClient_redactAuthentication, _GhidraClient_onProcessDiagnostic, _GhidraClient_abortProtocol, _GhidraClient_failAll, _GhidraClient_startupInterrupted, _GhidraClient_interruptionFailure, _GhidraClient_diagnostics, _GhidraClient_refreshProcessFailure, _GhidraClient_drainOutputBounded;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GhidraClient = void 0;
var OwnedRegularFile_js_1 = require("../filesystem/OwnedRegularFile.js");
var node_crypto_1 = require("node:crypto");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var providerOperationHealth_js_1 = require("../domain/providerOperationHealth.js");
var result_js_1 = require("../domain/result.js");
var logger_js_1 = require("../logger.js");
var PendingOperations_js_1 = require("../process/PendingOperations.js");
var AbortablePromise_js_1 = require("../process/AbortablePromise.js");
var SharedStartupAttempt_js_1 = require("../process/SharedStartupAttempt.js");
var PrivateRuntimeRoot_js_1 = require("../process/PrivateRuntimeRoot.js");
var ProviderDeadline_js_1 = require("../process/ProviderDeadline.js");
var ProviderRunLineage_js_1 = require("../process/ProviderRunLineage.js");
var ProviderProcess_js_1 = require("../process/ProviderProcess.js");
var providerStartupTimeout_js_1 = require("../config/providerStartupTimeout.js");
var GhidraDiagnostics_js_1 = require("./GhidraDiagnostics.js");
var GhidraLauncher_js_1 = require("./GhidraLauncher.js");
var GhidraResponseBuffer_js_1 = require("./GhidraResponseBuffer.js");
var GhidraResponseRouter_js_1 = require("./GhidraResponseRouter.js");
var GhidraRequestQueue_js_1 = require("./GhidraRequestQueue.js");
var GhidraSessionError_js_1 = require("./GhidraSessionError.js");
var GhidraSessionValues_js_1 = require("./GhidraSessionValues.js");
var GhidraTargetSnapshot_js_1 = require("./GhidraTargetSnapshot.js");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var ArtifactFileOperation_js_1 = require("../artifacts/ArtifactFileOperation.js");
var readFileHandleChunks_js_1 = require("../filesystem/readFileHandleChunks.js");
var BoundedFileBytes_js_1 = require("../process/BoundedFileBytes.js");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var OwnedFileHandle_js_1 = require("../filesystem/OwnedFileHandle.js");
var ProviderDiagnosticRedaction_js_1 = require("../process/ProviderDiagnosticRedaction.js");
var GhidraSocketConnection_js_1 = require("./GhidraSocketConnection.js");
var GhidraTransport_js_1 = require("./GhidraTransport.js");
var GhidraClientWire_js_1 = require("./GhidraClientWire.js");
var GhidraClientStartup_js_1 = require("./GhidraClientStartup.js");
var GhidraSessionRoot_js_1 = require("./GhidraSessionRoot.js");
var SHUTDOWN_TIMEOUT_MS = 10000;
var SESSION_ROOT = (0, GhidraSessionRoot_js_1.ghidraSessionRoot)();
/** Owns an authenticated private Ghidra session with transport-bound mutation authority. */
var GhidraClient = /** @class */ (function () {
    function GhidraClient(options) {
        var _this = this;
        var _a, _b, _c, _d;
        _GhidraClient_instances.add(this);
        _GhidraClient_options.set(this, void 0);
        _GhidraClient_logger.set(this, void 0);
        _GhidraClient_pending.set(this, new PendingOperations_js_1.PendingOperations());
        _GhidraClient_socket.set(this, void 0);
        _GhidraClient_detachSocket.set(this, void 0);
        _GhidraClient_launch.set(this, void 0);
        _GhidraClient_process.set(this, void 0);
        _GhidraClient_runtimeRoot.set(this, void 0);
        _GhidraClient_socketRoot.set(this, void 0);
        _GhidraClient_endpointPath.set(this, void 0);
        _GhidraClient_snapshotPath.set(this, void 0);
        _GhidraClient_snapshotOwners.set(this, new Set());
        _GhidraClient_fileResources.set(this, new ArtifactResourceScope_js_1.ArtifactResourceScope());
        _GhidraClient_cleanupFailures.set(this, new Set());
        _GhidraClient_targetAdmission.set(this, void 0);
        _GhidraClient_token.set(this, void 0);
        // Retain authentication identities for diagnostics from late request settlement.
        _GhidraClient_authenticationTokens.set(this, new Set());
        _GhidraClient_runId.set(this, void 0);
        _GhidraClient_lineage.set(this, new ProviderRunLineage_js_1.ProviderRunLineage());
        _GhidraClient_nextId.set(this, 1);
        _GhidraClient_closing.set(this, false);
        _GhidraClient_processSnapshot.set(this, void 0);
        _GhidraClient_startupOutputCheckpoint.set(this, void 0);
        _GhidraClient_activeOutputCheckpoint.set(this, void 0);
        _GhidraClient_outputDrainPromise.set(this, void 0);
        _GhidraClient_outputDrainIncomplete.set(this, false);
        _GhidraClient_lastDiagnostics.set(this, {});
        _GhidraClient_startupAttempt.set(this, void 0);
        _GhidraClient_closePromise.set(this, void 0);
        _GhidraClient_failure.set(this, (0, GhidraSessionError_js_1.bindGhidraSessionFailure)(function () { return __classPrivateFieldGet(_this, _GhidraClient_instances, "m", _GhidraClient_diagnostics).call(_this); }, function (value, incomplete) { return __classPrivateFieldGet(_this, _GhidraClient_instances, "m", _GhidraClient_redactAuthentication).call(_this, value, incomplete); }));
        _GhidraClient_wire.set(this, void 0);
        _GhidraClient_requestQueue.set(this, void 0);
        _GhidraClient_responseRouter.set(this, new GhidraResponseRouter_js_1.GhidraResponseRouter({
            pending: __classPrivateFieldGet(this, _GhidraClient_pending, "f"),
            nextId: function () { return __classPrivateFieldGet(_this, _GhidraClient_nextId, "f"); },
            remoteFailure: function (failure) {
                return __classPrivateFieldGet(_this, _GhidraClient_failure, "f").call(_this, "remote", failure.message, failure, {
                    remoteCode: failure.code,
                });
            },
            protocolFailure: function (message, cause) { return __classPrivateFieldGet(_this, _GhidraClient_instances, "m", _GhidraClient_abortProtocol).call(_this, message, cause); },
        }));
        _GhidraClient_responseBuffer.set(this, new GhidraResponseBuffer_js_1.GhidraResponseBuffer({
            onLine: function (line) { return __classPrivateFieldGet(_this, _GhidraClient_responseRouter, "f").route(line); },
        }));
        _GhidraClient_onSocketData.set(this, function (chunk) {
            return __classPrivateFieldGet(_this, _GhidraClient_responseBuffer, "f").push(chunk);
        });
        _GhidraClient_onSocketError.set(this, function () {
            __classPrivateFieldGet(_this, _GhidraClient_instances, "m", _GhidraClient_failAll).call(_this, __classPrivateFieldGet(_this, _GhidraClient_failure, "f").call(_this, "process", "Ghidra bridge socket failed"));
        });
        _GhidraClient_onSocketClose.set(this, function () {
            if (!__classPrivateFieldGet(_this, _GhidraClient_closing, "f"))
                __classPrivateFieldGet(_this, _GhidraClient_instances, "m", _GhidraClient_failAll).call(_this, __classPrivateFieldGet(_this, _GhidraClient_failure, "f").call(_this, "process", "Ghidra bridge socket closed"));
        });
        __classPrivateFieldSet(this, _GhidraClient_options, __assign(__assign({}, options), { startupTimeoutMs: (_a = options.startupTimeoutMs) !== null && _a !== void 0 ? _a : providerStartupTimeout_js_1.DEFAULT_GHIDRA_STARTUP_TIMEOUT_MS, platform: (_b = options.platform) !== null && _b !== void 0 ? _b : process.platform, transport: (_c = options.transport) !== null && _c !== void 0 ? _c : "unix-socket" }), "f");
        __classPrivateFieldSet(this, _GhidraClient_logger, (_d = options.logger) !== null && _d !== void 0 ? _d : logger_js_1.silentLogger, "f");
        __classPrivateFieldSet(this, _GhidraClient_wire, new GhidraClientWire_js_1.GhidraWire({
            getSocket: function () { return __classPrivateFieldGet(_this, _GhidraClient_socket, "f"); },
            getToken: function () { return __classPrivateFieldGet(_this, _GhidraClient_token, "f"); },
            nextId: function () { var _a, _b; return __classPrivateFieldSet(_this, _GhidraClient_nextId, (_b = __classPrivateFieldGet(_this, _GhidraClient_nextId, "f"), _a = _b++, _b), "f"), _a; },
            pending: __classPrivateFieldGet(this, _GhidraClient_pending, "f"),
            logger: __classPrivateFieldGet(this, _GhidraClient_logger, "f"),
            failure: __classPrivateFieldGet(this, _GhidraClient_failure, "f"),
        }), "f");
        __classPrivateFieldSet(this, _GhidraClient_requestQueue, new GhidraRequestQueue_js_1.GhidraRequestQueue(function (method, parameters, requestOptions) { return __awaiter(_this, void 0, void 0, function () {
            var owner, checkpoint, token, result, drained;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        owner = __classPrivateFieldGet(this, _GhidraClient_process, "f");
                        checkpoint = owner === null || owner === void 0 ? void 0 : owner.checkpointOutput();
                        token = __classPrivateFieldGet(this, _GhidraClient_token, "f");
                        __classPrivateFieldSet(this, _GhidraClient_activeOutputCheckpoint, checkpoint, "f");
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, , 5, 6]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _GhidraClient_wire, "f").request(method, parameters, requestOptions)];
                    case 2:
                        result = _a.sent();
                        if (!(!result.ok &&
                            (result.error.kind === "process" ||
                                result.error.kind === "protocol"))) return [3 /*break*/, 4];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_drainOutputBounded).call(this, requestOptions.signal)];
                    case 3:
                        drained = _a.sent();
                        return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_refreshProcessFailure).call(this, result.error, owner, checkpoint, token, !drained))];
                    case 4: return [2 /*return*/, result];
                    case 5:
                        if (__classPrivateFieldGet(this, _GhidraClient_activeOutputCheckpoint, "f") === checkpoint)
                            __classPrivateFieldSet(this, _GhidraClient_activeOutputCheckpoint, undefined, "f");
                        return [7 /*endfinally*/];
                    case 6: return [2 /*return*/];
                }
            });
        }); }, __classPrivateFieldGet(this, _GhidraClient_failure, "f"), function () { return __classPrivateFieldGet(_this, _GhidraClient_instances, "m", _GhidraClient_stopAfterActiveCancellation).call(_this); }), "f");
    }
    /** Launch Ghidra once and require its exact post-analysis handshake. */
    GhidraClient.prototype.start = function (signal, progress) {
        var _this = this;
        if (progress !== undefined)
            return __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_reportStartupWait).call(this, this.start(signal), signal, progress);
        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
            return Promise.resolve((0, result_js_1.err)(__classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_startupWaitCancellation).call(this, signal)));
        if (__classPrivateFieldGet(this, _GhidraClient_closePromise, "f") !== undefined)
            return (0, AbortablePromise_js_1.waitForAbortable)(__classPrivateFieldGet(this, _GhidraClient_closePromise, "f"), signal).then(function (closed) {
                return closed === AbortablePromise_js_1.ABORTED
                    ? (0, result_js_1.err)(__classPrivateFieldGet(_this, _GhidraClient_instances, "m", _GhidraClient_startupWaitCancellation).call(_this, signal))
                    : _this.start(signal);
            }, function (cause) {
                return (0, result_js_1.err)(new GhidraSessionError_js_1.GhidraSessionError("process", "Ghidra cleanup remains incomplete", __classPrivateFieldGet(_this, _GhidraClient_instances, "m", _GhidraClient_diagnostics).call(_this), { cause: cause, cleanupFailure: __classPrivateFieldGet(_this, _GhidraClient_instances, "m", _GhidraClient_cleanupError).call(_this, cause) }));
            });
        var current = __classPrivateFieldGet(this, _GhidraClient_startupAttempt, "f");
        if (current !== undefined) {
            if (current.signal.aborted)
                return __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_retryAfterAbortedStartup).call(this, current, signal);
            return __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_waitForStartup).call(this, current, signal);
        }
        var attempt = new SharedStartupAttempt_js_1.SharedStartupAttempt(function (signal) { return __classPrivateFieldGet(_this, _GhidraClient_instances, "m", _GhidraClient_start).call(_this, signal); });
        var promise = attempt.promise;
        __classPrivateFieldSet(this, _GhidraClient_startupAttempt, attempt, "f");
        void promise.then(function (result) {
            if (!result.ok &&
                __classPrivateFieldGet(_this, _GhidraClient_startupAttempt, "f") === attempt &&
                result.error.cleanupFailure === undefined)
                __classPrivateFieldSet(_this, _GhidraClient_startupAttempt, undefined, "f");
        }, function (cause) {
            __classPrivateFieldGet(_this, _GhidraClient_logger, "f").debug({ error: cause instanceof Error ? cause.message : String(cause) }, "Ghidra startup promise rejected during bookkeeping");
            if (__classPrivateFieldGet(_this, _GhidraClient_startupAttempt, "f") === attempt)
                __classPrivateFieldSet(_this, _GhidraClient_startupAttempt, undefined, "f");
        });
        return __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_waitForStartup).call(this, attempt, signal);
    };
    /** Revalidate live bridge, provider, run, and profile metadata. */
    GhidraClient.prototype.ping = function () {
        return __awaiter(this, arguments, void 0, function (options) {
            var started, result;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.start(options.signal)];
                    case 1:
                        started = _a.sent();
                        if (!started.ok)
                            return [2 /*return*/, started];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _GhidraClient_requestQueue, "f").run("ping", {}, options)];
                    case 2:
                        result = _a.sent();
                        if (!result.ok)
                            return [2 /*return*/, result];
                        return [2 /*return*/, __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_parseSessionInfo).call(this, result.value)];
                }
            });
        });
    };
    /** Execute one admitted operation through the serial per-Program queue. */
    GhidraClient.prototype.callTool = function (operation_1, parameters_1) {
        return __awaiter(this, arguments, void 0, function (operation, parameters, options) {
            var started;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.start(options.signal, options.progress)];
                    case 1:
                        started = _a.sent();
                        if (!started.ok)
                            return [2 /*return*/, started];
                        return [2 /*return*/, __classPrivateFieldGet(this, _GhidraClient_requestQueue, "f").run(operation, parameters, options.signal === undefined ? {} : { signal: options.signal })];
                }
            });
        });
    };
    /** Dispatch against the connected bridge without invoking startup or retry. */
    GhidraClient.prototype.callToolIfReady = function (operation, parameters, options) {
        if (options === void 0) { options = {}; }
        if (!this.isReady())
            return Promise.resolve(undefined);
        return __classPrivateFieldGet(this, _GhidraClient_requestQueue, "f").run(operation, parameters, options.signal === undefined ? {} : { signal: options.signal });
    };
    /** Read the private immutable source for format parsers that require captured bytes. */
    GhidraClient.prototype.readTargetSnapshot = function (maximumBytes, signal) {
        var _this = this;
        return __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_withTargetSnapshot).call(this, function (handle, initial, path) { return __awaiter(_this, void 0, void 0, function () {
            var bytes;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (maximumBytes !== undefined &&
                            (!Number.isSafeInteger(maximumBytes) || maximumBytes < 0))
                            throw new RangeError("Snapshot byte limit must be a safe integer");
                        if (maximumBytes !== undefined && initial.size > maximumBytes)
                            return [2 /*return*/, {
                                    kind: "over-capacity",
                                    sourceBytesAtLeast: initial.size,
                                    maximumBytes: maximumBytes,
                                }];
                        return [4 /*yield*/, (0, BoundedFileBytes_js_1.readBoundedFileBytes)(handle, maximumBytes !== null && maximumBytes !== void 0 ? maximumBytes : initial.size, signal, initial.size)];
                    case 1:
                        bytes = _a.sent();
                        if (bytes === undefined || bytes.length !== initial.size)
                            throw new RegularFile_js_1.RegularFileChangedError(path);
                        return [2 /*return*/, { kind: "captured", bytes: bytes }];
                }
            });
        }); }, signal);
    };
    /** Measure the complete snapshot identity without retaining its bytes in memory. */
    GhidraClient.prototype.hashTargetSnapshot = function (signal) {
        var _this = this;
        return __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_withTargetSnapshot).call(this, function (handle, initial, path) { return __awaiter(_this, void 0, void 0, function () {
            var hash, bytes, _a, _b, _c, chunk, e_1_1;
            var _d, e_1, _e, _f;
            return __generator(this, function (_g) {
                switch (_g.label) {
                    case 0:
                        hash = (0, node_crypto_1.createHash)("sha256");
                        bytes = 0;
                        _g.label = 1;
                    case 1:
                        _g.trys.push([1, 6, 7, 12]);
                        _a = true, _b = __asyncValues((0, readFileHandleChunks_js_1.readFileHandleChunks)(handle, {
                            end: initial.size,
                            signal: signal,
                        }));
                        _g.label = 2;
                    case 2: return [4 /*yield*/, _b.next()];
                    case 3:
                        if (!(_c = _g.sent(), _d = _c.done, !_d)) return [3 /*break*/, 5];
                        _f = _c.value;
                        _a = false;
                        chunk = _f;
                        bytes += chunk.length;
                        if (bytes > initial.size)
                            throw new RegularFile_js_1.RegularFileChangedError(path);
                        hash.update(chunk);
                        _g.label = 4;
                    case 4:
                        _a = true;
                        return [3 /*break*/, 2];
                    case 5: return [3 /*break*/, 12];
                    case 6:
                        e_1_1 = _g.sent();
                        e_1 = { error: e_1_1 };
                        return [3 /*break*/, 12];
                    case 7:
                        _g.trys.push([7, , 10, 11]);
                        if (!(!_a && !_d && (_e = _b.return))) return [3 /*break*/, 9];
                        return [4 /*yield*/, _e.call(_b)];
                    case 8:
                        _g.sent();
                        _g.label = 9;
                    case 9: return [3 /*break*/, 11];
                    case 10:
                        if (e_1) throw e_1.error;
                        return [7 /*endfinally*/];
                    case 11: return [7 /*endfinally*/];
                    case 12:
                        if (bytes !== initial.size)
                            throw new RegularFile_js_1.RegularFileChangedError(path);
                        return [2 /*return*/, { sha256: hash.digest("hex"), bytes: bytes }];
                }
            });
        }); }, signal);
    };
    /** Stop the owned process group and remove all project/runtime artifacts. */
    GhidraClient.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var cause_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_requestClose).call(this, false)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/, (0, result_js_1.ok)(null)];
                    case 2:
                        cause_1 = _a.sent();
                        return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_cleanupError).call(this, cause_1))];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    /** True only after the authenticated startup handshake has completed. */
    GhidraClient.prototype.isReady = function () {
        return (__classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_startupSucceeded).call(this) &&
            __classPrivateFieldGet(this, _GhidraClient_socket, "f") !== undefined &&
            !__classPrivateFieldGet(this, _GhidraClient_socket, "f").destroyed &&
            !__classPrivateFieldGet(this, _GhidraClient_closing, "f") &&
            __classPrivateFieldGet(this, _GhidraClient_closePromise, "f") === undefined);
    };
    /** Observed failures that prevent a retained session from being reused. */
    GhidraClient.prototype.operationHealthSnapshot = function () {
        var _a, _b, _c;
        var exit = (_a = __classPrivateFieldGet(this, _GhidraClient_process, "f")) === null || _a === void 0 ? void 0 : _a.observedExit();
        var state = exit !== undefined
            ? "exited"
            : ((_b = __classPrivateFieldGet(this, _GhidraClient_socket, "f")) === null || _b === void 0 ? void 0 : _b.destroyed) === true
                ? "unreachable"
                : !__classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_startupSucceeded).call(this) &&
                    (__classPrivateFieldGet(this, _GhidraClient_startupAttempt, "f") === undefined ||
                        __classPrivateFieldGet(this, _GhidraClient_startupAttempt, "f").settled) &&
                    __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_hasOwnedResources).call(this)
                    ? "unknown"
                    : undefined;
        if (state === undefined)
            return undefined;
        return {
            state: state,
            stage: null,
            retryAction: (0, providerOperationHealth_js_1.providerRetryAction)(state),
            exitCode: (_c = exit === null || exit === void 0 ? void 0 : exit.code) !== null && _c !== void 0 ? _c : null,
            requests: [],
        };
    };
    /** Latest bounded local diagnostics, with bearer material redacted. */
    GhidraClient.prototype.diagnostics = function () {
        return structuredClone(__classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_diagnostics).call(this));
    };
    /** Latest token-verified launcher lineage for the active run. */
    GhidraClient.prototype.runtimeLineage = function () {
        return __classPrivateFieldGet(this, _GhidraClient_lineage, "f").snapshot();
    };
    return GhidraClient;
}());
exports.GhidraClient = GhidraClient;
_GhidraClient_options = new WeakMap(), _GhidraClient_logger = new WeakMap(), _GhidraClient_pending = new WeakMap(), _GhidraClient_socket = new WeakMap(), _GhidraClient_detachSocket = new WeakMap(), _GhidraClient_launch = new WeakMap(), _GhidraClient_process = new WeakMap(), _GhidraClient_runtimeRoot = new WeakMap(), _GhidraClient_socketRoot = new WeakMap(), _GhidraClient_endpointPath = new WeakMap(), _GhidraClient_snapshotPath = new WeakMap(), _GhidraClient_snapshotOwners = new WeakMap(), _GhidraClient_fileResources = new WeakMap(), _GhidraClient_cleanupFailures = new WeakMap(), _GhidraClient_targetAdmission = new WeakMap(), _GhidraClient_token = new WeakMap(), _GhidraClient_authenticationTokens = new WeakMap(), _GhidraClient_runId = new WeakMap(), _GhidraClient_lineage = new WeakMap(), _GhidraClient_nextId = new WeakMap(), _GhidraClient_closing = new WeakMap(), _GhidraClient_processSnapshot = new WeakMap(), _GhidraClient_startupOutputCheckpoint = new WeakMap(), _GhidraClient_activeOutputCheckpoint = new WeakMap(), _GhidraClient_outputDrainPromise = new WeakMap(), _GhidraClient_outputDrainIncomplete = new WeakMap(), _GhidraClient_lastDiagnostics = new WeakMap(), _GhidraClient_startupAttempt = new WeakMap(), _GhidraClient_closePromise = new WeakMap(), _GhidraClient_failure = new WeakMap(), _GhidraClient_wire = new WeakMap(), _GhidraClient_requestQueue = new WeakMap(), _GhidraClient_responseRouter = new WeakMap(), _GhidraClient_responseBuffer = new WeakMap(), _GhidraClient_onSocketData = new WeakMap(), _GhidraClient_onSocketError = new WeakMap(), _GhidraClient_onSocketClose = new WeakMap(), _GhidraClient_instances = new WeakSet(), _GhidraClient_waitForStartup = function _GhidraClient_waitForStartup(attempt, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var waited;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, attempt.wait(signal)];
                case 1:
                    waited = _a.sent();
                    if (waited.status === "completed")
                        return [2 /*return*/, waited.value];
                    if (waited.status === "stopped" && !waited.value.ok)
                        return [2 /*return*/, waited.value];
                    return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_startupWaitCancellation).call(this, signal))];
            }
        });
    });
}, _GhidraClient_retryAfterAbortedStartup = function _GhidraClient_retryAfterAbortedStartup(attempt, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var signalAborted, waited;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    signalAborted = function () { return (signal === null || signal === void 0 ? void 0 : signal.aborted) === true; };
                    if (signalAborted())
                        return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_startupWaitCancellation).call(this, signal))];
                    return [4 /*yield*/, (0, AbortablePromise_js_1.waitForAbortable)(attempt.promise, signal)];
                case 1:
                    waited = _a.sent();
                    if (waited === AbortablePromise_js_1.ABORTED || (waited.ok && signalAborted()))
                        return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_startupWaitCancellation).call(this, signal))];
                    if (waited.ok || waited.error.cleanupFailure !== undefined)
                        return [2 /*return*/, waited];
                    return [2 /*return*/, this.start(signal)];
            }
        });
    });
}, _GhidraClient_reportStartupWait = function _GhidraClient_reportStartupWait(started, signal, progress) {
    return __awaiter(this, void 0, void 0, function () {
        var startedAt, active, reporting, timer;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    startedAt = performance.now();
                    active = true;
                    reporting = false;
                    timer = setInterval(function () {
                        if (!active || reporting || (signal === null || signal === void 0 ? void 0 : signal.aborted))
                            return;
                        reporting = true;
                        void Promise.resolve()
                            .then(function () {
                            if (!active || (signal === null || signal === void 0 ? void 0 : signal.aborted))
                                return;
                            return progress.report({
                                phase: "ghidra_startup",
                                completed: 0,
                                total: null,
                                message: "Waiting for Ghidra startup (".concat(String(Math.floor((performance.now() - startedAt) / 1000)), "s elapsed); import, auto-analysis and bridge readiness may still be pending"),
                            });
                        })
                            // Notification failure does not release the owned startup process.
                            .catch(function () { })
                            .finally(function () {
                            reporting = false;
                        });
                    }, 10000);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, , 3, 4]);
                    return [4 /*yield*/, started];
                case 2: return [2 /*return*/, _a.sent()];
                case 3:
                    active = false;
                    clearInterval(timer);
                    return [7 /*endfinally*/];
                case 4: return [2 /*return*/];
            }
        });
    });
}, _GhidraClient_withTargetSnapshot = function _GhidraClient_withTargetSnapshot(read, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var path, handle, owner, result, initial, value, after, cause_2, closeFailure_1, cause_3, primary, cancellation;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    path = __classPrivateFieldGet(this, _GhidraClient_snapshotPath, "f");
                    if (path === undefined)
                        return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _GhidraClient_failure, "f").call(this, "protocol", "Ghidra target snapshot is unavailable before startup or after close"))];
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 12, , 13]);
                    return [4 /*yield*/, (0, RegularFile_js_1.openRegularFile)(path, {
                            symlinks: "reject",
                            signal: signal,
                        })];
                case 2:
                    handle = _a.sent();
                    owner = new OwnedFileHandle_js_1.OwnedFileHandle(handle);
                    __classPrivateFieldGet(this, _GhidraClient_snapshotOwners, "f").add(owner);
                    result = void 0;
                    _a.label = 3;
                case 3:
                    _a.trys.push([3, 7, , 8]);
                    return [4 /*yield*/, handle.stat()];
                case 4:
                    initial = _a.sent();
                    (0, RegularFile_js_1.assertRegularFileActive)(signal);
                    if (!Number.isSafeInteger(initial.size) || initial.size < 0)
                        throw new RangeError("Snapshot size must be a safe integer");
                    return [4 /*yield*/, read(handle, initial, path)];
                case 5:
                    value = _a.sent();
                    (0, RegularFile_js_1.assertRegularFileActive)(signal);
                    return [4 /*yield*/, handle.stat()];
                case 6:
                    after = _a.sent();
                    (0, RegularFile_js_1.assertRegularFileActive)(signal);
                    if (!(0, RegularFile_js_1.sameRegularFileState)(initial, after))
                        throw new RegularFile_js_1.RegularFileChangedError(path);
                    result = (0, result_js_1.ok)(value);
                    return [3 /*break*/, 8];
                case 7:
                    cause_2 = _a.sent();
                    result = (0, result_js_1.err)(cause_2);
                    return [3 /*break*/, 8];
                case 8:
                    _a.trys.push([8, 10, , 11]);
                    return [4 /*yield*/, owner.close()];
                case 9:
                    _a.sent();
                    __classPrivateFieldGet(this, _GhidraClient_snapshotOwners, "f").delete(owner);
                    return [3 /*break*/, 11];
                case 10:
                    closeFailure_1 = _a.sent();
                    throw new AggregateError(result.ok ? [closeFailure_1] : [result.error, closeFailure_1], "Ghidra target snapshot read or descriptor cleanup failed");
                case 11:
                    if (!result.ok)
                        throw result.error;
                    return [2 /*return*/, result];
                case 12:
                    cause_3 = _a.sent();
                    if (cause_3 instanceof RegularFile_js_1.RegularFileAdmissionFailure)
                        __classPrivateFieldGet(this, _GhidraClient_snapshotOwners, "f").add(cause_3.owner);
                    primary = cause_3 instanceof RegularFile_js_1.RegularFileAdmissionFailure ? cause_3.cause : cause_3;
                    cancellation = (0, OwnedRegularFile_js_1.regularFileCancellation)(primary);
                    return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _GhidraClient_failure, "f").call(this, cancellation !== undefined || (signal === null || signal === void 0 ? void 0 : signal.aborted) === true
                            ? "cancelled"
                            : "protocol", "Ghidra target snapshot could not be read for load-image verification", cancellation === undefined ||
                            cause_3 instanceof RegularFile_js_1.RegularFileAdmissionFailure
                            ? cause_3
                            : cancellation.reason, cancellation === undefined ? {} : { cancellation: cancellation }))];
                case 13: return [2 /*return*/];
            }
        });
    });
}, _GhidraClient_startupWaitCancellation = function _GhidraClient_startupWaitCancellation(signal) {
    return __classPrivateFieldGet(this, _GhidraClient_failure, "f").call(this, "cancelled", "Ghidra startup wait was cancelled", signal === null || signal === void 0 ? void 0 : signal.reason, signal === undefined ? {} : { cancellation: { reason: signal.reason } });
}, _GhidraClient_startupSucceeded = function _GhidraClient_startupSucceeded() {
    var _a;
    var startup = (_a = __classPrivateFieldGet(this, _GhidraClient_startupAttempt, "f")) === null || _a === void 0 ? void 0 : _a.settlement;
    return (startup === null || startup === void 0 ? void 0 : startup.status) === "completed" && startup.value.ok;
}, _GhidraClient_cleanupError = function _GhidraClient_cleanupError(cause) {
    var _a, _b, _c;
    if (cause instanceof analysisErrorBase_js_1.AnalysisError && cause.cleanupIncomplete)
        return cause;
    var failure = new providerCleanupError_js_1.ProviderCleanupError("ghidra", __spreadArray(__spreadArray(__spreadArray(__spreadArray([], (__classPrivateFieldGet(this, _GhidraClient_process, "f") === undefined ? [] : ["ghidra-process"]), true), (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure
        ? ((_b = (_a = cause.cleanup) === null || _a === void 0 ? void 0 : _a.resources) !== null && _b !== void 0 ? _b : [])
        : []), true), (__classPrivateFieldGet(this, _GhidraClient_snapshotOwners, "f").size === 0
        ? []
        : [(_c = __classPrivateFieldGet(this, _GhidraClient_snapshotPath, "f")) !== null && _c !== void 0 ? _c : "Ghidra snapshot descriptor"]), true), [__classPrivateFieldGet(this, _GhidraClient_runtimeRoot, "f"), __classPrivateFieldGet(this, _GhidraClient_socketRoot, "f")].flatMap(function (root) {
        return root === undefined ? [] : [root.path];
    }), true), {
        reason: cause instanceof Error ? cause.message : String(cause),
        diagnostics: __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_diagnostics).call(this),
    }, { cause: cause });
    __classPrivateFieldGet(this, _GhidraClient_cleanupFailures, "f").add(failure);
    return failure;
}, _GhidraClient_startupFailure = function _GhidraClient_startupFailure(primary, deadline) {
    return __awaiter(this, void 0, void 0, function () {
        var refreshed, cause_4;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_drainOutputBounded).call(this, deadline === null || deadline === void 0 ? void 0 : deadline.signal)];
                case 1:
                    _a.sent();
                    refreshed = __classPrivateFieldGet(this, _GhidraClient_failure, "f").call(this, primary.kind, primary.message, primary.cause, __assign(__assign(__assign({}, (primary.cancellation === undefined
                        ? {}
                        : { cancellation: primary.cancellation })), (primary.timeoutMs === undefined
                        ? {}
                        : { timeoutMs: primary.timeoutMs })), (primary.remoteCode === undefined
                        ? {}
                        : { remoteCode: primary.remoteCode })));
                    primary = primary.withDiagnostics(refreshed.diagnostics, refreshed.message);
                    _a.label = 2;
                case 2:
                    _a.trys.push([2, 4, , 5]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_cleanup).call(this)];
                case 3:
                    _a.sent();
                    return [2 /*return*/, (0, result_js_1.err)(primary)];
                case 4:
                    cause_4 = _a.sent();
                    return [2 /*return*/, (0, result_js_1.err)(primary.withCleanupFailure(__classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_cleanupError).call(this, cause_4)))];
                case 5: return [2 /*return*/];
            }
        });
    });
}, _GhidraClient_requestClose = function _GhidraClient_requestClose(forceStop) {
    var _this = this;
    var _a;
    var starting = __classPrivateFieldGet(this, _GhidraClient_startupAttempt, "f");
    starting === null || starting === void 0 ? void 0 : starting.close();
    __classPrivateFieldSet(this, _GhidraClient_closePromise, (_a = __classPrivateFieldGet(this, _GhidraClient_closePromise, "f")) !== null && _a !== void 0 ? _a : Promise.resolve().then(function () {
        return __classPrivateFieldGet(_this, _GhidraClient_instances, "m", _GhidraClient_close).call(_this, starting, forceStop);
    }), "f");
    return __classPrivateFieldGet(this, _GhidraClient_closePromise, "f");
}, _GhidraClient_stopAfterActiveCancellation = function _GhidraClient_stopAfterActiveCancellation() {
    var _this = this;
    return __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_requestClose).call(this, true).then(function () { return (0, result_js_1.ok)(null); }, function (cause) {
        __classPrivateFieldGet(_this, _GhidraClient_logger, "f").error({ error: cause instanceof Error ? cause.message : String(cause) }, "Ghidra cleanup after active request cancellation failed");
        return (0, result_js_1.err)(__classPrivateFieldGet(_this, _GhidraClient_instances, "m", _GhidraClient_cleanupError).call(_this, cause));
    });
}, _GhidraClient_start = function _GhidraClient_start(signal) {
    return __awaiter(this, void 0, void 0, function () {
        var deadline, result, cause_5;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (signal.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_startupWaitCancellation).call(this, signal))];
                    if (__classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_hasOwnedResources).call(this))
                        return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _GhidraClient_failure, "f").call(this, "protocol", "Ghidra client is already started"))];
                    __classPrivateFieldSet(this, _GhidraClient_lastDiagnostics, {}, "f");
                    __classPrivateFieldSet(this, _GhidraClient_processSnapshot, undefined, "f");
                    __classPrivateFieldSet(this, _GhidraClient_startupOutputCheckpoint, undefined, "f");
                    __classPrivateFieldSet(this, _GhidraClient_activeOutputCheckpoint, undefined, "f");
                    __classPrivateFieldSet(this, _GhidraClient_outputDrainPromise, undefined, "f");
                    __classPrivateFieldSet(this, _GhidraClient_outputDrainIncomplete, false, "f");
                    deadline = new ProviderDeadline_js_1.ProviderStartupDeadline(__classPrivateFieldGet(this, _GhidraClient_options, "f").startupTimeoutMs, signal);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, 4, 5]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_startWithin).call(this, deadline)];
                case 2:
                    result = _a.sent();
                    return [2 /*return*/, result.ok && deadline.signal.aborted
                            ? __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_startupInterrupted).call(this, deadline)
                            : result];
                case 3:
                    cause_5 = _a.sent();
                    if (cause_5 instanceof GhidraSessionError_js_1.GhidraSessionError)
                        return [2 /*return*/, (0, result_js_1.err)(cause_5)];
                    throw cause_5;
                case 4:
                    deadline.dispose();
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    });
}, _GhidraClient_hasOwnedResources = function _GhidraClient_hasOwnedResources() {
    return (__classPrivateFieldGet(this, _GhidraClient_process, "f") !== undefined ||
        __classPrivateFieldGet(this, _GhidraClient_launch, "f") !== undefined ||
        __classPrivateFieldGet(this, _GhidraClient_socket, "f") !== undefined ||
        __classPrivateFieldGet(this, _GhidraClient_runtimeRoot, "f") !== undefined ||
        __classPrivateFieldGet(this, _GhidraClient_socketRoot, "f") !== undefined ||
        __classPrivateFieldGet(this, _GhidraClient_snapshotOwners, "f").size > 0 ||
        __classPrivateFieldGet(this, _GhidraClient_fileResources, "f").hasPending);
}, _GhidraClient_startWithin = function _GhidraClient_startWithin(deadline) {
    return __awaiter(this, void 0, void 0, function () {
        var _a, cause_6, endpoint, allocated, cause_7, failure, snapshot, cause_8, failure, launched, partialLaunch, producerFailure, interrupted, failure, completed, cause_9;
        var _this = this;
        var _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    _c.trys.push([0, 2, , 3]);
                    _a = [this, _GhidraClient_runtimeRoot];
                    return [4 /*yield*/, PrivateRuntimeRoot_js_1.PrivateRuntimeRoot.create({
                            parent: SESSION_ROOT,
                            prefix: "rea-ghidra-",
                            platform: __classPrivateFieldGet(this, _GhidraClient_options, "f").platform,
                        })];
                case 1:
                    __classPrivateFieldSet.apply(void 0, _a.concat([_c.sent(), "f"]));
                    return [3 /*break*/, 3];
                case 2:
                    cause_6 = _c.sent();
                    return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _GhidraClient_failure, "f").call(this, "start", "Ghidra runtime root creation failed", cause_6))];
                case 3:
                    if (deadline.signal.aborted)
                        return [2 /*return*/, __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_startupInterrupted).call(this, deadline)];
                    _c.label = 4;
                case 4:
                    _c.trys.push([4, 6, , 7]);
                    return [4 /*yield*/, (0, GhidraTransport_js_1.createGhidraEndpoint)(__classPrivateFieldGet(this, _GhidraClient_runtimeRoot, "f").path, __classPrivateFieldGet(this, _GhidraClient_options, "f").transport, __classPrivateFieldGet(this, _GhidraClient_options, "f").platform)];
                case 5:
                    allocated = _c.sent();
                    endpoint = allocated.endpoint;
                    __classPrivateFieldSet(this, _GhidraClient_socketRoot, allocated.socketRoot, "f");
                    __classPrivateFieldSet(this, _GhidraClient_endpointPath, endpoint.path, "f");
                    return [3 /*break*/, 7];
                case 6:
                    cause_7 = _c.sent();
                    failure = __classPrivateFieldGet(this, _GhidraClient_failure, "f").call(this, "start", "Ghidra private endpoint allocation failed", cause_7);
                    return [2 /*return*/, __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_startupFailure).call(this, failure, deadline)];
                case 7:
                    _c.trys.push([7, 9, , 10]);
                    return [4 /*yield*/, (0, GhidraTargetSnapshot_js_1.createGhidraTargetSnapshot)(__classPrivateFieldGet(this, _GhidraClient_options, "f").targetPath, __classPrivateFieldGet(this, _GhidraClient_runtimeRoot, "f").path, __classPrivateFieldGet(this, _GhidraClient_options, "f").targetSha256, {
                            signal: deadline.signal,
                            platform: __classPrivateFieldGet(this, _GhidraClient_options, "f").platform,
                            resourceScope: __classPrivateFieldGet(this, _GhidraClient_fileResources, "f"),
                        })];
                case 8:
                    snapshot = _c.sent();
                    __classPrivateFieldSet(this, _GhidraClient_snapshotPath, snapshot.path, "f");
                    __classPrivateFieldSet(this, _GhidraClient_targetAdmission, snapshot.admission, "f");
                    return [3 /*break*/, 10];
                case 9:
                    cause_8 = _c.sent();
                    failure = cause_8 instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause_8.reason === "cancelled"
                        ? __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_interruptionFailure).call(this, deadline, (0, ArtifactFileOperation_js_1.artifactFileCancellationCause)(cause_8))
                        : __classPrivateFieldGet(this, _GhidraClient_failure, "f").call(this, "start", "Ghidra target snapshot failed admission", cause_8);
                    // Snapshot finalization has settled and no launcher exists yet. Preserve
                    // its producer outcome rather than reclassifying from a later deadline.
                    return [2 /*return*/, __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_startupFailure).call(this, failure)];
                case 10:
                    if (deadline.signal.aborted)
                        return [2 /*return*/, __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_startupInterrupted).call(this, deadline)];
                    __classPrivateFieldSet(this, _GhidraClient_token, (0, node_crypto_1.randomBytes)(32).toString("hex"), "f");
                    __classPrivateFieldGet(this, _GhidraClient_authenticationTokens, "f").add(__classPrivateFieldGet(this, _GhidraClient_token, "f"));
                    __classPrivateFieldGet(this, _GhidraClient_lineage, "f").reset();
                    __classPrivateFieldSet(this, _GhidraClient_runId, (_b = __classPrivateFieldGet(this, _GhidraClient_options, "f").runId) !== null && _b !== void 0 ? _b : (0, node_crypto_1.randomUUID)(), "f");
                    return [4 /*yield*/, __classPrivateFieldGet(this, _GhidraClient_options, "f").launcher
                            .launch({
                            runtimeRoot: __classPrivateFieldGet(this, _GhidraClient_runtimeRoot, "f").path,
                            transport: endpoint.transport,
                            endpointPath: endpoint.path,
                            token: __classPrivateFieldGet(this, _GhidraClient_token, "f"),
                            runId: __classPrivateFieldGet(this, _GhidraClient_runId, "f"),
                            targetPath: __classPrivateFieldGet(this, _GhidraClient_snapshotPath, "f"),
                            targetSha256: __classPrivateFieldGet(this, _GhidraClient_options, "f").targetSha256,
                            providerVersion: __classPrivateFieldGet(this, _GhidraClient_options, "f").providerVersion,
                            profileDigest: __classPrivateFieldGet(this, _GhidraClient_options, "f").profileDigest,
                        }, { signal: deadline.signal, resourceScope: __classPrivateFieldGet(this, _GhidraClient_fileResources, "f") })
                            .catch(function (cause) {
                            return (0, result_js_1.err)(__classPrivateFieldGet(_this, _GhidraClient_failure, "f").call(_this, "start", "Ghidra launcher failed", cause));
                        })];
                case 11:
                    launched = _c.sent();
                    if (!launched.ok) {
                        partialLaunch = launched.error instanceof GhidraLauncher_js_1.GhidraLaunchError
                            ? launched.error.partialLaunch
                            : undefined;
                        if (partialLaunch !== undefined) {
                            __classPrivateFieldSet(this, _GhidraClient_launch, partialLaunch, "f");
                            __classPrivateFieldSet(this, _GhidraClient_process, new ProviderProcess_js_1.ProviderProcessSupervisor(partialLaunch, {
                                maxDiagnosticBytes: GhidraDiagnostics_js_1.GHIDRA_PROCESS_DIAGNOSTIC_BYTES,
                                onDiagnostic: function (event) { return __classPrivateFieldGet(_this, _GhidraClient_instances, "m", _GhidraClient_onProcessDiagnostic).call(_this, event); },
                            }), "f");
                            __classPrivateFieldSet(this, _GhidraClient_startupOutputCheckpoint, __classPrivateFieldGet(this, _GhidraClient_process, "f").checkpointOutput(), "f");
                        }
                        producerFailure = launched.error instanceof GhidraLauncher_js_1.GhidraLaunchError
                            ? launched.error.primaryFailure
                            : undefined;
                        interrupted = launched.error instanceof analysisErrorCore_js_1.AnalysisCancelledError ||
                            producerFailure instanceof analysisErrorCore_js_1.AnalysisCancelledError ||
                            (producerFailure === undefined && deadline.signal.aborted);
                        failure = interrupted
                            ? __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_interruptionFailure).call(this, deadline, launched.error)
                            : launched.error instanceof GhidraSessionError_js_1.GhidraSessionError
                                ? launched.error
                                : __classPrivateFieldGet(this, _GhidraClient_failure, "f").call(this, "start", launched.error.message, launched.error);
                        return [2 /*return*/, __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_startupFailure).call(this, failure, deadline)];
                    }
                    __classPrivateFieldSet(this, _GhidraClient_launch, launched.value, "f");
                    __classPrivateFieldSet(this, _GhidraClient_process, new ProviderProcess_js_1.ProviderProcessSupervisor(launched.value, {
                        maxDiagnosticBytes: GhidraDiagnostics_js_1.GHIDRA_PROCESS_DIAGNOSTIC_BYTES,
                        onDiagnostic: function (event) { return __classPrivateFieldGet(_this, _GhidraClient_instances, "m", _GhidraClient_onProcessDiagnostic).call(_this, event); },
                    }), "f");
                    __classPrivateFieldSet(this, _GhidraClient_startupOutputCheckpoint, __classPrivateFieldGet(this, _GhidraClient_process, "f").checkpointOutput(), "f");
                    return [4 /*yield*/, __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_connectAndHandshake).call(this, endpoint, deadline)];
                case 12:
                    completed = _c.sent();
                    if (!completed.ok)
                        return [2 /*return*/, __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_startupFailure).call(this, completed.error, deadline)];
                    _c.label = 13;
                case 13:
                    _c.trys.push([13, 15, , 16]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _GhidraClient_lineage, "f").observe(__classPrivateFieldGet(this, _GhidraClient_launch, "f"))];
                case 14:
                    _c.sent();
                    return [3 /*break*/, 16];
                case 15:
                    cause_9 = _c.sent();
                    return [2 /*return*/, __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_startupFailure).call(this, __classPrivateFieldGet(this, _GhidraClient_failure, "f").call(this, "start", "Ghidra process lineage observation failed", cause_9), deadline)];
                case 16:
                    if (deadline.signal.aborted)
                        return [2 /*return*/, __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_startupInterrupted).call(this, deadline)];
                    __classPrivateFieldSet(this, _GhidraClient_startupOutputCheckpoint, undefined, "f");
                    __classPrivateFieldGet(this, _GhidraClient_requestQueue, "f").reopen();
                    return [2 /*return*/, completed];
            }
        });
    });
}, _GhidraClient_connectAndHandshake = function _GhidraClient_connectAndHandshake(endpoint, deadline) {
    return __awaiter(this, void 0, void 0, function () {
        var attempt, connected, completed;
        var _this = this;
        var _a, _b, _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    attempt = 0;
                    _d.label = 1;
                case 1: return [4 /*yield*/, __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_connect).call(this, endpoint, deadline)];
                case 2:
                    connected = _d.sent();
                    if (!connected.ok)
                        return [2 /*return*/, connected];
                    return [4 /*yield*/, (0, GhidraClientStartup_js_1.completeGhidraStartupHandshake)({
                            deadline: deadline,
                            request: function (method, params, requestOptions) {
                                return __classPrivateFieldGet(_this, _GhidraClient_wire, "f").request(method, params, requestOptions);
                            },
                            parseSessionInfo: function (value) { return __classPrivateFieldGet(_this, _GhidraClient_instances, "m", _GhidraClient_parseSessionInfo).call(_this, value); },
                            failure: __classPrivateFieldGet(this, _GhidraClient_failure, "f"),
                            startupTimeoutMs: __classPrivateFieldGet(this, _GhidraClient_options, "f").startupTimeoutMs,
                        })];
                case 3:
                    completed = _d.sent();
                    if (completed.ok ||
                        completed.error.kind !== "process" ||
                        endpoint.transport !== "authenticated-loopback-tcp" ||
                        attempt >= 2 ||
                        deadline.signal.aborted ||
                        __classPrivateFieldGet(this, _GhidraClient_closing, "f") ||
                        ((_a = __classPrivateFieldGet(this, _GhidraClient_process, "f")) === null || _a === void 0 ? void 0 : _a.observedExit()) !== undefined)
                        return [2 /*return*/, completed];
                    (_b = __classPrivateFieldGet(this, _GhidraClient_detachSocket, "f")) === null || _b === void 0 ? void 0 : _b.call(this);
                    __classPrivateFieldSet(this, _GhidraClient_detachSocket, undefined, "f");
                    (_c = __classPrivateFieldGet(this, _GhidraClient_socket, "f")) === null || _c === void 0 ? void 0 : _c.destroy();
                    __classPrivateFieldSet(this, _GhidraClient_socket, undefined, "f");
                    __classPrivateFieldGet(this, _GhidraClient_responseBuffer, "f").reset();
                    _d.label = 4;
                case 4:
                    attempt += 1;
                    return [3 /*break*/, 1];
                case 5: return [2 /*return*/];
            }
        });
    });
}, _GhidraClient_connect = function _GhidraClient_connect(endpoint, deadline) {
    return __awaiter(this, void 0, void 0, function () {
        var connected;
        var _this = this;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, GhidraSocketConnection_js_1.connectGhidraSocket)({
                        endpoint: endpoint,
                        deadline: deadline,
                        resourceScope: __classPrivateFieldGet(this, _GhidraClient_fileResources, "f"),
                        failure: __classPrivateFieldGet(this, _GhidraClient_failure, "f"),
                        isClosed: function () { return __classPrivateFieldGet(_this, _GhidraClient_closing, "f"); },
                        processExited: function () { var _a; return ((_a = __classPrivateFieldGet(_this, _GhidraClient_process, "f")) === null || _a === void 0 ? void 0 : _a.observedExit()) !== undefined; },
                        startupTimeoutMs: __classPrivateFieldGet(this, _GhidraClient_options, "f").startupTimeoutMs,
                        handlers: {
                            data: __classPrivateFieldGet(this, _GhidraClient_onSocketData, "f"),
                            error: __classPrivateFieldGet(this, _GhidraClient_onSocketError, "f"),
                            close: __classPrivateFieldGet(this, _GhidraClient_onSocketClose, "f"),
                        },
                    })];
                case 1:
                    connected = _a.sent();
                    if (!connected.ok)
                        return [2 /*return*/, connected];
                    __classPrivateFieldSet(this, _GhidraClient_socket, connected.value.socket, "f");
                    __classPrivateFieldSet(this, _GhidraClient_detachSocket, connected.value.detach, "f");
                    return [2 /*return*/, (0, result_js_1.ok)(undefined)];
            }
        });
    });
}, _GhidraClient_parseSessionInfo = function _GhidraClient_parseSessionInfo(value) {
    var runId = __classPrivateFieldGet(this, _GhidraClient_runId, "f");
    if (runId === undefined)
        return (0, result_js_1.err)(__classPrivateFieldGet(this, _GhidraClient_failure, "f").call(this, "protocol", "Ghidra run identity is missing"));
    var parsed = (0, GhidraSessionValues_js_1.parseGhidraSessionInfo)(value, __assign(__assign(__assign({ runId: runId, expectedReadOnly: __classPrivateFieldGet(this, _GhidraClient_options, "f").transport === "authenticated-loopback-tcp", providerVersion: __classPrivateFieldGet(this, _GhidraClient_options, "f").providerVersion, profileDigest: __classPrivateFieldGet(this, _GhidraClient_options, "f").profileDigest, targetSha256: __classPrivateFieldGet(this, _GhidraClient_options, "f").targetSha256 }, (__classPrivateFieldGet(this, _GhidraClient_targetAdmission, "f") === undefined
        ? {}
        : { targetAdmission: __classPrivateFieldGet(this, _GhidraClient_targetAdmission, "f") })), (__classPrivateFieldGet(this, _GhidraClient_options, "f").expectedLanguageId === undefined
        ? {}
        : { expectedLanguageId: __classPrivateFieldGet(this, _GhidraClient_options, "f").expectedLanguageId })), (__classPrivateFieldGet(this, _GhidraClient_options, "f").expectedCompilerSpecId === undefined
        ? {}
        : { expectedCompilerSpecId: __classPrivateFieldGet(this, _GhidraClient_options, "f").expectedCompilerSpecId })));
    if (parsed.ok)
        return parsed;
    return (0, result_js_1.err)(__classPrivateFieldGet(this, _GhidraClient_failure, "f").call(this, "protocol", "Ghidra bridge handshake is invalid", parsed.error));
}, _GhidraClient_close = function _GhidraClient_close(starting, forceStop) {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, , 3, 4]);
                    // best-effort cleanup: a rejected startup must not mask close/cleanup.
                    return [4 /*yield*/, (starting === null || starting === void 0 ? void 0 : starting.promise.catch(function () { return undefined; }))];
                case 1:
                    // best-effort cleanup: a rejected startup must not mask close/cleanup.
                    _a.sent();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_cleanup).call(this, forceStop)];
                case 2:
                    _a.sent();
                    return [3 /*break*/, 4];
                case 3:
                    if (__classPrivateFieldGet(this, _GhidraClient_startupAttempt, "f") === starting)
                        __classPrivateFieldSet(this, _GhidraClient_startupAttempt, undefined, "f");
                    __classPrivateFieldSet(this, _GhidraClient_closePromise, undefined, "f");
                    return [7 /*endfinally*/];
                case 4: return [2 /*return*/];
            }
        });
    });
}, _GhidraClient_cleanup = function _GhidraClient_cleanup() {
    return __awaiter(this, arguments, void 0, function (forceStop) {
        var forcedStopFailure, socket, shutdown, stopped, _i, _a, owner, cause_10, _b, _c, failure;
        var _this = this;
        var _d, _e, _f;
        if (forceStop === void 0) { forceStop = false; }
        return __generator(this, function (_g) {
            switch (_g.label) {
                case 0:
                    __classPrivateFieldSet(this, _GhidraClient_closing, true, "f");
                    _g.label = 1;
                case 1:
                    _g.trys.push([1, , 15, 16]);
                    __classPrivateFieldGet(this, _GhidraClient_requestQueue, "f").failQueued(__classPrivateFieldGet(this, _GhidraClient_failure, "f").call(this, "process", "Ghidra session closed"));
                    socket = __classPrivateFieldGet(this, _GhidraClient_socket, "f");
                    if (!(!forceStop && socket !== undefined && !socket.destroyed)) return [3 /*break*/, 3];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _GhidraClient_wire, "f")
                            .request("shutdown", {}, { timeoutMs: SHUTDOWN_TIMEOUT_MS })
                            .catch(function (cause) {
                            return (0, result_js_1.err)(__classPrivateFieldGet(_this, _GhidraClient_failure, "f").call(_this, "process", "Ghidra shutdown request failed", cause));
                        })];
                case 2:
                    shutdown = _g.sent();
                    if (!shutdown.ok || !(0, GhidraSessionValues_js_1.isGhidraShutdownAcknowledgement)(shutdown.value))
                        __classPrivateFieldGet(this, _GhidraClient_logger, "f").warn(__assign({ status: shutdown.ok ? "invalid-acknowledgement" : "failed" }, (shutdown.ok
                            ? {}
                            : {
                                kind: shutdown.error.kind,
                                message: shutdown.error.message,
                                diagnostics: shutdown.error.diagnostics,
                            })), "Ghidra bridge shutdown was not confirmed");
                    _g.label = 3;
                case 3:
                    __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_failAll).call(this, __classPrivateFieldGet(this, _GhidraClient_failure, "f").call(this, "process", "Ghidra session closed"));
                    (_d = __classPrivateFieldGet(this, _GhidraClient_detachSocket, "f")) === null || _d === void 0 ? void 0 : _d.call(this);
                    __classPrivateFieldSet(this, _GhidraClient_detachSocket, undefined, "f");
                    socket === null || socket === void 0 ? void 0 : socket.destroy();
                    __classPrivateFieldSet(this, _GhidraClient_socket, undefined, "f");
                    if (!(__classPrivateFieldGet(this, _GhidraClient_process, "f") !== undefined)) return [3 /*break*/, 6];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _GhidraClient_process, "f").waitForExit(500)];
                case 4:
                    _g.sent();
                    __classPrivateFieldSet(this, _GhidraClient_processSnapshot, __classPrivateFieldGet(this, _GhidraClient_process, "f").snapshot(), "f");
                    return [4 /*yield*/, __classPrivateFieldGet(this, _GhidraClient_process, "f").stop()];
                case 5:
                    stopped = _g.sent();
                    __classPrivateFieldSet(this, _GhidraClient_processSnapshot, __classPrivateFieldGet(this, _GhidraClient_process, "f").snapshot(), "f");
                    if (stopped.status === "incomplete") {
                        (_f = (_e = __classPrivateFieldGet(this, _GhidraClient_options, "f")).onDiagnostic) === null || _f === void 0 ? void 0 : _f.call(_e, {
                            type: "cleanup-incomplete",
                            reason: stopped.reason,
                        });
                        __classPrivateFieldGet(this, _GhidraClient_logger, "f").warn({ reason: stopped.reason }, "Ghidra process cleanup failed closed");
                        // Keep the supervisor and private files available for a later close.
                        // A still-live JVM can recreate files if its runtime is removed here.
                        throw __classPrivateFieldGet(this, _GhidraClient_failure, "f").call(this, "process", "Ghidra process cleanup was incomplete: ".concat(stopped.reason));
                    }
                    _g.label = 6;
                case 6:
                    __classPrivateFieldSet(this, _GhidraClient_lastDiagnostics, __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_diagnostics).call(this), "f");
                    __classPrivateFieldSet(this, _GhidraClient_process, undefined, "f");
                    __classPrivateFieldSet(this, _GhidraClient_launch, undefined, "f");
                    return [4 /*yield*/, __classPrivateFieldGet(this, _GhidraClient_fileResources, "f").retryCleanup()];
                case 7:
                    _g.sent();
                    _i = 0, _a = __classPrivateFieldGet(this, _GhidraClient_snapshotOwners, "f");
                    _g.label = 8;
                case 8:
                    if (!(_i < _a.length)) return [3 /*break*/, 11];
                    owner = _a[_i];
                    return [4 /*yield*/, owner.close()];
                case 9:
                    _g.sent();
                    __classPrivateFieldGet(this, _GhidraClient_snapshotOwners, "f").delete(owner);
                    _g.label = 10;
                case 10:
                    _i++;
                    return [3 /*break*/, 8];
                case 11:
                    _g.trys.push([11, 13, , 14]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_removeRuntimeRoots).call(this)];
                case 12:
                    _g.sent();
                    return [3 /*break*/, 14];
                case 13:
                    cause_10 = _g.sent();
                    if (forceStop)
                        forcedStopFailure = { cause: cause_10 };
                    else
                        throw cause_10;
                    return [3 /*break*/, 14];
                case 14:
                    __classPrivateFieldSet(this, _GhidraClient_snapshotPath, undefined, "f");
                    __classPrivateFieldSet(this, _GhidraClient_endpointPath, undefined, "f");
                    __classPrivateFieldSet(this, _GhidraClient_token, undefined, "f");
                    __classPrivateFieldSet(this, _GhidraClient_runId, undefined, "f");
                    __classPrivateFieldGet(this, _GhidraClient_responseBuffer, "f").reset();
                    if (forcedStopFailure !== undefined)
                        throw forcedStopFailure.cause;
                    for (_b = 0, _c = __classPrivateFieldGet(this, _GhidraClient_cleanupFailures, "f"); _b < _c.length; _b++) {
                        failure = _c[_b];
                        failure.resolveCleanup();
                    }
                    __classPrivateFieldGet(this, _GhidraClient_cleanupFailures, "f").clear();
                    return [3 /*break*/, 16];
                case 15:
                    __classPrivateFieldSet(this, _GhidraClient_closing, false, "f");
                    return [7 /*endfinally*/];
                case 16: return [2 /*return*/];
            }
        });
    });
}, _GhidraClient_removeRuntimeRoots = function _GhidraClient_removeRuntimeRoots() {
    return __awaiter(this, void 0, void 0, function () {
        var roots, leftovers, firstCause, _i, roots_1, _a, root, release, cause_11, failure;
        var _this = this;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    roots = [
                        {
                            root: __classPrivateFieldGet(this, _GhidraClient_runtimeRoot, "f"),
                            release: function () { return (__classPrivateFieldSet(_this, _GhidraClient_runtimeRoot, undefined, "f")); },
                        },
                        { root: __classPrivateFieldGet(this, _GhidraClient_socketRoot, "f"), release: function () { return (__classPrivateFieldSet(_this, _GhidraClient_socketRoot, undefined, "f")); } },
                    ];
                    leftovers = [];
                    _i = 0, roots_1 = roots;
                    _b.label = 1;
                case 1:
                    if (!(_i < roots_1.length)) return [3 /*break*/, 6];
                    _a = roots_1[_i], root = _a.root, release = _a.release;
                    if (root === undefined)
                        return [3 /*break*/, 5];
                    _b.label = 2;
                case 2:
                    _b.trys.push([2, 4, , 5]);
                    return [4 /*yield*/, root.close()];
                case 3:
                    _b.sent();
                    release();
                    return [3 /*break*/, 5];
                case 4:
                    cause_11 = _b.sent();
                    firstCause !== null && firstCause !== void 0 ? firstCause : (firstCause = cause_11);
                    leftovers.push({
                        path: root.path,
                        reason: cause_11 instanceof Error ? cause_11.message : String(cause_11),
                    });
                    return [3 /*break*/, 5];
                case 5:
                    _i++;
                    return [3 /*break*/, 1];
                case 6:
                    if (leftovers.length > 0) {
                        failure = new providerCleanupError_js_1.ProviderCleanupError("ghidra", leftovers.map(function (_a) {
                            var path = _a.path;
                            return path;
                        }), {
                            reason: "Ghidra's private runtime directory could not be removed; it is retained for a later close.",
                            leftover_paths: leftovers.map(function (_a) {
                                var path = _a.path;
                                return path;
                            }),
                            failures: leftovers.map(function (_a) {
                                var path = _a.path, reason = _a.reason;
                                return "".concat(path, ": ").concat(reason);
                            }),
                        }, { cause: firstCause });
                        __classPrivateFieldGet(this, _GhidraClient_cleanupFailures, "f").add(failure);
                        throw failure;
                    }
                    return [2 /*return*/];
            }
        });
    });
}, _GhidraClient_redactAuthentication = function _GhidraClient_redactAuthentication(value, incomplete) {
    if (incomplete === void 0) { incomplete = false; }
    for (var _i = 0, _a = __classPrivateFieldGet(this, _GhidraClient_authenticationTokens, "f"); _i < _a.length; _i++) {
        var token = _a[_i];
        var bytes = Buffer.byteLength(value);
        value = (0, ProviderDiagnosticRedaction_js_1.redactCapturedTransportCredential)({ text: value, bytes: bytes, observedBytes: bytes + (incomplete ? 1 : 0) }, token, "[REDACTED]");
    }
    return value;
}, _GhidraClient_onProcessDiagnostic = function _GhidraClient_onProcessDiagnostic(event) {
    var _a, _b, _c, _d;
    if (event.type === "output") {
        (_b = (_a = __classPrivateFieldGet(this, _GhidraClient_options, "f")).onDiagnostic) === null || _b === void 0 ? void 0 : _b.call(_a, {
            type: "launcher-output",
            stream: event.stream,
            bytes: event.bytes,
            totalBytes: event.totalBytes,
        });
        return;
    }
    if (event.type === "error") {
        __classPrivateFieldGet(this, _GhidraClient_logger, "f").warn({ message: event.message }, "Ghidra process emitted an error");
        return;
    }
    __classPrivateFieldSet(this, _GhidraClient_processSnapshot, event.snapshot, "f");
    (_d = (_c = __classPrivateFieldGet(this, _GhidraClient_options, "f")).onDiagnostic) === null || _d === void 0 ? void 0 : _d.call(_c, {
        type: "launcher-exit",
        code: event.code,
        signal: event.signal,
    });
    if (!__classPrivateFieldGet(this, _GhidraClient_closing, "f"))
        __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_failAll).call(this, __classPrivateFieldGet(this, _GhidraClient_failure, "f").call(this, "process", "Ghidra process exited"));
}, _GhidraClient_abortProtocol = function _GhidraClient_abortProtocol(message, cause) {
    var _a;
    __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_failAll).call(this, __classPrivateFieldGet(this, _GhidraClient_failure, "f").call(this, "protocol", message, cause));
    (_a = __classPrivateFieldGet(this, _GhidraClient_socket, "f")) === null || _a === void 0 ? void 0 : _a.destroy();
}, _GhidraClient_failAll = function _GhidraClient_failAll(error) {
    __classPrivateFieldGet(this, _GhidraClient_pending, "f").failAll(function () { return (0, result_js_1.err)(error); });
}, _GhidraClient_startupInterrupted = function _GhidraClient_startupInterrupted(deadline) {
    return __awaiter(this, void 0, void 0, function () {
        var failure;
        return __generator(this, function (_a) {
            failure = __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_interruptionFailure).call(this, deadline);
            return [2 /*return*/, __classPrivateFieldGet(this, _GhidraClient_instances, "m", _GhidraClient_startupFailure).call(this, failure, deadline)];
        });
    });
}, _GhidraClient_interruptionFailure = function _GhidraClient_interruptionFailure(deadline, cause) {
    if (deadline.signal.reason === SharedStartupAttempt_js_1.STARTUP_OWNER_CLOSED)
        return __classPrivateFieldGet(this, _GhidraClient_failure, "f").call(this, "process", "Ghidra session closed during startup", cause);
    return deadline.interruption === "cancelled"
        ? __classPrivateFieldGet(this, _GhidraClient_failure, "f").call(this, "cancelled", "Ghidra startup was cancelled", cause, {
            cancellation: { reason: deadline.signal.reason },
        })
        : __classPrivateFieldGet(this, _GhidraClient_failure, "f").call(this, "timeout", GhidraSessionError_js_1.GHIDRA_STARTUP_DEADLINE_ELAPSED, cause, {
            timeoutMs: deadline.timeoutMs,
        });
}, _GhidraClient_diagnostics = function _GhidraClient_diagnostics() {
    var _a, _b, _c, _d;
    var currentSnapshot = (_b = (_a = __classPrivateFieldGet(this, _GhidraClient_process, "f")) === null || _a === void 0 ? void 0 : _a.snapshot()) !== null && _b !== void 0 ? _b : __classPrivateFieldGet(this, _GhidraClient_processSnapshot, "f");
    var snapshot = __classPrivateFieldGet(this, _GhidraClient_outputDrainIncomplete, "f") && currentSnapshot !== undefined
        ? __assign(__assign({}, currentSnapshot), { diagnosticTruncated: true, outputIncomplete: true }) : currentSnapshot;
    var checkpoint = (_c = __classPrivateFieldGet(this, _GhidraClient_activeOutputCheckpoint, "f")) !== null && _c !== void 0 ? _c : __classPrivateFieldGet(this, _GhidraClient_startupOutputCheckpoint, "f");
    var scoped = checkpoint === undefined
        ? undefined
        : (_d = __classPrivateFieldGet(this, _GhidraClient_process, "f")) === null || _d === void 0 ? void 0 : _d.snapshotOutputSince(checkpoint);
    var failureOutput = scoped === undefined
        ? undefined
        : {
            stdout: (0, GhidraDiagnostics_js_1.ghidraDiagnosticStream)(scoped.snapshot.stdout, __classPrivateFieldGet(this, _GhidraClient_token, "f")),
            stderr: (0, GhidraDiagnostics_js_1.ghidraDiagnosticStream)(scoped.snapshot.stderr, __classPrivateFieldGet(this, _GhidraClient_token, "f")),
            complete: scoped.complete && !__classPrivateFieldGet(this, _GhidraClient_outputDrainIncomplete, "f"),
        };
    return (0, GhidraDiagnostics_js_1.createGhidraDiagnostics)(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign({ targetPath: __classPrivateFieldGet(this, _GhidraClient_options, "f").targetPath, targetSha256: __classPrivateFieldGet(this, _GhidraClient_options, "f").targetSha256 }, (__classPrivateFieldGet(this, _GhidraClient_targetAdmission, "f") === undefined
        ? {}
        : { targetAdmission: __classPrivateFieldGet(this, _GhidraClient_targetAdmission, "f") })), { transport: __classPrivateFieldGet(this, _GhidraClient_options, "f").transport, providerVersion: __classPrivateFieldGet(this, _GhidraClient_options, "f").providerVersion, profileDigest: __classPrivateFieldGet(this, _GhidraClient_options, "f").profileDigest }), (__classPrivateFieldGet(this, _GhidraClient_runId, "f") === undefined ? {} : { runId: __classPrivateFieldGet(this, _GhidraClient_runId, "f") })), (__classPrivateFieldGet(this, _GhidraClient_runtimeRoot, "f") === undefined
        ? {}
        : { runtimeRoot: __classPrivateFieldGet(this, _GhidraClient_runtimeRoot, "f").path })), (__classPrivateFieldGet(this, _GhidraClient_socketRoot, "f") === undefined
        ? {}
        : { socketRoot: __classPrivateFieldGet(this, _GhidraClient_socketRoot, "f").path })), (__classPrivateFieldGet(this, _GhidraClient_endpointPath, "f") === undefined
        ? {}
        : { endpointPath: __classPrivateFieldGet(this, _GhidraClient_endpointPath, "f") })), (__classPrivateFieldGet(this, _GhidraClient_launch, "f") === undefined ? {} : { launch: __classPrivateFieldGet(this, _GhidraClient_launch, "f") })), (snapshot === undefined ? {} : { snapshot: snapshot })), (__classPrivateFieldGet(this, _GhidraClient_token, "f") === undefined ? {} : { token: __classPrivateFieldGet(this, _GhidraClient_token, "f") })), { previous: __classPrivateFieldGet(this, _GhidraClient_lastDiagnostics, "f") }), (failureOutput === undefined ? {} : { failure_output: failureOutput })));
}, _GhidraClient_refreshProcessFailure = function _GhidraClient_refreshProcessFailure(failure, owner, checkpoint, token, drainIncomplete) {
    var _a, _b;
    if (owner === undefined || checkpoint === undefined)
        return failure;
    var snapshot = owner.snapshot();
    var scoped = owner.snapshotOutputSince(checkpoint);
    var incomplete = drainIncomplete || !scoped.complete;
    return failure.withDiagnostics(__assign(__assign({}, failure.diagnostics), { exit_code: (_a = snapshot.exitCode) !== null && _a !== void 0 ? _a : null, exit_signal: (_b = snapshot.signal) !== null && _b !== void 0 ? _b : null, diagnostic_truncated: snapshot.diagnosticTruncated === true || incomplete, output_incomplete: snapshot.outputIncomplete === true || drainIncomplete, stdout: (0, GhidraDiagnostics_js_1.ghidraDiagnosticStream)(snapshot.stdout, token), stderr: (0, GhidraDiagnostics_js_1.ghidraDiagnosticStream)(snapshot.stderr, token), failure_output: {
            stdout: (0, GhidraDiagnostics_js_1.ghidraDiagnosticStream)(scoped.snapshot.stdout, token),
            stderr: (0, GhidraDiagnostics_js_1.ghidraDiagnosticStream)(scoped.snapshot.stderr, token),
            complete: scoped.complete && !drainIncomplete,
        } }));
}, _GhidraClient_drainOutputBounded = function _GhidraClient_drainOutputBounded(signal) {
    var _this = this;
    if (__classPrivateFieldGet(this, _GhidraClient_outputDrainPromise, "f") !== undefined)
        return __classPrivateFieldGet(this, _GhidraClient_outputDrainPromise, "f");
    var process = __classPrivateFieldGet(this, _GhidraClient_process, "f");
    if (process === undefined)
        return Promise.resolve(true);
    var pending = process.waitForOutputClose(1000, signal).then(function (closed) {
        if (__classPrivateFieldGet(_this, _GhidraClient_process, "f") !== process)
            return;
        if (!closed)
            __classPrivateFieldSet(_this, _GhidraClient_outputDrainIncomplete, true, "f");
        var snapshot = process.snapshot();
        __classPrivateFieldSet(_this, _GhidraClient_processSnapshot, __classPrivateFieldGet(_this, _GhidraClient_outputDrainIncomplete, "f")
            ? __assign(__assign({}, snapshot), { diagnosticTruncated: true, outputIncomplete: true }) : snapshot, "f");
        return closed;
    });
    __classPrivateFieldSet(this, _GhidraClient_outputDrainPromise, pending.then(function (closed) { return closed !== null && closed !== void 0 ? closed : false; }), "f");
    return __classPrivateFieldGet(this, _GhidraClient_outputDrainPromise, "f");
};
