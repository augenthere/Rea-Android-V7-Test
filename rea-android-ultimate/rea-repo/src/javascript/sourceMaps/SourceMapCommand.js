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
var _OwnedCodec_runId, _OwnedCodec_runtime, _OwnedCodec_supervisor, _OwnedCodec_oversized, _OwnedCodec_processError;
Object.defineProperty(exports, "__esModule", { value: true });
exports.runSourceMapCommand = exports.SourceMapCleanupFailure = exports.SOURCE_MAP_CODEC_MEMORY_LIMIT_BYTES = void 0;
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var node_url_1 = require("node:url");
var analysisErrorBase_js_1 = require("../../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../../domain/providerCleanupError.js");
var result_js_1 = require("../../domain/result.js");
var webSourceLocation_js_1 = require("../../domain/webSourceLocation.js");
var PrivateRuntimeRoot_js_1 = require("../../process/PrivateRuntimeRoot.js");
var PrivateRuntimeRootUnavailableError_js_1 = require("../../process/PrivateRuntimeRootUnavailableError.js");
var ProviderDeadline_js_1 = require("../../process/ProviderDeadline.js");
var JavaScriptWorkerMemoryLimit_js_1 = require("../../process/JavaScriptWorkerMemoryLimit.js");
var ProcessOwnership_js_1 = require("../../process/ProcessOwnership.js");
var ProviderProcess_js_1 = require("../../process/ProviderProcess.js");
var ProcessOwnershipObservation_js_1 = require("../../process/ProcessOwnershipObservation.js");
var OPERATION = "trace_web_source_location";
var PROVIDER = "source-map-decoder";
/** Process commit limit enforced on the codec; null where V8 heap flags apply. */
exports.SOURCE_MAP_CODEC_MEMORY_LIMIT_BYTES = (0, JavaScriptWorkerMemoryLimit_js_1.javaScriptWorkerMemoryLimitBytes)(webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.codecHeapMiB);
var SourceMapCleanupFailure = /** @class */ (function (_super) {
    __extends(SourceMapCleanupFailure, _super);
    function SourceMapCleanupFailure(cleanupOwner, resources, diagnostics) {
        var _this = _super.call(this, PROVIDER, resources, diagnostics, { operation: OPERATION }) || this;
        _this.cleanupOwner = cleanupOwner;
        return _this;
    }
    return SourceMapCleanupFailure;
}(providerCleanupError_js_1.ProviderCleanupError));
exports.SourceMapCleanupFailure = SourceMapCleanupFailure;
/** Run a trusted codec command and release its process/root before returning output. */
var runSourceMapCommand = function (request, path, options, dependencies) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_1, deadline, command, result, _a, cause_2, cleanup;
    var _b, _c, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                _e.trys.push([0, 2, , 3]);
                return [4 /*yield*/, ((_b = dependencies.prepareOwnership) !== null && _b !== void 0 ? _b : ProcessOwnershipObservation_js_1.prepareProcessOwnershipInspection)(options === null || options === void 0 ? void 0 : options.signal)];
            case 1:
                _e.sent();
                return [3 /*break*/, 3];
            case 2:
                cause_1 = _e.sent();
                return [2 /*return*/, (0, result_js_1.err)(((_c = options === null || options === void 0 ? void 0 : options.signal) === null || _c === void 0 ? void 0 : _c.aborted) === true
                        ? new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION)
                        : new providerAdapterError_js_1.ProviderAdapterError(PROVIDER, OPERATION, {
                            cause: cause_1,
                            diagnostics: {
                                map_path: path,
                                error_message: message(cause_1),
                                phase: "process_ownership_preparation",
                            },
                        }))];
            case 3:
                deadline = new ProviderDeadline_js_1.ProviderStartupDeadline(webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.decodeTimeoutMs, options === null || options === void 0 ? void 0 : options.signal);
                command = new OwnedCodec(path, dependencies, deadline);
                _e.label = 4;
            case 4:
                _e.trys.push([4, 7, 8, 9]);
                return [4 /*yield*/, command.start(request)];
            case 5:
                _e.sent();
                _a = result_js_1.ok;
                return [4 /*yield*/, command.collect()];
            case 6:
                result = _a.apply(void 0, [_e.sent()]);
                return [3 /*break*/, 9];
            case 7:
                cause_2 = _e.sent();
                result = (0, result_js_1.err)(command.failure(cause_2));
                return [3 /*break*/, 9];
            case 8:
                deadline.dispose();
                return [7 /*endfinally*/];
            case 9: return [4 /*yield*/, command.close(result.ok ? null : result.error.message)];
            case 10:
                cleanup = _e.sent();
                if (cleanup !== undefined)
                    return [2 /*return*/, (0, result_js_1.err)(cleanup)];
                return [2 /*return*/, result.ok && ((_d = options === null || options === void 0 ? void 0 : options.signal) === null || _d === void 0 ? void 0 : _d.aborted)
                        ? (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION))
                        : result];
        }
    });
}); };
exports.runSourceMapCommand = runSourceMapCommand;
var OwnedCodec = /** @class */ (function () {
    function OwnedCodec(path, dependencies, deadline) {
        this.path = path;
        this.dependencies = dependencies;
        this.deadline = deadline;
        _OwnedCodec_runId.set(this, "rea-source-map-".concat((0, node_crypto_1.randomUUID)()));
        _OwnedCodec_runtime.set(this, void 0);
        _OwnedCodec_supervisor.set(this, void 0);
        _OwnedCodec_oversized.set(this, false);
        _OwnedCodec_processError.set(this, void 0);
    }
    OwnedCodec.prototype.start = function (request) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, requestPath, environment, spawned;
            var _this = this;
            var _b, _c, _d, _e;
            return __generator(this, function (_f) {
                switch (_f.label) {
                    case 0:
                        this.check();
                        _a = [this, _OwnedCodec_runtime];
                        return [4 /*yield*/, ((_b = this.dependencies.createRuntime) !== null && _b !== void 0 ? _b : (function () { return PrivateRuntimeRoot_js_1.PrivateRuntimeRoot.create({ prefix: "rea-source-map-" }); }))()];
                    case 1:
                        __classPrivateFieldSet.apply(void 0, _a.concat([_f.sent(), "f"]));
                        this.check();
                        requestPath = (0, node_path_1.join)(__classPrivateFieldGet(this, _OwnedCodec_runtime, "f").path, "request.json");
                        return [4 /*yield*/, (0, promises_1.writeFile)(requestPath, request, {
                                flag: "wx",
                                mode: 384,
                                signal: this.deadline.signal,
                            })];
                    case 2:
                        _f.sent();
                        this.check();
                        environment = __assign(__assign({}, ((_c = this.dependencies.environment) !== null && _c !== void 0 ? _c : process.env)), { UV_THREADPOOL_SIZE: "1" });
                        delete environment.NODE_OPTIONS;
                        return [4 /*yield*/, ((_d = this.dependencies.launcher) !== null && _d !== void 0 ? _d : ProviderProcess_js_1.spawnOwnedProviderProcess)(__assign(__assign({ command: process.execPath, arguments: [
                                    "--max-old-space-size=".concat(String(webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.codecHeapMiB)),
                                    "--max-semi-space-size=8",
                                    "--v8-pool-size=1",
                                    "--single-threaded",
                                    "--stack_size=2048",
                                    (0, node_url_1.fileURLToPath)(new URL("./SourceMapCodecProcess.js", import.meta.url)),
                                    requestPath,
                                ], runId: __classPrivateFieldGet(this, _OwnedCodec_runId, "f"), cwd: __classPrivateFieldGet(this, _OwnedCodec_runtime, "f").path, hostEnvironment: environment }, (exports.SOURCE_MAP_CODEC_MEMORY_LIMIT_BYTES === null
                                ? {}
                                : { memoryLimitBytes: exports.SOURCE_MAP_CODEC_MEMORY_LIMIT_BYTES })), { signal: this.deadline.signal }))];
                    case 3:
                        spawned = _f.sent();
                        __classPrivateFieldSet(this, _OwnedCodec_supervisor, new ProviderProcess_js_1.ProviderProcessSupervisor(__assign(__assign({}, spawned), { ownsProcessLifetime: true, cleanup: (_e = spawned.cleanup) !== null && _e !== void 0 ? _e : (function () { return (0, ProcessOwnership_js_1.cleanupOwnedProcessGroup)(spawned.ownership); }) }), {
                            onDiagnostic: function (event) {
                                if (event.type === "error")
                                    __classPrivateFieldSet(_this, _OwnedCodec_processError, event.message, "f");
                                if (event.type === "output" &&
                                    event.totalBytes >
                                        (event.stream === "stdout"
                                            ? webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.outputBytes
                                            : 1024 * 1024))
                                    __classPrivateFieldSet(_this, _OwnedCodec_oversized, true, "f");
                            },
                        }), "f");
                        return [2 /*return*/];
                }
            });
        });
    };
    OwnedCodec.prototype.collect = function () {
        return __awaiter(this, void 0, void 0, function () {
            var supervisor, snapshot;
            var _a, _b, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        supervisor = __classPrivateFieldGet(this, _OwnedCodec_supervisor, "f");
                        if (supervisor === undefined)
                            throw new Error("Codec process was not acquired");
                        _d.label = 1;
                    case 1: return [4 /*yield*/, supervisor.waitForOutputClose(50)];
                    case 2:
                        if (!!(_d.sent())) return [3 /*break*/, 3];
                        this.check();
                        return [3 /*break*/, 1];
                    case 3:
                        this.check();
                        snapshot = supervisor.snapshot();
                        // No partial codec result exists; a reached limit fails the whole trace.
                        if (snapshot.memoryLimitReached === true)
                            throw new analysisErrorCore_js_1.AnalysisResourceConstraintError(OPERATION, "memory", "Source-map codec reached its ".concat(exports.SOURCE_MAP_CODEC_MEMORY_LIMIT_BYTES === null ? "" : "".concat(String(exports.SOURCE_MAP_CODEC_MEMORY_LIMIT_BYTES), "-byte "), "process memory limit for ").concat(this.path, "; no partial evidence was returned."), {
                                codec_process_memory_limit_bytes: exports.SOURCE_MAP_CODEC_MEMORY_LIMIT_BYTES,
                            }, {
                                capturedOutput: {
                                    stdout: "",
                                    stderr: snapshot.stderr.text,
                                    truncated: (_a = snapshot.diagnosticTruncated) !== null && _a !== void 0 ? _a : false,
                                },
                            });
                        if (snapshot.exitCode !== 0 || snapshot.signal !== null)
                            throw new providerAdapterError_js_1.ProviderAdapterError(PROVIDER, OPERATION, {
                                diagnostics: {
                                    map_path: this.path,
                                    exit_code: (_b = snapshot.exitCode) !== null && _b !== void 0 ? _b : null,
                                    signal: (_c = snapshot.signal) !== null && _c !== void 0 ? _c : null,
                                    stderr: snapshot.stderr.text,
                                },
                            });
                        return [2 /*return*/, snapshot.stdout.text];
                }
            });
        });
    };
    OwnedCodec.prototype.check = function () {
        if (this.deadline.interruption === "cancelled")
            throw new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION);
        if (this.deadline.interruption === "timeout")
            throw new analysisErrorCore_js_1.AnalysisTimeoutError(OPERATION, webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.decodeTimeoutMs);
        if (__classPrivateFieldGet(this, _OwnedCodec_oversized, "f"))
            throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Codec output exceeds its complete-evidence or diagnostic budget.");
        if (__classPrivateFieldGet(this, _OwnedCodec_processError, "f") !== undefined)
            throw new providerAdapterError_js_1.ProviderAdapterError(PROVIDER, OPERATION, {
                diagnostics: { map_path: this.path, error_message: __classPrivateFieldGet(this, _OwnedCodec_processError, "f") },
            });
    };
    OwnedCodec.prototype.failure = function (cause) {
        if (this.deadline.interruption === "cancelled")
            return new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION);
        if (this.deadline.interruption === "timeout")
            return new analysisErrorCore_js_1.AnalysisTimeoutError(OPERATION, webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.decodeTimeoutMs);
        if (cause instanceof analysisErrorBase_js_1.AnalysisError)
            return cause;
        return cause instanceof PrivateRuntimeRootUnavailableError_js_1.PrivateRuntimeRootUnavailableError
            ? new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(PROVIDER, OPERATION, cause.message, { cause: cause, retryable: cause.retryable })
            : new providerAdapterError_js_1.ProviderAdapterError(PROVIDER, OPERATION, {
                cause: cause,
                diagnostics: { map_path: this.path, error_message: message(cause) },
            });
    };
    OwnedCodec.prototype.close = function (previousError) {
        return __awaiter(this, void 0, void 0, function () {
            var failures, processReleased, stopped, cause_3;
            var _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        failures = [];
                        processReleased = __classPrivateFieldGet(this, _OwnedCodec_supervisor, "f") === undefined;
                        if (!(__classPrivateFieldGet(this, _OwnedCodec_supervisor, "f") !== undefined)) return [3 /*break*/, 2];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _OwnedCodec_supervisor, "f").stop()];
                    case 1:
                        stopped = _c.sent();
                        if (stopped.status === "incomplete")
                            failures.push(stopped.reason);
                        else {
                            processReleased = true;
                            __classPrivateFieldSet(this, _OwnedCodec_supervisor, undefined, "f");
                        }
                        _c.label = 2;
                    case 2:
                        if (!(processReleased && __classPrivateFieldGet(this, _OwnedCodec_runtime, "f") !== undefined)) return [3 /*break*/, 6];
                        _c.label = 3;
                    case 3:
                        _c.trys.push([3, 5, , 6]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _OwnedCodec_runtime, "f").close()];
                    case 4:
                        _c.sent();
                        __classPrivateFieldSet(this, _OwnedCodec_runtime, undefined, "f");
                        return [3 /*break*/, 6];
                    case 5:
                        cause_3 = _c.sent();
                        failures.push(message(cause_3));
                        return [3 /*break*/, 6];
                    case 6: return [2 /*return*/, failures.length === 0
                            ? undefined
                            : new SourceMapCleanupFailure(this, __spreadArray([
                                __classPrivateFieldGet(this, _OwnedCodec_runId, "f")
                            ], (__classPrivateFieldGet(this, _OwnedCodec_runtime, "f") === undefined ? [] : [__classPrivateFieldGet(this, _OwnedCodec_runtime, "f").path]), true), {
                                map_path: this.path,
                                cleanup_failures: failures,
                                previous_error: previousError,
                                codec_pid: (_b = (_a = __classPrivateFieldGet(this, _OwnedCodec_supervisor, "f")) === null || _a === void 0 ? void 0 : _a.launch.process.pid) !== null && _b !== void 0 ? _b : null,
                            })];
                }
            });
        });
    };
    return OwnedCodec;
}());
_OwnedCodec_runId = new WeakMap(), _OwnedCodec_runtime = new WeakMap(), _OwnedCodec_supervisor = new WeakMap(), _OwnedCodec_oversized = new WeakMap(), _OwnedCodec_processError = new WeakMap();
var message = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
