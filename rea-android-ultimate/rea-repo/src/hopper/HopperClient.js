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
var _HopperClient_instances, _HopperClient_options, _HopperClient_requests, _HopperClient_responses, _HopperClient_logger, _HopperClient_socket, _HopperClient_resources, _HopperClient_token, _HopperClient_lineage, _HopperClient_nextId, _HopperClient_closing, _HopperClient_launcherExitCode, _HopperClient_launcherFailureDiagnostic, _HopperClient_operationFailure, _HopperClient_startupFailureResult, _HopperClient_runId, _HopperClient_startupAttempt, _HopperClient_closePromise, _HopperClient_onSocketData, _HopperClient_onSocketError, _HopperClient_onSocketClose, _HopperClient_startupSucceeded, _HopperClient_waitForStartup, _HopperClient_retryAfterAbortedStartup, _HopperClient_start, _HopperClient_startWithin, _HopperClient_authenticateServerInfo, _HopperClient_startupFailure, _HopperClient_rememberStartupFailure, _HopperClient_normalizeToolResult, _HopperClient_close, _HopperClient_reconnectForCleanup, _HopperClient_cleanup, _HopperClient_connect, _HopperClient_startupInterruption, _HopperClient_launcherOutcome, _HopperClient_launcherStartupFailure, _HopperClient_request, _HopperClient_attachSocket, _HopperClient_acceptBridgeMessage, _HopperClient_emitBridgeDiagnostic, _HopperClient_detachSocket, _HopperClient_releaseTransport, _HopperClient_attachLauncher, _HopperClient_onLauncherDiagnostic, _HopperClient_abortProtocol, _HopperClient_failAll, _HopperClient_unavailableRequest, _HopperClient_retainRequestHealth, _HopperClient_rememberExit, _HopperClient_rememberProcessFailure;
Object.defineProperty(exports, "__esModule", { value: true });
exports.HopperClient = exports.HOPPER_PROCESS_DIAGNOSTIC_BYTES = void 0;
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var node_os_1 = require("node:os");
var node_path_1 = require("node:path");
var write_file_atomic_1 = require("write-file-atomic");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var hopperErrors_js_1 = require("../domain/hopperErrors.js");
var hopperStartupFailure_js_1 = require("../domain/hopperStartupFailure.js");
var providerOperationHealth_js_1 = require("../domain/providerOperationHealth.js");
var result_js_1 = require("../domain/result.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var logger_js_1 = require("../logger.js");
var PrivateRuntimeRoot_js_1 = require("../process/PrivateRuntimeRoot.js");
var ProviderDeadline_js_1 = require("../process/ProviderDeadline.js");
var ProviderDiagnosticRedaction_js_1 = require("../process/ProviderDiagnosticRedaction.js");
var ProviderRunLineage_js_1 = require("../process/ProviderRunLineage.js");
var AbortablePromise_js_1 = require("../process/AbortablePromise.js");
var SharedStartupAttempt_js_1 = require("../process/SharedStartupAttempt.js");
var ProviderProcess_js_1 = require("../process/ProviderProcess.js");
var ProcessOwnershipObservation_js_1 = require("../process/ProcessOwnershipObservation.js");
var HopperOperationStage_js_1 = require("./HopperOperationStage.js");
var HopperCleanup_js_1 = require("./HopperCleanup.js");
var HopperSessionValues_js_1 = require("./HopperSessionValues.js");
var HopperSocketConnection_js_1 = require("./HopperSocketConnection.js");
var HopperProcessDiagnostic_js_1 = require("./HopperProcessDiagnostic.js");
var providerStartupTimeout_js_1 = require("../config/providerStartupTimeout.js");
var HopperRequestQueue_js_1 = require("./HopperRequestQueue.js");
var HopperResponseStream_js_1 = require("./HopperResponseStream.js");
var protocol_js_1 = require("./protocol.js");
/** Aggregate in-memory retention budget for this provider's launcher output. */
exports.HOPPER_PROCESS_DIAGNOSTIC_BYTES = 8 * 1024 * 1024;
var SESSION_ROOT = process.platform === "darwin" ? "/tmp" : (0, node_os_1.tmpdir)();
/**
 * Owns one authenticated NDJSON-over-Unix-socket bridge session.
 *
 * Each instance creates a private directory and random bearer token, correlates
 * concurrent requests by numeric id, and removes its artifacts on close. It
 * only terminates launch processes explicitly marked as owned; the normal
 * Hopper launcher does not confer ownership of the GUI application.
 */
var HopperClient = /** @class */ (function () {
    function HopperClient(options) {
        var _this = this;
        var _a, _b;
        _HopperClient_instances.add(this);
        _HopperClient_options.set(this, void 0);
        _HopperClient_requests.set(this, void 0);
        _HopperClient_responses.set(this, void 0);
        _HopperClient_logger.set(this, void 0);
        _HopperClient_socket.set(this, void 0);
        _HopperClient_resources.set(this, {
            launch: undefined,
            processSupervisor: undefined,
            runtimeRoot: undefined,
            shutdownConfirmed: false,
            externalApplication: undefined,
        });
        _HopperClient_token.set(this, void 0);
        _HopperClient_lineage.set(this, new ProviderRunLineage_js_1.ProviderRunLineage());
        _HopperClient_nextId.set(this, 1);
        _HopperClient_closing.set(this, false);
        _HopperClient_launcherExitCode.set(this, void 0);
        _HopperClient_launcherFailureDiagnostic.set(this, void 0);
        _HopperClient_operationFailure.set(this, void 0);
        _HopperClient_startupFailureResult.set(this, void 0);
        _HopperClient_runId.set(this, void 0);
        _HopperClient_startupAttempt.set(this, void 0);
        _HopperClient_closePromise.set(this, void 0);
        _HopperClient_onSocketData.set(this, function (chunk) {
            __classPrivateFieldGet(_this, _HopperClient_responses, "f").push(chunk);
        });
        _HopperClient_onSocketError.set(this, function () {
            var error = new hopperErrors_js_1.HopperProcessError(null, {
                providerState: "unreachable",
            });
            __classPrivateFieldGet(_this, _HopperClient_instances, "m", _HopperClient_failAll).call(_this, error);
            __classPrivateFieldGet(_this, _HopperClient_instances, "m", _HopperClient_rememberProcessFailure).call(_this, error, []);
        });
        _HopperClient_onSocketClose.set(this, function () {
            if (__classPrivateFieldGet(_this, _HopperClient_closing, "f")) {
                __classPrivateFieldGet(_this, _HopperClient_instances, "m", _HopperClient_failAll).call(_this, new hopperErrors_js_1.HopperProcessError(null, { providerState: "unreachable" }));
                return;
            }
            var launch = __classPrivateFieldGet(_this, _HopperClient_resources, "f").launch;
            if ((launch === null || launch === void 0 ? void 0 : launch.providerLifetime) === "launcher-process" &&
                __classPrivateFieldGet(_this, _HopperClient_launcherExitCode, "f") !== undefined)
                return;
            if ((launch === null || launch === void 0 ? void 0 : launch.providerLifetime) === "launcher-process") {
                setImmediate(function () {
                    var _a;
                    if (__classPrivateFieldGet(_this, _HopperClient_closing, "f") || __classPrivateFieldGet(_this, _HopperClient_launcherExitCode, "f") !== undefined)
                        return;
                    var exitCode = (_a = launch.process.exitCode) !== null && _a !== void 0 ? _a : null;
                    var error = new hopperErrors_js_1.HopperProcessError(exitCode, {
                        diagnostic: __classPrivateFieldGet(_this, _HopperClient_launcherFailureDiagnostic, "f"),
                        providerState: exitCode !== null ? "exited" : "unreachable",
                    });
                    __classPrivateFieldGet(_this, _HopperClient_instances, "m", _HopperClient_failAll).call(_this, error);
                    __classPrivateFieldGet(_this, _HopperClient_instances, "m", _HopperClient_rememberProcessFailure).call(_this, error, []);
                });
                return;
            }
            var error = new hopperErrors_js_1.HopperProcessError(null, {
                providerState: "unreachable",
            });
            __classPrivateFieldGet(_this, _HopperClient_instances, "m", _HopperClient_failAll).call(_this, error);
            __classPrivateFieldGet(_this, _HopperClient_instances, "m", _HopperClient_rememberProcessFailure).call(_this, error, []);
        });
        __classPrivateFieldSet(this, _HopperClient_logger, (_a = options.logger) !== null && _a !== void 0 ? _a : logger_js_1.silentLogger, "f");
        __classPrivateFieldSet(this, _HopperClient_options, __assign(__assign({}, options), { startupTimeoutMs: (_b = options.startupTimeoutMs) !== null && _b !== void 0 ? _b : providerStartupTimeout_js_1.DEFAULT_HOPPER_STARTUP_TIMEOUT_MS }), "f");
        __classPrivateFieldSet(this, _HopperClient_requests, new HopperRequestQueue_js_1.HopperRequestQueue(function (_a, failed) {
            var id = _a.id, method = _a.method, params = _a.params;
            var socket = __classPrivateFieldGet(_this, _HopperClient_socket, "f");
            var token = __classPrivateFieldGet(_this, _HopperClient_token, "f");
            if (socket === undefined || socket.destroyed || token === undefined) {
                failed();
                return;
            }
            socket.write("".concat(JSON.stringify({ id: id, token: token, method: method, params: params }), "\n"), function (cause) {
                if (cause !== undefined && cause !== null)
                    failed();
            });
        }), "f");
        __classPrivateFieldSet(this, _HopperClient_responses, new HopperResponseStream_js_1.HopperResponseStream({
            accept: function (message) { return __classPrivateFieldGet(_this, _HopperClient_instances, "m", _HopperClient_acceptBridgeMessage).call(_this, message); },
            hasQueued: function (id) { return __classPrivateFieldGet(_this, _HopperClient_requests, "f").hasQueued(id); },
            nextRequestId: function () { return __classPrivateFieldGet(_this, _HopperClient_nextId, "f"); },
            abort: function (message, cause) { return __classPrivateFieldGet(_this, _HopperClient_instances, "m", _HopperClient_abortProtocol).call(_this, message, cause); },
        }), "f");
    }
    /** Latest token-verified launcher lineage for the active run. */
    HopperClient.prototype.runtimeLineage = function () {
        return __classPrivateFieldGet(this, _HopperClient_lineage, "f").snapshot();
    };
    /** Observe a request that still occupies Hopper after caller timeout/cancel. */
    HopperClient.prototype.requestActivity = function () {
        return __classPrivateFieldGet(this, _HopperClient_requests, "f").activity();
    };
    /**
     * Latest operational health for this owned bridge.
     * A recorded exit remains visible after request activity returns to idle.
     */
    HopperClient.prototype.operationHealth = function () {
        if (__classPrivateFieldGet(this, _HopperClient_closing, "f") ||
            __classPrivateFieldGet(this, _HopperClient_closePromise, "f") !== undefined ||
            (!__classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_startupSucceeded).call(this) &&
                __classPrivateFieldGet(this, _HopperClient_startupAttempt, "f") !== undefined &&
                __classPrivateFieldGet(this, _HopperClient_operationFailure, "f") === undefined)) {
            return {
                state: "busy",
                stage: __classPrivateFieldGet(this, _HopperClient_closing, "f") || __classPrivateFieldGet(this, _HopperClient_closePromise, "f") !== undefined
                    ? "connection"
                    : "launch",
                retryAction: "wait",
                exitCode: null,
                requests: [],
            };
        }
        var failure = __classPrivateFieldGet(this, _HopperClient_operationFailure, "f");
        if (failure !== undefined) {
            var requests = failure.requests.map(function (request) { return (__assign(__assign({}, request), { stage: failure.startupFailure
                    ? "launch"
                    : (0, HopperOperationStage_js_1.hopperOperationStage)(request.operation) })); });
            return {
                state: failure.state,
                stage: requests.length === 0
                    ? failure.startupFailure
                        ? "launch"
                        : "connection"
                    : (0, providerOperationHealth_js_1.sharedProviderFailureStage)(requests),
                retryAction: (0, providerOperationHealth_js_1.providerRetryAction)(failure.state, failure.startupFailure),
                exitCode: failure.exitCode,
                requests: requests,
            };
        }
        var activity = this.requestActivity();
        if (activity !== null) {
            var stage = (0, HopperOperationStage_js_1.hopperOperationStage)(activity.operation);
            return {
                state: "busy",
                stage: stage,
                retryAction: "wait",
                exitCode: null,
                requests: [
                    {
                        requestId: activity.requestId,
                        operation: activity.operation,
                        stage: stage,
                    },
                ],
            };
        }
        return {
            state: "idle",
            stage: null,
            retryAction: null,
            exitCode: null,
            requests: [],
        };
    };
    /** True only after the authenticated health handshake has completed. */
    HopperClient.prototype.isReady = function () {
        return (__classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_startupSucceeded).call(this) &&
            __classPrivateFieldGet(this, _HopperClient_socket, "f") !== undefined &&
            !__classPrivateFieldGet(this, _HopperClient_socket, "f").destroyed &&
            !__classPrivateFieldGet(this, _HopperClient_closing, "f") &&
            __classPrivateFieldGet(this, _HopperClient_closePromise, "f") === undefined);
    };
    /** Launch the bridge once while each caller retains its own cancellation. */
    HopperClient.prototype.start = function (signal) {
        var _this = this;
        if (isAborted(signal))
            return Promise.resolve((0, result_js_1.err)(new hopperErrors_js_1.HopperCancelledError()));
        if (__classPrivateFieldGet(this, _HopperClient_closePromise, "f") !== undefined)
            return (0, AbortablePromise_js_1.waitForAbortable)(__classPrivateFieldGet(this, _HopperClient_closePromise, "f"), signal).then(function (closed) {
                return closed === AbortablePromise_js_1.ABORTED
                    ? (0, result_js_1.err)(new hopperErrors_js_1.HopperCancelledError())
                    : closed.ok
                        ? _this.start(signal)
                        : closed;
            });
        var current = __classPrivateFieldGet(this, _HopperClient_startupAttempt, "f");
        if (current !== undefined)
            return current.signal.aborted
                ? __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_retryAfterAbortedStartup).call(this, current, signal)
                : __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_waitForStartup).call(this, current, signal);
        var attempt = new SharedStartupAttempt_js_1.SharedStartupAttempt(function (signal) { return __classPrivateFieldGet(_this, _HopperClient_instances, "m", _HopperClient_start).call(_this, signal); });
        __classPrivateFieldSet(this, _HopperClient_startupAttempt, attempt, "f");
        void attempt.promise.then(function (result) {
            if (!result.ok) {
                __classPrivateFieldGet(_this, _HopperClient_instances, "m", _HopperClient_rememberStartupFailure).call(_this, result.error);
                if (__classPrivateFieldGet(_this, _HopperClient_startupAttempt, "f") === attempt)
                    __classPrivateFieldSet(_this, _HopperClient_startupAttempt, undefined, "f");
            }
        }, function (cause) {
            __classPrivateFieldGet(_this, _HopperClient_logger, "f").debug({ error: cause instanceof Error ? cause.message : String(cause) }, "Hopper startup promise rejected during bookkeeping");
            if (__classPrivateFieldGet(_this, _HopperClient_startupAttempt, "f") === attempt)
                __classPrivateFieldSet(_this, _HopperClient_startupAttempt, undefined, "f");
        });
        return __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_waitForStartup).call(this, attempt, signal);
    };
    /** Invoke one declared operation, returning timeout and cancellation as values. */
    HopperClient.prototype.callTool = function (name_1) {
        return __awaiter(this, arguments, void 0, function (name, arguments_, options) {
            var started, _a, _b, _c;
            if (arguments_ === void 0) { arguments_ = {}; }
            if (options === void 0) { options = {}; }
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0: return [4 /*yield*/, this.start(options.signal)];
                    case 1:
                        started = _d.sent();
                        if (!started.ok)
                            return [2 /*return*/, started];
                        _b = (_a = __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_normalizeToolResult)).call;
                        _c = [this, name];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_request).call(this, name, arguments_, options)];
                    case 2: return [2 /*return*/, _b.apply(_a, _c.concat([_d.sent()]))];
                }
            });
        });
    };
    /** Dispatch against the connected bridge without invoking startup or retry. */
    HopperClient.prototype.callToolIfReady = function (name, arguments_, options) {
        var _this = this;
        if (arguments_ === void 0) { arguments_ = {}; }
        if (options === void 0) { options = {}; }
        if (!this.isReady())
            return Promise.resolve(undefined);
        return __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_request).call(this, name, arguments_, options).then(function (result) {
            return __classPrivateFieldGet(_this, _HopperClient_instances, "m", _HopperClient_normalizeToolResult).call(_this, name, result);
        });
    };
    /** Stop the bridge and report whether every owned resource was verified clean. */
    HopperClient.prototype.close = function (options) {
        var _this = this;
        var _a;
        if (options === void 0) { options = {}; }
        var starting = __classPrivateFieldGet(this, _HopperClient_startupAttempt, "f");
        starting === null || starting === void 0 ? void 0 : starting.close();
        __classPrivateFieldSet(this, _HopperClient_closePromise, (_a = __classPrivateFieldGet(this, _HopperClient_closePromise, "f")) !== null && _a !== void 0 ? _a : Promise.resolve().then(function () {
            return __classPrivateFieldGet(_this, _HopperClient_instances, "m", _HopperClient_close).call(_this, starting, options);
        }), "f");
        return __classPrivateFieldGet(this, _HopperClient_closePromise, "f");
    };
    return HopperClient;
}());
exports.HopperClient = HopperClient;
_HopperClient_options = new WeakMap(), _HopperClient_requests = new WeakMap(), _HopperClient_responses = new WeakMap(), _HopperClient_logger = new WeakMap(), _HopperClient_socket = new WeakMap(), _HopperClient_resources = new WeakMap(), _HopperClient_token = new WeakMap(), _HopperClient_lineage = new WeakMap(), _HopperClient_nextId = new WeakMap(), _HopperClient_closing = new WeakMap(), _HopperClient_launcherExitCode = new WeakMap(), _HopperClient_launcherFailureDiagnostic = new WeakMap(), _HopperClient_operationFailure = new WeakMap(), _HopperClient_startupFailureResult = new WeakMap(), _HopperClient_runId = new WeakMap(), _HopperClient_startupAttempt = new WeakMap(), _HopperClient_closePromise = new WeakMap(), _HopperClient_onSocketData = new WeakMap(), _HopperClient_onSocketError = new WeakMap(), _HopperClient_onSocketClose = new WeakMap(), _HopperClient_instances = new WeakSet(), _HopperClient_startupSucceeded = function _HopperClient_startupSucceeded() {
    var _a;
    var startup = (_a = __classPrivateFieldGet(this, _HopperClient_startupAttempt, "f")) === null || _a === void 0 ? void 0 : _a.settlement;
    return (startup === null || startup === void 0 ? void 0 : startup.status) === "completed" && startup.value.ok;
}, _HopperClient_waitForStartup = function _HopperClient_waitForStartup(attempt, signal) {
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
                    return [2 /*return*/, (0, result_js_1.err)(new hopperErrors_js_1.HopperCancelledError())];
            }
        });
    });
}, _HopperClient_retryAfterAbortedStartup = function _HopperClient_retryAfterAbortedStartup(attempt, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var waited;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, AbortablePromise_js_1.waitForAbortable)(attempt.promise, signal)];
                case 1:
                    waited = _a.sent();
                    if (waited === AbortablePromise_js_1.ABORTED || (waited.ok && isAborted(signal)))
                        return [2 /*return*/, (0, result_js_1.err)(new hopperErrors_js_1.HopperCancelledError())];
                    if (waited.ok || waited.error.cleanupIncomplete)
                        return [2 /*return*/, waited];
                    return [2 /*return*/, this.start(signal)];
            }
        });
    });
}, _HopperClient_start = function _HopperClient_start(signal) {
    return __awaiter(this, void 0, void 0, function () {
        var deadline, result, _a, _b, _c, _d;
        var _e, _f;
        return __generator(this, function (_g) {
            switch (_g.label) {
                case 0:
                    if (isAborted(signal))
                        return [2 /*return*/, (0, result_js_1.err)(new hopperErrors_js_1.HopperCancelledError())];
                    if (__classPrivateFieldGet(this, _HopperClient_socket, "f") !== undefined ||
                        __classPrivateFieldGet(this, _HopperClient_resources, "f").launch !== undefined ||
                        __classPrivateFieldGet(this, _HopperClient_resources, "f").runtimeRoot !== undefined ||
                        ((_e = __classPrivateFieldGet(this, _HopperClient_startupFailureResult, "f")) === null || _e === void 0 ? void 0 : _e.cleanupIncomplete) === true) {
                        return [2 /*return*/, (0, result_js_1.err)((_f = __classPrivateFieldGet(this, _HopperClient_startupFailureResult, "f")) !== null && _f !== void 0 ? _f : new hopperErrors_js_1.HopperProtocolError("Hopper client is already started"))];
                    }
                    __classPrivateFieldSet(this, _HopperClient_operationFailure, undefined, "f");
                    __classPrivateFieldSet(this, _HopperClient_startupFailureResult, undefined, "f");
                    __classPrivateFieldGet(this, _HopperClient_resources, "f").shutdownConfirmed = false;
                    __classPrivateFieldGet(this, _HopperClient_resources, "f").externalApplication = undefined;
                    deadline = new ProviderDeadline_js_1.ProviderStartupDeadline(__classPrivateFieldGet(this, _HopperClient_options, "f").startupTimeoutMs, signal);
                    _g.label = 1;
                case 1:
                    _g.trys.push([1, , 6, 7]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_startWithin).call(this, deadline)];
                case 2:
                    result = _g.sent();
                    if (!(result.ok && deadline.signal.aborted)) return [3 /*break*/, 4];
                    _c = (_b = __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_startupFailure)).call;
                    _d = [this];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_startupInterruption).call(this, deadline)];
                case 3:
                    _a = _c.apply(_b, _d.concat([_g.sent()]));
                    return [3 /*break*/, 5];
                case 4:
                    _a = result;
                    _g.label = 5;
                case 5: return [2 /*return*/, _a];
                case 6:
                    deadline.dispose();
                    return [7 /*endfinally*/];
                case 7: return [2 /*return*/];
            }
        });
    });
}, _HopperClient_startWithin = function _HopperClient_startWithin(deadline) {
    return __awaiter(this, void 0, void 0, function () {
        var _a, cause_1, _b, _c, _d, socketPath, runId, launched, _e, _f, _g, _h, ownership, cause_2, connected, remainingMs, _j, _k, _l, health, _m, _o, _p, _q, parsed, cause_3, _r, _s, _t, _u, _v, _w, _x;
        var _y, _z;
        return __generator(this, function (_0) {
            switch (_0.label) {
                case 0:
                    _0.trys.push([0, 2, , 3]);
                    _a = __classPrivateFieldGet(this, _HopperClient_resources, "f");
                    return [4 /*yield*/, PrivateRuntimeRoot_js_1.PrivateRuntimeRoot.create({
                            parent: SESSION_ROOT,
                            prefix: "rea-",
                        })];
                case 1:
                    _a.runtimeRoot = _0.sent();
                    return [3 /*break*/, 3];
                case 2:
                    cause_1 = _0.sent();
                    return [2 /*return*/, (0, result_js_1.err)(new hopperErrors_js_1.HopperStartError({ cause: cause_1 }))];
                case 3:
                    if (!deadline.signal.aborted) return [3 /*break*/, 5];
                    _c = (_b = __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_startupFailure)).call;
                    _d = [this];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_startupInterruption).call(this, deadline)];
                case 4: return [2 /*return*/, _c.apply(_b, _d.concat([_0.sent()]))];
                case 5:
                    socketPath = (0, node_path_1.join)(__classPrivateFieldGet(this, _HopperClient_resources, "f").runtimeRoot.path, "bridge.sock");
                    __classPrivateFieldSet(this, _HopperClient_token, (0, node_crypto_1.randomBytes)(32).toString("hex"), "f");
                    __classPrivateFieldGet(this, _HopperClient_lineage, "f").reset();
                    __classPrivateFieldSet(this, _HopperClient_launcherExitCode, undefined, "f");
                    __classPrivateFieldSet(this, _HopperClient_launcherFailureDiagnostic, undefined, "f");
                    runId = (_y = __classPrivateFieldGet(this, _HopperClient_options, "f").runId) !== null && _y !== void 0 ? _y : (0, node_crypto_1.randomUUID)();
                    __classPrivateFieldSet(this, _HopperClient_runId, runId, "f");
                    return [4 /*yield*/, __classPrivateFieldGet(this, _HopperClient_options, "f").launcher
                            .launch({
                            directory: __classPrivateFieldGet(this, _HopperClient_resources, "f").runtimeRoot.path,
                            socketPath: socketPath,
                            token: __classPrivateFieldGet(this, _HopperClient_token, "f"),
                            runId: runId,
                        }, { signal: deadline.signal })
                            .catch(function (cause) { return (0, result_js_1.err)(new hopperErrors_js_1.HopperStartError({ cause: cause })); })];
                case 6:
                    launched = _0.sent();
                    if (!!launched.ok) return [3 /*break*/, 10];
                    _f = (_e = __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_startupFailure)).call;
                    _g = [this];
                    if (!deadline.signal.aborted) return [3 /*break*/, 8];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_startupInterruption).call(this, deadline)];
                case 7:
                    _h = _0.sent();
                    return [3 /*break*/, 9];
                case 8:
                    _h = launched.error;
                    _0.label = 9;
                case 9: return [2 /*return*/, _f.apply(_e, _g.concat([_h]))];
                case 10:
                    __classPrivateFieldGet(this, _HopperClient_resources, "f").launch = launched.value;
                    __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_attachLauncher).call(this, launched.value);
                    ownership = launched.value.ownership;
                    if (!(ownership !== undefined)) return [3 /*break*/, 14];
                    _0.label = 11;
                case 11:
                    _0.trys.push([11, 13, , 14]);
                    return [4 /*yield*/, (0, write_file_atomic_1.default)((0, node_path_1.join)(__classPrivateFieldGet(this, _HopperClient_resources, "f").runtimeRoot.path, "ownership.json"), "".concat(JSON.stringify({
                            run_id: runId,
                            pid: ownership.leaderPid,
                            process_group_id: ownership.processGroupId,
                            parent_pid: process.pid,
                            launcher: (_z = launched.value.launcherCommand) !== null && _z !== void 0 ? _z : null,
                            created_at: new Date().toISOString(),
                        }), "\n"), { encoding: "utf8", mode: 384 })];
                case 12:
                    _0.sent();
                    return [3 /*break*/, 14];
                case 13:
                    cause_2 = _0.sent();
                    return [2 /*return*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_startupFailure).call(this, new hopperErrors_js_1.HopperStartError({ cause: cause_2 }))];
                case 14: return [4 /*yield*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_connect).call(this, socketPath, deadline)];
                case 15:
                    connected = _0.sent();
                    if (!connected.ok) {
                        return [2 /*return*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_startupFailure).call(this, connected.error)];
                    }
                    remainingMs = deadline.remainingMs();
                    if (!(remainingMs <= 0)) return [3 /*break*/, 17];
                    _k = (_j = __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_startupFailure)).call;
                    _l = [this];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_startupInterruption).call(this, deadline)];
                case 16: return [2 /*return*/, _k.apply(_j, _l.concat([_0.sent()]))];
                case 17: return [4 /*yield*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_request).call(this, "health", {}, {
                        timeoutMs: remainingMs,
                        signal: deadline.signal,
                    })];
                case 18:
                    health = _0.sent();
                    if (!!health.ok) return [3 /*break*/, 22];
                    _o = (_m = __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_startupFailure)).call;
                    _p = [this];
                    if (!(deadline.signal.aborted || health.error instanceof hopperErrors_js_1.HopperTimeoutError)) return [3 /*break*/, 20];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_startupInterruption).call(this, deadline)];
                case 19:
                    _q = _0.sent();
                    return [3 /*break*/, 21];
                case 20:
                    _q = health.error;
                    _0.label = 21;
                case 21: return [2 /*return*/, _o.apply(_m, _p.concat([_q]))];
                case 22: return [4 /*yield*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_authenticateServerInfo).call(this, health.value, runId)];
                case 23:
                    parsed = _0.sent();
                    if (!parsed.ok)
                        return [2 /*return*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_startupFailure).call(this, parsed.error)];
                    _0.label = 24;
                case 24:
                    _0.trys.push([24, 26, , 30]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _HopperClient_lineage, "f").observe(__classPrivateFieldGet(this, _HopperClient_resources, "f").launch)];
                case 25:
                    _0.sent();
                    return [3 /*break*/, 30];
                case 26:
                    cause_3 = _0.sent();
                    _s = (_r = __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_startupFailure)).call;
                    _t = [this];
                    if (!deadline.signal.aborted) return [3 /*break*/, 28];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_startupInterruption).call(this, deadline)];
                case 27:
                    _u = _0.sent();
                    return [3 /*break*/, 29];
                case 28:
                    _u = new hopperErrors_js_1.HopperStartError({ cause: cause_3 });
                    _0.label = 29;
                case 29: return [2 /*return*/, _s.apply(_r, _t.concat([_u]))];
                case 30:
                    if (!deadline.signal.aborted) return [3 /*break*/, 32];
                    _w = (_v = __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_startupFailure)).call;
                    _x = [this];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_startupInterruption).call(this, deadline)];
                case 31: return [2 /*return*/, _w.apply(_v, _x.concat([_0.sent()]))];
                case 32: return [2 /*return*/, parsed];
            }
        });
    });
}, _HopperClient_authenticateServerInfo = function _HopperClient_authenticateServerInfo(value, runId) {
    return __awaiter(this, void 0, void 0, function () {
        var parsed, application, identity, cause_4;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    parsed = (0, HopperSessionValues_js_1.parseHopperServerInfo)(value, runId);
                    if (!parsed.ok)
                        return [2 /*return*/, parsed];
                    if (!(((_a = __classPrivateFieldGet(this, _HopperClient_resources, "f").launch) === null || _a === void 0 ? void 0 : _a.providerLifetime) === "external-application")) return [3 /*break*/, 5];
                    application = __classPrivateFieldGet(this, _HopperClient_resources, "f").externalApplication;
                    if (application !== undefined &&
                        application.pid !== parsed.value.processId)
                        return [2 /*return*/, (0, result_js_1.err)(new hopperErrors_js_1.HopperProtocolError("Hopper bridge process changed within the same run"))];
                    if ((application === null || application === void 0 ? void 0 : application.identity.state) === "readable")
                        return [2 /*return*/, parsed];
                    identity = void 0;
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, (0, ProcessOwnershipObservation_js_1.observeProcessStartIdentity)(parsed.value.processId)];
                case 2:
                    identity = _b.sent();
                    return [3 /*break*/, 4];
                case 3:
                    cause_4 = _b.sent();
                    identity = {
                        state: "unavailable",
                        reason: cause_4 instanceof Error
                            ? cause_4.message
                            : "process identity observation failed",
                    };
                    return [3 /*break*/, 4];
                case 4:
                    __classPrivateFieldGet(this, _HopperClient_resources, "f").externalApplication = {
                        pid: parsed.value.processId,
                        identity: identity !== null && identity !== void 0 ? identity : {
                            state: "unavailable",
                            reason: "process identity was not returned while Hopper was running",
                        },
                    };
                    _b.label = 5;
                case 5: return [2 /*return*/, parsed];
            }
        });
    });
}, _HopperClient_startupFailure = function _HopperClient_startupFailure(primary) {
    return __awaiter(this, void 0, void 0, function () {
        var closed, failure;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_rememberStartupFailure).call(this, primary);
                    // Failed readiness never authorized this connection to mutate a document.
                    __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_releaseTransport).call(this);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_cleanup).call(this)];
                case 1:
                    closed = _a.sent();
                    failure = closed.ok
                        ? primary
                        : (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(primary, closed.error, "open_binary");
                    __classPrivateFieldSet(this, _HopperClient_startupFailureResult, failure, "f");
                    return [2 /*return*/, (0, result_js_1.err)(failure)];
            }
        });
    });
}, _HopperClient_rememberStartupFailure = function _HopperClient_rememberStartupFailure(failure) {
    if (failure instanceof hopperErrors_js_1.HopperProcessError)
        __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_rememberProcessFailure).call(this, failure, []);
    else if (__classPrivateFieldGet(this, _HopperClient_operationFailure, "f") === undefined)
        __classPrivateFieldSet(this, _HopperClient_operationFailure, {
            state: failure instanceof hopperErrors_js_1.HopperTimeoutError ? "not_started" : "unknown",
            exitCode: null,
            startupFailure: true,
            requests: [],
        }, "f");
}, _HopperClient_normalizeToolResult = function _HopperClient_normalizeToolResult(name, result) {
    return !result.ok &&
        result.error instanceof hopperErrors_js_1.HopperRemoteError &&
        result.error.diagnosticType === "capability_unavailable"
        ? (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("hopper", name, result.error.safeMessage))
        : result;
}, _HopperClient_close = function _HopperClient_close(starting, options) {
    return __awaiter(this, void 0, void 0, function () {
        var closed_1;
        var _this = this;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, , 5, 6]);
                    // best-effort cleanup: a rejected startup must not mask close/cleanup;
                    // #cleanup reports the authoritative close result.
                    return [4 /*yield*/, (starting === null || starting === void 0 ? void 0 : starting.promise.catch(function () { return undefined; }))];
                case 1:
                    // best-effort cleanup: a rejected startup must not mask close/cleanup;
                    // #cleanup reports the authoritative close result.
                    _a.sent();
                    return [4 /*yield*/, (0, HopperCleanup_js_1.confirmExternalApplicationExit)(__classPrivateFieldGet(this, _HopperClient_resources, "f"), __classPrivateFieldGet(this, _HopperClient_socket, "f"), function () {
                            return __classPrivateFieldGet(_this, _HopperClient_instances, "m", _HopperClient_releaseTransport).call(_this);
                        })];
                case 2:
                    _a.sent();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_reconnectForCleanup).call(this)];
                case 3:
                    _a.sent();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_cleanup).call(this, options)];
                case 4:
                    closed_1 = _a.sent();
                    if (closed_1.ok)
                        __classPrivateFieldSet(this, _HopperClient_startupFailureResult, undefined, "f");
                    return [2 /*return*/, closed_1];
                case 5:
                    if (__classPrivateFieldGet(this, _HopperClient_startupAttempt, "f") === starting)
                        __classPrivateFieldSet(this, _HopperClient_startupAttempt, undefined, "f");
                    __classPrivateFieldSet(this, _HopperClient_closePromise, undefined, "f");
                    return [7 /*endfinally*/];
                case 6: return [2 /*return*/];
            }
        });
    });
}, _HopperClient_reconnectForCleanup = function _HopperClient_reconnectForCleanup() {
    return __awaiter(this, void 0, void 0, function () {
        var root, runId, controller, timer, socketPath, connected, cause, socket, health, _a;
        var _b, _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    if (((_b = __classPrivateFieldGet(this, _HopperClient_socket, "f")) === null || _b === void 0 ? void 0 : _b.destroyed) === true)
                        __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_releaseTransport).call(this);
                    root = __classPrivateFieldGet(this, _HopperClient_resources, "f").runtimeRoot;
                    runId = __classPrivateFieldGet(this, _HopperClient_runId, "f");
                    if (__classPrivateFieldGet(this, _HopperClient_socket, "f") !== undefined ||
                        root === undefined ||
                        runId === undefined ||
                        __classPrivateFieldGet(this, _HopperClient_token, "f") === undefined ||
                        __classPrivateFieldGet(this, _HopperClient_resources, "f").shutdownConfirmed ||
                        ((_c = __classPrivateFieldGet(this, _HopperClient_resources, "f").launch) === null || _c === void 0 ? void 0 : _c.providerLifetime) !== "external-application")
                        return [2 /*return*/];
                    controller = new AbortController();
                    timer = setTimeout(function () { return controller.abort(); }, HopperSessionValues_js_1.HOPPER_SHUTDOWN_TIMEOUT_MS);
                    __classPrivateFieldSet(this, _HopperClient_closing, true, "f");
                    _d.label = 1;
                case 1:
                    _d.trys.push([1, , 10, 11]);
                    socketPath = (0, node_path_1.join)(root.path, "bridge.sock");
                    return [4 /*yield*/, (0, HopperSocketConnection_js_1.connectHopperSocketOnce)(socketPath, controller.signal)];
                case 2:
                    connected = _d.sent();
                    _d.label = 3;
                case 3:
                    if (!!connected.ok) return [3 /*break*/, 6];
                    cause = connected.error.cause;
                    if (!(cause instanceof Error &&
                        "code" in cause &&
                        (cause.code === "ENOENT" || cause.code === "ECONNREFUSED")))
                        return [2 /*return*/];
                    return [4 /*yield*/, (0, ProviderDeadline_js_1.waitForAbortableDelay)(50, controller.signal)];
                case 4:
                    if ((_d.sent()) === "aborted")
                        return [2 /*return*/];
                    return [4 /*yield*/, (0, HopperSocketConnection_js_1.connectHopperSocketOnce)(socketPath, controller.signal)];
                case 5:
                    connected = _d.sent();
                    return [3 /*break*/, 3];
                case 6:
                    socket = connected.value;
                    __classPrivateFieldSet(this, _HopperClient_socket, socket, "f");
                    __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_attachSocket).call(this, socket);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_request).call(this, "health", {}, {
                            signal: controller.signal,
                            timeoutMs: HopperSessionValues_js_1.HOPPER_SHUTDOWN_TIMEOUT_MS,
                        })];
                case 7:
                    health = _d.sent();
                    _a = health.ok;
                    if (!_a) return [3 /*break*/, 9];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_authenticateServerInfo).call(this, health.value, runId)];
                case 8:
                    _a = (_d.sent()).ok;
                    _d.label = 9;
                case 9:
                    if (_a)
                        return [2 /*return*/];
                    __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_releaseTransport).call(this);
                    return [3 /*break*/, 11];
                case 10:
                    __classPrivateFieldSet(this, _HopperClient_closing, false, "f");
                    clearTimeout(timer);
                    return [7 /*endfinally*/];
                case 11: return [2 /*return*/];
            }
        });
    });
}, _HopperClient_cleanup = function _HopperClient_cleanup() {
    return __awaiter(this, arguments, void 0, function (options) {
        var closed_2, launcherClosed;
        var _this = this;
        var _a, _b, _c;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    __classPrivateFieldSet(this, _HopperClient_closing, true, "f");
                    _d.label = 1;
                case 1:
                    _d.trys.push([1, , 4, 5]);
                    return [4 /*yield*/, (0, HopperCleanup_js_1.cleanupHopperSession)({
                            socket: __classPrivateFieldGet(this, _HopperClient_socket, "f"),
                            resources: __classPrivateFieldGet(this, _HopperClient_resources, "f"),
                            activeRequest: __classPrivateFieldGet(this, _HopperClient_requests, "f").activity(),
                            progress: options.progress,
                            logger: __classPrivateFieldGet(this, _HopperClient_logger, "f"),
                            onDiagnostic: __classPrivateFieldGet(this, _HopperClient_options, "f").onDiagnostic,
                            request: function (method) {
                                return __classPrivateFieldGet(_this, _HopperClient_instances, "m", _HopperClient_request).call(_this, method, {}, { timeoutMs: HopperSessionValues_js_1.HOPPER_SHUTDOWN_TIMEOUT_MS });
                            },
                            retainDocument: options.retainDocument === true,
                            releaseTransport: function () { return __classPrivateFieldGet(_this, _HopperClient_instances, "m", _HopperClient_releaseTransport).call(_this); },
                        })];
                case 2:
                    closed_2 = _d.sent();
                    return [4 /*yield*/, ((_b = (_a = __classPrivateFieldGet(this, _HopperClient_options, "f").launcher).cleanup) === null || _b === void 0 ? void 0 : _b.call(_a).catch(function (cause) {
                            return (0, result_js_1.err)(new providerCleanupError_js_1.ProviderCleanupError("hopper", ["hopper-launcher"], {
                                reason: cause instanceof Error ? cause.message : String(cause),
                            }, { cause: cause }));
                        }))];
                case 3:
                    launcherClosed = _d.sent();
                    if (launcherClosed === undefined || launcherClosed.ok)
                        return [2 /*return*/, closed_2];
                    return [2 /*return*/, closed_2.ok
                            ? launcherClosed
                            : (0, result_js_1.err)((0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(closed_2.error, launcherClosed.error))];
                case 4:
                    if (((_c = __classPrivateFieldGet(this, _HopperClient_socket, "f")) === null || _c === void 0 ? void 0 : _c.destroyed) === true)
                        __classPrivateFieldSet(this, _HopperClient_socket, undefined, "f");
                    // Retained external launches may publish their authenticated socket later.
                    if (__classPrivateFieldGet(this, _HopperClient_resources, "f").runtimeRoot === undefined) {
                        __classPrivateFieldSet(this, _HopperClient_token, undefined, "f");
                        __classPrivateFieldSet(this, _HopperClient_runId, undefined, "f");
                    }
                    if (__classPrivateFieldGet(this, _HopperClient_socket, "f") === undefined)
                        __classPrivateFieldGet(this, _HopperClient_responses, "f").reset();
                    if (__classPrivateFieldGet(this, _HopperClient_resources, "f").processSupervisor === undefined) {
                        __classPrivateFieldSet(this, _HopperClient_launcherExitCode, undefined, "f");
                        __classPrivateFieldSet(this, _HopperClient_launcherFailureDiagnostic, undefined, "f");
                    }
                    __classPrivateFieldSet(this, _HopperClient_closing, false, "f");
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    });
}, _HopperClient_connect = function _HopperClient_connect(socketPath, deadline) {
    return __awaiter(this, void 0, void 0, function () {
        var _a, failure, _b, _c, cause_5, _d, attempt, _e, _f;
        return __generator(this, function (_g) {
            switch (_g.label) {
                case 0:
                    if (!(deadline.remainingMs() > 0)) return [3 /*break*/, 18];
                    if (!deadline.signal.aborted) return [3 /*break*/, 2];
                    _a = result_js_1.err;
                    return [4 /*yield*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_startupInterruption).call(this, deadline)];
                case 1: return [2 /*return*/, _a.apply(void 0, [_g.sent()])];
                case 2:
                    if (__classPrivateFieldGet(this, _HopperClient_closing, "f"))
                        return [2 /*return*/, (0, result_js_1.err)(new hopperErrors_js_1.HopperProcessError(null))];
                    if (!(__classPrivateFieldGet(this, _HopperClient_launcherExitCode, "f") !== undefined &&
                        __classPrivateFieldGet(this, _HopperClient_resources, "f").launch !== undefined &&
                        (__classPrivateFieldGet(this, _HopperClient_resources, "f").launch.providerLifetime === "launcher-process" ||
                            __classPrivateFieldGet(this, _HopperClient_launcherExitCode, "f") !== 0))) return [3 /*break*/, 7];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_launcherStartupFailure).call(this, __classPrivateFieldGet(this, _HopperClient_resources, "f").launch.providerLifetime === "launcher-process", __classPrivateFieldGet(this, _HopperClient_launcherExitCode, "f"), deadline)];
                case 3:
                    failure = _g.sent();
                    if (!(deadline.interruption === "cancelled")) return [3 /*break*/, 5];
                    _c = result_js_1.err;
                    return [4 /*yield*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_startupInterruption).call(this, deadline)];
                case 4:
                    _b = _c.apply(void 0, [_g.sent()]);
                    return [3 /*break*/, 6];
                case 5:
                    _b = (0, result_js_1.err)(failure);
                    _g.label = 6;
                case 6: return [2 /*return*/, _b];
                case 7:
                    _g.trys.push([7, 9, , 13]);
                    return [4 /*yield*/, (0, promises_1.access)(socketPath)];
                case 8:
                    _g.sent();
                    return [3 /*break*/, 13];
                case 9:
                    cause_5 = _g.sent();
                    // best-effort cleanup: socket polling; absence means keep waiting.
                    void cause_5;
                    return [4 /*yield*/, deadline.wait(50)];
                case 10:
                    if (!((_g.sent()) === "aborted")) return [3 /*break*/, 12];
                    _d = result_js_1.err;
                    return [4 /*yield*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_startupInterruption).call(this, deadline)];
                case 11: return [2 /*return*/, _d.apply(void 0, [_g.sent()])];
                case 12: return [3 /*break*/, 0];
                case 13: return [4 /*yield*/, (0, HopperSocketConnection_js_1.connectHopperSocketOnce)(socketPath, deadline.signal)];
                case 14:
                    attempt = _g.sent();
                    if (attempt.ok) {
                        __classPrivateFieldSet(this, _HopperClient_socket, attempt.value, "f");
                        __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_attachSocket).call(this, attempt.value);
                        return [2 /*return*/, (0, result_js_1.ok)(undefined)];
                    }
                    return [4 /*yield*/, deadline.wait(50)];
                case 15:
                    if (!((_g.sent()) === "aborted")) return [3 /*break*/, 17];
                    _e = result_js_1.err;
                    return [4 /*yield*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_startupInterruption).call(this, deadline)];
                case 16: return [2 /*return*/, _e.apply(void 0, [_g.sent()])];
                case 17: return [3 /*break*/, 0];
                case 18:
                    _f = result_js_1.err;
                    return [4 /*yield*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_startupInterruption).call(this, deadline)];
                case 19: return [2 /*return*/, _f.apply(void 0, [_g.sent()])];
            }
        });
    });
}, _HopperClient_startupInterruption = function _HopperClient_startupInterruption(deadline) {
    return __awaiter(this, void 0, void 0, function () {
        var _a, _b, _c, _d, _e;
        var _f, _g;
        return __generator(this, function (_h) {
            switch (_h.label) {
                case 0:
                    if (deadline.signal.reason === SharedStartupAttempt_js_1.STARTUP_OWNER_CLOSED)
                        return [2 /*return*/, new hopperErrors_js_1.HopperProtocolError("Hopper session closed during startup")];
                    if (deadline.interruption === "cancelled")
                        return [2 /*return*/, new hopperErrors_js_1.HopperCancelledError()];
                    _a = hopperErrors_js_1.HopperTimeoutError.bind;
                    _b = [void 0, deadline.timeoutMs,
                        undefined,
                        undefined,
                        "not_started",
                        "launch"];
                    _d = (_c = __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_launcherOutcome)).call;
                    _e = [this];
                    return [4 /*yield*/, ((_f = __classPrivateFieldGet(this, _HopperClient_resources, "f").processSupervisor) === null || _f === void 0 ? void 0 : _f.waitForOutputClose(0))];
                case 1: return [2 /*return*/, new (_a.apply(hopperErrors_js_1.HopperTimeoutError, _b.concat([_d.apply(_c, _e.concat([(_g = (_h.sent())) !== null && _g !== void 0 ? _g : false]))])))()];
            }
        });
    });
}, _HopperClient_launcherOutcome = function _HopperClient_launcherOutcome(outputClosed) {
    var _a, _b, _c;
    var snapshot = (_a = __classPrivateFieldGet(this, _HopperClient_resources, "f").processSupervisor) === null || _a === void 0 ? void 0 : _a.snapshot();
    var token = __classPrivateFieldGet(this, _HopperClient_token, "f");
    if (snapshot === undefined)
        return undefined;
    return {
        exit_code: (_b = snapshot.exitCode) !== null && _b !== void 0 ? _b : null,
        signal: (_c = snapshot.signal) !== null && _c !== void 0 ? _c : null,
        stdout: {
            text: (0, ProviderDiagnosticRedaction_js_1.redactCapturedTransportCredential)(snapshot.stdout, token, "[redacted transport credential]"),
            bytes: snapshot.stdout.observedBytes,
            retained_bytes: snapshot.stdout.bytes,
        },
        stderr: {
            text: (0, ProviderDiagnosticRedaction_js_1.redactCapturedTransportCredential)(snapshot.stderr, token, "[redacted transport credential]"),
            bytes: snapshot.stderr.observedBytes,
            retained_bytes: snapshot.stderr.bytes,
        },
        output_closed: outputClosed,
        diagnostic_truncated: snapshot.diagnosticTruncated === true,
    };
}, _HopperClient_launcherStartupFailure = function _HopperClient_launcherStartupFailure(ownsProviderLifetime, exitCode, deadline) {
    return __awaiter(this, void 0, void 0, function () {
        var process, outputClosed, launcherFailure;
        var _a, _b, _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    process = __classPrivateFieldGet(this, _HopperClient_resources, "f").processSupervisor;
                    return [4 /*yield*/, (process === null || process === void 0 ? void 0 : process.waitForOutputClose(Math.min(1000, deadline.remainingMs())))];
                case 1:
                    outputClosed = (_a = (_d.sent())) !== null && _a !== void 0 ? _a : false;
                    launcherFailure = __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_launcherOutcome).call(this, outputClosed);
                    if (ownsProviderLifetime)
                        return [2 /*return*/, new hopperErrors_js_1.HopperProcessError(exitCode, {
                                diagnostic: __classPrivateFieldGet(this, _HopperClient_launcherFailureDiagnostic, "f"),
                                providerState: "exited",
                                stage: "launch",
                                launcherFailure: launcherFailure,
                            })];
                    if (((_b = __classPrivateFieldGet(this, _HopperClient_resources, "f").launch) === null || _b === void 0 ? void 0 : _b.authorizationDenialBeforeHandoff) === true &&
                        (0, HopperProcessDiagnostic_js_1.nativeHopperLaunchWasDenied)(launcherFailure)) {
                        __classPrivateFieldGet(this, _HopperClient_resources, "f").shutdownConfirmed = true;
                        return [2 /*return*/, new hopperErrors_js_1.HopperStartError({
                                userMessage: "macOS denied permission to send Apple Events to Hopper. Allow the application that starts REA under System Settings > Privacy & Security > Automation, then retry opening the target.",
                                launcherFailure: launcherFailure,
                            })];
                    }
                    if ((0, HopperProcessDiagnostic_js_1.hopperLauncherReportedApplicationNotFound)(launcherFailure)) {
                        // Only the verified native helper's Spotlight exit precedes any target
                        // handoff. Wrappers can forward the same message after opening a document.
                        if (((_c = __classPrivateFieldGet(this, _HopperClient_resources, "f").launch) === null || _c === void 0 ? void 0 : _c.nativeHelperVerified) === true)
                            __classPrivateFieldGet(this, _HopperClient_resources, "f").shutdownConfirmed = true;
                        return [2 /*return*/, new hopperErrors_js_1.HopperStartError({
                                userMessage: "Hopper's launcher could not find Hopper because it relies on Spotlight. Enable Spotlight indexing for the volume that contains Hopper (for example: sudo mdutil -i on /System/Volumes/Data), wait for indexing to finish, then retry opening the target.",
                                launcherFailure: launcherFailure,
                            })];
                    }
                    return [2 /*return*/, new hopperErrors_js_1.HopperStartError(__assign({ userMessage: "Hopper's launcher helper failed before bridge readiness. Review details.launcher and complete Hopper setup before retrying." }, (launcherFailure === undefined ? {} : { launcherFailure: launcherFailure })))];
            }
        });
    });
}, _HopperClient_request = function _HopperClient_request(method, params, options) {
    return __awaiter(this, void 0, void 0, function () {
        var id, _a, _b, _c, _d, _e, _f, _g, _h, socket, token, startedAt, result;
        var _j;
        var _k, _l, _m, _o;
        var _p, _q;
        return __generator(this, function (_r) {
            switch (_r.label) {
                case 0:
                    id = (__classPrivateFieldSet(this, _HopperClient_nextId, (_q = __classPrivateFieldGet(this, _HopperClient_nextId, "f"), _p = _q++, _q), "f"), _p);
                    if (!(((_k = __classPrivateFieldGet(this, _HopperClient_resources, "f").launch) === null || _k === void 0 ? void 0 : _k.providerLifetime) === "launcher-process" &&
                        __classPrivateFieldGet(this, _HopperClient_launcherExitCode, "f") !== undefined)) return [3 /*break*/, 2];
                    _b = (_a = __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_unavailableRequest)).call;
                    _c = [this];
                    _d = hopperErrors_js_1.HopperProcessError.bind;
                    _e = [void 0, __classPrivateFieldGet(this, _HopperClient_launcherExitCode, "f")];
                    _j = {
                        diagnostic: __classPrivateFieldGet(this, _HopperClient_launcherFailureDiagnostic, "f"),
                        operation: method,
                        requestId: id,
                        providerState: "exited",
                        stage: (0, HopperOperationStage_js_1.hopperOperationStage)(method)
                    };
                    _g = (_f = __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_launcherOutcome)).call;
                    _h = [this];
                    return [4 /*yield*/, ((_l = __classPrivateFieldGet(this, _HopperClient_resources, "f").processSupervisor) === null || _l === void 0 ? void 0 : _l.waitForOutputClose(0))];
                case 1: return [2 /*return*/, _b.apply(_a, _c.concat([new (_d.apply(hopperErrors_js_1.HopperProcessError, _e.concat([(_j.launcherFailure = _g.apply(_f, _h.concat([(_m = (_r.sent())) !== null && _m !== void 0 ? _m : false])),
                                _j)])))()]))];
                case 2:
                    socket = __classPrivateFieldGet(this, _HopperClient_socket, "f");
                    token = __classPrivateFieldGet(this, _HopperClient_token, "f");
                    if (socket === undefined || socket.destroyed || token === undefined) {
                        return [2 /*return*/, __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_unavailableRequest).call(this, new hopperErrors_js_1.HopperProcessError(null, {
                                operation: method,
                                requestId: id,
                                providerState: "unreachable",
                                stage: (0, HopperOperationStage_js_1.hopperOperationStage)(method),
                            }))];
                    }
                    if (((_o = options.signal) === null || _o === void 0 ? void 0 : _o.aborted) === true)
                        return [2 /*return*/, (0, result_js_1.err)(new hopperErrors_js_1.HopperCancelledError())];
                    startedAt = performance.now();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _HopperClient_requests, "f").run(id, method, params, __assign(__assign(__assign({}, (options.signal === undefined ? {} : { signal: options.signal })), (options.timeoutMs === undefined
                            ? {}
                            : { timeoutMs: options.timeoutMs })), (options.progress !== undefined ? { progress: options.progress } : {})))];
                case 3:
                    result = _r.sent();
                    __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_retainRequestHealth).call(this, result, id, method);
                    __classPrivateFieldGet(this, _HopperClient_logger, "f")[result.ok ? "debug" : "warn"](__assign({ method: method, durationMs: Math.round((performance.now() - startedAt) * 100) / 100, status: result.ok ? "ok" : "error" }, (result.ok ? {} : { errorTag: result.error._tag })), "Hopper bridge request completed");
                    return [2 /*return*/, result];
            }
        });
    });
}, _HopperClient_attachSocket = function _HopperClient_attachSocket(socket) {
    socket.setEncoding("utf8");
    socket.on("data", __classPrivateFieldGet(this, _HopperClient_onSocketData, "f"));
    socket.on("error", __classPrivateFieldGet(this, _HopperClient_onSocketError, "f"));
    socket.on("close", __classPrivateFieldGet(this, _HopperClient_onSocketClose, "f"));
}, _HopperClient_acceptBridgeMessage = function _HopperClient_acceptBridgeMessage(message) {
    if (!("event" in message))
        return __classPrivateFieldGet(this, _HopperClient_requests, "f").accept(message.id, (0, protocol_js_1.responseResult)(message));
    if (!__classPrivateFieldGet(this, _HopperClient_requests, "f").acceptEvent(message))
        return false;
    __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_emitBridgeDiagnostic).call(this, message);
    return true;
}, _HopperClient_emitBridgeDiagnostic = function _HopperClient_emitBridgeDiagnostic(message) {
    var _a, _b;
    if (message.event.type !== "diagnostic")
        return;
    try {
        (_b = (_a = __classPrivateFieldGet(this, _HopperClient_options, "f")).onDiagnostic) === null || _b === void 0 ? void 0 : _b.call(_a, {
            type: "bridge-diagnostic",
            request_id: message.id,
            code: message.event.error.code,
            category: message.event.error.type,
            message: message.event.error.message,
        });
    }
    catch (cause) {
        // best-effort cleanup: diagnostic consumers must not break the client.
        void cause;
        __classPrivateFieldGet(this, _HopperClient_logger, "f").warn({ requestId: message.id }, "Hopper bridge diagnostic consumer rejected an event");
    }
}, _HopperClient_detachSocket = function _HopperClient_detachSocket(socket) {
    socket.off("data", __classPrivateFieldGet(this, _HopperClient_onSocketData, "f"));
    socket.off("error", __classPrivateFieldGet(this, _HopperClient_onSocketError, "f"));
    socket.off("close", __classPrivateFieldGet(this, _HopperClient_onSocketClose, "f"));
}, _HopperClient_releaseTransport = function _HopperClient_releaseTransport() {
    var socket = __classPrivateFieldGet(this, _HopperClient_socket, "f");
    __classPrivateFieldSet(this, _HopperClient_socket, undefined, "f");
    __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_failAll).call(this, new hopperErrors_js_1.HopperProcessError(null));
    if (socket !== undefined)
        __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_detachSocket).call(this, socket);
    socket === null || socket === void 0 ? void 0 : socket.destroy();
    __classPrivateFieldGet(this, _HopperClient_responses, "f").reset();
}, _HopperClient_attachLauncher = function _HopperClient_attachLauncher(launch) {
    var _this = this;
    __classPrivateFieldGet(this, _HopperClient_resources, "f").processSupervisor = new ProviderProcess_js_1.ProviderProcessSupervisor(launch, {
        maxDiagnosticBytes: exports.HOPPER_PROCESS_DIAGNOSTIC_BYTES,
        onDiagnostic: function (event) { return __classPrivateFieldGet(_this, _HopperClient_instances, "m", _HopperClient_onLauncherDiagnostic).call(_this, launch, event); },
    });
}, _HopperClient_onLauncherDiagnostic = function _HopperClient_onLauncherDiagnostic(launch, event) {
    var _a, _b, _c, _d;
    if (event.type === "output" && event.stream === "stderr") {
        (_b = (_a = __classPrivateFieldGet(this, _HopperClient_options, "f")).onDiagnostic) === null || _b === void 0 ? void 0 : _b.call(_a, {
            type: "launcher-stderr",
            bytes: event.bytes,
        });
        return;
    }
    if (event.type === "error") {
        __classPrivateFieldGet(this, _HopperClient_logger, "f").warn({ message: event.message }, "Hopper launcher process emitted an error");
        return;
    }
    if (event.type !== "exit")
        return;
    __classPrivateFieldSet(this, _HopperClient_launcherExitCode, event.code, "f");
    __classPrivateFieldSet(this, _HopperClient_launcherFailureDiagnostic, (0, HopperProcessDiagnostic_js_1.hopperLauncherFailureDiagnostic)(event), "f");
    (_d = (_c = __classPrivateFieldGet(this, _HopperClient_options, "f")).onDiagnostic) === null || _d === void 0 ? void 0 : _d.call(_c, {
        type: "launcher-exit",
        code: event.code,
    });
    if (launch.providerLifetime === "launcher-process" && !__classPrivateFieldGet(this, _HopperClient_closing, "f")) {
        __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_rememberExit).call(this, event.code);
        __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_failAll).call(this, new hopperErrors_js_1.HopperProcessError(event.code, {
            diagnostic: __classPrivateFieldGet(this, _HopperClient_launcherFailureDiagnostic, "f"),
            providerState: "exited",
            launcherFailure: __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_launcherOutcome).call(this, false),
        }));
    }
}, _HopperClient_abortProtocol = function _HopperClient_abortProtocol(message, cause) {
    var _a;
    __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_failAll).call(this, new hopperErrors_js_1.HopperProtocolError(message, { cause: cause }));
    (_a = __classPrivateFieldGet(this, _HopperClient_socket, "f")) === null || _a === void 0 ? void 0 : _a.destroy();
}, _HopperClient_failAll = function _HopperClient_failAll(error) {
    __classPrivateFieldGet(this, _HopperClient_requests, "f").failAll(error);
}, _HopperClient_unavailableRequest = function _HopperClient_unavailableRequest(error) {
    __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_rememberProcessFailure).call(this, error, error.requestId === undefined || error.operation === undefined
        ? []
        : [{ requestId: error.requestId, operation: error.operation }]);
    return (0, result_js_1.err)(error);
}, _HopperClient_retainRequestHealth = function _HopperClient_retainRequestHealth(result, requestId, operation) {
    var _a, _b;
    if (__classPrivateFieldGet(this, _HopperClient_closing, "f"))
        return;
    if (result.ok)
        return;
    if (!(result.error instanceof hopperErrors_js_1.HopperProcessError))
        return;
    __classPrivateFieldGet(this, _HopperClient_instances, "m", _HopperClient_rememberProcessFailure).call(this, result.error, [
        {
            requestId: (_a = result.error.requestId) !== null && _a !== void 0 ? _a : requestId,
            operation: (_b = result.error.operation) !== null && _b !== void 0 ? _b : operation,
        },
    ]);
}, _HopperClient_rememberExit = function _HopperClient_rememberExit(code) {
    var _a, _b;
    if (__classPrivateFieldGet(this, _HopperClient_closing, "f"))
        return;
    var previous = __classPrivateFieldGet(this, _HopperClient_operationFailure, "f");
    __classPrivateFieldSet(this, _HopperClient_operationFailure, {
        state: "exited",
        exitCode: (_a = code !== null && code !== void 0 ? code : previous === null || previous === void 0 ? void 0 : previous.exitCode) !== null && _a !== void 0 ? _a : null,
        startupFailure: (0, hopperStartupFailure_js_1.hopperStartupFailure)(code) !== undefined ||
            (previous === null || previous === void 0 ? void 0 : previous.startupFailure) === true,
        requests: (_b = previous === null || previous === void 0 ? void 0 : previous.requests) !== null && _b !== void 0 ? _b : [],
    }, "f");
}, _HopperClient_rememberProcessFailure = function _HopperClient_rememberProcessFailure(error, requests) {
    var _a, _b, _c;
    if (__classPrivateFieldGet(this, _HopperClient_closing, "f"))
        return;
    var previous = __classPrivateFieldGet(this, _HopperClient_operationFailure, "f");
    var state = processFailureState(error);
    var startupFailure = error.stage === "launch" ||
        error.failureCode !== undefined ||
        (previous === null || previous === void 0 ? void 0 : previous.startupFailure) === true;
    var merged = mergeFailedRequests((_a = previous === null || previous === void 0 ? void 0 : previous.requests) !== null && _a !== void 0 ? _a : [], requests);
    if (previous !== undefined &&
        PROCESS_FAILURE_RANK[previous.state] > PROCESS_FAILURE_RANK[state]) {
        __classPrivateFieldSet(this, _HopperClient_operationFailure, __assign(__assign({}, previous), { startupFailure: startupFailure, requests: merged }), "f");
        return;
    }
    __classPrivateFieldSet(this, _HopperClient_operationFailure, {
        state: state,
        exitCode: state === "exited"
            ? ((_c = (_b = error.exitCode) !== null && _b !== void 0 ? _b : previous === null || previous === void 0 ? void 0 : previous.exitCode) !== null && _c !== void 0 ? _c : null)
            : null,
        startupFailure: startupFailure,
        requests: merged,
    }, "f");
};
var PROCESS_FAILURE_RANK = {
    not_started: 0,
    unknown: 0,
    unreachable: 1,
    exited: 2,
};
var processFailureState = function (error) {
    return error.providerState === "exited" || error.exitCode !== null
        ? "exited"
        : error.providerState;
};
var mergeFailedRequests = function (current, added) {
    var byId = new Map();
    for (var _i = 0, _a = __spreadArray(__spreadArray([], current, true), added, true); _i < _a.length; _i++) {
        var request = _a[_i];
        byId.set(request.requestId, request);
    }
    return __spreadArray([], byId.values(), true).sort(function (left, right) { return left.requestId - right.requestId; });
};
var isAborted = function (signal) { return (signal === null || signal === void 0 ? void 0 : signal.aborted) === true; };
