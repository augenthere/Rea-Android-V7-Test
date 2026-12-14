"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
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
var __await = (this && this.__await) || function (v) { return this instanceof __await ? (this.v = v, this) : new __await(v); }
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
var __asyncDelegator = (this && this.__asyncDelegator) || function (o) {
    var i, p;
    return i = {}, verb("next"), verb("throw", function (e) { throw e; }), verb("return"), i[Symbol.iterator] = function () { return this; }, i;
    function verb(n, f) { i[n] = o[n] ? function (v) { return (p = !p) ? { value: __await(o[n](v)), done: false } : f ? f(v) : v; } : f; }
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
var _NodeFileReader_instances, _NodeFileReader_handle, _NodeFileReader_owner, _NodeFileReader_initPromise, _NodeFileReader_ownsHandle, _NodeFileReader_initialize, _ZipArtifactReader_source, _ZipArtifactReader_reader, _ZipArtifactReader_entries;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ZipArtifactReader = void 0;
var node_stream_1 = require("node:stream");
var node_events_1 = require("node:events");
var zip_js_1 = require("@zip.js/zip.js");
var ArtifactReader_js_1 = require("./ArtifactReader.js");
var artifactDecompressionBudget_js_1 = require("../domain/artifactDecompressionBudget.js");
var OwnedFileHandle_js_1 = require("../filesystem/OwnedFileHandle.js");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var ZIP_UTF8_DECODER = new TextDecoder("utf-8", {
    fatal: true,
    ignoreBOM: true,
});
var NodeFileReader = /** @class */ (function (_super) {
    __extends(NodeFileReader, _super);
    function NodeFileReader(path, maximumReadBytes, admitted) {
        var _this = _super.call(this, path) || this;
        _NodeFileReader_instances.add(_this);
        _this.path = path;
        _this.maximumReadBytes = maximumReadBytes;
        _this.admitted = admitted;
        _NodeFileReader_handle.set(_this, void 0);
        _NodeFileReader_owner.set(_this, void 0);
        _NodeFileReader_initPromise.set(_this, void 0);
        _NodeFileReader_ownsHandle.set(_this, void 0);
        __classPrivateFieldSet(_this, _NodeFileReader_ownsHandle, admitted === undefined, "f");
        return _this;
    }
    NodeFileReader.prototype.init = function () {
        var _a;
        __classPrivateFieldSet(this, _NodeFileReader_initPromise, (_a = __classPrivateFieldGet(this, _NodeFileReader_initPromise, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _NodeFileReader_instances, "m", _NodeFileReader_initialize).call(this), "f");
        return __classPrivateFieldGet(this, _NodeFileReader_initPromise, "f");
    };
    NodeFileReader.prototype.readUint8Array = function (index, length) {
        return __awaiter(this, void 0, void 0, function () {
            var handle, readBytes, bytes, read;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        handle = __classPrivateFieldGet(this, _NodeFileReader_handle, "f");
                        if (handle === undefined)
                            throw new Error("ZIP reader is not initialized");
                        readBytes = Math.min(length, this.size - index);
                        // A central-directory offset can point past EOF. Type that malformed ZIP
                        // read before a negative size reaches Buffer.alloc and becomes an I/O error.
                        if (readBytes < 0)
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("format", "ZIP archive is malformed: read at ".concat(index, " extends beyond the ").concat(this.size, "-byte archive"));
                        if (this.maximumReadBytes !== undefined &&
                            readBytes > this.maximumReadBytes)
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("limit", "ZIP metadata read requires ".concat(readBytes, " bytes, exceeding the ").concat(this.maximumReadBytes, "-byte read budget"));
                        bytes = Buffer.alloc(readBytes);
                        return [4 /*yield*/, handle.read(bytes, 0, bytes.length, index)];
                    case 1:
                        read = _a.sent();
                        return [2 /*return*/, bytes.subarray(0, read.bytesRead)];
                }
            });
        });
    };
    NodeFileReader.prototype.closeHandle = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (!__classPrivateFieldGet(this, _NodeFileReader_ownsHandle, "f"))
                            return [2 /*return*/];
                        return [4 /*yield*/, ((_a = __classPrivateFieldGet(this, _NodeFileReader_initPromise, "f")) === null || _a === void 0 ? void 0 : _a.catch(function () { return undefined; }))];
                    case 1:
                        _b.sent();
                        if (__classPrivateFieldGet(this, _NodeFileReader_owner, "f") === undefined)
                            return [2 /*return*/];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _NodeFileReader_owner, "f").close()];
                    case 2:
                        _b.sent();
                        __classPrivateFieldSet(this, _NodeFileReader_owner, undefined, "f");
                        __classPrivateFieldSet(this, _NodeFileReader_handle, undefined, "f");
                        return [2 /*return*/];
                }
            });
        });
    };
    return NodeFileReader;
}(zip_js_1.Reader));
_NodeFileReader_handle = new WeakMap(), _NodeFileReader_owner = new WeakMap(), _NodeFileReader_initPromise = new WeakMap(), _NodeFileReader_ownsHandle = new WeakMap(), _NodeFileReader_instances = new WeakSet(), _NodeFileReader_initialize = function _NodeFileReader_initialize() {
    return __awaiter(this, void 0, void 0, function () {
        var handle, _a, cause_1, primary, metadata;
        var _b, _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    _d.trys.push([0, 4, , 5]);
                    if (!((_c = (_b = this.admitted) === null || _b === void 0 ? void 0 : _b.handle) !== null && _c !== void 0)) return [3 /*break*/, 1];
                    _a = _c;
                    return [3 /*break*/, 3];
                case 1: return [4 /*yield*/, (0, RegularFile_js_1.openRegularFile)(this.path, { symlinks: "reject" })];
                case 2:
                    _a = (_d.sent());
                    _d.label = 3;
                case 3:
                    handle = _a;
                    __classPrivateFieldSet(this, _NodeFileReader_handle, handle, "f");
                    if (__classPrivateFieldGet(this, _NodeFileReader_ownsHandle, "f"))
                        __classPrivateFieldSet(this, _NodeFileReader_owner, new OwnedFileHandle_js_1.OwnedFileHandle(handle), "f");
                    return [3 /*break*/, 5];
                case 4:
                    cause_1 = _d.sent();
                    if (cause_1 instanceof RegularFile_js_1.RegularFileAdmissionFailure) {
                        __classPrivateFieldSet(this, _NodeFileReader_owner, cause_1.owner, "f");
                        primary = cause_1.cause instanceof RegularFile_js_1.NonRegularFileReadError
                            ? new ArtifactReader_js_1.ArtifactReaderFailure("format", "ZIP source is not a regular file: ".concat(this.path), { cause: cause_1.cause })
                            : cause_1.cause;
                        throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(primary, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause_1.cleanupCause, this.path));
                    }
                    if (cause_1 instanceof RegularFile_js_1.NonRegularFileReadError)
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("format", "ZIP source is not a regular file: ".concat(this.path), { cause: cause_1 });
                    throw cause_1;
                case 5: return [4 /*yield*/, __classPrivateFieldGet(this, _NodeFileReader_handle, "f").stat()];
                case 6:
                    metadata = _d.sent();
                    if (!metadata.isFile() ||
                        (this.admitted !== undefined &&
                            !(0, RegularFile_js_1.sameRegularFileState)(this.admitted.initial, metadata)))
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "ZIP source identity changed before reading: ".concat(this.path));
                    this.size = metadata.size;
                    return [2 /*return*/];
            }
        });
    });
};
/** Lazy Zip64-capable reader with CRC and overlap verification on every read. */
var ZipArtifactReader = /** @class */ (function () {
    /** Optionally bound each metadata read before allocating its backing buffer. */
    function ZipArtifactReader(path, format, maximumMetadataReadBytes, admitted) {
        _ZipArtifactReader_source.set(this, void 0);
        _ZipArtifactReader_reader.set(this, void 0);
        _ZipArtifactReader_entries.set(this, new Map());
        this.format = format;
        __classPrivateFieldSet(this, _ZipArtifactReader_source, new NodeFileReader(path, maximumMetadataReadBytes, admitted), "f");
        __classPrivateFieldSet(this, _ZipArtifactReader_reader, new zip_js_1.ZipReader(__classPrivateFieldGet(this, _ZipArtifactReader_source, "f"), {
            checkSignature: true,
            checkOverlappingEntry: true,
            // Unflagged names use the ZIP legacy encoding (CP437); the UTF-8 flag
            // and validated Unicode Path extra fields remain authoritative.
            filenameEncoding: "cp437",
            // REA applies its own provider-neutral path validation in scanReader and
            // must preserve that typed failure instead of zip.js rejecting first.
            filenameValidation: "tolerant",
        }), "f");
    }
    ZipArtifactReader.prototype.entries = function (signal) {
        return __asyncGenerator(this, arguments, function entries_1() {
            var index, declaredFileBytes, _a, _b, _c, entry, metadata, budget, stored, e_1_1;
            var _d, e_1, _e, _f;
            return __generator(this, function (_g) {
                switch (_g.label) {
                    case 0:
                        index = 0;
                        declaredFileBytes = 0;
                        _g.label = 1;
                    case 1:
                        _g.trys.push([1, 8, 9, 14]);
                        _a = true, _b = __asyncValues(typedZipFailures(__classPrivateFieldGet(this, _ZipArtifactReader_reader, "f").getEntriesGenerator({ decodeText: decodeZipEntryText })));
                        _g.label = 2;
                    case 2: return [4 /*yield*/, __await(_b.next())];
                    case 3:
                        if (!(_c = _g.sent(), _d = _c.done, !_d)) return [3 /*break*/, 7];
                        _f = _c.value;
                        _a = false;
                        entry = _f;
                        abortIfNeeded(signal);
                        metadata = projectZipEntry(entry, index++);
                        if (metadata === undefined)
                            return [3 /*break*/, 6];
                        // zip.js enforces each member's declared output size, so this sum bounds streamed work.
                        if (metadata.kind === "file" &&
                            !metadata.encrypted &&
                            metadata.declaredSize !== null &&
                            Number.isSafeInteger(metadata.declaredSize) &&
                            metadata.declaredSize >= 0) {
                            declaredFileBytes += metadata.declaredSize;
                            budget = (0, artifactDecompressionBudget_js_1.artifactDecompressionBudgetBytes)(__classPrivateFieldGet(this, _ZipArtifactReader_source, "f").size);
                            if (declaredFileBytes > budget)
                                throw new ArtifactReader_js_1.ArtifactReaderFailure("limit", "ZIP entries declare ".concat(String(declaredFileBytes), " uncompressed bytes, exceeding this archive's ").concat(String(budget), "-byte decompression budget (").concat(String(artifactDecompressionBudget_js_1.MINIMUM_ARTIFACT_DECOMPRESSION_BYTES), "-byte minimum, ").concat(String(artifactDecompressionBudget_js_1.ARTIFACT_DECOMPRESSION_RATIO), "x archive size); a small archive cannot expand this far"));
                        }
                        stored = __classPrivateFieldGet(this, _ZipArtifactReader_entries, "f").get(metadata.adapterKey);
                        if (stored !== undefined && !(0, ArtifactReader_js_1.sameArtifactEntry)(metadata, stored.metadata))
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "ZIP member identity changed during enumeration: ".concat(entry.filename));
                        if (stored === undefined)
                            __classPrivateFieldGet(this, _ZipArtifactReader_entries, "f").set(metadata.adapterKey, {
                                source: entry,
                                metadata: (0, ArtifactReader_js_1.copyArtifactEntry)(metadata),
                            });
                        return [4 /*yield*/, __await(metadata)];
                    case 4: return [4 /*yield*/, _g.sent()];
                    case 5:
                        _g.sent();
                        _g.label = 6;
                    case 6:
                        _a = true;
                        return [3 /*break*/, 2];
                    case 7: return [3 /*break*/, 14];
                    case 8:
                        e_1_1 = _g.sent();
                        e_1 = { error: e_1_1 };
                        return [3 /*break*/, 14];
                    case 9:
                        _g.trys.push([9, , 12, 13]);
                        if (!(!_a && !_d && (_e = _b.return))) return [3 /*break*/, 11];
                        return [4 /*yield*/, __await(_e.call(_b))];
                    case 10:
                        _g.sent();
                        _g.label = 11;
                    case 11: return [3 /*break*/, 13];
                    case 12:
                        if (e_1) throw e_1.error;
                        return [7 /*endfinally*/];
                    case 13: return [7 /*endfinally*/];
                    case 14: return [2 /*return*/];
                }
            });
        });
    };
    ZipArtifactReader.prototype.open = function (entry, signal) {
        abortIfNeeded(signal);
        var stored = __classPrivateFieldGet(this, _ZipArtifactReader_entries, "f").get(entry.adapterKey);
        if (stored === undefined || !(0, ArtifactReader_js_1.sameArtifactEntry)(entry, stored.metadata))
            return Promise.reject(new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "ZIP entry metadata does not match this reader's inventory"));
        var source = stored.source;
        if (source.directory || isSymlink(source))
            return Promise.reject(new ArtifactReader_js_1.ArtifactReaderFailure("format", "ZIP entry is not a regular file"));
        if (source.encrypted)
            return Promise.reject(new ArtifactReader_js_1.ArtifactReaderFailure("unavailable", "Encrypted ZIP entry is unsupported"));
        return Promise.resolve(extractStream(source, signal));
    };
    ZipArtifactReader.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: 
                    // best-effort cleanup: zip-reader close must not mask prior extraction state.
                    return [4 /*yield*/, __classPrivateFieldGet(this, _ZipArtifactReader_reader, "f").close().catch(function () { return undefined; })];
                    case 1:
                        // best-effort cleanup: zip-reader close must not mask prior extraction state.
                        _a.sent();
                        return [4 /*yield*/, __classPrivateFieldGet(this, _ZipArtifactReader_source, "f").closeHandle()];
                    case 2:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    ZipArtifactReader.prototype.provenance = function () {
        return [];
    };
    return ZipArtifactReader;
}());
exports.ZipArtifactReader = ZipArtifactReader;
_ZipArtifactReader_source = new WeakMap(), _ZipArtifactReader_reader = new WeakMap(), _ZipArtifactReader_entries = new WeakMap();
var projectZipEntry = function (entry, index) {
    var kind = isSymlink(entry)
        ? "symlink"
        : entry.directory
            ? "directory"
            : "file";
    var sourcePath = zipEntryPath(entry);
    var path = sourcePath.replace(/^(?:\.\/)+/u, "");
    // Root directory markers carry no inventory occurrence. A file with this
    // spelling is still passed to the shared path validator and rejected there.
    if (kind === "directory" && (path === "" || path === "."))
        return undefined;
    return {
        path: path,
        kind: kind,
        declaredSize: kind === "directory" ? null : entry.uncompressedSize,
        compressedSize: kind === "directory" ? null : entry.compressedSize,
        executable: entry.executable,
        encrypted: entry.encrypted,
        byteOffset: null,
        declaredSha256: null,
        unpacked: false,
        limitations: __spreadArray(__spreadArray([], (kind === "symlink" ? ["Archive symlink target was not read."] : []), true), (path === sourcePath
            ? []
            : [
                "ZIP member name ".concat(JSON.stringify(sourcePath), " has a leading current-directory prefix omitted from its logical path."),
            ]), true),
        adapterKey: "zip-entry:".concat(index),
    };
};
var decodeZipEntryText = function (bytes, encoding, type) {
    if (type !== "filename")
        return undefined;
    if (encoding === "utf-8")
        return decodeStrictZipUtf8(bytes, "ZIP filename is not valid UTF-8");
    return encoding === "cp437" ? decodeCp437(bytes) : undefined;
};
/** CP437 characters for bytes 0x80-0xFF. */
var CP437_HIGH_HALF = "ÇüéâäàåçêëèïîìÄÅÉæÆôöòûùÿÖÜ¢£¥₧ƒáíóúñÑªº¿⌐¬½¼¡«»░▒▓│┤╡╢╖╕╣║╗╝╜╛┐└┴┬├─┼╞╟╚╔╩╦╠═╬╧╨╤╥╙╘╒╓╫╪┘┌█▄▌▐▀αßΓπΣσµτΦΘΩδ∞φε∩≡±≥≤⌠⌡÷≈°∙·√ⁿ²■\u00A0";
/**
 * Decode a legacy ZIP name with the Unicode CP437 mapping, which Python's
 * zipfile also uses: bytes below 0x80 are ASCII. zip.js shows 0x01-0x1F and
 * 0x7F as IBM PC display glyphs, which turns the macOS folder icon file
 * `Icon\r` into `Icon♪`.
 */
var decodeCp437 = function (bytes) {
    return Array.from(bytes, function (byte) {
        return byte < 0x80
            ? String.fromCharCode(byte)
            : CP437_HIGH_HALF.charAt(byte - 0x80);
    }).join("");
};
var zipEntryPath = function (entry) {
    var field = entry.extraFieldUnicodePath;
    if ((field === null || field === void 0 ? void 0 : field.valid) !== true)
        return entry.filename;
    return decodeStrictZipUtf8(field.data.subarray(5), "ZIP Unicode Path extra field is not valid UTF-8");
};
var decodeStrictZipUtf8 = function (bytes, message) {
    try {
        // Keep the adapter's path semantics aligned with zip.js's default decoder:
        // a leading U+FEFF is part of a member name, not a transport signature.
        return ZIP_UTF8_DECODER.decode(bytes);
    }
    catch (cause) {
        throw new ArtifactReader_js_1.ArtifactReaderFailure("format", message, { cause: cause });
    }
};
var extractStream = function (entry, signal) {
    var output = new node_stream_1.PassThrough();
    var controller = new AbortController();
    var onAbort = function () {
        controller.abort(signal === null || signal === void 0 ? void 0 : signal.reason);
        // AbortSignal listeners dispatch synchronously, so this destroy wins the race
        // against `getData` rejecting with its own AbortError. That ordering is what
        // keeps the caller-visible failure typed as `cancelled`.
        output.destroy(new ArtifactReader_js_1.ArtifactReaderFailure("cancelled", "ZIP operation cancelled"));
    };
    signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", onAbort, { once: true });
    // `close` covers both a consumer walking away mid-entry and normal completion
    // after `end()`; aborting then is harmless because `getData` has already
    // resolved, and it releases the producer in the abandoned-consumer case.
    output.once("close", function () {
        signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", onAbort);
        controller.abort();
    });
    var writable = new WritableStream({
        write: function (chunk) { return __awaiter(void 0, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        abortIfNeeded(signal);
                        if (!!output.write(Buffer.from(chunk))) return [3 /*break*/, 2];
                        return [4 /*yield*/, (0, node_events_1.once)(output, "drain", { signal: controller.signal })];
                    case 1:
                        _a.sent();
                        _a.label = 2;
                    case 2: return [2 /*return*/];
                }
            });
        }); },
        close: function () {
            output.end();
        },
        abort: function (reason) {
            output.destroy(toError(typedZipFailure(reason)));
        },
    });
    void entry
        .getData(writable, {
        signal: controller.signal,
        checkSignature: true,
        checkOverlappingEntry: true,
        onprogress: function () { return abortIfNeeded(signal); },
    })
        .catch(function (cause) { return output.destroy(toError(typedZipFailure(cause))); });
    return output;
};
/** zip.js reports archive faults as plain errors identified by message. */
var ZIP_FAILURE_REASONS = new Map(__spreadArray(__spreadArray([], [
    zip_js_1.ERR_AMBIGUOUS_ARCHIVE,
    zip_js_1.ERR_BAD_FORMAT,
    zip_js_1.ERR_CENTRAL_DIRECTORY_NOT_FOUND,
    zip_js_1.ERR_ENTRY_DATA_OUT_OF_BOUNDS,
    zip_js_1.ERR_EOCDR_LOCATOR_ZIP64_NOT_FOUND,
    zip_js_1.ERR_EOCDR_NOT_FOUND,
    zip_js_1.ERR_EXTRAFIELD_ZIP64_NOT_FOUND,
    zip_js_1.ERR_INVALID_COMPRESSED_DATA,
    zip_js_1.ERR_INVALID_CRC32,
    zip_js_1.ERR_INVALID_UNCOMPRESSED_SIZE,
    zip_js_1.ERR_LOCAL_FILE_HEADER_NOT_FOUND,
    zip_js_1.ERR_OVERLAPPING_ENTRY,
    zip_js_1.ERR_UNSUPPORTED_UINT64,
].map(function (message) { return [message, "format"]; }), true), [
    zip_js_1.ERR_ENCRYPTED_CENTRAL_DIRECTORY,
    zip_js_1.ERR_SPLIT_ZIP_FILE,
    zip_js_1.ERR_UNSUPPORTED_COMPRESSION,
    zip_js_1.ERR_UNSUPPORTED_ENCRYPTION,
].map(function (message) { return [message, "unavailable"]; }), true));
/** Type a zip.js archive fault so consumers do not report it as file I/O. */
var typedZipFailure = function (cause) {
    if (!(cause instanceof Error) || cause instanceof ArtifactReader_js_1.ArtifactReaderFailure)
        return cause;
    var reason = ZIP_FAILURE_REASONS.get(cause.message);
    if (reason === undefined)
        return cause;
    return new ArtifactReader_js_1.ArtifactReaderFailure(reason, reason === "format"
        ? "ZIP archive is malformed: ".concat(cause.message)
        : "ZIP archive uses an unsupported feature: ".concat(cause.message), { cause: cause });
};
function typedZipFailures(source) {
    return __asyncGenerator(this, arguments, function typedZipFailures_1() {
        var cause_2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 3, , 4]);
                    return [5 /*yield**/, __values(__asyncDelegator(__asyncValues(source)))];
                case 1: return [4 /*yield*/, __await.apply(void 0, [_a.sent()])];
                case 2:
                    _a.sent();
                    return [3 /*break*/, 4];
                case 3:
                    cause_2 = _a.sent();
                    throw typedZipFailure(cause_2);
                case 4: return [2 /*return*/];
            }
        });
    });
}
var isSymlink = function (entry) {
    return entry.unixMode !== undefined && (entry.unixMode & 61440) === 40960;
};
var abortIfNeeded = function (signal) {
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        throw new ArtifactReader_js_1.ArtifactReaderFailure("cancelled", "ZIP operation cancelled");
};
var toError = function (cause) {
    return cause instanceof Error ? cause : new Error("ZIP extraction failed");
};
