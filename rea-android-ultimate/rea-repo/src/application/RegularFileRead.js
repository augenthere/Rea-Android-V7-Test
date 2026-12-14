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
exports.readRegularFileText = exports.readRegularFile = exports.withRegularFile = exports.retryRegularFileCleanup = exports.RegularFileCleanupFailure = exports.InvalidUtf8FileError = void 0;
var promises_1 = require("node:fs/promises");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var OwnedRegularFile_js_1 = require("../filesystem/OwnedRegularFile.js");
var BoundedFileBytes_js_1 = require("../process/BoundedFileBytes.js");
var InvalidUtf8FileError = /** @class */ (function (_super) {
    __extends(InvalidUtf8FileError, _super);
    function InvalidUtf8FileError(path, cause) {
        var _this = _super.call(this, "File is not valid UTF-8: ".concat(path), { cause: cause }) || this;
        _this.path = path;
        _this._tag = "InvalidUtf8FileError";
        _this.name = _this._tag;
        return _this;
    }
    return InvalidUtf8FileError;
}(TypeError));
exports.InvalidUtf8FileError = InvalidUtf8FileError;
var OwnedRegularFile_js_2 = require("../filesystem/OwnedRegularFile.js");
Object.defineProperty(exports, "RegularFileCleanupFailure", { enumerable: true, get: function () { return OwnedRegularFile_js_2.RegularFileCleanupFailure; } });
/** Retry a failed close through its retained owner and report any remaining cleanup. */
var retryRegularFileCleanup = function (failure, resources, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var outcome, released;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                outcome = failure.outcome.kind === "failed" &&
                    failure.outcome.cause instanceof RegularFile_js_1.RegularFileOperationCancelled &&
                    !((signal === null || signal === void 0 ? void 0 : signal.aborted) === true && failure.outcome.cause === signal.reason)
                    ? { kind: "failed", cause: failure.outcome.cause.reason }
                    : failure.outcome;
                return [4 /*yield*/, resources.release({
                        kind: "file-handle",
                        handle: failure.owner,
                        resource: failure.path,
                    })];
            case 1:
                released = _a.sent();
                if (released.kind === "released")
                    return [2 /*return*/, { outcome: outcome }];
                return [2 /*return*/, {
                        outcome: outcome,
                        cleanup: {
                            reason: "".concat(failureMessage(failure.cleanupCause), "; retry: ").concat(failureMessage(released.cause)),
                            resources: [failure.path],
                        },
                    }];
        }
    });
}); };
exports.retryRegularFileCleanup = retryRegularFileCleanup;
var failureMessage = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
/** Admit one regular-file handle, retain it through the consumer, and always close it. */
var withRegularFile = function (path_1, read_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([path_1, read_1], args_1, true), void 0, function (path, read, options) {
        var signal, resources, admitted, operation, value;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    signal = options.signal, resources = options.resources;
                    operation = function () { return __awaiter(void 0, void 0, void 0, function () {
                        var cause_1, retry;
                        var _a;
                        return __generator(this, function (_b) {
                            switch (_b.label) {
                                case 0:
                                    _b.trys.push([0, 2, , 4]);
                                    return [4 /*yield*/, (0, OwnedRegularFile_js_1.withOwnedRegularFile)(path, __assign(__assign({}, (signal === undefined ? {} : { signal: signal })), { symlinks: (_a = options.symlinks) !== null && _a !== void 0 ? _a : "follow" }), function (handle) { return __awaiter(void 0, void 0, void 0, function () {
                                            var stats, value, _a, opened, currentPath;
                                            return __generator(this, function (_b) {
                                                switch (_b.label) {
                                                    case 0:
                                                        admitted = handle;
                                                        return [4 /*yield*/, handle.stat()];
                                                    case 1:
                                                        stats = _b.sent();
                                                        (0, RegularFile_js_1.assertRegularFileActive)(signal);
                                                        return [4 /*yield*/, read(handle, stats)];
                                                    case 2:
                                                        value = _b.sent();
                                                        (0, RegularFile_js_1.assertRegularFileActive)(signal);
                                                        return [4 /*yield*/, Promise.all([
                                                                handle.stat(),
                                                                options.symlinks === "reject" ? (0, promises_1.lstat)(path) : (0, promises_1.stat)(path),
                                                            ])];
                                                    case 3:
                                                        _a = _b.sent(), opened = _a[0], currentPath = _a[1];
                                                        if (!(0, RegularFile_js_1.sameRegularFileState)(stats, opened) ||
                                                            !(0, RegularFile_js_1.sameRegularFileState)(stats, currentPath))
                                                            throw new RegularFile_js_1.RegularFileChangedError(path);
                                                        (0, RegularFile_js_1.assertRegularFileActive)(signal);
                                                        return [2 /*return*/, value];
                                                }
                                            });
                                        }); })];
                                case 1: return [2 /*return*/, _b.sent()];
                                case 2:
                                    cause_1 = _b.sent();
                                    // Caller reasons are opaque, including objects shaped like file failures.
                                    // They do not transfer ownership of any descriptor to this operation.
                                    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true && cause_1 === signal.reason)
                                        throw cause_1;
                                    if (cause_1 instanceof RegularFile_js_1.RegularFileOperationCancelled)
                                        throw cause_1.reason;
                                    if (cause_1 instanceof OwnedRegularFile_js_1.RegularFileCancelled &&
                                        cause_1.owner.handle === admitted)
                                        throw cause_1.reason;
                                    if (!(cause_1 instanceof OwnedRegularFile_js_1.RegularFileCleanupFailure) ||
                                        resources === undefined)
                                        throw cause_1;
                                    return [4 /*yield*/, (0, exports.retryRegularFileCleanup)(cause_1, resources, signal)];
                                case 3:
                                    retry = _b.sent();
                                    if (retry.cleanup !== undefined)
                                        throw cause_1;
                                    if (retry.outcome.kind === "failed")
                                        throw retry.outcome.cause;
                                    return [2 /*return*/, retry.outcome.value];
                                case 4: return [2 /*return*/];
                            }
                        });
                    }); };
                    return [4 /*yield*/, (resources === undefined
                            ? operation()
                            : resources.run(operation))];
                case 1:
                    value = _a.sent();
                    // A retained close may have recovered after the descriptor owner's outcome
                    // was captured. Include that retry and the scope's finalization in cancellation.
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    return [2 /*return*/, value];
            }
        });
    });
};
exports.withRegularFile = withRegularFile;
/** Admit a regular file without waiting for a pipe, then read its verified handle. */
var readRegularFile = function (path, options) {
    if (options === void 0) { options = {}; }
    return readRegularFileContent(path, function (bytes) { return bytes; }, options);
};
exports.readRegularFile = readRegularFile;
/** Read valid UTF-8 without replacing source bytes or stripping an initial BOM. */
var readRegularFileText = function (path, options) {
    if (options === void 0) { options = {}; }
    return readRegularFileContent(path, function (bytes) {
        try {
            return new TextDecoder("utf-8", {
                fatal: true,
                ignoreBOM: true,
            }).decode(bytes);
        }
        catch (cause) {
            if (!(cause instanceof TypeError))
                throw cause;
            throw new InvalidUtf8FileError(path, cause);
        }
    }, options);
};
exports.readRegularFileText = readRegularFileText;
var readRegularFileContent = function (path, decode, options) {
    return (0, exports.withRegularFile)(path, function (handle, stats) { return __awaiter(void 0, void 0, void 0, function () {
        var bytes;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, BoundedFileBytes_js_1.readBoundedFileBytes)(handle, stats.size, options.signal)];
                case 1:
                    bytes = _a.sent();
                    if (bytes === undefined || bytes.length !== stats.size)
                        throw new RegularFile_js_1.RegularFileChangedError(path);
                    return [2 /*return*/, decode(bytes)];
            }
        });
    }); }, options);
};
