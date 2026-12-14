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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var _GoBinaryProvider_resources;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoBinaryProvider = exports.GO_BINARY_PROVIDER_IDENTITY = void 0;
var readStableArtifact_js_1 = require("../artifacts/readStableArtifact.js");
var ArtifactFileOperation_js_1 = require("../artifacts/ArtifactFileOperation.js");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var goBinary_js_1 = require("../domain/go/goBinary.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var result_js_1 = require("../domain/result.js");
var GoBinaryImage_js_1 = require("./GoBinaryImage.js");
var GoModuleText_js_1 = require("./GoModuleText.js");
/** Bundled format reader identity; embedded compiler versions are separate observed facts. */
exports.GO_BINARY_PROVIDER_IDENTITY = {
    id: "go-build-info",
    name: "REA Go build-information reader",
    version: "1",
};
var OPERATION = "inspect_go_binary";
var INPUT_BYTES = 256 * 1024 * 1024;
var OUTPUT_BYTES = 8 * 1024 * 1024;
var failureForPrimary = function (cause, path) {
    if (cause instanceof analysisErrorBase_js_1.AnalysisError)
        return cause;
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause.reason === "integrity")
        return new analysisErrorCore_js_1.AnalysisArtifactChangedError(OPERATION, path, cause.message, {
            cause: cause,
        });
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause.reason === "cancelled")
        return new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, {
            cause: (0, ArtifactFileOperation_js_1.artifactFileCancellationCause)(cause),
        });
    if (cause instanceof GoBinaryImage_js_1.GoBinaryResourceFailure)
        return new analysisErrorCore_js_1.AnalysisResourceConstraintError(OPERATION, cause.boundary === "search" ? "cpu" : "memory", "Selected artifact ".concat(path, ": ").concat(cause.message), { boundary: cause.boundary, maximum_bytes: cause.maximum_bytes }, { cause: cause });
    if (cause instanceof GoBinaryImage_js_1.GoBinaryFormatFailure)
        return cause.kind === "unsupported"
            ? new analysisErrorCore_js_1.AnalysisUnsupportedTargetError(OPERATION, path, cause.message, {
                cause: cause,
            })
            : new analysisErrorCore_js_1.AnalysisInputError(OPERATION, { cause: cause }, [
                {
                    path: ["path"],
                    reason: "invalid_format",
                    message: "Selected artifact ".concat(path, ": ").concat(cause.message),
                },
            ]);
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure) {
        if (cause.reason === "limit")
            return new analysisErrorCore_js_1.AnalysisResourceConstraintError(OPERATION, "file-size", cause.message, { maximum_input_bytes: INPUT_BYTES }, {
                cause: cause,
                remediationAction: "Select a suitable stable artifact within the reported input byte allowance. Do not truncate required bytes; retrying the unchanged oversized input will fail again.",
            });
        if (cause.reason === "path")
            return new analysisErrorCore_js_1.AnalysisInputError(OPERATION, { cause: cause }, [
                { path: ["path"], reason: "invalid_format", message: cause.message },
            ]);
    }
    if (cause instanceof Error && "code" in cause) {
        if (cause.code === "EACCES" || cause.code === "EPERM")
            return new analysisErrorCore_js_1.AnalysisAccessDeniedError(OPERATION, path, cause.code, {
                cause: cause,
            });
        if (["ENOENT", "ENOTDIR", "ELOOP", "ENAMETOOLONG"].includes(String(cause.code)))
            return new analysisErrorCore_js_1.AnalysisInputError(OPERATION, { cause: cause }, [
                {
                    path: ["path"],
                    reason: "invalid_value",
                    message: "Selected artifact could not be read (".concat(String(cause.code), "): ").concat(path, "."),
                },
            ]);
    }
    return new providerAdapterError_js_1.ProviderAdapterError(exports.GO_BINARY_PROVIDER_IDENTITY.id, OPERATION, {
        cause: cause,
        diagnostics: {
            path: path,
            reason: cause instanceof Error ? cause.message : String(cause),
        },
    });
};
var failureFor = function (cause, path, signal) {
    var primary = cause instanceof ArtifactFileOperation_js_1.ArtifactFileCleanupFailure &&
        cause.fileCleanupFailure.outcome.kind === "failed"
        ? failureForPrimary(cause.fileCleanupFailure.outcome.cause, path)
        : cause instanceof ArtifactFileOperation_js_1.ArtifactFileCleanupFailure && (signal === null || signal === void 0 ? void 0 : signal.aborted)
            ? new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, { cause: signal.reason })
            : failureForPrimary(cause, path);
    if (!(cause instanceof ArtifactReader_js_1.ArtifactReaderFailure) || cause.cleanup === undefined)
        return primary;
    var cleanup = new providerCleanupError_js_1.ProviderCleanupError(exports.GO_BINARY_PROVIDER_IDENTITY.id, cause.cleanup.resources, { reason: cause.cleanup.reason }, { operation: OPERATION, cause: cause });
    var error = (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(primary, cleanup, OPERATION);
    (0, ArtifactFileOperation_js_1.bindArtifactFileCleanup)(cause, error);
    return error;
};
var outputLimit = function (path) {
    return new analysisErrorCore_js_1.AnalysisResourceConstraintError(OPERATION, "transport", "Complete Go metadata for ".concat(path, " exceeds the inline output budget; no partial success is returned."), { maximum_output_bytes: OUTPUT_BYTES });
};
/** Fixed reader boundaries plus unknowns left by the observed metadata. */
var limitationsFor = function (info, module) { return __spreadArray(__spreadArray(__spreadArray(__spreadArray([
    "Embedded build metadata is observed file content, not proof of compiler identity, dependency authenticity or runtime behavior.",
    "Only Go build information is inspected; function names, source mappings, type metadata and decompiled code are not recovered.",
    "Resource guards bound stable artifact reads and cumulative header searches to 256 MiB each, aggregate embedded strings to 1 MiB, structural table decoding to 16 MiB and complete metadata payloads to 8 MiB; these are not operating-system memory or CPU limits."
], (info !== null && (info.go_version === null || info.module_text === null)
    ? [
        "Some embedded Go strings contain non-UTF8 bytes; undecodable text is null and exact source bytes are preserved as base64.",
    ]
    : []), true), (info === null
    ? [
        "No recognized Go build-info record was found in the inspected image; absent metadata does not establish that the binary is not Go.",
    ]
    : []), true), (module !== null && module.main === null
    ? [
        "Dependency coverage is unknown because no main-module record was decoded from the embedded module information, as in GOPATH-mode builds. Decoded dependency records remain visible; an empty list does not establish the absence of dependencies.",
    ]
    : []), true), ((module === null || module === void 0 ? void 0 : module.complete) === false
    ? [
        "Some embedded module-text records could not be parsed completely; their original lines are preserved and additional metadata remains unknown.",
    ]
    : []), true); };
/** Stable in-process metadata inspection without subprocesses, temporary files or Go installation. */
var GoBinaryProvider = /** @class */ (function () {
    function GoBinaryProvider() {
        this.identity = exports.GO_BINARY_PROVIDER_IDENTITY;
        _GoBinaryProvider_resources.set(this, new ArtifactResourceScope_js_1.ArtifactResourceScope());
    }
    GoBinaryProvider.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var cause_1, error;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _GoBinaryProvider_resources, "f").close()];
                    case 1:
                        _a.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        cause_1 = _a.sent();
                        if (!(cause_1 instanceof ArtifactReader_js_1.ArtifactReaderFailure) ||
                            cause_1.cleanup === undefined)
                            throw cause_1;
                        error = new providerCleanupError_js_1.ProviderCleanupError(exports.GO_BINARY_PROVIDER_IDENTITY.id, cause_1.cleanup.resources, { reason: cause_1.cleanup.reason }, { cause: cause_1, operation: OPERATION });
                        (0, ArtifactFileOperation_js_1.bindArtifactFileCleanup)(cause_1, error);
                        throw error;
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    /** Read complete compiler/module metadata while preserving original byte identity and source ranges. */
    GoBinaryProvider.prototype.inspect = function (input, options) {
        return __awaiter(this, void 0, void 0, function () {
            var cause_2;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _GoBinaryProvider_resources, "f").run(function () { return __awaiter(_this, void 0, void 0, function () {
                                var snapshot, image, info, module, report, parsed;
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0: return [4 /*yield*/, (0, readStableArtifact_js_1.readStableArtifact)(input.path, INPUT_BYTES, options === null || options === void 0 ? void 0 : options.signal, undefined, __classPrivateFieldGet(this, _GoBinaryProvider_resources, "f"))];
                                        case 1:
                                            snapshot = _a.sent();
                                            (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(options === null || options === void 0 ? void 0 : options.signal);
                                            image = (0, GoBinaryImage_js_1.readGoBinaryImage)(snapshot.bytes);
                                            info = image.build_info;
                                            if (info !== null &&
                                                ((info.module_text !== null &&
                                                    Buffer.byteLength(info.module_text) > OUTPUT_BYTES) ||
                                                    Buffer.byteLength(info.module_bytes_base64) > OUTPUT_BYTES))
                                                throw outputLimit(input.path);
                                            module = info === null
                                                ? null
                                                : info.module_text === null
                                                    ? (0, GoModuleText_js_1.parseGoModuleBytes)(Buffer.from(info.module_bytes_base64, "base64").subarray(16, -16))
                                                    : (0, GoModuleText_js_1.parseGoModuleText)(info.module_text);
                                            report = __assign(__assign({}, image), { artifact: {
                                                    path: input.path,
                                                    sha256: snapshot.sha256,
                                                    bytes: snapshot.bytes.length,
                                                }, build_info: info === null ? null : __assign(__assign({}, info), { module: module }), limitations: limitationsFor(info, module) });
                                            if (Buffer.byteLength(JSON.stringify(report), "utf8") > OUTPUT_BYTES)
                                                throw outputLimit(input.path);
                                            parsed = goBinary_js_1.goBinarySchema.safeParse(report);
                                            if (!parsed.success)
                                                throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Go reader produced invalid source ranges or report values.", { cause: parsed.error });
                                            (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(options === null || options === void 0 ? void 0 : options.signal);
                                            return [2 /*return*/, (0, result_js_1.ok)(parsed.data)];
                                    }
                                });
                            }); })];
                    case 1: return [2 /*return*/, _a.sent()];
                    case 2:
                        cause_2 = _a.sent();
                        return [2 /*return*/, (0, result_js_1.err)(failureFor(cause_2, input.path, options === null || options === void 0 ? void 0 : options.signal))];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    return GoBinaryProvider;
}());
exports.GoBinaryProvider = GoBinaryProvider;
_GoBinaryProvider_resources = new WeakMap();
