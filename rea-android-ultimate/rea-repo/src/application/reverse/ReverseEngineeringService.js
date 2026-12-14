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
var _ReverseEngineeringService_instances, _ReverseEngineeringService_environment, _ReverseEngineeringService_commands, _ReverseEngineeringService_run, _ReverseEngineeringService_digest, _ReverseEngineeringService_stat, _ReverseEngineeringService_pendingCleanup, _ReverseEngineeringService_activeOperations, _ReverseEngineeringService_closing, _ReverseEngineeringService_closePromise, _ReverseEngineeringService_closeActiveOperationsAndCleanup, _ReverseEngineeringService_observe, _ReverseEngineeringService_observeProvider, _ReverseEngineeringService_registerCleanupFailure;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReverseEngineeringService = void 0;
var node_crypto_1 = require("node:crypto");
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var analysisErrorCore_js_2 = require("../../domain/analysisErrorCore.js");
var evidence_js_1 = require("../../domain/evidence.js");
var result_js_1 = require("../../domain/result.js");
var reverseEngineering_js_1 = require("../../domain/reverseEngineering.js");
var ExecFileOutput_js_1 = require("../../process/ExecFileOutput.js");
var OwnedCommand_js_1 = require("../../process/OwnedCommand.js");
var callerPath_js_1 = require("../../filesystem/callerPath.js");
var DEFAULT_TIMEOUT_MS = 120000;
var MAX_COMBINED_OUTPUT_BYTES = 16 * 1024 * 1024;
// Eight concurrent captures bound retained provider output to 128 MiB.
var MAX_CONCURRENT_REVERSE_ENGINEERING_OPERATIONS = 8;
/** Shared application workflow for caller-selected local analysis commands. */
var ReverseEngineeringService = /** @class */ (function () {
    function ReverseEngineeringService(options) {
        var _this = this;
        var _a, _b, _c, _d, _e;
        _ReverseEngineeringService_instances.add(this);
        _ReverseEngineeringService_environment.set(this, void 0);
        _ReverseEngineeringService_commands.set(this, void 0);
        _ReverseEngineeringService_run.set(this, void 0);
        _ReverseEngineeringService_digest.set(this, void 0);
        _ReverseEngineeringService_stat.set(this, void 0);
        _ReverseEngineeringService_pendingCleanup.set(this, new Map());
        _ReverseEngineeringService_activeOperations.set(this, new Map());
        _ReverseEngineeringService_closing.set(this, false);
        _ReverseEngineeringService_closePromise.set(this, void 0);
        __classPrivateFieldSet(this, _ReverseEngineeringService_environment, __assign({}, ((_a = options.environment) !== null && _a !== void 0 ? _a : process.env)), "f");
        __classPrivateFieldSet(this, _ReverseEngineeringService_commands, options.commands, "f");
        __classPrivateFieldSet(this, _ReverseEngineeringService_run, (_b = options.run) !== null && _b !== void 0 ? _b : runOwnedCommandOutput((_c = options.runOwned) !== null && _c !== void 0 ? _c : OwnedCommand_js_1.runOwnedCommand, function (owner, cleanup) {
            var _a, _b;
            return __classPrivateFieldGet(_this, _ReverseEngineeringService_pendingCleanup, "f").set(owner, {
                observation: cleanup,
                failures: (_b = (_a = __classPrivateFieldGet(_this, _ReverseEngineeringService_pendingCleanup, "f").get(owner)) === null || _a === void 0 ? void 0 : _a.failures) !== null && _b !== void 0 ? _b : new Set(),
            });
        }), "f");
        __classPrivateFieldSet(this, _ReverseEngineeringService_digest, (_d = options.digest) !== null && _d !== void 0 ? _d : digestFile, "f");
        __classPrivateFieldSet(this, _ReverseEngineeringService_stat, (_e = options.stat) !== null && _e !== void 0 ? _e : promises_1.stat, "f");
    }
    /** Ask retained process owners to settle cleanup before admitting more work. */
    ReverseEngineeringService.prototype.retryCleanup = function () {
        return __awaiter(this, arguments, void 0, function (operation) {
            var failure, _i, _a, _b, owner, retained, stopped, cause_1, observation, retryFailure, _c, _d, previous;
            if (operation === void 0) { operation = "reverse_engineering_cleanup"; }
            return __generator(this, function (_e) {
                switch (_e.label) {
                    case 0:
                        _i = 0, _a = __classPrivateFieldGet(this, _ReverseEngineeringService_pendingCleanup, "f");
                        _e.label = 1;
                    case 1:
                        if (!(_i < _a.length)) return [3 /*break*/, 7];
                        _b = _a[_i], owner = _b[0], retained = _b[1];
                        stopped = void 0;
                        _e.label = 2;
                    case 2:
                        _e.trys.push([2, 4, , 5]);
                        return [4 /*yield*/, owner.stop()];
                    case 3:
                        stopped = _e.sent();
                        return [3 /*break*/, 5];
                    case 4:
                        cause_1 = _e.sent();
                        stopped = {
                            status: "incomplete",
                            reason: cause_1 instanceof Error ? cause_1.message : String(cause_1),
                        };
                        return [3 /*break*/, 5];
                    case 5:
                        if (stopped.status === "incomplete") {
                            observation = {
                                reason: stopped.reason,
                                resources: retained.observation.resources,
                            };
                            retryFailure = retained.retryFailure;
                            if (retryFailure === undefined) {
                                retryFailure = new analysisErrorCore_js_2.AnalysisOutputError(operation, "A previous provider process still requires cleanup.", { cleanup: observation });
                                retained.failures.add(retryFailure);
                            }
                            __classPrivateFieldGet(this, _ReverseEngineeringService_pendingCleanup, "f").set(owner, {
                                observation: observation,
                                failures: retained.failures,
                                retryFailure: retryFailure,
                            });
                            if (failure === undefined)
                                failure = retryFailure;
                        }
                        else {
                            for (_c = 0, _d = retained.failures; _c < _d.length; _c++) {
                                previous = _d[_c];
                                previous.resolveCleanup();
                            }
                            __classPrivateFieldGet(this, _ReverseEngineeringService_pendingCleanup, "f").delete(owner);
                        }
                        _e.label = 6;
                    case 6:
                        _i++;
                        return [3 /*break*/, 1];
                    case 7: return [2 /*return*/, failure === undefined ? (0, result_js_1.ok)(null) : (0, result_js_1.err)(failure)];
                }
            });
        });
    };
    /** Retry cleanup for provider process groups retained after an incomplete stop. */
    ReverseEngineeringService.prototype.close = function () {
        var _this = this;
        var _a;
        __classPrivateFieldSet(this, _ReverseEngineeringService_closing, true, "f");
        __classPrivateFieldSet(this, _ReverseEngineeringService_closePromise, (_a = __classPrivateFieldGet(this, _ReverseEngineeringService_closePromise, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _ReverseEngineeringService_instances, "m", _ReverseEngineeringService_closeActiveOperationsAndCleanup).call(this).catch(function (cause) {
            __classPrivateFieldSet(_this, _ReverseEngineeringService_closePromise, undefined, "f");
            throw cause;
        }), "f");
        return __classPrivateFieldGet(this, _ReverseEngineeringService_closePromise, "f");
    };
    ReverseEngineeringService.prototype.inspectWithObjdump = function (rawInput, options) {
        if (options === void 0) { options = {}; }
        var parsed = reverseEngineering_js_1.objdumpInputSchema.safeParse(rawInput);
        if (!parsed.success)
            return Promise.resolve((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("inspect_with_objdump")));
        var input = parsed.data;
        var command = __classPrivateFieldGet(this, _ReverseEngineeringService_commands, "f").objdump(input);
        return __classPrivateFieldGet(this, _ReverseEngineeringService_instances, "m", _ReverseEngineeringService_observe).call(this, "inspect_with_objdump", command, input.operation === "architectures" ? undefined : input.path, input, options.signal);
    };
    ReverseEngineeringService.prototype.executeRizinCommand = function (rawInput, options) {
        if (options === void 0) { options = {}; }
        var parsed = reverseEngineering_js_1.rizinInputSchema.safeParse(rawInput);
        if (!parsed.success)
            return Promise.resolve((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("execute_rizin_command")));
        var input = parsed.data;
        var command = __classPrivateFieldGet(this, _ReverseEngineeringService_commands, "f").rizin(input);
        return __classPrivateFieldGet(this, _ReverseEngineeringService_instances, "m", _ReverseEngineeringService_observe).call(this, "execute_rizin_command", command, input.path, input, options.signal);
    };
    return ReverseEngineeringService;
}());
exports.ReverseEngineeringService = ReverseEngineeringService;
_ReverseEngineeringService_environment = new WeakMap(), _ReverseEngineeringService_commands = new WeakMap(), _ReverseEngineeringService_run = new WeakMap(), _ReverseEngineeringService_digest = new WeakMap(), _ReverseEngineeringService_stat = new WeakMap(), _ReverseEngineeringService_pendingCleanup = new WeakMap(), _ReverseEngineeringService_activeOperations = new WeakMap(), _ReverseEngineeringService_closing = new WeakMap(), _ReverseEngineeringService_closePromise = new WeakMap(), _ReverseEngineeringService_instances = new WeakSet(), _ReverseEngineeringService_closeActiveOperationsAndCleanup = function _ReverseEngineeringService_closeActiveOperationsAndCleanup() {
    return __awaiter(this, void 0, void 0, function () {
        var active, _i, active_1, controller, cleanup;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    active = __spreadArray([], __classPrivateFieldGet(this, _ReverseEngineeringService_activeOperations, "f").entries(), true);
                    for (_i = 0, active_1 = active; _i < active_1.length; _i++) {
                        controller = active_1[_i][0];
                        controller.abort();
                    }
                    return [4 /*yield*/, Promise.allSettled(active.map(function (_a) {
                            var operation = _a[1];
                            return operation;
                        }))];
                case 1:
                    _a.sent();
                    return [4 /*yield*/, this.retryCleanup()];
                case 2:
                    cleanup = _a.sent();
                    if (!cleanup.ok)
                        throw cleanup.error;
                    return [2 /*return*/];
            }
        });
    });
}, _ReverseEngineeringService_observe = function _ReverseEngineeringService_observe(operation, profile, path, parameters, signal) {
    var _this = this;
    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
        return Promise.resolve((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation)));
    if (__classPrivateFieldGet(this, _ReverseEngineeringService_closing, "f"))
        return Promise.resolve((0, result_js_1.err)(new analysisErrorCore_js_2.AnalysisOutputError(operation, "Reverse-engineering service is closed.")));
    if (__classPrivateFieldGet(this, _ReverseEngineeringService_activeOperations, "f").size >=
        MAX_CONCURRENT_REVERSE_ENGINEERING_OPERATIONS)
        return Promise.resolve((0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "transport", "Concurrent reverse-engineering operation capacity reached.", {
            max_concurrent_operations: MAX_CONCURRENT_REVERSE_ENGINEERING_OPERATIONS,
            active_operations: __classPrivateFieldGet(this, _ReverseEngineeringService_activeOperations, "f").size,
        })));
    var controller = new AbortController();
    var relayAbort = function () { return controller.abort(signal === null || signal === void 0 ? void 0 : signal.reason); };
    if (signal instanceof AbortSignal) {
        if (signal.aborted)
            relayAbort();
        else
            signal.addEventListener("abort", relayAbort, { once: true });
    }
    var operationSignal = signal === undefined || signal instanceof AbortSignal
        ? controller.signal
        : signal;
    var running = __classPrivateFieldGet(this, _ReverseEngineeringService_instances, "m", _ReverseEngineeringService_observeProvider).call(this, operation, profile, path, parameters, operationSignal);
    var tracked = running.finally(function () {
        signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", relayAbort);
        __classPrivateFieldGet(_this, _ReverseEngineeringService_activeOperations, "f").delete(controller);
    });
    __classPrivateFieldGet(this, _ReverseEngineeringService_activeOperations, "f").set(controller, tracked);
    return tracked;
}, _ReverseEngineeringService_observeProvider = function _ReverseEngineeringService_observeProvider(operation, profile, path, parameters, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var command, args, cleanup, absolutePath, digest, cause_2, code, deniedPath, stdout, stderr, stdoutBytes, stderrBytes, exitCode, signalName, outputTruncated, stdoutInvalidUtf8, stderrInvalidUtf8, cleanupIncomplete, cleanupOnlyFailure, completionStatus, failure, cleanupOwner, earlyFailure, output, cause_3, capture, code, capturedOutput, digestAfter, _a, artifactChanged, result, limitations, evidence;
        var _b, _c, _d, _e, _f, _g;
        return __generator(this, function (_h) {
            switch (_h.label) {
                case 0:
                    command = profile.executable, args = profile.arguments;
                    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation))];
                    return [4 /*yield*/, this.retryCleanup(operation)];
                case 1:
                    cleanup = _h.sent();
                    if (!cleanup.ok)
                        return [2 /*return*/, cleanup];
                    absolutePath = path === undefined ? undefined : (0, callerPath_js_1.absoluteCallerPath)(path);
                    _h.label = 2;
                case 2:
                    _h.trys.push([2, 5, , 6]);
                    if (!(absolutePath !== undefined)) return [3 /*break*/, 4];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _ReverseEngineeringService_digest, "f").call(this, absolutePath, signal, __classPrivateFieldGet(this, _ReverseEngineeringService_stat, "f"))];
                case 3:
                    digest = _h.sent();
                    _h.label = 4;
                case 4: return [3 /*break*/, 6];
                case 5:
                    cause_2 = _h.sent();
                    code = cause_2.code;
                    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: cause_2 }))];
                    if (code === "EACCES" || code === "EPERM") {
                        deniedPath = absolutePath === undefined ? command : absolutePath;
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisAccessDeniedError(operation, deniedPath, code, {
                                cause: cause_2,
                            }))];
                    }
                    if (code === "ETIMEDOUT")
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisTimeoutError(operation, DEFAULT_TIMEOUT_MS, { cause: cause_2 }))];
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, { cause: cause_2 }))];
                case 6:
                    stdout = "";
                    stderr = "";
                    stdoutBytes = 0;
                    stderrBytes = 0;
                    exitCode = 0;
                    signalName = null;
                    outputTruncated = false;
                    stdoutInvalidUtf8 = false;
                    stderrInvalidUtf8 = false;
                    cleanupIncomplete = false;
                    cleanupOnlyFailure = false;
                    completionStatus = "complete";
                    _h.label = 7;
                case 7:
                    _h.trys.push([7, 9, , 10]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _ReverseEngineeringService_run, "f").call(this, command, args, {
                            env: __assign(__assign({}, __classPrivateFieldGet(this, _ReverseEngineeringService_environment, "f")), profile.environmentOverrides),
                            signal: signal,
                            timeout: DEFAULT_TIMEOUT_MS,
                            stopSignal: "SIGTERM",
                            maxBuffer: MAX_COMBINED_OUTPUT_BYTES,
                        })];
                case 8:
                    output = _h.sent();
                    stdout = output.stdout;
                    stderr = output.stderr;
                    stdoutBytes = (_b = output.stdoutBytes) !== null && _b !== void 0 ? _b : Buffer.byteLength(stdout);
                    stderrBytes = (_c = output.stderrBytes) !== null && _c !== void 0 ? _c : Buffer.byteLength(stderr);
                    stdoutInvalidUtf8 = output.stdoutInvalidUtf8 === true;
                    stderrInvalidUtf8 = output.stderrInvalidUtf8 === true;
                    return [3 /*break*/, 10];
                case 9:
                    cause_3 = _h.sent();
                    cleanupOwner =
                        cause_3 instanceof OwnedOutputFailure ? cause_3.cleanupOwner : undefined;
                    if (cause_3 instanceof OwnedOutputFailure &&
                        cause_3.capabilityError !== undefined)
                        earlyFailure = new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(cause_3.capabilityError.providerId, cause_3.capabilityError.operation, cause_3.capabilityError.reason, __assign(__assign(__assign(__assign(__assign(__assign({ cause: cause_3.capabilityError }, (cause_3.capabilityError.diagnostics === undefined
                            ? {}
                            : { diagnostics: cause_3.capabilityError.diagnostics })), (cause_3.capabilityError.capturedOutput === undefined
                            ? {}
                            : { capturedOutput: cause_3.capabilityError.capturedOutput })), (cause_3.capabilityError.partialObservation === undefined
                            ? {}
                            : {
                                partialObservation: cause_3.capabilityError.partialObservation,
                            })), (cause_3.capabilityError.userMessage === undefined
                            ? {}
                            : { userMessage: cause_3.capabilityError.userMessage })), { retryable: cause_3.capabilityError.retryable }), ownedCleanupOptions(cause_3)));
                    capture = (0, ExecFileOutput_js_1.execFileOutputFailure)(cause_3);
                    code = (_e = (_d = capture === null || capture === void 0 ? void 0 : capture.code) !== null && _d !== void 0 ? _d : cause_3.code) !== null && _e !== void 0 ? _e : undefined;
                    if (earlyFailure === undefined && code === "E2BIG")
                        earlyFailure = new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "transport", "The host rejected the provider command because its argument list exceeds the process launch limit.", {
                            argument_bytes: args.reduce(function (bytes, argument, index) {
                                return bytes + Buffer.byteLength(argument) + (index === 0 ? 0 : 1);
                            }, 0),
                        }, __assign({ cause: cause_3 }, ownedCleanupOptions(cause_3)));
                    if (earlyFailure === undefined &&
                        (capture === undefined ||
                            code === "ENOENT" ||
                            code === "ERR_PROVIDER_LAUNCH")) {
                        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) || code === "ABORT_ERR")
                            earlyFailure = new analysisErrorCore_js_1.AnalysisCancelledError(operation, __assign({ cause: cause_3 }, ownedCleanupOptions(cause_3)));
                        else if (code === "ETIMEDOUT")
                            earlyFailure = new analysisErrorCore_js_1.AnalysisTimeoutError(operation, DEFAULT_TIMEOUT_MS, __assign({ cause: cause_3 }, ownedCleanupOptions(cause_3)));
                        else if (code === "EACCES" || code === "EPERM")
                            earlyFailure = new analysisErrorCore_js_1.AnalysisAccessDeniedError(operation, command, code, __assign({ cause: cause_3 }, ownedCleanupOptions(cause_3)));
                        else
                            earlyFailure = new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(operation === "inspect_with_objdump" ? "objdump" : "rizin", operation, "Unable to run configured command (".concat(String(code !== null && code !== void 0 ? code : "unknown error"), ")"), __assign({ cause: cause_3 }, ownedCleanupOptions(cause_3)));
                    }
                    if (earlyFailure === undefined && capture !== undefined) {
                        stdout = capture.stdout;
                        stderr = capture.stderr;
                        stdoutBytes = (_f = capture.stdoutBytes) !== null && _f !== void 0 ? _f : Buffer.byteLength(stdout);
                        stderrBytes = (_g = capture.stderrBytes) !== null && _g !== void 0 ? _g : Buffer.byteLength(stderr);
                        exitCode = capture.code;
                        signalName = capture.signal;
                        outputTruncated = capture.outputTruncated;
                        if (capture.collectionFailure) {
                            exitCode = null;
                            completionStatus = "unknown";
                        }
                        capturedOutput = {
                            stdout: stdout,
                            stderr: stderr,
                            truncated: outputTruncated,
                            stdout_bytes: stdoutBytes,
                            stderr_bytes: stderrBytes,
                            exit_code: !capture.collectionFailure && typeof capture.code === "number"
                                ? capture.code
                                : null,
                            signal: capture.signal,
                        };
                        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) || code === "ABORT_ERR")
                            failure = new analysisErrorCore_js_1.AnalysisCancelledError(operation, __assign({ cause: cause_3, capturedOutput: capturedOutput }, ownedCleanupOptions(cause_3)));
                        else if (code === "ETIMEDOUT")
                            failure = new analysisErrorCore_js_1.AnalysisTimeoutError(operation, DEFAULT_TIMEOUT_MS, __assign({ cause: cause_3, capturedOutput: capturedOutput }, ownedCleanupOptions(cause_3)));
                        else if (code === "EACCES" || code === "EPERM")
                            failure = new analysisErrorCore_js_1.AnalysisAccessDeniedError(operation, command, code, __assign({ cause: cause_3, capturedOutput: capturedOutput }, ownedCleanupOptions(cause_3)));
                        if (cause_3 instanceof OwnedOutputFailure &&
                            cause_3.cleanup !== undefined) {
                            cleanupIncomplete = true;
                            if (failure === undefined) {
                                cleanupOnlyFailure =
                                    !capture.collectionFailure &&
                                        !capture.outputTruncated &&
                                        !capture.killed &&
                                        capture.signal === null &&
                                        typeof capture.code === "number" &&
                                        !(signal === null || signal === void 0 ? void 0 : signal.aborted);
                                failure = new analysisErrorCore_js_2.AnalysisOutputError(operation, "Provider process cleanup remains incomplete.", {
                                    cause: cause_3,
                                    capturedOutput: capturedOutput,
                                    cleanup: cause_3.cleanup,
                                    cleanupOnly: cleanupOnlyFailure,
                                });
                            }
                        }
                        if (failure === undefined &&
                            cause_3 instanceof OwnedOutputFailure &&
                            cause_3.collectionFailure)
                            failure = new analysisErrorCore_js_2.AnalysisOutputError(operation, "Provider output collection failed.", { cause: cause_3, capturedOutput: capturedOutput });
                        if (capture.killed ||
                            capture.signal !== null ||
                            typeof capture.code !== "number") {
                            exitCode = null;
                            completionStatus = "unknown";
                        }
                        if (cause_3 instanceof OwnedOutputFailure) {
                            stdoutInvalidUtf8 = cause_3.stdoutInvalidUtf8;
                            stderrInvalidUtf8 = cause_3.stderrInvalidUtf8;
                        }
                    }
                    return [3 /*break*/, 10];
                case 10:
                    if (earlyFailure !== undefined)
                        return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _ReverseEngineeringService_instances, "m", _ReverseEngineeringService_registerCleanupFailure).call(this, earlyFailure, cleanupOwner))];
                    if (failure !== undefined && cleanupOwner !== undefined)
                        failure = __classPrivateFieldGet(this, _ReverseEngineeringService_instances, "m", _ReverseEngineeringService_registerCleanupFailure).call(this, failure, cleanupOwner);
                    digestAfter = null;
                    if (!(absolutePath === undefined)) return [3 /*break*/, 11];
                    digestAfter = null;
                    return [3 /*break*/, 15];
                case 11:
                    if (!cleanupIncomplete) return [3 /*break*/, 12];
                    if (!cleanupOnlyFailure)
                        completionStatus = "unknown";
                    return [3 /*break*/, 15];
                case 12:
                    _h.trys.push([12, 14, , 15]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _ReverseEngineeringService_digest, "f").call(this, absolutePath, signal, __classPrivateFieldGet(this, _ReverseEngineeringService_stat, "f"))];
                case 13:
                    digestAfter = _h.sent();
                    return [3 /*break*/, 15];
                case 14:
                    _a = _h.sent();
                    return [3 /*break*/, 15];
                case 15:
                    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) && failure === undefined) {
                        failure = new analysisErrorCore_js_1.AnalysisCancelledError(operation, {
                            capturedOutput: {
                                stdout: stdout,
                                stderr: stderr,
                                truncated: outputTruncated,
                                stdout_bytes: stdoutBytes,
                                stderr_bytes: stderrBytes,
                                exit_code: typeof exitCode === "number" ? exitCode : null,
                                signal: signalName,
                            },
                        });
                        exitCode = null;
                        completionStatus = "unknown";
                    }
                    artifactChanged = absolutePath === undefined
                        ? null
                        : digestAfter === null || digest === undefined
                            ? null
                            : digestAfter !== digest;
                    result = {
                        stdout: stdout,
                        stderr: stderr,
                        exit_code: exitCode,
                        signal: signalName,
                        output_truncated: outputTruncated,
                        completion_status: completionStatus,
                        artifact_sha256_after: absolutePath === undefined ? null : digestAfter,
                        artifact_changed: absolutePath === undefined ? null : artifactChanged,
                    };
                    limitations = __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], (absolutePath === undefined
                        ? [
                            "The objdump version is not reported; the output lists BFD targets advertised by the installed tool and does not establish support for the selected artifact.",
                        ]
                        : [
                            "The executable version and supported formats are reported as unknown because no reliable version probe was performed.",
                        ]), true), [
                        "A non-zero process exit is preserved as an observed command result."
                    ], false), (operation === "inspect_with_objdump" &&
                        parameters.follow_debug_links === true
                        ? [
                            "DWARF output may include local debug-link files whose identities are not bound to Evidence.",
                        ]
                        : []), true), (operation === "execute_rizin_command"
                        ? [
                            "Rizin commands and retained plugins may read files or access network resources outside the selected artifact; those external inputs are not bound to Evidence.",
                        ]
                        : []), true), (stdoutInvalidUtf8 || stderrInvalidUtf8
                        ? [
                            "Captured ".concat(__spreadArray(__spreadArray([], (stdoutInvalidUtf8 ? ["stdout"] : []), true), (stderrInvalidUtf8 ? ["stderr"] : []), true).join(" and "), " bytes contain invalid or incomplete UTF-8; replacement characters in the text capture do not preserve the original bytes."),
                        ]
                        : []), true), (outputTruncated
                        ? [
                            "The provider command ended before completion could be confirmed; captured output is partial.",
                        ]
                        : []), true), (signalName === null
                        ? []
                        : [
                            "The provider process terminated by signal ".concat(signalName, "; captured output may be partial and command completion is unknown."),
                        ]), true), (failure === undefined ||
                        (failure instanceof analysisErrorCore_js_2.AnalysisOutputError && failure.cleanupOnly)
                        ? []
                        : [
                            "Command completion is unknown because the operation failed with ".concat(failure._tag, ": ").concat(failure.message),
                        ]), true), (absolutePath === undefined
                        ? [
                            "This output lists BFD targets advertised by the installed objdump and is independent of the selected artifact.",
                        ]
                        : [
                            "When both are available, pre-run and post-run digests detect artifact changes across the provider call but cannot prove the exact bytes consumed during the call.",
                        ]), true), (artifactChanged === true
                        ? [
                            "The provider command may have changed the artifact while analysis was running; pre-run and post-run digests are both reported.",
                        ]
                        : []), true), (absolutePath !== undefined && digestAfter === null
                        ? [
                            cleanupIncomplete
                                ? "The post-run artifact digest was not captured because owned provider cleanup was incomplete at observation time; artifact changes during the command remain unquantified."
                                : (signal === null || signal === void 0 ? void 0 : signal.aborted)
                                    ? "The post-run artifact digest is unknown because cancellation interrupted the digest."
                                    : "The post-run artifact digest is unknown because the artifact could not be read after the provider call.",
                        ]
                        : []), true);
                    evidence = (0, evidence_js_1.createEvidence)(absolutePath === undefined || digest === undefined
                        ? undefined
                        : { path: absolutePath, sha256: digest, format: "unknown" }, profile.identity, __assign({ predicateType: "rea.reverse-engineering.command-observation", operation: operation, parameters: __assign(__assign({}, (absolutePath === undefined
                            ? { operation: "architectures" }
                            : parameters)), { provider_executable: command, command_arguments: __spreadArray([], args, true) }), rawResult: result, result: result, limitations: limitations }, (absolutePath === undefined
                        ? {}
                        : {
                            locations: [
                                { kind: "artifact-path", path: absolutePath },
                            ],
                        })));
                    return [2 /*return*/, failure === undefined
                            ? (0, result_js_1.ok)(evidence)
                            : (0, result_js_1.err)(failure.retainPartialObservation(evidence))];
            }
        });
    });
}, _ReverseEngineeringService_registerCleanupFailure = function _ReverseEngineeringService_registerCleanupFailure(failure, cleanupOwner) {
    var _a;
    if (cleanupOwner !== undefined && failure.cleanupIncomplete)
        (_a = __classPrivateFieldGet(this, _ReverseEngineeringService_pendingCleanup, "f").get(cleanupOwner)) === null || _a === void 0 ? void 0 : _a.failures.add(failure);
    return failure;
};
var OwnedOutputFailure = /** @class */ (function (_super) {
    __extends(OwnedOutputFailure, _super);
    function OwnedOutputFailure(options) {
        var _a;
        var _this = _super.call(this, "Owned provider command did not produce a complete result.", {
            cause: options.cause,
        }) || this;
        _this.stdout = options.stdout;
        _this.stderr = options.stderr;
        _this.code = options.code;
        _this.signal = options.signal;
        _this.outputTruncated = options.outputTruncated;
        _this.stdoutInvalidUtf8 = options.stdoutInvalidUtf8;
        _this.stderrInvalidUtf8 = options.stderrInvalidUtf8;
        _this.stdoutBytes = options.stdoutBytes;
        _this.stderrBytes = options.stderrBytes;
        _this.capabilityError = options.capabilityError;
        _this.collectionFailure = (_a = options.collectionFailure) !== null && _a !== void 0 ? _a : false;
        _this.cleanup = options.cleanup;
        _this.cleanupOwner = options.cleanupOwner;
        return _this;
    }
    return OwnedOutputFailure;
}(Error));
var runOwnedCommandOutput = function (runOwned, onCleanupOwner) {
    return function (command_1, args_1) {
        var args_2 = [];
        for (var _i = 2; _i < arguments.length; _i++) {
            args_2[_i - 2] = arguments[_i];
        }
        return __awaiter(void 0, __spreadArray([command_1, args_1], args_2, true), void 0, function (command, args, options) {
            var spawnEnv, snapshot, cause_4, snapshot, launchErrorCode, code;
            var _a, _b, _c, _d, _e, _f, _g, _h;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_j) {
                switch (_j.label) {
                    case 0:
                        spawnEnv = __assign({}, options.env);
                        _j.label = 1;
                    case 1:
                        _j.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, runOwned({
                                command: command,
                                arguments: __spreadArray([], args, true),
                                runId: (0, node_crypto_1.randomUUID)(),
                                expectedCommand: null,
                                env: spawnEnv,
                                hostEnvironment: {},
                                sweepTokenOwnedProcesses: true,
                            }, {
                                timeoutMs: DEFAULT_TIMEOUT_MS,
                                diagnosticBytes: MAX_COMBINED_OUTPUT_BYTES,
                                acceptNonZeroExit: true,
                            }, { signal: options.signal })];
                    case 2:
                        snapshot = _j.sent();
                        if (snapshot.signal !== null && snapshot.signal !== undefined)
                            throw new OwnedOutputFailure({
                                stdout: snapshot.stdout.text,
                                stderr: snapshot.stderr.text,
                                code: (_a = snapshot.exitCode) !== null && _a !== void 0 ? _a : null,
                                signal: snapshot.signal,
                                outputTruncated: snapshot.diagnosticTruncated === true,
                                stdoutInvalidUtf8: snapshot.stdout.invalidUtf8 === true,
                                stderrInvalidUtf8: snapshot.stderr.invalidUtf8 === true,
                                stdoutBytes: snapshot.stdout.bytes,
                                stderrBytes: snapshot.stderr.bytes,
                            });
                        if (snapshot.exitCode !== 0)
                            throw new OwnedOutputFailure({
                                stdout: snapshot.stdout.text,
                                stderr: snapshot.stderr.text,
                                code: (_b = snapshot.exitCode) !== null && _b !== void 0 ? _b : null,
                                signal: null,
                                outputTruncated: snapshot.diagnosticTruncated === true,
                                stdoutInvalidUtf8: snapshot.stdout.invalidUtf8 === true,
                                stderrInvalidUtf8: snapshot.stderr.invalidUtf8 === true,
                                stdoutBytes: snapshot.stdout.bytes,
                                stderrBytes: snapshot.stderr.bytes,
                            });
                        return [2 /*return*/, {
                                stdout: snapshot.stdout.text,
                                stderr: snapshot.stderr.text,
                                stdoutInvalidUtf8: snapshot.stdout.invalidUtf8 === true,
                                stderrInvalidUtf8: snapshot.stderr.invalidUtf8 === true,
                                stdoutBytes: snapshot.stdout.bytes,
                                stderrBytes: snapshot.stderr.bytes,
                            }];
                    case 3:
                        cause_4 = _j.sent();
                        if (!(cause_4 instanceof OwnedCommand_js_1.OwnedCommandFailure))
                            throw cause_4;
                        if (cause_4.cleanupOwner !== undefined && cause_4.cleanupFailure !== null)
                            onCleanupOwner(cause_4.cleanupOwner, {
                                reason: cause_4.cleanupFailure,
                                resources: cause_4.resources,
                            });
                        snapshot = cause_4.snapshot;
                        launchErrorCode = cause_4.cause instanceof Error
                            ? Reflect.get(cause_4.cause, "code")
                            : undefined;
                        code = cause_4.reason === "cancelled"
                            ? "ABORT_ERR"
                            : cause_4.reason === "timeout"
                                ? "ETIMEDOUT"
                                : cause_4.reason === "output-limit"
                                    ? "ERR_CHILD_PROCESS_STDIO_MAXBUFFER"
                                    : launchErrorCode === "E2BIG"
                                        ? "E2BIG"
                                        : snapshot === null
                                            ? "ERR_PROVIDER_LAUNCH"
                                            : ((_c = snapshot.exitCode) !== null && _c !== void 0 ? _c : null);
                        throw new OwnedOutputFailure(__assign(__assign(__assign(__assign(__assign({ stdout: (_d = snapshot === null || snapshot === void 0 ? void 0 : snapshot.stdout.text) !== null && _d !== void 0 ? _d : "", stderr: (_e = snapshot === null || snapshot === void 0 ? void 0 : snapshot.stderr.text) !== null && _e !== void 0 ? _e : "", code: code, signal: (_f = snapshot === null || snapshot === void 0 ? void 0 : snapshot.signal) !== null && _f !== void 0 ? _f : null, outputTruncated: (snapshot === null || snapshot === void 0 ? void 0 : snapshot.diagnosticTruncated) === true, stdoutInvalidUtf8: (snapshot === null || snapshot === void 0 ? void 0 : snapshot.stdout.invalidUtf8) === true, stderrInvalidUtf8: (snapshot === null || snapshot === void 0 ? void 0 : snapshot.stderr.invalidUtf8) === true, stdoutBytes: (_g = snapshot === null || snapshot === void 0 ? void 0 : snapshot.stdout.bytes) !== null && _g !== void 0 ? _g : 0, stderrBytes: (_h = snapshot === null || snapshot === void 0 ? void 0 : snapshot.stderr.bytes) !== null && _h !== void 0 ? _h : 0 }, (cause_4.cause instanceof analysisErrorCore_js_1.AnalysisCapabilityUnavailableError
                            ? { capabilityError: cause_4.cause }
                            : {})), (cause_4.collectionFailure ? { collectionFailure: true } : {})), (cause_4.cleanupFailure === null
                            ? {}
                            : {
                                cleanup: {
                                    reason: cause_4.cleanupFailure,
                                    resources: cause_4.resources,
                                },
                            })), (cause_4.cleanupOwner === undefined
                            ? {}
                            : { cleanupOwner: cause_4.cleanupOwner })), { cause: cause_4 }));
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
};
var ownedCleanupOptions = function (cause) {
    return cause instanceof OwnedOutputFailure && cause.cleanup !== undefined
        ? { cleanup: cause.cleanup }
        : {};
};
var digestFile = function (path_1, signal_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([path_1, signal_1], args_1, true), void 0, function (path, signal, stat) {
        var info;
        if (stat === void 0) { stat = promises_1.stat; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, statWithDeadline(path, signal, stat)];
                case 1:
                    info = _a.sent();
                    if (!info.isFile())
                        throw Object.assign(new Error("Artifact digest requires a regular file"), {
                            code: "EINVAL",
                        });
                    return [2 /*return*/, new Promise(function (resolveDigest, rejectDigest) {
                            var hash = (0, node_crypto_1.createHash)("sha256");
                            var stream = (0, node_fs_1.createReadStream)(path);
                            var timer = setTimeout(function () {
                                return stream.destroy(Object.assign(new Error("Artifact digest timed out"), {
                                    code: "ETIMEDOUT",
                                }));
                            }, DEFAULT_TIMEOUT_MS);
                            var abort = function () {
                                stream.destroy(new analysisErrorCore_js_1.AnalysisCancelledError("artifact_digest"));
                            };
                            var cleanup = function () {
                                clearTimeout(timer);
                                signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", abort);
                            };
                            if (signal === null || signal === void 0 ? void 0 : signal.aborted) {
                                cleanup();
                                stream.destroy();
                                rejectDigest(new analysisErrorCore_js_1.AnalysisCancelledError("artifact_digest"));
                                return;
                            }
                            signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", abort, { once: true });
                            stream.on("data", function (chunk) { return hash.update(chunk); });
                            stream.once("error", function (cause) {
                                cleanup();
                                rejectDigest(cause);
                            });
                            stream.once("end", function () {
                                cleanup();
                                resolveDigest(hash.digest("hex"));
                            });
                        })];
            }
        });
    });
};
var statWithDeadline = function (path, signal, stat) {
    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
        return Promise.reject(new analysisErrorCore_js_1.AnalysisCancelledError("artifact_digest"));
    return new Promise(function (resolveStat, rejectStat) {
        var settled = false;
        var finish = function (cause, value) {
            if (settled)
                return;
            settled = true;
            clearTimeout(timer);
            signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", abort);
            if (cause !== undefined)
                rejectStat(cause);
            else
                resolveStat(value);
        };
        var abort = function () {
            return finish(new analysisErrorCore_js_1.AnalysisCancelledError("artifact_digest"));
        };
        var timer = setTimeout(function () {
            return finish(Object.assign(new Error("Artifact stat timed out"), {
                code: "ETIMEDOUT",
            }));
        }, DEFAULT_TIMEOUT_MS);
        signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", abort, { once: true });
        if (signal === null || signal === void 0 ? void 0 : signal.aborted) {
            abort();
            return;
        }
        // Promise handlers stay attached after timeout/cancellation so a delayed
        // stat rejection is observed and cannot become an unhandled rejection.
        try {
            void stat(path).then(function (info) { return finish(undefined, info); }, function (cause) { return finish(cause); });
        }
        catch (cause) {
            finish(cause);
        }
    });
};
