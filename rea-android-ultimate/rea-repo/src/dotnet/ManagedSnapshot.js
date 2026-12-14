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
exports.managedCleanupError = exports.hashManagedSource = exports.readManagedSnapshot = exports.MAX_MANAGED_SNAPSHOT_BYTES = void 0;
var node_crypto_1 = require("node:crypto");
var InvestigationProviders_js_1 = require("../application/InvestigationProviders.js");
var BinaryTargetResolver_js_1 = require("../application/BinaryTargetResolver.js");
var RegularFileRead_js_1 = require("../application/RegularFileRead.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var evidenceErrors_js_1 = require("../domain/evidenceErrors.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var BoundedFileBytes_js_1 = require("../process/BoundedFileBytes.js");
// Managed static inspection retains the complete PE snapshot in memory.
exports.MAX_MANAGED_SNAPSHOT_BYTES = 128 * 1024 * 1024;
var managedSnapshotCapacityError = function (operation) {
    return new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "memory", "Managed static inspection requires an eagerly retained PE snapshot within its input byte budget.", { max_snapshot_bytes: exports.MAX_MANAGED_SNAPSHOT_BYTES });
};
var readManagedSnapshot = function (path_1, operation_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([path_1, operation_1], args_1, true), void 0, function (path, operation, options) {
        if (options === void 0) { options = {}; }
        return __generator(this, function (_a) {
            return [2 /*return*/, readManagedFile(path, operation, function (handle, metadata) { return __awaiter(void 0, void 0, void 0, function () {
                    var signal, bytes;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                signal = options.signal;
                                if (metadata.size > exports.MAX_MANAGED_SNAPSHOT_BYTES)
                                    throw managedSnapshotCapacityError(operation);
                                return [4 /*yield*/, (0, BoundedFileBytes_js_1.readBoundedFileBytes)(handle, exports.MAX_MANAGED_SNAPSHOT_BYTES, signal)];
                            case 1:
                                bytes = _a.sent();
                                if (bytes === undefined)
                                    throw managedSnapshotCapacityError(operation);
                                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                                return [2 /*return*/, {
                                        byteLength: bytes.length,
                                        sha256: (0, node_crypto_1.createHash)("sha256").update(bytes).digest("hex"),
                                        bytes: bytes,
                                    }];
                        }
                    });
                }); }, options)];
        });
    });
};
exports.readManagedSnapshot = readManagedSnapshot;
var hashManagedSource = function (path_1, operation_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([path_1, operation_1], args_1, true), void 0, function (path, operation, options) {
        if (options === void 0) { options = {}; }
        return __generator(this, function (_a) {
            return [2 /*return*/, readManagedFile(path, operation, function (handle, metadata) { return __awaiter(void 0, void 0, void 0, function () {
                    var signal, digest, byteLength, chunk, bytesRead;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                signal = options.signal;
                                if (metadata.size > exports.MAX_MANAGED_SNAPSHOT_BYTES)
                                    throw managedSnapshotCapacityError(operation);
                                digest = (0, node_crypto_1.createHash)("sha256");
                                byteLength = 0;
                                chunk = Buffer.allocUnsafe(64 * 1024);
                                _a.label = 1;
                            case 1:
                                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                                return [4 /*yield*/, handle.read(chunk, 0, Math.min(chunk.length, exports.MAX_MANAGED_SNAPSHOT_BYTES - byteLength + 1), null)];
                            case 2:
                                bytesRead = (_a.sent()).bytesRead;
                                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                                if (bytesRead === 0)
                                    return [3 /*break*/, 4];
                                if (bytesRead > exports.MAX_MANAGED_SNAPSHOT_BYTES - byteLength)
                                    throw managedSnapshotCapacityError(operation);
                                byteLength += bytesRead;
                                digest.update(chunk.subarray(0, bytesRead));
                                _a.label = 3;
                            case 3: return [3 /*break*/, 1];
                            case 4: return [2 /*return*/, { byteLength: byteLength, sha256: digest.digest("hex") }];
                        }
                    });
                }); }, options)];
        });
    });
};
exports.hashManagedSource = hashManagedSource;
var readManagedFile = function (path, operation, read, options) {
    return (0, RegularFileRead_js_1.withRegularFile)(path, read, options).catch(function (cause) {
        throw normalizeManagedReadFailure(cause, path, operation, options.signal);
    });
};
/** Keep cleanup ownership and the original typed read failure at this boundary. */
var normalizeManagedReadFailure = function (cause, fallbackPath, operation, signal) {
    // An exact caller reason is opaque, even if it resembles a cleanup record.
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true && cause === signal.reason)
        return normalizeReadFailure(cause, fallbackPath, operation, signal);
    var cleanupError = (0, exports.managedCleanupError)(cause, fallbackPath, operation, signal);
    if (cleanupError !== undefined)
        return cleanupError;
    return normalizeReadFailure(cause, fallbackPath, operation, signal);
};
/** Project cleanup failures owned by managed file reads or their shared scope. */
var managedCleanupError = function (cause, fallbackPath, operation, signal) {
    if (cause instanceof RegularFileRead_js_1.RegularFileCleanupFailure) {
        var cleanup = new providerCleanupError_js_1.ProviderCleanupError(InvestigationProviders_js_1.MANAGED_STATIC_PROVIDER.id, [cause.path], { reason: "A managed input file handle could not be closed" }, { cause: cause, operation: operation });
        var failure = cause.outcome.kind === "failed"
            ? normalizeReadFailure(cause.outcome.cause, cause.path, operation, signal)
            : undefined;
        return failure instanceof analysisErrorBase_js_1.AnalysisError
            ? (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(failure, cleanup, operation)
            : cleanup;
    }
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause.cleanup !== undefined)
        return new providerCleanupError_js_1.ProviderCleanupError(InvestigationProviders_js_1.MANAGED_STATIC_PROVIDER.id, cause.cleanup.resources.length > 0
            ? cause.cleanup.resources
            : [fallbackPath], { reason: cause.cleanup.reason }, { cause: cause, operation: operation });
    return undefined;
};
exports.managedCleanupError = managedCleanupError;
var normalizeReadFailure = function (cause, path, operation, signal) {
    var _a;
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true && cause === signal.reason)
        return new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: cause });
    if (cause instanceof RegularFile_js_1.RegularFileChangedError)
        return new evidenceErrors_js_1.EvidenceIntegrityError("Managed source changed while ".concat(operation, " was reading ").concat(path, "."), { cause: cause });
    if (cause instanceof analysisErrorBase_js_1.AnalysisError)
        return cause;
    return ((_a = (0, BinaryTargetResolver_js_1.classifyBinaryTargetFilesystemFailure)(path, cause)) !== null && _a !== void 0 ? _a : ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true
        ? new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: cause })
        : cause));
};
