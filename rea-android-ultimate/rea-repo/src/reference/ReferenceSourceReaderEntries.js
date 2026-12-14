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
exports.readStableSymlinkTarget = exports.traverseDirectory = void 0;
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var OwnedDirectoryHandle_js_1 = require("../filesystem/OwnedDirectoryHandle.js");
var result_js_1 = require("../domain/result.js");
var ReferenceSourceReaderErrors_js_1 = require("./ReferenceSourceReaderErrors.js");
var localPath_js_1 = require("../domain/localPath.js");
var ReferenceSourceReaderPaths_js_1 = require("./ReferenceSourceReaderPaths.js");
var ReferenceSourceReaderFile_js_1 = require("./ReferenceSourceReaderFile.js");
var ReferenceSourceReaderValidate_js_1 = require("./ReferenceSourceReaderValidate.js");
var traverseDirectory = function (state, current) { return __awaiter(void 0, void 0, void 0, function () {
    var before, directories, readFailure, handle, cause_1, owner, result, cleanup, child, cause_2, observation, previous, primary, after;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0: return [4 /*yield*/, (0, ReferenceSourceReaderValidate_js_1.validateDirectory)(state.root, state.rootIdentity, current.path, state.signal)];
            case 1:
                before = _b.sent();
                if ((0, ReferenceSourceReaderValidate_js_1.isAborted)(state.signal))
                    return [2 /*return*/, { ok: false, error: (0, ReferenceSourceReaderErrors_js_1.cancelled)() }];
                if (!before.ok) {
                    state.entries.push((0, ReferenceSourceReaderErrors_js_1.entryFailure)((0, ReferenceSourceReaderPaths_js_1.pathFromRoot)(state.root, current.path), "directory", before.code, before.message));
                    return [2 /*return*/, { ok: true, value: undefined }];
                }
                directories = [];
                _b.label = 2;
            case 2:
                _b.trys.push([2, 4, , 5]);
                return [4 /*yield*/, (0, promises_1.opendir)(current.path)];
            case 3:
                handle = _b.sent();
                return [3 /*break*/, 5];
            case 4:
                cause_1 = _b.sent();
                readFailure = directoryReadFailure(cause_1);
                return [3 /*break*/, 5];
            case 5:
                if (!(handle !== undefined)) return [3 /*break*/, 18];
                owner = new OwnedDirectoryHandle_js_1.OwnedDirectoryHandle(handle);
                result = (0, result_js_1.ok)(undefined);
                cleanup = void 0;
                _b.label = 6;
            case 6:
                _b.trys.push([6, , 15, 17]);
                _b.label = 7;
            case 7:
                child = void 0;
                _b.label = 8;
            case 8:
                _b.trys.push([8, 10, , 11]);
                return [4 /*yield*/, handle.read()];
            case 9:
                child = _b.sent();
                return [3 /*break*/, 11];
            case 10:
                cause_2 = _b.sent();
                readFailure = directoryReadFailure(cause_2);
                return [3 /*break*/, 14];
            case 11:
                if (child === null)
                    return [3 /*break*/, 14];
                return [4 /*yield*/, processEntry(state, current, child.name, directories)];
            case 12:
                result = _b.sent();
                if (!result.ok)
                    return [3 /*break*/, 14];
                _b.label = 13;
            case 13: return [3 /*break*/, 7];
            case 14: return [3 /*break*/, 17];
            case 15: return [4 /*yield*/, state.resources.release({
                    kind: "directory-handle",
                    handle: owner,
                    resource: current.path,
                })];
            case 16:
                cleanup = _b.sent();
                return [7 /*endfinally*/];
            case 17:
                if (cleanup.kind === "failed") {
                    if (result.ok && !(0, ReferenceSourceReaderValidate_js_1.isAborted)(state.signal) && readFailure !== undefined)
                        state.entries.push((0, ReferenceSourceReaderErrors_js_1.entryFailure)((0, ReferenceSourceReaderPaths_js_1.pathFromRoot)(state.root, current.path), "directory", "io", readFailure));
                    observation = ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cleanup.cause, current.path);
                    previous = result.ok ? undefined : result.error.cleanup;
                    primary = result.ok
                        ? (0, ReferenceSourceReaderValidate_js_1.isAborted)(state.signal)
                            ? (0, ReferenceSourceReaderErrors_js_1.cancelled)()
                            : (0, ReferenceSourceReaderErrors_js_1.failure)("io", readFailure !== null && readFailure !== void 0 ? readFailure : "Reference directory cleanup failed: ".concat(current.path))
                        : result.error;
                    return [2 /*return*/, (0, result_js_1.err)(__assign(__assign({}, primary), { cleanup: previous === undefined
                                ? observation
                                : {
                                    reason: "".concat(previous.reason, "; ").concat(observation.reason),
                                    resources: __spreadArray([], new Set(__spreadArray(__spreadArray([], previous.resources, true), observation.resources, true)), true),
                                }, cause: (_a = primary.cause) !== null && _a !== void 0 ? _a : cleanup.cause }))];
                }
                if (!result.ok)
                    return [2 /*return*/, result];
                _b.label = 18;
            case 18:
                if ((0, ReferenceSourceReaderValidate_js_1.isAborted)(state.signal))
                    return [2 /*return*/, { ok: false, error: (0, ReferenceSourceReaderErrors_js_1.cancelled)() }];
                if (readFailure !== undefined) {
                    state.entries.push((0, ReferenceSourceReaderErrors_js_1.entryFailure)((0, ReferenceSourceReaderPaths_js_1.pathFromRoot)(state.root, current.path), "directory", "io", readFailure));
                    scheduleObservedDirectories(state, directories);
                    return [2 /*return*/, { ok: true, value: undefined }];
                }
                return [4 /*yield*/, (0, ReferenceSourceReaderValidate_js_1.validateDirectory)(state.root, state.rootIdentity, current.path, state.signal)];
            case 19:
                after = _b.sent();
                if ((0, ReferenceSourceReaderValidate_js_1.isAborted)(state.signal))
                    return [2 /*return*/, { ok: false, error: (0, ReferenceSourceReaderErrors_js_1.cancelled)() }];
                if (!after.ok || !(0, ReferenceSourceReaderValidate_js_1.sameFile)(before.stats, after.stats)) {
                    state.entries.push((0, ReferenceSourceReaderErrors_js_1.entryFailure)((0, ReferenceSourceReaderPaths_js_1.pathFromRoot)(state.root, current.path), "directory", "changed", "Directory changed while it was read"));
                    scheduleObservedDirectories(state, directories);
                    return [2 /*return*/, { ok: true, value: undefined }];
                }
                if (current.path !== state.root)
                    state.entries.push({
                        status: "read",
                        kind: "directory",
                        path: (0, ReferenceSourceReaderPaths_js_1.pathFromRoot)(state.root, current.path),
                    });
                scheduleObservedDirectories(state, directories);
                return [2 /*return*/, { ok: true, value: undefined }];
        }
    });
}); };
exports.traverseDirectory = traverseDirectory;
var scheduleObservedDirectories = function (state, directories) {
    var _a;
    directories.reverse();
    (_a = state.pending).push.apply(_a, directories);
};
var directoryReadFailure = function (cause) {
    var message = (0, ReferenceSourceReaderErrors_js_1.filesystemFailureDetail)(cause, "Directory could not be read");
    if (message === undefined)
        throw cause;
    return message;
};
var readMetadata = function (path) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_3, message;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 2, , 3]);
                _a = { ok: true };
                return [4 /*yield*/, (0, ReferenceSourceReaderValidate_js_1.bigLstat)(path)];
            case 1: return [2 /*return*/, (_a.value = _b.sent(), _a)];
            case 2:
                cause_3 = _b.sent();
                message = (0, ReferenceSourceReaderErrors_js_1.filesystemFailureDetail)(cause_3, "Entry metadata could not be read");
                if (message === undefined)
                    throw cause_3;
                return [2 /*return*/, { ok: false, message: message }];
            case 3: return [2 /*return*/];
        }
    });
}); };
var processEntry = function (state, current, name, directories) { return __awaiter(void 0, void 0, void 0, function () {
    var absolute, path, metadata, excluded_1, kind, excluded, _a, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                if ((0, ReferenceSourceReaderValidate_js_1.isAborted)(state.signal))
                    return [2 /*return*/, { ok: false, error: (0, ReferenceSourceReaderErrors_js_1.cancelled)() }];
                absolute = (0, node_path_1.join)(current.path, name);
                path = (0, ReferenceSourceReaderPaths_js_1.pathFromRoot)(state.root, absolute);
                return [4 /*yield*/, readMetadata(absolute)];
            case 1:
                metadata = _c.sent();
                if ((0, ReferenceSourceReaderValidate_js_1.isAborted)(state.signal))
                    return [2 /*return*/, { ok: false, error: (0, ReferenceSourceReaderErrors_js_1.cancelled)() }];
                if (!metadata.ok) {
                    excluded_1 = applyExclusion(state.shouldExclude, path, "unknown");
                    if (!excluded_1.ok)
                        return [2 /*return*/, {
                                ok: false,
                                error: (0, ReferenceSourceReaderErrors_js_1.failure)("io", "Reference source exclusion check failed"),
                            }];
                    if (excluded_1.value) {
                        state.exclusions.push({ path: path, kind: "unknown" });
                        return [2 /*return*/, { ok: true, value: undefined }];
                    }
                    state.entries.push((0, ReferenceSourceReaderErrors_js_1.entryFailure)(path, "unknown", "io", metadata.message));
                    return [2 /*return*/, { ok: true, value: undefined }];
                }
                kind = metadata.value.isSymbolicLink()
                    ? "symlink"
                    : metadata.value.isDirectory()
                        ? "directory"
                        : metadata.value.isFile()
                            ? "file"
                            : "other";
                excluded = applyExclusion(state.shouldExclude, path, kind);
                if (!excluded.ok)
                    return [2 /*return*/, {
                            ok: false,
                            error: {
                                tag: "reference-source-reader",
                                code: "io",
                                message: "Reference source exclusion check failed",
                            },
                        }];
                if (excluded.value) {
                    state.exclusions.push({ path: path, kind: kind });
                    return [2 /*return*/, { ok: true, value: undefined }];
                }
                if ((0, ReferenceSourceReaderValidate_js_1.isAborted)(state.signal))
                    return [2 /*return*/, { ok: false, error: (0, ReferenceSourceReaderErrors_js_1.cancelled)() }];
                if (!(kind === "symlink")) return [3 /*break*/, 3];
                _b = (_a = state.entries).push;
                return [4 /*yield*/, (0, exports.readStableSymlinkTarget)(absolute, path, metadata.value, state.signal, function () { return readSymlinkTarget(state.root, absolute, path); })];
            case 2:
                _b.apply(_a, [_c.sent()]);
                return [3 /*break*/, 4];
            case 3:
                if (kind === "directory") {
                    directories.push({ path: absolute });
                }
                else if (kind !== "file")
                    state.entries.push((0, ReferenceSourceReaderErrors_js_1.entryFailure)(path, "other", "unsupported", "Entry is not a regular file", (0, ReferenceSourceReaderErrors_js_1.safeSize)(metadata.value.size)));
                else
                    return [2 /*return*/, processFileEntry(state, absolute, path, metadata.value)];
                _c.label = 4;
            case 4: return [2 /*return*/, { ok: true, value: undefined }];
        }
    });
}); };
var processFileEntry = function (state, absolute, path, metadata) { return __awaiter(void 0, void 0, void 0, function () {
    var result, entry;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, ReferenceSourceReaderFile_js_1.readStableFile)(__assign({ resources: state.resources, root: state.root, rootIdentity: state.rootIdentity, absolute: absolute, path: path, expected: metadata }, (state.signal === undefined ? {} : { signal: state.signal })))];
            case 1:
                result = _a.sent();
                entry = result.entry;
                if (entry.status === "read" && entry.kind === "file")
                    state.bytesRead += entry.bytes.byteLength;
                state.entries.push(entry);
                if (result.cleanup !== undefined)
                    return [2 /*return*/, (0, result_js_1.err)({
                            tag: "reference-source-reader",
                            code: entry.status === "failed" && entry.code === "cancelled"
                                ? "cancelled"
                                : "io",
                            message: entry.status === "failed"
                                ? entry.message
                                : "Reference file cleanup failed: ".concat(path),
                            cleanup: result.cleanup,
                        })];
                return [2 /*return*/, (0, result_js_1.ok)(undefined)];
        }
    });
}); };
/** Bracket target observation with the symlink identity captured at enumeration. */
var readStableSymlinkTarget = function (absolute, path, expected, signal, readTarget) { return __awaiter(void 0, void 0, void 0, function () {
    var before, observed, after, cause_4, code, message;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 4, , 5]);
                return [4 /*yield*/, (0, ReferenceSourceReaderValidate_js_1.bigLstat)(absolute)];
            case 1:
                before = _a.sent();
                if ((0, ReferenceSourceReaderValidate_js_1.isAborted)(signal))
                    return [2 /*return*/, cancelledSymlink(path)];
                if (!before.isSymbolicLink() || !(0, ReferenceSourceReaderValidate_js_1.sameFile)(expected, before))
                    return [2 /*return*/, changedSymlink(path)];
                return [4 /*yield*/, readTarget()];
            case 2:
                observed = _a.sent();
                if ((0, ReferenceSourceReaderValidate_js_1.isAborted)(signal))
                    return [2 /*return*/, cancelledSymlink(path)];
                return [4 /*yield*/, (0, ReferenceSourceReaderValidate_js_1.bigLstat)(absolute)];
            case 3:
                after = _a.sent();
                if ((0, ReferenceSourceReaderValidate_js_1.isAborted)(signal))
                    return [2 /*return*/, cancelledSymlink(path)];
                if (!after.isSymbolicLink() || !(0, ReferenceSourceReaderValidate_js_1.sameFile)(expected, after))
                    return [2 /*return*/, changedSymlink(path)];
                return [2 /*return*/, observed];
            case 4:
                cause_4 = _a.sent();
                if ((0, ReferenceSourceReaderValidate_js_1.isAborted)(signal))
                    return [2 /*return*/, cancelledSymlink(path)];
                code = cause_4 instanceof Error ? Reflect.get(cause_4, "code") : undefined;
                if (code === "ENOENT" || code === "ENOTDIR")
                    return [2 /*return*/, changedSymlink(path)];
                message = (0, ReferenceSourceReaderErrors_js_1.filesystemFailureDetail)(cause_4, "Symbolic link target could not be read safely");
                if (message === undefined)
                    throw cause_4;
                return [2 /*return*/, (0, ReferenceSourceReaderErrors_js_1.entryFailure)(path, "symlink", "io", message)];
            case 5: return [2 /*return*/];
        }
    });
}); };
exports.readStableSymlinkTarget = readStableSymlinkTarget;
var cancelledSymlink = function (path) {
    return (0, ReferenceSourceReaderErrors_js_1.entryFailure)(path, "symlink", "cancelled", "Symlink inspection cancelled");
};
var changedSymlink = function (path) {
    return (0, ReferenceSourceReaderErrors_js_1.entryFailure)(path, "symlink", "changed", "Symbolic link changed while its target was read");
};
var readSymlinkTarget = function (root, absolute, path) { return __awaiter(void 0, void 0, void 0, function () {
    var rawTarget, lexicalTarget, canonicalTarget, cause_5, code, internal;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, promises_1.readlink)(absolute)];
            case 1:
                rawTarget = _a.sent();
                lexicalTarget = (0, node_path_1.resolve)((0, node_path_1.dirname)(absolute), rawTarget);
                if (!(0, localPath_js_1.isPathWithinRoot)(root, lexicalTarget))
                    return [2 /*return*/, {
                            status: "read",
                            kind: "symlink",
                            path: path,
                            target: lexicalTarget,
                            targetState: "external",
                        }];
                _a.label = 2;
            case 2:
                _a.trys.push([2, 4, , 5]);
                return [4 /*yield*/, (0, promises_1.realpath)(lexicalTarget)];
            case 3:
                canonicalTarget = _a.sent();
                return [3 /*break*/, 5];
            case 4:
                cause_5 = _a.sent();
                code = cause_5 instanceof Error ? Reflect.get(cause_5, "code") : undefined;
                if (code !== "ENOENT" && code !== "ENOTDIR")
                    throw cause_5;
                return [2 /*return*/, {
                        status: "read",
                        kind: "symlink",
                        path: path,
                        target: (0, ReferenceSourceReaderPaths_js_1.pathFromRoot)(root, lexicalTarget),
                        targetState: "missing",
                    }];
            case 5:
                internal = (0, localPath_js_1.isPathWithinRoot)(root, canonicalTarget);
                return [2 /*return*/, {
                        status: "read",
                        kind: "symlink",
                        path: path,
                        target: internal ? (0, ReferenceSourceReaderPaths_js_1.pathFromRoot)(root, canonicalTarget) : canonicalTarget,
                        targetState: internal ? "internal" : "external",
                    }];
        }
    });
}); };
var applyExclusion = function (shouldExclude, path, kind) {
    try {
        return { ok: true, value: (shouldExclude === null || shouldExclude === void 0 ? void 0 : shouldExclude(path, kind)) === true };
    }
    catch (cause) {
        // Exclusion predicates are caller-supplied; a throwing predicate fails
        // closed and the caller-visible `{ ok: false }` preserves the rejection
        // without propagating an arbitrary predicate cause.
        void cause;
        return { ok: false };
    }
};
