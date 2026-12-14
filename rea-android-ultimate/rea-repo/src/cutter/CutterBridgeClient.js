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
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
};
var _CutterBridgeResponseFrames_instances, _CutterBridgeResponseFrames_parts, _CutterBridgeResponseFrames_page, _CutterBridgeResponseFrames_pageLength, _CutterBridgeResponseFrames_contentBytes, _CutterBridgeResponseFrames_framesRead, _CutterBridgeResponseFrames_append, _CutterBridgeResponseFrames_reset, _CutterBridgeClient_instances, _CutterBridgeClient_directory, _CutterBridgeClient_descriptorResources, _CutterBridgeClient_platform, _CutterBridgeClient_windowsPrivateReader, _CutterBridgeClient_pendingAcknowledgements, _CutterBridgeClient_readCommandStatus, _CutterBridgeClient_recoverCompletedCommands, _CutterBridgeClient_acknowledgeCompletion, _CutterBridgeClient_retryPendingAcknowledgements, _CutterBridgeClient_find, _CutterBridgeClient_readDescriptors, _CutterBridgeClient_loadDescriptors, _CutterBridgeClient_request;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CutterBridgeClient = exports.CUTTER_PROVIDER_IDENTITY = void 0;
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var ArtifactFileOperation_js_1 = require("../artifacts/ArtifactFileOperation.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var node_crypto_1 = require("node:crypto");
var node_crypto_2 = require("node:crypto");
var node_net_1 = require("node:net");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var zod_1 = require("zod");
var analysisErrorCore_js_2 = require("../domain/analysisErrorCore.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var result_js_1 = require("../domain/result.js");
var WindowsNativeLoader_js_1 = require("../windows/WindowsNativeLoader.js");
var BoundedFileBytes_js_1 = require("../process/BoundedFileBytes.js");
var homeDirectory_js_1 = require("../config/homeDirectory.js");
var descriptorSchema = zod_1.z.object({
    session_id: zod_1.z.string().uuid(),
    pid: zod_1.z.number().int().positive(),
    host: zod_1.z.literal("127.0.0.1"),
    port: zod_1.z.number().int().min(1).max(65535),
    token: zod_1.z.string().min(20),
    document_generation: zod_1.z.number().int().nonnegative(),
    current_file: zod_1.z.string().nullable(),
    cutter_version: zod_1.z.string().nullable(),
    identity_status: zod_1.z.literal("partial"),
});
exports.CUTTER_PROVIDER_IDENTITY = {
    id: "cutter.python-plugin",
    name: "Cutter Python plugin",
    version: null,
};
var responseSchema = zod_1.z.object({
    ok: zod_1.z.boolean(),
    session_id: zod_1.z.string().uuid().optional(),
    output: zod_1.z.unknown().optional(),
    current_file: zod_1.z.string().nullable().optional(),
    cutter_version: zod_1.z.string().nullable().optional(),
    document_generation: zod_1.z.number().int().nonnegative().optional(),
    identity_status: zod_1.z.literal("partial").optional(),
    error: zod_1.z.string().optional(),
    message: zod_1.z.string().optional(),
    execution_state: zod_1.z
        .enum(["not_started", "running", "complete", "failed", "unknown"])
        .optional(),
    output_truncated: zod_1.z.boolean().optional(),
    completed_commands: zod_1.z
        .array(zod_1.z.object({
        request_id: zod_1.z.string().uuid(),
        execution_state: zod_1.z.enum(["not_started", "complete", "failed"]),
    }))
        .max(64)
        .optional(),
    completed_connection: zod_1.z
        .string()
        .regex(/^[0-9a-f]{16}$/)
        .optional(),
});
var acknowledgementSchema = zod_1.z.object({
    ok: zod_1.z.literal(true),
    acknowledged: zod_1.z.boolean(),
});
var MAX_DESCRIPTOR_BYTES = 64 * 1024;
var MAX_FRAME_BYTES = 16 * 1024 * 1024;
var FRAME_PAGE_BYTES = 64 * 1024;
// Bound admitted descriptor input bytes and concurrent file/socket handles.
var MAX_DESCRIPTOR_CANDIDATES = MAX_FRAME_BYTES / MAX_DESCRIPTOR_BYTES;
var DISCOVERY_CONCURRENCY = 8;
var serializeRequest = function (descriptor, request) {
    var requestBytes = JSON.stringify(__assign(__assign({}, request), { session_id: descriptor.session_id }));
    var frameBytes = Buffer.byteLength(JSON.stringify({ request: "", proof: "0".repeat(64) })) +
        Buffer.byteLength(requestBytes);
    for (var _i = 0, requestBytes_1 = requestBytes; _i < requestBytes_1.length; _i++) {
        var character = requestBytes_1[_i];
        if (character === '"' || character === "\\")
            frameBytes += 1;
    }
    if (frameBytes > MAX_FRAME_BYTES)
        throw new analysisErrorCore_js_2.AnalysisResourceConstraintError("cutter_command", "transport", "Cutter request exceeds its authenticated frame limit; no command was sent.", { frame_bytes: frameBytes, max_frame_bytes: MAX_FRAME_BYTES });
    return requestBytes;
};
var CutterBridgeResponseFrames = /** @class */ (function () {
    function CutterBridgeResponseFrames() {
        _CutterBridgeResponseFrames_instances.add(this);
        _CutterBridgeResponseFrames_parts.set(this, []);
        _CutterBridgeResponseFrames_page.set(this, Buffer.allocUnsafe(FRAME_PAGE_BYTES));
        _CutterBridgeResponseFrames_pageLength.set(this, 0);
        _CutterBridgeResponseFrames_contentBytes.set(this, 0);
        _CutterBridgeResponseFrames_framesRead.set(this, 0);
    }
    CutterBridgeResponseFrames.prototype.push = function (chunk, onFrame) {
        var _a, _b;
        var offset = 0;
        while (offset < chunk.length) {
            var delimiter = chunk.indexOf(0x0a, offset);
            var end = delimiter < 0 ? chunk.length : delimiter;
            var segment = chunk.subarray(offset, end);
            if (__classPrivateFieldGet(this, _CutterBridgeResponseFrames_contentBytes, "f") + segment.length + (delimiter < 0 ? 1 : 0) >
                MAX_FRAME_BYTES)
                throw new Error("Cutter bridge response exceeded its framed transport limit");
            __classPrivateFieldGet(this, _CutterBridgeResponseFrames_instances, "m", _CutterBridgeResponseFrames_append).call(this, segment);
            if (delimiter < 0)
                return;
            if (__classPrivateFieldSet(this, _CutterBridgeResponseFrames_contentBytes, (_a = __classPrivateFieldGet(this, _CutterBridgeResponseFrames_contentBytes, "f"), ++_a), "f") > MAX_FRAME_BYTES)
                throw new Error("Cutter bridge response exceeded its framed transport limit");
            if (__classPrivateFieldGet(this, _CutterBridgeResponseFrames_pageLength, "f") > 0)
                __classPrivateFieldGet(this, _CutterBridgeResponseFrames_parts, "f").push(__classPrivateFieldGet(this, _CutterBridgeResponseFrames_page, "f").subarray(0, __classPrivateFieldGet(this, _CutterBridgeResponseFrames_pageLength, "f")));
            var line = Buffer.concat(__classPrivateFieldGet(this, _CutterBridgeResponseFrames_parts, "f"), __classPrivateFieldGet(this, _CutterBridgeResponseFrames_contentBytes, "f") - 1);
            __classPrivateFieldGet(this, _CutterBridgeResponseFrames_instances, "m", _CutterBridgeResponseFrames_reset).call(this);
            if (__classPrivateFieldSet(this, _CutterBridgeResponseFrames_framesRead, (_b = __classPrivateFieldGet(this, _CutterBridgeResponseFrames_framesRead, "f"), ++_b), "f") > 2)
                throw new Error("Cutter bridge sent more than two protocol frames");
            offset = delimiter + 1;
            if (!onFrame(line))
                return;
        }
    };
    return CutterBridgeResponseFrames;
}());
_CutterBridgeResponseFrames_parts = new WeakMap(), _CutterBridgeResponseFrames_page = new WeakMap(), _CutterBridgeResponseFrames_pageLength = new WeakMap(), _CutterBridgeResponseFrames_contentBytes = new WeakMap(), _CutterBridgeResponseFrames_framesRead = new WeakMap(), _CutterBridgeResponseFrames_instances = new WeakSet(), _CutterBridgeResponseFrames_append = function _CutterBridgeResponseFrames_append(segment) {
    var copied = 0;
    while (copied < segment.length) {
        var length_1 = Math.min(segment.length - copied, FRAME_PAGE_BYTES - __classPrivateFieldGet(this, _CutterBridgeResponseFrames_pageLength, "f"));
        segment.copy(__classPrivateFieldGet(this, _CutterBridgeResponseFrames_page, "f"), __classPrivateFieldGet(this, _CutterBridgeResponseFrames_pageLength, "f"), copied, copied + length_1);
        __classPrivateFieldSet(this, _CutterBridgeResponseFrames_pageLength, __classPrivateFieldGet(this, _CutterBridgeResponseFrames_pageLength, "f") + length_1, "f");
        __classPrivateFieldSet(this, _CutterBridgeResponseFrames_contentBytes, __classPrivateFieldGet(this, _CutterBridgeResponseFrames_contentBytes, "f") + length_1, "f");
        copied += length_1;
        if (__classPrivateFieldGet(this, _CutterBridgeResponseFrames_pageLength, "f") === FRAME_PAGE_BYTES) {
            __classPrivateFieldGet(this, _CutterBridgeResponseFrames_parts, "f").push(__classPrivateFieldGet(this, _CutterBridgeResponseFrames_page, "f"));
            __classPrivateFieldSet(this, _CutterBridgeResponseFrames_page, Buffer.allocUnsafe(FRAME_PAGE_BYTES), "f");
            __classPrivateFieldSet(this, _CutterBridgeResponseFrames_pageLength, 0, "f");
        }
    }
}, _CutterBridgeResponseFrames_reset = function _CutterBridgeResponseFrames_reset() {
    __classPrivateFieldSet(this, _CutterBridgeResponseFrames_parts, [], "f");
    __classPrivateFieldSet(this, _CutterBridgeResponseFrames_page, Buffer.allocUnsafe(FRAME_PAGE_BYTES), "f");
    __classPrivateFieldSet(this, _CutterBridgeResponseFrames_pageLength, 0, "f");
    __classPrivateFieldSet(this, _CutterBridgeResponseFrames_contentBytes, 0, "f");
};
var assertCommandActive = function (signal) {
    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
        throw new analysisErrorCore_js_1.AnalysisCancelledError("cutter_command", {
            cause: signal.reason,
        });
};
var mapDiscovery = function (inputs, operation, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var results, next, stopped, workers, failures;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                results = new Array(inputs.length);
                next = 0;
                stopped = false;
                return [4 /*yield*/, Promise.allSettled(Array.from({ length: Math.min(inputs.length, DISCOVERY_CONCURRENCY) }, function () { return __awaiter(void 0, void 0, void 0, function () {
                        var index, _a, _b, cause_1;
                        return __generator(this, function (_c) {
                            switch (_c.label) {
                                case 0:
                                    _c.trys.push([0, 4, , 5]);
                                    _c.label = 1;
                                case 1:
                                    if (!(!stopped && next < inputs.length)) return [3 /*break*/, 3];
                                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                                    index = next++;
                                    _a = results;
                                    _b = index;
                                    return [4 /*yield*/, operation(inputs[index])];
                                case 2:
                                    _a[_b] = _c.sent();
                                    return [3 /*break*/, 1];
                                case 3: return [3 /*break*/, 5];
                                case 4:
                                    cause_1 = _c.sent();
                                    stopped = true;
                                    throw cause_1;
                                case 5: return [2 /*return*/];
                            }
                        });
                    }); }))];
            case 1:
                workers = _a.sent();
                failures = workers.flatMap(function (result) {
                    return result.status === "rejected" ? [result.reason] : [];
                });
                if (failures.length > 1)
                    throw new CutterDiscoveryFailure(failures);
                if (failures.length === 1)
                    throw failures[0];
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                return [2 /*return*/, results];
        }
    });
}); };
var CutterBridgeRequestFailure = /** @class */ (function (_super) {
    __extends(CutterBridgeRequestFailure, _super);
    function CutterBridgeRequestFailure(message, requestSent) {
        var _this = _super.call(this, message) || this;
        _this.requestSent = requestSent;
        return _this;
    }
    return CutterBridgeRequestFailure;
}(Error));
/** Discovers and communicates with REA Python bridge plugins in live Cutter processes. */
var CutterBridgeClient = /** @class */ (function () {
    function CutterBridgeClient(environment, options) {
        if (environment === void 0) { environment = process.env; }
        if (options === void 0) { options = {}; }
        var _a, _b;
        _CutterBridgeClient_instances.add(this);
        _CutterBridgeClient_directory.set(this, void 0);
        _CutterBridgeClient_descriptorResources.set(this, new ArtifactResourceScope_js_1.ArtifactResourceScope());
        _CutterBridgeClient_platform.set(this, void 0);
        _CutterBridgeClient_windowsPrivateReader.set(this, void 0);
        _CutterBridgeClient_pendingAcknowledgements.set(this, new Map());
        var configured = environment.REA_CUTTER_BRIDGE_DIR;
        var localAppData = environment.LOCALAPPDATA;
        __classPrivateFieldSet(this, _CutterBridgeClient_platform, (_a = options.platform) !== null && _a !== void 0 ? _a : process.platform, "f");
        __classPrivateFieldSet(this, _CutterBridgeClient_windowsPrivateReader, (_b = options.windowsPrivateReader) !== null && _b !== void 0 ? _b : (__classPrivateFieldGet(this, _CutterBridgeClient_platform, "f") === "win32"
            ? {
                verifyDirectory: function (directory) {
                    return zod_1.z
                        .object({ privateDacl: zod_1.z.literal(true) })
                        .safeParse((0, WindowsNativeLoader_js_1.requireWindowsNativeAuthority)().call("cutter_bridge_verify_directory", [directory])).success;
                },
                readDescriptor: function (directory, name, maxBytes) {
                    return zod_1.z
                        .instanceof(Buffer)
                        .parse((0, WindowsNativeLoader_js_1.requireWindowsNativeAuthority)().call("cutter_bridge_read_descriptor", [directory, name, maxBytes]));
                },
            }
            : undefined), "f");
        __classPrivateFieldSet(this, _CutterBridgeClient_directory, resolveBridgeDirectory(configured, __classPrivateFieldGet(this, _CutterBridgeClient_platform, "f"), localAppData, (0, homeDirectory_js_1.homeDirectoryFromEnvironment)(environment, __classPrivateFieldGet(this, _CutterBridgeClient_platform, "f"))), "f");
    }
    CutterBridgeClient.prototype.retryDescriptorCleanup = function () {
        return __awaiter(this, void 0, void 0, function () {
            var cause_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _CutterBridgeClient_descriptorResources, "f").retryCleanup()];
                    case 1:
                        _a.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        cause_2 = _a.sent();
                        throw descriptorFailure(cause_2, "close_cutter_descriptors");
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    CutterBridgeClient.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var cause_3;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _CutterBridgeClient_descriptorResources, "f").close()];
                    case 1:
                        _a.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        cause_3 = _a.sent();
                        throw descriptorFailure(cause_3, "close_cutter_descriptors");
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    CutterBridgeClient.prototype.listSessions = function () {
        return __awaiter(this, arguments, void 0, function (options) {
            var signal, loaded, descriptors, sessions;
            var _this = this;
            var _a;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        signal = options.signal;
                        return [4 /*yield*/, __classPrivateFieldGet(this, _CutterBridgeClient_instances, "m", _CutterBridgeClient_readDescriptors).call(this, "list_cutter_sessions", signal)];
                    case 1:
                        loaded = _b.sent();
                        if (loaded.error !== undefined)
                            return [2 /*return*/, {
                                    sessions: [],
                                    bridge_directory: __classPrivateFieldGet(this, _CutterBridgeClient_directory, "f"),
                                    discovery_status: loaded.error,
                                    bridge_directory_security: loaded.security,
                                }];
                        return [4 /*yield*/, mapDiscovery(loaded.descriptors, function (descriptor) { return __awaiter(_this, void 0, void 0, function () {
                                var status_1, _a, _b, _c;
                                var _d, _e, _f;
                                return __generator(this, function (_g) {
                                    switch (_g.label) {
                                        case 0:
                                            if ((_d = options.signal) === null || _d === void 0 ? void 0 : _d.aborted)
                                                throw new analysisErrorCore_js_1.AnalysisCancelledError("list_cutter_sessions", {
                                                    cause: options.signal.reason,
                                                });
                                            _g.label = 1;
                                        case 1:
                                            _g.trys.push([1, 3, , 4]);
                                            _b = (_a = responseSchema).safeParse;
                                            return [4 /*yield*/, __classPrivateFieldGet(this, _CutterBridgeClient_instances, "m", _CutterBridgeClient_request).call(this, descriptor, serializeRequest(descriptor, {
                                                    kind: "status",
                                                    session_id: descriptor.session_id,
                                                }), signal)];
                                        case 2:
                                            status_1 = _b.apply(_a, [_g.sent()]);
                                            if (!status_1.success ||
                                                !status_1.data.ok ||
                                                status_1.data.session_id !== descriptor.session_id)
                                                return [2 /*return*/, undefined];
                                            return [2 /*return*/, {
                                                    session_id: descriptor.session_id,
                                                    pid: descriptor.pid,
                                                    document_generation: (_e = status_1.data.document_generation) !== null && _e !== void 0 ? _e : descriptor.document_generation,
                                                    current_file: status_1.data.current_file === undefined
                                                        ? descriptor.current_file
                                                        : status_1.data.current_file,
                                                    cutter_version: (_f = status_1.data.cutter_version) !== null && _f !== void 0 ? _f : descriptor.cutter_version,
                                                    identity_status: "partial",
                                                }];
                                        case 3:
                                            _c = _g.sent();
                                            signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                                            return [2 /*return*/, undefined];
                                        case 4: return [2 /*return*/];
                                    }
                                });
                            }); }, signal)];
                    case 2:
                        descriptors = _b.sent();
                        if ((_a = options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                            throw new analysisErrorCore_js_1.AnalysisCancelledError("list_cutter_sessions", {
                                cause: options.signal.reason,
                            });
                        sessions = descriptors.filter(function (value) { return value !== undefined; });
                        return [2 /*return*/, {
                                sessions: sessions,
                                bridge_directory: __classPrivateFieldGet(this, _CutterBridgeClient_directory, "f"),
                                discovery_status: sessions.length > 0 ? "sessions_found" : "no_live_bridge_found",
                                bridge_directory_security: loaded.security,
                            }];
                }
            });
        });
    };
    CutterBridgeClient.prototype.execute = function (input) {
        return __awaiter(this, void 0, void 0, function () {
            var descriptor, requestId, commandRequest, completionToken, rawResponse, cause_4, parsed, response, executionState;
            var _a, _b, _c, _d, _e, _f;
            return __generator(this, function (_g) {
                switch (_g.label) {
                    case 0:
                        assertCommandActive(input.signal);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _CutterBridgeClient_instances, "m", _CutterBridgeClient_find).call(this, input.sessionId, input.signal)];
                    case 1:
                        descriptor = _g.sent();
                        assertCommandActive(input.signal);
                        requestId = (0, node_crypto_1.randomUUID)();
                        commandRequest = serializeRequest(descriptor, {
                            kind: "command",
                            request_id: requestId,
                            expected_generation: input.expectedGeneration,
                            command: input.command,
                            json: input.json,
                        });
                        return [4 /*yield*/, __classPrivateFieldGet(this, _CutterBridgeClient_instances, "m", _CutterBridgeClient_recoverCompletedCommands).call(this, descriptor, input.signal)];
                    case 2:
                        _g.sent();
                        return [4 /*yield*/, __classPrivateFieldGet(this, _CutterBridgeClient_instances, "m", _CutterBridgeClient_retryPendingAcknowledgements).call(this, descriptor)];
                    case 3:
                        _g.sent();
                        assertCommandActive(input.signal);
                        _g.label = 4;
                    case 4:
                        _g.trys.push([4, 6, , 7]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _CutterBridgeClient_instances, "m", _CutterBridgeClient_request).call(this, descriptor, commandRequest, input.signal, function (ordinal) {
                                completionToken = ordinal;
                            })];
                    case 5:
                        rawResponse = _g.sent();
                        return [3 /*break*/, 7];
                    case 6:
                        cause_4 = _g.sent();
                        if (!(cause_4 instanceof CutterBridgeRequestFailure) || !cause_4.requestSent)
                            throw cause_4;
                        return [2 /*return*/, __assign({ requestId: requestId, output: null, currentFile: descriptor.current_file, documentGeneration: input.expectedGeneration, identityStatus: "partial", cutterVersion: descriptor.cutter_version, executionState: "unknown", error: "transport-response-missing", message: "".concat(cause_4.message, "; the command may have completed; do not retry automatically"), outputTruncated: false }, (completionToken === undefined ? {} : { completionToken: completionToken }))];
                    case 7:
                        parsed = responseSchema.safeParse(rawResponse);
                        if (!parsed.success)
                            return [2 /*return*/, __assign({ requestId: requestId, output: null, currentFile: descriptor.current_file, documentGeneration: input.expectedGeneration, identityStatus: "partial", cutterVersion: descriptor.cutter_version, executionState: "unknown", error: "malformed-bridge-response", message: "Cutter may have completed the command, but its response was invalid; do not retry automatically", outputTruncated: false }, (completionToken === undefined ? {} : { completionToken: completionToken }))];
                        response = parsed.data;
                        executionState = response.ok
                            ? response.execution_state === undefined ||
                                response.execution_state === "complete"
                                ? "complete"
                                : response.execution_state === "not_started"
                                    ? "not_started"
                                    : "unknown"
                            : response.execution_state === "failed"
                                ? "failed"
                                : response.execution_state === "not_started"
                                    ? "not_started"
                                    : "unknown";
                        if (!(executionState !== "unknown")) return [3 /*break*/, 9];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _CutterBridgeClient_instances, "m", _CutterBridgeClient_acknowledgeCompletion).call(this, descriptor, requestId)];
                    case 8:
                        _g.sent();
                        _g.label = 9;
                    case 9:
                        if (response.error === "active-document-generation-changed")
                            throw new Error("Cutter's active document generation changed. List sessions again and select the current generation.");
                        return [2 /*return*/, __assign({ requestId: requestId, output: (_a = response.output) !== null && _a !== void 0 ? _a : null, currentFile: response.current_file === undefined
                                    ? descriptor.current_file
                                    : response.current_file, documentGeneration: (_b = response.document_generation) !== null && _b !== void 0 ? _b : input.expectedGeneration, identityStatus: "partial", cutterVersion: (_c = response.cutter_version) !== null && _c !== void 0 ? _c : descriptor.cutter_version, executionState: executionState, error: response.ok ? null : ((_d = response.error) !== null && _d !== void 0 ? _d : "cutter-command-failed"), message: (_e = response.message) !== null && _e !== void 0 ? _e : null, outputTruncated: (_f = response.output_truncated) !== null && _f !== void 0 ? _f : false }, (completionToken === undefined ? {} : { completionToken: completionToken }))];
                }
            });
        });
    };
    /** Confirm completion by exact receipt or authenticated connection watermark. */
    CutterBridgeClient.prototype.confirmCommandCompletion = function (sessionId, requestId, completionToken) {
        return __awaiter(this, void 0, void 0, function () {
            var descriptor, cause_5, status_2, completed, cause_6;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _CutterBridgeClient_instances, "m", _CutterBridgeClient_find).call(this, sessionId)];
                    case 1:
                        descriptor = _b.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        cause_5 = _b.sent();
                        if (cause_5 instanceof analysisErrorBase_js_1.AnalysisError)
                            return [2 /*return*/, (0, result_js_1.err)(cause_5)];
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_2.AnalysisCapabilityUnavailableError("cutter", "cutter_command", cause_5 instanceof Error ? cause_5.message : "Cutter session unavailable", { cause: cause_5 }))];
                    case 3:
                        _b.trys.push([3, 7, , 8]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _CutterBridgeClient_instances, "m", _CutterBridgeClient_readCommandStatus).call(this, descriptor)];
                    case 4:
                        status_2 = _b.sent();
                        completed = ((_a = status_2.completed_commands) !== null && _a !== void 0 ? _a : []).some(function (receipt) { return receipt.request_id === requestId; });
                        if (!completed) return [3 /*break*/, 6];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _CutterBridgeClient_instances, "m", _CutterBridgeClient_acknowledgeCompletion).call(this, descriptor, requestId)];
                    case 5:
                        _b.sent();
                        _b.label = 6;
                    case 6: return [2 /*return*/, (0, result_js_1.ok)(completed ||
                            (completionToken !== undefined &&
                                status_2.completed_connection !== undefined &&
                                status_2.completed_connection >= completionToken))];
                    case 7:
                        cause_6 = _b.sent();
                        if (cause_6 instanceof analysisErrorBase_js_1.AnalysisError)
                            return [2 /*return*/, (0, result_js_1.err)(cause_6)];
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_2.AnalysisCapabilityUnavailableError("cutter", "cutter_command", cause_6 instanceof Error ? cause_6.message : "Cutter status failed", { cause: cause_6, diagnostics: { auxiliary_operation: "status" } }))];
                    case 8: return [2 /*return*/];
                }
            });
        });
    };
    CutterBridgeClient.prototype.listDescriptors = function () {
        return __awaiter(this, void 0, void 0, function () {
            var loaded;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _CutterBridgeClient_instances, "m", _CutterBridgeClient_readDescriptors).call(this, "list_cutter_sessions")];
                    case 1:
                        loaded = _a.sent();
                        return [2 /*return*/, loaded.descriptors];
                }
            });
        });
    };
    return CutterBridgeClient;
}());
exports.CutterBridgeClient = CutterBridgeClient;
_CutterBridgeClient_directory = new WeakMap(), _CutterBridgeClient_descriptorResources = new WeakMap(), _CutterBridgeClient_platform = new WeakMap(), _CutterBridgeClient_windowsPrivateReader = new WeakMap(), _CutterBridgeClient_pendingAcknowledgements = new WeakMap(), _CutterBridgeClient_instances = new WeakSet(), _CutterBridgeClient_readCommandStatus = function _CutterBridgeClient_readCommandStatus(descriptor, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var raw, status;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _CutterBridgeClient_instances, "m", _CutterBridgeClient_request).call(this, descriptor, serializeRequest(descriptor, {
                        kind: "status",
                        session_id: descriptor.session_id,
                    }), signal)];
                case 1:
                    raw = _a.sent();
                    status = responseSchema.safeParse(raw);
                    if (!status.success ||
                        !status.data.ok ||
                        status.data.session_id !== descriptor.session_id)
                        throw new analysisErrorCore_js_2.AnalysisOutputError("cutter_command", "The bridge status response did not contain a valid session identity.", {
                            cause: status.success ? undefined : status.error,
                            diagnostics: { auxiliary_operation: "status" },
                        });
                    return [2 /*return*/, status.data];
            }
        });
    });
}, _CutterBridgeClient_recoverCompletedCommands = function _CutterBridgeClient_recoverCompletedCommands(descriptor, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var status, pending, _i, _a, receipt;
        var _b, _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _CutterBridgeClient_instances, "m", _CutterBridgeClient_readCommandStatus).call(this, descriptor, signal)];
                case 1:
                    status = _d.sent();
                    if (status.completed_connection === undefined)
                        throw new analysisErrorCore_js_2.AnalysisOutputError("cutter_command", "The bridge did not provide authenticated proof that earlier connections reached a terminal state.", { diagnostics: { auxiliary_operation: "status" } });
                    pending = (_b = __classPrivateFieldGet(this, _CutterBridgeClient_pendingAcknowledgements, "f").get(descriptor.session_id)) !== null && _b !== void 0 ? _b : new Set();
                    for (_i = 0, _a = (_c = status.completed_commands) !== null && _c !== void 0 ? _c : []; _i < _a.length; _i++) {
                        receipt = _a[_i];
                        pending.add(receipt.request_id);
                    }
                    if (pending.size > 0)
                        __classPrivateFieldGet(this, _CutterBridgeClient_pendingAcknowledgements, "f").set(descriptor.session_id, pending);
                    return [2 /*return*/];
            }
        });
    });
}, _CutterBridgeClient_acknowledgeCompletion = function _CutterBridgeClient_acknowledgeCompletion(descriptor, requestId) {
    return __awaiter(this, void 0, void 0, function () {
        var raw, acknowledged, pending, _a, pending;
        var _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    _c.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _CutterBridgeClient_instances, "m", _CutterBridgeClient_request).call(this, descriptor, serializeRequest(descriptor, {
                            kind: "ack",
                            request_id: requestId,
                        }))];
                case 1:
                    raw = _c.sent();
                    acknowledged = acknowledgementSchema.safeParse(raw);
                    if (!acknowledged.success)
                        throw new Error("Cutter did not confirm the completion receipt acknowledgement.");
                    pending = __classPrivateFieldGet(this, _CutterBridgeClient_pendingAcknowledgements, "f").get(descriptor.session_id);
                    pending === null || pending === void 0 ? void 0 : pending.delete(requestId);
                    if ((pending === null || pending === void 0 ? void 0 : pending.size) === 0)
                        __classPrivateFieldGet(this, _CutterBridgeClient_pendingAcknowledgements, "f").delete(descriptor.session_id);
                    return [2 /*return*/, true];
                case 2:
                    _a = _c.sent();
                    pending = (_b = __classPrivateFieldGet(this, _CutterBridgeClient_pendingAcknowledgements, "f").get(descriptor.session_id)) !== null && _b !== void 0 ? _b : new Set();
                    pending.add(requestId);
                    __classPrivateFieldGet(this, _CutterBridgeClient_pendingAcknowledgements, "f").set(descriptor.session_id, pending);
                    return [2 /*return*/, false];
                case 3: return [2 /*return*/];
            }
        });
    });
}, _CutterBridgeClient_retryPendingAcknowledgements = function _CutterBridgeClient_retryPendingAcknowledgements(descriptor) {
    return __awaiter(this, void 0, void 0, function () {
        var pending, _i, pending_1, requestId;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    pending = __classPrivateFieldGet(this, _CutterBridgeClient_pendingAcknowledgements, "f").get(descriptor.session_id);
                    if (pending === undefined)
                        return [2 /*return*/];
                    _i = 0, pending_1 = pending;
                    _a.label = 1;
                case 1:
                    if (!(_i < pending_1.length)) return [3 /*break*/, 4];
                    requestId = pending_1[_i];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _CutterBridgeClient_instances, "m", _CutterBridgeClient_acknowledgeCompletion).call(this, descriptor, requestId)];
                case 2:
                    if (!(_a.sent()))
                        throw new analysisErrorCore_js_2.AnalysisCapabilityUnavailableError("cutter", "cutter_command", "A retained Cutter completion receipt could not be acknowledged; no new command was sent.");
                    _a.label = 3;
                case 3:
                    _i++;
                    return [3 /*break*/, 1];
                case 4: return [2 /*return*/];
            }
        });
    });
}, _CutterBridgeClient_find = function _CutterBridgeClient_find(sessionId, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var loaded, descriptor;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _CutterBridgeClient_instances, "m", _CutterBridgeClient_readDescriptors).call(this, "cutter_command", signal)];
                case 1:
                    loaded = _a.sent();
                    if (loaded.error === "bridge_directory_capacity_exceeded")
                        throw new analysisErrorCore_js_2.AnalysisResourceConstraintError("cutter_command", "transport", "Cutter descriptor discovery exceeded its candidate budget; no command was sent.", {
                            max_descriptor_candidates: MAX_DESCRIPTOR_CANDIDATES,
                            bridge_directory: __classPrivateFieldGet(this, _CutterBridgeClient_directory, "f"),
                        });
                    if (loaded.error !== undefined)
                        throw new analysisErrorCore_js_2.AnalysisCapabilityUnavailableError("cutter", "cutter_command", "Cutter descriptor discovery failed: ".concat(loaded.error));
                    descriptor = loaded.descriptors.find(function (candidate) { return candidate.session_id === sessionId; });
                    if (descriptor === undefined)
                        throw new Error("Cutter bridge session is unavailable or stale");
                    return [2 /*return*/, descriptor];
            }
        });
    });
}, _CutterBridgeClient_readDescriptors = function _CutterBridgeClient_readDescriptors(operation, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var cause_7;
        var _this = this;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _CutterBridgeClient_descriptorResources, "f").run(function () {
                            return __classPrivateFieldGet(_this, _CutterBridgeClient_instances, "m", _CutterBridgeClient_loadDescriptors).call(_this, signal);
                        })];
                case 1: return [2 /*return*/, _a.sent()];
                case 2:
                    cause_7 = _a.sent();
                    throw descriptorFailure(cause_7, operation);
                case 3: return [2 /*return*/];
            }
        });
    });
}, _CutterBridgeClient_loadDescriptors = function _CutterBridgeClient_loadDescriptors(signal) {
    return __awaiter(this, void 0, void 0, function () {
        var directoryInfo, cause_8, code, currentUid, posix, security, windowsPrivateReader, entries, directory, _a, directory_1, directory_1_1, entry, e_1_1, cause_9, loaded;
        var _this = this;
        var _b, e_1, _c, _d;
        var _e;
        return __generator(this, function (_f) {
            switch (_f.label) {
                case 0:
                    (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                    _f.label = 1;
                case 1:
                    _f.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, (0, promises_1.lstat)(__classPrivateFieldGet(this, _CutterBridgeClient_directory, "f"))];
                case 2:
                    directoryInfo = _f.sent();
                    return [3 /*break*/, 4];
                case 3:
                    cause_8 = _f.sent();
                    code = cause_8.code;
                    if (code === "ENOENT")
                        return [2 /*return*/, { descriptors: [], security: "not_checked" }];
                    return [2 /*return*/, {
                            descriptors: [],
                            security: "not_checked",
                            error: "bridge_directory_unavailable",
                        }];
                case 4:
                    if (!directoryInfo.isDirectory() || directoryInfo.isSymbolicLink())
                        return [2 /*return*/, {
                                descriptors: [],
                                security: "not_private",
                                error: "bridge_directory_insecure",
                            }];
                    currentUid = __classPrivateFieldGet(this, _CutterBridgeClient_platform, "f") !== "win32" ? (_e = process.getuid) === null || _e === void 0 ? void 0 : _e.call(process) : undefined;
                    posix = currentUid !== undefined;
                    if (posix &&
                        (directoryInfo.uid !== currentUid || (directoryInfo.mode & 63) !== 0))
                        return [2 /*return*/, {
                                descriptors: [],
                                security: "not_private",
                                error: "bridge_directory_insecure",
                            }];
                    security = posix
                        ? "private_verified"
                        : "unverified_platform_acl";
                    windowsPrivateReader = __classPrivateFieldGet(this, _CutterBridgeClient_windowsPrivateReader, "f");
                    if (!posix) {
                        if (__classPrivateFieldGet(this, _CutterBridgeClient_platform, "f") !== "win32" || windowsPrivateReader === undefined)
                            return [2 /*return*/, {
                                    descriptors: [],
                                    security: security,
                                    error: "bridge_directory_insecure",
                                }];
                        try {
                            if (!windowsPrivateReader.verifyDirectory(__classPrivateFieldGet(this, _CutterBridgeClient_directory, "f")))
                                return [2 /*return*/, {
                                        descriptors: [],
                                        security: "not_private",
                                        error: "bridge_directory_insecure",
                                    }];
                            security = "private_verified";
                        }
                        catch (_g) {
                            return [2 /*return*/, {
                                    descriptors: [],
                                    security: security,
                                    error: "bridge_directory_insecure",
                                }];
                        }
                    }
                    entries = [];
                    _f.label = 5;
                case 5:
                    _f.trys.push([5, 19, , 20]);
                    return [4 /*yield*/, (0, promises_1.opendir)(__classPrivateFieldGet(this, _CutterBridgeClient_directory, "f"))];
                case 6:
                    directory = _f.sent();
                    _f.label = 7;
                case 7:
                    _f.trys.push([7, 12, 13, 18]);
                    _a = true, directory_1 = __asyncValues(directory);
                    _f.label = 8;
                case 8: return [4 /*yield*/, directory_1.next()];
                case 9:
                    if (!(directory_1_1 = _f.sent(), _b = directory_1_1.done, !_b)) return [3 /*break*/, 11];
                    _d = directory_1_1.value;
                    _a = false;
                    entry = _d;
                    (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                    if (!/^cutter-\d+-[0-9a-f-]{36}\.json$/iu.test(entry.name))
                        return [3 /*break*/, 10];
                    if (entries.length === MAX_DESCRIPTOR_CANDIDATES)
                        return [2 /*return*/, {
                                descriptors: [],
                                security: security,
                                error: "bridge_directory_capacity_exceeded",
                            }];
                    entries.push(entry.name);
                    _f.label = 10;
                case 10:
                    _a = true;
                    return [3 /*break*/, 8];
                case 11: return [3 /*break*/, 18];
                case 12:
                    e_1_1 = _f.sent();
                    e_1 = { error: e_1_1 };
                    return [3 /*break*/, 18];
                case 13:
                    _f.trys.push([13, , 16, 17]);
                    if (!(!_a && !_b && (_c = directory_1.return))) return [3 /*break*/, 15];
                    return [4 /*yield*/, _c.call(directory_1)];
                case 14:
                    _f.sent();
                    _f.label = 15;
                case 15: return [3 /*break*/, 17];
                case 16:
                    if (e_1) throw e_1.error;
                    return [7 /*endfinally*/];
                case 17: return [7 /*endfinally*/];
                case 18: return [3 /*break*/, 20];
                case 19:
                    cause_9 = _f.sent();
                    if (cause_9 instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
                        cause_9.reason === "cancelled")
                        throw cause_9;
                    return [2 /*return*/, {
                            descriptors: [],
                            security: "not_checked",
                            error: "bridge_directory_unavailable",
                        }];
                case 20: return [4 /*yield*/, mapDiscovery(entries, function (entry) { return __awaiter(_this, void 0, void 0, function () {
                        var bytes, boundedBytes, parsed, cause_10;
                        var _this = this;
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0:
                                    (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                                    _a.label = 1;
                                case 1:
                                    _a.trys.push([1, 5, , 6]);
                                    bytes = void 0;
                                    if (!(__classPrivateFieldGet(this, _CutterBridgeClient_platform, "f") === "win32")) return [3 /*break*/, 2];
                                    bytes = windowsPrivateReader.readDescriptor(__classPrivateFieldGet(this, _CutterBridgeClient_directory, "f"), entry, MAX_DESCRIPTOR_BYTES);
                                    return [3 /*break*/, 4];
                                case 2: return [4 /*yield*/, (0, ArtifactFileOperation_js_1.withArtifactRegularFile)((0, node_path_1.join)(__classPrivateFieldGet(this, _CutterBridgeClient_directory, "f"), entry), __classPrivateFieldGet(this, _CutterBridgeClient_descriptorResources, "f"), signal, function (file) { return __awaiter(_this, void 0, void 0, function () {
                                        var info, bytes;
                                        return __generator(this, function (_a) {
                                            switch (_a.label) {
                                                case 0: return [4 /*yield*/, file.stat()];
                                                case 1:
                                                    info = _a.sent();
                                                    if (info.size > MAX_DESCRIPTOR_BYTES ||
                                                        info.uid !== currentUid ||
                                                        (info.mode & 63) !== 0)
                                                        return [2 /*return*/, undefined];
                                                    (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                                                    return [4 /*yield*/, (0, BoundedFileBytes_js_1.readBoundedFileBytes)(file, MAX_DESCRIPTOR_BYTES)];
                                                case 2:
                                                    bytes = _a.sent();
                                                    (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                                                    return [2 /*return*/, bytes];
                                            }
                                        });
                                    }); })];
                                case 3:
                                    boundedBytes = _a.sent();
                                    if (boundedBytes === undefined)
                                        return [2 /*return*/, undefined];
                                    bytes = boundedBytes;
                                    _a.label = 4;
                                case 4:
                                    (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                                    if (bytes.byteLength > MAX_DESCRIPTOR_BYTES)
                                        return [2 /*return*/, undefined];
                                    parsed = descriptorSchema.safeParse(JSON.parse(bytes.toString("utf8")));
                                    if (!parsed.success ||
                                        entry !== "cutter-".concat(parsed.data.pid, "-").concat(parsed.data.session_id, ".json"))
                                        return [2 /*return*/, undefined];
                                    return [2 /*return*/, parsed.data];
                                case 5:
                                    cause_10 = _a.sent();
                                    if (cause_10 instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
                                        (cause_10.cleanup !== undefined || cause_10.reason === "cancelled"))
                                        throw cause_10;
                                    return [2 /*return*/, undefined];
                                case 6: return [2 /*return*/];
                            }
                        });
                    }); })];
                case 21:
                    loaded = _f.sent();
                    (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                    return [2 /*return*/, {
                            descriptors: loaded.filter(function (value) {
                                return value !== undefined;
                            }),
                            security: security,
                        }];
            }
        });
    });
}, _CutterBridgeClient_request = function _CutterBridgeClient_request(descriptor, requestBytes, signal, onAuthenticated) {
    return new Promise(function (resolve, reject) {
        var connection = (0, node_net_1.createConnection)({
            host: descriptor.host,
            port: descriptor.port,
        });
        var frames = new CutterBridgeResponseFrames();
        var completion;
        var requestSent = false;
        var authenticated = false;
        var clientNonce = (0, node_crypto_2.randomBytes)(32).toString("hex");
        var serverNonce = "";
        var connectionOrdinal;
        var finish = function (complete) {
            if (completion !== undefined)
                return;
            completion = complete;
            clearTimeout(timer);
            signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", onAbort);
            // Retain this request until its owned socket has actually closed.
            connection.destroy();
        };
        var rejectRequest = function (message) {
            return finish(function () {
                return reject(new CutterBridgeRequestFailure(message, requestSent));
            });
        };
        var timer = setTimeout(function () {
            rejectRequest("Cutter bridge request timed out");
        }, 25000);
        var onAbort = function () {
            rejectRequest("Cutter bridge request was cancelled");
        };
        signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", onAbort, { once: true });
        if (signal === null || signal === void 0 ? void 0 : signal.aborted)
            onAbort();
        connection.once("connect", function () {
            if (completion !== undefined)
                return;
            connection.write("".concat(JSON.stringify({ kind: "rea-auth-v2", nonce: clientNonce }), "\n"));
        });
        connection.on("data", function (chunk) {
            if (completion !== undefined)
                return;
            try {
                frames.push(chunk, function (line) {
                    var frame = JSON.parse(line.toString("utf8"));
                    if (!authenticated) {
                        var challenge = zod_1.z
                            .object({
                            session_id: zod_1.z.string().uuid(),
                            nonce: zod_1.z.string().regex(/^[0-9a-f]{64}$/),
                            proof: zod_1.z.string().regex(/^[0-9a-f]{64}$/),
                        })
                            .parse(frame);
                        if (challenge.session_id !== descriptor.session_id)
                            throw new Error("unexpected peer session");
                        serverNonce = challenge.nonce;
                        connectionOrdinal = challenge.nonce.slice(0, 16);
                        var expected = (0, node_crypto_2.createHmac)("sha256", descriptor.token)
                            .update("rea-cutter-server-v2:".concat(descriptor.session_id, ":").concat(clientNonce, ":").concat(challenge.nonce))
                            .digest();
                        if (!(0, node_crypto_2.timingSafeEqual)(expected, Buffer.from(challenge.proof, "hex")))
                            throw new Error("peer proof failed");
                        onAuthenticated === null || onAuthenticated === void 0 ? void 0 : onAuthenticated(connectionOrdinal);
                        var proof = (0, node_crypto_2.createHmac)("sha256", descriptor.token)
                            .update("rea-cutter-client-v2:".concat(descriptor.session_id, ":").concat(clientNonce, ":").concat(challenge.nonce, ":").concat(requestBytes))
                            .digest("hex");
                        authenticated = true;
                        requestSent = true;
                        connection.write("".concat(JSON.stringify({ request: requestBytes, proof: proof }), "\n"));
                        return true;
                    }
                    else {
                        var envelope = zod_1.z
                            .object({
                            response: zod_1.z.string(),
                            proof: zod_1.z.string().regex(/^[0-9a-f]{64}$/),
                        })
                            .parse(frame);
                        var expected = (0, node_crypto_2.createHmac)("sha256", descriptor.token)
                            .update("rea-cutter-response-v2:".concat(descriptor.session_id, ":").concat(clientNonce, ":").concat(serverNonce, ":").concat(envelope.response))
                            .digest();
                        if (!(0, node_crypto_2.timingSafeEqual)(expected, Buffer.from(envelope.proof, "hex")))
                            throw new Error("response proof failed");
                        var response_1 = JSON.parse(envelope.response);
                        finish(function () { return resolve(response_1); });
                        return false;
                    }
                });
            }
            catch (_a) {
                rejectRequest("Cutter bridge peer authentication or response failed");
            }
        });
        connection.once("error", function (cause) {
            return rejectRequest("Cutter bridge is unavailable: ".concat(cause.message));
        });
        connection.once("close", function () {
            rejectRequest("Cutter bridge closed before returning a complete response");
            completion === null || completion === void 0 ? void 0 : completion();
        });
    });
};
var resolveBridgeDirectory = function (configured, platform, localAppData, homeDirectory) {
    if (configured !== undefined && configured !== "") {
        if (configured === "~")
            return homeDirectory;
        if (configured.startsWith("~/"))
            return (0, node_path_1.join)(homeDirectory, configured.slice(2));
        if (platform === "win32" && configured.startsWith("~\\"))
            return (0, node_path_1.join)(homeDirectory, configured.slice(2));
        return configured;
    }
    return platform === "win32" && localAppData
        ? (0, node_path_1.join)(localAppData, "REA", "CutterBridge")
        : (0, node_path_1.join)(homeDirectory, ".cache", "rea", "cutter-bridge");
};
var CutterDiscoveryFailure = /** @class */ (function (_super) {
    __extends(CutterDiscoveryFailure, _super);
    function CutterDiscoveryFailure(failures) {
        var _this = _super.call(this, "Cutter discovery workers failed") || this;
        _this.failures = failures;
        return _this;
    }
    return CutterDiscoveryFailure;
}(Error));
var descriptorFailure = function (cause, operation) {
    if (cause instanceof CutterDiscoveryFailure) {
        var failures = cause.failures.map(function (failure) {
            var parsed = descriptorFailure(failure, operation);
            return parsed instanceof analysisErrorBase_js_1.AnalysisError
                ? parsed
                : new providerAdapterError_js_1.ProviderAdapterError("cutter", operation, { cause: parsed });
        });
        var cleanup = failures.filter(function (failure) { return failure.cleanupIncomplete; });
        if (cleanup.length === 0)
            return failures[0];
        return new providerCleanupError_js_1.ProviderCleanupError("cutter", cleanup.flatMap(function (failure) { return failure.cleanupResources; }), { reason: "Cutter descriptor discovery failed with unconfirmed closes" }, { operation: operation, cause: new AggregateError(failures, cause.message) }).bindCleanupDependencies(cleanup);
    }
    if (!(cause instanceof ArtifactReader_js_1.ArtifactReaderFailure))
        return cause;
    if (cause.cleanup !== undefined) {
        var cleanup = new providerCleanupError_js_1.ProviderCleanupError("cutter", cause.cleanup.resources, { reason: cause.cleanup.reason }, { operation: operation, cause: cause });
        (0, ArtifactFileOperation_js_1.bindArtifactFileCleanup)(cause, cleanup);
        var outcome = cause instanceof ArtifactFileOperation_js_1.ArtifactFileCleanupFailure
            ? cause.fileCleanupFailure.outcome
            : undefined;
        var primary = (outcome === null || outcome === void 0 ? void 0 : outcome.kind) === "failed"
            ? descriptorFailure(outcome.cause, operation)
            : (outcome === null || outcome === void 0 ? void 0 : outcome.kind) === "completed" &&
                cause instanceof ArtifactFileOperation_js_1.ArtifactFileCleanupFailure &&
                cause.fileCleanupFailure.completionCancellation !== undefined
                ? new analysisErrorCore_js_1.AnalysisCancelledError(operation, {
                    cause: cause.fileCleanupFailure.completionCancellation.reason,
                })
                : undefined;
        if (primary === undefined && (outcome === null || outcome === void 0 ? void 0 : outcome.kind) !== "failed")
            return cleanup;
        var original = primary instanceof analysisErrorBase_js_1.AnalysisError
            ? primary
            : new providerAdapterError_js_1.ProviderAdapterError("cutter", operation, { cause: primary });
        return (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(original, cleanup, operation).bindCleanupDependencies([cleanup]);
    }
    if (cause.reason === "cancelled")
        return new analysisErrorCore_js_1.AnalysisCancelledError(operation, {
            cause: (0, ArtifactFileOperation_js_1.artifactFileCancellationCause)(cause),
        });
    return cause;
};
