"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.absoluteCallerPath = void 0;
var node_path_1 = require("node:path");
/**
 * Make a caller-selected local path absolute without changing which file it
 * names. POSIX resolves `..` after following the preceding symlink, so lexical
 * normalization of `link/../file` can select a different file. On POSIX, only
 * interior `.` segments and repeated separators are removed, which never
 * change the named file; every `..` is kept for the filesystem to resolve, and
 * a trailing `/` or `/.` keeps its directory requirement as one trailing `/`.
 * A relative `cwd` is made absolute the same way. Win32 resolves `..`
 * lexically, so normalizing there is exact.
 */
var absoluteCallerPath = function (path, _a) {
    var _b = _a === void 0 ? {} : _a, _c = _b.cwd, cwd = _c === void 0 ? process.cwd() : _c, _d = _b.platform, platform = _d === void 0 ? process.platform : _d;
    if (platform === "win32")
        return node_path_1.win32.resolve(cwd, path);
    if (!node_path_1.posix.isAbsolute(path)) {
        var base = node_path_1.posix.isAbsolute(cwd)
            ? cwd
            : (0, exports.absoluteCallerPath)(cwd, { platform: platform });
        return (0, exports.absoluteCallerPath)("".concat(base, "/").concat(path), { platform: platform });
    }
    var segments = path
        .split("/")
        .filter(function (segment) { return segment !== "" && segment !== "."; });
    var directory = /\/\.?$/u.test(path) && segments.length > 0;
    return "/".concat(segments.join("/")).concat(directory ? "/" : "");
};
exports.absoluteCallerPath = absoluteCallerPath;
