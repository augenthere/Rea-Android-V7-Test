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
exports.checkRecoveryDeadline = exports.checkRecoveryCancellation = exports.recoveryFailureMessage = exports.recoveryInputFailure = exports.inventoryRecoveryFiles = exports.snapshotRecoveryInputs = exports.readRecoveryFile = exports.fingerprintRecoveryFile = exports.recoveryDigest = void 0;
var OwnedRegularFile_js_1 = require("../../filesystem/OwnedRegularFile.js");
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var node_util_1 = require("node:util");
var ArtifactPaths_js_1 = require("../../artifacts/ArtifactPaths.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var RegularFile_js_1 = require("../../filesystem/RegularFile.js");
var WakaruRelease_js_1 = require("./WakaruRelease.js");
var OPERATION = "recover_javascript_sources";
/** Fingerprint exact selected or derived bytes. */
var recoveryDigest = function (bytes) {
    return (0, node_crypto_1.createHash)("sha256").update(bytes).digest("hex");
};
exports.recoveryDigest = recoveryDigest;
/** Read a stable regular file without retaining bytes during engine fingerprinting. */
var scanRecoveryFile = function (path, maximum, consume, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var handle, hash, before, bytes, _a, _b, _c, raw, chunk, e_1_1, after, current;
    var _d, e_1, _e, _f;
    return __generator(this, function (_g) {
        switch (_g.label) {
            case 0: return [4 /*yield*/, (0, RegularFile_js_1.openRegularFile)(path, {
                    symlinks: "reject",
                    signal: signal,
                }).catch(function (cause) {
                    // A descriptor whose close failed stays owned by its error, even when
                    // cancellation was also requested.
                    if (cause instanceof RegularFile_js_1.RegularFileAdmissionFailure)
                        throw cause;
                    var cancellation = (0, OwnedRegularFile_js_1.regularFileCancellation)(cause);
                    if (cancellation !== undefined)
                        throw new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, {
                            cause: cancellation.reason,
                        });
                    if (cause instanceof RegularFile_js_1.NonRegularFileReadError)
                        throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Expected a regular file no larger than ".concat(String(maximum), " bytes: ").concat(path));
                    throw cause;
                })];
            case 1:
                handle = _g.sent();
                hash = (0, node_crypto_1.createHash)("sha256");
                _g.label = 2;
            case 2:
                _g.trys.push([2, , 18, 20]);
                return [4 /*yield*/, handle.stat()];
            case 3:
                before = _g.sent();
                if (before.size > maximum)
                    throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Expected a regular file no larger than ".concat(String(maximum), " bytes: ").concat(path));
                bytes = 0;
                _g.label = 4;
            case 4:
                _g.trys.push([4, 9, 10, 15]);
                _a = true, _b = __asyncValues(handle.createReadStream({ autoClose: false }));
                _g.label = 5;
            case 5: return [4 /*yield*/, _b.next()];
            case 6:
                if (!(_c = _g.sent(), _d = _c.done, !_d)) return [3 /*break*/, 8];
                _f = _c.value;
                _a = false;
                raw = _f;
                (0, exports.checkRecoveryCancellation)(signal);
                chunk = Buffer.isBuffer(raw) ? raw : Buffer.from(raw);
                bytes += chunk.length;
                if (bytes > maximum)
                    throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "File exceeds ".concat(String(maximum), " bytes: ").concat(path));
                hash.update(chunk);
                consume(chunk);
                _g.label = 7;
            case 7:
                _a = true;
                return [3 /*break*/, 5];
            case 8: return [3 /*break*/, 15];
            case 9:
                e_1_1 = _g.sent();
                e_1 = { error: e_1_1 };
                return [3 /*break*/, 15];
            case 10:
                _g.trys.push([10, , 13, 14]);
                if (!(!_a && !_d && (_e = _b.return))) return [3 /*break*/, 12];
                return [4 /*yield*/, _e.call(_b)];
            case 11:
                _g.sent();
                _g.label = 12;
            case 12: return [3 /*break*/, 14];
            case 13:
                if (e_1) throw e_1.error;
                return [7 /*endfinally*/];
            case 14: return [7 /*endfinally*/];
            case 15: return [4 /*yield*/, handle.stat()];
            case 16:
                after = _g.sent();
                return [4 /*yield*/, (0, promises_1.lstat)(path)];
            case 17:
                current = _g.sent();
                if (before.dev !== current.dev ||
                    before.ino !== current.ino ||
                    before.size !== bytes ||
                    before.mtimeMs !== after.mtimeMs ||
                    before.ctimeMs !== after.ctimeMs ||
                    before.size !== after.size)
                    throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "File identity changed while reading: ".concat(path));
                return [2 /*return*/, { sha256: hash.digest("hex"), bytes: bytes }];
            case 18: return [4 /*yield*/, handle.close()];
            case 19:
                _g.sent();
                return [7 /*endfinally*/];
            case 20: return [2 /*return*/];
        }
    });
}); };
/** Fingerprint a regular file incrementally with bounded memory. */
var fingerprintRecoveryFile = function (path, maximum, signal) { return __awaiter(void 0, void 0, void 0, function () { return __generator(this, function (_a) {
    return [2 /*return*/, scanRecoveryFile(path, maximum, function () { }, signal)];
}); }); };
exports.fingerprintRecoveryFile = fingerprintRecoveryFile;
/** Read only a regular file through one handle with a bounded, stable identity. */
var readRecoveryFile = function (path, maximum, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var chunks, result;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                chunks = [];
                return [4 /*yield*/, scanRecoveryFile(path, maximum, function (chunk) { return chunks.push(chunk); }, signal)];
            case 1:
                result = _a.sent();
                return [2 /*return*/, Buffer.concat(chunks, result.bytes)];
        }
    });
}); };
exports.readRecoveryFile = readRecoveryFile;
/** Snapshot one script within the remaining operation-wide input budget. */
var snapshotRecoveryInput = function (path, snapshotPath, relativePath, maximum, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var bytes, cause_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (!(0, node_path_1.isAbsolute)(path))
                    throw (0, exports.recoveryInputFailure)("path", "Select an absolute JavaScript file path");
                _a.label = 1;
            case 1:
                _a.trys.push([1, 3, , 4]);
                return [4 /*yield*/, (0, exports.readRecoveryFile)(path, maximum, signal)];
            case 2:
                bytes = _a.sent();
                new node_util_1.TextDecoder("utf-8", { fatal: true }).decode(bytes);
                return [3 /*break*/, 4];
            case 3:
                cause_1 = _a.sent();
                if (cause_1 instanceof analysisErrorCore_js_1.AnalysisCancelledError)
                    throw cause_1;
                throw (0, exports.recoveryInputFailure)("path", "Cannot snapshot UTF-8 JavaScript input ".concat(path, ": ").concat((0, exports.recoveryFailureMessage)(cause_1)), cause_1);
            case 4: return [4 /*yield*/, (0, promises_1.mkdir)((0, node_path_1.dirname)(snapshotPath), { recursive: true, mode: 448 })];
            case 5:
                _a.sent();
                return [4 /*yield*/, (0, promises_1.writeFile)(snapshotPath, bytes, { flag: "wx", mode: 384 })];
            case 6:
                _a.sent();
                return [2 /*return*/, {
                        path: path,
                        snapshot_path: snapshotPath,
                        relative_path: relativePath,
                        sha256: (0, exports.recoveryDigest)(bytes),
                        bytes: bytes.length,
                    }];
        }
    });
}); };
/** Preserve each selected file and its relative input layout without concatenation. */
var snapshotRecoveryInputs = function (paths, directory, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var commonDirectory, _i, paths_1, path, fromCommon, parent_1, snapshots, remaining, _a, paths_2, path, relativePath, snapshot, primary, additional;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                commonDirectory = (0, node_path_1.dirname)((0, node_path_1.resolve)(paths[0]));
                for (_i = 0, paths_1 = paths; _i < paths_1.length; _i++) {
                    path = paths_1[_i];
                    while (true) {
                        fromCommon = (0, node_path_1.relative)(commonDirectory, (0, node_path_1.resolve)(path));
                        if (fromCommon !== ".." &&
                            !fromCommon.startsWith("..".concat(node_path_1.sep)) &&
                            !(0, node_path_1.isAbsolute)(fromCommon))
                            break;
                        parent_1 = (0, node_path_1.dirname)(commonDirectory);
                        if (parent_1 === commonDirectory)
                            throw (0, exports.recoveryInputFailure)("additional_paths", "Selected files must share a filesystem root");
                        commonDirectory = parent_1;
                    }
                }
                snapshots = [];
                remaining = WakaruRelease_js_1.RECOVERY_LIMITS.inputBytes;
                _a = 0, paths_2 = paths;
                _b.label = 1;
            case 1:
                if (!(_a < paths_2.length)) return [3 /*break*/, 4];
                path = paths_2[_a];
                relativePath = paths.length === 1
                    ? "bundle.js"
                    : (0, node_path_1.relative)(commonDirectory, (0, node_path_1.resolve)(path)).split(node_path_1.sep).join("/");
                try {
                    // Wakaru's multi-input public paths interpret backslashes as separators.
                    if (relativePath.includes("\\"))
                        throw new TypeError("Wakaru cannot preserve literal backslashes in input paths");
                    if ((0, ArtifactPaths_js_1.normalizeArtifactPath)(relativePath) !== relativePath)
                        throw new TypeError("Input names must already use NFC Unicode spelling");
                }
                catch (cause) {
                    throw (0, exports.recoveryInputFailure)("path", "Cannot preserve selected input path in published artifacts: ".concat(path, ": ").concat((0, exports.recoveryFailureMessage)(cause)), cause);
                }
                return [4 /*yield*/, snapshotRecoveryInput(path, (0, node_path_1.join)(directory, relativePath), relativePath, remaining, signal)];
            case 2:
                snapshot = _b.sent();
                snapshots.push(snapshot);
                remaining -= snapshot.bytes;
                _b.label = 3;
            case 3:
                _a++;
                return [3 /*break*/, 1];
            case 4:
                primary = snapshots[0], additional = snapshots.slice(1);
                if (primary === undefined)
                    throw (0, exports.recoveryInputFailure)("path", "Select a JavaScript input");
                return [2 /*return*/, __spreadArray([primary], additional, true)];
        }
    });
}); };
exports.snapshotRecoveryInputs = snapshotRecoveryInputs;
/** Inventory staging without following symlinks or publishing special files. */
var inventoryRecoveryFiles = function (root, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var files, bytes, entries, visit;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                files = [];
                bytes = 0;
                entries = 0;
                visit = function (directory, prefix) { return __awaiter(void 0, void 0, void 0, function () {
                    var metadata, handle, children, _a, handle_1, handle_1_1, entry, e_2_1, _i, children_1, name_1, relativePath, path, info;
                    var _b, e_2, _c, _d;
                    return __generator(this, function (_e) {
                        switch (_e.label) {
                            case 0: return [4 /*yield*/, (0, promises_1.lstat)(directory)];
                            case 1:
                                metadata = _e.sent();
                                if (!metadata.isDirectory() || metadata.isSymbolicLink())
                                    throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Unsafe staging directory: ".concat(directory));
                                return [4 /*yield*/, (0, promises_1.opendir)(directory)];
                            case 2:
                                handle = _e.sent();
                                children = [];
                                _e.label = 3;
                            case 3:
                                _e.trys.push([3, , 16, 18]);
                                _e.label = 4;
                            case 4:
                                _e.trys.push([4, 9, 10, 15]);
                                _a = true, handle_1 = __asyncValues(handle);
                                _e.label = 5;
                            case 5: return [4 /*yield*/, handle_1.next()];
                            case 6:
                                if (!(handle_1_1 = _e.sent(), _b = handle_1_1.done, !_b)) return [3 /*break*/, 8];
                                _d = handle_1_1.value;
                                _a = false;
                                entry = _d;
                                (0, exports.checkRecoveryCancellation)(signal);
                                entries++;
                                if (entries > WakaruRelease_js_1.RECOVERY_LIMITS.outputEntries)
                                    throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Recovery staging exceeds the 10000-entry resource limit");
                                children.push(entry.name);
                                _e.label = 7;
                            case 7:
                                _a = true;
                                return [3 /*break*/, 5];
                            case 8: return [3 /*break*/, 15];
                            case 9:
                                e_2_1 = _e.sent();
                                e_2 = { error: e_2_1 };
                                return [3 /*break*/, 15];
                            case 10:
                                _e.trys.push([10, , 13, 14]);
                                if (!(!_a && !_b && (_c = handle_1.return))) return [3 /*break*/, 12];
                                return [4 /*yield*/, _c.call(handle_1)];
                            case 11:
                                _e.sent();
                                _e.label = 12;
                            case 12: return [3 /*break*/, 14];
                            case 13:
                                if (e_2) throw e_2.error;
                                return [7 /*endfinally*/];
                            case 14: return [7 /*endfinally*/];
                            case 15: return [3 /*break*/, 18];
                            case 16: return [4 /*yield*/, handle.close().catch(function () { return undefined; })];
                            case 17:
                                _e.sent();
                                return [7 /*endfinally*/];
                            case 18:
                                _i = 0, children_1 = children;
                                _e.label = 19;
                            case 19:
                                if (!(_i < children_1.length)) return [3 /*break*/, 24];
                                name_1 = children_1[_i];
                                (0, exports.checkRecoveryCancellation)(signal);
                                relativePath = prefix === "" ? name_1 : "".concat(prefix, "/").concat(name_1);
                                path = (0, node_path_1.join)(directory, name_1);
                                return [4 /*yield*/, (0, promises_1.lstat)(path)];
                            case 20:
                                info = _e.sent();
                                if (info.isSymbolicLink() || (!info.isDirectory() && !info.isFile()))
                                    throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Recovery produced a symlink or special file: ".concat(relativePath));
                                if (!info.isDirectory()) return [3 /*break*/, 22];
                                return [4 /*yield*/, visit(path, relativePath)];
                            case 21:
                                _e.sent();
                                return [3 /*break*/, 23];
                            case 22:
                                bytes += info.size;
                                if (bytes > WakaruRelease_js_1.RECOVERY_LIMITS.outputBytes)
                                    throw new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Recovery staging exceeds the 128 MiB resource limit");
                                files.push({ relativePath: relativePath, path: path, bytes: info.size });
                                _e.label = 23;
                            case 23:
                                _i++;
                                return [3 /*break*/, 19];
                            case 24: return [2 /*return*/];
                        }
                    });
                }); };
                return [4 /*yield*/, visit(root, "")];
            case 1:
                _a.sent();
                return [2 /*return*/, files];
        }
    });
}); };
exports.inventoryRecoveryFiles = inventoryRecoveryFiles;
/** Preserve actionable caller constraints in the ordinary error algebra. */
var recoveryInputFailure = function (field, message, cause) {
    return new analysisErrorCore_js_1.AnalysisInputError(OPERATION, { cause: cause }, [
        { path: [field], reason: "invalid_value", message: message },
    ]);
};
exports.recoveryInputFailure = recoveryInputFailure;
/** Convert one caught boundary cause into diagnostic text without masking its type. */
var recoveryFailureMessage = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
exports.recoveryFailureMessage = recoveryFailureMessage;
/** Cancellation remains distinct from malformed source or provider output. */
var checkRecoveryCancellation = function (signal) {
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        throw new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION);
};
exports.checkRecoveryCancellation = checkRecoveryCancellation;
/** Keep both tool invocations within one operation's execution budget. */
var checkRecoveryDeadline = function (deadline, signal) {
    (0, exports.checkRecoveryCancellation)(signal);
    if (performance.now() >= deadline)
        throw new analysisErrorCore_js_1.AnalysisTimeoutError(OPERATION, WakaruRelease_js_1.RECOVERY_LIMITS.timeoutMs);
};
exports.checkRecoveryDeadline = checkRecoveryDeadline;
