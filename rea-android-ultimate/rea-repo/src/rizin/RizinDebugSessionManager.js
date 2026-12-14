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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var _RizinDebugSessionManager_instances, _RizinDebugSessionManager_sessions, _RizinDebugSessionManager_activeStarts, _RizinDebugSessionManager_sessionReservations, _RizinDebugSessionManager_environment, _RizinDebugSessionManager_closingAll, _RizinDebugSessionManager_startDrainWaiters, _RizinDebugSessionManager_command, _RizinDebugSessionManager_frameTimeoutMs, _RizinDebugSessionManager_startupTimeoutMs, _RizinDebugSessionManager_maxCommandOutputBytes, _RizinDebugSessionManager_platform, _RizinDebugSessionManager_stopProcess, _RizinDebugSessionManager_spawnProcess, _RizinDebugSessionManager_start, _RizinDebugSessionManager_receive, _RizinDebugSessionManager_deliverBufferedFrame, _RizinDebugSessionManager_startupCapturedOutput, _RizinDebugSessionManager_deliverFrame, _RizinDebugSessionManager_failProtocol, _RizinDebugSessionManager_stopDebuggerOnly, _RizinDebugSessionManager_detachInferior, _RizinDebugSessionManager_detachInferiorUnlocked, _RizinDebugSessionManager_verifyInferiorOutputConfiguration, _RizinDebugSessionManager_runInternalCommand, _RizinDebugSessionManager_retainCleanupFailure, _RizinDebugSessionManager_stopAfterProtocolFailure;
Object.defineProperty(exports, "__esModule", { value: true });
exports.assertRizinProcessStartTimeStable = exports.parseRizinProcStartTime = exports.RizinDebugSessionManager = exports.createRizinCommandTimeoutEvidence = exports.isRizinCommandDeadlineExpired = exports.RIZIN_DEBUGGER_PROVIDER_IDENTITY = void 0;
var node_crypto_1 = require("node:crypto");
var node_buffer_1 = require("node:buffer");
var promises_1 = require("node:fs/promises");
var node_fs_1 = require("node:fs");
var node_tty_1 = require("node:tty");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var evidence_js_1 = require("../domain/evidence.js");
var result_js_1 = require("../domain/result.js");
var ProviderProcess_js_1 = require("../process/ProviderProcess.js");
var ownedDebuggerSession_js_1 = require("../process/ownedDebuggerSession.js");
var callerPath_js_1 = require("../filesystem/callerPath.js");
var MAX_SESSIONS = 8;
var MAX_PENDING_COMMANDS = 16;
var FRAME_TIMEOUT_MS = 120000;
var CLEANUP_COMMAND_TIMEOUT_MS = 1000;
var STARTUP_TIMEOUT_MS = 30000;
var MAX_FRAME_BYTES = 16 * 1024 * 1024;
var MAX_COMMAND_OUTPUT_BYTES = 16 * 1024 * 1024;
var MAX_QUEUED_FRAME_BYTES = 4 * 1024 * 1024;
var MAX_QUEUED_FRAMES = 4096;
var MIN_QUEUED_FRAME_CHARGE_BYTES = 64;
var MAX_COMMAND_FRAMES = 4096;
var MAX_RECENT_FRAME_BYTES = 16 * 1024;
var MAX_DIAGNOSTIC_BYTES = 64 * 1024;
exports.RIZIN_DEBUGGER_PROVIDER_IDENTITY = {
    id: "rizin.debugger",
    name: "Rizin debugger",
    version: null,
};
var RIZIN_LAUNCH_PROVENANCE_LIMITATION = "Launch provenance records the original and resolved startup paths; it does not establish the current target after unrestricted debugger commands.";
var createRizinCommandEvidence = function (_a) {
    var sessionId = _a.sessionId, command = _a.command, result = _a.result, inferiorTty = _a.inferiorTty, launchProvenance = _a.launchProvenance, limitations = _a.limitations;
    return (0, evidence_js_1.createEvidence)(undefined, exports.RIZIN_DEBUGGER_PROVIDER_IDENTITY, {
        predicateType: "rea.debugger.command-observation",
        operation: "rizin_debug_command",
        parameters: {
            session_id: sessionId,
            command: command,
            inferior_tty: inferiorTty,
            launch_provenance: __assign({}, launchProvenance),
        },
        result: __assign({}, result),
        rawResult: __assign({}, result),
        subjectUnavailableReason: "The current debugger target identity is not established by the Rizin session identifier.",
        limitations: __spreadArray(__spreadArray(__spreadArray(__spreadArray([], limitations, true), (result.completion_status === "unknown"
            ? [
                "Interrupted output may include an incomplete completion-marker prefix; it is retained because it cannot be distinguished from command diagnostics.",
            ]
            : []), true), (result.output_invalid_utf8
            ? [
                "Collected command frames contained invalid UTF-8 bytes; decoded text may contain replacement characters.",
            ]
            : []), true), [
            RIZIN_LAUNCH_PROVENANCE_LIMITATION,
        ], false),
    });
};
var isRizinCommandDeadlineExpired = function (remainingMs) {
    return remainingMs <= 0;
};
exports.isRizinCommandDeadlineExpired = isRizinCommandDeadlineExpired;
var createRizinCommandTimeoutEvidence = function (_a) {
    var sessionId = _a.sessionId, command = _a.command, result = _a.result, inferiorTty = _a.inferiorTty, cleanupFailure = _a.cleanupFailure, launchProvenance = _a.launchProvenance;
    return createRizinCommandEvidence({
        sessionId: sessionId,
        command: command,
        result: result,
        inferiorTty: inferiorTty,
        launchProvenance: launchProvenance,
        limitations: __spreadArray(__spreadArray(__spreadArray([
            "The command timed out before its completion marker; retained output is partial and completion is unknown."
        ], (result.output_invalid_utf8
            ? [
                "Collected command frame bytes did not form valid UTF-8; displayed output contains replacement characters.",
            ]
            : []), true), (cleanupFailure === undefined
            ? [
                "The owned debugger session was stopped because output correlation could no longer be guaranteed.",
            ]
            : [
                "The owned debugger session remains retained because cleanup could not be verified: ".concat(cleanupFailure),
            ]), true), [
            "The command is unrestricted and may access local files, the shell, network, or mutate the target.",
        ], false),
    });
};
exports.createRizinCommandTimeoutEvidence = createRizinCommandTimeoutEvidence;
var RizinProcessExitError = /** @class */ (function (_super) {
    __extends(RizinProcessExitError, _super);
    function RizinProcessExitError(message) {
        if (message === void 0) { message = "Rizin exited before completing the active command"; }
        return _super.call(this, message) || this;
    }
    return RizinProcessExitError;
}(Error));
var RizinFrameTimeoutError = /** @class */ (function (_super) {
    __extends(RizinFrameTimeoutError, _super);
    function RizinFrameTimeoutError() {
        return _super.call(this, "Timed out waiting for the next Rizin NUL frame") || this;
    }
    return RizinFrameTimeoutError;
}(Error));
/** Owns persistent Rizin debugger processes independently from BinarySession. */
var RizinDebugSessionManager = /** @class */ (function () {
    function RizinDebugSessionManager(environment, options) {
        if (environment === void 0) { environment = process.env; }
        if (options === void 0) { options = {}; }
        var _a, _b, _c, _d, _e, _f, _g;
        _RizinDebugSessionManager_instances.add(this);
        _RizinDebugSessionManager_sessions.set(this, new Map());
        _RizinDebugSessionManager_activeStarts.set(this, 0);
        _RizinDebugSessionManager_sessionReservations.set(this, 0);
        _RizinDebugSessionManager_environment.set(this, void 0);
        _RizinDebugSessionManager_closingAll.set(this, false);
        _RizinDebugSessionManager_startDrainWaiters.set(this, []);
        _RizinDebugSessionManager_command.set(this, void 0);
        _RizinDebugSessionManager_frameTimeoutMs.set(this, void 0);
        _RizinDebugSessionManager_startupTimeoutMs.set(this, void 0);
        _RizinDebugSessionManager_maxCommandOutputBytes.set(this, void 0);
        _RizinDebugSessionManager_platform.set(this, void 0);
        _RizinDebugSessionManager_stopProcess.set(this, void 0);
        _RizinDebugSessionManager_spawnProcess.set(this, void 0);
        __classPrivateFieldSet(this, _RizinDebugSessionManager_environment, __assign({}, environment), "f");
        __classPrivateFieldSet(this, _RizinDebugSessionManager_command, (_a = environment.REA_RIZIN_COMMAND) !== null && _a !== void 0 ? _a : "rizin", "f");
        __classPrivateFieldSet(this, _RizinDebugSessionManager_frameTimeoutMs, (_b = options.frameTimeoutMs) !== null && _b !== void 0 ? _b : FRAME_TIMEOUT_MS, "f");
        __classPrivateFieldSet(this, _RizinDebugSessionManager_startupTimeoutMs, (_c = options.startupTimeoutMs) !== null && _c !== void 0 ? _c : STARTUP_TIMEOUT_MS, "f");
        __classPrivateFieldSet(this, _RizinDebugSessionManager_maxCommandOutputBytes, (_d = options.maxCommandOutputBytes) !== null && _d !== void 0 ? _d : MAX_COMMAND_OUTPUT_BYTES, "f");
        __classPrivateFieldSet(this, _RizinDebugSessionManager_platform, (_e = options.platform) !== null && _e !== void 0 ? _e : process.platform, "f");
        __classPrivateFieldSet(this, _RizinDebugSessionManager_stopProcess, (_f = options.stopProcess) !== null && _f !== void 0 ? _f : ownedDebuggerSession_js_1.stopOwnedDebuggerProcess, "f");
        __classPrivateFieldSet(this, _RizinDebugSessionManager_spawnProcess, (_g = options.spawnProcess) !== null && _g !== void 0 ? _g : ProviderProcess_js_1.spawnOwnedProviderProcess, "f");
    }
    RizinDebugSessionManager.prototype.start = function (input, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var occupied, reserved, releaseReservation, _i, _a, resolve;
            var _this = this;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (__classPrivateFieldGet(this, _RizinDebugSessionManager_closingAll, "f"))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("start_rizin_debug_session"))];
                        occupied = __classPrivateFieldGet(this, _RizinDebugSessionManager_sessions, "f").size + __classPrivateFieldGet(this, _RizinDebugSessionManager_sessionReservations, "f");
                        if (occupied >= MAX_SESSIONS)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisResourceConstraintError("start_rizin_debug_session", "memory", "Rizin session capacity reached.", { max_sessions: MAX_SESSIONS, active_or_reserved_sessions: occupied }))];
                        __classPrivateFieldSet(this, _RizinDebugSessionManager_activeStarts, __classPrivateFieldGet(this, _RizinDebugSessionManager_activeStarts, "f") + 1, "f");
                        __classPrivateFieldSet(this, _RizinDebugSessionManager_sessionReservations, __classPrivateFieldGet(this, _RizinDebugSessionManager_sessionReservations, "f") + 1, "f");
                        reserved = true;
                        releaseReservation = function () {
                            if (!reserved)
                                return;
                            reserved = false;
                            __classPrivateFieldSet(_this, _RizinDebugSessionManager_sessionReservations, __classPrivateFieldGet(_this, _RizinDebugSessionManager_sessionReservations, "f") - 1, "f");
                        };
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, , 3, 4]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_start).call(this, input, signal, releaseReservation)];
                    case 2: return [2 /*return*/, _b.sent()];
                    case 3:
                        releaseReservation();
                        __classPrivateFieldSet(this, _RizinDebugSessionManager_activeStarts, __classPrivateFieldGet(this, _RizinDebugSessionManager_activeStarts, "f") - 1, "f");
                        if (__classPrivateFieldGet(this, _RizinDebugSessionManager_activeStarts, "f") === 0)
                            for (_i = 0, _a = __classPrivateFieldGet(this, _RizinDebugSessionManager_startDrainWaiters, "f").splice(0); _i < _a.length; _i++) {
                                resolve = _a[_i];
                                resolve();
                            }
                        return [7 /*endfinally*/];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    RizinDebugSessionManager.prototype.execute = function (sessionId, command, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var session, release, acquired, commandSent, commandCapture, interruption, commandResult, previous, message, _a, marker, stdin, received, captured, cleanupFailure, stopped, result, evidence, cause_1, partialResult_1, capturedOutput, partialEvidence, evidence_1, stopped_1, evidence_2, _b, stopped_2, result, evidence_3, result, evidence_4, stopped_3, evidence, errorOptions, stopped;
            var _this = this;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        session = __classPrivateFieldGet(this, _RizinDebugSessionManager_sessions, "f").get(sessionId);
                        if (session === undefined ||
                            !session.ready ||
                            session.exited ||
                            session.protocolError !== undefined ||
                            session.closing ||
                            __classPrivateFieldGet(this, _RizinDebugSessionManager_closingAll, "f"))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("rizin_debug_command"))];
                        if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("rizin_debug_command"))];
                        if (session.pendingCommandCount >= MAX_PENDING_COMMANDS)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisResourceConstraintError("rizin_debug_command", "transport", "Rizin command queue capacity reached.", {
                                    max_pending_commands: MAX_PENDING_COMMANDS,
                                    active_or_queued_commands: session.pendingCommandCount,
                                }))];
                        session.pendingCommandCount += 1;
                        acquired = false;
                        commandSent = false;
                        commandResult = function (capture, completion) { return (__assign({ command: command, output: capture.output, output_scope: "command_and_interleaved_session_output", output_truncated: capture.outputTruncated, completion_status: completion, backend: session.backend }, (capture.outputInvalidUtf8
                            ? { output_invalid_utf8: true }
                            : {}))); };
                        previous = session.commandTail;
                        session.commandTail = new Promise(function (resolve) {
                            release = resolve;
                        });
                        _c.label = 1;
                    case 1:
                        _c.trys.push([1, 8, 18, 19]);
                        return [4 /*yield*/, waitForTurn(previous, signal)];
                    case 2:
                        _c.sent();
                        acquired = true;
                        if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("rizin_debug_command"))];
                        if (!session.ready ||
                            session.exited ||
                            session.closing ||
                            __classPrivateFieldGet(this, _RizinDebugSessionManager_closingAll, "f") ||
                            session.protocolError !== undefined)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("rizin_debug_command"))];
                        if (!hasUnclaimedRizinFrames(session)) return [3 /*break*/, 4];
                        message = "Unsolicited Rizin frames arrived before a command; command output can no longer be safely correlated.";
                        __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_failProtocol).call(this, session, message);
                        _a = result_js_1.err;
                        return [4 /*yield*/, __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_stopAfterProtocolFailure).call(this, session, undefined, {
                                commandTurnHeld: true,
                            })];
                    case 3: return [2 /*return*/, _a.apply(void 0, [_c.sent()])];
                    case 4:
                        marker = "__REA_COMMAND_COMPLETE_".concat((0, node_crypto_1.randomUUID)().replaceAll("-", ""), "__");
                        // Arbitrary debugger commands can create or replace inferiors. Discard
                        // the prior inventory before any command bytes reach the provider.
                        session.inferiorInventoryComplete = false;
                        session.knownInferiorIdentities.clear();
                        commandSent = true;
                        session.commandCaptureActive = true;
                        session.commandOutputDropped = false;
                        stdin = session.launched.process.stdin;
                        if (stdin === null ||
                            stdin === undefined ||
                            stdin.destroyed ||
                            !stdin.writable) {
                            __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_failProtocol).call(this, session, "Rizin stdin stream is closed.");
                        }
                        else {
                            try {
                                stdin.write("".concat(command, "\n!echo ").concat(marker, "\n"), "utf8", function (cause) {
                                    if (cause)
                                        __classPrivateFieldGet(_this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_failProtocol).call(_this, session, "Rizin stdin write failed: ".concat(cause.message));
                                });
                            }
                            catch (cause) {
                                __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_failProtocol).call(this, session, "Rizin stdin write failed: ".concat(cause instanceof Error ? cause.message : "unknown error"));
                            }
                        }
                        return [4 /*yield*/, waitForCommandFrames(session, marker, __classPrivateFieldGet(this, _RizinDebugSessionManager_frameTimeoutMs, "f"), signal, __classPrivateFieldGet(this, _RizinDebugSessionManager_maxCommandOutputBytes, "f"))];
                    case 5:
                        received = _c.sent();
                        commandCapture = received.ok ? received.value : received.error.capture;
                        if (!received.ok) {
                            interruption = received.error;
                            throw interruption.cause;
                        }
                        captured = received.value;
                        if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                            throw new analysisErrorCore_js_1.AnalysisCancelledError("rizin_debug_command");
                        cleanupFailure = void 0;
                        if (!captured.outputTruncated) return [3 /*break*/, 7];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_stopDebuggerOnly).call(this, session, true)];
                    case 6:
                        stopped = _c.sent();
                        if (stopped.status === "incomplete")
                            cleanupFailure = stopped.reason;
                        _c.label = 7;
                    case 7:
                        result = commandResult(captured, captured.outputTruncated ? "unknown" : "complete");
                        evidence = createRizinCommandEvidence({
                            sessionId: sessionId,
                            command: command,
                            result: result,
                            inferiorTty: session.inferiorTty,
                            launchProvenance: session.launchProvenance,
                            limitations: __spreadArray(__spreadArray([
                                "Rizin commands and debugger effects depend on the loaded IO plugin and target.",
                                "Output contains all NUL frames through an explicit command-completion marker; backend output interleaved before that marker cannot be distinguished from command output."
                            ], (captured.outputTruncated
                                ? [
                                    "The Rizin command exceeded the output or frame limit. Retained output is partial and command completion is unknown.".concat(cleanupFailure === undefined ? " The owned debugger session was stopped." : " The owned debugger session remains retained because cleanup could not be verified: ".concat(cleanupFailure)),
                                ]
                                : []), true), [
                                "The command is unrestricted and may access local files, the shell, network, or mutate the target.",
                            ], false),
                        });
                        if (cleanupFailure !== undefined)
                            return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_retainCleanupFailure).call(this, session, "rizin_debug_command", cleanupFailure, {
                                    partialObservation: evidence,
                                }))];
                        return [2 /*return*/, (0, result_js_1.ok)({ result: result, evidence: evidence })];
                    case 8:
                        cause_1 = _c.sent();
                        partialResult_1 = commandCapture === undefined
                            ? undefined
                            : commandResult(commandCapture, "unknown");
                        capturedOutput = commandCapture === undefined
                            ? undefined
                            : {
                                stdout: commandCapture.output,
                                stderr: "",
                                truncated: commandCapture.outputTruncated,
                            };
                        partialEvidence = function (limitations) {
                            return partialResult_1 === undefined
                                ? undefined
                                : createRizinCommandEvidence({
                                    sessionId: sessionId,
                                    command: command,
                                    result: partialResult_1,
                                    inferiorTty: session.inferiorTty,
                                    launchProvenance: session.launchProvenance,
                                    limitations: limitations,
                                });
                        };
                        if (!((signal === null || signal === void 0 ? void 0 : signal.aborted) || cause_1 instanceof analysisErrorCore_js_1.AnalysisCancelledError)) return [3 /*break*/, 10];
                        if (!commandSent)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("rizin_debug_command", { cause: cause_1 }))];
                        evidence_1 = partialEvidence([
                            "The Rizin command was cancelled; collected frame output is partial and command completion is unknown.",
                            "The owned debugger session was stopped because command output can no longer be correlated safely.",
                            "The command is unrestricted and may access local files, the shell, network, or mutate the target.",
                        ]);
                        session.protocolError =
                            "A Rizin command was cancelled; the owned session was stopped because command output can no longer be correlated safely.";
                        return [4 /*yield*/, __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_stopDebuggerOnly).call(this, session, true)];
                    case 9:
                        stopped_1 = _c.sent();
                        if (stopped_1.status === "incomplete")
                            return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_retainCleanupFailure).call(this, session, "rizin_debug_command", stopped_1.reason, __assign({ cause: new analysisErrorCore_js_1.AnalysisCancelledError("rizin_debug_command", __assign({ cause: cause_1 }, (capturedOutput === undefined ? {} : { capturedOutput: capturedOutput }))) }, (evidence_1 === undefined
                                    ? {}
                                    : { partialObservation: evidence_1 }))))];
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("rizin_debug_command", __assign(__assign({ cause: cause_1 }, (capturedOutput === undefined ? {} : { capturedOutput: capturedOutput })), (evidence_1 === undefined ? {} : { partialObservation: evidence_1 }))))];
                    case 10:
                        if (!(session.protocolError !== undefined)) return [3 /*break*/, 12];
                        evidence_2 = partialEvidence([
                            session.protocolError,
                            "The Rizin protocol failed; retained command output is partial and completion is unknown.",
                            "The command is unrestricted and may access local files, the shell, network, or mutate the target.",
                        ]);
                        _b = result_js_1.err;
                        return [4 /*yield*/, __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_stopAfterProtocolFailure).call(this, session, cause_1, __assign({ commandTurnHeld: true }, (evidence_2 === undefined ? {} : { partialObservation: evidence_2 })))];
                    case 11: return [2 /*return*/, _b.apply(void 0, [_c.sent()])];
                    case 12:
                        if (!((interruption === null || interruption === void 0 ? void 0 : interruption.kind) === "timeout")) return [3 /*break*/, 14];
                        session.protocolError =
                            "Rizin command timed out before its completion marker; output correlation is no longer safe.";
                        return [4 /*yield*/, __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_stopDebuggerOnly).call(this, session, true)];
                    case 13:
                        stopped_2 = _c.sent();
                        result = __assign(__assign({}, commandResult(interruption.capture, "unknown")), { output_truncated: true });
                        evidence_3 = (0, exports.createRizinCommandTimeoutEvidence)({
                            sessionId: sessionId,
                            command: command,
                            result: result,
                            inferiorTty: session.inferiorTty,
                            cleanupFailure: stopped_2.status === "incomplete" ? stopped_2.reason : undefined,
                            launchProvenance: session.launchProvenance,
                        });
                        if (stopped_2.status === "incomplete")
                            return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_retainCleanupFailure).call(this, session, "rizin_debug_command", stopped_2.reason, {
                                    cause: cause_1,
                                    partialObservation: evidence_3,
                                }))];
                        return [2 /*return*/, (0, result_js_1.ok)({ result: result, evidence: evidence_3 })];
                    case 14:
                        if (!((interruption === null || interruption === void 0 ? void 0 : interruption.kind) === "exited")) return [3 /*break*/, 16];
                        result = commandResult(interruption.capture, "unknown");
                        evidence_4 = createRizinCommandEvidence({
                            sessionId: sessionId,
                            command: command,
                            result: result,
                            inferiorTty: session.inferiorTty,
                            launchProvenance: session.launchProvenance,
                            limitations: [
                                "Rizin exited before the command-completion marker; retained frame output is partial and command completion is unknown.",
                                "The command is unrestricted and may access local files, the shell, network, or mutate the target.",
                            ],
                        });
                        return [4 /*yield*/, __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_stopDebuggerOnly).call(this, session, true)];
                    case 15:
                        stopped_3 = _c.sent();
                        if (stopped_3.status === "incomplete")
                            return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_retainCleanupFailure).call(this, session, "rizin_debug_command", stopped_3.reason, { cause: cause_1, partialObservation: evidence_4 }))];
                        return [2 /*return*/, (0, result_js_1.ok)({ result: result, evidence: evidence_4 })];
                    case 16:
                        session.protocolError =
                            "Rizin did not return the current command-completion marker; the session was stopped to prevent late output from being attributed to a later command.";
                        evidence = partialEvidence([
                            session.protocolError,
                            "The command is unrestricted and may access local files, the shell, network, or mutate the target.",
                        ]);
                        errorOptions = __assign({ cause: cause_1 }, (evidence === undefined ? {} : { partialObservation: evidence }));
                        return [4 /*yield*/, __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_stopDebuggerOnly).call(this, session, true)];
                    case 17:
                        stopped = _c.sent();
                        if (stopped.status === "incomplete")
                            return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_retainCleanupFailure).call(this, session, "rizin_debug_command", stopped.reason, errorOptions))];
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisTimeoutError("rizin_debug_command", __classPrivateFieldGet(this, _RizinDebugSessionManager_frameTimeoutMs, "f"), errorOptions))];
                    case 18:
                        if (acquired) {
                            session.commandCaptureActive = false;
                            session.pendingCommandCount -= 1;
                            release === null || release === void 0 ? void 0 : release();
                        }
                        else
                            void previous.then(function () {
                                session.pendingCommandCount -= 1;
                                release === null || release === void 0 ? void 0 : release();
                            });
                        return [7 /*endfinally*/];
                    case 19: return [2 /*return*/];
                }
            });
        });
    };
    RizinDebugSessionManager.prototype.status = function (sessionId) {
        var session = __classPrivateFieldGet(this, _RizinDebugSessionManager_sessions, "f").get(sessionId);
        return session === undefined
            ? undefined
            : {
                session_id: session.id,
                state: session.exited ||
                    session.protocolError !== undefined ||
                    session.closing ||
                    !session.ready
                    ? "closed"
                    : "ready",
                inferior_tty: session.inferiorTty,
                recent_output: __spreadArray([], session.history, true),
                recent_output_truncated: session.historyTruncated,
                diagnostics_truncated: session.supervisor.snapshot().diagnosticTruncated === true,
                output_invalid_utf8: session.invalidUtf8Observed,
            };
    };
    RizinDebugSessionManager.prototype.close = function (sessionId) {
        return __awaiter(this, void 0, void 0, function () {
            var session, stopped;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (__classPrivateFieldGet(this, _RizinDebugSessionManager_closingAll, "f"))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("close_rizin_debug_session"))];
                        session = __classPrivateFieldGet(this, _RizinDebugSessionManager_sessions, "f").get(sessionId);
                        if (session === undefined)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("close_rizin_debug_session"))];
                        session.closing = true;
                        return [4 /*yield*/, __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_stopDebuggerOnly).call(this, session)];
                    case 1:
                        stopped = _a.sent();
                        if (stopped.status === "incomplete")
                            return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_retainCleanupFailure).call(this, session, "close_rizin_debug_session", stopped.reason))];
                        __classPrivateFieldGet(this, _RizinDebugSessionManager_sessions, "f").delete(sessionId);
                        return [2 /*return*/, (0, result_js_1.ok)({ target_state: "unknown" })];
                }
            });
        });
    };
    RizinDebugSessionManager.prototype.retryCleanupFailures = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _i, _a, session, stopped;
            var _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        _i = 0, _a = __classPrivateFieldGet(this, _RizinDebugSessionManager_sessions, "f").values();
                        _c.label = 1;
                    case 1:
                        if (!(_i < _a.length)) return [3 /*break*/, 4];
                        session = _a[_i];
                        if (session.cleanupFailures.size === 0)
                            return [3 /*break*/, 3];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_stopDebuggerOnly).call(this, session)];
                    case 2:
                        stopped = _c.sent();
                        if (stopped.status === "incomplete")
                            return [2 /*return*/, (0, result_js_1.err)((_b = __spreadArray([], session.cleanupFailures, true).at(-1)) !== null && _b !== void 0 ? _b : __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_retainCleanupFailure).call(this, session, "close_rizin_debug_session", stopped.reason))];
                        __classPrivateFieldGet(this, _RizinDebugSessionManager_sessions, "f").delete(session.id);
                        _c.label = 3;
                    case 3:
                        _i++;
                        return [3 /*break*/, 1];
                    case 4: return [2 /*return*/, (0, result_js_1.ok)(null)];
                }
            });
        });
    };
    RizinDebugSessionManager.prototype.closeAll = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _i, _a, session;
            var _this = this;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        __classPrivateFieldSet(this, _RizinDebugSessionManager_closingAll, true, "f");
                        if (!(__classPrivateFieldGet(this, _RizinDebugSessionManager_activeStarts, "f") > 0)) return [3 /*break*/, 2];
                        return [4 /*yield*/, new Promise(function (resolve) {
                                return __classPrivateFieldGet(_this, _RizinDebugSessionManager_startDrainWaiters, "f").push(resolve);
                            })];
                    case 1:
                        _b.sent();
                        _b.label = 2;
                    case 2:
                        for (_i = 0, _a = __classPrivateFieldGet(this, _RizinDebugSessionManager_sessions, "f").values(); _i < _a.length; _i++) {
                            session = _a[_i];
                            session.closing = true;
                        }
                        return [2 /*return*/, (0, ownedDebuggerSession_js_1.closeOwnedDebuggerSessions)(__classPrivateFieldGet(this, _RizinDebugSessionManager_sessions, "f"), function (session) { return __classPrivateFieldGet(_this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_stopDebuggerOnly).call(_this, session); }, "Rizin")];
                }
            });
        });
    };
    return RizinDebugSessionManager;
}());
exports.RizinDebugSessionManager = RizinDebugSessionManager;
_RizinDebugSessionManager_sessions = new WeakMap(), _RizinDebugSessionManager_activeStarts = new WeakMap(), _RizinDebugSessionManager_sessionReservations = new WeakMap(), _RizinDebugSessionManager_environment = new WeakMap(), _RizinDebugSessionManager_closingAll = new WeakMap(), _RizinDebugSessionManager_startDrainWaiters = new WeakMap(), _RizinDebugSessionManager_command = new WeakMap(), _RizinDebugSessionManager_frameTimeoutMs = new WeakMap(), _RizinDebugSessionManager_startupTimeoutMs = new WeakMap(), _RizinDebugSessionManager_maxCommandOutputBytes = new WeakMap(), _RizinDebugSessionManager_platform = new WeakMap(), _RizinDebugSessionManager_stopProcess = new WeakMap(), _RizinDebugSessionManager_spawnProcess = new WeakMap(), _RizinDebugSessionManager_instances = new WeakSet(), _RizinDebugSessionManager_start = function _RizinDebugSessionManager_start(input, signal, releaseReservation) {
    return __awaiter(this, void 0, void 0, function () {
        var ttyPath, ttyDevice, ttyInode, ttyHandle, ttyStat, cause_2, id, resolvedPath, launchProvenance, arguments_, launched, cause_3, session, cause_4, stopped, capturedOutput;
        var _this = this;
        var _a, _b, _c, _d, _e;
        return __generator(this, function (_f) {
            switch (_f.label) {
                case 0:
                    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("start_rizin_debug_session"))];
                    if (__classPrivateFieldGet(this, _RizinDebugSessionManager_platform, "f") !== "linux")
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("rizin", "start_rizin_debug_session", "Persistent Rizin debugger sessions require Linux /proc descriptor readback to verify inferior detachment and output routing."))];
                    if (input.inferior_tty === undefined || input.inferior_tty.length === 0)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("start_rizin_debug_session"))];
                    _f.label = 1;
                case 1:
                    _f.trys.push([1, 9, , 10]);
                    return [4 /*yield*/, (0, promises_1.realpath)(input.inferior_tty)];
                case 2:
                    ttyPath = _f.sent();
                    return [4 /*yield*/, (0, promises_1.open)(ttyPath, node_fs_1.constants.O_RDWR | node_fs_1.constants.O_NOCTTY | node_fs_1.constants.O_NONBLOCK)];
                case 3:
                    ttyHandle = _f.sent();
                    _f.label = 4;
                case 4:
                    _f.trys.push([4, , 6, 8]);
                    return [4 /*yield*/, ttyHandle.stat()];
                case 5:
                    ttyStat = _f.sent();
                    if (!(0, node_tty_1.isatty)(ttyHandle.fd) ||
                        (ttyStat.mode & node_fs_1.constants.S_IFMT) !== node_fs_1.constants.S_IFCHR)
                        throw new Error("The selected inferior_tty is not a character TTY.");
                    ttyDevice = ttyStat.dev;
                    ttyInode = ttyStat.ino;
                    return [3 /*break*/, 8];
                case 6: return [4 /*yield*/, ttyHandle.close()];
                case 7:
                    _f.sent();
                    return [7 /*endfinally*/];
                case 8: return [3 /*break*/, 10];
                case 9:
                    cause_2 = _f.sent();
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("start_rizin_debug_session", { cause: cause_2 }))];
                case 10:
                    // TTY identity validation is asynchronous. Cancellation may arrive while
                    // realpath/open/stat are pending, and must prevent the debugger spawn.
                    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("start_rizin_debug_session"))];
                    id = (0, node_crypto_1.randomUUID)();
                    resolvedPath = (0, callerPath_js_1.absoluteCallerPath)(input.path);
                    launchProvenance = {
                        caller_selected_path: input.path,
                        resolved_path: resolvedPath,
                    };
                    arguments_ = __spreadArray(__spreadArray([
                        "-N",
                        "-0",
                        "-d",
                        "-R",
                        "stdout=".concat(ttyPath),
                        "-R",
                        "stderr=".concat(ttyPath),
                        "-e",
                        "dbg.exitkills=false"
                    ], (input.backend === undefined ? [] : ["-D", input.backend]), true), [
                        resolvedPath,
                    ], false);
                    _f.label = 11;
                case 11:
                    _f.trys.push([11, 13, , 14]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _RizinDebugSessionManager_spawnProcess, "f").call(this, __assign({ command: __classPrivateFieldGet(this, _RizinDebugSessionManager_command, "f"), arguments: arguments_, hostEnvironment: __classPrivateFieldGet(this, _RizinDebugSessionManager_environment, "f"), runId: id, stdin: "pipe" }, (signal === undefined ? {} : { signal: signal })))];
                case 12:
                    launched = _f.sent();
                    return [3 /*break*/, 14];
                case 13:
                    cause_3 = _f.sent();
                    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("start_rizin_debug_session", { cause: cause_3 }))];
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("rizin", "start_rizin_debug_session", cause_3 instanceof Error
                            ? cause_3.message
                            : "Unable to start Rizin debugger"))];
                case 14:
                    session = {
                        id: id,
                        launched: launched,
                        launchProvenance: launchProvenance,
                        backend: (_a = input.backend) !== null && _a !== void 0 ? _a : null,
                        inferiorTty: ttyPath,
                        inferiorTtyDevice: ttyDevice,
                        inferiorTtyInode: ttyInode,
                        knownInferiorIdentities: new Map(),
                        inferiorInventoryComplete: false,
                        inferiorStateUnknown: function () { return !session.inferiorInventoryComplete; },
                        verifyInferiorsEndedAfterExit: function () { return __awaiter(_this, void 0, void 0, function () {
                            var ended;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        if (!session.inferiorInventoryComplete)
                                            return [2 /*return*/, false];
                                        return [4 /*yield*/, (0, ownedDebuggerSession_js_1.verifyOwnedInferiorsEnded)(session.knownInferiorIdentities.values())];
                                    case 1:
                                        ended = _a.sent();
                                        if (ended)
                                            session.knownInferiorIdentities.clear();
                                        return [2 /*return*/, ended];
                                }
                            });
                        }); },
                        detachInferior: function () {
                            return session.cleanupCommandTurnHeld
                                ? __classPrivateFieldGet(_this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_detachInferiorUnlocked).call(_this, session)
                                : __classPrivateFieldGet(_this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_detachInferior).call(_this, session);
                        },
                        cleanupCommandTurnHeld: false,
                        stopAttempt: undefined,
                        cleanupFailures: new Set(),
                        pendingCommandCount: 0,
                        invalidUtf8Observed: false,
                        closing: false,
                        supervisor: new ProviderProcess_js_1.ProviderProcessSupervisor({ process: launched.process, ownsProcessLifetime: false }, {
                            captureStdout: false,
                            maxDiagnosticBytes: MAX_DIAGNOSTIC_BYTES,
                        }),
                        frames: [],
                        frameWaiters: [],
                        history: [],
                        queuedFrameBytes: 0,
                        historyTruncated: false,
                        frameChunks: [],
                        bufferedFrameBytes: 0,
                        ready: false,
                        exited: false,
                        commandTail: Promise.resolve(),
                        protocolError: undefined,
                        commandCaptureActive: false,
                        commandOutputDropped: false,
                        discardingOversizedFrame: false,
                    };
                    __classPrivateFieldGet(this, _RizinDebugSessionManager_sessions, "f").set(id, session);
                    releaseReservation();
                    (_b = launched.process.stdout) === null || _b === void 0 ? void 0 : _b.on("data", function (chunk) {
                        return __classPrivateFieldGet(_this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_receive).call(_this, session, Buffer.from(chunk));
                    });
                    (_c = launched.process.stdin) === null || _c === void 0 ? void 0 : _c.on("error", function (cause) {
                        return __classPrivateFieldGet(_this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_failProtocol).call(_this, session, "Rizin stdin stream failed: ".concat(cause.message));
                    });
                    (_d = launched.process.stdin) === null || _d === void 0 ? void 0 : _d.once("close", function () {
                        if (!session.exited && session.protocolError === undefined)
                            __classPrivateFieldGet(_this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_failProtocol).call(_this, session, "Rizin stdin stream closed unexpectedly.");
                    });
                    launched.process.once("exit", function () {
                        session.exited = true;
                        for (var _i = 0, _a = session.frameWaiters; _i < _a.length; _i++) {
                            var waiter = _a[_i];
                            waiter.reject(new RizinProcessExitError());
                        }
                        session.frameWaiters.length = 0;
                    });
                    _f.label = 15;
                case 15:
                    _f.trys.push([15, 18, , 20]);
                    return [4 /*yield*/, waitForFrame(session, __classPrivateFieldGet(this, _RizinDebugSessionManager_startupTimeoutMs, "f"), signal)];
                case 16:
                    _f.sent();
                    // Let process and stream lifecycle notifications queued alongside the
                    // initial frame run before publishing the session as ready.
                    return [4 /*yield*/, new Promise(function (resolve) { return setImmediate(resolve); })];
                case 17:
                    // Let process and stream lifecycle notifications queued alongside the
                    // initial frame run before publishing the session as ready.
                    _f.sent();
                    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                        throw new analysisErrorCore_js_1.AnalysisCancelledError("start_rizin_debug_session");
                    if (session.exited)
                        throw new RizinProcessExitError("Rizin exited during startup.");
                    if (session.protocolError !== undefined)
                        throw new Error(session.protocolError);
                    session.ready = true;
                    return [2 /*return*/, (0, result_js_1.ok)({ session_id: id, backend: (_e = input.backend) !== null && _e !== void 0 ? _e : null })];
                case 18:
                    cause_4 = _f.sent();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_stopDebuggerOnly).call(this, session)];
                case 19:
                    stopped = _f.sent();
                    capturedOutput = __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_startupCapturedOutput).call(this, session);
                    if (stopped.status !== "incomplete")
                        __classPrivateFieldGet(this, _RizinDebugSessionManager_sessions, "f").delete(id);
                    if (stopped.status === "incomplete")
                        return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_retainCleanupFailure).call(this, session, "start_rizin_debug_session", stopped.reason, { cause: cause_4, capturedOutput: capturedOutput }))];
                    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) || cause_4 instanceof analysisErrorCore_js_1.AnalysisCancelledError)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("start_rizin_debug_session", {
                                cause: cause_4,
                                capturedOutput: capturedOutput,
                            }))];
                    if (session.protocolError !== undefined)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("rizin", "start_rizin_debug_session", session.protocolError, { cause: cause_4, capturedOutput: capturedOutput }))];
                    if (cause_4 instanceof RizinProcessExitError) {
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("rizin", "start_rizin_debug_session", cause_4.message, {
                                cause: cause_4,
                                capturedOutput: capturedOutput,
                            }))];
                    }
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisTimeoutError("start_rizin_debug_session", __classPrivateFieldGet(this, _RizinDebugSessionManager_startupTimeoutMs, "f"), { cause: cause_4, capturedOutput: capturedOutput }))];
                case 20: return [2 /*return*/];
            }
        });
    });
}, _RizinDebugSessionManager_receive = function _RizinDebugSessionManager_receive(session, chunk) {
    var offset = 0;
    while (offset < chunk.length) {
        var boundary = chunk.indexOf(0, offset);
        var end = boundary < 0 ? chunk.length : boundary;
        var nextOffset = boundary + 1;
        if (boundary >= 0 && nextOffset <= offset) {
            __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_failProtocol).call(this, session, "Rizin frame parser failed to advance past a NUL delimiter.");
            return;
        }
        var piece = chunk.subarray(offset, end);
        if (session.discardingOversizedFrame) {
            if (boundary < 0)
                return;
            session.discardingOversizedFrame = false;
            offset = nextOffset;
            continue;
        }
        if (session.bufferedFrameBytes + piece.length > MAX_FRAME_BYTES) {
            var message = "Rizin emitted an NUL frame exceeding the 16 MiB protocol limit.";
            if (!session.commandCaptureActive) {
                __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_failProtocol).call(this, session, message);
                return;
            }
            session.protocolError = message;
            session.historyTruncated = true;
            var remainingBytes = MAX_FRAME_BYTES - session.bufferedFrameBytes;
            if (remainingBytes > 0) {
                session.frameChunks.push(Buffer.from(piece.subarray(0, remainingBytes)));
                session.bufferedFrameBytes += remainingBytes;
            }
            if (boundary < 0) {
                session.discardingOversizedFrame = true;
                __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_deliverBufferedFrame).call(this, session, true);
                return;
            }
            __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_deliverBufferedFrame).call(this, session, true);
            offset = nextOffset;
            continue;
        }
        if (piece.length > 0) {
            session.frameChunks.push(Buffer.from(piece));
            session.bufferedFrameBytes += piece.length;
        }
        if (boundary < 0)
            return;
        __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_deliverBufferedFrame).call(this, session, false);
        offset = nextOffset;
    }
}, _RizinDebugSessionManager_deliverBufferedFrame = function _RizinDebugSessionManager_deliverBufferedFrame(session, truncated) {
    var captured = bufferedRizinFrame(session, truncated);
    session.frameChunks = [];
    session.bufferedFrameBytes = 0;
    __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_deliverFrame).call(this, session, captured.frame, captured.bytes);
}, _RizinDebugSessionManager_startupCapturedOutput = function _RizinDebugSessionManager_startupCapturedOutput(session) {
    var output = session.supervisor.snapshot();
    var partialFrame = bufferedRizinFrame(session, false).frame.text;
    var protocolOutput = __spreadArray(__spreadArray([], session.history, true), [partialFrame], false).filter(function (frame) { return frame.length > 0; })
        .join("\n");
    var protocolBytes = Buffer.from(protocolOutput, "utf8");
    var stdoutBytes = Math.min(protocolBytes.length, MAX_DIAGNOSTIC_BYTES);
    while (stdoutBytes > 0 &&
        stdoutBytes < protocolBytes.length &&
        (protocolBytes[stdoutBytes] & 0xc0) === 0x80)
        stdoutBytes -= 1;
    return {
        stdout: protocolBytes.subarray(0, stdoutBytes).toString("utf8"),
        stderr: output.stderr.text,
        truncated: session.historyTruncated ||
            protocolBytes.length > stdoutBytes ||
            output.diagnosticTruncated === true ||
            output.stdout.observedBytes > output.stdout.bytes ||
            output.stderr.observedBytes > output.stderr.bytes,
    };
}, _RizinDebugSessionManager_deliverFrame = function _RizinDebugSessionManager_deliverFrame(session, frame, frameBytes) {
    var historyFrame = frameBytes > MAX_RECENT_FRAME_BYTES || frame.truncated
        ? "".concat(frame.text.slice(0, MAX_RECENT_FRAME_BYTES), "[recent frame truncated]")
        : frame.text;
    if (frameBytes > MAX_RECENT_FRAME_BYTES || frame.truncated)
        session.historyTruncated = true;
    session.history.push(historyFrame);
    if (session.history.length > 64) {
        session.history.splice(0, session.history.length - 64);
        session.historyTruncated = true;
    }
    var waiter = session.frameWaiters.shift();
    if (waiter !== undefined) {
        waiter.resolve(frame);
        return;
    }
    var queueChargeBytes = Math.max(frameBytes, MIN_QUEUED_FRAME_CHARGE_BYTES);
    if (session.frames.length >= MAX_QUEUED_FRAMES ||
        session.queuedFrameBytes + queueChargeBytes > MAX_QUEUED_FRAME_BYTES) {
        session.commandOutputDropped || (session.commandOutputDropped = session.commandCaptureActive);
        __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_failProtocol).call(this, session, "Rizin produced unsolicited frames exceeding the bounded queue limit.");
        return;
    }
    session.frames.push({ frame: frame, queueChargeBytes: queueChargeBytes });
    session.queuedFrameBytes += queueChargeBytes;
}, _RizinDebugSessionManager_failProtocol = function _RizinDebugSessionManager_failProtocol(session, message) {
    session.protocolError = message;
    if (!session.commandCaptureActive) {
        session.frameChunks = [];
        session.bufferedFrameBytes = 0;
    }
    for (var _i = 0, _a = session.frameWaiters; _i < _a.length; _i++) {
        var waiter = _a[_i];
        waiter.reject(new Error(message));
    }
    session.frameWaiters.length = 0;
}, _RizinDebugSessionManager_stopDebuggerOnly = function _RizinDebugSessionManager_stopDebuggerOnly(session, commandTurnHeld) {
    var _this = this;
    if (commandTurnHeld === void 0) { commandTurnHeld = false; }
    session.closing = true;
    if (session.stopAttempt !== undefined)
        return session.stopAttempt;
    session.cleanupCommandTurnHeld = commandTurnHeld;
    session.stopAttempt = Promise.resolve()
        .then(function () {
        return __classPrivateFieldGet(_this, _RizinDebugSessionManager_stopProcess, "f").call(_this, session, "Rizin debugger", {
            platform: __classPrivateFieldGet(_this, _RizinDebugSessionManager_platform, "f"),
        });
    })
        .then(function (stopped) {
        if (stopped.status !== "incomplete") {
            for (var _i = 0, _a = session.cleanupFailures; _i < _a.length; _i++) {
                var failure = _a[_i];
                failure.resolveCleanup();
            }
            session.cleanupFailures.clear();
        }
        return stopped;
    })
        .finally(function () {
        session.stopAttempt = undefined;
    });
    return session.stopAttempt;
}, _RizinDebugSessionManager_detachInferior = function _RizinDebugSessionManager_detachInferior(session) {
    return __awaiter(this, void 0, void 0, function () {
        var previous, release;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (session.exited || session.protocolError !== undefined)
                        throw new Error("Rizin protocol state is ambiguous; inferior detach is unverified.");
                    previous = session.commandTail;
                    session.commandTail = new Promise(function (resolve) { return (release = resolve); });
                    return [4 /*yield*/, previous];
                case 1:
                    _a.sent();
                    _a.label = 2;
                case 2:
                    _a.trys.push([2, , 4, 5]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_detachInferiorUnlocked).call(this, session)];
                case 3: return [2 /*return*/, _a.sent()];
                case 4:
                    release();
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    });
}, _RizinDebugSessionManager_detachInferiorUnlocked = function _RizinDebugSessionManager_detachInferiorUnlocked(session) {
    return __awaiter(this, void 0, void 0, function () {
        var initial, _a, inferior, _i, inferior_1, _b, pid_1, startTime, _c, fd_1, pid_2, processStartTime, after, _d, _e, _f;
        return __generator(this, function (_g) {
            switch (_g.label) {
                case 0:
                    if (session.exited || session.protocolError !== undefined)
                        throw new Error("Rizin protocol state is ambiguous; inferior detach is unverified.");
                    session.inferiorInventoryComplete = false;
                    session.knownInferiorIdentities.clear();
                    _a = parseRizinPtraceRows;
                    return [4 /*yield*/, __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_runInternalCommand).call(this, session, "olj")];
                case 1:
                    initial = _a.apply(void 0, [_g.sent()]);
                    inferior = initial;
                    if (inferior.length === 0) {
                        session.knownInferiorIdentities.clear();
                        session.inferiorInventoryComplete = true;
                        return [2 /*return*/, { status: "no-inferior" }];
                    }
                    session.knownInferiorIdentities.clear();
                    _i = 0, inferior_1 = inferior;
                    _g.label = 2;
                case 2:
                    if (!(_i < inferior_1.length)) return [3 /*break*/, 5];
                    _b = inferior_1[_i], pid_1 = _b[1];
                    if (session.knownInferiorIdentities.has(pid_1))
                        return [3 /*break*/, 4];
                    return [4 /*yield*/, readProcStartTime(pid_1)];
                case 3:
                    startTime = _g.sent();
                    session.knownInferiorIdentities.set(pid_1, {
                        pid: pid_1,
                        startTime: startTime,
                    });
                    _g.label = 4;
                case 4:
                    _i++;
                    return [3 /*break*/, 2];
                case 5:
                    session.inferiorInventoryComplete = true;
                    if (inferior.length !== 1)
                        throw new Error("Rizin reported multiple or ambiguous ptrace inferiors.");
                    _c = inferior[0], fd_1 = _c[0], pid_2 = _c[1];
                    return [4 /*yield*/, readProcStartTime(pid_2)];
                case 6:
                    processStartTime = _g.sent();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_verifyInferiorOutputConfiguration).call(this, session, pid_2)];
                case 7:
                    _g.sent();
                    return [4 /*yield*/, __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_runInternalCommand).call(this, session, "o- ".concat(fd_1))];
                case 8:
                    _g.sent();
                    _d = parseRizinPtraceRows;
                    return [4 /*yield*/, __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_runInternalCommand).call(this, session, "olj")];
                case 9:
                    after = _d.apply(void 0, [_g.sent()]);
                    if (after.some(function (_a) {
                        var activeFd = _a[0], activePid = _a[1];
                        return activeFd === fd_1 || activePid === pid_2;
                    }) ||
                        after.length !== 0)
                        throw new Error("Rizin did not confirm that the selected inferior FD was detached.");
                    _e = exports.assertRizinProcessStartTimeStable;
                    _f = [processStartTime];
                    return [4 /*yield*/, readProcStartTime(pid_2)];
                case 10:
                    _e.apply(void 0, _f.concat([_g.sent()]));
                    return [4 /*yield*/, __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_verifyInferiorOutputConfiguration).call(this, session, pid_2)];
                case 11:
                    _g.sent();
                    return [2 /*return*/, { status: "detached", outputSink: "durable" }];
            }
        });
    });
}, _RizinDebugSessionManager_verifyInferiorOutputConfiguration = function _RizinDebugSessionManager_verifyInferiorOutputConfiguration(session, pid) {
    return __awaiter(this, void 0, void 0, function () {
        var exitKills, _i, _a, descriptor, descriptorPath, destination, destinationStat, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_runInternalCommand).call(this, session, "e dbg.exitkills")];
                case 1:
                    exitKills = (_c.sent()).trim();
                    if (exitKills !== "false")
                        throw new Error("Rizin dbg.exitkills readback did not confirm false.");
                    _i = 0, _a = ["1", "2"];
                    _c.label = 2;
                case 2:
                    if (!(_i < _a.length)) return [3 /*break*/, 8];
                    descriptor = _a[_i];
                    descriptorPath = "/proc/".concat(pid, "/fd/").concat(descriptor);
                    return [4 /*yield*/, (0, promises_1.readlink)(descriptorPath)];
                case 3:
                    destination = _c.sent();
                    return [4 /*yield*/, (0, promises_1.stat)(descriptorPath)];
                case 4:
                    destinationStat = _c.sent();
                    _b = destinationStat.dev !== session.inferiorTtyDevice ||
                        destinationStat.ino !== session.inferiorTtyInode ||
                        (destinationStat.mode & node_fs_1.constants.S_IFMT) !== node_fs_1.constants.S_IFCHR;
                    if (_b) return [3 /*break*/, 6];
                    return [4 /*yield*/, (0, promises_1.realpath)(destination)];
                case 5:
                    _b = (_c.sent()) !== session.inferiorTty;
                    _c.label = 6;
                case 6:
                    if (_b)
                        throw new Error("Inferior descriptor ".concat(descriptor, " is not routed to the selected TTY."));
                    _c.label = 7;
                case 7:
                    _i++;
                    return [3 /*break*/, 2];
                case 8: return [2 /*return*/];
            }
        });
    });
}, _RizinDebugSessionManager_runInternalCommand = function _RizinDebugSessionManager_runInternalCommand(session, command) {
    return __awaiter(this, void 0, void 0, function () {
        var marker, stdin, captured;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (hasUnclaimedRizinFrames(session))
                        throw new Error("Unsolicited Rizin output prevents correlated cleanup readback.");
                    marker = "__REA_CLEANUP_COMPLETE_".concat((0, node_crypto_1.randomUUID)().replaceAll("-", ""), "__");
                    stdin = session.launched.process.stdin;
                    if (stdin === null ||
                        stdin === undefined ||
                        stdin.destroyed ||
                        !stdin.writable)
                        throw new Error("Rizin stdin is unavailable during cleanup.");
                    stdin.write("".concat(command, "\n!echo ").concat(marker, "\n"));
                    return [4 /*yield*/, waitForCommandFrames(session, marker, CLEANUP_COMMAND_TIMEOUT_MS, undefined, __classPrivateFieldGet(this, _RizinDebugSessionManager_maxCommandOutputBytes, "f"))];
                case 1:
                    captured = _a.sent();
                    if (!captured.ok)
                        throw captured.error.cause;
                    if (captured.value.outputTruncated)
                        throw new Error("Rizin cleanup readback was truncated.");
                    return [2 /*return*/, captured.value.output];
            }
        });
    });
}, _RizinDebugSessionManager_retainCleanupFailure = function _RizinDebugSessionManager_retainCleanupFailure(session, operation, reason, options) {
    if (options === void 0) { options = {}; }
    var failure = new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("rizin", operation, "The owned Rizin process could not be confirmed stopped: ".concat(reason), __assign(__assign({}, options), { cleanup: { reason: reason, resources: [session.id] } }));
    session.cleanupFailures.add(failure);
    return failure;
}, _RizinDebugSessionManager_stopAfterProtocolFailure = function _RizinDebugSessionManager_stopAfterProtocolFailure(session_1, cause_5) {
    return __awaiter(this, arguments, void 0, function (session, cause, options) {
        var stopped, errorOptions;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_stopDebuggerOnly).call(this, session, options.commandTurnHeld)];
                case 1:
                    stopped = _a.sent();
                    errorOptions = __assign({ cause: cause }, (options.partialObservation === undefined
                        ? {}
                        : { partialObservation: options.partialObservation }));
                    return [2 /*return*/, stopped.status === "incomplete"
                            ? __classPrivateFieldGet(this, _RizinDebugSessionManager_instances, "m", _RizinDebugSessionManager_retainCleanupFailure).call(this, session, "rizin_debug_command", stopped.reason, errorOptions)
                            : new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("rizin", "rizin_debug_command", session.protocolError, errorOptions)];
            }
        });
    });
};
var parseRizinPtraceRows = function (output) {
    var parsed;
    try {
        parsed = JSON.parse(output);
    }
    catch (cause) {
        throw new Error("Rizin returned malformed JSON for `olj`.", { cause: cause });
    }
    if (!Array.isArray(parsed))
        throw new Error("Rizin `olj` response is not an array.");
    var rows = [];
    for (var _i = 0, parsed_1 = parsed; _i < parsed_1.length; _i++) {
        var row = parsed_1[_i];
        if (typeof row !== "object" ||
            row === null ||
            typeof row.fd !== "number" ||
            !Number.isSafeInteger(row.fd) ||
            row.fd < 0 ||
            typeof row.raised !== "boolean" ||
            typeof row.uri !== "string")
            throw new Error("Rizin `olj` response contains a malformed descriptor row.");
        var uri = row.uri;
        var match = /^ptrace:\/\/(\d+)$/u.exec(uri);
        if (match !== null) {
            if (row.raised !== true)
                throw new Error("Rizin `olj` ptrace descriptor is not active.");
            rows.push([String(row.fd), match[1]]);
        }
        else if (uri.startsWith("ptrace://"))
            throw new Error("Rizin `olj` returned a malformed ptrace URI.");
    }
    return rows;
};
/** @internal Pure parser kept separately testable from live `/proc` access. */
var parseRizinProcStartTime = function (statContents) {
    var commandEnd = statContents.lastIndexOf(")");
    if (commandEnd < 0)
        throw new Error("Inferior process identity is malformed.");
    var fieldsAfterCommand = statContents
        .slice(commandEnd + 1)
        .trim()
        .split(/\s+/u);
    var startTime = fieldsAfterCommand[19];
    if (startTime === undefined || !/^\d+$/u.test(startTime))
        throw new Error("Inferior process start time could not be verified.");
    return startTime;
};
exports.parseRizinProcStartTime = parseRizinProcStartTime;
/** @internal Reject a PID that changed identity during inferior detach. */
var assertRizinProcessStartTimeStable = function (before, after) {
    if (after !== before)
        throw new Error("The inferior PID disappeared or was reused during detach verification.");
};
exports.assertRizinProcessStartTimeStable = assertRizinProcessStartTimeStable;
var readProcStartTime = function (pid) { return __awaiter(void 0, void 0, void 0, function () { var _a; return __generator(this, function (_b) {
    switch (_b.label) {
        case 0:
            _a = exports.parseRizinProcStartTime;
            return [4 /*yield*/, (0, promises_1.readFile)("/proc/".concat(pid, "/stat"), "utf8")];
        case 1: return [2 /*return*/, _a.apply(void 0, [_b.sent()])];
    }
}); }); };
var hasUnclaimedRizinFrames = function (session) {
    return session.frames.length > 0 ||
        session.bufferedFrameBytes > 0 ||
        session.discardingOversizedFrame;
};
/** Parse the receiver's bounded bytes once for normal, startup and interrupted reads. */
var bufferedRizinFrame = function (session, truncated) {
    var bytes = Buffer.concat(session.frameChunks, session.bufferedFrameBytes);
    var invalidUtf8 = !(0, node_buffer_1.isUtf8)(bytes);
    session.invalidUtf8Observed || (session.invalidUtf8Observed = invalidUtf8);
    return {
        bytes: bytes.length,
        frame: { text: bytes.toString("utf8"), truncated: truncated, invalidUtf8: invalidUtf8 },
    };
};
var waitForCommandFrames = function (session_1, marker_1, timeoutMs_1, signal_1) {
    var args_1 = [];
    for (var _i = 4; _i < arguments.length; _i++) {
        args_1[_i - 4] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([session_1, marker_1, timeoutMs_1, signal_1], args_1, true), void 0, function (session, marker, timeoutMs, signal, maxCommandOutputBytes) {
        var deadline, output, outputBytes, outputInvalidUtf8, outputTruncated, frameCount, snapshot, append, interrupted, capture, remaining, received, cause_5, drained, captured, markerSeen;
        var _a;
        if (maxCommandOutputBytes === void 0) { maxCommandOutputBytes = MAX_COMMAND_OUTPUT_BYTES; }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    deadline = Date.now() + timeoutMs;
                    output = [];
                    outputBytes = 0;
                    outputInvalidUtf8 = false;
                    outputTruncated = false;
                    frameCount = 0;
                    snapshot = function () { return ({
                        output: output.join("\n"),
                        outputTruncated: outputTruncated || session.commandOutputDropped,
                        outputInvalidUtf8: outputInvalidUtf8,
                    }); };
                    append = function (frame) {
                        outputInvalidUtf8 || (outputInvalidUtf8 = frame.invalidUtf8);
                        outputTruncated || (outputTruncated = frame.truncated);
                        var markerIndex = frame.text.indexOf(marker);
                        var text = markerIndex < 0 ? frame.text : frame.text.slice(0, markerIndex).trimEnd();
                        if (markerIndex >= 0 && text.length === 0)
                            return true;
                        var separatorBytes = output.length > 0 ? 1 : 0;
                        var remaining = maxCommandOutputBytes - outputBytes - separatorBytes;
                        var bytes = Buffer.byteLength(text, "utf8");
                        if (bytes > remaining) {
                            outputTruncated = true;
                            var retained = truncateUtf8(text, remaining);
                            if (retained.length > 0)
                                output.push(retained);
                            outputBytes = maxCommandOutputBytes;
                        }
                        else {
                            output.push(text);
                            outputBytes += separatorBytes + bytes;
                        }
                        return markerIndex >= 0;
                    };
                    interrupted = function () {
                        var markerSeen = false;
                        for (;;) {
                            var queued = session.frames.shift();
                            if (queued === undefined)
                                break;
                            session.queuedFrameBytes -= queued.queueChargeBytes;
                            frameCount += 1;
                            if (frameCount > MAX_COMMAND_FRAMES) {
                                outputTruncated = true;
                                break;
                            }
                            markerSeen = append(queued.frame);
                            if (markerSeen || outputTruncated)
                                break;
                        }
                        if (!markerSeen && !outputTruncated && session.bufferedFrameBytes > 0)
                            append(bufferedRizinFrame(session, session.discardingOversizedFrame).frame);
                        else if (session.bufferedFrameBytes > 0 && !markerSeen)
                            outputTruncated = true;
                        session.frameChunks = [];
                        session.bufferedFrameBytes = 0;
                        return snapshot();
                    };
                    _b.label = 1;
                case 1:
                    if (session.protocolError !== undefined) {
                        capture = interrupted();
                        // Capacity failures already have a bounded partial-result contract.
                        // Truncation still forces debugger cleanup before that result is returned.
                        if (session.commandOutputDropped)
                            return [2 /*return*/, (0, result_js_1.ok)(capture)];
                        return [2 /*return*/, (0, result_js_1.err)({
                                kind: "failed",
                                cause: new Error(session.protocolError),
                                capture: capture,
                            })];
                    }
                    remaining = deadline - Date.now();
                    if ((0, exports.isRizinCommandDeadlineExpired)(remaining))
                        return [2 /*return*/, (0, result_js_1.err)({
                                kind: "timeout",
                                cause: new RizinFrameTimeoutError(),
                                capture: interrupted(),
                            })];
                    received = void 0;
                    _b.label = 2;
                case 2:
                    _b.trys.push([2, 4, , 7]);
                    return [4 /*yield*/, waitForFrame(session, remaining, signal)];
                case 3:
                    received = _b.sent();
                    return [3 /*break*/, 7];
                case 4:
                    cause_5 = _b.sent();
                    drained = true;
                    if (!(cause_5 instanceof RizinProcessExitError)) return [3 /*break*/, 6];
                    return [4 /*yield*/, session.supervisor.waitForOutputClose(CLEANUP_COMMAND_TIMEOUT_MS)];
                case 5:
                    // `exit` observes the leader, not its pipe lifetime. Keep the bounded
                    // receiver active until the supervisor observes output closure, using
                    // the same settlement interval as owned-debugger cleanup.
                    drained = _b.sent();
                    _b.label = 6;
                case 6:
                    captured = interrupted();
                    return [2 /*return*/, (0, result_js_1.err)({
                            kind: cause_5 instanceof analysisErrorCore_js_1.AnalysisCancelledError
                                ? "cancelled"
                                : cause_5 instanceof RizinProcessExitError
                                    ? "exited"
                                    : cause_5 instanceof RizinFrameTimeoutError
                                        ? "timeout"
                                        : "failed",
                            cause: cause_5,
                            capture: __assign(__assign({}, captured), { outputTruncated: captured.outputTruncated || !drained }),
                        })];
                case 7:
                    frameCount += 1;
                    if (frameCount > MAX_COMMAND_FRAMES) {
                        session.protocolError =
                            "Rizin emitted more than 4096 frames for one command; the session was stopped because output correlation is ambiguous.";
                        outputTruncated = true;
                        return [2 /*return*/, (0, result_js_1.ok)(snapshot())];
                    }
                    markerSeen = append(received);
                    if (outputTruncated) {
                        (_a = session.protocolError) !== null && _a !== void 0 ? _a : (session.protocolError = "Rizin command output exceeded the 16 MiB command limit.");
                        return [2 /*return*/, (0, result_js_1.ok)(snapshot())];
                    }
                    if (markerSeen)
                        return [2 /*return*/, (0, result_js_1.ok)(snapshot())];
                    _b.label = 8;
                case 8: return [3 /*break*/, 1];
                case 9: return [2 /*return*/];
            }
        });
    });
};
var truncateUtf8 = function (value, maximumBytes) {
    if (maximumBytes <= 0)
        return "";
    var bytes = Buffer.from(value, "utf8");
    var end = Math.min(bytes.length, maximumBytes);
    while (end > 0 && end < bytes.length && (bytes[end] & 0xc0) === 0x80)
        end -= 1;
    return bytes.subarray(0, end).toString("utf8");
};
var waitForFrame = function (session, timeoutMs, signal) {
    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
        return Promise.reject(new analysisErrorCore_js_1.AnalysisCancelledError("rizin_debug_command"));
    var queued = session.frames.shift();
    if (queued !== undefined) {
        session.queuedFrameBytes -= queued.queueChargeBytes;
        return Promise.resolve(queued.frame);
    }
    if (session.exited)
        return Promise.reject(new RizinProcessExitError());
    return new Promise(function (resolve, reject) {
        // Settlement removes all three trigger paths before resolving or rejecting.
        var cleanup = function () {
            clearTimeout(timer);
            signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", onAbort);
            var index = session.frameWaiters.indexOf(waiter);
            if (index >= 0)
                session.frameWaiters.splice(index, 1);
        };
        var onAbort = function () {
            cleanup();
            reject(new analysisErrorCore_js_1.AnalysisCancelledError("rizin_debug_command"));
        };
        var timer = setTimeout(function () {
            cleanup();
            reject(new RizinFrameTimeoutError());
        }, timeoutMs);
        var waiter = {
            resolve: function (frame) {
                cleanup();
                resolve(frame);
            },
            reject: function (cause) {
                cleanup();
                reject(cause);
            },
        };
        session.frameWaiters.push(waiter);
        signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", onAbort, { once: true });
        if (signal === null || signal === void 0 ? void 0 : signal.aborted)
            onAbort();
    });
};
var waitForTurn = function (previous, signal) {
    if (signal === undefined)
        return previous;
    if (signal.aborted)
        return Promise.reject(new analysisErrorCore_js_1.AnalysisCancelledError("rizin_debug_command"));
    return new Promise(function (resolve, reject) {
        var onAbort = function () {
            return reject(new analysisErrorCore_js_1.AnalysisCancelledError("rizin_debug_command"));
        };
        signal.addEventListener("abort", onAbort, { once: true });
        previous.then(function () {
            signal.removeEventListener("abort", onAbort);
            resolve();
        });
    });
};
