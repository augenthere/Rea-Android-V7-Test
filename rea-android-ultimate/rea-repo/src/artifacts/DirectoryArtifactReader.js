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
var __await = (this && this.__await) || function (v) { return this instanceof __await ? (this.v = v, this) : new __await(v); }
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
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
var _DirectoryArtifactReader_instances, _DirectoryArtifactReader_rootPromise, _DirectoryArtifactReader_rootIdentity, _DirectoryArtifactReader_rootPath, _DirectoryArtifactReader_directories, _DirectoryArtifactReader_files, _DirectoryArtifactReader_resolveRoot, _DirectoryArtifactReader_readDirectory, _DirectoryArtifactReader_finishDirectory, _DirectoryArtifactReader_closeFile;
Object.defineProperty(exports, "__esModule", { value: true });
exports.DirectoryArtifactReader = void 0;
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var node_stream_1 = require("node:stream");
var ArtifactReader_js_1 = require("./ArtifactReader.js");
var hostExecutableMarking_js_1 = require("./hostExecutableMarking.js");
var OwnedDirectoryHandle_js_1 = require("../filesystem/OwnedDirectoryHandle.js");
var OwnedFileHandle_js_1 = require("../filesystem/OwnedFileHandle.js");
var readArtifactFileChunks_js_1 = require("./readArtifactFileChunks.js");
/** Non-symlink-following directory reader. */
var DirectoryArtifactReader = /** @class */ (function () {
    function DirectoryArtifactReader(root) {
        _DirectoryArtifactReader_instances.add(this);
        this.format = "directory";
        _DirectoryArtifactReader_rootPromise.set(this, void 0);
        _DirectoryArtifactReader_rootIdentity.set(this, void 0);
        _DirectoryArtifactReader_rootPath.set(this, void 0);
        _DirectoryArtifactReader_directories.set(this, new Set());
        _DirectoryArtifactReader_files.set(this, new Map());
        __classPrivateFieldSet(this, _DirectoryArtifactReader_rootPath, root, "f");
    }
    /** Enumerate entries, optionally restricting descent while retaining directories. */
    DirectoryArtifactReader.prototype.entries = function (signal, selection) {
        return __asyncGenerator(this, arguments, function entries_1() {
            var root, options, pending, _loop_1, this_1, state_1;
            var _this = this;
            var _a, e_1, _b, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0: return [4 /*yield*/, __await(__classPrivateFieldGet(this, _DirectoryArtifactReader_instances, "m", _DirectoryArtifactReader_resolveRoot).call(this))];
                    case 1:
                        root = _d.sent();
                        options = typeof selection === "function" ? { descendInto: selection } : selection;
                        pending = [root];
                        _loop_1 = function () {
                            var directory, _e, _f, _g, entry, e_1_1;
                            return __generator(this, function (_h) {
                                switch (_h.label) {
                                    case 0:
                                        abortIfNeeded(signal);
                                        directory = pending.pop();
                                        if (directory === undefined)
                                            return [2 /*return*/, "break"];
                                        return [4 /*yield*/, __await(withDirectoryIoContext("inspect directory", directory, function () {
                                                return assertContainedDirectory(root, directory, __classPrivateFieldGet(_this, _DirectoryArtifactReader_rootIdentity, "f"));
                                            }))];
                                    case 1:
                                        _h.sent();
                                        _h.label = 2;
                                    case 2:
                                        _h.trys.push([2, 9, 10, 15]);
                                        _e = true, _f = (e_1 = void 0, __asyncValues(__classPrivateFieldGet(this_1, _DirectoryArtifactReader_instances, "m", _DirectoryArtifactReader_readDirectory).call(this_1, directory, pending, signal, options)));
                                        _h.label = 3;
                                    case 3: return [4 /*yield*/, __await(_f.next())];
                                    case 4:
                                        if (!(_g = _h.sent(), _a = _g.done, !_a)) return [3 /*break*/, 8];
                                        _c = _g.value;
                                        _e = false;
                                        entry = _c;
                                        return [4 /*yield*/, __await(entry)];
                                    case 5: return [4 /*yield*/, _h.sent()];
                                    case 6:
                                        _h.sent();
                                        _h.label = 7;
                                    case 7:
                                        _e = true;
                                        return [3 /*break*/, 3];
                                    case 8: return [3 /*break*/, 15];
                                    case 9:
                                        e_1_1 = _h.sent();
                                        e_1 = { error: e_1_1 };
                                        return [3 /*break*/, 15];
                                    case 10:
                                        _h.trys.push([10, , 13, 14]);
                                        if (!(!_e && !_a && (_b = _f.return))) return [3 /*break*/, 12];
                                        return [4 /*yield*/, __await(_b.call(_f))];
                                    case 11:
                                        _h.sent();
                                        _h.label = 12;
                                    case 12: return [3 /*break*/, 14];
                                    case 13:
                                        if (e_1) throw e_1.error;
                                        return [7 /*endfinally*/];
                                    case 14: return [7 /*endfinally*/];
                                    case 15: return [4 /*yield*/, __await(withDirectoryIoContext("inspect directory", directory, function () {
                                            return assertContainedDirectory(root, directory, __classPrivateFieldGet(_this, _DirectoryArtifactReader_rootIdentity, "f"));
                                        }))];
                                    case 16:
                                        _h.sent();
                                        return [2 /*return*/];
                                }
                            });
                        };
                        this_1 = this;
                        _d.label = 2;
                    case 2:
                        if (!(pending.length > 0)) return [3 /*break*/, 4];
                        return [5 /*yield**/, _loop_1()];
                    case 3:
                        state_1 = _d.sent();
                        if (state_1 === "break")
                            return [3 /*break*/, 4];
                        return [3 /*break*/, 2];
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    DirectoryArtifactReader.prototype.open = function (entry, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var fileHandle, owner, observed, source, cause_1, closeCause_1;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        abortIfNeeded(signal);
                        if (entry.kind !== "file")
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("format", "Only regular files can be opened");
                        return [4 /*yield*/, (0, promises_1.open)(entry.adapterKey, node_fs_1.constants.O_RDONLY | node_fs_1.constants.O_NOFOLLOW | node_fs_1.constants.O_NONBLOCK).catch(function (cause) {
                                throw directoryIoFailure("open entry", entry.adapterKey, cause);
                            })];
                    case 1:
                        fileHandle = _a.sent();
                        owner = new OwnedFileHandle_js_1.OwnedFileHandle(fileHandle);
                        __classPrivateFieldGet(this, _DirectoryArtifactReader_files, "f").set(owner, entry.adapterKey);
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, 4, , 9]);
                        return [4 /*yield*/, owner.handle
                                .stat({ bigint: true })
                                .catch(function (cause) {
                                throw directoryIoFailure("inspect opened entry", entry.adapterKey, cause);
                            })];
                    case 3:
                        observed = _a.sent();
                        if (!observed.isFile() ||
                            !(0, ArtifactReader_js_1.sameArtifactSourceIdentity)(entry.sourceIdentity, observed)) {
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Directory entry changed before open: ".concat(entry.path));
                        }
                        abortIfNeeded(signal);
                        source = node_stream_1.Readable.from(mapStableFileRead(owner.handle, entry, signal), { objectMode: false });
                        source.once("close", function () {
                            void __classPrivateFieldGet(_this, _DirectoryArtifactReader_instances, "m", _DirectoryArtifactReader_closeFile).call(_this, owner).catch(function () { return undefined; });
                        });
                        return [2 /*return*/, source];
                    case 4:
                        cause_1 = _a.sent();
                        _a.label = 5;
                    case 5:
                        _a.trys.push([5, 7, , 8]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _DirectoryArtifactReader_instances, "m", _DirectoryArtifactReader_closeFile).call(this, owner)];
                    case 6:
                        _a.sent();
                        return [3 /*break*/, 8];
                    case 7:
                        closeCause_1 = _a.sent();
                        throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(cause_1, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(directoryIoFailure("close opened entry", entry.adapterKey, closeCause_1), entry.adapterKey));
                    case 8: throw cause_1;
                    case 9: return [2 /*return*/];
                }
            });
        });
    };
    DirectoryArtifactReader.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var failures, _i, _a, _b, owner, path, cause_2, _c, _d, owner, cause_3, reason;
            return __generator(this, function (_e) {
                switch (_e.label) {
                    case 0:
                        failures = [];
                        _i = 0, _a = __classPrivateFieldGet(this, _DirectoryArtifactReader_files, "f");
                        _e.label = 1;
                    case 1:
                        if (!(_i < _a.length)) return [3 /*break*/, 6];
                        _b = _a[_i], owner = _b[0], path = _b[1];
                        _e.label = 2;
                    case 2:
                        _e.trys.push([2, 4, , 5]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _DirectoryArtifactReader_instances, "m", _DirectoryArtifactReader_closeFile).call(this, owner)];
                    case 3:
                        _e.sent();
                        return [3 /*break*/, 5];
                    case 4:
                        cause_2 = _e.sent();
                        failures.push(directoryIoFailure("close opened entry", path, cause_2));
                        return [3 /*break*/, 5];
                    case 5:
                        _i++;
                        return [3 /*break*/, 1];
                    case 6:
                        _c = 0, _d = __classPrivateFieldGet(this, _DirectoryArtifactReader_directories, "f");
                        _e.label = 7;
                    case 7:
                        if (!(_c < _d.length)) return [3 /*break*/, 12];
                        owner = _d[_c];
                        _e.label = 8;
                    case 8:
                        _e.trys.push([8, 10, , 11]);
                        return [4 /*yield*/, owner.close()];
                    case 9:
                        _e.sent();
                        __classPrivateFieldGet(this, _DirectoryArtifactReader_directories, "f").delete(owner);
                        return [3 /*break*/, 11];
                    case 10:
                        cause_3 = _e.sent();
                        failures.push(directoryIoFailure("close directory", owner.handle.path, cause_3));
                        return [3 /*break*/, 11];
                    case 11:
                        _c++;
                        return [3 /*break*/, 7];
                    case 12:
                        if (failures.length > 0) {
                            reason = failures.map(failureMessage).join("; ");
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("io", "Directory artifact cleanup failed: ".concat(reason), {
                                cause: new AggregateError(failures),
                                cleanup: {
                                    reason: reason,
                                    resources: __spreadArray(__spreadArray([], __classPrivateFieldGet(this, _DirectoryArtifactReader_files, "f").values(), true), __spreadArray([], __classPrivateFieldGet(this, _DirectoryArtifactReader_directories, "f"), true).map(function (owner) { return owner.handle.path; }), true),
                                },
                            });
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    DirectoryArtifactReader.prototype.provenance = function () {
        return [];
    };
    return DirectoryArtifactReader;
}());
exports.DirectoryArtifactReader = DirectoryArtifactReader;
_DirectoryArtifactReader_rootPromise = new WeakMap(), _DirectoryArtifactReader_rootIdentity = new WeakMap(), _DirectoryArtifactReader_rootPath = new WeakMap(), _DirectoryArtifactReader_directories = new WeakMap(), _DirectoryArtifactReader_files = new WeakMap(), _DirectoryArtifactReader_instances = new WeakSet(), _DirectoryArtifactReader_resolveRoot = function _DirectoryArtifactReader_resolveRoot() {
    return __awaiter(this, void 0, void 0, function () {
        var _this = this;
        var _a;
        return __generator(this, function (_b) {
            return [2 /*return*/, (__classPrivateFieldSet(this, _DirectoryArtifactReader_rootPromise, (_a = __classPrivateFieldGet(this, _DirectoryArtifactReader_rootPromise, "f")) !== null && _a !== void 0 ? _a : (function () { return __awaiter(_this, void 0, void 0, function () {
                    var root, metadata;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, (0, promises_1.realpath)(__classPrivateFieldGet(this, _DirectoryArtifactReader_rootPath, "f"))];
                            case 1:
                                root = _a.sent();
                                return [4 /*yield*/, (0, promises_1.lstat)(root, { bigint: true })];
                            case 2:
                                metadata = _a.sent();
                                if (metadata.isSymbolicLink() || !metadata.isDirectory())
                                    throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Artifact root changed during traversal");
                                __classPrivateFieldSet(this, _DirectoryArtifactReader_rootIdentity, { dev: metadata.dev, ino: metadata.ino }, "f");
                                return [2 /*return*/, root];
                        }
                    });
                }); })().catch(function (cause) {
                    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure)
                        throw cause;
                    throw directoryIoFailure("resolve artifact root", __classPrivateFieldGet(_this, _DirectoryArtifactReader_rootPath, "f"), cause);
                }), "f"))];
        });
    });
}, _DirectoryArtifactReader_readDirectory = function _DirectoryArtifactReader_readDirectory(directory, pending, signal, options) {
    return __asyncGenerator(this, arguments, function _DirectoryArtifactReader_readDirectory_1() {
        var root, handle, _a, childDirectories, traversal, _loop_2, state_2, cause_4;
        var _this = this;
        var _b, _c, _d, _e;
        return __generator(this, function (_f) {
            switch (_f.label) {
                case 0: return [4 /*yield*/, __await(__classPrivateFieldGet(this, _DirectoryArtifactReader_instances, "m", _DirectoryArtifactReader_resolveRoot).call(this))];
                case 1:
                    root = _f.sent();
                    _a = OwnedDirectoryHandle_js_1.OwnedDirectoryHandle.bind;
                    return [4 /*yield*/, __await((0, promises_1.opendir)(directory).catch(function (cause) {
                            throw directoryIoFailure("open directory", directory, cause);
                        }))];
                case 2:
                    handle = new (_a.apply(OwnedDirectoryHandle_js_1.OwnedDirectoryHandle, [void 0, _f.sent()]))();
                    __classPrivateFieldGet(this, _DirectoryArtifactReader_directories, "f").add(handle);
                    childDirectories = [];
                    traversal = {
                        kind: "complete",
                    };
                    _f.label = 3;
                case 3:
                    _f.trys.push([3, 8, 9, 11]);
                    _loop_2 = function () {
                        var child, absolute, metadata, path, entry;
                        return __generator(this, function (_g) {
                            switch (_g.label) {
                                case 0: return [4 /*yield*/, __await(withDirectoryIoContext("inspect directory", directory, function () {
                                        return assertContainedDirectory(root, directory, __classPrivateFieldGet(_this, _DirectoryArtifactReader_rootIdentity, "f"));
                                    }))];
                                case 1:
                                    _g.sent();
                                    return [4 /*yield*/, __await(handle.handle.read())];
                                case 2:
                                    child = _g.sent();
                                    if (child === null)
                                        return [2 /*return*/, "break"];
                                    abortIfNeeded(signal);
                                    absolute = (0, node_path_1.join)(directory, child.name);
                                    return [4 /*yield*/, __await((0, promises_1.lstat)(absolute, { bigint: true }).catch(function (cause) {
                                            throw directoryIoFailure("inspect entry", absolute, cause);
                                        }))];
                                case 3:
                                    metadata = _g.sent();
                                    path = (0, node_path_1.relative)(root, absolute).split(node_path_1.sep).join("/");
                                    entry = artifactEntry(path, absolute, metadata);
                                    if (entry === undefined) {
                                        (_b = options === null || options === void 0 ? void 0 : options.onOmission) === null || _b === void 0 ? void 0 : _b.call(options, { path: path, kind: unsupportedEntryKind(metadata) });
                                        return [2 /*return*/, "continue"];
                                    }
                                    return [4 /*yield*/, __await(entry)];
                                case 4: return [4 /*yield*/, _g.sent()];
                                case 5:
                                    _g.sent();
                                    if (entry.kind === "directory") {
                                        if ((_d = (_c = options === null || options === void 0 ? void 0 : options.descendInto) === null || _c === void 0 ? void 0 : _c.call(options, path)) !== null && _d !== void 0 ? _d : true)
                                            childDirectories.push(absolute);
                                        else
                                            (_e = options === null || options === void 0 ? void 0 : options.onOmission) === null || _e === void 0 ? void 0 : _e.call(options, { path: path, kind: "directory-descendants" });
                                    }
                                    return [2 /*return*/];
                            }
                        });
                    };
                    _f.label = 4;
                case 4: return [5 /*yield**/, _loop_2()];
                case 5:
                    state_2 = _f.sent();
                    if (state_2 === "break")
                        return [3 /*break*/, 7];
                    _f.label = 6;
                case 6: return [3 /*break*/, 4];
                case 7: return [3 /*break*/, 11];
                case 8:
                    cause_4 = _f.sent();
                    traversal = {
                        kind: "failed",
                        cause: cause_4 instanceof ArtifactReader_js_1.ArtifactReaderFailure
                            ? cause_4
                            : directoryIoFailure("read directory", directory, cause_4),
                    };
                    return [3 /*break*/, 11];
                case 9: return [4 /*yield*/, __await(__classPrivateFieldGet(this, _DirectoryArtifactReader_instances, "m", _DirectoryArtifactReader_finishDirectory).call(this, handle, directory, traversal))];
                case 10:
                    _f.sent();
                    return [7 /*endfinally*/];
                case 11:
                    if (traversal.kind === "failed")
                        throw traversal.cause;
                    childDirectories.reverse();
                    pending.push.apply(pending, childDirectories);
                    return [2 /*return*/];
            }
        });
    });
}, _DirectoryArtifactReader_finishDirectory = function _DirectoryArtifactReader_finishDirectory(handle, path, traversal) {
    return __awaiter(this, void 0, void 0, function () {
        var cause_5, closeFailure;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, handle.close()];
                case 1:
                    _a.sent();
                    __classPrivateFieldGet(this, _DirectoryArtifactReader_directories, "f").delete(handle);
                    return [3 /*break*/, 3];
                case 2:
                    cause_5 = _a.sent();
                    closeFailure = directoryIoFailure("close directory", path, cause_5);
                    if (traversal.kind === "failed")
                        throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(traversal.cause, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(closeFailure, path));
                    throw closeFailure;
                case 3: return [2 /*return*/];
            }
        });
    });
}, _DirectoryArtifactReader_closeFile = function _DirectoryArtifactReader_closeFile(owner) {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, owner.close()];
                case 1:
                    _a.sent();
                    __classPrivateFieldGet(this, _DirectoryArtifactReader_files, "f").delete(owner);
                    return [2 /*return*/];
            }
        });
    });
};
var unsupportedEntryKind = function (metadata) {
    return metadata.isFIFO()
        ? "fifo"
        : metadata.isSocket()
            ? "socket"
            : metadata.isBlockDevice()
                ? "block-device"
                : metadata.isCharacterDevice()
                    ? "character-device"
                    : "unsupported";
};
var artifactEntry = function (path, absolute, metadata) {
    var kind = metadata.isSymbolicLink()
        ? "symlink"
        : metadata.isDirectory()
            ? "directory"
            : metadata.isFile()
                ? "file"
                : undefined;
    if (kind === undefined)
        return undefined;
    return __assign({ path: path, kind: kind, declaredSize: kind === "file" ? safeArtifactSize(metadata.size) : null, compressedSize: null, executable: (0, hostExecutableMarking_js_1.hostExecutableMarking)(absolute, metadata), encrypted: false, byteOffset: null, declaredSha256: null, unpacked: false, limitations: kind === "symlink"
            ? ["Symlink target was not followed or disclosed."]
            : [], adapterKey: absolute }, (kind === "file"
        ? {
            sourceIdentity: {
                device: metadata.dev,
                inode: metadata.ino,
                size: metadata.size,
                mode: metadata.mode,
                mtimeNs: metadata.mtimeNs,
                ctimeNs: metadata.ctimeNs,
            },
        }
        : {}));
};
var safeArtifactSize = function (size) {
    if (size < 0n || size > BigInt(Number.MAX_SAFE_INTEGER))
        return null;
    return Number(size);
};
var directoryIoFailure = function (operation, path, cause) {
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure)
        return cause;
    var code = typeof cause === "object" &&
        cause !== null &&
        "code" in cause &&
        typeof cause.code === "string"
        ? " (".concat(cause.code, ")")
        : "";
    var detail = failureMessage(cause);
    return new ArtifactReader_js_1.ArtifactReaderFailure("io", "Could not ".concat(operation, " at ").concat(path).concat(code, ": ").concat(detail), { cause: cause });
};
var failureMessage = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
var mapStableFileRead = function (handle, entry, signal) {
    return __asyncGenerator(this, arguments, function () {
        var bytes, expectedBytes, _a, _b, _c, chunk, e_2_1, _d, opened, current, cause_6;
        var _e, e_2, _f, _g;
        var _h;
        return __generator(this, function (_j) {
            switch (_j.label) {
                case 0:
                    bytes = 0n;
                    _j.label = 1;
                case 1:
                    _j.trys.push([1, 17, , 18]);
                    expectedBytes = (_h = entry.sourceIdentity) === null || _h === void 0 ? void 0 : _h.size;
                    if (expectedBytes === undefined)
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Directory entry has no captured file state: ".concat(entry.path));
                    _j.label = 2;
                case 2:
                    _j.trys.push([2, 9, 10, 15]);
                    _a = true, _b = __asyncValues((0, readArtifactFileChunks_js_1.readArtifactFileChunks)(handle, {
                        // Include one extra byte so a growing file cannot make this read unbounded.
                        end: expectedBytes,
                        signal: signal,
                    }));
                    _j.label = 3;
                case 3: return [4 /*yield*/, __await(_b.next())];
                case 4:
                    if (!(_c = _j.sent(), _e = _c.done, !_e)) return [3 /*break*/, 8];
                    _g = _c.value;
                    _a = false;
                    chunk = _g;
                    abortIfNeeded(signal);
                    bytes += BigInt(chunk.length);
                    return [4 /*yield*/, __await(chunk)];
                case 5: return [4 /*yield*/, _j.sent()];
                case 6:
                    _j.sent();
                    _j.label = 7;
                case 7:
                    _a = true;
                    return [3 /*break*/, 3];
                case 8: return [3 /*break*/, 15];
                case 9:
                    e_2_1 = _j.sent();
                    e_2 = { error: e_2_1 };
                    return [3 /*break*/, 15];
                case 10:
                    _j.trys.push([10, , 13, 14]);
                    if (!(!_a && !_e && (_f = _b.return))) return [3 /*break*/, 12];
                    return [4 /*yield*/, __await(_f.call(_b))];
                case 11:
                    _j.sent();
                    _j.label = 12;
                case 12: return [3 /*break*/, 14];
                case 13:
                    if (e_2) throw e_2.error;
                    return [7 /*endfinally*/];
                case 14: return [7 /*endfinally*/];
                case 15:
                    abortIfNeeded(signal);
                    return [4 /*yield*/, __await(Promise.all([
                            handle.stat({ bigint: true }),
                            (0, promises_1.lstat)(entry.adapterKey, { bigint: true }),
                        ]))];
                case 16:
                    _d = _j.sent(), opened = _d[0], current = _d[1];
                    abortIfNeeded(signal);
                    if (!opened.isFile() ||
                        !current.isFile() ||
                        !(0, ArtifactReader_js_1.sameArtifactSourceIdentity)(entry.sourceIdentity, opened) ||
                        !(0, ArtifactReader_js_1.sameArtifactSourceIdentity)(entry.sourceIdentity, current) ||
                        bytes !== expectedBytes)
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Directory entry changed during read: ".concat(entry.path));
                    return [3 /*break*/, 18];
                case 17:
                    cause_6 = _j.sent();
                    if (cause_6 instanceof Error &&
                        "code" in cause_6 &&
                        ["ENOENT", "ENOTDIR", "ELOOP"].includes(String(cause_6.code)))
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Directory entry changed during read: ".concat(entry.path), { cause: cause_6 });
                    if (!(cause_6 instanceof ArtifactReader_js_1.ArtifactReaderFailure))
                        throw directoryIoFailure("validate read entry", entry.adapterKey, cause_6);
                    throw cause_6;
                case 18: return [2 /*return*/];
            }
        });
    });
};
var withDirectoryIoContext = function (operation, path, action) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_7;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, action()];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                cause_7 = _a.sent();
                throw directoryIoFailure(operation, path, cause_7);
            case 3: return [2 /*return*/];
        }
    });
}); };
var abortIfNeeded = function (signal) {
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        throw new ArtifactReader_js_1.ArtifactReaderFailure("cancelled", "Artifact traversal cancelled", { cause: signal.reason });
};
var assertContainedDirectory = function (root, directory, rootIdentity) { return __awaiter(void 0, void 0, void 0, function () {
    var canonical, fromRoot, metadata, currentRoot;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, promises_1.realpath)(directory)];
            case 1:
                canonical = _a.sent();
                fromRoot = (0, node_path_1.relative)(root, canonical);
                return [4 /*yield*/, (0, promises_1.lstat)(directory)];
            case 2:
                metadata = _a.sent();
                return [4 /*yield*/, (0, promises_1.lstat)(root, { bigint: true })];
            case 3:
                currentRoot = _a.sent();
                if (rootIdentity === undefined ||
                    currentRoot.dev !== rootIdentity.dev ||
                    currentRoot.ino !== rootIdentity.ino ||
                    metadata.isSymbolicLink() ||
                    !metadata.isDirectory() ||
                    fromRoot === ".." ||
                    fromRoot.startsWith("..".concat(node_path_1.sep)) ||
                    (0, node_path_1.isAbsolute)(fromRoot))
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Directory traversal escaped or changed its artifact root");
                return [2 /*return*/];
        }
    });
}); };
