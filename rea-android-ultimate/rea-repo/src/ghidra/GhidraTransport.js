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
Object.defineProperty(exports, "__esModule", { value: true });
exports.observeGhidraEndpoint = exports.createGhidraEndpoint = void 0;
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var zod_1 = require("zod");
var PrivateRuntimeRoot_js_1 = require("../process/PrivateRuntimeRoot.js");
var WindowsPrivateRuntime_js_1 = require("../windows/WindowsPrivateRuntime.js");
var result_js_1 = require("../domain/result.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var ArtifactFileOperation_js_1 = require("../artifacts/ArtifactFileOperation.js");
var readArtifactFileChunks_js_1 = require("../artifacts/readArtifactFileChunks.js");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var GhidraSessionError_js_1 = require("./GhidraSessionError.js");
/** Allocate an endpoint that fits the host's Unix sockaddr without moving the project. */
var createGhidraEndpoint = function (runtimeRoot, transport, platform) { return __awaiter(void 0, void 0, void 0, function () {
    var path, maximumPathBytes, socketRoot;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                path = (0, node_path_1.join)(runtimeRoot, transport === "unix-socket" ? "bridge.sock" : "bridge-endpoint.json");
                maximumPathBytes = platform === "darwin" ? 103 : 107;
                if (transport !== "unix-socket" ||
                    Buffer.byteLength(path, "utf8") <= maximumPathBytes)
                    return [2 /*return*/, { endpoint: { transport: transport, path: path } }];
                return [4 /*yield*/, PrivateRuntimeRoot_js_1.PrivateRuntimeRoot.create({
                        parent: "/tmp",
                        prefix: "rea-ghidra-socket-",
                        platform: platform,
                    })];
            case 1:
                socketRoot = _a.sent();
                return [2 /*return*/, {
                        endpoint: { transport: transport, path: (0, node_path_1.join)(socketRoot.path, "s") },
                        socketRoot: socketRoot,
                    }];
        }
    });
}); };
exports.createGhidraEndpoint = createGhidraEndpoint;
var tcpEndpointSchema = zod_1.z.strictObject({
    host: zod_1.z.literal("127.0.0.1"),
    port: zod_1.z.number().int().min(1).max(65535),
});
// ReaGhidraBridge.serveTcp publishes compact Gson JSON followed by one newline.
// Both fields are fixed ASCII, and the bound includes the longest legal port.
var MAX_TCP_ENDPOINT_BYTES = Buffer.byteLength(JSON.stringify({ host: "127.0.0.1", port: 65535 }) + "\n");
/** Observe one endpoint under the same file owner as its startup and finalization. */
var observeGhidraEndpoint = function (endpoint_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([endpoint_1], args_1, true), void 0, function (endpoint, options) {
        var resources, target, cause_1;
        var _a;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    resources = (_a = options.resourceScope) !== null && _a !== void 0 ? _a : new ArtifactResourceScope_js_1.ArtifactResourceScope();
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, resources.run(function () { return __awaiter(void 0, void 0, void 0, function () {
                            var encoded;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(options.signal);
                                        if (!(endpoint.transport === "unix-socket")) return [3 /*break*/, 2];
                                        return [4 /*yield*/, (0, promises_1.access)(endpoint.path)];
                                    case 1:
                                        _a.sent();
                                        (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(options.signal);
                                        return [2 /*return*/, { path: endpoint.path }];
                                    case 2:
                                        if (process.platform === "win32") {
                                            encoded = (0, WindowsPrivateRuntime_js_1.readWindowsPrivateRuntimeFile)(endpoint.path);
                                            (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(options.signal);
                                            return [2 /*return*/, parseTcpEndpoint(endpoint, encoded)];
                                        }
                                        return [2 /*return*/, (0, ArtifactFileOperation_js_1.withArtifactRegularFile)(endpoint.path, resources, options.signal, function (file) { return __awaiter(void 0, void 0, void 0, function () {
                                                var initial, input, chunks, _a, input_1, input_1_1, chunk, e_1_1, coverage, after, named;
                                                var _b, e_1, _c, _d;
                                                return __generator(this, function (_e) {
                                                    switch (_e.label) {
                                                        case 0: return [4 /*yield*/, file.stat({ bigint: true })];
                                                        case 1:
                                                            initial = _e.sent();
                                                            (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(options.signal);
                                                            if (initial.size > BigInt(MAX_TCP_ENDPOINT_BYTES))
                                                                throw endpointFailure(endpoint, "Ghidra TCP endpoint is invalid", new ArtifactReader_js_1.ArtifactReaderFailure("limit", "Ghidra endpoint record exceeds its compact publication bound (".concat(initial.size, " > ").concat(MAX_TCP_ENDPOINT_BYTES, " bytes)")));
                                                            input = (0, readArtifactFileChunks_js_1.readArtifactFileChunks)(file, {
                                                                end: initial.size,
                                                                signal: options.signal,
                                                            });
                                                            chunks = [];
                                                            _e.label = 2;
                                                        case 2:
                                                            _e.trys.push([2, 7, 8, 13]);
                                                            _a = true, input_1 = __asyncValues(input);
                                                            _e.label = 3;
                                                        case 3: return [4 /*yield*/, input_1.next()];
                                                        case 4:
                                                            if (!(input_1_1 = _e.sent(), _b = input_1_1.done, !_b)) return [3 /*break*/, 6];
                                                            _d = input_1_1.value;
                                                            _a = false;
                                                            chunk = _d;
                                                            chunks.push(Buffer.from(chunk));
                                                            _e.label = 5;
                                                        case 5:
                                                            _a = true;
                                                            return [3 /*break*/, 3];
                                                        case 6: return [3 /*break*/, 13];
                                                        case 7:
                                                            e_1_1 = _e.sent();
                                                            e_1 = { error: e_1_1 };
                                                            return [3 /*break*/, 13];
                                                        case 8:
                                                            _e.trys.push([8, , 11, 12]);
                                                            if (!(!_a && !_b && (_c = input_1.return))) return [3 /*break*/, 10];
                                                            return [4 /*yield*/, _c.call(input_1)];
                                                        case 9:
                                                            _e.sent();
                                                            _e.label = 10;
                                                        case 10: return [3 /*break*/, 12];
                                                        case 11:
                                                            if (e_1) throw e_1.error;
                                                            return [7 /*endfinally*/];
                                                        case 12: return [7 /*endfinally*/];
                                                        case 13:
                                                            coverage = input.readCoverage();
                                                            return [4 /*yield*/, file.stat({ bigint: true })];
                                                        case 14:
                                                            after = _e.sent();
                                                            return [4 /*yield*/, (0, promises_1.lstat)(endpoint.path, { bigint: true }).catch(function (cause) {
                                                                    throw endpointFailure(endpoint, "Ghidra TCP endpoint changed during observation", cause);
                                                                })];
                                                        case 15:
                                                            named = _e.sent();
                                                            if (coverage.kind !== "complete" ||
                                                                coverage.bytes !== initial.size ||
                                                                !(0, RegularFile_js_1.sameRegularFileState)(initial, after) ||
                                                                !(0, RegularFile_js_1.sameRegularFileState)(initial, named))
                                                                throw endpointFailure(endpoint, "Ghidra TCP endpoint changed during observation");
                                                            (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(options.signal);
                                                            return [2 /*return*/, parseTcpEndpoint(endpoint, Buffer.concat(chunks).toString("utf8"))];
                                                    }
                                                });
                                            }); })];
                                }
                            });
                        }); })];
                case 2:
                    target = _b.sent();
                    return [2 /*return*/, (0, result_js_1.ok)(target)];
                case 3:
                    cause_1 = _b.sent();
                    if (isMissing(cause_1) ||
                        (process.platform === "win32" && isWindowsEndpointWriterBusy(cause_1)))
                        return [2 /*return*/, (0, result_js_1.ok)(null)];
                    return [2 /*return*/, (0, result_js_1.err)(observationFailure(endpoint, cause_1))];
                case 4: return [2 /*return*/];
            }
        });
    });
};
exports.observeGhidraEndpoint = observeGhidraEndpoint;
var parseTcpEndpoint = function (endpoint, encoded) {
    try {
        return tcpEndpointSchema.parse(JSON.parse(encoded));
    }
    catch (cause) {
        throw endpointFailure(endpoint, "Ghidra TCP endpoint is invalid", cause);
    }
};
var observationFailure = function (endpoint, cause) {
    var primary = (0, ArtifactFileOperation_js_1.artifactFilePrimaryFailure)(cause);
    var failure = primary instanceof GhidraSessionError_js_1.GhidraSessionError
        ? primary
        : cause instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause.reason === "cancelled"
            ? (0, GhidraSessionError_js_1.bindGhidraSessionFailure)(function () { return ({
                transport: endpoint.transport,
                endpoint_path: endpoint.path,
            }); })("cancelled", "Ghidra endpoint observation was cancelled", cause, {
                cancellation: { reason: (0, ArtifactFileOperation_js_1.artifactFileCancellationCause)(cause) },
            })
            : endpointFailure(endpoint, "Ghidra endpoint observation failed", primary);
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause.cleanup !== undefined) {
        var cleanup = new providerCleanupError_js_1.ProviderCleanupError("ghidra", cause.cleanup.resources, {
            reason: "Ghidra endpoint descriptor cleanup remains incomplete",
        }, { cause: cause });
        (0, ArtifactFileOperation_js_1.bindArtifactFileCleanup)(cause, cleanup);
        failure = failure.withCleanupFailure(cleanup);
    }
    return failure;
};
var endpointFailure = function (endpoint, message, cause) {
    return (0, GhidraSessionError_js_1.bindGhidraSessionFailure)(function () { return ({
        transport: endpoint.transport,
        endpoint_path: endpoint.path,
    }); })("start", message, cause);
};
var isMissing = function (cause) {
    return cause instanceof Error && "code" in cause && cause.code === "ENOENT";
};
var isWindowsEndpointWriterBusy = function (cause) {
    return cause instanceof Error && "win32Code" in cause && cause.win32Code === 32;
};
