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
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
};
var _FirmwareFileAccess_instances, _FirmwareFileAccess_resources, _FirmwareFileAccess_hash, _FirmwareFileAccess_snapshot;
Object.defineProperty(exports, "__esModule", { value: true });
exports.firmwareLogicalPath = exports.inventoryFirmwareOutput = exports.FirmwareFileAccess = void 0;
var node_crypto_1 = require("node:crypto");
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var node_stream_1 = require("node:stream");
var promises_2 = require("node:stream/promises");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var callerPath_js_1 = require("../filesystem/callerPath.js");
var BoundedFileBytes_js_1 = require("../process/BoundedFileBytes.js");
var FirmwareRelease_js_1 = require("./FirmwareRelease.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var ArtifactFileOperation_js_1 = require("../artifacts/ArtifactFileOperation.js");
var readArtifactFileChunks_js_1 = require("../artifacts/readArtifactFileChunks.js");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var throwIfFirmwareInventoryCancelled = function (signal, operation) {
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        throw new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: signal.reason });
};
/** Own all firmware reads, including rejected admission and final descriptor cleanup. */
var FirmwareFileAccess = /** @class */ (function () {
    function FirmwareFileAccess() {
        _FirmwareFileAccess_instances.add(this);
        _FirmwareFileAccess_resources.set(this, new ArtifactResourceScope_js_1.ArtifactResourceScope());
    }
    /** Retry retained descriptors without closing admission for future operations. */
    FirmwareFileAccess.prototype.retryCleanup = function () {
        return __classPrivateFieldGet(this, _FirmwareFileAccess_resources, "f").retryCleanup();
    };
    /** Wait for admitted operations and retry every retained descriptor. */
    FirmwareFileAccess.prototype.close = function () {
        return __classPrivateFieldGet(this, _FirmwareFileAccess_resources, "f").close();
    };
    /** Hash one admitted regular file without retaining its bytes in memory. */
    FirmwareFileAccess.prototype.hash = function (path, signal) {
        var _this = this;
        return __classPrivateFieldGet(this, _FirmwareFileAccess_resources, "f").run(function () { return __classPrivateFieldGet(_this, _FirmwareFileAccess_instances, "m", _FirmwareFileAccess_hash).call(_this, path, signal); });
    };
    /** Copy and identify the exact bytes consumed by firmware providers. */
    FirmwareFileAccess.prototype.snapshot = function (request, root, signal) {
        var _this = this;
        return __classPrivateFieldGet(this, _FirmwareFileAccess_resources, "f").run(function () { return __classPrivateFieldGet(_this, _FirmwareFileAccess_instances, "m", _FirmwareFileAccess_snapshot).call(_this, request, root, signal); });
    };
    /** Own the exact source descriptor consumed by publication through its final close. */
    FirmwareFileAccess.prototype.publish = function (entry, sha256, tree, signal) {
        var _this = this;
        return __classPrivateFieldGet(this, _FirmwareFileAccess_resources, "f").run(function () {
            return (0, ArtifactFileOperation_js_1.withArtifactRegularFile)(entry.path, __classPrivateFieldGet(_this, _FirmwareFileAccess_resources, "f"), signal, function (handle) {
                return tree.write(entry.relativePath, (0, readArtifactFileChunks_js_1.readArtifactFileChunks)(handle, { signal: signal }), { sha256: sha256, bytes: entry.size }, signal);
            });
        });
    };
    /** Read a complete bounded report; oversized data is never reported as complete. */
    FirmwareFileAccess.prototype.report = function (path, operation, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                return [2 /*return*/, __classPrivateFieldGet(this, _FirmwareFileAccess_resources, "f").run(function () {
                        return (0, ArtifactFileOperation_js_1.withArtifactRegularFile)(path, __classPrivateFieldGet(_this, _FirmwareFileAccess_resources, "f"), signal, function (handle) { return __awaiter(_this, void 0, void 0, function () {
                            var bytes, value;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0: return [4 /*yield*/, (0, BoundedFileBytes_js_1.readBoundedFileBytes)(handle, FirmwareRelease_js_1.FIRMWARE_LIMITS.reportBytes)];
                                    case 1:
                                        bytes = _a.sent();
                                        if (bytes === undefined)
                                            throw new analysisErrorCore_js_1.AnalysisOutputError(operation, "Report exceeded ".concat(FirmwareRelease_js_1.FIRMWARE_LIMITS.reportBytes, " bytes"));
                                        (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                                        try {
                                            value = JSON.parse(new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes));
                                            return [2 /*return*/, value];
                                        }
                                        catch (cause) {
                                            throw new analysisErrorCore_js_1.AnalysisOutputError(operation, "Tool report is not valid complete JSON", { cause: cause });
                                        }
                                        return [2 /*return*/];
                                }
                            });
                        }); }).catch(function (cause) {
                            throw firmwareAdmissionFailure(cause, function (primary) {
                                return new analysisErrorCore_js_1.AnalysisOutputError(operation, "Report is not a regular file", {
                                    cause: primary,
                                });
                            });
                        });
                    })];
            });
        });
    };
    return FirmwareFileAccess;
}());
exports.FirmwareFileAccess = FirmwareFileAccess;
_FirmwareFileAccess_resources = new WeakMap(), _FirmwareFileAccess_instances = new WeakSet(), _FirmwareFileAccess_hash = function _FirmwareFileAccess_hash(path, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var _this = this;
        return __generator(this, function (_a) {
            return [2 /*return*/, (0, ArtifactFileOperation_js_1.withArtifactRegularFile)(path, __classPrivateFieldGet(this, _FirmwareFileAccess_resources, "f"), signal, function (handle) { return __awaiter(_this, void 0, void 0, function () {
                    var hash, _a, _b, _c, chunk, e_1_1;
                    var _d, e_1, _e, _f;
                    return __generator(this, function (_g) {
                        switch (_g.label) {
                            case 0:
                                hash = (0, node_crypto_1.createHash)("sha256");
                                _g.label = 1;
                            case 1:
                                _g.trys.push([1, 6, 7, 12]);
                                _a = true, _b = __asyncValues((0, readArtifactFileChunks_js_1.readArtifactFileChunks)(handle, { signal: signal }));
                                _g.label = 2;
                            case 2: return [4 /*yield*/, _b.next()];
                            case 3:
                                if (!(_c = _g.sent(), _d = _c.done, !_d)) return [3 /*break*/, 5];
                                _f = _c.value;
                                _a = false;
                                chunk = _f;
                                (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                                hash.update(chunk);
                                _g.label = 4;
                            case 4:
                                _a = true;
                                return [3 /*break*/, 2];
                            case 5: return [3 /*break*/, 12];
                            case 6:
                                e_1_1 = _g.sent();
                                e_1 = { error: e_1_1 };
                                return [3 /*break*/, 12];
                            case 7:
                                _g.trys.push([7, , 10, 11]);
                                if (!(!_a && !_d && (_e = _b.return))) return [3 /*break*/, 9];
                                return [4 /*yield*/, _e.call(_b)];
                            case 8:
                                _g.sent();
                                _g.label = 9;
                            case 9: return [3 /*break*/, 11];
                            case 10:
                                if (e_1) throw e_1.error;
                                return [7 /*endfinally*/];
                            case 11: return [7 /*endfinally*/];
                            case 12:
                                (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                                return [2 /*return*/, hash.digest("hex")];
                        }
                    });
                }); })];
        });
    });
}, _FirmwareFileAccess_snapshot = function _FirmwareFileAccess_snapshot(request, root, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var sourcePath, source, fullPath, copied, size, sha256, selected, offset, length, inputPath, _a;
        var _b, _c;
        var _this = this;
        var _d, _e;
        return __generator(this, function (_f) {
            switch (_f.label) {
                case 0:
                    sourcePath = (0, callerPath_js_1.absoluteCallerPath)(request.input.path);
                    return [4 /*yield*/, (0, promises_1.realpath)(sourcePath)];
                case 1:
                    source = _f.sent();
                    fullPath = (0, node_path_1.join)(root, "firmware.bin");
                    return [4 /*yield*/, (0, ArtifactFileOperation_js_1.withArtifactRegularFile)(source, __classPrivateFieldGet(this, _FirmwareFileAccess_resources, "f"), signal, function (handle) { return __awaiter(_this, void 0, void 0, function () {
                            var stat, hash, size, meter;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0: return [4 /*yield*/, handle.stat()];
                                    case 1:
                                        stat = _a.sent();
                                        if (stat.size === 0 || stat.size > FirmwareRelease_js_1.FIRMWARE_LIMITS.inputBytes)
                                            throw firmwareInputFailure(request.operation);
                                        hash = (0, node_crypto_1.createHash)("sha256");
                                        size = 0;
                                        meter = new node_stream_1.Transform({
                                            transform: function (chunk, _encoding, callback) {
                                                size += chunk.length;
                                                if (size > FirmwareRelease_js_1.FIRMWARE_LIMITS.inputBytes) {
                                                    callback(firmwareInputFailure(request.operation));
                                                    return;
                                                }
                                                hash.update(chunk);
                                                callback(null, chunk);
                                            },
                                        });
                                        return [4 /*yield*/, (0, promises_2.pipeline)((0, readArtifactFileChunks_js_1.readArtifactFileChunks)(handle, { signal: signal }), meter, (0, node_fs_1.createWriteStream)(fullPath, { flags: "wx", mode: 384 }))];
                                    case 2:
                                        _a.sent();
                                        return [2 /*return*/, { size: size, sha256: hash.digest("hex") }];
                                }
                            });
                        }); }).catch(function (cause) {
                            throw firmwareAdmissionFailure(cause, function (primary) {
                                return firmwareInputFailure(request.operation, primary);
                            });
                        })];
                case 2:
                    copied = _f.sent();
                    size = copied.size, sha256 = copied.sha256;
                    return [4 /*yield*/, (0, promises_1.chmod)(fullPath, 256)];
                case 3:
                    _f.sent();
                    selected = request.operation === "extract_firmware"
                        ? request.input.range
                        : undefined;
                    offset = (_d = selected === null || selected === void 0 ? void 0 : selected.offset) !== null && _d !== void 0 ? _d : 0;
                    length = (_e = selected === null || selected === void 0 ? void 0 : selected.length) !== null && _e !== void 0 ? _e : size;
                    if (length === 0 || offset > size || length > size - offset)
                        throw new analysisErrorCore_js_1.AnalysisInputError(request.operation, undefined, [
                            {
                                path: ["range"],
                                reason: "out_of_range",
                                message: "Selected range must be within the ".concat(size, "-byte firmware file"),
                            },
                        ]);
                    inputPath = fullPath;
                    if (!(selected !== undefined)) return [3 /*break*/, 6];
                    inputPath = (0, node_path_1.join)(root, "selected.bin");
                    return [4 /*yield*/, (0, ArtifactFileOperation_js_1.withArtifactRegularFile)(fullPath, __classPrivateFieldGet(this, _FirmwareFileAccess_resources, "f"), signal, function (handle) { return __awaiter(_this, void 0, void 0, function () {
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0: return [4 /*yield*/, (0, promises_2.pipeline)((0, readArtifactFileChunks_js_1.readArtifactFileChunks)(handle, {
                                            start: offset,
                                            end: offset + length - 1,
                                            signal: signal,
                                        }), (0, node_fs_1.createWriteStream)(inputPath, { flags: "wx", mode: 384 }))];
                                    case 1:
                                        _a.sent();
                                        return [2 /*return*/];
                                }
                            });
                        }); })];
                case 4:
                    _f.sent();
                    return [4 /*yield*/, (0, promises_1.chmod)(inputPath, 256)];
                case 5:
                    _f.sent();
                    _f.label = 6;
                case 6:
                    _b = {
                        subject: { path: sourcePath, sha256: sha256, format: "file" },
                        size: size,
                        inputPath: inputPath
                    };
                    _c = {
                        offset: offset,
                        length: length
                    };
                    if (!(selected === undefined)) return [3 /*break*/, 7];
                    _a = sha256;
                    return [3 /*break*/, 9];
                case 7: return [4 /*yield*/, __classPrivateFieldGet(this, _FirmwareFileAccess_instances, "m", _FirmwareFileAccess_hash).call(this, inputPath, signal)];
                case 8:
                    _a = _f.sent();
                    _f.label = 9;
                case 9: return [2 /*return*/, (_b.selection = (_c.sha256 = _a,
                        _c),
                        _b)];
            }
        });
    });
};
/** Preserve admission semantics inside the same exact owner's physical outcome. */
var firmwareAdmissionFailure = function (cause, classify) {
    return (0, ArtifactFileOperation_js_1.mapArtifactFileFailure)(cause, function (primary) {
        return primary instanceof RegularFile_js_1.NonRegularFileReadError ? classify(primary) : primary;
    });
};
var firmwareInputFailure = function (operation, cause) {
    return new analysisErrorCore_js_1.AnalysisInputError(operation, { cause: cause }, [
        {
            path: ["path"],
            reason: "out_of_range",
            message: "Firmware must be a nonempty regular file no larger than ".concat(FirmwareRelease_js_1.FIRMWARE_LIMITS.inputBytes, " bytes. Select a stable copy within this allowance."),
        },
    ]);
};
/** Inventory private output without following links, enforcing aggregate staging budgets. */
var inventoryFirmwareOutput = function (root, maxBytes, maxEntries, operation, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var entries, pending, bytes, count, directory, directoryStat, handle, names, _a, handle_1, handle_1_1, entry, e_2_1, _i, _b, name_1, path, stat, _c, _d, _e;
    var _f;
    var _g, e_2, _h, _j;
    return __generator(this, function (_k) {
        switch (_k.label) {
            case 0:
                entries = [];
                pending = [root];
                bytes = 0;
                count = 0;
                _k.label = 1;
            case 1:
                if (!(pending.length > 0)) return [3 /*break*/, 23];
                throwIfFirmwareInventoryCancelled(signal, operation);
                directory = pending.pop();
                if (directory === undefined)
                    return [3 /*break*/, 23];
                return [4 /*yield*/, (0, promises_1.lstat)(directory).catch(function (cause) {
                        if (cause instanceof Error && "code" in cause && cause.code === "ENOENT")
                            return undefined;
                        throw cause;
                    })];
            case 2:
                directoryStat = _k.sent();
                if (directoryStat === undefined ||
                    !directoryStat.isDirectory() ||
                    directoryStat.isSymbolicLink())
                    return [3 /*break*/, 1];
                return [4 /*yield*/, (0, promises_1.opendir)(directory).catch(function (cause) {
                        if (cause instanceof Error && "code" in cause && cause.code === "ENOENT")
                            return undefined;
                        throw cause;
                    })];
            case 3:
                handle = _k.sent();
                if (handle === undefined)
                    return [3 /*break*/, 1];
                names = [];
                _k.label = 4;
            case 4:
                _k.trys.push([4, 9, 10, 15]);
                _a = true, handle_1 = (e_2 = void 0, __asyncValues(handle));
                _k.label = 5;
            case 5: return [4 /*yield*/, handle_1.next()];
            case 6:
                if (!(handle_1_1 = _k.sent(), _g = handle_1_1.done, !_g)) return [3 /*break*/, 8];
                _j = handle_1_1.value;
                _a = false;
                entry = _j;
                throwIfFirmwareInventoryCancelled(signal, operation);
                count++;
                if (count > maxEntries)
                    throw new analysisErrorCore_js_1.AnalysisOutputError(operation, "Staging entry budget exceeded (".concat(maxEntries, ")"));
                names.push(entry.name);
                _k.label = 7;
            case 7:
                _a = true;
                return [3 /*break*/, 5];
            case 8: return [3 /*break*/, 15];
            case 9:
                e_2_1 = _k.sent();
                e_2 = { error: e_2_1 };
                return [3 /*break*/, 15];
            case 10:
                _k.trys.push([10, , 13, 14]);
                if (!(!_a && !_g && (_h = handle_1.return))) return [3 /*break*/, 12];
                return [4 /*yield*/, _h.call(handle_1)];
            case 11:
                _k.sent();
                _k.label = 12;
            case 12: return [3 /*break*/, 14];
            case 13:
                if (e_2) throw e_2.error;
                return [7 /*endfinally*/];
            case 14: return [7 /*endfinally*/];
            case 15:
                _i = 0, _b = names.sort();
                _k.label = 16;
            case 16:
                if (!(_i < _b.length)) return [3 /*break*/, 22];
                name_1 = _b[_i];
                path = (0, node_path_1.join)(directory, name_1);
                return [4 /*yield*/, (0, promises_1.lstat)(path).catch(function (cause) {
                        if (cause instanceof Error &&
                            "code" in cause &&
                            cause.code === "ENOENT")
                            return undefined;
                        throw cause;
                    })];
            case 17:
                stat = _k.sent();
                if (stat === undefined)
                    return [3 /*break*/, 21];
                if (stat.isDirectory()) {
                    pending.push(path);
                    return [3 /*break*/, 21];
                }
                if (stat.isFile())
                    bytes += stat.size;
                if (bytes > maxBytes)
                    throw new analysisErrorCore_js_1.AnalysisOutputError(operation, "Staging byte budget exceeded (".concat(maxBytes, ")"));
                _d = (_c = entries).push;
                _f = {
                    path: path,
                    relativePath: (0, node_path_1.relative)(root, path).split(node_path_1.sep).join("/"),
                    size: stat.size,
                    kind: stat.isSymbolicLink()
                        ? "symlink"
                        : stat.isFile()
                            ? "file"
                            : "special"
                };
                if (!stat.isSymbolicLink()) return [3 /*break*/, 19];
                return [4 /*yield*/, (0, promises_1.readlink)(path)];
            case 18:
                _e = _k.sent();
                return [3 /*break*/, 20];
            case 19:
                _e = null;
                _k.label = 20;
            case 20:
                _d.apply(_c, [(_f.linkTarget = _e,
                        _f)]);
                _k.label = 21;
            case 21:
                _i++;
                return [3 /*break*/, 16];
            case 22: return [3 /*break*/, 1];
            case 23: return [2 /*return*/, entries.sort(function (a, b) {
                    return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(a.relativePath, b.relativePath);
                })];
        }
    });
}); };
exports.inventoryFirmwareOutput = inventoryFirmwareOutput;
/** Bind producer paths to the selected input or private extraction tree. */
var firmwareLogicalPath = function (path, inputPath, outputRoot) {
    if (path === inputPath)
        return "$input";
    var rel = (0, node_path_1.relative)(outputRoot, path);
    if (!(0, node_path_1.isAbsolute)(path) ||
        rel === ".." ||
        rel.startsWith("..".concat(node_path_1.sep)) ||
        (0, node_path_1.isAbsolute)(rel))
        throw new analysisErrorCore_js_1.AnalysisOutputError("extract_firmware", "Provider reported a path outside its owned output: ".concat(path));
    return rel === "" ? "$output" : "$output/".concat(rel.split(node_path_1.sep).join("/"));
};
exports.firmwareLogicalPath = firmwareLogicalPath;
