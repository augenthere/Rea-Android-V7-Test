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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ghidraExtensionLimitations = exports.validateGhidraExtensionResults = exports.snapshotGhidraExtensions = exports.validateGhidraExtensionProfile = exports.resolveGhidraExtensions = exports.ghidraExtensionResultSchema = exports.ghidraExtensionSchema = void 0;
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var ArtifactFileOperation_js_1 = require("../../artifacts/ArtifactFileOperation.js");
var GhidraFileArtifacts_js_1 = require("../GhidraFileArtifacts.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var result_js_1 = require("../../domain/result.js");
var NativeAotAdapter_js_1 = require("./nativeaot/NativeAotAdapter.js");
var digest = zod_1.z.string().regex(/^[a-f0-9]{64}$/u);
/** Exact executable extension artifact committed before the session starts. */
exports.ghidraExtensionSchema = zod_1.z.strictObject({
    id: zod_1.z.string().regex(/^[a-z][a-z0-9\x2d]*$/u),
    path: zod_1.z.string().refine(node_path_1.isAbsolute, "Extension path must be absolute"),
    configured_path: zod_1.z
        .string()
        .refine(node_path_1.isAbsolute, "Extension path must be absolute"),
    sha256: digest,
    entry_class: zod_1.z.string().min(1),
    integration_api: zod_1.z.literal(1),
});
/** Shared extension envelope; each adapter validates its own producer result. */
exports.ghidraExtensionResultSchema = zod_1.z.strictObject({
    id: zod_1.z.string().min(1),
    sha256: digest,
    status: zod_1.z.enum([
        "complete",
        "partial",
        "not_applicable",
        "unsupported",
        "failed",
    ]),
    reason: zod_1.z.string().nullable(),
    result: jsonValue_js_1.jsonObjectSchema,
});
var adapters = [NativeAotAdapter_js_1.nativeAotAdapter];
var MAX_EXTENSION_BYTES = 8 * 1024 * 1024;
/** JAR framing belongs to the extension adapter; file lifecycle is shared. */
var readJar = function (path, resources, signal) {
    return (0, GhidraFileArtifacts_js_1.readGhidraProfileArtifact)(path, MAX_EXTENSION_BYTES, resources, signal, function (bytes) {
        if (bytes.length < 4 || bytes.readUInt32LE(0) !== 0x04034b50)
            throw new Error("Ghidra extension is not a JAR: ".concat(path));
        return bytes;
    });
};
/** Resolve explicitly configured optional extensions into the immutable analysis profile. */
var resolveGhidraExtensions = function (config, target, platform, resources, signal) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        return [2 /*return*/, resources
                .run(function () { return __awaiter(void 0, void 0, void 0, function () {
                var extensions, _i, adapters_1, adapter, configured, refusal, path, bytes, cause_1;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            extensions = [];
                            _i = 0, adapters_1 = adapters;
                            _a.label = 1;
                        case 1:
                            if (!(_i < adapters_1.length)) return [3 /*break*/, 7];
                            adapter = adapters_1[_i];
                            if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                                return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary", { cause: signal.reason }))];
                            configured = adapter.configuredPath(config);
                            if (configured === undefined)
                                return [3 /*break*/, 6];
                            refusal = adapter.unsupportedReason(target, platform);
                            if (refusal !== null)
                                return [2 /*return*/, (0, result_js_1.err)(extensionRefusalError(refusal, target))];
                            _a.label = 2;
                        case 2:
                            _a.trys.push([2, 5, , 6]);
                            return [4 /*yield*/, (0, promises_1.realpath)(configured)];
                        case 3:
                            path = _a.sent();
                            return [4 /*yield*/, readJar(path, resources, signal)];
                        case 4:
                            bytes = _a.sent();
                            extensions.push({
                                id: adapter.id,
                                path: path,
                                configured_path: configured,
                                sha256: (0, node_crypto_1.createHash)("sha256").update(bytes).digest("hex"),
                                entry_class: adapter.entryClass,
                                integration_api: 1,
                            });
                            return [3 /*break*/, 6];
                        case 5:
                            cause_1 = _a.sent();
                            return [2 /*return*/, (0, result_js_1.err)((0, GhidraFileArtifacts_js_1.ghidraFileFailure)(cause_1, "resolve_analysis_profile", {
                                    extension: adapter.id,
                                    path: configured,
                                }))];
                        case 6:
                            _i++;
                            return [3 /*break*/, 1];
                        case 7:
                            if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                                return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary", { cause: signal.reason }))];
                            return [2 /*return*/, (0, result_js_1.ok)(extensions)];
                    }
                });
            }); })
                .catch(function (cause) {
                return (0, result_js_1.err)((0, GhidraFileArtifacts_js_1.ghidraFileFailure)(cause, "resolve_analysis_profile"));
            })];
    });
}); };
exports.resolveGhidraExtensions = resolveGhidraExtensions;
/** Require explicit local configuration before admitting executable code from a profile. */
var validateGhidraExtensionProfile = function (extensions, config, target, platform) {
    var enabled = adapters.filter(function (adapter) { return adapter.configuredPath(config) !== undefined; });
    if (enabled.length !== extensions.length ||
        new Set(extensions.map(function (extension) { return extension.id; })).size !==
            extensions.length)
        return "Configured Ghidra extension inventory differs from the resolved analysis profile.";
    var _loop_1 = function (extension) {
        var adapter = enabled.find(function (value) { return value.id === extension.id; });
        if (adapter === undefined ||
            adapter.entryClass !== extension.entry_class ||
            adapter.configuredPath(config) !== extension.configured_path)
            return { value: "Ghidra extension profile lacks matching explicit local configuration: ".concat(extension.id) };
        var refusal = adapter.unsupportedReason(target, platform);
        if (refusal !== null)
            return { value: refusal.reason };
    };
    for (var _i = 0, extensions_1 = extensions; _i < extensions_1.length; _i++) {
        var extension = extensions_1[_i];
        var state_1 = _loop_1(extension);
        if (typeof state_1 === "object")
            return state_1.value;
    }
    return null;
};
exports.validateGhidraExtensionProfile = validateGhidraExtensionProfile;
/**
 * A deliberate host or target refusal is not an execution failure: retrying
 * cannot change it, and its reason already names the remedy.
 */
var extensionRefusalError = function (refusal, target) {
    return refusal.constraint === "host"
        ? new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("ghidra", "resolve_analysis_profile", refusal.reason, { userMessage: refusal.reason })
        : new analysisErrorCore_js_1.AnalysisUnsupportedTargetError("resolve_analysis_profile", target.path, refusal.reason, 
        // The reason names the workflows that remain available.
        { remediationAction: refusal.reason });
};
/** Snapshot committed extension bytes into the private runtime before Java loads them. */
var snapshotGhidraExtensions = function (extensions, runtimeRoot, resources, signal) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        return [2 /*return*/, resources
                .run(function () { return __awaiter(void 0, void 0, void 0, function () {
                var _loop_2, _i, extensions_2, extension, directory, result, _a, extensions_3, extension, bytes, path;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                            if (extensions.length === 0)
                                return [2 /*return*/, []];
                            _loop_2 = function (extension) {
                                var adapter;
                                return __generator(this, function (_c) {
                                    switch (_c.label) {
                                        case 0:
                                            exports.ghidraExtensionSchema.parse(extension);
                                            adapter = adapters.find(function (value) { return value.id === extension.id; });
                                            if (adapter === undefined ||
                                                adapter.entryClass !== extension.entry_class)
                                                throw new Error("Unregistered Ghidra extension identity: ".concat(extension.id));
                                            return [4 /*yield*/, (0, promises_1.realpath)(extension.configured_path)];
                                        case 1:
                                            if ((_c.sent()) !== extension.path)
                                                throw new Error("Ghidra extension resolved path differs from explicit configuration: ".concat(extension.id));
                                            return [2 /*return*/];
                                    }
                                });
                            };
                            _i = 0, extensions_2 = extensions;
                            _b.label = 1;
                        case 1:
                            if (!(_i < extensions_2.length)) return [3 /*break*/, 4];
                            extension = extensions_2[_i];
                            return [5 /*yield**/, _loop_2(extension)];
                        case 2:
                            _b.sent();
                            _b.label = 3;
                        case 3:
                            _i++;
                            return [3 /*break*/, 1];
                        case 4:
                            directory = (0, node_path_1.join)(runtimeRoot, "extensions");
                            return [4 /*yield*/, (0, promises_1.mkdir)(directory, { mode: 448 })];
                        case 5:
                            _b.sent();
                            result = [];
                            _a = 0, extensions_3 = extensions;
                            _b.label = 6;
                        case 6:
                            if (!(_a < extensions_3.length)) return [3 /*break*/, 10];
                            extension = extensions_3[_a];
                            return [4 /*yield*/, readJar(extension.path, resources, signal)];
                        case 7:
                            bytes = _b.sent();
                            if ((0, node_crypto_1.createHash)("sha256").update(bytes).digest("hex") !== extension.sha256)
                                throw new Error("Ghidra extension digest differs from committed profile: ".concat(extension.id, " (").concat(extension.path, ")"));
                            path = (0, node_path_1.join)(directory, "".concat(extension.id, ".jar"));
                            return [4 /*yield*/, (0, GhidraFileArtifacts_js_1.writeGhidraProfileArtifact)(path, bytes, resources, signal)];
                        case 8:
                            _b.sent();
                            result.push(__assign(__assign({}, extension), { path: path }));
                            _b.label = 9;
                        case 9:
                            _a++;
                            return [3 /*break*/, 6];
                        case 10: return [2 /*return*/, result];
                    }
                });
            }); })
                .catch(function (cause) {
                throw (0, GhidraFileArtifacts_js_1.ghidraFileFailure)(cause, "open_binary");
            })];
    });
}); };
exports.snapshotGhidraExtensions = snapshotGhidraExtensions;
/** Require every configured producer result to match its artifact and registered ABI. */
var validateGhidraExtensionResults = function (expected, results) {
    if (results.length !== expected.length ||
        new Set(results.map(function (result) { return result.id; })).size !== results.length)
        return "Ghidra extension result inventory differs from its committed profile.";
    var _loop_3 = function (extension) {
        var result = results.find(function (value) { return value.id === extension.id; });
        var adapter = adapters.find(function (value) { return value.id === extension.id; });
        if (result === undefined ||
            adapter === undefined ||
            result.sha256 !== extension.sha256)
            return { value: "Ghidra extension identity mismatch: ".concat(extension.id) };
        var invalid = adapter.validate(result);
        if (invalid !== null)
            return { value: invalid };
    };
    for (var _i = 0, expected_1 = expected; _i < expected_1.length; _i++) {
        var extension = expected_1[_i];
        var state_2 = _loop_3(extension);
        if (typeof state_2 === "object")
            return state_2.value;
    }
    return null;
};
exports.validateGhidraExtensionResults = validateGhidraExtensionResults;
/** Exact adapter limitations for explicitly configured session extensions. */
var ghidraExtensionLimitations = function (extensions) {
    return adapters
        .filter(function (adapter) {
        return extensions.some(function (extension) { return extension.id === adapter.id; });
    })
        .flatMap(function (adapter) { return adapter.limitations; });
};
exports.ghidraExtensionLimitations = ghidraExtensionLimitations;
