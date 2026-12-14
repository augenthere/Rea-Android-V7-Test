"use strict";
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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.closeOwnedDebuggerSessions = exports.stopOwnedDebuggerProcess = exports.verifyOwnedInferiorsEnded = void 0;
var promises_1 = require("node:fs/promises");
var ProcessOwnershipObservation_js_1 = require("./ProcessOwnershipObservation.js");
var DETACH_TIMEOUT_MS = 1000;
var MAX_LATE_DEBUGGER_OUTPUT_BYTES = 64 * 1024;
var readLinuxProcessStartTime = function (pid) { return __awaiter(void 0, void 0, void 0, function () {
    var stat, cause_1, startTime;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (process.platform !== "linux")
                    throw new Error("Inferior process identity verification requires Linux /proc.");
                _a.label = 1;
            case 1:
                _a.trys.push([1, 3, , 4]);
                return [4 /*yield*/, (0, promises_1.readFile)("/proc/".concat(pid, "/stat"), "utf8")];
            case 2:
                stat = _a.sent();
                return [3 /*break*/, 4];
            case 3:
                cause_1 = _a.sent();
                if (typeof cause_1 === "object" &&
                    cause_1 !== null &&
                    "code" in cause_1 &&
                    cause_1.code === "ENOENT")
                    return [2 /*return*/, null];
                throw cause_1;
            case 4:
                startTime = (0, ProcessOwnershipObservation_js_1.parseLinuxProcessStartTime)(stat);
                if (startTime === undefined)
                    throw new Error("Inferior PID ".concat(pid, " has an unreadable process identity."));
                return [2 /*return*/, startTime];
        }
    });
}); };
/** Confirm only that every previously identified inferior process has ended. */
var verifyOwnedInferiorsEnded = function (identities_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([identities_1], args_1, true), void 0, function (identities, readStartTime) {
        var foundIdentity, _a, identities_2, identity, observed;
        if (readStartTime === void 0) { readStartTime = readLinuxProcessStartTime; }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    foundIdentity = false;
                    _a = 0, identities_2 = identities;
                    _b.label = 1;
                case 1:
                    if (!(_a < identities_2.length)) return [3 /*break*/, 4];
                    identity = identities_2[_a];
                    foundIdentity = true;
                    return [4 /*yield*/, readStartTime(identity.pid)];
                case 2:
                    observed = _b.sent();
                    if (observed === identity.startTime)
                        return [2 /*return*/, false];
                    _b.label = 3;
                case 3:
                    _a++;
                    return [3 /*break*/, 1];
                case 4: return [2 /*return*/, foundIdentity];
            }
        });
    });
};
exports.verifyOwnedInferiorsEnded = verifyOwnedInferiorsEnded;
var detachAttempts = new WeakMap();
var detachOutcomes = new WeakMap();
var isVerifiedDetachResult = function (result) {
    return typeof result === "object" &&
        result !== null &&
        (("status" in result && result.status === "no-inferior") ||
            ("status" in result &&
                result.status === "detached" &&
                "outputSink" in result &&
                result.outputSink === "durable"));
};
var waitForInferiorDetach = function (session, detach) { return __awaiter(void 0, void 0, void 0, function () {
    var attempt, pending, tracked, timer;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                attempt = detachAttempts.get(session);
                if (attempt === undefined) {
                    pending = Promise.resolve().then(function () { return detach.call(session); });
                    tracked = pending.then(function (result) {
                        detachAttempts.delete(session);
                        detachOutcomes.set(session, isVerifiedDetachResult(result) ? "confirmed" : "unconfirmed");
                        return result;
                    }, function (cause) {
                        detachAttempts.delete(session);
                        detachOutcomes.set(session, "unconfirmed");
                        throw cause;
                    });
                    attempt = tracked;
                    detachAttempts.set(session, tracked);
                }
                _a.label = 1;
            case 1:
                _a.trys.push([1, , 3, 4]);
                return [4 /*yield*/, Promise.race([
                        attempt,
                        new Promise(function (resolve) {
                            timer = setTimeout(function () { return resolve(undefined); }, DETACH_TIMEOUT_MS);
                        }),
                    ])];
            case 2: return [2 /*return*/, _a.sent()];
            case 3:
                clearTimeout(timer);
                return [7 /*endfinally*/];
            case 4: return [2 /*return*/];
        }
    });
}); };
var finishExitedDebuggerSession = function (session, debuggerName, platform, status) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                session.supervisor.limitAdditionalOutputBytes(MAX_LATE_DEBUGGER_OUTPUT_BYTES);
                return [4 /*yield*/, session.supervisor.waitForOutputClose(1000)];
            case 1:
                if (!(_a.sent())) {
                    return [2 /*return*/, {
                            status: "incomplete",
                            reason: platform === "win32"
                                ? "Owned ".concat(debuggerName, " process leader exited, but its Windows Job Object still has active descendants or has not reported settlement.")
                                : "Owned ".concat(debuggerName, " process leader exited, but inherited output streams are still open or have not reported settlement."),
                        }];
                }
                return [3 /*break*/, 3];
            case 2:
                cause_2 = _a.sent();
                return [2 /*return*/, {
                        status: "incomplete",
                        reason: platform === "win32"
                            ? "Owned ".concat(debuggerName, " Windows Job Object settlement could not be verified: ").concat(cause_2 instanceof Error ? cause_2.message : String(cause_2))
                            : "Owned ".concat(debuggerName, " inherited output stream settlement could not be verified: ").concat(cause_2 instanceof Error ? cause_2.message : String(cause_2)),
                    }];
            case 3:
                if (platform !== "win32")
                    session.supervisor.unrefOutputStreams();
                session.supervisor.dispose();
                return [2 /*return*/, { status: status }];
        }
    });
}); };
/** Stop only the directly owned debugger process, never its process group or target. */
var stopOwnedDebuggerProcess = function (session_1, debuggerName_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([session_1, debuggerName_1], args_1, true), void 0, function (session, debuggerName, options) {
        var platform, detachOutcome, cause_3, detached, cause_4, exitedAfterKill;
        var _a, _b, _c;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    platform = (_a = options.platform) !== null && _a !== void 0 ? _a : process.platform;
                    if (!session.exited) return [3 /*break*/, 5];
                    if (detachAttempts.has(session))
                        return [2 /*return*/, {
                                status: "incomplete",
                                reason: "Owned ".concat(debuggerName, " inferior detach is still pending after the process exited."),
                            }];
                    detachOutcome = detachOutcomes.get(session);
                    if (!(detachOutcome === "unconfirmed" ||
                        (detachOutcome === undefined && ((_b = session.inferiorStateUnknown) === null || _b === void 0 ? void 0 : _b.call(session)) === true))) return [3 /*break*/, 4];
                    _d.label = 1;
                case 1:
                    _d.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, ((_c = session.verifyInferiorsEndedAfterExit) === null || _c === void 0 ? void 0 : _c.call(session))];
                case 2:
                    if ((_d.sent()) !== true)
                        return [2 /*return*/, {
                                status: "incomplete",
                                reason: "Owned ".concat(debuggerName, " inferior disposition was not verified before the debugger exited, and no owner proof confirms the identified inferior processes have ended."),
                            }];
                    detachOutcomes.set(session, "inferior-ended");
                    return [3 /*break*/, 4];
                case 3:
                    cause_3 = _d.sent();
                    return [2 /*return*/, {
                            status: "incomplete",
                            reason: "Owned ".concat(debuggerName, " inferior process identity could not be verified after debugger exit: ").concat(cause_3 instanceof Error ? cause_3.message : String(cause_3)),
                        }];
                case 4: return [2 /*return*/, finishExitedDebuggerSession(session, debuggerName, platform, "already_exited")];
                case 5:
                    if (platform === "win32")
                        return [2 /*return*/, {
                                status: "incomplete",
                                reason: "Owned ".concat(debuggerName, " process cannot be stopped safely on Windows because job termination can also terminate its inferior processes."),
                            }];
                    _d.label = 6;
                case 6:
                    _d.trys.push([6, 8, , 9]);
                    if (session.detachInferior === undefined) {
                        detachOutcomes.set(session, "unconfirmed");
                        return [2 /*return*/, {
                                status: "incomplete",
                                reason: "Owned ".concat(debuggerName, " inferior detach cannot be verified because the provider has no detach capability."),
                            }];
                    }
                    return [4 /*yield*/, waitForInferiorDetach(session, session.detachInferior)];
                case 7:
                    detached = _d.sent();
                    if (detached === undefined)
                        return [2 /*return*/, {
                                status: "incomplete",
                                reason: "Owned ".concat(debuggerName, " inferior detach was not verified within ").concat(DETACH_TIMEOUT_MS, " ms."),
                            }];
                    if (!isVerifiedDetachResult(detached)) {
                        detachOutcomes.set(session, "unconfirmed");
                        return [2 /*return*/, {
                                status: "incomplete",
                                reason: "Owned ".concat(debuggerName, " provider did not confirm no inferior or detachment with a durable output sink."),
                            }];
                    }
                    detachOutcomes.set(session, "confirmed");
                    return [3 /*break*/, 9];
                case 8:
                    cause_4 = _d.sent();
                    return [2 /*return*/, {
                            status: "incomplete",
                            reason: "Owned ".concat(debuggerName, " inferior detach could not be verified: ").concat(cause_4 instanceof Error ? cause_4.message : String(cause_4)),
                        }];
                case 9:
                    session.launched.process.kill("SIGTERM");
                    return [4 /*yield*/, session.supervisor.waitForExit(300)];
                case 10:
                    if (!!(_d.sent())) return [3 /*break*/, 12];
                    session.launched.process.kill("SIGKILL");
                    return [4 /*yield*/, session.supervisor.waitForExit(1000)];
                case 11:
                    exitedAfterKill = _d.sent();
                    if (exitedAfterKill)
                        return [2 /*return*/, finishExitedDebuggerSession(session, debuggerName, platform, "stopped")];
                    return [2 /*return*/, {
                            status: "incomplete",
                            reason: "Owned ".concat(debuggerName, " process did not exit after direct termination."),
                        }];
                case 12: return [2 /*return*/, finishExitedDebuggerSession(session, debuggerName, platform, "stopped")];
            }
        });
    });
};
exports.stopOwnedDebuggerProcess = stopOwnedDebuggerProcess;
/**
 * Stop every owned session and retain failed sessions for possible recovery.
 * Callers must block replacement admission and drain in-flight starts until
 * this settles; incomplete cleanup leaves the old owner in the map for retry.
 */
var closeOwnedDebuggerSessions = function (sessions, stop, debuggerName) { return __awaiter(void 0, void 0, void 0, function () {
    var results, failures, _i, results_1, settled, _a, key, session, result;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0: return [4 /*yield*/, Promise.allSettled(__spreadArray([], sessions.entries(), true).map(function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
                    var _c;
                    var key = _b[0], session = _b[1];
                    return __generator(this, function (_d) {
                        switch (_d.label) {
                            case 0:
                                _c = {
                                    key: key,
                                    session: session
                                };
                                return [4 /*yield*/, stop(session)];
                            case 1: return [2 /*return*/, (_c.result = _d.sent(),
                                    _c)];
                        }
                    });
                }); }))];
            case 1:
                results = _b.sent();
                failures = [];
                for (_i = 0, results_1 = results; _i < results_1.length; _i++) {
                    settled = results_1[_i];
                    if (settled.status === "rejected") {
                        failures.push(settled.reason instanceof Error
                            ? settled.reason
                            : new Error(String(settled.reason)));
                        continue;
                    }
                    _a = settled.value, key = _a.key, session = _a.session, result = _a.result;
                    if (result.status === "incomplete")
                        failures.push(new Error(result.reason));
                    else if (sessions.get(key) === session)
                        sessions.delete(key);
                }
                if (failures.length > 0)
                    throw new AggregateError(failures, "One or more owned ".concat(debuggerName, " processes did not stop cleanly"));
                return [2 /*return*/];
        }
    });
}); };
exports.closeOwnedDebuggerSessions = closeOwnedDebuggerSessions;
