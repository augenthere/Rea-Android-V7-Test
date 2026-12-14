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
Object.defineProperty(exports, "__esModule", { value: true });
exports.sameRegularFileState = exports.openRegularFile = exports.RegularFileChangedError = exports.RegularFileAdmissionFailure = exports.NonRegularFileReadError = exports.assertRegularFileActive = exports.RegularFileOperationCancelled = void 0;
var node_fs_1 = require("node:fs");
var node_os_1 = require("node:os");
var promises_1 = require("node:fs/promises");
var OwnedFileHandle_js_1 = require("./OwnedFileHandle.js");
/** Cancellation observed at a file operation's explicit checkpoint. */
var RegularFileOperationCancelled = /** @class */ (function (_super) {
    __extends(RegularFileOperationCancelled, _super);
    function RegularFileOperationCancelled(reason) {
        var _this = _super.call(this, "Regular file operation cancelled", { cause: reason }) || this;
        _this.reason = reason;
        _this._tag = "RegularFileOperationCancelled";
        _this.name = _this._tag;
        return _this;
    }
    return RegularFileOperationCancelled;
}(Error));
exports.RegularFileOperationCancelled = RegularFileOperationCancelled;
var assertRegularFileActive = function (signal) {
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        throw new RegularFileOperationCancelled(signal.reason);
};
exports.assertRegularFileActive = assertRegularFileActive;
/** Identifies a selected path that cannot be read as one regular file. */
var NonRegularFileReadError = /** @class */ (function (_super) {
    __extends(NonRegularFileReadError, _super);
    function NonRegularFileReadError(path, directory) {
        var _this = _super.call(this, "Selected input must be a regular file: ".concat(path)) || this;
        _this.path = path;
        _this.name = "NonRegularFileReadError";
        _this.code = directory ? "EISDIR" : "ENOTFILE";
        return _this;
    }
    return NonRegularFileReadError;
}(Error));
exports.NonRegularFileReadError = NonRegularFileReadError;
/** Admission failed and the opened descriptor could not be confirmed closed. */
var RegularFileAdmissionFailure = /** @class */ (function (_super) {
    __extends(RegularFileAdmissionFailure, _super);
    function RegularFileAdmissionFailure(path, admissionCause, cleanupCause, owner) {
        var _this = _super.call(this, "Selected input failed admission and its descriptor close failed: ".concat(path)) || this;
        _this.path = path;
        _this.cleanupCause = cleanupCause;
        _this.owner = owner;
        _this.name = "RegularFileAdmissionFailure";
        _this.cause = admissionCause;
        return _this;
    }
    return RegularFileAdmissionFailure;
}(Error));
exports.RegularFileAdmissionFailure = RegularFileAdmissionFailure;
/** A regular input no longer matches the extent or identity admitted for reading. */
var RegularFileChangedError = /** @class */ (function (_super) {
    __extends(RegularFileChangedError, _super);
    function RegularFileChangedError(path, options) {
        var _this = _super.call(this, "Selected input changed while being read: ".concat(path), options) || this;
        _this.path = path;
        _this.code = "ESTALE";
        _this.name = "RegularFileChangedError";
        return _this;
    }
    return RegularFileChangedError;
}(Error));
exports.RegularFileChangedError = RegularFileChangedError;
/** Open and verify the selected file descriptor without blocking on pipes. */
var openRegularFile = function (path, options) { return __awaiter(void 0, void 0, void 0, function () {
    var handle, owner, metadata, named, cause_1, cleanupCause_1;
    var _a, _b, _c, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                (0, exports.assertRegularFileActive)(options.signal);
                return [4 /*yield*/, (0, promises_1.open)(path, node_fs_1.constants.O_RDONLY |
                        ((_a = node_fs_1.constants.O_NONBLOCK) !== null && _a !== void 0 ? _a : 0) |
                        ((_b = node_fs_1.constants.O_NOCTTY) !== null && _b !== void 0 ? _b : 0) |
                        (options.symlinks === "reject" ? ((_c = node_fs_1.constants.O_NOFOLLOW) !== null && _c !== void 0 ? _c : 0) : 0)).catch(function (cause) { return __awaiter(void 0, void 0, void 0, function () {
                        var nonRegular;
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0: return [4 /*yield*/, nonRegularOpenFailure(path, options.symlinks, cause)];
                                case 1:
                                    nonRegular = _a.sent();
                                    if (nonRegular === undefined)
                                        throw cause;
                                    throw nonRegular;
                            }
                        });
                    }); })];
            case 1:
                handle = _e.sent();
                owner = new OwnedFileHandle_js_1.OwnedFileHandle(handle);
                _e.label = 2;
            case 2:
                _e.trys.push([2, 6, , 11]);
                (0, exports.assertRegularFileActive)(options.signal);
                return [4 /*yield*/, handle.stat()];
            case 3:
                metadata = _e.sent();
                if (!metadata.isFile())
                    throw new NonRegularFileReadError(path, metadata.isDirectory());
                (0, exports.assertRegularFileActive)(options.signal);
                if (!(options.symlinks === "reject" && ((_d = node_fs_1.constants.O_NOFOLLOW) !== null && _d !== void 0 ? _d : 0) === 0)) return [3 /*break*/, 5];
                return [4 /*yield*/, (0, promises_1.lstat)(path)];
            case 4:
                named = _e.sent();
                if (named.isSymbolicLink())
                    throw new NonRegularFileReadError(path, false);
                if (!(0, exports.sameRegularFileState)(metadata, named))
                    throw new RegularFileChangedError(path);
                (0, exports.assertRegularFileActive)(options.signal);
                _e.label = 5;
            case 5: return [2 /*return*/, handle];
            case 6:
                cause_1 = _e.sent();
                _e.label = 7;
            case 7:
                _e.trys.push([7, 9, , 10]);
                return [4 /*yield*/, owner.close()];
            case 8:
                _e.sent();
                return [3 /*break*/, 10];
            case 9:
                cleanupCause_1 = _e.sent();
                throw new RegularFileAdmissionFailure(path, cause_1, cleanupCause_1, owner);
            case 10: throw cause_1;
            case 11: return [2 /*return*/];
        }
    });
}); };
exports.openRegularFile = openRegularFile;
/**
 * Some non-regular files cannot be opened at all: a Unix socket fails with
 * ENXIO on Linux and EOPNOTSUPP on macOS. Confirm such a failure against the
 * path's own metadata before reporting a non-regular selection.
 */
var nonRegularOpenFailure = function (path, symlinks, cause) { return __awaiter(void 0, void 0, void 0, function () {
    var metadata;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                // Only errors meaning "this file type cannot be opened" are reclassified;
                // permission, symlink-rejection and resource failures keep their codes.
                if (!isUnopenableFileTypeError(cause))
                    return [2 /*return*/, undefined];
                return [4 /*yield*/, (symlinks === "reject" ? promises_1.lstat : promises_1.stat)(path).catch(function () { return undefined; })];
            case 1:
                metadata = _a.sent();
                if (metadata === undefined || metadata.isFile())
                    return [2 /*return*/, undefined];
                return [2 /*return*/, new NonRegularFileReadError(path, metadata.isDirectory())];
        }
    });
}); };
// Match by errno: libuv has no name for macOS EOPNOTSUPP (102) and reports
// "Unknown system error -102" as its code.
var errnos = node_os_1.constants.errno;
var UNOPENABLE_FILE_TYPE_ERRNOS = new Set([errnos.ENXIO, errnos.EOPNOTSUPP, errnos.ENOTSUP].flatMap(function (errno) {
    return errno === undefined ? [] : [-errno];
}));
var isUnopenableFileTypeError = function (cause) {
    return cause instanceof Error &&
        "errno" in cause &&
        typeof cause.errno === "number" &&
        UNOPENABLE_FILE_TYPE_ERRNOS.has(cause.errno);
};
/** Compare one regular file's identity and mutable metadata across a read. */
var sameRegularFileState = function (expected, observed) {
    return observed.isFile() &&
        expected.dev === observed.dev &&
        expected.ino === observed.ino &&
        expected.size === observed.size &&
        expected.mode === observed.mode &&
        ("mtimeNs" in expected && "mtimeNs" in observed
            ? expected.mtimeNs === observed.mtimeNs &&
                expected.ctimeNs === observed.ctimeNs
            : expected.mtimeMs === observed.mtimeMs &&
                expected.ctimeMs === observed.ctimeMs);
};
exports.sameRegularFileState = sameRegularFileState;
