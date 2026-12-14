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
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
};
var __await = (this && this.__await) || function (v) { return this instanceof __await ? (this.v = v, this) : new __await(v); }
var __asyncDelegator = (this && this.__asyncDelegator) || function (o) {
    var i, p;
    return i = {}, verb("next"), verb("throw", function (e) { throw e; }), verb("return"), i[Symbol.iterator] = function () { return this; }, i;
    function verb(n, f) { i[n] = o[n] ? function (v) { return (p = !p) ? { value: __await(o[n](v)), done: false } : f ? f(v) : v; } : f; }
};
var __asyncGenerator = (this && this.__asyncGenerator) || function (thisArg, _arguments, generator) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var g = generator.apply(thisArg, _arguments || []), i, q = [];
    return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function () { return this; }, i;
    function awaitReturn(f) { return function (v) { return Promise.resolve(v).then(f, reject); }; }
    function verb(n, f) { if (g[n]) { i[n] = function (v) { return new Promise(function (a, b) { q.push([n, v, a, b]) > 1 || resume(n, v); }); }; if (f) i[n] = f(i[n]); } }
    function resume(n, v) { try { step(g[n](v)); } catch (e) { settle(q[0][3], e); } }
    function step(r) { r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r); }
    function fulfill(value) { resume("next", value); }
    function reject(value) { resume("throw", value); }
    function settle(f, v) { if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]); }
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
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FlutterBuildProvider = exports.FLUTTER_PROVIDER_IDENTITY = void 0;
var OwnedRegularFile_js_1 = require("../filesystem/OwnedRegularFile.js");
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var node_fs_1 = require("node:fs");
var node_os_1 = require("node:os");
var node_path_1 = require("node:path");
var promises_2 = require("node:timers/promises");
var AnalysisProvider_js_1 = require("../application/AnalysisProvider.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisErrorCore_js_2 = require("../domain/analysisErrorCore.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var result_js_1 = require("../domain/result.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var ZipArtifactReader_js_1 = require("../artifacts/ZipArtifactReader.js");
var OwnedFileHandle_js_1 = require("../filesystem/OwnedFileHandle.js");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var FlutterPayloadScan_js_1 = require("./FlutterPayloadScan.js");
var DartElf_js_1 = require("./DartElf.js");
var ElfBuildId_js_1 = require("./ElfBuildId.js");
/** Stable identity for the Flutter build-identification provider. */
exports.FLUTTER_PROVIDER_IDENTITY = {
    id: "flutter",
    name: "Flutter build identification",
    version: null,
};
var APK_METADATA_READ_MAX_BYTES = 8 * 1024 * 1024;
var LIBRARY_MAX_BYTES = 256 * 1024 * 1024;
/** Cumulative cap across every library entry in one identification. */
var TOTAL_EXTRACTION_MAX_BYTES = 768 * 1024 * 1024;
/** The APK itself must fit within this budget before any copy. */
var APK_MAX_BYTES = 2 * 1024 * 1024 * 1024;
// At most 32 ABI projections (two libraries each). With bounded hashes and
// engine labels this keeps expanded result metadata below 512 KiB for ordinary
// ABI names, independently of the archive's compressed-byte budget.
var MAX_FLUTTER_ABIS = 32;
var MAX_LIBRARY_PATH_BYTES = 1024;
var MAX_POOL_URIS = 500;
var MAX_POOL_TOKENS = 2000;
/** A complete AOT image carries exactly one VM and one isolate section. */
var SYMBOL_PAIR_COUNT = 2;
var IDENTIFIER_PATTERN = /^[A-Za-z_$][A-Za-z0-9_$]*$/u;
/**
 * Stream a local file digest without retaining large files in memory.
 * Aborts between chunks so a cancellation cannot run a digest to completion.
 */
var sha256File = function (operation, path, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var hash, stream, _a, stream_1, stream_1_1, chunk, e_1_1;
    var _b, e_1, _c, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                hash = (0, node_crypto_1.createHash)("sha256");
                stream = (0, node_fs_1.createReadStream)(path, signal === undefined ? {} : { signal: signal });
                _e.label = 1;
            case 1:
                _e.trys.push([1, 6, 7, 12]);
                _a = true, stream_1 = __asyncValues(stream);
                _e.label = 2;
            case 2: return [4 /*yield*/, stream_1.next()];
            case 3:
                if (!(stream_1_1 = _e.sent(), _b = stream_1_1.done, !_b)) return [3 /*break*/, 5];
                _d = stream_1_1.value;
                _a = false;
                chunk = _d;
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                    throw new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: signal.reason });
                hash.update(chunk);
                _e.label = 4;
            case 4:
                _a = true;
                return [3 /*break*/, 2];
            case 5: return [3 /*break*/, 12];
            case 6:
                e_1_1 = _e.sent();
                e_1 = { error: e_1_1 };
                return [3 /*break*/, 12];
            case 7:
                _e.trys.push([7, , 10, 11]);
                if (!(!_a && !_b && (_c = stream_1.return))) return [3 /*break*/, 9];
                return [4 /*yield*/, _c.call(stream_1)];
            case 8:
                _e.sent();
                _e.label = 9;
            case 9: return [3 /*break*/, 11];
            case 10:
                if (e_1) throw e_1.error;
                return [7 /*endfinally*/];
            case 11: return [7 /*endfinally*/];
            case 12: return [2 /*return*/, hash.digest("hex")];
        }
    });
}); };
var emptyFacts = function () { return ({
    libapp: {
        present: false,
        bytes: null,
        sha256: null,
        elfHeaderValid: null,
        sources: 0,
        candidates: [],
    },
    libflutter: {
        present: false,
        bytes: null,
        sha256: null,
        buildId: null,
        buildIdCandidates: [],
        buildIdFailures: [],
        dartVersion: null,
        dartVersionCapped: false,
        toolchainLines: [],
        toolchainCapped: false,
    },
}); };
/** Translate a ZIP reader rejection into the typed analysis error algebra. */
var isCancellation = function (cause) {
    return cause instanceof analysisErrorCore_js_1.AnalysisCancelledError ||
        (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause.reason === "cancelled") ||
        (cause instanceof Error && cause.name === "AbortError") ||
        (typeof cause === "object" &&
            cause !== null &&
            "code" in cause &&
            cause.code === "ABORT_ERR");
};
var mapInputFailure = function (operation, path, cause) {
    if (cause instanceof analysisErrorBase_js_1.AnalysisError)
        return cause;
    var cancellation = (0, OwnedRegularFile_js_1.regularFileCancellation)(cause);
    if (cancellation !== undefined)
        return new analysisErrorCore_js_1.AnalysisCancelledError(operation, {
            cause: cancellation.reason,
        });
    if (isCancellation(cause))
        return new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: cause });
    if (cause instanceof Error &&
        "code" in cause &&
        (cause.code === "EACCES" || cause.code === "EPERM"))
        return new analysisErrorCore_js_1.AnalysisAccessDeniedError(operation, path, cause.code, {
            cause: cause,
        });
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause.reason === "limit")
        return new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "memory", cause.message, { max_metadata_read_bytes: APK_METADATA_READ_MAX_BYTES }, { cause: cause });
    return new analysisErrorCore_js_1.AnalysisInputError(operation, { cause: cause }, [
        {
            path: ["path"],
            reason: "invalid_format",
            message: inputFailureMessage(path, cause),
        },
    ]);
};
/** Name a missing or non-file selection instead of blaming package bytes. */
var inputFailureMessage = function (path, cause) {
    if (cause instanceof Error &&
        "code" in cause &&
        (cause.code === "ENOENT" || cause.code === "ENOTDIR"))
        return "Selected APK does not exist: ".concat(path);
    if (cause instanceof RegularFile_js_1.NonRegularFileReadError)
        return "Selected APK is not a regular file: ".concat(path);
    var message = cause instanceof Error ? cause.message : String(cause);
    return "The APK could not be read as a package: ".concat(path, ": ").concat(message);
};
/** Provider-owned storage failures must never be attributed to caller input. */
var mapOwnedIoFailure = function (operation, cause) {
    if (cause instanceof analysisErrorBase_js_1.AnalysisError)
        return cause;
    var cancellation = (0, OwnedRegularFile_js_1.regularFileCancellation)(cause);
    if (cancellation !== undefined)
        return new analysisErrorCore_js_1.AnalysisCancelledError(operation, {
            cause: cancellation.reason,
        });
    if (isCancellation(cause))
        return new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: cause });
    if (cause instanceof Error &&
        "code" in cause &&
        typeof cause.code === "string")
        return new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "file-size", "Provider-owned Flutter snapshot storage failed (".concat(cause.code, "): ").concat(cause.message), null, { cause: cause });
    return new analysisErrorCore_js_2.AnalysisProtocolError(operation, { cause: cause });
};
/** ZIP format failures describe caller bytes; its descriptor is provider-owned. */
var mapPackageFailure = function (operation, path, cause) {
    return cause instanceof Error && "code" in cause && typeof cause.code === "string"
        ? mapOwnedIoFailure(operation, cause)
        : mapInputFailure(operation, path, cause);
};
/** One inventory owns occurrence ambiguity and metadata expansion for both tools. */
var collectFlutterLibraries = function (reader, operation, path, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var libraries, paths, abis, _a, _b, _c, entry, match, e_2_1, cause_1;
    var _d, e_2, _e, _f;
    return __generator(this, function (_g) {
        switch (_g.label) {
            case 0:
                libraries = [];
                paths = new Set();
                abis = new Set();
                _g.label = 1;
            case 1:
                _g.trys.push([1, 14, , 15]);
                _g.label = 2;
            case 2:
                _g.trys.push([2, 7, 8, 13]);
                _a = true, _b = __asyncValues(reader.entries(signal));
                _g.label = 3;
            case 3: return [4 /*yield*/, _b.next()];
            case 4:
                if (!(_c = _g.sent(), _d = _c.done, !_d)) return [3 /*break*/, 6];
                _f = _c.value;
                _a = false;
                entry = _f;
                if (entry.kind !== "file")
                    return [3 /*break*/, 5];
                match = /^lib\/([^/]+)\/(libapp|libflutter)\.so$/u.exec(entry.path);
                if (match === null)
                    return [3 /*break*/, 5];
                if (paths.has(entry.path))
                    throw new analysisErrorCore_js_1.AnalysisInputError(operation, undefined, [
                        {
                            path: ["path"],
                            reason: "invalid_format",
                            message: "The selected APK has duplicate Flutter library members: ".concat(path, ": ").concat(entry.path),
                        },
                    ]);
                paths.add(entry.path);
                abis.add(match[1]);
                if (abis.size > MAX_FLUTTER_ABIS ||
                    Buffer.byteLength(entry.path) > MAX_LIBRARY_PATH_BYTES)
                    throw new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "memory", "Flutter library inventory exceeds the bounded ABI projection budget", {
                        max_flutter_abis: MAX_FLUTTER_ABIS,
                        max_library_path_bytes: MAX_LIBRARY_PATH_BYTES,
                    });
                libraries.push({
                    entry: entry,
                    abi: match[1],
                    kind: match[2] === "libapp" ? "libapp" : "libflutter",
                });
                _g.label = 5;
            case 5:
                _a = true;
                return [3 /*break*/, 3];
            case 6: return [3 /*break*/, 13];
            case 7:
                e_2_1 = _g.sent();
                e_2 = { error: e_2_1 };
                return [3 /*break*/, 13];
            case 8:
                _g.trys.push([8, , 11, 12]);
                if (!(!_a && !_d && (_e = _b.return))) return [3 /*break*/, 10];
                return [4 /*yield*/, _e.call(_b)];
            case 9:
                _g.sent();
                _g.label = 10;
            case 10: return [3 /*break*/, 12];
            case 11:
                if (e_2) throw e_2.error;
                return [7 /*endfinally*/];
            case 12: return [7 /*endfinally*/];
            case 13: return [2 /*return*/, libraries];
            case 14:
                cause_1 = _g.sent();
                throw mapPackageFailure(operation, path, cause_1);
            case 15: return [2 /*return*/];
        }
    });
}); };
/** The generator owns iterator closure, including early extraction failures. */
function openEntrySafely(reader, entry, operation, path, signal) {
    return __asyncGenerator(this, arguments, function openEntrySafely_1() {
        var cause_2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 4, , 5]);
                    return [4 /*yield*/, __await(reader.open(entry, signal))];
                case 1: return [5 /*yield**/, __values(__asyncDelegator.apply(void 0, [__asyncValues.apply(void 0, [_a.sent()])]))];
                case 2: return [4 /*yield*/, __await.apply(void 0, [_a.sent()])];
                case 3:
                    _a.sent();
                    return [3 /*break*/, 5];
                case 4:
                    cause_2 = _a.sent();
                    throw mapPackageFailure(operation, path, cause_2);
                case 5: return [2 /*return*/];
            }
        });
    });
}
var checkApkSize = function (operation, bytes) {
    if (bytes > APK_MAX_BYTES)
        throw new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "file-size", "The selected APK exceeds the ".concat(String(APK_MAX_BYTES), "-byte snapshot budget"), { max_apk_bytes: APK_MAX_BYTES, observed_bytes: bytes });
};
/**
 * Flutter build identification by pure parsing: reads `lib/<abi>/libapp.so`
 * and `libflutter.so` through the hardened ZIP reader and reports the Dart
 * snapshot hash, GNU build-id, and any labeled version strings verbatim.
 * Runs no engine, installs nothing, and performs no external lookups.
 */
var FlutterBuildProvider = /** @class */ (function () {
    function FlutterBuildProvider(options) {
        if (options === void 0) { options = {}; }
        var _a;
        this.ownedRoots = new Map();
        this.cleanupFailures = new Map();
        this.removeRoot =
            (_a = options.removeRoot) !== null && _a !== void 0 ? _a : (function (path) { return (0, promises_1.rm)(path, { recursive: true, force: true }); });
    }
    /**
     * Snapshot the admitted input into a provider-owned, read-only copy so a
     * concurrently modified original cannot mix into one observation. The
     * digest is taken from the snapshot, and every later read uses the
     * snapshot path.
     */
    FlutterBuildProvider.prototype.ownSnapshot = function (operation, path, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var root, cause_3, snapshotPath, readSource, source_1, _a, _b, _c, cause_4, before_1, output, _d, _e, _f, chunk_1, copiedBytes_1, bytesRead, _g, after, currentPath, info, sha256, cause_5;
            var _this = this;
            return __generator(this, function (_h) {
                switch (_h.label) {
                    case 0:
                        _h.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, (0, promises_1.mkdtemp)((0, node_path_1.join)((0, node_os_1.tmpdir)(), "rea-flutter-"))];
                    case 1:
                        root = _h.sent();
                        return [3 /*break*/, 3];
                    case 2:
                        cause_3 = _h.sent();
                        throw mapOwnedIoFailure(operation, cause_3);
                    case 3:
                        this.ownedRoots.set(root, new Set());
                        snapshotPath = (0, node_path_1.join)(root, "input.apk");
                        readSource = function (read) { return __awaiter(_this, void 0, void 0, function () {
                            var cause_6;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        _a.trys.push([0, 2, , 3]);
                                        return [4 /*yield*/, read()];
                                    case 1: return [2 /*return*/, _a.sent()];
                                    case 2:
                                        cause_6 = _a.sent();
                                        throw mapInputFailure(operation, path, cause_6);
                                    case 3: return [2 /*return*/];
                                }
                            });
                        }); };
                        _h.label = 4;
                    case 4:
                        _h.trys.push([4, 21, , 23]);
                        _h.label = 5;
                    case 5:
                        _h.trys.push([5, 7, , 8]);
                        _a = this.ownResource;
                        _b = [root];
                        _c = OwnedFileHandle_js_1.OwnedFileHandle.bind;
                        return [4 /*yield*/, (0, RegularFile_js_1.openRegularFile)(path, { symlinks: "follow", signal: signal })];
                    case 6:
                        source_1 = _a.apply(this, _b.concat([new (_c.apply(OwnedFileHandle_js_1.OwnedFileHandle, [void 0, _h.sent()]))()]));
                        return [3 /*break*/, 8];
                    case 7:
                        cause_4 = _h.sent();
                        if (cause_4 instanceof RegularFile_js_1.RegularFileAdmissionFailure) {
                            this.ownResource(root, cause_4.owner);
                            throw mapInputFailure(operation, path, cause_4.cause);
                        }
                        throw mapInputFailure(operation, path, cause_4);
                    case 8: return [4 /*yield*/, readSource(function () {
                            return source_1.handle.stat({ bigint: true });
                        })];
                    case 9:
                        before_1 = _h.sent();
                        checkApkSize(operation, Number(before_1.size));
                        _d = this.ownResource;
                        _e = [root];
                        _f = OwnedFileHandle_js_1.OwnedFileHandle.bind;
                        return [4 /*yield*/, (0, promises_1.open)(snapshotPath, "wx")];
                    case 10:
                        output = _d.apply(this, _e.concat([new (_f.apply(OwnedFileHandle_js_1.OwnedFileHandle, [void 0, _h.sent()]))()]));
                        chunk_1 = Buffer.alloc(64 * 1024);
                        copiedBytes_1 = 0;
                        _h.label = 11;
                    case 11:
                        if (!(copiedBytes_1 <= Number(before_1.size))) return [3 /*break*/, 14];
                        signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                        return [4 /*yield*/, readSource(function () {
                                return source_1.handle.read(chunk_1, 0, Math.min(chunk_1.length, Number(before_1.size) - copiedBytes_1 + 1), copiedBytes_1);
                            })];
                    case 12:
                        bytesRead = (_h.sent()).bytesRead;
                        signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                        if (bytesRead === 0)
                            return [3 /*break*/, 14];
                        copiedBytes_1 += bytesRead;
                        if (BigInt(copiedBytes_1) > before_1.size)
                            throw new analysisErrorCore_js_1.AnalysisArtifactChangedError(operation, path, "Selected file grew during snapshotting");
                        return [4 /*yield*/, output.handle.writeFile(chunk_1.subarray(0, bytesRead))];
                    case 13:
                        _h.sent();
                        return [3 /*break*/, 11];
                    case 14: return [4 /*yield*/, this.releaseResource(root, output)];
                    case 15:
                        _h.sent();
                        return [4 /*yield*/, Promise.all([
                                readSource(function () { return source_1.handle.stat({ bigint: true }); }),
                                (0, promises_1.stat)(path, { bigint: true }).catch(function (cause) {
                                    if (cause instanceof Error &&
                                        "code" in cause &&
                                        (cause.code === "EACCES" || cause.code === "EPERM"))
                                        throw mapInputFailure(operation, path, cause);
                                    throw new analysisErrorCore_js_1.AnalysisArtifactChangedError(operation, path, "Selected path became unavailable during snapshotting", { cause: cause });
                                }),
                            ])];
                    case 16:
                        _g = _h.sent(), after = _g[0], currentPath = _g[1];
                        if (BigInt(copiedBytes_1) !== before_1.size ||
                            !(0, RegularFile_js_1.sameRegularFileState)(before_1, after) ||
                            !(0, RegularFile_js_1.sameRegularFileState)(before_1, currentPath))
                            throw new analysisErrorCore_js_1.AnalysisArtifactChangedError(operation, path, "Selected file identity or contents changed during snapshotting");
                        return [4 /*yield*/, this.releaseResource(root, source_1)];
                    case 17:
                        _h.sent();
                        return [4 /*yield*/, (0, promises_1.chmod)(snapshotPath, 256)];
                    case 18:
                        _h.sent();
                        return [4 /*yield*/, (0, promises_1.stat)(snapshotPath)];
                    case 19:
                        info = _h.sent();
                        return [4 /*yield*/, sha256File(operation, snapshotPath, signal)];
                    case 20:
                        sha256 = _h.sent();
                        return [2 /*return*/, { root: root, path: snapshotPath, bytes: info.size, sha256: sha256 }];
                    case 21:
                        cause_5 = _h.sent();
                        return [4 /*yield*/, this.discardRoot(root)];
                    case 22:
                        _h.sent();
                        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                            throw new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: cause_5 });
                        throw mapOwnedIoFailure(operation, cause_5);
                    case 23: return [2 /*return*/];
                }
            });
        });
    };
    FlutterBuildProvider.prototype.readerFor = function (snapshot) {
        return this.ownResource(snapshot.root, new ZipArtifactReader_js_1.ZipArtifactReader(snapshot.path, "apk", APK_METADATA_READ_MAX_BYTES));
    };
    FlutterBuildProvider.prototype.ownResource = function (root, resource) {
        this.ownedRoots.get(root).add(resource);
        return resource;
    };
    FlutterBuildProvider.prototype.releaseResource = function (root, resource) {
        return __awaiter(this, void 0, void 0, function () {
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, resource.close()];
                    case 1:
                        _b.sent();
                        (_a = this.ownedRoots.get(root)) === null || _a === void 0 ? void 0 : _a.delete(resource);
                        return [2 /*return*/];
                }
            });
        });
    };
    /** Close every owned handle before removing its root; retain any failure. */
    FlutterBuildProvider.prototype.discardRoot = function (root) {
        return __awaiter(this, void 0, void 0, function () {
            var resources, attempts, failures, cause_7;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        resources = this.ownedRoots.get(root);
                        if (resources === undefined)
                            return [2 /*return*/, true];
                        return [4 /*yield*/, Promise.allSettled(__spreadArray([], resources, true).map(function (resource) { return _this.releaseResource(root, resource); }))];
                    case 1:
                        attempts = _a.sent();
                        failures = attempts.flatMap(function (attempt) {
                            return attempt.status === "rejected" ? [attempt.reason] : [];
                        });
                        if (failures.length > 0) {
                            this.cleanupFailures.set(root, failures);
                            return [2 /*return*/, false];
                        }
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, 4, , 5]);
                        return [4 /*yield*/, this.removeRoot(root)];
                    case 3:
                        _a.sent();
                        this.ownedRoots.delete(root);
                        this.cleanupFailures.delete(root);
                        return [2 /*return*/, true];
                    case 4:
                        cause_7 = _a.sent();
                        this.cleanupFailures.set(root, [cause_7]);
                        return [2 /*return*/, false];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    /** Pure parsing; the provider is always available. */
    FlutterBuildProvider.prototype.inspectAvailability = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, {
                        status: "available",
                        code: null,
                        reason: null,
                        diagnostics: { engine: "static-apk-parsing" },
                    }];
            });
        });
    };
    /** Retain failed snapshot cleanup ownership and retry it on close. */
    FlutterBuildProvider.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var failures, _i, _a, root;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        failures = [];
                        _i = 0, _a = __spreadArray([], this.ownedRoots.keys(), true);
                        _b.label = 1;
                    case 1:
                        if (!(_i < _a.length)) return [3 /*break*/, 4];
                        root = _a[_i];
                        return [4 /*yield*/, this.discardRoot(root)];
                    case 2:
                        if (!(_b.sent()))
                            failures.push({ root: root, causes: this.cleanupFailures.get(root) });
                        _b.label = 3;
                    case 3:
                        _i++;
                        return [3 /*break*/, 1];
                    case 4:
                        if (failures.length > 0)
                            throw new providerCleanupError_js_1.ProviderCleanupError(exports.FLUTTER_PROVIDER_IDENTITY.id, failures.map(function (_a) {
                                var root = _a.root;
                                return root;
                            }), {
                                reason: failures
                                    .flatMap(function (_a) {
                                    var causes = _a.causes;
                                    return causes.map(function (cause) {
                                        return cause instanceof Error ? cause.message : String(cause);
                                    });
                                })
                                    .join("; "),
                                retained_roots: failures.map(function (_a) {
                                    var root = _a.root, causes = _a.causes;
                                    return ({
                                        path: root,
                                        failures: causes.map(function (cause) { return (__assign({ name: cause instanceof Error ? cause.name : "UnknownError", message: cause instanceof Error ? cause.message : String(cause) }, (cause instanceof Error &&
                                            "code" in cause &&
                                            typeof cause.code === "string"
                                            ? { code: cause.code }
                                            : {}))); }),
                                    });
                                }),
                            }, {
                                cause: new AggregateError(failures.flatMap(function (_a) {
                                    var causes = _a.causes;
                                    return causes;
                                }), "Flutter snapshot cleanup failed"),
                                operation: "close_flutter_build",
                            });
                        return [2 /*return*/];
                }
            });
        });
    };
    FlutterBuildProvider.prototype.execute = function (request, options) {
        return __awaiter(this, void 0, void 0, function () {
            var path, signal, snapshot, result, reader, libraries, _a, cause_8;
            var _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        if (((_b = options === null || options === void 0 ? void 0 : options.signal) === null || _b === void 0 ? void 0 : _b.aborted) === true)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(request.operation))];
                        path = request.input.path;
                        signal = options === null || options === void 0 ? void 0 : options.signal;
                        _c.label = 1;
                    case 1:
                        _c.trys.push([1, 8, 9, 12]);
                        return [4 /*yield*/, this.ownSnapshot(request.operation, path, signal)];
                    case 2:
                        snapshot = _c.sent();
                        reader = this.readerFor(snapshot);
                        return [4 /*yield*/, collectFlutterLibraries(reader, request.operation, path, signal)];
                    case 3:
                        libraries = _c.sent();
                        if (!(request.operation === "inspect_dart_aot")) return [3 /*break*/, 5];
                        return [4 /*yield*/, this.inspectDartAot(path, request.input.abi, signal, snapshot, reader, libraries)];
                    case 4:
                        _a = _c.sent();
                        return [3 /*break*/, 7];
                    case 5: return [4 /*yield*/, this.identifyFlutterBuild(path, signal, snapshot, reader, libraries)];
                    case 6:
                        _a = _c.sent();
                        _c.label = 7;
                    case 7:
                        result = _a;
                        return [3 /*break*/, 12];
                    case 8:
                        cause_8 = _c.sent();
                        result = (0, result_js_1.err)(mapOwnedIoFailure(request.operation, cause_8));
                        return [3 /*break*/, 12];
                    case 9:
                        if (!(snapshot !== undefined)) return [3 /*break*/, 11];
                        return [4 /*yield*/, this.discardRoot(snapshot.root)];
                    case 10:
                        _c.sent();
                        _c.label = 11;
                    case 11: return [7 /*endfinally*/];
                    case 12:
                        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(request.operation, { cause: signal.reason }))];
                        return [2 /*return*/, result];
                }
            });
        });
    };
    FlutterBuildProvider.prototype.identifyFlutterBuild = function (path, signal, snapshot, reader, flutterEntries) {
        return __awaiter(this, void 0, void 0, function () {
            var operation, _i, flutterEntries_1, entry, declaredTotal, facts, extractedTotal, libraryIndex, _a, flutterEntries_2, _b, entry, abi, kind, stream, hash, snapshotScanner, labeledScanner, engineFile, _c, _d, _e, _f, bytes, headerPrefix, headerBytes, _g, stream_2, stream_2_1, chunk, view, e_3_1, digest, current, scan, labeled, buildIds, abis, flutterDetected, partial;
            var _h, e_3, _j, _k;
            var _l;
            return __generator(this, function (_m) {
                switch (_m.label) {
                    case 0:
                        operation = "identify_flutter_build";
                        for (_i = 0, flutterEntries_1 = flutterEntries; _i < flutterEntries_1.length; _i++) {
                            entry = flutterEntries_1[_i].entry;
                            if (entry.declaredSize !== null && entry.declaredSize > LIBRARY_MAX_BYTES)
                                return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "file-size", "".concat(entry.path, " exceeds the library read budget"), { max_library_bytes: LIBRARY_MAX_BYTES, entry_path: entry.path }))];
                        }
                        declaredTotal = flutterEntries.reduce(function (total, _a) {
                            var _b;
                            var entry = _a.entry;
                            return total + ((_b = entry.declaredSize) !== null && _b !== void 0 ? _b : 0);
                        }, 0);
                        if (declaredTotal > TOTAL_EXTRACTION_MAX_BYTES)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "file-size", "declared library sizes total ".concat(String(declaredTotal), " bytes, exceeding the ").concat(String(TOTAL_EXTRACTION_MAX_BYTES), "-byte cumulative budget before any extraction"), {
                                    max_total_bytes: TOTAL_EXTRACTION_MAX_BYTES,
                                    declared_total: declaredTotal,
                                }))];
                        facts = new Map();
                        extractedTotal = 0;
                        libraryIndex = 0;
                        _a = 0, flutterEntries_2 = flutterEntries;
                        _m.label = 1;
                    case 1:
                        if (!(_a < flutterEntries_2.length)) return [3 /*break*/, 24];
                        _b = flutterEntries_2[_a], entry = _b.entry, abi = _b.abi, kind = _b.kind;
                        stream = openEntrySafely(reader, entry, operation, path, signal);
                        hash = (0, node_crypto_1.createHash)("sha256");
                        snapshotScanner = new FlutterPayloadScan_js_1.SnapshotHashScanner();
                        labeledScanner = new FlutterPayloadScan_js_1.LabeledStringScanner();
                        if (!(kind === "libflutter")) return [3 /*break*/, 3];
                        _d = this.ownResource;
                        _e = [snapshot.root];
                        _f = OwnedFileHandle_js_1.OwnedFileHandle.bind;
                        return [4 /*yield*/, (0, promises_1.open)((0, node_path_1.join)(snapshot.root, "engine-".concat(libraryIndex++, ".so")), "wx+")];
                    case 2:
                        _c = _d.apply(this, _e.concat([new (_f.apply(OwnedFileHandle_js_1.OwnedFileHandle, [void 0, _m.sent()]))()]));
                        return [3 /*break*/, 4];
                    case 3:
                        _c = null;
                        _m.label = 4;
                    case 4:
                        engineFile = _c;
                        bytes = 0;
                        headerPrefix = Buffer.alloc(DartElf_js_1.ELF_HEADER_MAX_BYTES);
                        headerBytes = 0;
                        _m.label = 5;
                    case 5:
                        _m.trys.push([5, 13, 14, 19]);
                        _g = true, stream_2 = (e_3 = void 0, __asyncValues(stream));
                        _m.label = 6;
                    case 6: return [4 /*yield*/, stream_2.next()];
                    case 7:
                        if (!(stream_2_1 = _m.sent(), _h = stream_2_1.done, !_h)) return [3 /*break*/, 12];
                        _k = stream_2_1.value;
                        _g = false;
                        chunk = _k;
                        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation, {
                                    cause: signal.reason,
                                }))];
                        view = chunk;
                        headerBytes += view.copy(headerPrefix, headerBytes, 0, Math.min(view.length, headerPrefix.length - headerBytes));
                        bytes += view.byteLength;
                        if (bytes > LIBRARY_MAX_BYTES)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "file-size", "".concat(entry.path, " exceeds the ").concat(String(LIBRARY_MAX_BYTES), "-byte read budget while streaming"), {
                                    max_library_bytes: LIBRARY_MAX_BYTES,
                                    entry_path: entry.path,
                                }))];
                        hash.update(view);
                        if (!(kind === "libapp")) return [3 /*break*/, 8];
                        snapshotScanner.push(view);
                        return [3 /*break*/, 10];
                    case 8:
                        labeledScanner.push(view);
                        return [4 /*yield*/, engineFile.handle.writeFile(view)];
                    case 9:
                        _m.sent();
                        _m.label = 10;
                    case 10:
                        // Enforce the cumulative cap inside the chunk loop so refusal
                        // happens before the remaining bytes are streamed and hashed.
                        if (extractedTotal + bytes > TOTAL_EXTRACTION_MAX_BYTES)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "file-size", "cumulative library extraction across ".concat(String(flutterEntries.length), " entries exceeds the ").concat(String(TOTAL_EXTRACTION_MAX_BYTES), "-byte budget"), { max_total_bytes: TOTAL_EXTRACTION_MAX_BYTES }))];
                        _m.label = 11;
                    case 11:
                        _g = true;
                        return [3 /*break*/, 6];
                    case 12: return [3 /*break*/, 19];
                    case 13:
                        e_3_1 = _m.sent();
                        e_3 = { error: e_3_1 };
                        return [3 /*break*/, 19];
                    case 14:
                        _m.trys.push([14, , 17, 18]);
                        if (!(!_g && !_h && (_j = stream_2.return))) return [3 /*break*/, 16];
                        return [4 /*yield*/, _j.call(stream_2)];
                    case 15:
                        _m.sent();
                        _m.label = 16;
                    case 16: return [3 /*break*/, 18];
                    case 17:
                        if (e_3) throw e_3.error;
                        return [7 /*endfinally*/];
                    case 18: return [7 /*endfinally*/];
                    case 19:
                        extractedTotal += bytes;
                        digest = hash.digest("hex");
                        current = (_l = facts.get(abi)) !== null && _l !== void 0 ? _l : emptyFacts();
                        if (!(kind === "libapp")) return [3 /*break*/, 20];
                        scan = snapshotScanner.result();
                        if (scan.capped)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "memory", "Snapshot hash candidates exceed the retained evidence budget", {
                                    max_snapshot_hash_candidates: FlutterPayloadScan_js_1.MAX_SNAPSHOT_HASH_CANDIDATES,
                                    entry_path: entry.path,
                                }))];
                        facts.set(abi, __assign(__assign({}, current), { libapp: {
                                present: true,
                                bytes: bytes,
                                sha256: digest,
                                elfHeaderValid: (0, DartElf_js_1.readElfHeader)(headerPrefix.subarray(0, headerBytes), bytes)
                                    .header !== undefined,
                                sources: scan.sources,
                                candidates: scan.candidates,
                            } }));
                        return [3 /*break*/, 23];
                    case 20:
                        labeled = labeledScanner.result();
                        return [4 /*yield*/, (0, ElfBuildId_js_1.readElfBuildIds)(engineFile.handle, bytes, signal)];
                    case 21:
                        buildIds = _m.sent();
                        return [4 /*yield*/, this.releaseResource(snapshot.root, engineFile)];
                    case 22:
                        _m.sent();
                        facts.set(abi, __assign(__assign({}, current), { libflutter: __assign({ present: true, bytes: bytes, sha256: digest, buildId: buildIds.failures.length === 0 && buildIds.candidates.length === 1
                                    ? buildIds.candidates[0]
                                    : null, buildIdCandidates: buildIds.candidates, buildIdFailures: buildIds.failures.map(function (failure) { return failure.reason; }) }, labeled) }));
                        _m.label = 23;
                    case 23:
                        _a++;
                        return [3 /*break*/, 1];
                    case 24:
                        abis = __spreadArray([], facts.entries(), true).map(function (_a) {
                            var abi = _a[0], value = _a[1];
                            return ({
                                abi: abi,
                                libapp: {
                                    present: value.libapp.present,
                                    bytes: value.libapp.bytes,
                                    sha256: value.libapp.sha256,
                                    elf_header_valid: value.libapp.elfHeaderValid,
                                    snapshot_hash_sources: value.libapp.sources,
                                    snapshot_hash_candidates: __spreadArray([], value.libapp.candidates, true),
                                    snapshot_hash: value.libapp.candidates.length === 1
                                        ? value.libapp.candidates[0]
                                        : null,
                                },
                                libflutter: {
                                    present: value.libflutter.present,
                                    bytes: value.libflutter.bytes,
                                    sha256: value.libflutter.sha256,
                                    build_id: value.libflutter.buildId,
                                    build_id_candidates: __spreadArray([], value.libflutter.buildIdCandidates, true),
                                    dart_version: value.libflutter.dartVersion,
                                    dart_version_capped: value.libflutter.dartVersionCapped,
                                    toolchain_lines: __spreadArray([], value.libflutter.toolchainLines, true),
                                    toolchain_capped: value.libflutter.toolchainCapped,
                                },
                            });
                        })
                            .sort(function (left, right) { return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.abi, right.abi); });
                        flutterDetected = abis.some(function (entry) { return entry.libapp.present; });
                        partial = abis.some(function (entry) {
                            return (entry.libapp.present &&
                                (entry.libapp.snapshot_hash === null ||
                                    entry.libapp.snapshot_hash_sources !== 2 ||
                                    entry.libapp.elf_header_valid !== true)) ||
                                entry.libflutter.toolchain_capped ||
                                entry.libflutter.dart_version_capped ||
                                entry.libapp.present !== entry.libflutter.present;
                        }) ||
                            __spreadArray([], facts.values(), true).some(function (value) {
                                return value.libflutter.buildIdFailures.length > 0 ||
                                    value.libflutter.buildIdCandidates.length > 1;
                            });
                        return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)({
                                target: { path: path, bytes: snapshot.bytes, sha256: snapshot.sha256 },
                                flutter_detected: flutterDetected,
                                abis: abis,
                                coverage: partial ? "partial" : "complete",
                            }, exports.FLUTTER_PROVIDER_IDENTITY, {
                                subject: { path: path, format: "apk", sha256: snapshot.sha256 },
                                locations: [{ kind: "artifact-path", path: path }],
                                limitations: __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([
                                    "The APK is read through an owned read-only snapshot; concurrent changes to the original cannot mix into this observation",
                                    "The snapshot hash identifies a Dart SDK build only against an external mapping dataset; REA performs no lookup",
                                    "Release engine builds often carry no labeled Dart version string; absence is reported, not guessed",
                                    "Engine build IDs come only from ELF-declared PT_NOTE/SHT_NOTE records; conflicting or incompletely examined notes preserve candidates and report partial coverage"
                                ], __spreadArray([], facts, true).flatMap(function (_a) {
                                    var abi = _a[0], value = _a[1];
                                    return __spreadArray(__spreadArray([], value.libflutter.buildIdFailures.map(function (reason) { return "lib/".concat(abi, "/libflutter.so: ").concat(reason); }), true), (value.libflutter.buildIdCandidates.length > 1
                                        ? ["lib/".concat(abi, "/libflutter.so has conflicting GNU build IDs")]
                                        : []), true);
                                }), true), abis
                                    .filter(function (entry) { return entry.libflutter.toolchain_capped; })
                                    .map(function (entry) {
                                    return "lib/".concat(entry.abi, "/libflutter.so has toolchain labels omitted by the complete-label grammar or the 4-line projection");
                                }), true), abis
                                    .filter(function (entry) { return entry.libflutter.dart_version_capped; })
                                    .map(function (entry) {
                                    return "lib/".concat(entry.abi, "/libflutter.so has Dart version labels omitted by the complete-label grammar or the single-version projection");
                                }), true), [
                                    "The snapshot hash sits 20 bytes after each snapshot magic in the AOT payload; findings are observations of that layout",
                                    "ELF header validity checks the supported header layout and declared table extents; identification does not resolve symbols or validate table contents"
                                ], false), abis
                                    .filter(function (entry) {
                                    return entry.libapp.present &&
                                        entry.libapp.snapshot_hash_sources !== 2;
                                })
                                    .map(function (entry) {
                                    return "lib/".concat(entry.abi, "/libapp.so carries ").concat(String(entry.libapp.snapshot_hash_sources), " snapshot section(s); a complete AOT payload carries two, so the library is truncated or nonstandard");
                                }), true), abis
                                    .filter(function (entry) {
                                    return entry.libapp.present &&
                                        entry.libapp.elf_header_valid !== true;
                                })
                                    .map(function (entry) {
                                    return "lib/".concat(entry.abi, "/libapp.so has a truncated, malformed, or unsupported ELF header or table extent; byte-scanned hashes remain observations only");
                                }), true), (flutterDetected
                                    ? []
                                    : [
                                        "No lib/*/libapp.so was found; the target does not carry a Flutter AOT payload",
                                    ]), true),
                            }))];
                }
            });
        });
    };
    FlutterBuildProvider.prototype.inspectDartAot = function (path, abi, signal, snapshot, reader, libraries) {
        return __awaiter(this, void 0, void 0, function () {
            var candidates, preference, selected, declared, imagePath, imageHash, imageWriter, _a, _b, _c, stream, total, _d, stream_3, stream_3_1, chunk, view, e_4_1, imageSha256, image, imageLength, file, _e, _f, _g, result, bounded, symbolNames, sections, dataHeaders, isolateData, inventory, _i, _h, symbol, name_1, header, observedOffsets, aliasedDataSymbols, hashes, _j, dataHeaders_1, section, hashScan, overlappingDataSymbols, pool, snapshotPartial, poolPartial;
            var _k, e_4, _l, _m;
            var _o, _p, _q, _r;
            return __generator(this, function (_s) {
                switch (_s.label) {
                    case 0:
                        candidates = libraries.filter(function (library) { return library.kind === "libapp"; });
                        if (candidates.length === 0)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisUnsupportedTargetError("inspect_dart_aot", path, "No lib/<abi>/libapp.so was found; the target carries no Dart AOT payload"))];
                        preference = ["arm64-v8a", "x86_64", "x86", "armeabi-v7a"];
                        selected = abi === undefined
                            ? __spreadArray([], candidates, true).sort(function (left, right) {
                                return (preference.indexOf(left.abi) + 1 || preference.length + 1) -
                                    (preference.indexOf(right.abi) + 1 || preference.length + 1) ||
                                    (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.abi, right.abi);
                            })[0]
                            : candidates.find(function (candidate) { return candidate.abi === abi; });
                        if (selected === undefined)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisUnsupportedTargetError("inspect_dart_aot", path, "No libapp.so was found for ABI ".concat(abi !== null && abi !== void 0 ? abi : "(none)", "; available: ").concat(candidates
                                    .map(function (candidate) { return candidate.abi; })
                                    .join(", "))))];
                        declared = (_o = selected.entry.declaredSize) !== null && _o !== void 0 ? _o : LIBRARY_MAX_BYTES + 1;
                        if (declared > LIBRARY_MAX_BYTES)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisResourceConstraintError("inspect_dart_aot", "file-size", "lib/".concat(selected.abi, "/libapp.so declares ").concat(String(declared), " bytes, exceeding the ").concat(String(LIBRARY_MAX_BYTES), "-byte read budget"), { max_library_bytes: LIBRARY_MAX_BYTES }))];
                        imagePath = (0, node_path_1.join)(snapshot.root, "libapp.so");
                        imageHash = (0, node_crypto_1.createHash)("sha256");
                        _a = this.ownResource;
                        _b = [snapshot.root];
                        _c = OwnedFileHandle_js_1.OwnedFileHandle.bind;
                        return [4 /*yield*/, (0, promises_1.open)(imagePath, "wx")];
                    case 1:
                        imageWriter = _a.apply(this, _b.concat([new (_c.apply(OwnedFileHandle_js_1.OwnedFileHandle, [void 0, _s.sent()]))()]));
                        stream = openEntrySafely(reader, selected.entry, "inspect_dart_aot", path, signal);
                        total = 0;
                        _s.label = 2;
                    case 2:
                        _s.trys.push([2, 8, 9, 14]);
                        _d = true, stream_3 = __asyncValues(stream);
                        _s.label = 3;
                    case 3: return [4 /*yield*/, stream_3.next()];
                    case 4:
                        if (!(stream_3_1 = _s.sent(), _k = stream_3_1.done, !_k)) return [3 /*break*/, 7];
                        _m = stream_3_1.value;
                        _d = false;
                        chunk = _m;
                        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("inspect_dart_aot"))];
                        view = chunk;
                        total += view.byteLength;
                        if (total > LIBRARY_MAX_BYTES)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisResourceConstraintError("inspect_dart_aot", "file-size", "lib/".concat(selected.abi, "/libapp.so exceeds the ").concat(String(LIBRARY_MAX_BYTES), "-byte read budget while streaming"), { max_library_bytes: LIBRARY_MAX_BYTES }))];
                        imageHash.update(view);
                        return [4 /*yield*/, imageWriter.handle.writeFile(view)];
                    case 5:
                        _s.sent();
                        _s.label = 6;
                    case 6:
                        _d = true;
                        return [3 /*break*/, 3];
                    case 7: return [3 /*break*/, 14];
                    case 8:
                        e_4_1 = _s.sent();
                        e_4 = { error: e_4_1 };
                        return [3 /*break*/, 14];
                    case 9:
                        _s.trys.push([9, , 12, 13]);
                        if (!(!_d && !_k && (_l = stream_3.return))) return [3 /*break*/, 11];
                        return [4 /*yield*/, _l.call(stream_3)];
                    case 10:
                        _s.sent();
                        _s.label = 11;
                    case 11: return [3 /*break*/, 13];
                    case 12:
                        if (e_4) throw e_4.error;
                        return [7 /*endfinally*/];
                    case 13: return [7 /*endfinally*/];
                    case 14: return [4 /*yield*/, this.releaseResource(snapshot.root, imageWriter)];
                    case 15:
                        _s.sent();
                        imageSha256 = imageHash.digest("hex");
                        image = Buffer.alloc(declared + 1);
                        imageLength = 0;
                        _e = this.ownResource;
                        _f = [snapshot.root];
                        _g = OwnedFileHandle_js_1.OwnedFileHandle.bind;
                        return [4 /*yield*/, (0, promises_1.open)(imagePath, "r")];
                    case 16:
                        file = _e.apply(this, _f.concat([new (_g.apply(OwnedFileHandle_js_1.OwnedFileHandle, [void 0, _s.sent()]))()]));
                        _s.label = 17;
                    case 17:
                        if (!(imageLength < image.length)) return [3 /*break*/, 19];
                        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("inspect_dart_aot"))];
                        return [4 /*yield*/, file.handle.read(image, imageLength, image.length - imageLength, null)];
                    case 18:
                        result = _s.sent();
                        signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                        if (result.bytesRead === 0)
                            return [3 /*break*/, 19];
                        imageLength += result.bytesRead;
                        return [3 /*break*/, 17];
                    case 19: return [4 /*yield*/, this.releaseResource(snapshot.root, file)];
                    case 20:
                        _s.sent();
                        signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                        bounded = image.subarray(0, imageLength);
                        symbolNames = [
                            "_kDartVmSnapshotData",
                            "_kDartVmSnapshotInstructions",
                            "_kDartIsolateSnapshotData",
                            "_kDartIsolateSnapshotInstructions",
                        ];
                        sections = [];
                        dataHeaders = [];
                        isolateData = null;
                        return [4 /*yield*/, (0, DartElf_js_1.readElfSymbols)(bounded, symbolNames, signal)];
                    case 21:
                        inventory = _s.sent();
                        for (_i = 0, _h = inventory.symbols; _i < _h.length; _i++) {
                            symbol = _h[_i];
                            name_1 = symbol.name;
                            header = name_1.endsWith("Data")
                                ? (0, DartElf_js_1.readSnapshotHeader)(bounded.subarray(symbol.offset, symbol.offset + symbol.size), 0)
                                : null;
                            sections.push({
                                name: name_1,
                                offset: symbol.offset,
                                size: symbol.size,
                                magic_valid: (_p = header === null || header === void 0 ? void 0 : header.magicValid) !== null && _p !== void 0 ? _p : false,
                                kind: (_q = header === null || header === void 0 ? void 0 : header.kind) !== null && _q !== void 0 ? _q : null,
                                header_length: (_r = header === null || header === void 0 ? void 0 : header.headerLength) !== null && _r !== void 0 ? _r : null,
                            });
                            if (header !== null)
                                dataHeaders.push(__assign(__assign({}, symbol), { header: header }));
                            if (name_1 === "_kDartIsolateSnapshotData")
                                isolateData = image.subarray(symbol.offset, symbol.offset + symbol.size);
                        }
                        observedOffsets = new Set();
                        aliasedDataSymbols = false;
                        hashes = [];
                        for (_j = 0, dataHeaders_1 = dataHeaders; _j < dataHeaders_1.length; _j++) {
                            section = dataHeaders_1[_j];
                            if (observedOffsets.has(section.offset)) {
                                aliasedDataSymbols = true;
                                continue;
                            }
                            observedOffsets.add(section.offset);
                            if (section.header.hash !== null)
                                hashes.push(section.header.hash);
                        }
                        hashScan = {
                            sources: hashes.length,
                            candidates: __spreadArray([], new Set(hashes), true),
                        };
                        overlappingDataSymbols = dataHeaders.some(function (section, index) {
                            return dataHeaders
                                .slice(0, index)
                                .some(function (previous) {
                                return previous.offset < section.offset + section.size &&
                                    section.offset < previous.offset + previous.size;
                            });
                        });
                        if (sections.length === 0)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisUnsupportedTargetError("inspect_dart_aot", path, "No recognizable Dart snapshot symbols were found: ".concat(inventory.failures.map(function (failure) { return failure.reason; }).join("; "))))];
                        return [4 /*yield*/, projectStringPool(isolateData, signal)];
                    case 22:
                        pool = _s.sent();
                        snapshotPartial = inventory.failures.length > 0 ||
                            aliasedDataSymbols ||
                            overlappingDataSymbols ||
                            sections.length < symbolNames.length ||
                            dataHeaders.length !== SYMBOL_PAIR_COUNT ||
                            dataHeaders.some(function (section) { return !section.header.complete; }) ||
                            hashScan.candidates.length !== 1 ||
                            hashScan.sources !== SYMBOL_PAIR_COUNT;
                        poolPartial = isolateData === null ||
                            pool.collectionCapped ||
                            pool.packageUriCount > MAX_POOL_URIS ||
                            pool.dartUriCount > MAX_POOL_URIS ||
                            pool.classLikeTokenCount > MAX_POOL_TOKENS;
                        return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)({
                                target: { path: path, bytes: snapshot.bytes, sha256: snapshot.sha256 },
                                abi: selected.abi,
                                libapp: {
                                    coverage: snapshotPartial ? "partial" : "complete",
                                    bytes: imageLength,
                                    sha256: imageSha256,
                                    snapshot_hash: hashScan.candidates.length === 1 ? hashScan.candidates[0] : null,
                                    snapshot_hash_candidates: __spreadArray([], hashScan.candidates, true),
                                    snapshot_hash_sources: hashScan.sources,
                                    sections: sections,
                                },
                                string_pool: {
                                    coverage: poolPartial ? "partial" : "complete",
                                    package_uris: pool.packageUris.slice(0, MAX_POOL_URIS),
                                    package_uri_count_at_least: pool.packageUriCount,
                                    dart_uris: pool.dartUris.slice(0, MAX_POOL_URIS),
                                    dart_uri_count_at_least: pool.dartUriCount,
                                    class_like_tokens: pool.classLikeTokens.slice(0, MAX_POOL_TOKENS),
                                    class_like_token_count_at_least: pool.classLikeTokenCount,
                                    printable_run_count: pool.printableRunCount,
                                },
                                coverage: snapshotPartial || poolPartial ? "partial" : "complete",
                            }, exports.FLUTTER_PROVIDER_IDENTITY, {
                                subject: { path: path, format: "apk", sha256: snapshot.sha256 },
                                locations: [{ kind: "artifact-path", path: path }],
                                limitations: __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([
                                    "The APK is read through an owned read-only snapshot; concurrent changes to the original cannot mix into this observation",
                                    "Snapshot sections are located through the ELF dynamic symbol table; a payload without exported snapshot symbols is refused rather than guessed",
                                    "Snapshot hash sources are the headers at the start of the VM and isolate data symbols; complete decoding supports kind 3 (the Dart 2.14 FullAOT layout), a valid hash and a declared length that fits its symbol, including the four magic bytes; other kind values remain observed with partial coverage",
                                    "String-pool entries are byte-pattern observations from the isolate data section, not deserialized cluster semantics; typed class and function recovery needs an SDK-specific parser",
                                    "class_like_tokens are identifier-shaped runs and include incidental matches",
                                    "string-pool counts are lower bounds: collection stops at twice each projection bound, and any value beyond that is counted only through the capped flag"
                                ], inventory.failures.map(function (failure) { return failure.reason; }), true), (sections.length < symbolNames.length
                                    ? [
                                        "Only ".concat(String(sections.length), " of 4 snapshot symbols were present"),
                                    ]
                                    : []), true), (aliasedDataSymbols
                                    ? [
                                        "Two or more snapshot data symbols share one header offset; its hash counts as one source instead of two agreeing ones",
                                    ]
                                    : []), true), (overlappingDataSymbols && !aliasedDataSymbols
                                    ? [
                                        "Snapshot data symbol ranges overlap; independent VM/isolate coverage is not established",
                                    ]
                                    : []), true), dataHeaders
                                    .filter(function (section) { return !section.header.complete; })
                                    .map(function (section) {
                                    return "".concat(section.name, " has an incomplete or invalid snapshot header: kind ").concat(String(section.header.kind), " (AOT app requires 3), declared length ").concat(String(section.header.headerLength), " excludes the four magic bytes, symbol size ").concat(String(section.size), ", valid hash ").concat(String(section.header.hash !== null));
                                }), true), (pool.collectionCapped
                                    ? [
                                        "String-pool collection or printable-run capacity was exceeded; counts are lower bounds and overflowed runs are omitted",
                                    ]
                                    : []), true), (pool.dartUriCount > MAX_POOL_URIS
                                    ? [
                                        "dart_uris reports ".concat(String(MAX_POOL_URIS), " of at least ").concat(String(pool.dartUriCount), " distinct URIs"),
                                    ]
                                    : []), true), (pool.packageUriCount > MAX_POOL_URIS
                                    ? [
                                        "package_uris reports ".concat(String(MAX_POOL_URIS), " of at least ").concat(String(pool.packageUriCount), " distinct URIs"),
                                    ]
                                    : []), true), (pool.classLikeTokenCount > MAX_POOL_TOKENS
                                    ? [
                                        "class_like_tokens reports ".concat(String(MAX_POOL_TOKENS), " of at least ").concat(String(pool.classLikeTokenCount), " distinct tokens"),
                                    ]
                                    : []), true),
                            }))];
                }
            });
        });
    };
    return FlutterBuildProvider;
}());
exports.FlutterBuildProvider = FlutterBuildProvider;
/**
 * Categorize printable runs from one snapshot data section. Collection stops
 * admitting new distinct entries once each category reaches its projection
 * bound times a slack factor, so allocation and sorting stay proportional to
 * the response rather than to an adversarial payload; counts still reflect
 * how far scanning proceeded before the collection cap tripped.
 */
var projectStringPool = function (section, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var packages, darts, tokens, runCount, collectionCapped, COLLECTION_SLACK, MAX_RUN_BYTES, packageBudget, dartBudget, tokenBudget, run, consider, overflowed, start, _i, _a, byte;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                packages = new Set();
                darts = new Set();
                tokens = new Set();
                runCount = 0;
                collectionCapped = false;
                COLLECTION_SLACK = 2;
                MAX_RUN_BYTES = 1024;
                packageBudget = MAX_POOL_URIS * COLLECTION_SLACK;
                dartBudget = MAX_POOL_URIS * COLLECTION_SLACK;
                tokenBudget = MAX_POOL_TOKENS * COLLECTION_SLACK;
                if (!(section !== null)) return [3 /*break*/, 5];
                run = "";
                consider = function (text) {
                    if (text.length < 5)
                        return;
                    runCount += 1;
                    if (text.startsWith("package:")) {
                        if (!packages.has(text) && packages.size >= packageBudget)
                            collectionCapped = true;
                        else
                            packages.add(text);
                    }
                    else if (text.startsWith("dart:")) {
                        if (!darts.has(text) && darts.size >= dartBudget)
                            collectionCapped = true;
                        else
                            darts.add(text);
                    }
                    else if (text.length <= 128 &&
                        text.length >= 5 &&
                        IDENTIFIER_PATTERN.test(text)) {
                        if (!tokens.has(text) && tokens.size >= tokenBudget)
                            collectionCapped = true;
                        else
                            tokens.add(text);
                    }
                };
                overflowed = false;
                start = 0;
                _b.label = 1;
            case 1:
                if (!(start < section.length)) return [3 /*break*/, 4];
                return [4 /*yield*/, (0, promises_2.setImmediate)()];
            case 2:
                _b.sent();
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                for (_i = 0, _a = section.subarray(start, start + 64 * 1024); _i < _a.length; _i++) {
                    byte = _a[_i];
                    if (byte >= 0x20 && byte < 0x7f) {
                        // A single unbounded run (an adversarial NUL-free section) never
                        // materializes: growth stops at the cap and the entire run is
                        // discarded at its delimiter, since a truncated prefix would be
                        // fabricated evidence rather than an observation.
                        if (run.length < MAX_RUN_BYTES)
                            run += String.fromCharCode(byte);
                        else {
                            overflowed = true;
                            collectionCapped = true;
                        }
                    }
                    else {
                        if (!overflowed)
                            consider(run);
                        overflowed = false;
                        run = "";
                    }
                }
                _b.label = 3;
            case 3:
                start += 64 * 1024;
                return [3 /*break*/, 1];
            case 4:
                if (!overflowed)
                    consider(run);
                _b.label = 5;
            case 5:
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                return [2 /*return*/, {
                        packageUris: __spreadArray([], packages, true).sort(),
                        packageUriCount: packages.size,
                        dartUris: __spreadArray([], darts, true).sort(),
                        dartUriCount: darts.size,
                        classLikeTokens: __spreadArray([], tokens, true).sort(),
                        classLikeTokenCount: tokens.size,
                        printableRunCount: runCount,
                        collectionCapped: collectionCapped,
                    }];
        }
    });
}); };
