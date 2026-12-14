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
Object.defineProperty(exports, "__esModule", { value: true });
exports.entryFailure = exports.rootFilesystemFailure = exports.filesystemFailureDetail = exports.safeSize = exports.cancelled = exports.failure = void 0;
var failure = function (code, message) { return ({
    tag: "reference-source-reader",
    code: code,
    message: message,
}); };
exports.failure = failure;
var cancelled = function () {
    return (0, exports.failure)("cancelled", "Reference source traversal cancelled");
};
exports.cancelled = cancelled;
var safeSize = function (size) {
    var value = Number(size);
    return Number.isSafeInteger(value) && value >= 0 ? value : undefined;
};
exports.safeSize = safeSize;
var FILESYSTEM_ERROR_CODES = new Set([
    "EACCES",
    "EBADF",
    "EEXIST",
    "EIO",
    "EISDIR",
    "ELOOP",
    "EMFILE",
    // A traversed child can exceed the platform's absolute path limit even
    // though the selected root and every component are valid.
    "ENAMETOOLONG",
    "ENFILE",
    "ENOENT",
    "ENOTDIR",
    "ENOSPC",
    "EPERM",
    "EROFS",
]);
/** Preserve actionable operating-system detail while leaving invariants visible. */
var filesystemFailureDetail = function (cause, operation) {
    if (!(cause instanceof Error))
        return undefined;
    var code = Reflect.get(cause, "code");
    if (code === "ENAMETOOLONG")
        return "".concat(operation, ": ENAMETOOLONG (entry path exceeds the operating system path limit)");
    return typeof code === "string" && FILESYSTEM_ERROR_CODES.has(code)
        ? "".concat(operation, ": ").concat(cause.message)
        : undefined;
};
exports.filesystemFailureDetail = filesystemFailureDetail;
/** Preserve root I/O detail while separating bad selections from access failures. */
var rootFilesystemFailure = function (cause, operation) {
    if (!(cause instanceof Error))
        return undefined;
    var code = Reflect.get(cause, "code");
    if (typeof code !== "string" || !FILESYSTEM_ERROR_CODES.has(code))
        return undefined;
    return {
        code: code === "ENOENT" || code === "ENOTDIR" ? "invalid-root" : "io",
        message: "".concat(operation, ": ").concat(cause.message),
    };
};
exports.rootFilesystemFailure = rootFilesystemFailure;
var entryFailure = function () {
    var _a = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        _a[_i] = arguments[_i];
    }
    var path = _a[0], kind = _a[1], code = _a[2], message = _a[3], size = _a[4];
    return (__assign({ status: "failed", kind: kind, path: path, code: code, message: message }, (size === undefined ? {} : { size: size })));
};
exports.entryFailure = entryFailure;
