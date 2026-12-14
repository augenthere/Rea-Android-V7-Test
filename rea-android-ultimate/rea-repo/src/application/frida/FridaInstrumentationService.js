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
var _FridaInstrumentationService_instances, _FridaInstrumentationService_provider, _FridaInstrumentationService_startSession, _FridaInstrumentationService_cancelSession;
Object.defineProperty(exports, "__esModule", { value: true });
exports.withRecoveredFridaCleanup = exports.FridaInstrumentationService = void 0;
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var promises_2 = require("node:timers/promises");
var evidence_js_1 = require("../../domain/evidence.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var result_js_1 = require("../../domain/result.js");
var FridaInstrumentationPort_js_1 = require("./FridaInstrumentationPort.js");
var unreadableScriptFile = function (source) { return __awaiter(void 0, void 0, void 0, function () {
    var reason, cause, failure_1, code;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (source.sourceKind !== "file")
                    return [2 /*return*/, undefined];
                _a.label = 1;
            case 1:
                _a.trys.push([1, 6, , 7]);
                return [4 /*yield*/, (0, promises_1.stat)(source.path)];
            case 2:
                if (!!(_a.sent()).isFile()) return [3 /*break*/, 3];
                reason = "it is not a regular file";
                return [3 /*break*/, 5];
            case 3: return [4 /*yield*/, (0, promises_1.access)(source.path, node_fs_1.constants.R_OK)];
            case 4:
                _a.sent();
                return [2 /*return*/, undefined];
            case 5: return [3 /*break*/, 7];
            case 6:
                failure_1 = _a.sent();
                cause = failure_1;
                code = failure_1 instanceof Error && "code" in failure_1 ? failure_1.code : undefined;
                if (code === "EACCES" || code === "EPERM")
                    return [2 /*return*/, new analysisErrorCore_js_1.AnalysisAccessDeniedError("instrument_with_frida", source.path, code, { cause: cause })];
                reason =
                    code === "ENOENT" ? "no file exists there" : String(code !== null && code !== void 0 ? code : failure_1);
                return [3 /*break*/, 7];
            case 7: return [2 /*return*/, new analysisErrorCore_js_1.AnalysisInputError("instrument_with_frida", cause === undefined ? undefined : { cause: cause }, [
                    {
                        path: ["path"],
                        reason: "invalid_value",
                        message: "Cannot read Frida script file ".concat(source.path, ": ").concat(reason, "."),
                    },
                ])];
        }
    });
}); };
/**
 * Reject an unreadable script file before any attach or spawn effect;
 * cancellation before or during the check still wins.
 */
var rejectBeforeStart = function (source, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var cancelled, unreadable;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                cancelled = function () {
                    return new analysisErrorCore_js_1.AnalysisCancelledError("instrument_with_frida", (signal === null || signal === void 0 ? void 0 : signal.reason) === undefined ? {} : { cause: signal.reason });
                };
                if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                    return [2 /*return*/, cancelled()];
                return [4 /*yield*/, unreadableScriptFile(source)];
            case 1:
                unreadable = _a.sent();
                return [2 /*return*/, (signal === null || signal === void 0 ? void 0 : signal.aborted) ? cancelled() : unreadable];
        }
    });
}); };
/** Shared CLI/MCP workflows for Frida's device and instrumentation operations. */
var FridaInstrumentationService = /** @class */ (function () {
    function FridaInstrumentationService(provider) {
        _FridaInstrumentationService_instances.add(this);
        _FridaInstrumentationService_provider.set(this, void 0);
        __classPrivateFieldSet(this, _FridaInstrumentationService_provider, provider, "f");
    }
    FridaInstrumentationService.prototype.listDevices = function (remote) {
        return __classPrivateFieldGet(this, _FridaInstrumentationService_provider, "f").listDevices(remote);
    };
    FridaInstrumentationService.prototype.listProcesses = function (selector) {
        return __classPrivateFieldGet(this, _FridaInstrumentationService_provider, "f").listProcesses(selector);
    };
    FridaInstrumentationService.prototype.startSession = function (input, signal) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, __classPrivateFieldGet(this, _FridaInstrumentationService_instances, "m", _FridaInstrumentationService_startSession).call(this, input, signal, "start_frida_session")];
            });
        });
    };
    FridaInstrumentationService.prototype.loadScript = function (sessionId, source, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var loaded;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("load_frida_script", {
                                    cause: signal.reason,
                                }))];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationService_provider, "f").loadScript(sessionId, source, signal)];
                    case 1:
                        loaded = _a.sent();
                        if (!loaded.ok && loaded.error instanceof FridaInstrumentationPort_js_1.FridaScriptLoadCancelledError)
                            return [2 /*return*/, (0, result_js_1.err)(cancelledScriptEvidence(sessionId, loaded.error))];
                        return [2 /*return*/, loaded.ok
                                ? (0, result_js_1.ok)(fridaEvidence("load_frida_script", scriptOutput(loaded.value), {
                                    session_id: sessionId,
                                }))
                                : loaded];
                }
            });
        });
    };
    FridaInstrumentationService.prototype.resumeSession = function (sessionId, signal) {
        return __classPrivateFieldGet(this, _FridaInstrumentationService_provider, "f").resumeSession(sessionId, signal);
    };
    FridaInstrumentationService.prototype.unloadScript = function (sessionId, scriptId, signal) {
        return __classPrivateFieldGet(this, _FridaInstrumentationService_provider, "f").unloadScript(sessionId, scriptId, signal);
    };
    FridaInstrumentationService.prototype.status = function (sessionId) {
        return __classPrivateFieldGet(this, _FridaInstrumentationService_provider, "f").status(sessionId);
    };
    FridaInstrumentationService.prototype.statusEvidence = function (sessionId) {
        var status = __classPrivateFieldGet(this, _FridaInstrumentationService_provider, "f").status(sessionId);
        return status === undefined
            ? undefined
            : fridaEvidence("frida_session_status", sessionStatusOutput(status), {
                session_id: sessionId,
            });
    };
    FridaInstrumentationService.prototype.instrument = function (input, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var rejected, started, loaded, scriptObservation, closed_1, resumed, closed_2, cause_1, status, observation, closed, cleanupError, evidence;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, rejectBeforeStart(input.source, signal)];
                    case 1:
                        rejected = _a.sent();
                        if (rejected !== undefined)
                            return [2 /*return*/, (0, result_js_1.err)(rejected)];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationService_instances, "m", _FridaInstrumentationService_startSession).call(this, input, signal, "instrument_with_frida")];
                    case 2:
                        started = _a.sent();
                        if (!started.ok)
                            return [2 /*return*/, started];
                        if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                            return [2 /*return*/, __classPrivateFieldGet(this, _FridaInstrumentationService_instances, "m", _FridaInstrumentationService_cancelSession).call(this, "instrument_with_frida", started.value, input, signal.reason)];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationService_provider, "f").loadScript(started.value.sessionId, input.source, signal)];
                    case 3:
                        loaded = _a.sent();
                        if (loaded.ok)
                            scriptObservation = loaded.value;
                        else if (loaded.error instanceof FridaInstrumentationPort_js_1.FridaScriptLoadCancelledError)
                            scriptObservation = loaded.error.script;
                        if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                            return [2 /*return*/, __classPrivateFieldGet(this, _FridaInstrumentationService_instances, "m", _FridaInstrumentationService_cancelSession).call(this, "instrument_with_frida", started.value, input, signal.reason, scriptObservation)];
                        if (!!loaded.ok) return [3 /*break*/, 5];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationService_provider, "f").closeSession(started.value.sessionId)];
                    case 4:
                        closed_1 = _a.sent();
                        return [2 /*return*/, closed_1.ok
                                ? (0, result_js_1.err)((0, exports.withRecoveredFridaCleanup)(loaded.error))
                                : (0, result_js_1.err)(withCleanupFailure(loaded.error, closed_1.error.message, started.value.sessionId))];
                    case 5:
                        if (!(started.value.mode === "spawn")) return [3 /*break*/, 8];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationService_provider, "f").resumeSession(started.value.sessionId, signal)];
                    case 6:
                        resumed = _a.sent();
                        if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                            return [2 /*return*/, __classPrivateFieldGet(this, _FridaInstrumentationService_instances, "m", _FridaInstrumentationService_cancelSession).call(this, "instrument_with_frida", started.value, input, signal.reason, loaded.value)];
                        if (!!resumed.ok) return [3 /*break*/, 8];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationService_provider, "f").closeSession(started.value.sessionId)];
                    case 7:
                        closed_2 = _a.sent();
                        return [2 /*return*/, closed_2.ok
                                ? resumed
                                : (0, result_js_1.err)(withCleanupFailure(resumed.error, closed_2.error.message, started.value.sessionId))];
                    case 8:
                        _a.trys.push([8, 10, , 11]);
                        return [4 /*yield*/, (0, promises_2.setTimeout)(input.durationMs, undefined, { signal: signal })];
                    case 9:
                        _a.sent();
                        return [3 /*break*/, 11];
                    case 10:
                        cause_1 = _a.sent();
                        return [2 /*return*/, __classPrivateFieldGet(this, _FridaInstrumentationService_instances, "m", _FridaInstrumentationService_cancelSession).call(this, "instrument_with_frida", started.value, input, cause_1, loaded.value)];
                    case 11:
                        if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                            return [2 /*return*/, __classPrivateFieldGet(this, _FridaInstrumentationService_instances, "m", _FridaInstrumentationService_cancelSession).call(this, "instrument_with_frida", started.value, input, signal.reason, loaded.value)];
                        status = __classPrivateFieldGet(this, _FridaInstrumentationService_provider, "f").status(started.value.sessionId);
                        observation = status !== null && status !== void 0 ? status : __assign(__assign({}, started.value), { targetResumeObserved: false, scripts: [], messages: loaded.value.messages, messagesTruncated: loaded.value.messagesTruncated });
                        return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationService_provider, "f").closeSession(started.value.sessionId)];
                    case 12:
                        closed = _a.sent();
                        cleanupError = closed.ok ? null : closed.error.message;
                        evidence = fridaEvidence("instrument_with_frida", __assign(__assign({}, sessionStatusOutput(observation)), { source_kind: loaded.value.sourceKind, source_path: loaded.value.sourcePath, source_sha256: loaded.value.sourceSha256, cleanup_error: cleanupError }), fridaParameters(started.value.sessionId, input, started.value.deviceId));
                        return [2 /*return*/, (0, result_js_1.ok)({
                                evidence: evidence,
                                cleanupError: cleanupError,
                            })];
                }
            });
        });
    };
    FridaInstrumentationService.prototype.closeSession = function (sessionId) {
        return __classPrivateFieldGet(this, _FridaInstrumentationService_provider, "f").closeSession(sessionId);
    };
    FridaInstrumentationService.prototype.closeAll = function () {
        return __classPrivateFieldGet(this, _FridaInstrumentationService_provider, "f").closeAll();
    };
    return FridaInstrumentationService;
}());
exports.FridaInstrumentationService = FridaInstrumentationService;
_FridaInstrumentationService_provider = new WeakMap(), _FridaInstrumentationService_instances = new WeakSet(), _FridaInstrumentationService_startSession = function _FridaInstrumentationService_startSession(input, signal, operation) {
    return __awaiter(this, void 0, void 0, function () {
        var started;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation, signal.reason === undefined ? {} : { cause: signal.reason }))];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationService_provider, "f").startSession(input)];
                case 1:
                    started = _a.sent();
                    if (!started.ok || !(signal === null || signal === void 0 ? void 0 : signal.aborted))
                        return [2 /*return*/, started];
                    return [2 /*return*/, __classPrivateFieldGet(this, _FridaInstrumentationService_instances, "m", _FridaInstrumentationService_cancelSession).call(this, operation, started.value, input, signal.reason)];
            }
        });
    });
}, _FridaInstrumentationService_cancelSession = function _FridaInstrumentationService_cancelSession(operation, session, input, cause, loaded) {
    return __awaiter(this, void 0, void 0, function () {
        var status, observation, closed, statusAfterCleanup, partialObservation;
        var _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    status = __classPrivateFieldGet(this, _FridaInstrumentationService_provider, "f").status(session.sessionId);
                    observation = status !== null && status !== void 0 ? status : __assign(__assign({}, session), { targetResumeObserved: false, scripts: [], messages: (_a = loaded === null || loaded === void 0 ? void 0 : loaded.messages) !== null && _a !== void 0 ? _a : [], messagesTruncated: (_b = loaded === null || loaded === void 0 ? void 0 : loaded.messagesTruncated) !== null && _b !== void 0 ? _b : false });
                    return [4 /*yield*/, __classPrivateFieldGet(this, _FridaInstrumentationService_provider, "f").closeSession(session.sessionId)];
                case 1:
                    closed = _c.sent();
                    statusAfterCleanup = __classPrivateFieldGet(this, _FridaInstrumentationService_provider, "f").status(session.sessionId);
                    partialObservation = fridaEvidence(operation, __assign(__assign(__assign({}, sessionStatusOutput(observation)), (loaded === undefined
                        ? {}
                        : {
                            source_kind: loaded.sourceKind,
                            source_path: loaded.sourcePath,
                            source_sha256: loaded.sourceSha256,
                        })), { cleanup_error: closed.ok ? null : closed.error.message, target_state_before_cleanup: observation.state, target_resume_observed: observation.targetResumeObserved ||
                            (observation.mode === "spawn" && observation.state === "running") ||
                            (closed.ok && closed.value.targetResumeObserved) ||
                            (observation.mode === "spawn" &&
                                observation.state !== "running" &&
                                (statusAfterCleanup === null || statusAfterCleanup === void 0 ? void 0 : statusAfterCleanup.state) === "running"), instrumentation_cleanup: closed.ok
                            ? "released"
                            : "incomplete_or_unknown", target_liveness_after_cleanup: "unknown" }), fridaParameters(session.sessionId, input, session.deviceId));
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation, __assign(__assign(__assign({}, (cause === undefined ? {} : { cause: cause })), { partialObservation: partialObservation }), (closed.ok
                            ? {}
                            : {
                                cleanup: {
                                    reason: closed.error.message,
                                    resources: [session.sessionId],
                                },
                            }))))];
            }
        });
    });
};
var fridaEvidence = function (operation, result, parameters) {
    return (0, evidence_js_1.createEvidence)(undefined, { id: "frida", name: "Frida", version: null }, {
        predicateType: "rea.frida.instrumentation-observation",
        operation: operation,
        parameters: jsonValue_js_1.jsonObjectSchema.parse(parameters),
        result: jsonValue_js_1.jsonValueSchema.parse(result),
        confidence: "observed",
        authority: "external-service",
        environment: null,
        limitations: [
            "The target operating system and architecture were not reported by this observation.",
        ],
    });
};
var fridaParameters = function (sessionId, input, deviceId) { return (__assign(__assign(__assign({ session_id: sessionId, device_id: deviceId }, (input.remote === undefined
    ? {}
    : {
        remote: __assign(__assign({ address: input.remote.address }, (input.remote.origin === undefined
            ? {}
            : { origin: input.remote.origin })), (input.remote.keepaliveInterval === undefined
            ? {}
            : { keepalive_interval: input.remote.keepaliveInterval })),
    })), { mode: input.mode }), (input.mode === "attach"
    ? { pid: input.pid }
    : __assign({ program: input.program }, (input.argv === undefined ? {} : { argv: input.argv }))))); };
var withCleanupFailure = function (original, cleanupReason, sessionId) {
    return new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("frida", "instrument_with_frida", "".concat(original.message, "; cleanup failed: ").concat(cleanupReason), {
        cause: original,
        cleanup: {
            reason: cleanupReason,
            resources: [sessionId],
        },
    });
};
/** Preserve the original Frida failure after its owner confirms cleanup. */
var withRecoveredFridaCleanup = function (error) {
    return error instanceof analysisErrorCore_js_1.AnalysisCapabilityUnavailableError && error.cleanupIncomplete
        ? new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(error.providerId, error.operation, error.reason, __assign(__assign(__assign({ cause: error.cause }, (error.capturedOutput === undefined
            ? {}
            : { capturedOutput: error.capturedOutput })), (error.partialObservation === undefined
            ? {}
            : { partialObservation: error.partialObservation })), (error.userMessage === undefined
            ? {}
            : { userMessage: error.userMessage })))
        : error;
};
exports.withRecoveredFridaCleanup = withRecoveredFridaCleanup;
var scriptOutput = function (script) { return ({
    script_id: script.scriptId,
    source_kind: script.sourceKind,
    source_path: script.sourcePath,
    source_sha256: script.sourceSha256,
    messages: script.messages,
    messages_truncated: script.messagesTruncated,
}); };
var sessionStatusOutput = function (status) { return ({
    session_id: status.sessionId,
    device_id: status.deviceId,
    state: status.state,
    target: status.target,
    pid: status.pid,
    mode: status.mode,
    scripts: status.scripts.map(function (script) { return ({
        script_id: script.scriptId,
        name: script.name,
    }); }),
    messages: status.messages,
    messages_truncated: status.messagesTruncated,
}); };
var cancelledScriptEvidence = function (sessionId, error) {
    var _a, _b;
    return new analysisErrorCore_js_1.AnalysisCancelledError(error.operation, {
        cause: error.cause,
        cleanup: error.cleanup,
        partialObservation: fridaEvidence(error.operation, __assign(__assign({}, scriptOutput(error.script)), { cleanup_error: (_b = (_a = error.cleanup) === null || _a === void 0 ? void 0 : _a.reason) !== null && _b !== void 0 ? _b : null, script_cleanup: error.cleanupIncomplete
                ? "incomplete_or_unknown"
                : "released" }), { session_id: sessionId }),
    });
};
