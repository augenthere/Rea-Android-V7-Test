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
var _SourceMapDecoder_instances, _SourceMapDecoder_tail, _SourceMapDecoder_closing, _SourceMapDecoder_closePromise, _SourceMapDecoder_pendingCleanup, _SourceMapDecoder_trace, _SourceMapDecoder_retryCleanup;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SourceMapDecoder = void 0;
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var artifactOperationError_js_1 = require("../../domain/artifactOperationError.js");
var result_js_1 = require("../../domain/result.js");
var runtimeVersion_js_1 = require("../../domain/runtimeVersion.js");
var webSourceLocation_js_1 = require("../../domain/webSourceLocation.js");
var SourceMapCodecProtocol_js_1 = require("./SourceMapCodecProtocol.js");
var SourceMapCommand_js_1 = require("./SourceMapCommand.js");
var providerCleanupError_js_1 = require("../../domain/providerCleanupError.js");
var jsonSerialization_js_1 = require("../../domain/jsonSerialization.js");
var OPERATION = "trace_web_source_location";
/** Integrate the pinned upstream codec through an independently bounded owned process. */
var SourceMapDecoder = /** @class */ (function () {
    function SourceMapDecoder(dependencies) {
        if (dependencies === void 0) { dependencies = {}; }
        _SourceMapDecoder_instances.add(this);
        this.dependencies = dependencies;
        _SourceMapDecoder_tail.set(this, Promise.resolve());
        _SourceMapDecoder_closing.set(this, false);
        _SourceMapDecoder_closePromise.set(this, void 0);
        _SourceMapDecoder_pendingCleanup.set(this, void 0);
    }
    /** Return complete point evidence after process and private-root cleanup. */
    SourceMapDecoder.prototype.trace = function (input, options) {
        var _this = this;
        if (__classPrivateFieldGet(this, _SourceMapDecoder_closing, "f"))
            return Promise.resolve((0, result_js_1.err)(new providerCleanupError_js_1.ProviderCleanupError("source-map-decoder", [], { reason: "Provider is closing" }, { operation: OPERATION })));
        var operation = __classPrivateFieldGet(this, _SourceMapDecoder_tail, "f").then(function () {
            return __classPrivateFieldGet(_this, _SourceMapDecoder_closing, "f")
                ? (0, result_js_1.err)(new providerCleanupError_js_1.ProviderCleanupError("source-map-decoder", [], { reason: "Provider is closing" }, { operation: OPERATION }))
                : __classPrivateFieldGet(_this, _SourceMapDecoder_instances, "m", _SourceMapDecoder_trace).call(_this, input, options);
        });
        __classPrivateFieldSet(this, _SourceMapDecoder_tail, operation.then(function () { return undefined; }, function () { return undefined; }), "f");
        return operation;
    };
    SourceMapDecoder.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            var _a;
            return __generator(this, function (_b) {
                __classPrivateFieldSet(this, _SourceMapDecoder_closing, true, "f");
                __classPrivateFieldSet(this, _SourceMapDecoder_closePromise, (_a = __classPrivateFieldGet(this, _SourceMapDecoder_closePromise, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _SourceMapDecoder_tail, "f")
                    .then(function () { return __awaiter(_this, void 0, void 0, function () {
                    var failure;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _SourceMapDecoder_instances, "m", _SourceMapDecoder_retryCleanup).call(this)];
                            case 1:
                                failure = _a.sent();
                                if (failure !== undefined)
                                    throw failure;
                                return [2 /*return*/];
                        }
                    });
                }); })
                    .catch(function (cause) {
                    __classPrivateFieldSet(_this, _SourceMapDecoder_closePromise, undefined, "f");
                    throw cause;
                }), "f");
                return [2 /*return*/, __classPrivateFieldGet(this, _SourceMapDecoder_closePromise, "f")];
            });
        });
    };
    return SourceMapDecoder;
}());
exports.SourceMapDecoder = SourceMapDecoder;
_SourceMapDecoder_tail = new WeakMap(), _SourceMapDecoder_closing = new WeakMap(), _SourceMapDecoder_closePromise = new WeakMap(), _SourceMapDecoder_pendingCleanup = new WeakMap(), _SourceMapDecoder_instances = new WeakSet(), _SourceMapDecoder_trace = function _SourceMapDecoder_trace(input, options) {
    return __awaiter(this, void 0, void 0, function () {
        var cleanupFailure, request, capacityFailure, encoded, encodedBytes, _i, _a, part, bytes, serialized, response, value, reply, runtimeFailure;
        var _b, _c, _d;
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _SourceMapDecoder_instances, "m", _SourceMapDecoder_retryCleanup).call(this)];
                case 1:
                    cleanupFailure = _e.sent();
                    if (cleanupFailure !== undefined)
                        return [2 /*return*/, (0, result_js_1.err)(cleanupFailure)];
                    if ((_b = options === null || options === void 0 ? void 0 : options.signal) === null || _b === void 0 ? void 0 : _b.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION))];
                    request = SourceMapCodecProtocol_js_1.sourceMapCodecInputSchema.safeParse({
                        text: input.text,
                        url: input.url,
                        position: input.position,
                    });
                    if (!request.success)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(OPERATION, { cause: request.error }))];
                    capacityFailure = function () {
                        return new artifactOperationError_js_1.ArtifactOperationError(OPERATION, "limit", undefined, "".concat(input.path, ": Source-map input exceeds the 4 MiB map or 32 MiB encoded request budget."));
                    };
                    if (Buffer.byteLength(input.text) > webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.mapBytes)
                        return [2 /*return*/, (0, result_js_1.err)(capacityFailure())];
                    encoded = [];
                    encodedBytes = 0;
                    for (_i = 0, _a = (0, jsonSerialization_js_1.jsonParts)(request.data); _i < _a.length; _i++) {
                        part = _a[_i];
                        bytes = Buffer.byteLength(part);
                        if (bytes > webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.outputBytes - encodedBytes)
                            return [2 /*return*/, (0, result_js_1.err)(capacityFailure())];
                        encoded.push(part);
                        encodedBytes += bytes;
                    }
                    if ((_c = options === null || options === void 0 ? void 0 : options.signal) === null || _c === void 0 ? void 0 : _c.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION))];
                    serialized = encoded.join("");
                    return [4 /*yield*/, (0, SourceMapCommand_js_1.runSourceMapCommand)(serialized, input.path, options, this.dependencies)];
                case 2:
                    response = _e.sent();
                    if (!response.ok) {
                        if (response.error instanceof SourceMapCommand_js_1.SourceMapCleanupFailure)
                            __classPrivateFieldSet(this, _SourceMapDecoder_pendingCleanup, response.error.cleanupOwner, "f");
                        return [2 /*return*/, response];
                    }
                    try {
                        value = JSON.parse(response.value);
                    }
                    catch (cause) {
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Malformed codec JSON reply: ".concat(cause instanceof Error ? cause.message : String(cause))))];
                    }
                    reply = SourceMapCodecProtocol_js_1.sourceMapCodecReplySchema.safeParse(value);
                    if (!reply.success)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Malformed codec reply: ".concat(reply.error.message)))];
                    if ((_d = options === null || options === void 0 ? void 0 : options.signal) === null || _d === void 0 ? void 0 : _d.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION))];
                    if (reply.data.state === "failure")
                        return [2 /*return*/, codecFailure(input.path, reply.data.reason, reply.data.message)];
                    runtimeFailure = codecRuntimeFailure(reply.data.report.runtime);
                    return [2 /*return*/, runtimeFailure === undefined
                            ? (0, result_js_1.ok)(reply.data.report)
                            : (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, runtimeFailure))];
            }
        });
    });
}, _SourceMapDecoder_retryCleanup = function _SourceMapDecoder_retryCleanup() {
    return __awaiter(this, void 0, void 0, function () {
        var pending, failure;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    pending = __classPrivateFieldGet(this, _SourceMapDecoder_pendingCleanup, "f");
                    if (pending === undefined)
                        return [2 /*return*/, undefined];
                    return [4 /*yield*/, pending.close(null)];
                case 1:
                    failure = _a.sent();
                    if (failure !== undefined)
                        return [2 /*return*/, failure];
                    __classPrivateFieldSet(this, _SourceMapDecoder_pendingCleanup, undefined, "f");
                    return [2 /*return*/, undefined];
            }
        });
    });
};
/**
 * The codec runs on this process's executable. Only a V8 report carries a heap
 * limit; a Bun report must name the process limit its launcher enforced.
 */
var codecRuntimeFailure = function (runtime) {
    if (runtime.id !==
        ((0, runtimeVersion_js_1.javaScriptRuntime)(process.versions).id === "bun" ? "bun" : "node-v8"))
        return "Codec reported runtime ".concat(runtime.id, ", not the runtime that launched it.");
    if (runtime.id === "node-v8" &&
        runtime.v8_heap_limit_bytes > 256 * 1024 * 1024)
        return "Codec reported a V8 heap limit exceeding its independent process budget.";
    if (runtime.id === "bun" &&
        runtime.process_memory_limit_bytes !== SourceMapCommand_js_1.SOURCE_MAP_CODEC_MEMORY_LIMIT_BYTES)
        return "Codec reported a process memory limit other than the one its launcher enforced.";
    return undefined;
};
var codecFailure = function (path, reason, detail) {
    return (0, result_js_1.err)(reason === "limit"
        ? new artifactOperationError_js_1.ArtifactOperationError(OPERATION, "limit", undefined, "".concat(path, ": ").concat(detail))
        : reason === "unsupported"
            ? new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("source-map-decoder", OPERATION, "unsupported_source_map_profile", { userMessage: "".concat(path, ": ").concat(detail) })
            : new analysisErrorCore_js_1.AnalysisInputError(OPERATION, undefined, [
                {
                    path: ["source_map", "path"],
                    reason: "invalid_format",
                    message: "".concat(path, ": ").concat(detail),
                },
            ]));
};
