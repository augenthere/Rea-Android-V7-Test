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
exports.electronFuseReadLimitation = exports.readElectronFuseImage = exports.ElectronFuseResourceFailure = exports.ElectronFuseFormatFailure = exports.ELECTRON_FUSE_LIMITS = void 0;
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var MachoLoadCommandReader_js_1 = require("../artifacts/apple/MachoLoadCommandReader.js");
var electronFuses_js_1 = require("../domain/electron/electronFuses.js");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
/** Admission and search bounds for one Electron executable. */
exports.ELECTRON_FUSE_LIMITS = {
    maximumFileBytes: 1024 * 1024 * 1024,
    chunkBytes: 256 * 1024,
    maximumSentinelsPerSlice: 32,
    maximumPeHeaderOffset: 1024 * 1024,
};
var SENTINEL = Buffer.from(electronFuses_js_1.ELECTRON_FUSE_SENTINEL, "ascii");
var FAT_MAGICS = new Set([0xcafebabe, 0xcafebabf, 0xbebafeca, 0xbfbafeca]);
/** The selected container is malformed or outside the supported formats. */
var ElectronFuseFormatFailure = /** @class */ (function (_super) {
    __extends(ElectronFuseFormatFailure, _super);
    function ElectronFuseFormatFailure(kind, message) {
        var _this = _super.call(this, message) || this;
        _this.kind = kind;
        _this.name = "ElectronFuseFormatFailure";
        return _this;
    }
    return ElectronFuseFormatFailure;
}(Error));
exports.ElectronFuseFormatFailure = ElectronFuseFormatFailure;
/** A measured bound was hit before a complete fuse report could be returned. */
var ElectronFuseResourceFailure = /** @class */ (function (_super) {
    __extends(ElectronFuseResourceFailure, _super);
    function ElectronFuseResourceFailure(boundary, message) {
        var _this = _super.call(this, message) || this;
        _this.boundary = boundary;
        _this.name = "ElectronFuseResourceFailure";
        return _this;
    }
    return ElectronFuseResourceFailure;
}(Error));
exports.ElectronFuseResourceFailure = ElectronFuseResourceFailure;
/**
 * Hash one admitted regular file and search each slice for the fuse sentinel.
 * The search keeps only a sentinel-sized overlap between chunks.
 */
var readElectronFuseImage = function (path, options) { return __awaiter(void 0, void 0, void 0, function () {
    var signal, selection, recheckPath, assertPathNodes, before, size, chunkBytes, handle, opened, readAt, container, scanned, current;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                signal = options === null || options === void 0 ? void 0 : options.signal;
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                selection = options === null || options === void 0 ? void 0 : options.selection;
                recheckPath = function (candidate) { return __awaiter(void 0, void 0, void 0, function () {
                    var metadata, cause_1;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                                _a.label = 1;
                            case 1:
                                _a.trys.push([1, 3, , 4]);
                                return [4 /*yield*/, (0, promises_1.lstat)(candidate, { bigint: true })];
                            case 2:
                                metadata = _a.sent();
                                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                                return [2 /*return*/, metadata];
                            case 3:
                                cause_1 = _a.sent();
                                if (selection !== undefined && isMissingPath(cause_1))
                                    throw new RegularFile_js_1.RegularFileChangedError(path);
                                throw cause_1;
                            case 4: return [2 /*return*/];
                        }
                    });
                }); };
                assertPathNodes = function () { return __awaiter(void 0, void 0, void 0, function () {
                    var _i, _a, node, current;
                    return __generator(this, function (_b) {
                        switch (_b.label) {
                            case 0:
                                if (selection === undefined)
                                    return [2 /*return*/];
                                if (selection.path !== path)
                                    throw new RegularFile_js_1.RegularFileChangedError(path);
                                _i = 0, _a = selection.nodes;
                                _b.label = 1;
                            case 1:
                                if (!(_i < _a.length)) return [3 /*break*/, 4];
                                node = _a[_i];
                                return [4 /*yield*/, recheckPath(node.path)];
                            case 2:
                                current = _b.sent();
                                if (current.dev !== node.metadata.dev ||
                                    current.ino !== node.metadata.ino ||
                                    current.isDirectory() !== node.metadata.isDirectory() ||
                                    current.isSymbolicLink() !== node.metadata.isSymbolicLink())
                                    throw new RegularFile_js_1.RegularFileChangedError(path);
                                _b.label = 3;
                            case 3:
                                _i++;
                                return [3 /*break*/, 1];
                            case 4: return [2 /*return*/];
                        }
                    });
                }); };
                return [4 /*yield*/, assertPathNodes()];
            case 1:
                _b.sent();
                return [4 /*yield*/, recheckPath(path)];
            case 2:
                before = _b.sent();
                if (selection !== undefined &&
                    !(0, RegularFile_js_1.sameRegularFileState)(selection.metadata, before))
                    throw new RegularFile_js_1.RegularFileChangedError(path);
                if (!before.isFile() || before.isSymbolicLink())
                    throw new ElectronFuseFormatFailure("unsupported", "Expected a regular file without a symlink: ".concat(path));
                if (before.size > BigInt(exports.ELECTRON_FUSE_LIMITS.maximumFileBytes))
                    throw new ElectronFuseResourceFailure("file-size", "Selected artifact exceeds ".concat(exports.ELECTRON_FUSE_LIMITS.maximumFileBytes, " bytes: ").concat(path));
                size = Number(before.size);
                chunkBytes = (_a = options === null || options === void 0 ? void 0 : options.chunkBytes) !== null && _a !== void 0 ? _a : exports.ELECTRON_FUSE_LIMITS.chunkBytes;
                if (!Number.isSafeInteger(chunkBytes) ||
                    chunkBytes < 1 ||
                    chunkBytes > exports.ELECTRON_FUSE_LIMITS.chunkBytes)
                    throw new TypeError("chunkBytes must be an integer between 1 and ".concat(exports.ELECTRON_FUSE_LIMITS.chunkBytes, "."));
                return [4 /*yield*/, (0, RegularFile_js_1.openRegularFile)(path, { symlinks: "reject", signal: signal })];
            case 3:
                handle = _b.sent();
                _b.label = 4;
            case 4:
                _b.trys.push([4, , 11, 13]);
                return [4 /*yield*/, handle.stat({ bigint: true })];
            case 5:
                opened = _b.sent();
                if (!(0, RegularFile_js_1.sameRegularFileState)(before, opened))
                    throw new RegularFile_js_1.RegularFileChangedError(path);
                return [4 /*yield*/, assertPathNodes()];
            case 6:
                _b.sent();
                readAt = readerFor(handle, size, path, signal);
                return [4 /*yield*/, identifyContainer(readAt, size, path)];
            case 7:
                container = _b.sent();
                return [4 /*yield*/, scanSlices(handle, path, size, container.slices, chunkBytes, signal)];
            case 8:
                scanned = _b.sent();
                return [4 /*yield*/, recheckPath(path)];
            case 9:
                current = _b.sent();
                if (!(0, RegularFile_js_1.sameRegularFileState)(before, current))
                    throw new RegularFile_js_1.RegularFileChangedError(path);
                return [4 /*yield*/, assertPathNodes()];
            case 10:
                _b.sent();
                return [2 /*return*/, {
                        sha256: scanned.sha256,
                        bytes: size,
                        format: container.format,
                        slices: scanned.slices,
                    }];
            case 11: return [4 /*yield*/, handle.close()];
            case 12:
                _b.sent();
                return [7 /*endfinally*/];
            case 13: return [2 /*return*/];
        }
    });
}); };
exports.readElectronFuseImage = readElectronFuseImage;
/** Sentence describing the file and sentinel bounds enforced by this reader. */
var electronFuseReadLimitation = function () {
    return "The selected file is admitted as one regular file of at most 1 GiB. Sentinel search uses ".concat(exports.ELECTRON_FUSE_LIMITS.chunkBytes, "-byte windows, and each slice keeps at most ").concat(exports.ELECTRON_FUSE_LIMITS.maximumSentinelsPerSlice, " sentinels.");
};
exports.electronFuseReadLimitation = electronFuseReadLimitation;
var readerFor = function (handle, size, path, signal) {
    return function (offset, length) { return __awaiter(void 0, void 0, void 0, function () {
        var bounded, buffer, read;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    if (length <= 0 || offset < 0 || offset >= size)
                        return [2 /*return*/, new Uint8Array()];
                    bounded = Math.min(length, size - offset);
                    buffer = Buffer.alloc(bounded);
                    return [4 /*yield*/, handle.read(buffer, 0, bounded, offset)];
                case 1:
                    read = _a.sent();
                    if (read.bytesRead !== bounded)
                        throw new RegularFile_js_1.RegularFileChangedError(path);
                    return [2 /*return*/, buffer.subarray(0, read.bytesRead)];
            }
        });
    }); };
};
var identifyContainer = function (readAt, size, path) { return __awaiter(void 0, void 0, void 0, function () {
    var head;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, readAt(0, Math.min(size, 8))];
            case 1:
                head = _a.sent();
                if ((0, MachoLoadCommandReader_js_1.hasMachoMagic)(head))
                    return [2 /*return*/, identifyMacho(readAt, size, head, path)];
                if (isElf(head))
                    return [2 /*return*/, {
                            format: "elf",
                            slices: [{ index: 0, fileOffset: 0, size: size, architecture: null }],
                        }];
                return [4 /*yield*/, isPe(readAt, size)];
            case 2:
                if (_a.sent())
                    return [2 /*return*/, {
                            format: "pe",
                            slices: [{ index: 0, fileOffset: 0, size: size, architecture: null }],
                        }];
                throw new ElectronFuseFormatFailure("unsupported", "Selected artifact ".concat(path, " does not contain a Mach-O, ELF, or PE container."));
        }
    });
}); };
var identifyMacho = function (readAt, size, head, path) { return __awaiter(void 0, void 0, void 0, function () {
    var facts, reason, format, slices;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, MachoLoadCommandReader_js_1.readMachoImage)(readAt, size)];
            case 1:
                facts = _a.sent();
                if (facts.status !== "parsed") {
                    reason = facts.status === "not-mach-o"
                        ? "Selected artifact ".concat(path, " does not contain a Mach-O, ELF, or PE container.")
                        : facts.reason;
                    throw new ElectronFuseFormatFailure(facts.status === "malformed" ? "malformed" : "unsupported", reason);
                }
                format = isFat(head) ? "mach-o-universal" : "mach-o";
                slices = facts.slices.map(function (slice, index) { return ({
                    index: index,
                    fileOffset: slice.slice_offset,
                    size: slice.slice_size,
                    architecture: slice.architecture,
                }); });
                assertNonOverlappingSlices(slices);
                return [2 /*return*/, {
                        format: format,
                        slices: slices,
                    }];
        }
    });
}); };
/** A FAT architecture owns a distinct byte range; overlap is malformed. */
var assertNonOverlappingSlices = function (ranges) {
    var ordered = __spreadArray([], ranges, true).sort(function (left, right) { return left.fileOffset - right.fileOffset; });
    for (var index = 1; index < ordered.length; index += 1) {
        var previous = ordered[index - 1];
        var current = ordered[index];
        if (previous !== undefined &&
            current !== undefined &&
            current.fileOffset < previous.fileOffset + previous.size)
            throw new ElectronFuseFormatFailure("malformed", "Mach-O slices ".concat(previous.index, " and ").concat(current.index, " overlap."));
    }
};
var scanSlices = function (handle, path, size, ranges, chunkBytes, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var states, hash, chunk, position, length_1, read, piece, slices, _i, states_1, state, sentinels, _a, _b, offset, _c, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                states = ranges.map(function (slice) { return ({
                    slice: slice,
                    carry: Buffer.alloc(0),
                    hits: [],
                }); });
                hash = (0, node_crypto_1.createHash)("sha256");
                chunk = Buffer.allocUnsafe(chunkBytes);
                position = 0;
                _e.label = 1;
            case 1:
                if (!(position < size)) return [3 /*break*/, 3];
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                length_1 = Math.min(chunkBytes, size - position);
                return [4 /*yield*/, handle.read(chunk, 0, length_1, position)];
            case 2:
                read = _e.sent();
                if (read.bytesRead !== length_1)
                    throw new RegularFile_js_1.RegularFileChangedError(path);
                piece = chunk.subarray(0, length_1);
                hash.update(piece);
                absorbChunk(states, piece, position);
                position += length_1;
                return [3 /*break*/, 1];
            case 3:
                if (position !== size)
                    throw new RegularFile_js_1.RegularFileChangedError(path);
                slices = [];
                _i = 0, states_1 = states;
                _e.label = 4;
            case 4:
                if (!(_i < states_1.length)) return [3 /*break*/, 10];
                state = states_1[_i];
                sentinels = [];
                _a = 0, _b = state.hits;
                _e.label = 5;
            case 5:
                if (!(_a < _b.length)) return [3 /*break*/, 8];
                offset = _b[_a];
                _d = (_c = sentinels).push;
                return [4 /*yield*/, parseWire(handle, path, offset, state.slice.fileOffset + state.slice.size, signal)];
            case 6:
                _d.apply(_c, [_e.sent()]);
                _e.label = 7;
            case 7:
                _a++;
                return [3 /*break*/, 5];
            case 8:
                slices.push({
                    index: state.slice.index,
                    file_offset: state.slice.fileOffset,
                    size: state.slice.size,
                    architecture: state.slice.architecture,
                    sentinel_count: sentinels.length,
                    sentinels: sentinels,
                });
                _e.label = 9;
            case 9:
                _i++;
                return [3 /*break*/, 4];
            case 10: return [2 /*return*/, { sha256: hash.digest("hex"), slices: slices }];
        }
    });
}); };
var absorbChunk = function (states, chunk, position) {
    var chunkEnd = position + chunk.length;
    for (var _i = 0, states_2 = states; _i < states_2.length; _i++) {
        var state = states_2[_i];
        var start = Math.max(position, state.slice.fileOffset);
        var end = Math.min(chunkEnd, state.slice.fileOffset + state.slice.size);
        if (start >= end)
            continue;
        var piece = chunk.subarray(start - position, end - position);
        var carryLength = state.carry.length;
        var window_1 = carryLength === 0 ? piece : Buffer.concat([state.carry, piece]);
        var windowFileStart = start - carryLength;
        var from = 0;
        while (from <= window_1.length - SENTINEL.length) {
            var found = window_1.indexOf(SENTINEL, from);
            if (found < 0)
                break;
            var sentinelOffset = windowFileStart + found;
            if (!state.hits.includes(sentinelOffset)) {
                if (state.hits.length >= exports.ELECTRON_FUSE_LIMITS.maximumSentinelsPerSlice)
                    throw new ElectronFuseResourceFailure("capacity", "Slice ".concat(state.slice.index, " contains more than ").concat(exports.ELECTRON_FUSE_LIMITS.maximumSentinelsPerSlice, " Electron fuse sentinels."));
                state.hits.push(sentinelOffset);
            }
            from = found + 1;
        }
        var tail = SENTINEL.length - 1;
        state.carry =
            window_1.length <= tail
                ? Buffer.from(window_1)
                : Buffer.from(window_1.subarray(window_1.length - tail));
    }
};
var parseWire = function (handle, path, sentinelOffset, sliceEnd, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var wireStart, available, header, wireVersion, declared, fuseLength, fuseBytes, _a;
    var _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                wireStart = sentinelOffset + SENTINEL.length;
                available = sliceEnd - wireStart;
                if (available < 1)
                    return [2 /*return*/, {
                            sentinel_offset: sentinelOffset,
                            wire_version: null,
                            declared_length: null,
                            fuses: [],
                            complete: false,
                        }];
                return [4 /*yield*/, readExact(handle, path, wireStart, Math.min(available, 2), signal)];
            case 1:
                header = _c.sent();
                wireVersion = header[0];
                if (wireVersion === undefined || header.length < 2)
                    return [2 /*return*/, {
                            sentinel_offset: sentinelOffset,
                            wire_version: wireVersion !== null && wireVersion !== void 0 ? wireVersion : null,
                            declared_length: null,
                            fuses: [],
                            complete: false,
                        }];
                declared = (_b = header[1]) !== null && _b !== void 0 ? _b : 0;
                fuseLength = Math.min(declared, available - 2);
                if (!(fuseLength === 0)) return [3 /*break*/, 2];
                _a = Buffer.alloc(0);
                return [3 /*break*/, 4];
            case 2: return [4 /*yield*/, readExact(handle, path, wireStart + 2, fuseLength, signal)];
            case 3:
                _a = _c.sent();
                _c.label = 4;
            case 4:
                fuseBytes = _a;
                return [2 /*return*/, {
                        sentinel_offset: sentinelOffset,
                        wire_version: wireVersion,
                        declared_length: declared,
                        fuses: __spreadArray([], fuseBytes, true).map(function (raw, index) { return ({
                            index: index,
                            name: (0, electronFuses_js_1.electronFuseName)(wireVersion, index),
                            state: (0, electronFuses_js_1.electronFuseState)(raw),
                            raw_byte: raw,
                        }); }),
                        complete: fuseBytes.length === declared,
                    }];
        }
    });
}); };
var readExact = function (handle, path, offset, length, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var buffer, read;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                buffer = Buffer.alloc(length);
                return [4 /*yield*/, handle.read(buffer, 0, length, offset)];
            case 1:
                read = _a.sent();
                if (read.bytesRead !== length)
                    throw new RegularFile_js_1.RegularFileChangedError(path);
                return [2 /*return*/, buffer];
        }
    });
}); };
var isElf = function (head) {
    return head.length >= 4 &&
        head[0] === 0x7f &&
        head[1] === 0x45 &&
        head[2] === 0x4c &&
        head[3] === 0x46;
};
var isFat = function (head) {
    if (head.length < 4)
        return false;
    var magic = Buffer.from(head.buffer, head.byteOffset, 4).readUInt32BE(0);
    return FAT_MAGICS.has(magic);
};
var isPe = function (readAt, size) { return __awaiter(void 0, void 0, void 0, function () {
    var header, offset, signature;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (size < 64)
                    return [2 /*return*/, false];
                return [4 /*yield*/, readAt(0, 64)];
            case 1:
                header = _a.sent();
                if (header.length < 64 || header[0] !== 0x4d || header[1] !== 0x5a)
                    return [2 /*return*/, false];
                offset = Buffer.from(header.buffer, header.byteOffset, header.byteLength).readUInt32LE(0x3c);
                if (!Number.isSafeInteger(offset) ||
                    offset < 64 ||
                    offset > exports.ELECTRON_FUSE_LIMITS.maximumPeHeaderOffset ||
                    offset > size - 4)
                    return [2 /*return*/, false];
                return [4 /*yield*/, readAt(offset, 4)];
            case 2:
                signature = _a.sent();
                return [2 /*return*/, (signature.length === 4 &&
                        signature[0] === 0x50 &&
                        signature[1] === 0x45 &&
                        signature[2] === 0 &&
                        signature[3] === 0)];
        }
    });
}); };
var isMissingPath = function (cause) {
    return cause instanceof Error &&
        "code" in cause &&
        ["ENOENT", "ENOTDIR"].includes(String(cause.code));
};
