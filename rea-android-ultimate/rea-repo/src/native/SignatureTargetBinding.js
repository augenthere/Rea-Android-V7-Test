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
exports.verifySignatureTarget = exports.withSignatureTarget = void 0;
var node_crypto_1 = require("node:crypto");
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var result_js_1 = require("../domain/result.js");
var OwnedFileHandle_js_1 = require("../filesystem/OwnedFileHandle.js");
var PrivateRuntimeRoot_js_1 = require("../process/PrivateRuntimeRoot.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var NativeMacOSProviderMetadata_js_1 = require("./NativeMacOSProviderMetadata.js");
var identity = function (stat) {
    return [stat.dev, stat.ino, stat.size, stat.mtimeNs, stat.ctimeNs].join(":");
};
var changedTarget = function (target, reason) {
    return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisArtifactChangedError("inspect_signature", target.path, reason));
};
var signatureReadFailure = function (target, cause) {
    if (cause instanceof analysisErrorBase_js_1.AnalysisError)
        return cause;
    var code = cause instanceof Error && "code" in cause ? cause.code : undefined;
    if (code === "EACCES" || code === "EPERM")
        return new analysisErrorCore_js_1.AnalysisAccessDeniedError("inspect_signature", target.path, code, { cause: cause });
    if (code === "ENOENT" || code === "ENOTDIR" || code === "ELOOP")
        return new analysisErrorCore_js_1.AnalysisArtifactChangedError("inspect_signature", target.path, "Registered signature target is no longer readable (".concat(code, "): ").concat(target.path), { cause: cause });
    return new providerAdapterError_js_1.ProviderAdapterError(NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY.id, "inspect_signature", {
        cause: cause,
        diagnostics: {
            path: target.path,
            phase: "target-version-binding",
            system_code: typeof code === "string" ? code : null,
            reason: cause instanceof Error ? cause.message : String(cause),
        },
    });
};
/** Inspect a digest-verified private copy, releasing it on every exit path. */
var withSignatureTarget = function (target_1, resources_1, inspect_1, signal_1) {
    var args_1 = [];
    for (var _i = 4; _i < arguments.length; _i++) {
        args_1[_i - 4] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([target_1, resources_1, inspect_1, signal_1], args_1, true), void 0, function (target, resources, inspect, signal, createRoot) {
        var cause_1, retained;
        if (createRoot === void 0) { createRoot = function () {
            return PrivateRuntimeRoot_js_1.PrivateRuntimeRoot.create({ prefix: "rea-signature-" });
        }; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, resources.run(function () { return __awaiter(void 0, void 0, void 0, function () {
                            var root, cause_2, owner, result, binding, cause_3, cause_4, cleanup;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        _a.trys.push([0, 2, , 3]);
                                        signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                                        return [4 /*yield*/, createRoot()];
                                    case 1:
                                        root = _a.sent();
                                        return [3 /*break*/, 3];
                                    case 2:
                                        cause_2 = _a.sent();
                                        return [2 /*return*/, (0, result_js_1.err)((signal === null || signal === void 0 ? void 0 : signal.aborted)
                                                ? new analysisErrorCore_js_1.AnalysisCancelledError("inspect_signature")
                                                : snapshotFailure(target, "create", cause_2))];
                                    case 3:
                                        owner = {
                                            kind: "private-runtime-root",
                                            root: root,
                                            resource: root.path,
                                        };
                                        _a.label = 4;
                                    case 4:
                                        _a.trys.push([4, 10, , 11]);
                                        return [4 /*yield*/, bindSignatureTarget(target, (0, node_path_1.join)(root.path, (0, node_path_1.basename)(target.path)), resources, signal)];
                                    case 5:
                                        binding = _a.sent();
                                        if (!!binding.ok) return [3 /*break*/, 6];
                                        result = binding;
                                        return [3 /*break*/, 9];
                                    case 6:
                                        _a.trys.push([6, 8, , 9]);
                                        return [4 /*yield*/, inspect(binding.value)];
                                    case 7:
                                        result = _a.sent();
                                        return [3 /*break*/, 9];
                                    case 8:
                                        cause_3 = _a.sent();
                                        result = (0, result_js_1.err)(cause_3 instanceof analysisErrorBase_js_1.AnalysisError
                                            ? cause_3
                                            : new analysisErrorCore_js_1.AnalysisOutputError("inspect_signature", "Native output parsing failed", { cause: cause_3 }));
                                        return [3 /*break*/, 9];
                                    case 9: return [3 /*break*/, 11];
                                    case 10:
                                        cause_4 = _a.sent();
                                        result = (0, result_js_1.err)(cause_4 instanceof analysisErrorBase_js_1.AnalysisError
                                            ? cause_4
                                            : signatureReadFailure(target, cause_4));
                                        return [3 /*break*/, 11];
                                    case 11: return [4 /*yield*/, resources.release(owner)];
                                    case 12:
                                        cleanup = _a.sent();
                                        if (cleanup.kind === "failed")
                                            return [2 /*return*/, combineCleanupFailure(target, result, [root.path], cleanup.cause, "cleanup")];
                                        return [2 /*return*/, result];
                                }
                            });
                        }); })];
                case 1: return [2 /*return*/, _a.sent()];
                case 2:
                    cause_1 = _a.sent();
                    if (cause_1 instanceof analysisErrorBase_js_1.AnalysisError)
                        return [2 /*return*/, (0, result_js_1.err)(cause_1)];
                    retained = cause_1 instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause_1.cleanup !== undefined
                        ? cause_1.cleanup
                        : undefined;
                    if (retained !== undefined)
                        return [2 /*return*/, combineCleanupFailure(target, (0, result_js_1.err)((signal === null || signal === void 0 ? void 0 : signal.aborted)
                                ? new analysisErrorCore_js_1.AnalysisCancelledError("inspect_signature")
                                : signatureReadFailure(target, cause_1)), retained.resources, cause_1, "retry")];
                    return [2 /*return*/, (0, result_js_1.err)((signal === null || signal === void 0 ? void 0 : signal.aborted)
                            ? new analysisErrorCore_js_1.AnalysisCancelledError("inspect_signature")
                            : signatureReadFailure(target, cause_1))];
                case 3: return [2 /*return*/];
            }
        });
    });
};
exports.withSignatureTarget = withSignatureTarget;
var combineCleanupFailure = function (target, primary, resources, cause, phase) {
    var cleanup = new providerCleanupError_js_1.ProviderCleanupError(NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY.id, resources, {
        reason: cause instanceof Error ? cause.message : String(cause),
        phase: "signature-snapshot-".concat(phase),
        path: target.path,
    }, { operation: "inspect_signature", cause: cause });
    return primary.ok
        ? (0, result_js_1.err)(cleanup)
        : (0, result_js_1.err)((0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(primary.error, cleanup, "inspect_signature"));
};
var snapshotFailure = function (target, phase, cause) {
    return new providerAdapterError_js_1.ProviderAdapterError(NativeMacOSProviderMetadata_js_1.NATIVE_MACOS_PROVIDER_IDENTITY.id, "inspect_signature", {
        cause: cause,
        diagnostics: {
            path: target.path,
            phase: "signature-snapshot-".concat(phase),
            reason: cause instanceof Error ? cause.message : String(cause),
        },
    });
};
var snapshotIO = function (target, phase, operation) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_5;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, operation()];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                cause_5 = _a.sent();
                throw snapshotFailure(target, phase, cause_5);
            case 3: return [2 /*return*/];
        }
    });
}); };
var copySignatureBytes = function (target, source, snapshot, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var size, hash, chunk, position, _loop_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                size = Number(source.stat.size);
                if (!Number.isSafeInteger(size))
                    throw new analysisErrorCore_js_1.AnalysisResourceConstraintError("inspect_signature", "file-size", "Signature target size is not exactly representable: ".concat(target.path), null);
                hash = (0, node_crypto_1.createHash)("sha256");
                chunk = Buffer.alloc(64 * 1024);
                position = 0;
                _loop_1 = function () {
                    var bytesRead, bytes;
                    return __generator(this, function (_b) {
                        switch (_b.label) {
                            case 0:
                                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                                return [4 /*yield*/, source.file.read(chunk, 0, Math.min(chunk.length, size - position), position)];
                            case 1:
                                bytesRead = (_b.sent()).bytesRead;
                                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                                if (bytesRead === 0)
                                    throw new analysisErrorCore_js_1.AnalysisArtifactChangedError("inspect_signature", target.path, "Signature target was truncated while hashing: ".concat(target.path));
                                bytes = chunk.subarray(0, bytesRead);
                                hash.update(bytes);
                                // writeFile retries short writes; memory remains bounded to this chunk.
                                return [4 /*yield*/, snapshotIO(target, "write", function () { return snapshot.writeFile(bytes); })];
                            case 2:
                                // writeFile retries short writes; memory remains bounded to this chunk.
                                _b.sent();
                                position += bytesRead;
                                return [2 /*return*/];
                        }
                    });
                };
                _a.label = 1;
            case 1:
                if (!(position < size)) return [3 /*break*/, 3];
                return [5 /*yield**/, _loop_1()];
            case 2:
                _a.sent();
                return [3 /*break*/, 1];
            case 3: return [2 /*return*/, hash.digest("hex")];
        }
    });
}); };
/** Hash and copy the same descriptor bytes, without reopening the mutable path. */
var bindSignatureTarget = function (target, snapshotPath, resources, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var sourceOwner, snapshotOwner, perform, result, cleanupFailures, _i, _a, _b, owner, path, cleanup, cause;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                perform = function () { return __awaiter(void 0, void 0, void 0, function () {
                    var before, file, opened, snapshot_1, observed, after, current, cause_6;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                _a.trys.push([0, 9, , 10]);
                                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                                return [4 /*yield*/, (0, promises_1.lstat)(target.path, { bigint: true })];
                            case 1:
                                before = _a.sent();
                                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                                if (!before.isFile() || before.isSymbolicLink())
                                    return [2 /*return*/, changedTarget(target, "Signature target is no longer a regular file: ".concat(target.path))];
                                return [4 /*yield*/, (0, promises_1.open)(target.path, node_fs_1.constants.O_RDONLY | node_fs_1.constants.O_NOFOLLOW | node_fs_1.constants.O_NONBLOCK)];
                            case 2:
                                file = _a.sent();
                                sourceOwner = new OwnedFileHandle_js_1.OwnedFileHandle(file);
                                return [4 /*yield*/, file.stat({ bigint: true })];
                            case 3:
                                opened = _a.sent();
                                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                                if (identity(opened) !== identity(before))
                                    return [2 /*return*/, changedTarget(target, "Signature target changed before open: ".concat(target.path))];
                                return [4 /*yield*/, snapshotIO(target, "create-file", function () {
                                        return (0, promises_1.open)(snapshotPath, "wx", 384);
                                    })];
                            case 4:
                                snapshot_1 = _a.sent();
                                snapshotOwner = new OwnedFileHandle_js_1.OwnedFileHandle(snapshot_1);
                                return [4 /*yield*/, copySignatureBytes(target, { file: file, stat: opened }, snapshot_1, signal)];
                            case 5:
                                observed = _a.sent();
                                if (observed !== target.sha256)
                                    return [2 /*return*/, changedTarget(target, "Signature target digest changed: ".concat(target.path, "; expected ").concat(target.sha256, ", observed ").concat(observed))];
                                return [4 /*yield*/, file.stat({ bigint: true })];
                            case 6:
                                after = _a.sent();
                                return [4 /*yield*/, (0, promises_1.lstat)(target.path, { bigint: true })];
                            case 7:
                                current = _a.sent();
                                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                                if (identity(after) !== identity(opened) ||
                                    identity(current) !== identity(opened))
                                    return [2 /*return*/, changedTarget(target, "Signature target changed while establishing its version: ".concat(target.path))];
                                return [4 /*yield*/, snapshotIO(target, "seal", function () { return snapshot_1.chmod(256); })];
                            case 8:
                                _a.sent();
                                return [2 /*return*/, (0, result_js_1.ok)({ identity: identity(opened), snapshotPath: snapshotPath })];
                            case 9:
                                cause_6 = _a.sent();
                                return [2 /*return*/, (0, result_js_1.err)((signal === null || signal === void 0 ? void 0 : signal.aborted)
                                        ? new analysisErrorCore_js_1.AnalysisCancelledError("inspect_signature")
                                        : signatureReadFailure(target, cause_6))];
                            case 10: return [2 /*return*/];
                        }
                    });
                }); };
                return [4 /*yield*/, perform()];
            case 1:
                result = _c.sent();
                cleanupFailures = [];
                _i = 0, _a = [
                    [snapshotOwner, snapshotPath],
                    [sourceOwner, target.path],
                ];
                _c.label = 2;
            case 2:
                if (!(_i < _a.length)) return [3 /*break*/, 5];
                _b = _a[_i], owner = _b[0], path = _b[1];
                if (owner === undefined)
                    return [3 /*break*/, 4];
                return [4 /*yield*/, resources.release({
                        kind: "file-handle",
                        handle: owner,
                        resource: path,
                    })];
            case 3:
                cleanup = _c.sent();
                if (cleanup.kind === "failed")
                    cleanupFailures.push({ path: path, cause: cleanup.cause });
                _c.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 2];
            case 5:
                if (cleanupFailures.length > 0) {
                    cause = new AggregateError(cleanupFailures.map(function (_a) {
                        var failure = _a.cause;
                        return failure;
                    }), "Signature snapshot file handles could not be closed");
                    result = combineCleanupFailure(target, result, cleanupFailures.map(function (_a) {
                        var path = _a.path;
                        return path;
                    }), cause, "close");
                }
                return [2 /*return*/, result];
        }
    });
}); };
/** Reject target drift across signature command captures. */
var verifySignatureTarget = function (target, binding, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var current, cause_7;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                return [4 /*yield*/, (0, promises_1.lstat)(target.path, { bigint: true })];
            case 1:
                current = _a.sent();
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                return [2 /*return*/, current.isFile() && identity(current) === binding.identity
                        ? (0, result_js_1.ok)(undefined)
                        : changedTarget(target, "Signature target changed during inspection: ".concat(target.path))];
            case 2:
                cause_7 = _a.sent();
                return [2 /*return*/, (0, result_js_1.err)((signal === null || signal === void 0 ? void 0 : signal.aborted)
                        ? new analysisErrorCore_js_1.AnalysisCancelledError("inspect_signature")
                        : signatureReadFailure(target, cause_7))];
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.verifySignatureTarget = verifySignatureTarget;
