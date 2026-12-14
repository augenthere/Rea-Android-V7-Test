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
exports.snapshotRoots = exports.hashFile = void 0;
var node_crypto_1 = require("node:crypto");
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var hasSameIdentity = function (before, after, expected) {
    return before.dev === after.dev &&
        before.ino === after.ino &&
        (expected === "directory" ? after.isDirectory() : after.isSymbolicLink());
};
var hasSameFileState = function (before, after) {
    return before.dev === after.dev &&
        before.ino === after.ino &&
        before.isFile() &&
        after.isFile() &&
        before.mode === after.mode &&
        before.size === after.size &&
        before.mtimeMs === after.mtimeMs &&
        before.ctimeMs === after.ctimeMs;
};
var fileUnavailableSystemCode = function (cause) {
    if (!(cause instanceof Error) || !("code" in cause))
        return undefined;
    var code = cause.code;
    return typeof code === "string" &&
        [
            "EACCES",
            "EISDIR",
            "ELOOP",
            "ENOTDIR",
            "ENOENT",
            "EPERM",
            "ESTALE",
        ].includes(code)
        ? code
        : undefined;
};
var lstatIfPresent = function (path_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([path_1], args_1, true), void 0, function (path, previouslyObservedRoot, signal) {
        var stats, cause_1;
        if (previouslyObservedRoot === void 0) { previouslyObservedRoot = false; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, (0, promises_1.lstat)(path)];
                case 2:
                    stats = _a.sent();
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    return [2 /*return*/, stats];
                case 3:
                    cause_1 = _a.sent();
                    if (cause_1 instanceof Error &&
                        "code" in cause_1 &&
                        (cause_1.code === "ENOENT" ||
                            (previouslyObservedRoot && cause_1.code === "ENOTDIR"))) {
                        signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                        return [2 /*return*/, undefined];
                    }
                    throw cause_1;
                case 4: return [2 /*return*/];
            }
        });
    });
};
/** Hash a file only when its opened descriptor still matches the captured path state. */
var hashFile = function (path, expected, maxBytes, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var noFollowAvailable, handle, cause_2, systemCode, named, stats, hash, buffer, position, bytesRead, after, unchanged, namedAfter, cause_3, systemCode;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                noFollowAvailable = typeof node_fs_1.constants.O_NOFOLLOW === "number" && node_fs_1.constants.O_NOFOLLOW !== 0;
                _b.label = 1;
            case 1:
                _b.trys.push([1, 3, , 4]);
                return [4 /*yield*/, (0, promises_1.open)(path, node_fs_1.constants.O_RDONLY |
                        (noFollowAvailable ? node_fs_1.constants.O_NOFOLLOW : 0) |
                        ((_a = node_fs_1.constants.O_NONBLOCK) !== null && _a !== void 0 ? _a : 0))];
            case 2:
                handle = _b.sent();
                return [3 /*break*/, 4];
            case 3:
                cause_2 = _b.sent();
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                systemCode = fileUnavailableSystemCode(cause_2);
                if (systemCode === undefined)
                    throw cause_2;
                return [2 /*return*/, {
                        state: "omitted",
                        reason: "file_unavailable",
                        system_code: systemCode,
                    }];
            case 4:
                _b.trys.push([4, 14, 15, 17]);
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                if (!!noFollowAvailable) return [3 /*break*/, 6];
                return [4 /*yield*/, (0, promises_1.lstat)(path)];
            case 5:
                named = _b.sent();
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                if (!hasSameFileState(expected, named))
                    return [2 /*return*/, {
                            state: "omitted",
                            reason: "file_changed_or_short_read",
                            system_code: null,
                        }];
                _b.label = 6;
            case 6: return [4 /*yield*/, handle.stat()];
            case 7:
                stats = _b.sent();
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                if (!hasSameFileState(expected, stats) || stats.size > maxBytes)
                    return [2 /*return*/, {
                            state: "omitted",
                            reason: "file_changed_or_short_read",
                            system_code: null,
                        }];
                hash = (0, node_crypto_1.createHash)("sha256");
                buffer = Buffer.allocUnsafe(Math.min(64 * 1024, maxBytes));
                position = 0;
                _b.label = 8;
            case 8:
                if (!(position < stats.size)) return [3 /*break*/, 10];
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                return [4 /*yield*/, handle.read(buffer, 0, Math.min(buffer.length, stats.size - position), position)];
            case 9:
                bytesRead = (_b.sent()).bytesRead;
                if (bytesRead === 0)
                    return [2 /*return*/, {
                            state: "omitted",
                            reason: "file_changed_or_short_read",
                            system_code: null,
                        }];
                hash.update(buffer.subarray(0, bytesRead));
                position += bytesRead;
                return [3 /*break*/, 8];
            case 10: return [4 /*yield*/, handle.stat()];
            case 11:
                after = _b.sent();
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                unchanged = hasSameFileState(stats, after);
                if (!(unchanged && !noFollowAvailable)) return [3 /*break*/, 13];
                return [4 /*yield*/, (0, promises_1.lstat)(path)];
            case 12:
                namedAfter = _b.sent();
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                unchanged = hasSameFileState(after, namedAfter);
                _b.label = 13;
            case 13:
                if (!unchanged)
                    return [2 /*return*/, {
                            state: "omitted",
                            reason: "file_changed_or_short_read",
                            system_code: null,
                        }];
                return [2 /*return*/, { state: "hashed", sha256: hash.digest("hex") }];
            case 14:
                cause_3 = _b.sent();
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                systemCode = fileUnavailableSystemCode(cause_3);
                if (systemCode === undefined)
                    throw cause_3;
                return [2 /*return*/, {
                        state: "omitted",
                        reason: "file_unavailable",
                        system_code: systemCode,
                    }];
            case 15: return [4 /*yield*/, handle.close()];
            case 16:
                _b.sent();
                return [7 /*endfinally*/];
            case 17: return [2 /*return*/];
        }
    });
}); };
exports.hashFile = hashFile;
/** Capture bounded, root-aliased filesystem state without following symlinks. */
var snapshotRoots = function (scenario, signal, previous) { return __awaiter(void 0, void 0, void 0, function () {
    var previousPaths, entries, completeRoots, remainingBytes, pendingNames, truncated, enumerationReasons, enumerationOmissions, hashOmissions, visit, _i, _a, _b, index, root, alias;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                previousPaths = new Set(previous === null || previous === void 0 ? void 0 : previous.files.map(function (_a) {
                    var path = _a.path;
                    return path;
                }));
                entries = [];
                completeRoots = [];
                remainingBytes = scenario.limits.file_bytes;
                pendingNames = 0;
                truncated = false;
                enumerationReasons = new Set();
                enumerationOmissions = [];
                hashOmissions = [];
                visit = function (root, rootAlias, path, depth) { return __awaiter(void 0, void 0, void 0, function () {
                    var stats, relativePath, target, afterRead_1, sha256, omission, outcome, type, children, complete, remainingEntries, directory, cause_4, systemCode, _a, directory_1, directory_1_1, child, e_1_1, afterRead, child;
                    var _b, e_1, _c, _d;
                    return __generator(this, function (_e) {
                        switch (_e.label) {
                            case 0:
                                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                                if (entries.length >= scenario.limits.files ||
                                    depth > scenario.limits.filesystem_depth) {
                                    truncated = true;
                                    if (entries.length >= scenario.limits.files)
                                        enumerationReasons.add("files_limit");
                                    if (depth > scenario.limits.filesystem_depth)
                                        enumerationReasons.add("depth_limit");
                                    return [2 /*return*/, false];
                                }
                                return [4 /*yield*/, lstatIfPresent(path, previousPaths.has("".concat(rootAlias, ":.")), signal)];
                            case 1:
                                stats = _e.sent();
                                if (stats === undefined)
                                    return [2 /*return*/, true];
                                relativePath = (0, node_path_1.relative)(root, path) || ".";
                                if (!stats.isSymbolicLink()) return [3 /*break*/, 4];
                                return [4 /*yield*/, (0, promises_1.readlink)(path)];
                            case 2:
                                target = _e.sent();
                                return [4 /*yield*/, (0, promises_1.lstat)(path)];
                            case 3:
                                afterRead_1 = _e.sent();
                                if (!hasSameIdentity(stats, afterRead_1, "symlink")) {
                                    truncated = true;
                                    enumerationReasons.add("identity_changed");
                                    return [2 /*return*/, false];
                                }
                                entries.push({
                                    path: "".concat(rootAlias, ":").concat(relativePath),
                                    type: "symlink",
                                    mode: stats.mode,
                                    size: stats.size,
                                    sha256: null,
                                    symlink_target: target,
                                });
                                return [2 /*return*/, true];
                            case 4:
                                if (!stats.isFile()) return [3 /*break*/, 8];
                                sha256 = null;
                                omission = void 0;
                                if (!(remainingBytes < stats.size)) return [3 /*break*/, 5];
                                omission = {
                                    path: "".concat(rootAlias, ":").concat(relativePath),
                                    size_bytes: stats.size,
                                    remaining_budget_bytes: remainingBytes,
                                    reason: "file_bytes_budget",
                                    system_code: null,
                                };
                                return [3 /*break*/, 7];
                            case 5: return [4 /*yield*/, (0, exports.hashFile)(path, stats, remainingBytes, signal)];
                            case 6:
                                outcome = _e.sent();
                                if (outcome.state === "hashed") {
                                    sha256 = outcome.sha256;
                                    remainingBytes -= stats.size;
                                }
                                else {
                                    omission = {
                                        path: "".concat(rootAlias, ":").concat(relativePath),
                                        size_bytes: stats.size,
                                        remaining_budget_bytes: remainingBytes,
                                        reason: outcome.reason,
                                        system_code: outcome.system_code,
                                    };
                                }
                                _e.label = 7;
                            case 7:
                                if (omission !== undefined) {
                                    truncated = true;
                                    hashOmissions.push(omission);
                                }
                                entries.push({
                                    path: "".concat(rootAlias, ":").concat(relativePath),
                                    type: "file",
                                    mode: stats.mode,
                                    size: stats.size,
                                    sha256: sha256,
                                    symlink_target: null,
                                });
                                return [2 /*return*/, true];
                            case 8:
                                type = stats.isDirectory() ? "directory" : "other";
                                entries.push({
                                    path: "".concat(rootAlias, ":").concat(relativePath),
                                    type: type,
                                    mode: stats.mode,
                                    size: stats.size,
                                    sha256: null,
                                    symlink_target: null,
                                });
                                if (type !== "directory")
                                    return [2 /*return*/, true];
                                children = [];
                                complete = true;
                                remainingEntries = scenario.limits.files - entries.length - pendingNames;
                                _e.label = 9;
                            case 9:
                                _e.trys.push([9, 11, , 12]);
                                return [4 /*yield*/, (0, promises_1.opendir)(path)];
                            case 10:
                                directory = _e.sent();
                                return [3 /*break*/, 12];
                            case 11:
                                cause_4 = _e.sent();
                                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                                systemCode = fileUnavailableSystemCode(cause_4);
                                if (systemCode === undefined)
                                    throw cause_4;
                                truncated = true;
                                complete = false;
                                enumerationReasons.add("directory_unavailable");
                                enumerationOmissions.push({
                                    path: "".concat(rootAlias, ":").concat(relativePath),
                                    reason: "directory_unavailable",
                                    system_code: systemCode,
                                });
                                return [2 /*return*/, false];
                            case 12:
                                _e.trys.push([12, 17, 18, 23]);
                                _a = true, directory_1 = __asyncValues(directory);
                                _e.label = 13;
                            case 13: return [4 /*yield*/, directory_1.next()];
                            case 14:
                                if (!(directory_1_1 = _e.sent(), _b = directory_1_1.done, !_b)) return [3 /*break*/, 16];
                                _d = directory_1_1.value;
                                _a = false;
                                child = _d;
                                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                                if (children.length >= remainingEntries ||
                                    depth >= scenario.limits.filesystem_depth) {
                                    truncated = true;
                                    complete = false;
                                    if (children.length >= remainingEntries)
                                        enumerationReasons.add("files_limit");
                                    if (depth >= scenario.limits.filesystem_depth)
                                        enumerationReasons.add("depth_limit");
                                    return [3 /*break*/, 16];
                                }
                                children.push(child.name);
                                pendingNames += 1;
                                _e.label = 15;
                            case 15:
                                _a = true;
                                return [3 /*break*/, 13];
                            case 16: return [3 /*break*/, 23];
                            case 17:
                                e_1_1 = _e.sent();
                                e_1 = { error: e_1_1 };
                                return [3 /*break*/, 23];
                            case 18:
                                _e.trys.push([18, , 21, 22]);
                                if (!(!_a && !_b && (_c = directory_1.return))) return [3 /*break*/, 20];
                                return [4 /*yield*/, _c.call(directory_1)];
                            case 19:
                                _e.sent();
                                _e.label = 20;
                            case 20: return [3 /*break*/, 22];
                            case 21:
                                if (e_1) throw e_1.error;
                                return [7 /*endfinally*/];
                            case 22: return [7 /*endfinally*/];
                            case 23: return [4 /*yield*/, (0, promises_1.lstat)(path)];
                            case 24:
                                afterRead = _e.sent();
                                if (!hasSameIdentity(stats, afterRead, "directory")) {
                                    pendingNames -= children.length;
                                    truncated = true;
                                    enumerationReasons.add("identity_changed");
                                    return [2 /*return*/, false];
                                }
                                children.sort().reverse();
                                _e.label = 25;
                            case 25:
                                if (!(children.length > 0)) return [3 /*break*/, 27];
                                child = children.pop();
                                if (child === undefined)
                                    return [3 /*break*/, 27];
                                pendingNames -= 1;
                                return [4 /*yield*/, visit(root, rootAlias, (0, node_path_1.join)(path, child), depth + 1)];
                            case 26:
                                if (!(_e.sent()))
                                    complete = false;
                                return [3 /*break*/, 25];
                            case 27: return [2 /*return*/, complete];
                        }
                    });
                }); };
                _i = 0, _a = scenario.filesystem_observation_paths.entries();
                _c.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 5];
                _b = _a[_i], index = _b[0], root = _b[1];
                alias = "root_".concat(String(index));
                return [4 /*yield*/, lstatIfPresent(root, previousPaths.has("".concat(alias, ":.")), signal)];
            case 2:
                if ((_c.sent()) ===
                    undefined) {
                    completeRoots.push(alias);
                    return [3 /*break*/, 4];
                }
                return [4 /*yield*/, visit(root, alias, root, 0)];
            case 3:
                if (_c.sent())
                    completeRoots.push(alias);
                _c.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 1];
            case 5: return [2 /*return*/, {
                    files: entries,
                    truncated: truncated,
                    completeRoots: completeRoots,
                    coverage: {
                        files_limit: scenario.limits.files,
                        depth_limit: scenario.limits.filesystem_depth,
                        enumeration_truncated: completeRoots.length !== scenario.filesystem_observation_paths.length,
                        enumeration_reasons: __spreadArray([], enumerationReasons, true),
                        enumeration_omissions: enumerationOmissions,
                        hash_budget_bytes: scenario.limits.file_bytes,
                        hashed_bytes: scenario.limits.file_bytes - remainingBytes,
                        hash_omissions: hashOmissions,
                    },
                }];
        }
    });
}); };
exports.snapshotRoots = snapshotRoots;
