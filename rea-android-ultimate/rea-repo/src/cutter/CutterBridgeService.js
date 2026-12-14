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
var _CutterBridgeService_instances, _CutterBridgeService_cleanupAttempt, _CutterBridgeService_pendingCleanup, _CutterBridgeService_retryPendingCleanup;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CutterBridgeService = void 0;
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var evidence_js_1 = require("../domain/evidence.js");
var result_js_1 = require("../domain/result.js");
var cutterToolContracts_js_1 = require("../contracts/cutterToolContracts.js");
var CutterBridgeClient_js_1 = require("./CutterBridgeClient.js");
var CutterBridgeClient_js_2 = require("./CutterBridgeClient.js");
/** Shared Cutter bridge workflows used by the MCP adapter and CLI. */
var CutterBridgeService = /** @class */ (function () {
    function CutterBridgeService(client) {
        if (client === void 0) { client = new CutterBridgeClient_js_1.CutterBridgeClient(); }
        _CutterBridgeService_instances.add(this);
        this.client = client;
        _CutterBridgeService_cleanupAttempt.set(this, void 0);
        _CutterBridgeService_pendingCleanup.set(this, new Map());
    }
    /** Release timed-out work only after producer-owned terminal proof. */
    CutterBridgeService.prototype.retryCleanup = function () {
        var _this = this;
        if (__classPrivateFieldGet(this, _CutterBridgeService_cleanupAttempt, "f") !== undefined)
            return __classPrivateFieldGet(this, _CutterBridgeService_cleanupAttempt, "f");
        var attempt = __classPrivateFieldGet(this, _CutterBridgeService_instances, "m", _CutterBridgeService_retryPendingCleanup).call(this).finally(function () {
            if (__classPrivateFieldGet(_this, _CutterBridgeService_cleanupAttempt, "f") === attempt)
                __classPrivateFieldSet(_this, _CutterBridgeService_cleanupAttempt, undefined, "f");
        });
        __classPrivateFieldSet(this, _CutterBridgeService_cleanupAttempt, attempt, "f");
        return attempt;
    };
    CutterBridgeService.prototype.listSessions = function () {
        return __awaiter(this, arguments, void 0, function (options) {
            var signal, discovery, cause_1;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        signal = options.signal;
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                        return [4 /*yield*/, this.client.listSessions(options)];
                    case 2:
                        discovery = _a.sent();
                        signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                        return [2 /*return*/, (0, result_js_1.ok)(discovery)];
                    case 3:
                        cause_1 = _a.sent();
                        if (cause_1 instanceof analysisErrorBase_js_1.AnalysisError &&
                            !((signal === null || signal === void 0 ? void 0 : signal.aborted) && cause_1 === signal.reason))
                            return [2 /*return*/, (0, result_js_1.err)(cause_1)];
                        if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("list_cutter_sessions", {
                                    cause: signal.reason,
                                }))];
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("cutter", "list_cutter_sessions", cause_1 instanceof Error ? cause_1.message : "Cutter discovery failed", { cause: cause_1 }))];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    CutterBridgeService.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var pending, cause_2, failure;
            var _a, _b, _c, _d;
            return __generator(this, function (_e) {
                switch (_e.label) {
                    case 0: return [4 /*yield*/, this.retryCleanup()];
                    case 1:
                        pending = _e.sent();
                        _e.label = 2;
                    case 2:
                        _e.trys.push([2, 7, , 8]);
                        if (!pending.ok) return [3 /*break*/, 4];
                        return [4 /*yield*/, ((_b = (_a = this.client).close) === null || _b === void 0 ? void 0 : _b.call(_a))];
                    case 3:
                        _e.sent();
                        return [3 /*break*/, 6];
                    case 4: return [4 /*yield*/, ((_d = (_c = this.client).retryDescriptorCleanup) === null || _d === void 0 ? void 0 : _d.call(_c))];
                    case 5:
                        _e.sent();
                        _e.label = 6;
                    case 6: return [3 /*break*/, 8];
                    case 7:
                        cause_2 = _e.sent();
                        failure = cause_2 instanceof analysisErrorBase_js_1.AnalysisError
                            ? cause_2
                            : new providerCleanupError_js_1.ProviderCleanupError("cutter", [], {
                                reason: cause_2 instanceof Error ? cause_2.message : String(cause_2),
                            }, { cause: cause_2 });
                        throw pending.ok
                            ? failure
                            : (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(pending.error, failure, "close_cutter").bindCleanupDependencies([pending.error, failure]);
                    case 8:
                        if (!pending.ok)
                            throw pending.error;
                        return [2 /*return*/];
                }
            });
        });
    };
    CutterBridgeService.prototype.execute = function (rawInput_1) {
        return __awaiter(this, arguments, void 0, function (rawInput, options) {
            var parsed, input, cleanup, output, normalizedOutput, evidence, failure, cause_3, message;
            var _a, _b, _c;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        parsed = cutterToolContracts_js_1.cutterCommandInputSchema.safeParse(rawInput);
                        if (!parsed.success)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError("cutter_command"))];
                        if ((_a = options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("cutter_command", {
                                    cause: options.signal.reason,
                                }))];
                        input = parsed.data;
                        return [4 /*yield*/, this.retryCleanup()];
                    case 1:
                        cleanup = _d.sent();
                        if (!cleanup.ok)
                            return [2 /*return*/, (0, result_js_1.err)(cleanup.error)];
                        _d.label = 2;
                    case 2:
                        _d.trys.push([2, 4, , 5]);
                        return [4 /*yield*/, this.client.execute(__assign({ sessionId: input.session_id, expectedGeneration: input.expected_generation, command: input.command, json: input.json }, (options.signal === undefined ? {} : { signal: options.signal })))];
                    case 3:
                        output = _d.sent();
                        normalizedOutput = jsonValue_js_1.jsonValueSchema.parse(output.output);
                        evidence = (0, evidence_js_1.createEvidence)(undefined, __assign(__assign({}, CutterBridgeClient_js_2.CUTTER_PROVIDER_IDENTITY), { version: output.cutterVersion }), {
                            predicateType: "rea.cutter.command-observation",
                            operation: "cutter_command",
                            parameters: {
                                session_id: input.session_id,
                                expected_generation: input.expected_generation,
                                command: input.command,
                                json: input.json,
                            },
                            result: {
                                command: input.command,
                                output: normalizedOutput,
                                execution_state: output.executionState,
                                error: output.error,
                                message: output.message,
                                output_truncated: output.outputTruncated,
                                cutter_version: output.cutterVersion,
                                current_file: output.currentFile,
                                document_generation: output.documentGeneration,
                                identity_status: output.identityStatus,
                            },
                            rawResult: normalizedOutput,
                            subjectUnavailableReason: "Cutter exposes no verified stable identity for the active unsaved document or tab.",
                            limitations: __spreadArray(__spreadArray([
                                "Document identity is partial: the bridge uses a plugin instance UUID and observed generation; a same-path tab switch or reload may not be distinguishable.",
                                "Cutter command effects depend on the Rizin command and active plugins.",
                                "The local IPC protocol is implemented by REA and is not an upstream Cutter API."
                            ], (output.executionState === "unknown"
                                ? [
                                    "Command completion or its output could not be confirmed; do not retry automatically because the command may have produced partial or persistent effects.",
                                ]
                                : []), true), (output.outputTruncated
                                ? [
                                    "The command completed or may have completed, but output exceeded the bridge transport limit and was omitted.",
                                ]
                                : []), true),
                        });
                        if (output.executionState === "unknown") {
                            failure = new analysisErrorCore_js_1.AnalysisOutputError("cutter_command", "Cutter command completion is unknown; the bound binary remains unavailable until the UI dispatcher confirms this request reached a terminal state.", {
                                cleanup: {
                                    reason: "The exact UI dispatcher completion receipt has not arrived; the dispatched command may still be running.",
                                    resources: ["cutter-session:".concat(input.session_id)],
                                },
                                partialObservation: evidence,
                            });
                            __classPrivateFieldGet(this, _CutterBridgeService_pendingCleanup, "f").set(output.requestId, __assign(__assign({ sessionId: input.session_id }, (output.completionToken === undefined
                                ? {}
                                : { completionToken: output.completionToken })), { failure: failure }));
                            return [2 /*return*/, (0, result_js_1.err)(failure)];
                        }
                        if ((_b = options.signal) === null || _b === void 0 ? void 0 : _b.aborted)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("cutter_command", {
                                    cause: options.signal.reason,
                                    partialObservation: evidence,
                                }))];
                        return [2 /*return*/, (0, result_js_1.ok)(evidence)];
                    case 4:
                        cause_3 = _d.sent();
                        if (cause_3 instanceof analysisErrorBase_js_1.AnalysisError)
                            return [2 /*return*/, (0, result_js_1.err)(cause_3)];
                        message = cause_3 instanceof Error
                            ? cause_3.message
                            : "Unknown Cutter bridge failure";
                        if (((_c = options.signal) === null || _c === void 0 ? void 0 : _c.aborted) && !message.includes("may have completed"))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("cutter_command", {
                                    cause: options.signal.reason,
                                }))];
                        return [2 /*return*/, (0, result_js_1.err)(message.includes("generation changed") ||
                                message.includes("unavailable or stale")
                                ? new analysisErrorCore_js_1.AnalysisInputError("cutter_command", { cause: cause_3 })
                                : new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("cutter", "cutter_command", message, { cause: cause_3 }))];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    return CutterBridgeService;
}());
exports.CutterBridgeService = CutterBridgeService;
_CutterBridgeService_cleanupAttempt = new WeakMap(), _CutterBridgeService_pendingCleanup = new WeakMap(), _CutterBridgeService_instances = new WeakSet(), _CutterBridgeService_retryPendingCleanup = function _CutterBridgeService_retryPendingCleanup() {
    return __awaiter(this, void 0, void 0, function () {
        var _i, _a, _b, requestId, pending, confirmCommandCompletion, receipt, failure;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    _i = 0, _a = __classPrivateFieldGet(this, _CutterBridgeService_pendingCleanup, "f");
                    _c.label = 1;
                case 1:
                    if (!(_i < _a.length)) return [3 /*break*/, 4];
                    _b = _a[_i], requestId = _b[0], pending = _b[1];
                    confirmCommandCompletion = this.client.confirmCommandCompletion;
                    if (confirmCommandCompletion === undefined)
                        return [2 /*return*/, (0, result_js_1.err)(pending.failure)];
                    return [4 /*yield*/, confirmCommandCompletion.call(this.client, pending.sessionId, requestId, pending.completionToken)];
                case 2:
                    receipt = _c.sent();
                    if (!receipt.ok || !receipt.value)
                        return [2 /*return*/, (0, result_js_1.err)(pending.failure)];
                    failure = pending.failure;
                    failure.resolveCleanup();
                    __classPrivateFieldGet(this, _CutterBridgeService_pendingCleanup, "f").delete(requestId);
                    _c.label = 3;
                case 3:
                    _i++;
                    return [3 /*break*/, 1];
                case 4: return [2 /*return*/, (0, result_js_1.ok)(null)];
            }
        });
    });
};
