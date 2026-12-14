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
exports.PcapSnapshot = void 0;
var OwnedRegularFile_js_1 = require("../filesystem/OwnedRegularFile.js");
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var OwnedFileHandle_js_1 = require("../filesystem/OwnedFileHandle.js");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var PrivateRuntimeRoot_js_1 = require("../process/PrivateRuntimeRoot.js");
var PrivateRuntimeRootUnavailableError_js_1 = require("../process/PrivateRuntimeRootUnavailableError.js");
var OPERATION = "inspect_pcap_capture";
var MAX_CAPTURE_BYTES = 2 * Math.pow(1024, 3);
/** An owned capture copy and every descriptor needed to release it safely. */
var PcapSnapshot = /** @class */ (function () {
    function PcapSnapshot(root) {
        this.root = root;
        this.handles = new Set();
        this.path = (0, node_path_1.join)(root.path, "capture.pcap");
        this.configurationPath = (0, node_path_1.join)(root.path, "configuration");
    }
    PcapSnapshot.create = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _a, cause_1;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 2, , 3]);
                        _a = PcapSnapshot.bind;
                        return [4 /*yield*/, PrivateRuntimeRoot_js_1.PrivateRuntimeRoot.create({ prefix: "rea-pcap-" })];
                    case 1: return [2 /*return*/, new (_a.apply(PcapSnapshot, [void 0, _b.sent()]))()];
                    case 2:
                        cause_1 = _b.sent();
                        if (cause_1 instanceof PrivateRuntimeRootUnavailableError_js_1.PrivateRuntimeRootUnavailableError)
                            throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("pcap", OPERATION, cause_1.message, { cause: cause_1, retryable: cause_1.retryable });
                        throw new analysisErrorCore_js_1.AnalysisResourceConstraintError(OPERATION, "file-size", "Cannot allocate the owned capture workspace", null, { cause: cause_1 });
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    PcapSnapshot.prototype.own = function (handle) {
        this.handles.add(handle);
        return handle;
    };
    PcapSnapshot.prototype.release = function (handle) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, handle.close()];
                    case 1:
                        _a.sent();
                        this.handles.delete(handle);
                        return [2 /*return*/];
                }
            });
        });
    };
    PcapSnapshot.prototype.capture = function (path, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var sourceRead, source_1, before_1, destination, _a, _b, buffer_1, hash, copied_1, bytesRead, chunk, after, selected, cause_2, primary, cancellation;
            var _this = this;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        sourceRead = function (read) { return __awaiter(_this, void 0, void 0, function () {
                            var cause_3, cancellation;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        _a.trys.push([0, 2, , 3]);
                                        return [4 /*yield*/, read()];
                                    case 1: return [2 /*return*/, _a.sent()];
                                    case 2:
                                        cause_3 = _a.sent();
                                        cancellation = (0, OwnedRegularFile_js_1.regularFileCancellation)(cause_3);
                                        if (cancellation !== undefined)
                                            throw new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, {
                                                cause: cancellation.reason,
                                            });
                                        if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                                            throw new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, { cause: cause_3 });
                                        if (cause_3 instanceof analysisErrorBase_js_1.AnalysisError)
                                            throw cause_3;
                                        if (cause_3 instanceof Error &&
                                            "code" in cause_3 &&
                                            (cause_3.code === "EACCES" || cause_3.code === "EPERM"))
                                            throw new analysisErrorCore_js_1.AnalysisAccessDeniedError(OPERATION, path, cause_3.code, {
                                                cause: cause_3,
                                            });
                                        throw new analysisErrorCore_js_1.AnalysisInputError(OPERATION, { cause: cause_3 }, [
                                            {
                                                path: ["path"],
                                                reason: "invalid_value",
                                                message: "Cannot read selected capture ".concat(path, ": ").concat(cause_3 instanceof Error ? cause_3.message : String(cause_3)),
                                            },
                                        ]);
                                    case 3: return [2 /*return*/];
                                }
                            });
                        }); };
                        _c.label = 1;
                    case 1:
                        _c.trys.push([1, 15, , 16]);
                        signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                        return [4 /*yield*/, (0, promises_1.mkdir)(this.configurationPath, { mode: 448 })];
                    case 2:
                        _c.sent();
                        return [4 /*yield*/, sourceRead(function () { return __awaiter(_this, void 0, void 0, function () {
                                var _a, _b, cause_4;
                                return __generator(this, function (_c) {
                                    switch (_c.label) {
                                        case 0:
                                            _c.trys.push([0, 2, , 3]);
                                            _a = this.own;
                                            _b = OwnedFileHandle_js_1.OwnedFileHandle.bind;
                                            return [4 /*yield*/, (0, RegularFile_js_1.openRegularFile)(path, { symlinks: "follow", signal: signal })];
                                        case 1: return [2 /*return*/, _a.apply(this, [new (_b.apply(OwnedFileHandle_js_1.OwnedFileHandle, [void 0, _c.sent()]))()])];
                                        case 2:
                                            cause_4 = _c.sent();
                                            if (cause_4 instanceof RegularFile_js_1.RegularFileAdmissionFailure) {
                                                this.own(cause_4.owner);
                                                throw cause_4.cause;
                                            }
                                            throw cause_4;
                                        case 3: return [2 /*return*/];
                                    }
                                });
                            }); })];
                    case 3:
                        source_1 = _c.sent();
                        return [4 /*yield*/, sourceRead(function () {
                                return source_1.handle.stat({ bigint: true });
                            })];
                    case 4:
                        before_1 = _c.sent();
                        if (before_1.size > BigInt(MAX_CAPTURE_BYTES))
                            throw new analysisErrorCore_js_1.AnalysisResourceConstraintError(OPERATION, "file-size", "Capture exceeds the owned-snapshot disk budget", { max_capture_bytes: MAX_CAPTURE_BYTES });
                        _a = this.own;
                        _b = OwnedFileHandle_js_1.OwnedFileHandle.bind;
                        return [4 /*yield*/, (0, promises_1.open)(this.path, "wx", 384)];
                    case 5:
                        destination = _a.apply(this, [new (_b.apply(OwnedFileHandle_js_1.OwnedFileHandle, [void 0, _c.sent()]))()]);
                        buffer_1 = Buffer.alloc(64 * 1024);
                        hash = (0, node_crypto_1.createHash)("sha256");
                        copied_1 = 0;
                        _c.label = 6;
                    case 6:
                        if (!(copied_1 <= Number(before_1.size))) return [3 /*break*/, 9];
                        signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                        return [4 /*yield*/, sourceRead(function () {
                                return source_1.handle.read(buffer_1, 0, Math.min(buffer_1.length, Number(before_1.size) - copied_1 + 1), copied_1);
                            })];
                    case 7:
                        bytesRead = (_c.sent()).bytesRead;
                        signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                        if (bytesRead === 0)
                            return [3 /*break*/, 9];
                        copied_1 += bytesRead;
                        if (BigInt(copied_1) > before_1.size)
                            throw new analysisErrorCore_js_1.AnalysisArtifactChangedError(OPERATION, path, "Capture grew during acquisition");
                        chunk = buffer_1.subarray(0, bytesRead);
                        return [4 /*yield*/, destination.handle.writeFile(chunk)];
                    case 8:
                        _c.sent();
                        hash.update(chunk);
                        return [3 /*break*/, 6];
                    case 9: return [4 /*yield*/, sourceRead(function () {
                            return source_1.handle.stat({ bigint: true });
                        })];
                    case 10:
                        after = _c.sent();
                        return [4 /*yield*/, (0, promises_1.stat)(path, { bigint: true }).catch(function (cause) {
                                if (cause instanceof Error &&
                                    "code" in cause &&
                                    (cause.code === "EACCES" || cause.code === "EPERM"))
                                    throw new analysisErrorCore_js_1.AnalysisAccessDeniedError(OPERATION, path, cause.code, {
                                        cause: cause,
                                    });
                                throw new analysisErrorCore_js_1.AnalysisArtifactChangedError(OPERATION, path, "Selected path became unavailable during acquisition", { cause: cause });
                            })];
                    case 11:
                        selected = _c.sent();
                        if (BigInt(copied_1) !== before_1.size ||
                            !(0, RegularFile_js_1.sameRegularFileState)(before_1, after) ||
                            !(0, RegularFile_js_1.sameRegularFileState)(before_1, selected))
                            throw new analysisErrorCore_js_1.AnalysisArtifactChangedError(OPERATION, path, "Capture identity or contents changed during acquisition");
                        return [4 /*yield*/, this.release(source_1)];
                    case 12:
                        _c.sent();
                        return [4 /*yield*/, this.release(destination)];
                    case 13:
                        _c.sent();
                        return [4 /*yield*/, (0, promises_1.chmod)(this.path, 256)];
                    case 14:
                        _c.sent();
                        signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                        return [2 /*return*/, { bytes: copied_1, sha256: hash.digest("hex") }];
                    case 15:
                        cause_2 = _c.sent();
                        if (cause_2 instanceof RegularFile_js_1.RegularFileAdmissionFailure)
                            this.own(cause_2.owner);
                        primary = cause_2 instanceof RegularFile_js_1.RegularFileAdmissionFailure ? cause_2.cause : cause_2;
                        cancellation = (0, OwnedRegularFile_js_1.regularFileCancellation)(primary);
                        if (cancellation !== undefined)
                            throw new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, {
                                cause: cancellation.reason,
                            });
                        if (cause_2 instanceof analysisErrorBase_js_1.AnalysisError)
                            throw cause_2;
                        if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                            throw new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, { cause: signal.reason });
                        throw new analysisErrorCore_js_1.AnalysisResourceConstraintError(OPERATION, "file-size", "Owned capture snapshot I/O failed", null, { cause: cause_2 });
                    case 16: return [2 /*return*/];
                }
            });
        });
    };
    /** Recheck byte identity after both tools; a read-only mode alone is not proof. */
    PcapSnapshot.prototype.verify = function (expected, selectedPath, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var file, _a, _b, before, buffer, hash, bytes, read, after, selected, cause_5, primary, cancellation;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        _c.trys.push([0, 9, , 10]);
                        _a = this.own;
                        _b = OwnedFileHandle_js_1.OwnedFileHandle.bind;
                        return [4 /*yield*/, (0, RegularFile_js_1.openRegularFile)(this.path, { symlinks: "reject", signal: signal })];
                    case 1:
                        file = _a.apply(this, [new (_b.apply(OwnedFileHandle_js_1.OwnedFileHandle, [void 0, _c.sent()]))()]);
                        return [4 /*yield*/, file.handle.stat({ bigint: true })];
                    case 2:
                        before = _c.sent();
                        buffer = Buffer.alloc(64 * 1024);
                        hash = (0, node_crypto_1.createHash)("sha256");
                        bytes = 0;
                        _c.label = 3;
                    case 3:
                        if (!(bytes <= expected.bytes)) return [3 /*break*/, 5];
                        signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                        return [4 /*yield*/, file.handle.read(buffer, 0, Math.min(buffer.length, expected.bytes - bytes + 1), bytes)];
                    case 4:
                        read = _c.sent();
                        if (read.bytesRead === 0)
                            return [3 /*break*/, 5];
                        bytes += read.bytesRead;
                        hash.update(buffer.subarray(0, read.bytesRead));
                        return [3 /*break*/, 3];
                    case 5: return [4 /*yield*/, file.handle.stat({ bigint: true })];
                    case 6:
                        after = _c.sent();
                        return [4 /*yield*/, (0, promises_1.stat)(this.path, { bigint: true })];
                    case 7:
                        selected = _c.sent();
                        if (bytes !== expected.bytes ||
                            hash.digest("hex") !== expected.sha256 ||
                            !(0, RegularFile_js_1.sameRegularFileState)(before, after) ||
                            !(0, RegularFile_js_1.sameRegularFileState)(before, selected))
                            throw new analysisErrorCore_js_1.AnalysisArtifactChangedError(OPERATION, selectedPath, "Owned packet snapshot changed during tool analysis.");
                        return [4 /*yield*/, this.release(file)];
                    case 8:
                        _c.sent();
                        return [3 /*break*/, 10];
                    case 9:
                        cause_5 = _c.sent();
                        if (cause_5 instanceof RegularFile_js_1.RegularFileAdmissionFailure)
                            this.own(cause_5.owner);
                        primary = cause_5 instanceof RegularFile_js_1.RegularFileAdmissionFailure ? cause_5.cause : cause_5;
                        cancellation = (0, OwnedRegularFile_js_1.regularFileCancellation)(primary);
                        if (cancellation !== undefined)
                            throw new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, {
                                cause: cancellation.reason,
                            });
                        if (cause_5 instanceof analysisErrorBase_js_1.AnalysisError)
                            throw cause_5;
                        if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                            throw new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, { cause: signal.reason });
                        throw new analysisErrorCore_js_1.AnalysisArtifactChangedError(OPERATION, selectedPath, "Cannot establish the owned packet snapshot's post-analysis identity.", { cause: cause_5 });
                    case 10: return [2 /*return*/];
                }
            });
        });
    };
    PcapSnapshot.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var results, failures;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.allSettled(__spreadArray([], this.handles, true).map(function (handle) { return _this.release(handle); }))];
                    case 1:
                        results = _a.sent();
                        failures = results.flatMap(function (result) {
                            return result.status === "rejected" ? [result.reason] : [];
                        });
                        if (failures.length > 0)
                            throw new AggregateError(failures, "Capture descriptor cleanup failed");
                        return [4 /*yield*/, this.root.close()];
                    case 2:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    return PcapSnapshot;
}());
exports.PcapSnapshot = PcapSnapshot;
