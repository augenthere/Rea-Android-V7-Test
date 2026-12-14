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
exports.readReferenceSourceVcs = void 0;
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var result_js_1 = require("../domain/result.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var RegularFileRead_js_1 = require("./RegularFileRead.js");
/**
 * Read Git metadata for a directory using isomorphic-git.
 *
 * No git subprocess or network is used; only the local `.git` object store is read.
 */
var readReferenceSourceVcs = function (root, resources, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, resources.run(function () { return __awaiter(void 0, void 0, void 0, function () {
                        var repository, cause_2, parent_1, head, cause_3;
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0:
                                    repository = (0, node_path_1.resolve)(root);
                                    _a.label = 1;
                                case 1:
                                    if (isAborted(signal))
                                        return [2 /*return*/, (0, result_js_1.ok)(unknownVcs())];
                                    _a.label = 2;
                                case 2:
                                    _a.trys.push([2, 4, , 5]);
                                    return [4 /*yield*/, (0, promises_1.lstat)((0, node_path_1.join)(repository, ".git"))];
                                case 3:
                                    _a.sent();
                                    return [3 /*break*/, 7];
                                case 4:
                                    cause_2 = _a.sent();
                                    if (errorCode(cause_2) !== "ENOENT")
                                        return [2 /*return*/, (0, result_js_1.ok)(unknownVcs())];
                                    return [3 /*break*/, 5];
                                case 5:
                                    parent_1 = (0, node_path_1.dirname)(repository);
                                    if (parent_1 === repository)
                                        return [2 /*return*/, (0, result_js_1.ok)({ kind: "none", head: null, dirty: null })];
                                    repository = parent_1;
                                    _a.label = 6;
                                case 6: return [3 /*break*/, 1];
                                case 7:
                                    _a.trys.push([7, 9, , 10]);
                                    return [4 /*yield*/, resolveSourceHead(repository, resources, signal)];
                                case 8:
                                    head = _a.sent();
                                    if (isAborted(signal))
                                        return [2 /*return*/, (0, result_js_1.ok)(unknownVcs())];
                                    return [2 /*return*/, (0, result_js_1.ok)({ kind: "git", head: head, dirty: null })];
                                case 9:
                                    cause_3 = _a.sent();
                                    if (cause_3 instanceof ArtifactReader_js_1.ArtifactReaderFailure)
                                        throw cause_3;
                                    return [2 /*return*/, (0, result_js_1.ok)(unknownVcs())];
                                case 10: return [2 /*return*/];
                            }
                        });
                    }); })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                cause_1 = _a.sent();
                if (!(cause_1 instanceof ArtifactReader_js_1.ArtifactReaderFailure))
                    throw cause_1;
                return [2 /*return*/, (0, result_js_1.err)(__assign(__assign({ tag: "reference-source-reader", code: cause_1.reason === "cancelled" ? "cancelled" : "io", message: cause_1.message }, (cause_1.cleanup === undefined ? {} : { cleanup: cause_1.cleanup })), { cause: cause_1 }))];
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.readReferenceSourceVcs = readReferenceSourceVcs;
var unknownVcs = function () { return ({
    kind: "unknown",
    head: null,
    dirty: null,
}); };
var resolveSourceHead = function (root, resources, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var resolveRef, failedRead, cleanupFailures, readMetadataBytes, readMetadataText, throwCleanupFailures, referenceFs, readRef, dotgit, pointer, gitdir, commonDirectory, _a, _b, cause_4, head, ref, privateRef;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("isomorphic-git"); })];
            case 1:
                resolveRef = (_c.sent()).resolveRef;
                cleanupFailures = [];
                readMetadataBytes = function (path) { return __awaiter(void 0, void 0, void 0, function () {
                    var cause_5, retry, primary;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                _a.trys.push([0, 2, , 4]);
                                return [4 /*yield*/, (0, RegularFileRead_js_1.readRegularFile)(path, { signal: signal })];
                            case 1: return [2 /*return*/, _a.sent()];
                            case 2:
                                cause_5 = _a.sent();
                                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true && cause_5 === signal.reason)
                                    throw cause_5;
                                if (!(cause_5 instanceof RegularFileRead_js_1.RegularFileCleanupFailure))
                                    throw cause_5;
                                return [4 /*yield*/, (0, RegularFileRead_js_1.retryRegularFileCleanup)(cause_5, resources, signal)];
                            case 3:
                                retry = _a.sent();
                                if (retry.outcome.kind === "failed" &&
                                    errorCode(retry.outcome.cause) !== "ENOENT")
                                    failedRead !== null && failedRead !== void 0 ? failedRead : (failedRead = { cause: retry.outcome.cause });
                                if (retry.cleanup === undefined &&
                                    retry.outcome.kind === "failed" &&
                                    !isAborted(signal))
                                    throw retry.outcome.cause;
                                primary = retry.outcome.kind === "failed"
                                    ? retry.outcome.cause
                                    : cause_5.cleanupCause;
                                throw new ArtifactReader_js_1.ArtifactReaderFailure(isAborted(signal) ? "cancelled" : "io", "Git metadata could not be read safely: ".concat(errorMessage(primary)), __assign({ cause: primary }, (retry.cleanup === undefined ? {} : { cleanup: retry.cleanup })));
                            case 4: return [2 /*return*/];
                        }
                    });
                }); };
                readMetadataText = function (path) { return __awaiter(void 0, void 0, void 0, function () { return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, readMetadataBytes(path)];
                        case 1: return [2 /*return*/, (_a.sent()).toString("utf8")];
                    }
                }); }); };
                throwCleanupFailures = function (primary) {
                    var observations = cleanupFailures.flatMap(function (failure) {
                        return failure.cleanup === undefined ? [] : [failure.cleanup];
                    });
                    throw new ArtifactReader_js_1.ArtifactReaderFailure(isAborted(signal) ? "cancelled" : "io", "Git metadata could not be read safely: ".concat(errorMessage(primary)), __assign({ cause: new AggregateError(__spreadArray([primary], cleanupFailures, true), "Git metadata reads and cleanup failed", { cause: primary }) }, (observations.length === 0
                        ? {}
                        : {
                            cleanup: {
                                reason: observations.map(function (_a) {
                                    var reason = _a.reason;
                                    return reason;
                                }).join("; "),
                                resources: __spreadArray([], new Set(observations.flatMap(function (_a) {
                                    var resources = _a.resources;
                                    return resources;
                                })), true),
                            },
                        })));
                };
                referenceFs = __assign(__assign({}, node_fs_1.default), { promises: __assign(__assign({}, node_fs_1.default.promises), { 
                        // Let isomorphic-git continue from a failed loose ref to packed-refs,
                        // then report the original read failure after resolution. This preserves
                        // both observations when packed metadata also fails cleanup.
                        readFile: function (path_1) {
                            var args_1 = [];
                            for (var _i = 1; _i < arguments.length; _i++) {
                                args_1[_i - 1] = arguments[_i];
                            }
                            return __awaiter(void 0, __spreadArray([path_1], args_1, true), void 0, function (path, options) {
                                var bytes, encoding, cause_6;
                                if (options === void 0) { options = null; }
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0:
                                            // The library probes readFile() without a path to detect promise APIs.
                                            // Reject that invocation without attributing it to a source read.
                                            if (path === undefined)
                                                throw new TypeError("Git metadata path is required");
                                            _a.label = 1;
                                        case 1:
                                            _a.trys.push([1, 3, , 4]);
                                            return [4 /*yield*/, readMetadataBytes(path)];
                                        case 2:
                                            bytes = _a.sent();
                                            encoding = typeof options === "string"
                                                ? options
                                                : typeof options === "object" &&
                                                    options !== null &&
                                                    "encoding" in options
                                                    ? options.encoding
                                                    : undefined;
                                            if (encoding === undefined || encoding === null)
                                                return [2 /*return*/, bytes];
                                            if (typeof encoding !== "string" || !Buffer.isEncoding(encoding))
                                                throw new TypeError("Unsupported Git metadata text encoding");
                                            return [2 /*return*/, bytes.toString(encoding)];
                                        case 3:
                                            cause_6 = _a.sent();
                                            if (cause_6 instanceof ArtifactReader_js_1.ArtifactReaderFailure) {
                                                cleanupFailures.push(cause_6);
                                            }
                                            else if (errorCode(cause_6) !== "ENOENT")
                                                failedRead !== null && failedRead !== void 0 ? failedRead : (failedRead = { cause: cause_6 });
                                            throw cause_6;
                                        case 4: return [2 /*return*/];
                                    }
                                });
                            });
                        } }) });
                readRef = function (options) { return __awaiter(void 0, void 0, void 0, function () {
                    var head, cause_7;
                    var _a, _b, _c;
                    return __generator(this, function (_d) {
                        switch (_d.label) {
                            case 0:
                                _d.trys.push([0, 2, , 3]);
                                return [4 /*yield*/, resolveRef(__assign({ fs: referenceFs, dir: root }, options))];
                            case 1:
                                head = _d.sent();
                                return [3 /*break*/, 3];
                            case 2:
                                cause_7 = _d.sent();
                                if (cleanupFailures.length > 0)
                                    throwCleanupFailures((_a = failedRead === null || failedRead === void 0 ? void 0 : failedRead.cause) !== null && _a !== void 0 ? _a : cause_7);
                                if (failedRead !== undefined)
                                    throw failedRead.cause;
                                throw cause_7;
                            case 3:
                                if (cleanupFailures.length > 0)
                                    throwCleanupFailures((_b = failedRead === null || failedRead === void 0 ? void 0 : failedRead.cause) !== null && _b !== void 0 ? _b : (_c = cleanupFailures[0]) === null || _c === void 0 ? void 0 : _c.cause);
                                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                                if (failedRead !== undefined)
                                    throw failedRead.cause;
                                return [2 /*return*/, head];
                        }
                    });
                }); };
                dotgit = (0, node_path_1.join)(root, ".git");
                return [4 /*yield*/, (0, promises_1.lstat)(dotgit)];
            case 2:
                if (!(_c.sent()).isFile())
                    return [2 /*return*/, readRef({ ref: "HEAD" })];
                return [4 /*yield*/, readMetadataText(dotgit)];
            case 3:
                pointer = (_c.sent()).replace(/\r?\n$/u, "");
                if (!pointer.startsWith("gitdir: ") || pointer.length === 8)
                    throw new Error("Invalid Git directory pointer");
                gitdir = (0, node_path_1.resolve)(root, pointer.slice(8));
                _c.label = 4;
            case 4:
                _c.trys.push([4, 6, , 7]);
                _a = node_path_1.resolve;
                _b = [gitdir];
                return [4 /*yield*/, readMetadataText((0, node_path_1.join)(gitdir, "commondir"))];
            case 5:
                commonDirectory = _a.apply(void 0, _b.concat([(_c.sent()).replace(/\r?\n$/u, "")]));
                return [3 /*break*/, 7];
            case 6:
                cause_4 = _c.sent();
                if (errorCode(cause_4) !== "ENOENT")
                    throw cause_4;
                return [2 /*return*/, readRef({ gitdir: gitdir, ref: "HEAD" })];
            case 7: return [4 /*yield*/, readMetadataText((0, node_path_1.join)(gitdir, "HEAD"))];
            case 8:
                head = (_c.sent()).trim();
                if (!head.startsWith("ref: "))
                    return [2 /*return*/, readRef({ gitdir: gitdir, ref: "HEAD" })];
                ref = head.slice(5);
                privateRef = ["refs/bisect/", "refs/rewritten/", "refs/worktree/"].some(function (prefix) { return ref.startsWith(prefix); });
                return [2 /*return*/, readRef({
                        gitdir: privateRef ? gitdir : commonDirectory,
                        ref: ref,
                    })];
        }
    });
}); };
var errorCode = function (cause) {
    return typeof cause === "object" && cause !== null && "code" in cause
        ? String(cause.code)
        : undefined;
};
var errorMessage = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
var isAborted = function (signal) { return (signal === null || signal === void 0 ? void 0 : signal.aborted) === true; };
