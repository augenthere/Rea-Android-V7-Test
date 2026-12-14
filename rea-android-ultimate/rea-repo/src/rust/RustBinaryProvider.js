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
var _RustBinaryProvider_resources;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RustBinaryProvider = exports.RUST_BINARY_PROVIDER_IDENTITY = void 0;
var readStableArtifact_js_1 = require("../artifacts/readStableArtifact.js");
var ArtifactFileOperation_js_1 = require("../artifacts/ArtifactFileOperation.js");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var rustBinary_js_1 = require("../domain/rust/rustBinary.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var result_js_1 = require("../domain/result.js");
var RustBinaryImage_js_1 = require("./RustBinaryImage.js");
var RustAuditableReader_js_1 = require("./RustAuditableReader.js");
/** Bundled reader identity. Embedded package versions are separate observed facts. */
exports.RUST_BINARY_PROVIDER_IDENTITY = {
    id: "rust-auditable",
    name: "REA Rust dependency reader",
    version: "1",
};
var OPERATION = "inspect_rust_binary";
/** Stable in-process dependency inspection without subprocesses, temporary files, or a Rust toolchain. */
var RustBinaryProvider = /** @class */ (function () {
    function RustBinaryProvider() {
        this.identity = exports.RUST_BINARY_PROVIDER_IDENTITY;
        _RustBinaryProvider_resources.set(this, new ArtifactResourceScope_js_1.ArtifactResourceScope());
    }
    RustBinaryProvider.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var cause_1, error;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _RustBinaryProvider_resources, "f").close()];
                    case 1:
                        _a.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        cause_1 = _a.sent();
                        if (!(cause_1 instanceof ArtifactReader_js_1.ArtifactReaderFailure) ||
                            cause_1.cleanup === undefined)
                            throw cause_1;
                        error = new providerCleanupError_js_1.ProviderCleanupError(exports.RUST_BINARY_PROVIDER_IDENTITY.id, cause_1.cleanup.resources, { reason: cause_1.cleanup.reason }, { cause: cause_1, operation: OPERATION });
                        (0, ArtifactFileOperation_js_1.bindArtifactFileCleanup)(cause_1, error);
                        throw error;
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    /** Read one dependency section and any inferred rustc commit from the selected file. */
    RustBinaryProvider.prototype.inspect = function (input, options) {
        return __awaiter(this, void 0, void 0, function () {
            var cause_2;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _RustBinaryProvider_resources, "f").run(function () { return __awaiter(_this, void 0, void 0, function () {
                                var snapshot, image, report, parsed;
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0: return [4 /*yield*/, (0, readStableArtifact_js_1.readStableArtifact)(input.path, RustAuditableReader_js_1.RUST_BINARY_INPUT_BYTES, options === null || options === void 0 ? void 0 : options.signal, undefined, __classPrivateFieldGet(this, _RustBinaryProvider_resources, "f"))];
                                        case 1:
                                            snapshot = _a.sent();
                                            (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(options === null || options === void 0 ? void 0 : options.signal);
                                            image = (0, RustBinaryImage_js_1.readRustBinaryImage)(snapshot.bytes);
                                            report = __assign(__assign({}, image), { artifact: {
                                                    path: input.path,
                                                    sha256: snapshot.sha256,
                                                    bytes: snapshot.bytes.length,
                                                }, limitations: limitationsFor(image) });
                                            if (Buffer.byteLength(JSON.stringify(report), "utf8") > RustAuditableReader_js_1.RUST_OUTPUT_BYTES)
                                                throw outputLimit(input.path);
                                            parsed = rustBinary_js_1.rustBinarySchema.safeParse(report);
                                            if (!parsed.success)
                                                throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Rust reader produced an invalid dependency report.", { cause: parsed.error });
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
    return RustBinaryProvider;
}());
exports.RustBinaryProvider = RustBinaryProvider;
_RustBinaryProvider_resources = new WeakMap();
var outputLimit = function (path) {
    return new analysisErrorCore_js_1.AnalysisResourceConstraintError(OPERATION, "transport", "Complete Rust metadata for ".concat(path, " exceeds the inline output budget; no partial success is returned."), { maximum_output_bytes: RustAuditableReader_js_1.RUST_OUTPUT_BYTES });
};
var limitationsFor = function (image) {
    var _a, _b;
    return __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([
        "Embedded dependency metadata is file content. It does not authenticate package names, versions, sources, or the compiler that produced the binary.",
        "Only the .dep-v0 dependency section and read-only compiler path strings are inspected. Functions, types, and runtime behavior are not recovered.",
        "Resource guards bound the selected file to 256 MiB, a dependency section to 1 MiB, inflated JSON to the smaller of 8 MiB and 64 times the section size, and the complete report to 8 MiB. Package and dependency counts are admitted against that output budget before schema cloning, graph objects, or reverse-edge allocation."
    ], (image.auditable_metadata === null
        ? [
            "No .dep-v0 section was found. Absence of .dep-v0 does not mean the binary has no dependencies.",
        ]
        : []), true), unknownFormatLimitation((_a = image.auditable_metadata) === null || _a === void 0 ? void 0 : _a.format_version), true), (((_b = image.auditable_metadata) === null || _b === void 0 ? void 0 : _b.packages.some(function (pkg) { return pkg.kind === null; }))
        ? [
            "An omitted package kind is left null. The embedded format treats an omitted kind as runtime, and that default was not stored in the section.",
        ]
        : []), true), (image.auditable_metadata !== null &&
        image.auditable_metadata.cyclic_dependency_indices.length > 0
        ? [
            "Dependency indices contain a cycle. The cycle is reported and was not traversed.",
        ]
        : []), true), rustcLimitation(image.rustc_commit), true);
};
var unknownFormatLimitation = function (format) {
    if (format === null || format === undefined)
        return [];
    var preceding = 0;
    for (var _i = 0, RUST_AUDITABLE_FORMAT_VERSIONS_1 = rustBinary_js_1.RUST_AUDITABLE_FORMAT_VERSIONS; _i < RUST_AUDITABLE_FORMAT_VERSIONS_1.length; _i++) {
        var known = RUST_AUDITABLE_FORMAT_VERSIONS_1[_i];
        if (known === format)
            return [];
        if (known < format)
            preceding = known;
    }
    return [
        "cargo-auditable format revision ".concat(format, " is unknown. Its schema directs readers to interpret it using the highest known preceding revision (").concat(preceding, "); this specific revision has not been independently verified."),
    ];
};
var rustcLimitation = function (commit) {
    if (commit === null)
        return [
            "No /rustc/<40-hex>/ path was found in read-only data, so a rustc commit hash is unknown.",
        ];
    if (commit.hashes.length === 1)
        return [
            "The rustc commit hash is inferred from a /rustc/<40-hex>/ path in read-only data. It does not by itself prove which compiler produced the binary.",
        ];
    return [
        "Read-only data contains more than one /rustc/<40-hex>/ path, so a single rustc commit is unknown.",
    ];
};
var failureForPrimary = function (cause, path) {
    if (cause instanceof analysisErrorBase_js_1.AnalysisError)
        return cause;
    if (cause instanceof RustAuditableReader_js_1.RustAuditableResourceFailure)
        return new analysisErrorCore_js_1.AnalysisResourceConstraintError(OPERATION, cause.constraint.resource, "Selected artifact ".concat(path, ": ").concat(cause.message), cause.constraint.reported_limits, { cause: cause });
    if (cause instanceof RustAuditableReader_js_1.RustAuditableFormatFailure)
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
    return artifactFailure(cause, path);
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
    var cleanup = new providerCleanupError_js_1.ProviderCleanupError(exports.RUST_BINARY_PROVIDER_IDENTITY.id, cause.cleanup.resources, { reason: cause.cleanup.reason }, { cause: cause, operation: OPERATION });
    var error = (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(primary, cleanup, OPERATION);
    (0, ArtifactFileOperation_js_1.bindArtifactFileCleanup)(cause, error);
    return error;
};
var artifactFailure = function (cause, path) {
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure)
        return artifactReaderFailure(cause, path);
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
    return new providerAdapterError_js_1.ProviderAdapterError(exports.RUST_BINARY_PROVIDER_IDENTITY.id, OPERATION, {
        cause: cause,
        diagnostics: {
            path: path,
            reason: cause instanceof Error ? cause.message : String(cause),
        },
    });
};
var artifactReaderFailure = function (cause, path) {
    if (cause.reason === "integrity")
        return new analysisErrorCore_js_1.AnalysisArtifactChangedError(OPERATION, path, cause.message, {
            cause: cause,
        });
    if (cause.reason === "cancelled")
        return new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, { cause: cause.cause });
    if (cause.reason === "limit")
        return new analysisErrorCore_js_1.AnalysisResourceConstraintError(OPERATION, "file-size", cause.message, { maximum_input_bytes: RustAuditableReader_js_1.RUST_BINARY_INPUT_BYTES }, { cause: cause });
    if (cause.reason === "path")
        return new analysisErrorCore_js_1.AnalysisInputError(OPERATION, { cause: cause }, [
            { path: ["path"], reason: "invalid_format", message: cause.message },
        ]);
    return new providerAdapterError_js_1.ProviderAdapterError(exports.RUST_BINARY_PROVIDER_IDENTITY.id, OPERATION, {
        cause: cause,
        diagnostics: { path: path, reason: cause.message },
    });
};
