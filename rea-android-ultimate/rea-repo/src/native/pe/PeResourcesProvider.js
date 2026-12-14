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
var _PeResourcesProvider_resources;
Object.defineProperty(exports, "__esModule", { value: true });
exports.inputBudgetRemediation = exports.PeResourcesProvider = void 0;
var ArtifactReader_js_1 = require("../../artifacts/ArtifactReader.js");
var readStableArtifact_js_1 = require("../../artifacts/readStableArtifact.js");
var ArtifactFileOperation_js_1 = require("../../artifacts/ArtifactFileOperation.js");
var ArtifactResourceScope_js_1 = require("../../artifacts/ArtifactResourceScope.js");
var analysisErrorCleanup_js_1 = require("../../domain/analysisErrorCleanup.js");
var artifactOperationError_js_1 = require("../../domain/artifactOperationError.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var peResources_js_1 = require("../../domain/native/peResources.js");
var result_js_1 = require("../../domain/result.js");
var providerCleanupError_js_1 = require("../../domain/providerCleanupError.js");
var InvestigationProviders_js_1 = require("../../application/InvestigationProviders.js");
var PeResourceParser_js_1 = require("./PeResourceParser.js");
/** Portable parser over one bounded, identity-checked regular file. */
var PeResourcesProvider = /** @class */ (function () {
    function PeResourcesProvider() {
        this.identity = InvestigationProviders_js_1.PE_RESOURCES_PROVIDER;
        _PeResourcesProvider_resources.set(this, new ArtifactResourceScope_js_1.ArtifactResourceScope());
    }
    PeResourcesProvider.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var cause_1, error;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _PeResourcesProvider_resources, "f").close()];
                    case 1:
                        _a.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        cause_1 = _a.sent();
                        if (!(cause_1 instanceof ArtifactReader_js_1.ArtifactReaderFailure) ||
                            cause_1.cleanup === undefined)
                            throw cause_1;
                        error = new providerCleanupError_js_1.ProviderCleanupError(InvestigationProviders_js_1.PE_RESOURCES_PROVIDER.id, cause_1.cleanup.resources, { reason: cause_1.cleanup.reason }, { cause: cause_1, operation: "inspect_pe_resources" });
                        (0, ArtifactFileOperation_js_1.bindArtifactFileCleanup)(cause_1, error);
                        throw error;
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    PeResourcesProvider.prototype.inspect = function (input, options) {
        return __awaiter(this, void 0, void 0, function () {
            var cause_2;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _PeResourcesProvider_resources, "f").run(function () { return __awaiter(_this, void 0, void 0, function () {
                                var snapshot, _a;
                                return __generator(this, function (_b) {
                                    switch (_b.label) {
                                        case 0: return [4 /*yield*/, (0, readStableArtifact_js_1.readStableArtifact)(input.path, input.max_file_bytes, options === null || options === void 0 ? void 0 : options.signal, undefined, __classPrivateFieldGet(this, _PeResourcesProvider_resources, "f"))];
                                        case 1:
                                            snapshot = _b.sent();
                                            _a = result_js_1.ok;
                                            return [4 /*yield*/, (0, PeResourceParser_js_1.parsePeResources)(snapshot.bytes, {
                                                    path: input.path,
                                                    sha256: snapshot.sha256,
                                                    bytes: snapshot.bytes.length,
                                                }, input, options === null || options === void 0 ? void 0 : options.signal)];
                                        case 2: return [2 /*return*/, _a.apply(void 0, [_b.sent()])];
                                    }
                                });
                            }); })];
                    case 1: return [2 /*return*/, _a.sent()];
                    case 2:
                        cause_2 = _a.sent();
                        return [2 /*return*/, (0, result_js_1.err)(peResourcesFailure(cause_2, input, options === null || options === void 0 ? void 0 : options.signal))];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    return PeResourcesProvider;
}());
exports.PeResourcesProvider = PeResourcesProvider;
_PeResourcesProvider_resources = new WeakMap();
/**
 * Remediation for a caller-selected budget refusal. At the schema ceiling
 * there is no value left to raise the bound to, so the advice names the
 * ceiling instead of an impossible raise.
 */
var inputBudgetRemediation = function (boundary, input) {
    return boundary === "file-size"
        ? input.max_file_bytes >= peResources_js_1.MAX_INSPECT_PE_FILE_BYTES
            ? "The image exceeds the ".concat(String(peResources_js_1.MAX_INSPECT_PE_FILE_BYTES), "-byte input ceiling this operation accepts; select a smaller artifact.")
            : "Raise max_file_bytes above ".concat(String(input.max_file_bytes), " bytes or select a smaller artifact; the limit is the caller-selected input read budget.")
        : input.max_entries >= peResources_js_1.MAX_INSPECT_PE_DIRECTORY_ENTRIES
            ? "The image exceeds the ".concat(String(peResources_js_1.MAX_INSPECT_PE_DIRECTORY_ENTRIES), "-entry resource-directory ceiling this operation accepts; select a smaller artifact.")
            : "Raise max_entries above ".concat(String(input.max_entries), " or select a smaller artifact; the limit is the caller-selected resource directory entry budget.");
};
exports.inputBudgetRemediation = inputBudgetRemediation;
var peResourcesFailurePrimary = function (cause, input) {
    var _a;
    var operation = "inspect_pe_resources";
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause.reason === "integrity")
        return new analysisErrorCore_js_1.AnalysisArtifactChangedError(operation, input.path, cause.message, { cause: cause });
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause.reason === "cancelled")
        return new analysisErrorCore_js_1.AnalysisCancelledError(operation, {
            cause: (0, ArtifactFileOperation_js_1.artifactFileCancellationCause)(cause),
        });
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure) {
        // An input byte budget is a file-size bound, not a memory constraint, and
        // an entry budget is a capacity bound. Report what was actually exceeded.
        if (cause.reason === "limit")
            return new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, (_a = cause.boundary) !== null && _a !== void 0 ? _a : "memory", cause.message, {
                max_file_bytes: input.max_file_bytes,
                max_entries: input.max_entries,
            }, __assign({ cause: cause }, (cause.boundary === undefined || cause.boundary === "memory"
                ? {}
                : {
                    retryable: false,
                    remediationAction: (0, exports.inputBudgetRemediation)(cause.boundary, input),
                })));
        if (cause.reason === "path" || cause.reason === "format")
            return new analysisErrorCore_js_1.AnalysisInputError(operation, { cause: cause }, [
                {
                    path: ["path"],
                    reason: "invalid_format",
                    message: cause.message,
                },
            ]);
    }
    if (cause instanceof Error && "code" in cause) {
        if (cause.code === "EACCES" || cause.code === "EPERM")
            return new analysisErrorCore_js_1.AnalysisAccessDeniedError(operation, input.path, cause.code, {
                cause: cause,
            });
        if (cause.code === "ENOENT" || cause.code === "ENOTDIR")
            return new analysisErrorCore_js_1.AnalysisInputError(operation, { cause: cause }, [
                {
                    path: ["path"],
                    reason: "invalid_value",
                    message: "Selected PE image could not be read (".concat(cause.code, "): ").concat(input.path, "."),
                },
            ]);
    }
    return new artifactOperationError_js_1.ArtifactOperationError(operation, cause instanceof ArtifactReader_js_1.ArtifactReaderFailure ? cause.reason : "io", undefined, cause instanceof Error ? cause.message : "PE artifact inspection failed.", { cause: cause });
};
var peResourcesFailure = function (cause, input, signal) {
    var primary = cause instanceof ArtifactFileOperation_js_1.ArtifactFileCleanupFailure &&
        cause.fileCleanupFailure.outcome.kind === "failed"
        ? peResourcesFailurePrimary(cause.fileCleanupFailure.outcome.cause, input)
        : cause instanceof ArtifactFileOperation_js_1.ArtifactFileCleanupFailure && (signal === null || signal === void 0 ? void 0 : signal.aborted)
            ? new analysisErrorCore_js_1.AnalysisCancelledError("inspect_pe_resources", {
                cause: signal.reason,
            })
            : peResourcesFailurePrimary(cause, input);
    if (!(cause instanceof ArtifactReader_js_1.ArtifactReaderFailure) || cause.cleanup === undefined)
        return primary;
    var cleanup = new providerCleanupError_js_1.ProviderCleanupError(InvestigationProviders_js_1.PE_RESOURCES_PROVIDER.id, cause.cleanup.resources, { reason: cause.cleanup.reason }, { operation: "inspect_pe_resources", cause: cause });
    var error = (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(primary, cleanup, "inspect_pe_resources");
    (0, ArtifactFileOperation_js_1.bindArtifactFileCleanup)(cause, error);
    return error;
};
