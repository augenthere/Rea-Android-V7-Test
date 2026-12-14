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
var _HistoricalCaptureDecoder_resources;
Object.defineProperty(exports, "__esModule", { value: true });
exports.HistoricalCaptureDecoder = void 0;
var CaptureFailures_js_1 = require("./CaptureFailures.js");
var CaptureRelease_js_1 = require("./CaptureRelease.js");
var analysisErrorProjection_js_1 = require("../../domain/analysisErrorProjection.js");
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var zod_1 = require("zod");
var readStableArtifact_js_1 = require("../../artifacts/readStableArtifact.js");
var ArtifactReader_js_1 = require("../../artifacts/ArtifactReader.js");
var ArtifactResourceScope_js_1 = require("../../artifacts/ArtifactResourceScope.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../../domain/providerCleanupError.js");
var analysisErrorCleanup_js_1 = require("../../domain/analysisErrorCleanup.js");
var result_js_1 = require("../../domain/result.js");
var webNetworkCapture_js_1 = require("../../domain/webNetworkCapture.js");
var OwnedCommand_js_1 = require("../../process/OwnedCommand.js");
var PrivateRuntimeRoot_js_1 = require("../../process/PrivateRuntimeRoot.js");
var explicitSensitiveFailure_js_1 = require("../../domain/explicitSensitiveFailure.js");
var OPERATION = "inspect_web_network_capture";
var replySchema = zod_1.z.discriminatedUnion("ok", [
    zod_1.z.strictObject({
        ok: zod_1.z.literal(true),
        value: webNetworkCapture_js_1.webNetworkCapturePayloadSchema,
    }),
    zod_1.z.strictObject({
        ok: zod_1.z.literal(false),
        reason: zod_1.z.enum([
            "format",
            "unsupported",
            "input-limit",
            "expanded-limit",
            "resource-limit",
            "decoder",
            "limit",
        ]),
        message: zod_1.z.string(),
        pointer: zod_1.z.string(),
    }),
]);
/** One owned snapshot/process/root lifecycle for replaceable historical format decoders. */
var HistoricalCaptureDecoder = /** @class */ (function () {
    function HistoricalCaptureDecoder(adapters, environment, createRuntime, resources) {
        if (createRuntime === void 0) { createRuntime = function () { return PrivateRuntimeRoot_js_1.PrivateRuntimeRoot.create({ prefix: "rea-web-capture-" }); }; }
        if (resources === void 0) { resources = new ArtifactResourceScope_js_1.ArtifactResourceScope(); }
        this.adapters = adapters;
        this.environment = environment;
        this.createRuntime = createRuntime;
        _HistoricalCaptureDecoder_resources.set(this, void 0);
        __classPrivateFieldSet(this, _HistoricalCaptureDecoder_resources, resources, "f");
    }
    /** Retry retained readers and private roots at service shutdown. */
    HistoricalCaptureDecoder.prototype.close = function () {
        return __classPrivateFieldGet(this, _HistoricalCaptureDecoder_resources, "f").close();
    };
    /** Snapshot the selected artifact, decode it offline, and release private credentials and processes. */
    HistoricalCaptureDecoder.prototype.inspect = function (input, options) {
        return __awaiter(this, void 0, void 0, function () {
            var cause_1, error;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _HistoricalCaptureDecoder_resources, "f").run(function () {
                                return _this.inspectAdmitted(input, options);
                            })];
                    case 1: return [2 /*return*/, _a.sent()];
                    case 2:
                        cause_1 = _a.sent();
                        error = (0, CaptureFailures_js_1.historicalCaptureFailure)(input, cause_1, "capture-read", options);
                        return [2 /*return*/, (0, result_js_1.err)((0, explicitSensitiveFailure_js_1.redactExplicitFailure)(this.withReaderCleanup(error, cause_1), input.sensitive_values))];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    HistoricalCaptureDecoder.prototype.inspectAdmitted = function (input, options) {
        return __awaiter(this, void 0, void 0, function () {
            var runtime, result, phase, adapter, snapshot, snapshotPath, requestPath, replyPath, command, environment, completed, reply, replyFile, cause_2, common, cause_3, error, cleanup;
            var _a, _b, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        phase = "capture-read";
                        _d.label = 1;
                    case 1:
                        _d.trys.push([1, 12, , 13]);
                        adapter = this.adapters.find(function (candidate) { return candidate.format === input.format; });
                        if (adapter === undefined)
                            throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(input.format, OPERATION, "No adapter is configured for the selected capture format.");
                        return [4 /*yield*/, (0, readStableArtifact_js_1.readStableArtifact)(input.capture_path, webNetworkCapture_js_1.WEB_NETWORK_CAPTURE_LIMITS.inputBytes, options === null || options === void 0 ? void 0 : options.signal, undefined, __classPrivateFieldGet(this, _HistoricalCaptureDecoder_resources, "f"))];
                    case 2:
                        snapshot = _d.sent();
                        phase = "decoder";
                        return [4 /*yield*/, this.createRuntime()];
                    case 3:
                        runtime = _d.sent();
                        snapshotPath = (0, node_path_1.join)(runtime.path, "capture.snapshot");
                        requestPath = (0, node_path_1.join)(runtime.path, "request.json");
                        replyPath = (0, node_path_1.join)(runtime.path, "reply.json");
                        return [4 /*yield*/, (0, promises_1.writeFile)(snapshotPath, snapshot.bytes, __assign({ mode: 384, flag: "wx" }, ((options === null || options === void 0 ? void 0 : options.signal) === undefined ? {} : { signal: options.signal })))];
                    case 4:
                        _d.sent();
                        return [4 /*yield*/, (0, promises_1.writeFile)(requestPath, JSON.stringify({
                                snapshot_path: snapshotPath,
                                reply_path: replyPath,
                                sensitive_values: input.sensitive_values,
                            }), { mode: 384, flag: "wx" })];
                    case 5:
                        _d.sent();
                        return [4 /*yield*/, adapter.command(requestPath, runtime.path)];
                    case 6:
                        command = _d.sent();
                        environment = __assign(__assign({}, this.environment), { UV_THREADPOOL_SIZE: "1" });
                        delete environment.NODE_OPTIONS;
                        return [4 /*yield*/, (0, OwnedCommand_js_1.runOwnedCommand)(__assign(__assign({}, command), { runId: "rea-web-capture-".concat((0, node_crypto_1.randomUUID)()), cwd: runtime.path, hostEnvironment: environment }), {
                                timeoutMs: webNetworkCapture_js_1.WEB_NETWORK_CAPTURE_LIMITS.timeoutMs,
                                diagnosticBytes: 1024 * 1024,
                            }, (options === null || options === void 0 ? void 0 : options.signal) === undefined ? {} : { signal: options.signal })];
                    case 7:
                        completed = _d.sent();
                        // A decoder that survived a failed allocation may still reply; its
                        // reply is not trusted as complete once the limit was reached.
                        if (completed.memoryLimitReached === true)
                            throw (0, CaptureFailures_js_1.captureMemoryFailure)(input, CaptureFailures_js_1.CAPTURE_PROCESS_MEMORY_LIMIT_REASON);
                        reply = void 0;
                        _d.label = 8;
                    case 8:
                        _d.trys.push([8, 10, , 11]);
                        return [4 /*yield*/, (0, readStableArtifact_js_1.readStableArtifact)(replyPath, webNetworkCapture_js_1.WEB_NETWORK_CAPTURE_LIMITS.outputBytes, options === null || options === void 0 ? void 0 : options.signal, undefined, __classPrivateFieldGet(this, _HistoricalCaptureDecoder_resources, "f"))];
                    case 9:
                        replyFile = _d.sent();
                        reply = replySchema.parse(JSON.parse(replyFile.bytes.toString("utf8")));
                        return [3 /*break*/, 11];
                    case 10:
                        cause_2 = _d.sent();
                        if (cause_2 instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
                            cause_2.cleanup !== undefined)
                            throw cause_2;
                        if ((_a = options === null || options === void 0 ? void 0 : options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                            throw new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION);
                        throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Owned capture decoder reply failed for ".concat(input.capture_path, ": ").concat(replyFailureReason(cause_2)), { cause: cause_2 });
                    case 11:
                        if (!reply.ok) {
                            if (reply.reason === "format")
                                throw new analysisErrorCore_js_1.AnalysisInputError(OPERATION, undefined, [
                                    {
                                        path: ["capture_path", reply.pointer],
                                        reason: "invalid_format",
                                        message: reply.message,
                                    },
                                ]);
                            if (reply.reason === "input-limit")
                                throw new analysisErrorCore_js_1.AnalysisInputError(OPERATION, undefined, [
                                    {
                                        path: ["capture_path", reply.pointer],
                                        reason: "out_of_range",
                                        message: reply.message,
                                        expected: {
                                            maximum_capture_nesting: webNetworkCapture_js_1.WEB_NETWORK_CAPTURE_LIMITS.depth,
                                        },
                                    },
                                ]);
                            if (reply.reason === "expanded-limit")
                                throw new analysisErrorCore_js_1.AnalysisInputError(OPERATION, undefined, [
                                    {
                                        path: ["capture_path", reply.pointer],
                                        reason: "out_of_range",
                                        message: reply.message,
                                        expected: {
                                            maximum_expanded_capture_bytes: webNetworkCapture_js_1.WEB_NETWORK_CAPTURE_LIMITS.inputBytes,
                                        },
                                    },
                                ]);
                            if (reply.reason === "resource-limit")
                                throw (0, CaptureFailures_js_1.captureMemoryFailure)(input, reply.message);
                            if (reply.reason === "decoder")
                                throw new providerAdapterError_js_1.ProviderAdapterError(input.format, OPERATION, {
                                    diagnostics: {
                                        phase: "decoder",
                                        failure_kind: reply.reason,
                                        reason: reply.message,
                                        pointer: reply.pointer,
                                    },
                                });
                            if (reply.reason === "unsupported")
                                throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(input.format, OPERATION, reply.message);
                            throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, reply.message);
                        }
                        if (reply.value.decoder.id !== adapter.identity.id ||
                            reply.value.decoder.name !== adapter.identity.name ||
                            reply.value.decoder.version !== adapter.identity.version)
                            throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Capture decoder changed the selected upstream profile identity.");
                        common = {
                            artifact: {
                                path: input.capture_path,
                                sha256: snapshot.sha256,
                                bytes: snapshot.bytes.length,
                            },
                            runtime_attribution: "unknown",
                            limitations: __spreadArray(__spreadArray([], ((_b = adapter.limitations) !== null && _b !== void 0 ? _b : []), true), [
                                "This is retained producer evidence, without live browser transaction IDs, scenario provenance, execution attribution or deployment authenticity. Recorded URLs are never fetched.",
                                "Every record is decoded before selection; no partial success is returned on malformed input or a resource limit.",
                                "Known authentication headers/cookies and explicitly marked literal values are excluded. Unknown extension names do not establish sensitivity.",
                                "A 32 MiB input, 96 MiB reply and 64-level nesting budget bound complete evidence. ".concat(nodeMemoryLimitation(), "; mitmproxy decoding uses a 768 MiB Linux address-space limit. Each owned command has a 30-second deadline with independent cleanup."),
                            ], false),
                        };
                        if (input.format === "qlog") {
                            if (!("qlog" in reply.value))
                                throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Capture decoder omitted qlog transport facts.");
                            result = (0, result_js_1.ok)(__assign(__assign(__assign({}, reply.value), common), { format: "qlog" }));
                        }
                        else {
                            if ("qlog" in reply.value)
                                throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Capture decoder supplied inapplicable qlog transport facts.");
                            result = (0, result_js_1.ok)(__assign(__assign(__assign({}, reply.value), common), { format: input.format }));
                        }
                        return [3 /*break*/, 13];
                    case 12:
                        cause_3 = _d.sent();
                        error = (0, CaptureFailures_js_1.historicalCaptureFailure)(input, cause_3, phase, options);
                        result = (0, result_js_1.err)((0, explicitSensitiveFailure_js_1.redactExplicitFailure)(this.withReaderCleanup(error, cause_3), input.sensitive_values));
                        return [3 /*break*/, 13];
                    case 13:
                        if (!(runtime !== undefined)) return [3 /*break*/, 15];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _HistoricalCaptureDecoder_resources, "f").release({
                                kind: "private-runtime-root",
                                resource: runtime.path,
                                root: runtime,
                            })];
                    case 14:
                        cleanup = _d.sent();
                        if (cleanup.kind === "failed") {
                            return [2 /*return*/, (0, result_js_1.err)((0, explicitSensitiveFailure_js_1.redactExplicitFailure)(new providerCleanupError_js_1.ProviderCleanupError(input.format, [runtime.path], {
                                    capture_path: input.capture_path,
                                    previous_error: result.ok
                                        ? null
                                        : (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error),
                                    reason: cleanup.cause instanceof Error
                                        ? cleanup.cause.message
                                        : String(cleanup.cause),
                                }, { operation: OPERATION, cause: cleanup.cause }), input.sensitive_values))];
                        }
                        _d.label = 15;
                    case 15: return [2 /*return*/, result.ok && ((_c = options === null || options === void 0 ? void 0 : options.signal) === null || _c === void 0 ? void 0 : _c.aborted)
                            ? (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION))
                            : result];
                }
            });
        });
    };
    HistoricalCaptureDecoder.prototype.withReaderCleanup = function (primary, cause) {
        if (!(cause instanceof ArtifactReader_js_1.ArtifactReaderFailure) ||
            cause.cleanup === undefined)
            return primary;
        if (cause.reason === "unavailable")
            return new providerCleanupError_js_1.ProviderCleanupError("web-network-capture", cause.cleanup.resources, { reason: cause.cleanup.reason }, { operation: OPERATION, cause: cause });
        var cleanup = new providerCleanupError_js_1.ProviderCleanupError("web-network-capture", cause.cleanup.resources, {
            reason: cause.cleanup.reason,
            previous_error: (0, analysisErrorProjection_js_1.projectAnalysisError)(primary),
        }, { operation: OPERATION, cause: cause });
        return (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(primary, cleanup, OPERATION);
    };
    return HistoricalCaptureDecoder;
}());
exports.HistoricalCaptureDecoder = HistoricalCaptureDecoder;
_HistoricalCaptureDecoder_resources = new WeakMap();
/** The Node capture decoder runs on this executable; only Node.js enforces its V8 heap flags. */
var nodeMemoryLimitation = function () {
    if (CaptureRelease_js_1.NODE_CAPTURE_HEAP_ENFORCED)
        return "HAR/SAZ/qlog use a ".concat(String(CaptureRelease_js_1.NODE_CAPTURE_HEAP_LIMITS.oldGenerationMiB), " MiB Node old-generation heap");
    return CaptureRelease_js_1.NODE_CAPTURE_PROCESS_MEMORY_LIMIT_BYTES === null
        ? "HAR/SAZ/qlog run on Bun, which does not enforce REA's V8 heap flags"
        : "HAR/SAZ/qlog run on Bun, which does not enforce REA's V8 heap flags, under a ".concat(String(CaptureRelease_js_1.NODE_CAPTURE_PROCESS_MEMORY_LIMIT_BYTES), "-byte Windows Job Object commit limit");
};
var replyFailureReason = function (cause) {
    var _a, _b;
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure)
        return cause.message;
    if (cause instanceof zod_1.z.ZodError)
        return "Reply violates its schema at ".concat((_b = (_a = cause.issues[0]) === null || _a === void 0 ? void 0 : _a.path.map(String).join(".")) !== null && _b !== void 0 ? _b : "root", ".");
    if (cause instanceof SyntaxError)
        return "Reply is malformed JSON.";
    if (cause instanceof Error && "code" in cause)
        return "Reply file could not be read (".concat(String(cause.code), ").");
    return "Reply could not be validated.";
};
