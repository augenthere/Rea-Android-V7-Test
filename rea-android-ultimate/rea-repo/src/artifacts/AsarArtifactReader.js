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
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var _AsarArtifactReader_instances, _AsarArtifactReader_archiveSize, _AsarArtifactReader_headerSize, _AsarArtifactReader_entries, _AsarArtifactReader_ownedHandles, _AsarArtifactReader_snapshot, _AsarArtifactReader_snapshotRoot, _AsarArtifactReader_snapshotOperation, _AsarArtifactReader_admitHeader, _AsarArtifactReader_openEntry, _AsarArtifactReader_openPackedStream, _AsarArtifactReader_captureSnapshot, _AsarArtifactReader_closeSnapshot, _AsarArtifactReader_withSnapshotOperation, _AsarArtifactReader_snapshotPath, _AsarArtifactReader_openUnpackedStream, _AsarArtifactReader_closeOwnedHandle, _AsarArtifactReader_closeOwnedHandles, _AsarArtifactReader_openOwned, _AsarArtifactReader_adoptHandle, _AsarArtifactReader_ownedReadStream, _AsarArtifactReader_setOwnedOutput, _AsarArtifactReader_resetArchiveState;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AsarArtifactReader = void 0;
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var node_os_1 = require("node:os");
var node_crypto_1 = require("node:crypto");
var node_path_1 = require("node:path");
var node_stream_1 = require("node:stream");
var promises_2 = require("node:stream/promises");
var asar_1 = require("@electron/asar");
var ArtifactReader_js_1 = require("./ArtifactReader.js");
var AsarEntryStream_js_1 = require("./AsarEntryStream.js");
var AsarHeader_js_1 = require("./AsarHeader.js");
var OwnedFileHandle_js_1 = require("../filesystem/OwnedFileHandle.js");
var readArtifactFileChunks_js_1 = require("./readArtifactFileChunks.js");
var AsarListing_js_1 = require("./AsarListing.js");
/**
 * Official Electron ASAR adapter with range-streamed member reads.
 *
 * An entry marked `unpacked` is metadata, not an integrity exemption: Electron
 * stores its bytes beside the archive in `<archive>.unpacked`, and callers must
 * hash those companion bytes against the archive's declared integrity value.
 */
var AsarArtifactReader = /** @class */ (function () {
    function AsarArtifactReader(path, options) {
        if (options === void 0) { options = {}; }
        _AsarArtifactReader_instances.add(this);
        this.path = path;
        this.options = options;
        this.format = "asar";
        _AsarArtifactReader_archiveSize.set(this, void 0);
        _AsarArtifactReader_headerSize.set(this, void 0);
        _AsarArtifactReader_entries.set(this, new Map());
        _AsarArtifactReader_ownedHandles.set(this, new Map());
        _AsarArtifactReader_snapshot.set(this, void 0);
        _AsarArtifactReader_snapshotRoot.set(this, void 0);
        _AsarArtifactReader_snapshotOperation.set(this, Promise.resolve());
    }
    AsarArtifactReader.prototype.entries = function (signal) {
        return __asyncGenerator(this, arguments, function entries_1() {
            var paths, cause_1, _i, paths_1, _a, metadata, path, providerPath, kind, entry;
            var _this = this;
            var _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        _c.trys.push([0, 3, , 4]);
                        return [4 /*yield*/, __await(this.prepareContainer(undefined, signal))];
                    case 1:
                        _c.sent();
                        return [4 /*yield*/, __await(__classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_withSnapshotOperation).call(this, function () { return __awaiter(_this, void 0, void 0, function () {
                                var snapshotPath, admitted, ordered, archiveMetadata;
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0:
                                            snapshotPath = __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_snapshotPath).call(this);
                                            __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_resetArchiveState).call(this);
                                            __classPrivateFieldGet(this, _AsarArtifactReader_entries, "f").clear();
                                            return [4 /*yield*/, __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_admitHeader).call(this, snapshotPath)];
                                        case 1:
                                            admitted = _a.sent();
                                            __classPrivateFieldSet(this, _AsarArtifactReader_archiveSize, admitted.archiveBytes, "f");
                                            __classPrivateFieldSet(this, _AsarArtifactReader_headerSize, admitted.headerBytes, "f");
                                            abortIfNeeded(signal);
                                            return [4 /*yield*/, (0, AsarListing_js_1.readAsarListing)((0, asar_1.getRawHeader)(snapshotPath).header, signal)];
                                        case 2:
                                            ordered = _a.sent();
                                            return [4 /*yield*/, (0, promises_1.lstat)(snapshotPath)];
                                        case 3:
                                            archiveMetadata = _a.sent();
                                            if (!archiveMetadata.isFile() || archiveMetadata.isSymbolicLink())
                                                throw new ArtifactReader_js_1.ArtifactReaderFailure("format", "ASAR container is not a regular file");
                                            __classPrivateFieldSet(this, _AsarArtifactReader_archiveSize, archiveMetadata.size, "f");
                                            return [2 /*return*/, ordered];
                                    }
                                });
                            }); }, signal))];
                    case 2:
                        paths = _c.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        cause_1 = _c.sent();
                        throw asarFailure(this.path, "inventory", cause_1);
                    case 4:
                        _i = 0, paths_1 = paths;
                        _c.label = 5;
                    case 5:
                        if (!(_i < paths_1.length)) return [3 /*break*/, 9];
                        _a = paths_1[_i], metadata = _a.metadata, path = _a.path;
                        abortIfNeeded(signal);
                        providerPath = path.split("/").join(node_path_1.sep);
                        kind = metadata.files !== undefined
                            ? "directory"
                            : metadata.link !== undefined
                                ? "symlink"
                                : "file";
                        entry = {
                            path: path,
                            kind: kind,
                            declaredSize: (_b = metadata.size) !== null && _b !== void 0 ? _b : null,
                            compressedSize: null,
                            executable: metadata.executable === true,
                            encrypted: false,
                            byteOffset: null,
                            declaredSha256: metadata.integrity !== undefined &&
                                metadata.integrity.algorithm === "SHA256" &&
                                /^[a-f0-9]{64}$/u.test(metadata.integrity.hash)
                                ? metadata.integrity.hash
                                : null,
                            unpacked: "unpacked" in metadata && metadata.unpacked === true,
                            limitations: kind === "symlink"
                                ? ["ASAR symlink target was not followed or disclosed."]
                                : [],
                            adapterKey: providerPath,
                        };
                        if (kind === "file" && isAsarFileMetadata(metadata))
                            __classPrivateFieldGet(this, _AsarArtifactReader_entries, "f").set(providerPath, {
                                metadata: metadata,
                                entry: (0, ArtifactReader_js_1.copyArtifactEntry)(entry),
                            });
                        return [4 /*yield*/, __await(entry)];
                    case 6: return [4 /*yield*/, _c.sent()];
                    case 7:
                        _c.sent();
                        _c.label = 8;
                    case 8:
                        _i++;
                        return [3 /*break*/, 5];
                    case 9: return [2 /*return*/];
                }
            });
        });
    };
    AsarArtifactReader.prototype.open = function (entry, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                return [2 /*return*/, __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_withSnapshotOperation).call(this, function () { return __classPrivateFieldGet(_this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_openEntry).call(_this, entry, signal); }, signal)];
            });
        });
    };
    /** Capture once per reader lifetime; bind all interpretation to these exact bytes. */
    AsarArtifactReader.prototype.prepareContainer = function (expectedSha256, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_withSnapshotOperation).call(this, function () { return __awaiter(_this, void 0, void 0, function () {
                            var _a;
                            return __generator(this, function (_b) {
                                switch (_b.label) {
                                    case 0:
                                        abortIfNeeded(signal);
                                        if (!(__classPrivateFieldGet(this, _AsarArtifactReader_snapshot, "f") === undefined && __classPrivateFieldGet(this, _AsarArtifactReader_snapshotRoot, "f") !== undefined)) return [3 /*break*/, 2];
                                        return [4 /*yield*/, __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_closeSnapshot).call(this)];
                                    case 1:
                                        _b.sent();
                                        _b.label = 2;
                                    case 2:
                                        if (!(__classPrivateFieldGet(this, _AsarArtifactReader_snapshot, "f") === undefined)) return [3 /*break*/, 4];
                                        return [4 /*yield*/, __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_captureSnapshot).call(this, signal)];
                                    case 3:
                                        _b.sent();
                                        _b.label = 4;
                                    case 4:
                                        if (expectedSha256 !== undefined &&
                                            ((_a = __classPrivateFieldGet(this, _AsarArtifactReader_snapshot, "f")) === null || _a === void 0 ? void 0 : _a.sha256) !== expectedSha256)
                                            throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "ASAR container changed before interpretation: ".concat(this.path));
                                        return [2 /*return*/];
                                }
                            });
                        }); }, signal)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    /** Read the same captured container that supplies headers and packed members. */
    AsarArtifactReader.prototype.openContainer = function (signal) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.prepareContainer(undefined, signal)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/, __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_withSnapshotOperation).call(this, function () { return __awaiter(_this, void 0, void 0, function () {
                                var snapshotPath, handle;
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0:
                                            abortIfNeeded(signal);
                                            snapshotPath = __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_snapshotPath).call(this);
                                            return [4 /*yield*/, __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_openOwned).call(this, snapshotPath, node_fs_1.constants.O_RDONLY | node_fs_1.constants.O_NOFOLLOW | node_fs_1.constants.O_NONBLOCK)];
                                        case 1:
                                            handle = _a.sent();
                                            return [2 /*return*/, __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_ownedReadStream).call(this, handle, { signal: signal })];
                                    }
                                });
                            }); }, signal)];
                }
            });
        });
    };
    AsarArtifactReader.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_withSnapshotOperation).call(this, function () { return __classPrivateFieldGet(_this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_closeSnapshot).call(_this); })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    AsarArtifactReader.prototype.provenance = function () {
        return [];
    };
    return AsarArtifactReader;
}());
exports.AsarArtifactReader = AsarArtifactReader;
_AsarArtifactReader_archiveSize = new WeakMap(), _AsarArtifactReader_headerSize = new WeakMap(), _AsarArtifactReader_entries = new WeakMap(), _AsarArtifactReader_ownedHandles = new WeakMap(), _AsarArtifactReader_snapshot = new WeakMap(), _AsarArtifactReader_snapshotRoot = new WeakMap(), _AsarArtifactReader_snapshotOperation = new WeakMap(), _AsarArtifactReader_instances = new WeakSet(), _AsarArtifactReader_admitHeader = function _AsarArtifactReader_admitHeader(snapshotPath) {
    return __awaiter(this, void 0, void 0, function () {
        var headerHandle, admission, cause_2, cleanupCause_1;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_openOwned).call(this, snapshotPath, node_fs_1.constants.O_RDONLY | node_fs_1.constants.O_NOFOLLOW | node_fs_1.constants.O_NONBLOCK)];
                case 1:
                    headerHandle = _b.sent();
                    _b.label = 2;
                case 2:
                    _b.trys.push([2, 4, , 5]);
                    _a = { ok: true };
                    return [4 /*yield*/, (0, AsarHeader_js_1.admitAsarHeader)(headerHandle)];
                case 3:
                    admission = (_a.value = _b.sent(), _a);
                    return [3 /*break*/, 5];
                case 4:
                    cause_2 = _b.sent();
                    admission = { ok: false, cause: cause_2 };
                    return [3 /*break*/, 5];
                case 5:
                    _b.trys.push([5, 7, , 8]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_closeOwnedHandle).call(this, headerHandle)];
                case 6:
                    _b.sent();
                    return [3 /*break*/, 8];
                case 7:
                    cleanupCause_1 = _b.sent();
                    if (!admission.ok)
                        throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(admission.cause, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cleanupCause_1, snapshotPath));
                    throw cleanupCause_1;
                case 8:
                    if (!admission.ok)
                        throw admission.cause;
                    return [2 /*return*/, admission.value];
            }
        });
    });
}, _AsarArtifactReader_openEntry = function _AsarArtifactReader_openEntry(entry, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var state;
        return __generator(this, function (_a) {
            abortIfNeeded(signal);
            state = __classPrivateFieldGet(this, _AsarArtifactReader_entries, "f").get(entry.adapterKey);
            if (state === undefined && entry.kind !== "file")
                throw new ArtifactReader_js_1.ArtifactReaderFailure("format", "ASAR entry is not a regular file");
            if (state === undefined)
                throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "ASAR entry was not produced by this reader: ".concat(entry.path));
            if (!(0, ArtifactReader_js_1.sameArtifactEntry)(entry, state.entry))
                throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "ASAR entry metadata changed since inventory: ".concat(state.entry.path));
            if (state.entry.unpacked)
                return [2 /*return*/, __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_openUnpackedStream).call(this, state.entry, signal)];
            return [2 /*return*/, __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_openPackedStream).call(this, state, signal)];
        });
    });
}, _AsarArtifactReader_openPackedStream = function _AsarArtifactReader_openPackedStream(state, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var metadata, producedEntry, archiveSize, headerSize, offset, start, snapshotPath, handle, openedHandle_1, observed, source, output, cause_3, failure, cleanupCause_2;
        var _this = this;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    metadata = state.metadata, producedEntry = state.entry;
                    archiveSize = __classPrivateFieldGet(this, _AsarArtifactReader_archiveSize, "f");
                    headerSize = __classPrivateFieldGet(this, _AsarArtifactReader_headerSize, "f");
                    offset = metadata.offset === undefined
                        ? undefined
                        : parseArchiveOffset(metadata.offset);
                    start = offset === undefined || headerSize === undefined
                        ? undefined
                        : 8 + headerSize + offset;
                    if (archiveSize === undefined ||
                        start === undefined ||
                        !Number.isSafeInteger(start) ||
                        metadata.size < 0 ||
                        !Number.isSafeInteger(metadata.size) ||
                        start > archiveSize ||
                        metadata.size > archiveSize - start)
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("format", "ASAR entry range is outside its container: ".concat(producedEntry.path));
                    snapshotPath = __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_snapshotPath).call(this);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 6, , 11]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_openOwned).call(this, snapshotPath, node_fs_1.constants.O_RDONLY | node_fs_1.constants.O_NOFOLLOW | node_fs_1.constants.O_NONBLOCK)];
                case 2:
                    openedHandle_1 = _a.sent();
                    handle = openedHandle_1;
                    return [4 /*yield*/, openedHandle_1.stat()];
                case 3:
                    observed = _a.sent();
                    abortIfNeeded(signal);
                    if (!observed.isFile() || observed.size !== archiveSize)
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "ASAR container changed before read: ".concat(producedEntry.path));
                    if (!(metadata.size === 0)) return [3 /*break*/, 5];
                    handle = undefined;
                    return [4 /*yield*/, (0, AsarEntryStream_js_1.closeAsarHandle)(function () { return __classPrivateFieldGet(_this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_closeOwnedHandle).call(_this, openedHandle_1); }, signal)];
                case 4:
                    _a.sent();
                    return [2 /*return*/, node_stream_1.Readable.from([])];
                case 5:
                    source = __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_ownedReadStream).call(this, openedHandle_1, {
                        start: start,
                        end: start + metadata.size - 1,
                        signal: signal,
                    });
                    handle = undefined;
                    output = (0, AsarEntryStream_js_1.readValidatedAsarEntry)(source, metadata.size, producedEntry.path, this.path, signal);
                    __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_setOwnedOutput).call(this, openedHandle_1, output);
                    return [2 /*return*/, output];
                case 6:
                    cause_3 = _a.sent();
                    failure = asarFailure(this.path, "read ".concat(producedEntry.path), cause_3);
                    if (!(handle !== undefined)) return [3 /*break*/, 10];
                    _a.label = 7;
                case 7:
                    _a.trys.push([7, 9, , 10]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_closeOwnedHandle).call(this, handle)];
                case 8:
                    _a.sent();
                    return [3 /*break*/, 10];
                case 9:
                    cleanupCause_2 = _a.sent();
                    throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(failure, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cleanupCause_2, snapshotPath));
                case 10: throw failure;
                case 11: return [2 /*return*/];
            }
        });
    });
}, _AsarArtifactReader_captureSnapshot = function _AsarArtifactReader_captureSnapshot(signal) {
    return __awaiter(this, void 0, void 0, function () {
        var inputHandle, _a, snapshotPath, hash_1, source, digesting, completedInput, cause_4, failure, failedInput, cleanupCause_3, cleanupCause_4;
        var _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    _c.trys.push([0, 5, , 14]);
                    _a = [this, _AsarArtifactReader_snapshotRoot];
                    return [4 /*yield*/, (0, promises_1.mkdtemp)((0, node_path_1.join)((0, node_os_1.tmpdir)(), "rea-asar-snapshot-"))];
                case 1:
                    __classPrivateFieldSet.apply(void 0, _a.concat([_c.sent(), "f"]));
                    snapshotPath = (0, node_path_1.join)(__classPrivateFieldGet(this, _AsarArtifactReader_snapshotRoot, "f"), "container.asar");
                    hash_1 = (0, node_crypto_1.createHash)("sha256");
                    return [4 /*yield*/, __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_openOwned).call(this, this.path, node_fs_1.constants.O_RDONLY | node_fs_1.constants.O_NOFOLLOW | node_fs_1.constants.O_NONBLOCK)];
                case 2:
                    inputHandle = _c.sent();
                    source = __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_ownedReadStream).call(this, inputHandle, {
                        signal: signal,
                        releaseOnClose: false,
                    });
                    digesting = new node_stream_1.Transform({
                        transform: function (chunk, _encoding, callback) {
                            hash_1.update(chunk);
                            callback(null, chunk);
                        },
                    });
                    return [4 /*yield*/, (0, promises_2.pipeline)(source, digesting, (0, node_fs_1.createWriteStream)(snapshotPath, { flags: "wx", mode: 384 }))];
                case 3:
                    _c.sent();
                    completedInput = inputHandle;
                    inputHandle = undefined;
                    return [4 /*yield*/, __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_closeOwnedHandle).call(this, completedInput)];
                case 4:
                    _c.sent();
                    abortIfNeeded(signal);
                    __classPrivateFieldSet(this, _AsarArtifactReader_snapshot, { path: snapshotPath, sha256: hash_1.digest("hex") }, "f");
                    return [3 /*break*/, 14];
                case 5:
                    cause_4 = _c.sent();
                    failure = asarFailure(this.path, "snapshot", cause_4);
                    if (!(inputHandle !== undefined)) return [3 /*break*/, 9];
                    failedInput = inputHandle;
                    inputHandle = undefined;
                    _c.label = 6;
                case 6:
                    _c.trys.push([6, 8, , 9]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_closeOwnedHandle).call(this, failedInput)];
                case 7:
                    _c.sent();
                    return [3 /*break*/, 9];
                case 8:
                    cleanupCause_3 = _c.sent();
                    failure = ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(failure, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cleanupCause_3, this.path));
                    return [3 /*break*/, 9];
                case 9:
                    _c.trys.push([9, 12, , 13]);
                    if (!(__classPrivateFieldGet(this, _AsarArtifactReader_ownedHandles, "f").size === 0)) return [3 /*break*/, 11];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_closeSnapshot).call(this)];
                case 10:
                    _c.sent();
                    _c.label = 11;
                case 11: return [3 /*break*/, 13];
                case 12:
                    cleanupCause_4 = _c.sent();
                    throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(failure, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cleanupCause_4, (_b = __classPrivateFieldGet(this, _AsarArtifactReader_snapshotRoot, "f")) !== null && _b !== void 0 ? _b : this.path));
                case 13: throw failure;
                case 14: return [2 /*return*/];
            }
        });
    });
}, _AsarArtifactReader_closeSnapshot = function _AsarArtifactReader_closeSnapshot() {
    return __awaiter(this, void 0, void 0, function () {
        var root, cause_5;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_closeOwnedHandles).call(this)];
                case 1:
                    _b.sent();
                    root = __classPrivateFieldGet(this, _AsarArtifactReader_snapshotRoot, "f");
                    if (!(root !== undefined)) return [3 /*break*/, 5];
                    _b.label = 2;
                case 2:
                    _b.trys.push([2, 4, , 5]);
                    return [4 /*yield*/, ((_a = this.options.removeSnapshot) !== null && _a !== void 0 ? _a : defaultRemoveSnapshot)(root)];
                case 3:
                    _b.sent();
                    if (__classPrivateFieldGet(this, _AsarArtifactReader_snapshotRoot, "f") === root)
                        __classPrivateFieldSet(this, _AsarArtifactReader_snapshotRoot, undefined, "f");
                    return [3 /*break*/, 5];
                case 4:
                    cause_5 = _b.sent();
                    throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(cause_5, {
                        reason: "Could not remove ASAR snapshot: ".concat(root),
                        resources: [root],
                    });
                case 5:
                    if (root === undefined || __classPrivateFieldGet(this, _AsarArtifactReader_snapshotRoot, "f") === undefined) {
                        if (__classPrivateFieldGet(this, _AsarArtifactReader_snapshot, "f") !== undefined)
                            (0, asar_1.uncache)(__classPrivateFieldGet(this, _AsarArtifactReader_snapshot, "f").path);
                        __classPrivateFieldSet(this, _AsarArtifactReader_snapshot, undefined, "f");
                        __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_resetArchiveState).call(this);
                        __classPrivateFieldGet(this, _AsarArtifactReader_entries, "f").clear();
                    }
                    return [2 /*return*/];
            }
        });
    });
}, _AsarArtifactReader_withSnapshotOperation = function _AsarArtifactReader_withSnapshotOperation(operation, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var previous, release, cause_6;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    previous = __classPrivateFieldGet(this, _AsarArtifactReader_snapshotOperation, "f");
                    __classPrivateFieldSet(this, _AsarArtifactReader_snapshotOperation, new Promise(function (resolve) {
                        release = resolve;
                    }), "f");
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, waitForOperation(previous, signal)];
                case 2:
                    _a.sent();
                    return [3 /*break*/, 4];
                case 3:
                    cause_6 = _a.sent();
                    void previous.then(release, release);
                    throw cause_6;
                case 4:
                    _a.trys.push([4, , 6, 7]);
                    abortIfNeeded(signal);
                    return [4 /*yield*/, operation()];
                case 5: return [2 /*return*/, _a.sent()];
                case 6:
                    release();
                    return [7 /*endfinally*/];
                case 7: return [2 /*return*/];
            }
        });
    });
}, _AsarArtifactReader_snapshotPath = function _AsarArtifactReader_snapshotPath() {
    if (__classPrivateFieldGet(this, _AsarArtifactReader_snapshot, "f") === undefined)
        throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "ASAR snapshot is not available");
    return __classPrivateFieldGet(this, _AsarArtifactReader_snapshot, "f").path;
}, _AsarArtifactReader_openUnpackedStream = function _AsarArtifactReader_openUnpackedStream(entry, signal) {
    return __awaiter(this, void 0, void 0, function () {
        var unpackedRoot, handle, rootMetadata, canonicalRoot, candidate, canonical, relativePath, pathMetadata, openedHandle, openedMetadata, source, output, cause_7, failure, cleanupCause_5;
        var _a, _b, _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    unpackedRoot = "".concat(this.path, ".unpacked");
                    _d.label = 1;
                case 1:
                    _d.trys.push([1, 8, , 13]);
                    return [4 /*yield*/, (0, promises_1.lstat)(unpackedRoot)];
                case 2:
                    rootMetadata = _d.sent();
                    if (!rootMetadata.isDirectory() || rootMetadata.isSymbolicLink())
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "ASAR unpacked companion is not a regular directory");
                    return [4 /*yield*/, (0, promises_1.realpath)(unpackedRoot)];
                case 3:
                    canonicalRoot = _d.sent();
                    candidate = (0, node_path_1.join)(unpackedRoot, entry.adapterKey);
                    return [4 /*yield*/, (0, promises_1.realpath)(candidate)];
                case 4:
                    canonical = _d.sent();
                    relativePath = (0, node_path_1.relative)(canonicalRoot, canonical);
                    if (relativePath === ".." ||
                        relativePath.startsWith("..".concat(node_path_1.sep)) ||
                        (0, node_path_1.isAbsolute)(relativePath))
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "ASAR unpacked entry escaped its companion directory: ".concat(entry.path));
                    return [4 /*yield*/, (0, promises_1.lstat)(candidate)];
                case 5:
                    pathMetadata = _d.sent();
                    if (!pathMetadata.isFile() || pathMetadata.isSymbolicLink())
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "ASAR unpacked entry is not a regular file: ".concat(entry.path));
                    return [4 /*yield*/, ((_a = this.options.openUnpackedFile) !== null && _a !== void 0 ? _a : promises_1.open)(canonical, node_fs_1.constants.O_RDONLY | node_fs_1.constants.O_NOFOLLOW | node_fs_1.constants.O_NONBLOCK)];
                case 6:
                    handle = _d.sent();
                    openedHandle = handle;
                    __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_adoptHandle).call(this, openedHandle, canonical);
                    return [4 /*yield*/, openedHandle.stat()];
                case 7:
                    openedMetadata = _d.sent();
                    if (!openedMetadata.isFile() ||
                        openedMetadata.dev !== pathMetadata.dev ||
                        openedMetadata.ino !== pathMetadata.ino) {
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "ASAR unpacked entry changed before read: ".concat(entry.path), {}, {
                            logicalPath: entry.path,
                            declaredSha256: entry.declaredSha256,
                            calculatedSha256: null,
                            unpacked: true,
                        });
                    }
                    abortIfNeeded(signal);
                    source = __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_ownedReadStream).call(this, openedHandle, { start: 0, signal: signal });
                    handle = undefined;
                    output = (0, AsarEntryStream_js_1.readValidatedAsarEntry)(source, undefined, entry.path, this.path, signal);
                    __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_setOwnedOutput).call(this, openedHandle, output);
                    return [2 /*return*/, output];
                case 8:
                    cause_7 = _d.sent();
                    failure = asarUnpackedEntryFailure(this.path, entry, cause_7);
                    if (!(handle !== undefined && __classPrivateFieldGet(this, _AsarArtifactReader_ownedHandles, "f").has(handle))) return [3 /*break*/, 12];
                    _d.label = 9;
                case 9:
                    _d.trys.push([9, 11, , 12]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_closeOwnedHandle).call(this, handle)];
                case 10:
                    _d.sent();
                    return [3 /*break*/, 12];
                case 11:
                    cleanupCause_5 = _d.sent();
                    failure = ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(failure, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cleanupCause_5, (_c = (_b = __classPrivateFieldGet(this, _AsarArtifactReader_ownedHandles, "f").get(handle)) === null || _b === void 0 ? void 0 : _b.path) !== null && _c !== void 0 ? _c : entry.path));
                    return [3 /*break*/, 12];
                case 12: throw failure;
                case 13: return [2 /*return*/];
            }
        });
    });
}, _AsarArtifactReader_closeOwnedHandle = function _AsarArtifactReader_closeOwnedHandle(handle) {
    return __awaiter(this, void 0, void 0, function () {
        var owned, cause_8;
        var _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    owned = __classPrivateFieldGet(this, _AsarArtifactReader_ownedHandles, "f").get(handle);
                    if (owned === undefined)
                        return [2 /*return*/];
                    (_a = owned.output) === null || _a === void 0 ? void 0 : _a.destroy();
                    (_b = owned.source) === null || _b === void 0 ? void 0 : _b.destroy();
                    _c.label = 1;
                case 1:
                    _c.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, owned.owner.close()];
                case 2:
                    _c.sent();
                    return [3 /*break*/, 4];
                case 3:
                    cause_8 = _c.sent();
                    throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(cause_8, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause_8, owned.path));
                case 4:
                    __classPrivateFieldGet(this, _AsarArtifactReader_ownedHandles, "f").delete(handle);
                    return [2 /*return*/];
            }
        });
    });
}, _AsarArtifactReader_closeOwnedHandles = function _AsarArtifactReader_closeOwnedHandles() {
    return __awaiter(this, void 0, void 0, function () {
        var failure, _i, _a, _b, handle, owned, cause_9;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    _i = 0, _a = __classPrivateFieldGet(this, _AsarArtifactReader_ownedHandles, "f");
                    _c.label = 1;
                case 1:
                    if (!(_i < _a.length)) return [3 /*break*/, 6];
                    _b = _a[_i], handle = _b[0], owned = _b[1];
                    _c.label = 2;
                case 2:
                    _c.trys.push([2, 4, , 5]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_closeOwnedHandle).call(this, handle)];
                case 3:
                    _c.sent();
                    return [3 /*break*/, 5];
                case 4:
                    cause_9 = _c.sent();
                    failure = ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(failure !== null && failure !== void 0 ? failure : cause_9, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause_9, owned.path));
                    return [3 /*break*/, 5];
                case 5:
                    _i++;
                    return [3 /*break*/, 1];
                case 6:
                    if (failure !== undefined)
                        throw failure;
                    return [2 /*return*/];
            }
        });
    });
}, _AsarArtifactReader_openOwned = function _AsarArtifactReader_openOwned(path, flags) {
    return __awaiter(this, void 0, void 0, function () {
        var handle;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, ((_a = this.options.openFile) !== null && _a !== void 0 ? _a : promises_1.open)(path, flags)];
                case 1:
                    handle = _b.sent();
                    __classPrivateFieldGet(this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_adoptHandle).call(this, handle, path);
                    return [2 /*return*/, handle];
            }
        });
    });
}, _AsarArtifactReader_adoptHandle = function _AsarArtifactReader_adoptHandle(handle, path) {
    __classPrivateFieldGet(this, _AsarArtifactReader_ownedHandles, "f").set(handle, {
        path: path,
        owner: new OwnedFileHandle_js_1.OwnedFileHandle(handle),
    });
}, _AsarArtifactReader_ownedReadStream = function _AsarArtifactReader_ownedReadStream(handle, options) {
    var _this = this;
    var releaseOnClose = options.releaseOnClose, readOptions = __rest(options, ["releaseOnClose"]);
    var source = (0, readArtifactFileChunks_js_1.readArtifactFileChunks)(handle, readOptions);
    var owned = __classPrivateFieldGet(this, _AsarArtifactReader_ownedHandles, "f").get(handle);
    if (owned === undefined)
        throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "ASAR handle has no owner");
    owned.source = source;
    owned.output = source;
    if (releaseOnClose !== false)
        source.once("close", function () {
            void __classPrivateFieldGet(_this, _AsarArtifactReader_instances, "m", _AsarArtifactReader_closeOwnedHandle).call(_this, handle).catch(function () { return undefined; });
        });
    return source;
}, _AsarArtifactReader_setOwnedOutput = function _AsarArtifactReader_setOwnedOutput(handle, output) {
    var owned = __classPrivateFieldGet(this, _AsarArtifactReader_ownedHandles, "f").get(handle);
    if (owned !== undefined)
        owned.output = output;
}, _AsarArtifactReader_resetArchiveState = function _AsarArtifactReader_resetArchiveState() {
    __classPrivateFieldSet(this, _AsarArtifactReader_archiveSize, undefined, "f");
    __classPrivateFieldSet(this, _AsarArtifactReader_headerSize, undefined, "f");
};
var defaultRemoveSnapshot = function (path) {
    return (0, promises_1.rm)(path, { recursive: true, force: true });
};
var asarUnpackedEntryFailure = function (archivePath, entry, cause) {
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure)
        return cause;
    if (entry.unpacked && isMissingFile(cause))
        return new ArtifactReader_js_1.ArtifactReaderFailure("unavailable", "ASAR unpacked entry bytes are unavailable: ".concat(entry.path), { cause: cause }, {
            logicalPath: entry.path,
            declaredSha256: entry.declaredSha256,
            calculatedSha256: null,
            unpacked: true,
        });
    return asarFailure(archivePath, "read ".concat(entry.path), cause);
};
var isAsarFileMetadata = function (metadata) {
    return typeof metadata.size === "number" &&
        metadata.files === undefined &&
        metadata.link === undefined;
};
var parseArchiveOffset = function (value) {
    if (!/^(?:0|[1-9][0-9]*)$/u.test(value))
        return undefined;
    var offset = Number(value);
    return Number.isSafeInteger(offset) ? offset : undefined;
};
var abortIfNeeded = function (signal) {
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        throw new ArtifactReader_js_1.ArtifactReaderFailure("cancelled", "ASAR operation cancelled", {
            cause: signal.reason,
        });
};
var waitForOperation = function (operation, signal) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (signal === undefined)
                    return [2 /*return*/, operation];
                abortIfNeeded(signal);
                return [4 /*yield*/, new Promise(function (resolve, reject) {
                        var removeAbortListener = function () {
                            return signal.removeEventListener("abort", onAbort);
                        };
                        var onAbort = function () {
                            removeAbortListener();
                            reject(new ArtifactReader_js_1.ArtifactReaderFailure("cancelled", "ASAR operation cancelled", {
                                cause: signal.reason,
                            }));
                        };
                        signal.addEventListener("abort", onAbort, { once: true });
                        operation.then(function () {
                            removeAbortListener();
                            resolve();
                        }, function (cause) {
                            removeAbortListener();
                            reject(cause);
                        });
                    })];
            case 1:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); };
var asarFailure = function (path, operation, cause) {
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure)
        return cause;
    if (isFilesystemFailure(cause))
        return new ArtifactReader_js_1.ArtifactReaderFailure("io", "Could not ".concat(operation, " ASAR at ").concat(path, ": ").concat(cause.message), { cause: cause });
    return new ArtifactReader_js_1.ArtifactReaderFailure("format", "Malformed ASAR during ".concat(operation, ": ").concat(path), { cause: cause });
};
var isFilesystemFailure = function (cause) {
    return cause instanceof Error &&
        "errno" in cause &&
        typeof cause.errno === "number" &&
        "syscall" in cause &&
        typeof cause.syscall === "string";
};
var isMissingFile = function (cause) {
    return typeof cause === "object" &&
        cause !== null &&
        "code" in cause &&
        cause.code === "ENOENT";
};
