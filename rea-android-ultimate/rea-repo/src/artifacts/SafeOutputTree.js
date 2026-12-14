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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var _SafeOutputTree_instances, _SafeOutputTree_registry, _SafeOutputTree_outputRoot, _SafeOutputTree_rootIdentity, _SafeOutputTree_nestedDirectories, _SafeOutputTree_unknownDirectories, _SafeOutputTree_ownedFiles, _SafeOutputTree_openFiles, _SafeOutputTree_openHandles, _SafeOutputTree_published, _SafeOutputTree_cleanup, _SafeOutputTree_prepareParent, _SafeOutputTree_assertLineage, _SafeOutputTree_assertOwnedDirectories, _SafeOutputTree_requireRootIdentity, _SafeOutputTree_assertWritable, _SafeOutputTree_trackHandle, _SafeOutputTree_closeHandle, _SafeOutputTree_closePendingHandles, _SafeOutputTree_closeFileHandle, _SafeOutputTree_admitPendingFiles;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SafeOutputTree = void 0;
var node_crypto_1 = require("node:crypto");
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var OwnedFileHandle_js_1 = require("../filesystem/OwnedFileHandle.js");
var StreamBytes_js_1 = require("./StreamBytes.js");
var ArtifactPaths_js_1 = require("./ArtifactPaths.js");
var callerPath_js_1 = require("../filesystem/callerPath.js");
var ArtifactReader_js_1 = require("./ArtifactReader.js");
var SafeOutputTreeCreationFailure_js_1 = require("./SafeOutputTreeCreationFailure.js");
var SafeOutputTreeReadback_js_1 = require("./SafeOutputTreeReadback.js");
var SafeOutputTreeCleanup_js_1 = require("./SafeOutputTreeCleanup.js");
var SafeOutputTreeIdentity_js_1 = require("./SafeOutputTreeIdentity.js");
/**
 * Materialize files in a tree created by this operation.
 *
 * Path identities are revalidated around operations, but Node has no portable
 * descriptor-relative traversal; a syscall-boundary pathname race remains.
 */
var SafeOutputTree = /** @class */ (function () {
    function SafeOutputTree(outputRoot, platform) {
        _SafeOutputTree_instances.add(this);
        this.platform = platform;
        _SafeOutputTree_registry.set(this, new ArtifactPaths_js_1.ArtifactPathRegistry());
        _SafeOutputTree_outputRoot.set(this, void 0);
        _SafeOutputTree_rootIdentity.set(this, void 0);
        _SafeOutputTree_nestedDirectories.set(this, new Map());
        _SafeOutputTree_unknownDirectories.set(this, new Set());
        _SafeOutputTree_ownedFiles.set(this, new Map());
        _SafeOutputTree_openFiles.set(this, new Map());
        _SafeOutputTree_openHandles.set(this, new Set());
        _SafeOutputTree_published.set(this, false);
        _SafeOutputTree_cleanup.set(this, {
            status: "not-required",
        });
        __classPrivateFieldSet(this, _SafeOutputTree_outputRoot, outputRoot, "f");
    }
    /**
     * Exclusively create the absent destination as this operation's owned tree.
     *
     * POSIX mode bits and directory `fchmod`/`fsync` have no Windows equivalent:
     * `mkdir` already applies the requested mode, so the redundant handle
     * `chmod` is skipped there to avoid an `EPERM` on the directory descriptor.
     */
    SafeOutputTree.create = function (outputRoot_1) {
        return __awaiter(this, arguments, void 0, function (outputRoot, platform) {
            var requested, name, parent, canonicalOutput, tree, rootIdentity, stagingHandle, _a, _b, _c, setup, cause_1, closeCause_1, cause_2;
            if (platform === void 0) { platform = process.platform; }
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        if (!(0, node_path_1.isAbsolute)(outputRoot))
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Extraction output root must be absolute");
                        requested = (0, callerPath_js_1.absoluteCallerPath)(outputRoot);
                        name = (0, node_path_1.basename)(requested);
                        if (name === "." || name === "..")
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Invalid extraction output root");
                        return [4 /*yield*/, (0, promises_1.realpath)((0, node_path_1.dirname)(requested)).catch(function (cause) {
                                throw new ArtifactReader_js_1.ArtifactReaderFailure("unavailable", "Extraction output parent is unavailable", { cause: cause });
                            })];
                    case 1:
                        parent = _d.sent();
                        canonicalOutput = (0, node_path_1.join)(parent, name);
                        return [4 /*yield*/, (0, promises_1.mkdir)(canonicalOutput, { mode: 448 }).catch(function (cause) {
                                if (isAlreadyExists(cause))
                                    throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Extraction output root already exists", { cause: cause });
                                throw cause;
                            })];
                    case 2:
                        _d.sent();
                        tree = new SafeOutputTree(canonicalOutput, platform);
                        _d.label = 3;
                    case 3:
                        _d.trys.push([3, 16, , 17]);
                        return [4 /*yield*/, (0, SafeOutputTreeIdentity_js_1.readDirectoryIdentity)(canonicalOutput)];
                    case 4:
                        rootIdentity = _d.sent();
                        __classPrivateFieldSet(tree, _SafeOutputTree_rootIdentity, rootIdentity, "f");
                        if (!(platform !== "win32")) return [3 /*break*/, 14];
                        _b = (_a = __classPrivateFieldGet(tree, _SafeOutputTree_instances, "m", _SafeOutputTree_trackHandle)).call;
                        _c = [tree];
                        return [4 /*yield*/, (0, promises_1.open)(canonicalOutput, node_fs_1.constants.O_RDONLY | node_fs_1.constants.O_DIRECTORY)];
                    case 5:
                        stagingHandle = _b.apply(_a, _c.concat([_d.sent()]));
                        setup = { kind: "ready" };
                        _d.label = 6;
                    case 6:
                        _d.trys.push([6, 9, , 10]);
                        return [4 /*yield*/, (0, SafeOutputTreeIdentity_js_1.assertHandleIdentity)(stagingHandle.handle, rootIdentity, canonicalOutput)];
                    case 7:
                        _d.sent();
                        return [4 /*yield*/, stagingHandle.handle.chmod(448)];
                    case 8:
                        _d.sent();
                        return [3 /*break*/, 10];
                    case 9:
                        cause_1 = _d.sent();
                        setup = { kind: "failed", cause: cause_1 };
                        return [3 /*break*/, 10];
                    case 10:
                        _d.trys.push([10, 12, , 13]);
                        return [4 /*yield*/, __classPrivateFieldGet(tree, _SafeOutputTree_instances, "m", _SafeOutputTree_closeHandle).call(tree, stagingHandle)];
                    case 11:
                        _d.sent();
                        return [3 /*break*/, 13];
                    case 12:
                        closeCause_1 = _d.sent();
                        if (setup.kind === "failed")
                            throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(setup.cause, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(closeCause_1, canonicalOutput));
                        throw closeCause_1;
                    case 13:
                        if (setup.kind === "failed")
                            throw setup.cause;
                        _d.label = 14;
                    case 14: return [4 /*yield*/, (0, SafeOutputTreeIdentity_js_1.assertPathIdentity)(canonicalOutput, rootIdentity)];
                    case 15:
                        _d.sent();
                        return [2 /*return*/, tree];
                    case 16:
                        cause_2 = _d.sent();
                        throw new SafeOutputTreeCreationFailure_js_1.SafeOutputTreeCreationFailure(cause_2, tree);
                    case 17: return [2 /*return*/];
                }
            });
        });
    };
    Object.defineProperty(SafeOutputTree.prototype, "outputRoot", {
        get: function () {
            return __classPrivateFieldGet(this, _SafeOutputTree_outputRoot, "f");
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(SafeOutputTree.prototype, "published", {
        /** The output was durably committed, even if descriptor cleanup later failed. */
        get: function () {
            return __classPrivateFieldGet(this, _SafeOutputTree_published, "f");
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(SafeOutputTree.prototype, "cleanup", {
        get: function () {
            return structuredClone(__classPrivateFieldGet(this, _SafeOutputTree_cleanup, "f"));
        },
        enumerable: false,
        configurable: true
    });
    /** Stream one regular file with exact byte and digest verification. */
    SafeOutputTree.prototype.write = function (relativePath, source, expected, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var path_1, lineage, parent_1, fileName, destination, handle, ownedHandle, fileIdentity, hash, bytes, raw, chunk, e_1_1, sha256, readbackHandle, _a, _b, _c, readback, cause_3;
            var _this = this;
            var _d, source_1, source_1_1;
            var _e, e_1, _f, _g;
            return __generator(this, function (_h) {
                switch (_h.label) {
                    case 0:
                        _h.trys.push([0, 28, , 29]);
                        __classPrivateFieldGet(this, _SafeOutputTree_instances, "m", _SafeOutputTree_assertWritable).call(this);
                        if (!Number.isSafeInteger(expected.bytes) || expected.bytes < 0)
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("format", "Invalid expected extraction size for ".concat(relativePath));
                        path_1 = normalizeDestinationPath(relativePath, this.platform);
                        __classPrivateFieldGet(this, _SafeOutputTree_registry, "f").add(path_1, "file");
                        return [4 /*yield*/, __classPrivateFieldGet(this, _SafeOutputTree_instances, "m", _SafeOutputTree_prepareParent).call(this, path_1)];
                    case 1:
                        lineage = _h.sent();
                        parent_1 = lineage.at(-1);
                        if (parent_1 === undefined)
                            throw (0, SafeOutputTreeIdentity_js_1.replacedDirectory)(__classPrivateFieldGet(this, _SafeOutputTree_outputRoot, "f"));
                        fileName = path_1.slice(path_1.lastIndexOf("/") + 1);
                        destination = (0, node_path_1.join)(parent_1.path, fileName);
                        return [4 /*yield*/, (0, promises_1.open)(destination, node_fs_1.constants.O_CREAT |
                                node_fs_1.constants.O_EXCL |
                                node_fs_1.constants.O_WRONLY |
                                node_fs_1.constants.O_NOFOLLOW, 384).catch(function (cause) { return __awaiter(_this, void 0, void 0, function () {
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0: return [4 /*yield*/, throwIfDestinationCaseCollision(parent_1.path, path_1, cause)];
                                        case 1:
                                            _a.sent();
                                            throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Could not exclusively create extraction path: ".concat(path_1), { cause: cause });
                                    }
                                });
                            }); })];
                    case 2:
                        handle = _h.sent();
                        ownedHandle = __classPrivateFieldGet(this, _SafeOutputTree_instances, "m", _SafeOutputTree_trackHandle).call(this, handle);
                        __classPrivateFieldGet(this, _SafeOutputTree_openFiles, "f").set(destination, ownedHandle);
                        return [4 /*yield*/, (0, SafeOutputTreeIdentity_js_1.readFileIdentity)(ownedHandle.handle, destination)];
                    case 3:
                        fileIdentity = _h.sent();
                        return [4 /*yield*/, (0, SafeOutputTreeIdentity_js_1.assertFilePathIdentity)(destination, fileIdentity)];
                    case 4:
                        _h.sent();
                        __classPrivateFieldGet(this, _SafeOutputTree_ownedFiles, "f").set(destination, fileIdentity);
                        hash = (0, node_crypto_1.createHash)("sha256");
                        bytes = 0;
                        return [4 /*yield*/, __classPrivateFieldGet(this, _SafeOutputTree_instances, "m", _SafeOutputTree_assertLineage).call(this, lineage)];
                    case 5:
                        _h.sent();
                        _h.label = 6;
                    case 6:
                        _h.trys.push([6, 12, 13, 18]);
                        _d = true, source_1 = __asyncValues(source);
                        _h.label = 7;
                    case 7: return [4 /*yield*/, source_1.next()];
                    case 8:
                        if (!(source_1_1 = _h.sent(), _e = source_1_1.done, !_e)) return [3 /*break*/, 11];
                        _g = source_1_1.value;
                        _d = false;
                        raw = _g;
                        abortIfNeeded(signal);
                        chunk = (0, StreamBytes_js_1.streamChunkToBuffer)(raw);
                        if (chunk.length > expected.bytes - bytes)
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Extracted content exceeds the inventoried size: ".concat(path_1));
                        bytes += chunk.length;
                        hash.update(chunk);
                        return [4 /*yield*/, writeAll(ownedHandle.handle, chunk)];
                    case 9:
                        _h.sent();
                        _h.label = 10;
                    case 10:
                        _d = true;
                        return [3 /*break*/, 7];
                    case 11: return [3 /*break*/, 18];
                    case 12:
                        e_1_1 = _h.sent();
                        e_1 = { error: e_1_1 };
                        return [3 /*break*/, 18];
                    case 13:
                        _h.trys.push([13, , 16, 17]);
                        if (!(!_d && !_e && (_f = source_1.return))) return [3 /*break*/, 15];
                        return [4 /*yield*/, _f.call(source_1)];
                    case 14:
                        _h.sent();
                        _h.label = 15;
                    case 15: return [3 /*break*/, 17];
                    case 16:
                        if (e_1) throw e_1.error;
                        return [7 /*endfinally*/];
                    case 17: return [7 /*endfinally*/];
                    case 18:
                        if (bytes !== expected.bytes)
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Extracted content size disagrees with inventory: ".concat(path_1));
                        sha256 = hash.digest("hex");
                        if (sha256 !== expected.sha256)
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Extracted content disagrees with inventory: ".concat(path_1));
                        return [4 /*yield*/, __classPrivateFieldGet(this, _SafeOutputTree_instances, "m", _SafeOutputTree_assertLineage).call(this, lineage)];
                    case 19:
                        _h.sent();
                        return [4 /*yield*/, (0, SafeOutputTreeIdentity_js_1.assertFilePathIdentity)(destination, fileIdentity)];
                    case 20:
                        _h.sent();
                        return [4 /*yield*/, ownedHandle.handle.sync()];
                    case 21:
                        _h.sent();
                        return [4 /*yield*/, __classPrivateFieldGet(this, _SafeOutputTree_instances, "m", _SafeOutputTree_closeFileHandle).call(this, destination, ownedHandle)];
                    case 22:
                        _h.sent();
                        _b = (_a = __classPrivateFieldGet(this, _SafeOutputTree_instances, "m", _SafeOutputTree_trackHandle)).call;
                        _c = [this];
                        return [4 /*yield*/, (0, promises_1.open)(destination, node_fs_1.constants.O_RDONLY | node_fs_1.constants.O_NOFOLLOW)];
                    case 23:
                        readbackHandle = _b.apply(_a, _c.concat([_h.sent()]));
                        return [4 /*yield*/, (0, SafeOutputTreeReadback_js_1.hashOutputFile)(readbackHandle, destination, fileIdentity, { maximum: bytes, signal: signal })];
                    case 24:
                        readback = _h.sent();
                        return [4 /*yield*/, __classPrivateFieldGet(this, _SafeOutputTree_instances, "m", _SafeOutputTree_closeHandle).call(this, readbackHandle)];
                    case 25:
                        _h.sent();
                        return [4 /*yield*/, __classPrivateFieldGet(this, _SafeOutputTree_instances, "m", _SafeOutputTree_assertLineage).call(this, lineage)];
                    case 26:
                        _h.sent();
                        return [4 /*yield*/, (0, SafeOutputTreeIdentity_js_1.assertFilePathIdentity)(destination, fileIdentity)];
                    case 27:
                        _h.sent();
                        if (readback.sha256 !== sha256 || readback.bytes !== bytes)
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Durable readback verification failed: ".concat(path_1));
                        return [2 /*return*/, { relativePath: path_1, sha256: sha256, bytesWritten: bytes }];
                    case 28:
                        cause_3 = _h.sent();
                        try {
                            source.destroy();
                        }
                        catch (_j) {
                            // Preserve the write refusal or failure as the caller-visible error.
                        }
                        throw cause_3;
                    case 29: return [2 /*return*/];
                }
            });
        });
    };
    /** Sync the owned output tree and prevent further writes through this instance. */
    SafeOutputTree.prototype.commit = function (signal) {
        return __awaiter(this, void 0, void 0, function () {
            var parent, _a, _b, _c, output, sync, _d, _e, _f, cause_4, closeResults, closeFailures, closeFailure, cleanup, primary;
            var _this = this;
            return __generator(this, function (_g) {
                switch (_g.label) {
                    case 0:
                        __classPrivateFieldGet(this, _SafeOutputTree_instances, "m", _SafeOutputTree_assertWritable).call(this);
                        abortIfNeeded(signal);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _SafeOutputTree_instances, "m", _SafeOutputTree_assertOwnedDirectories).call(this)];
                    case 1:
                        _g.sent();
                        abortIfNeeded(signal);
                        // Windows has no directory fsync; file contents are already synced in write().
                        if (this.platform === "win32") {
                            __classPrivateFieldSet(this, _SafeOutputTree_published, true, "f");
                            return [2 /*return*/];
                        }
                        _b = (_a = __classPrivateFieldGet(this, _SafeOutputTree_instances, "m", _SafeOutputTree_trackHandle)).call;
                        _c = [this];
                        return [4 /*yield*/, (0, promises_1.open)((0, node_path_1.dirname)(__classPrivateFieldGet(this, _SafeOutputTree_outputRoot, "f")), node_fs_1.constants.O_RDONLY | node_fs_1.constants.O_DIRECTORY)];
                    case 2:
                        parent = _b.apply(_a, _c.concat([_g.sent()]));
                        sync = { kind: "synced" };
                        _g.label = 3;
                    case 3:
                        _g.trys.push([3, 8, , 9]);
                        _e = (_d = __classPrivateFieldGet(this, _SafeOutputTree_instances, "m", _SafeOutputTree_trackHandle)).call;
                        _f = [this];
                        return [4 /*yield*/, (0, promises_1.open)(__classPrivateFieldGet(this, _SafeOutputTree_outputRoot, "f"), node_fs_1.constants.O_RDONLY | node_fs_1.constants.O_DIRECTORY)];
                    case 4:
                        output = _e.apply(_d, _f.concat([_g.sent()]));
                        return [4 /*yield*/, (0, SafeOutputTreeIdentity_js_1.assertHandleIdentity)(output.handle, __classPrivateFieldGet(this, _SafeOutputTree_instances, "m", _SafeOutputTree_requireRootIdentity).call(this), __classPrivateFieldGet(this, _SafeOutputTree_outputRoot, "f"))];
                    case 5:
                        _g.sent();
                        return [4 /*yield*/, output.handle.sync()];
                    case 6:
                        _g.sent();
                        return [4 /*yield*/, parent.handle.sync()];
                    case 7:
                        _g.sent();
                        abortIfNeeded(signal);
                        __classPrivateFieldSet(this, _SafeOutputTree_published, true, "f");
                        return [3 /*break*/, 9];
                    case 8:
                        cause_4 = _g.sent();
                        sync = { kind: "failed", cause: cause_4 };
                        return [3 /*break*/, 9];
                    case 9: return [4 /*yield*/, Promise.allSettled([parent, output]
                            .filter(isDefined)
                            .map(function (handle) { return __classPrivateFieldGet(_this, _SafeOutputTree_instances, "m", _SafeOutputTree_closeHandle).call(_this, handle); }))];
                    case 10:
                        closeResults = _g.sent();
                        closeFailures = closeResults
                            .filter(isRejected)
                            .map(function (_a) {
                            var reason = _a.reason;
                            return reason;
                        });
                        if (closeFailures.length > 0) {
                            closeFailure = new AggregateError(closeFailures, "Extraction output directory handles could not be closed");
                            cleanup = ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(closeFailure, __classPrivateFieldGet(this, _SafeOutputTree_outputRoot, "f"));
                            if (sync.kind === "failed") {
                                primary = isCancellationFailure(sync.cause)
                                    ? sync.cause
                                    : new ArtifactReader_js_1.ArtifactReaderFailure("path", "Could not durably sync extraction output", { cause: sync.cause });
                                throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(primary, cleanup);
                            }
                            throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(closeFailure, cleanup);
                        }
                        if (sync.kind === "failed") {
                            if (isCancellationFailure(sync.cause))
                                throw sync.cause;
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Could not durably sync extraction output", { cause: sync.cause });
                        }
                        return [2 /*return*/];
                }
            });
        });
    };
    /** Remove only this operation's unsealed tree and verify absence. */
    SafeOutputTree.prototype.rollback = function () {
        return __awaiter(this, void 0, void 0, function () {
            var removalFailure, cause_5, absent, _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (!__classPrivateFieldGet(this, _SafeOutputTree_published, "f")) return [3 /*break*/, 2];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _SafeOutputTree_instances, "m", _SafeOutputTree_closePendingHandles).call(this)];
                    case 1:
                        _b.sent();
                        return [2 /*return*/, structuredClone(__classPrivateFieldGet(this, _SafeOutputTree_cleanup, "f"))];
                    case 2:
                        if (__classPrivateFieldGet(this, _SafeOutputTree_cleanup, "f").status === "complete")
                            return [2 /*return*/, structuredClone(__classPrivateFieldGet(this, _SafeOutputTree_cleanup, "f"))];
                        __classPrivateFieldSet(this, _SafeOutputTree_cleanup, {
                            status: "incomplete",
                            residualPaths: [(0, node_path_1.basename)(__classPrivateFieldGet(this, _SafeOutputTree_outputRoot, "f"))],
                        }, "f");
                        _b.label = 3;
                    case 3:
                        _b.trys.push([3, 8, , 9]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _SafeOutputTree_instances, "m", _SafeOutputTree_admitPendingFiles).call(this)];
                    case 4:
                        _b.sent();
                        return [4 /*yield*/, __classPrivateFieldGet(this, _SafeOutputTree_instances, "m", _SafeOutputTree_closePendingHandles).call(this)];
                    case 5:
                        _b.sent();
                        return [4 /*yield*/, __classPrivateFieldGet(this, _SafeOutputTree_instances, "m", _SafeOutputTree_assertOwnedDirectories).call(this)];
                    case 6:
                        _b.sent();
                        return [4 /*yield*/, (0, SafeOutputTreeCleanup_js_1.removeOwnedTree)({
                                outputRoot: __classPrivateFieldGet(this, _SafeOutputTree_outputRoot, "f"),
                                rootIdentity: __classPrivateFieldGet(this, _SafeOutputTree_instances, "m", _SafeOutputTree_requireRootIdentity).call(this),
                                directories: __classPrivateFieldGet(this, _SafeOutputTree_nestedDirectories, "f"),
                                files: __classPrivateFieldGet(this, _SafeOutputTree_ownedFiles, "f"),
                            })];
                    case 7:
                        _b.sent();
                        return [3 /*break*/, 9];
                    case 8:
                        cause_5 = _b.sent();
                        removalFailure = cause_5;
                        return [3 /*break*/, 9];
                    case 9:
                        _a = removalFailure === undefined;
                        if (!_a) return [3 /*break*/, 11];
                        return [4 /*yield*/, (0, SafeOutputTreeIdentity_js_1.isAbsent)(__classPrivateFieldGet(this, _SafeOutputTree_outputRoot, "f"))];
                    case 10:
                        _a = (_b.sent());
                        _b.label = 11;
                    case 11:
                        absent = _a;
                        __classPrivateFieldSet(this, _SafeOutputTree_cleanup, absent
                            ? { status: "complete", residualPaths: [] }
                            : {
                                status: "incomplete",
                                residualPaths: [(0, node_path_1.basename)(__classPrivateFieldGet(this, _SafeOutputTree_outputRoot, "f"))],
                            }, "f");
                        if (!absent)
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Extraction output cleanup could not be verified".concat(removalFailure === undefined ? "" : ": ".concat(removalFailure instanceof Error ? removalFailure.message : String(removalFailure))), {
                                cause: removalFailure,
                                cleanup: {
                                    reason: removalFailure instanceof Error
                                        ? removalFailure.message
                                        : "Extraction output root remains after rollback",
                                    resources: [__classPrivateFieldGet(this, _SafeOutputTree_outputRoot, "f")],
                                },
                            });
                        return [2 /*return*/, structuredClone(__classPrivateFieldGet(this, _SafeOutputTree_cleanup, "f"))];
                }
            });
        });
    };
    return SafeOutputTree;
}());
exports.SafeOutputTree = SafeOutputTree;
_SafeOutputTree_registry = new WeakMap(), _SafeOutputTree_outputRoot = new WeakMap(), _SafeOutputTree_rootIdentity = new WeakMap(), _SafeOutputTree_nestedDirectories = new WeakMap(), _SafeOutputTree_unknownDirectories = new WeakMap(), _SafeOutputTree_ownedFiles = new WeakMap(), _SafeOutputTree_openFiles = new WeakMap(), _SafeOutputTree_openHandles = new WeakMap(), _SafeOutputTree_published = new WeakMap(), _SafeOutputTree_cleanup = new WeakMap(), _SafeOutputTree_instances = new WeakSet(), _SafeOutputTree_prepareParent = function _SafeOutputTree_prepareParent(relativePath) {
    return __awaiter(this, void 0, void 0, function () {
        var parts, current, logicalParent, lineage, _loop_1, this_1, _i, parts_1, part;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    parts = relativePath.split("/");
                    if (parts.pop() === undefined)
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Invalid extraction path");
                    current = __classPrivateFieldGet(this, _SafeOutputTree_outputRoot, "f");
                    logicalParent = "";
                    lineage = [
                        { path: __classPrivateFieldGet(this, _SafeOutputTree_outputRoot, "f"), identity: __classPrivateFieldGet(this, _SafeOutputTree_instances, "m", _SafeOutputTree_requireRootIdentity).call(this) },
                    ];
                    if (!(parts.length === 0)) return [3 /*break*/, 2];
                    return [4 /*yield*/, (0, SafeOutputTreeIdentity_js_1.assertPathIdentity)(__classPrivateFieldGet(this, _SafeOutputTree_outputRoot, "f"), __classPrivateFieldGet(this, _SafeOutputTree_instances, "m", _SafeOutputTree_requireRootIdentity).call(this))];
                case 1:
                    _a.sent();
                    _a.label = 2;
                case 2:
                    _loop_1 = function (part) {
                        var parent_2, logicalPath, created, identity_1, identity_2, cause_6, identity;
                        return __generator(this, function (_b) {
                            switch (_b.label) {
                                case 0:
                                    parent_2 = lineage.at(-1);
                                    if (parent_2 === undefined)
                                        throw (0, SafeOutputTreeIdentity_js_1.replacedDirectory)(__classPrivateFieldGet(this_1, _SafeOutputTree_outputRoot, "f"));
                                    logicalPath = logicalParent.length === 0 ? part : "".concat(logicalParent, "/").concat(part);
                                    current = (0, node_path_1.join)(current, part);
                                    return [4 /*yield*/, (0, SafeOutputTreeIdentity_js_1.assertPathIdentity)(parent_2.path, parent_2.identity)];
                                case 1:
                                    _b.sent();
                                    created = true;
                                    return [4 /*yield*/, (0, promises_1.mkdir)(current, { mode: 448 }).catch(function (cause) {
                                            if (!isAlreadyExists(cause))
                                                throw cause;
                                            created = false;
                                        })];
                                case 2:
                                    _b.sent();
                                    if (!!created) return [3 /*break*/, 5];
                                    return [4 /*yield*/, throwIfDestinationCaseCollision(parent_2.path, logicalPath)];
                                case 3:
                                    _b.sent();
                                    identity_1 = __classPrivateFieldGet(this_1, _SafeOutputTree_nestedDirectories, "f").get(current);
                                    if (identity_1 === undefined)
                                        throw (0, SafeOutputTreeIdentity_js_1.replacedDirectory)(current);
                                    return [4 /*yield*/, (0, SafeOutputTreeIdentity_js_1.assertPathIdentity)(current, identity_1)];
                                case 4:
                                    _b.sent();
                                    return [3 /*break*/, 8];
                                case 5:
                                    _b.trys.push([5, 7, , 8]);
                                    return [4 /*yield*/, (0, SafeOutputTreeIdentity_js_1.readDirectoryIdentity)(current)];
                                case 6:
                                    identity_2 = _b.sent();
                                    __classPrivateFieldGet(this_1, _SafeOutputTree_nestedDirectories, "f").set(current, identity_2);
                                    return [3 /*break*/, 8];
                                case 7:
                                    cause_6 = _b.sent();
                                    __classPrivateFieldGet(this_1, _SafeOutputTree_unknownDirectories, "f").add(current);
                                    throw cause_6;
                                case 8: return [4 /*yield*/, (0, SafeOutputTreeIdentity_js_1.assertPathIdentity)(parent_2.path, parent_2.identity)];
                                case 9:
                                    _b.sent();
                                    identity = __classPrivateFieldGet(this_1, _SafeOutputTree_nestedDirectories, "f").get(current);
                                    if (identity === undefined)
                                        throw (0, SafeOutputTreeIdentity_js_1.replacedDirectory)(current);
                                    return [4 /*yield*/, (0, SafeOutputTreeIdentity_js_1.assertPathIdentity)(current, identity)];
                                case 10:
                                    _b.sent();
                                    lineage.push({ path: current, identity: identity });
                                    logicalParent = logicalPath;
                                    return [2 /*return*/];
                            }
                        });
                    };
                    this_1 = this;
                    _i = 0, parts_1 = parts;
                    _a.label = 3;
                case 3:
                    if (!(_i < parts_1.length)) return [3 /*break*/, 6];
                    part = parts_1[_i];
                    return [5 /*yield**/, _loop_1(part)];
                case 4:
                    _a.sent();
                    _a.label = 5;
                case 5:
                    _i++;
                    return [3 /*break*/, 3];
                case 6: return [2 /*return*/, lineage];
            }
        });
    });
}, _SafeOutputTree_assertLineage = function _SafeOutputTree_assertLineage(lineage) {
    return __awaiter(this, void 0, void 0, function () {
        var _i, lineage_1, _a, path, identity;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _i = 0, lineage_1 = lineage;
                    _b.label = 1;
                case 1:
                    if (!(_i < lineage_1.length)) return [3 /*break*/, 4];
                    _a = lineage_1[_i], path = _a.path, identity = _a.identity;
                    return [4 /*yield*/, (0, SafeOutputTreeIdentity_js_1.assertPathIdentity)(path, identity)];
                case 2:
                    _b.sent();
                    _b.label = 3;
                case 3:
                    _i++;
                    return [3 /*break*/, 1];
                case 4: return [2 /*return*/];
            }
        });
    });
}, _SafeOutputTree_assertOwnedDirectories = function _SafeOutputTree_assertOwnedDirectories() {
    return __awaiter(this, void 0, void 0, function () {
        var rootIdentity, _i, _a, _b, path, identity;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    rootIdentity = __classPrivateFieldGet(this, _SafeOutputTree_instances, "m", _SafeOutputTree_requireRootIdentity).call(this);
                    return [4 /*yield*/, (0, SafeOutputTreeIdentity_js_1.assertPathIdentity)(__classPrivateFieldGet(this, _SafeOutputTree_outputRoot, "f"), rootIdentity)];
                case 1:
                    _c.sent();
                    _i = 0, _a = __classPrivateFieldGet(this, _SafeOutputTree_nestedDirectories, "f");
                    _c.label = 2;
                case 2:
                    if (!(_i < _a.length)) return [3 /*break*/, 5];
                    _b = _a[_i], path = _b[0], identity = _b[1];
                    return [4 /*yield*/, (0, SafeOutputTreeIdentity_js_1.assertPathIdentity)(path, identity)];
                case 3:
                    _c.sent();
                    _c.label = 4;
                case 4:
                    _i++;
                    return [3 /*break*/, 2];
                case 5:
                    if (__classPrivateFieldGet(this, _SafeOutputTree_unknownDirectories, "f").size > 0)
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Extraction directory ownership is unknown: ".concat(__spreadArray([], __classPrivateFieldGet(this, _SafeOutputTree_unknownDirectories, "f"), true).join(", ")));
                    return [2 /*return*/];
            }
        });
    });
}, _SafeOutputTree_requireRootIdentity = function _SafeOutputTree_requireRootIdentity() {
    if (__classPrivateFieldGet(this, _SafeOutputTree_rootIdentity, "f") === undefined)
        throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Extraction output root identity is unknown: ".concat(__classPrivateFieldGet(this, _SafeOutputTree_outputRoot, "f")));
    return __classPrivateFieldGet(this, _SafeOutputTree_rootIdentity, "f");
}, _SafeOutputTree_assertWritable = function _SafeOutputTree_assertWritable() {
    if (__classPrivateFieldGet(this, _SafeOutputTree_published, "f"))
        throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Extraction tree is already committed");
    if (__classPrivateFieldGet(this, _SafeOutputTree_cleanup, "f").status !== "not-required")
        throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Extraction tree cleanup has already started");
}, _SafeOutputTree_trackHandle = function _SafeOutputTree_trackHandle(handle) {
    var owner = new OwnedFileHandle_js_1.OwnedFileHandle(handle);
    __classPrivateFieldGet(this, _SafeOutputTree_openHandles, "f").add(owner);
    return owner;
}, _SafeOutputTree_closeHandle = function _SafeOutputTree_closeHandle(owner) {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, owner.close()];
                case 1:
                    _a.sent();
                    __classPrivateFieldGet(this, _SafeOutputTree_openHandles, "f").delete(owner);
                    return [2 /*return*/];
            }
        });
    });
}, _SafeOutputTree_closePendingHandles = function _SafeOutputTree_closePendingHandles() {
    return __awaiter(this, void 0, void 0, function () {
        var failures, _i, _a, owner, cause_7;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    failures = [];
                    _i = 0, _a = __classPrivateFieldGet(this, _SafeOutputTree_openHandles, "f");
                    _b.label = 1;
                case 1:
                    if (!(_i < _a.length)) return [3 /*break*/, 6];
                    owner = _a[_i];
                    _b.label = 2;
                case 2:
                    _b.trys.push([2, 4, , 5]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _SafeOutputTree_instances, "m", _SafeOutputTree_closeHandle).call(this, owner)];
                case 3:
                    _b.sent();
                    return [3 /*break*/, 5];
                case 4:
                    cause_7 = _b.sent();
                    failures.push(cause_7);
                    return [3 /*break*/, 5];
                case 5:
                    _i++;
                    return [3 /*break*/, 1];
                case 6:
                    if (failures.length > 0)
                        throw new AggregateError(failures, "Output tree handles remain open");
                    return [2 /*return*/];
            }
        });
    });
}, _SafeOutputTree_closeFileHandle = function _SafeOutputTree_closeFileHandle(path, owner) {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _SafeOutputTree_instances, "m", _SafeOutputTree_closeHandle).call(this, owner)];
                case 1:
                    _a.sent();
                    __classPrivateFieldGet(this, _SafeOutputTree_openFiles, "f").delete(path);
                    return [2 /*return*/];
            }
        });
    });
}, _SafeOutputTree_admitPendingFiles = function _SafeOutputTree_admitPendingFiles() {
    return __awaiter(this, void 0, void 0, function () {
        var _i, _a, _b, path, owner, identity;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    _i = 0, _a = __classPrivateFieldGet(this, _SafeOutputTree_openFiles, "f");
                    _c.label = 1;
                case 1:
                    if (!(_i < _a.length)) return [3 /*break*/, 5];
                    _b = _a[_i], path = _b[0], owner = _b[1];
                    identity = __classPrivateFieldGet(this, _SafeOutputTree_ownedFiles, "f").get(path);
                    if (!(identity === undefined)) return [3 /*break*/, 4];
                    return [4 /*yield*/, (0, SafeOutputTreeIdentity_js_1.readFileIdentity)(owner.handle, path)];
                case 2:
                    identity = _c.sent();
                    return [4 /*yield*/, (0, SafeOutputTreeIdentity_js_1.assertFilePathIdentity)(path, identity)];
                case 3:
                    _c.sent();
                    __classPrivateFieldGet(this, _SafeOutputTree_ownedFiles, "f").set(path, identity);
                    _c.label = 4;
                case 4:
                    _i++;
                    return [3 /*break*/, 1];
                case 5: return [2 /*return*/];
            }
        });
    });
};
var isDefined = function (value) { return value !== undefined; };
var isRejected = function (result) { return result.status === "rejected"; };
var writeAll = function (handle, chunk) { return __awaiter(void 0, void 0, void 0, function () {
    var offset, bytesWritten;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                offset = 0;
                _a.label = 1;
            case 1:
                if (!(offset < chunk.length)) return [3 /*break*/, 3];
                return [4 /*yield*/, handle.write(chunk, offset, chunk.length - offset)];
            case 2:
                bytesWritten = (_a.sent()).bytesWritten;
                if (bytesWritten === 0)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("unavailable", "Extraction output stopped accepting bytes");
                offset += bytesWritten;
                return [3 /*break*/, 1];
            case 3: return [2 /*return*/];
        }
    });
}); };
var normalizeDestinationPath = function (relativePath, platform) {
    var path = (0, ArtifactPaths_js_1.normalizeArtifactPath)(relativePath);
    if (platform === "win32" && path.includes("\\"))
        throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Windows destination cannot materialize artifact path: ".concat(JSON.stringify(path), "; backslashes denote path separators."));
    if (platform === "win32" && path.includes(":"))
        throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Windows destination cannot materialize artifact path as a regular file: ".concat(path, "; ':' denotes alternate data stream syntax."));
    if (platform === "win32" && /[\u0001-\u001f]/u.test(path))
        throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Windows destination cannot materialize artifact path: ".concat(JSON.stringify(path), "; Windows names cannot contain U+0001-U+001F."));
    return path;
};
var abortIfNeeded = function (signal) {
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        throw new ArtifactReader_js_1.ArtifactReaderFailure("cancelled", "Artifact extraction cancelled", { cause: signal.reason });
};
var isCancellationFailure = function (cause) {
    return cause instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause.reason === "cancelled";
};
var isAlreadyExists = function (cause) {
    return cause instanceof Error && "code" in cause && cause.code === "EEXIST";
};
/** Fail when this directory already holds another spelling of the requested segment. */
var throwIfDestinationCaseCollision = function (parentDirectory, logicalPath, cause) { return __awaiter(void 0, void 0, void 0, function () {
    var names, message;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, promises_1.readdir)(parentDirectory).catch(function () { return undefined; })];
            case 1:
                names = _a.sent();
                if (names === undefined)
                    return [2 /*return*/];
                message = (0, ArtifactPaths_js_1.destinationCaseCollisionMessage)(logicalPath, names);
                if (message === undefined)
                    return [2 /*return*/];
                throw new ArtifactReader_js_1.ArtifactReaderFailure("path", message, cause === undefined ? undefined : { cause: cause });
        }
    });
}); };
