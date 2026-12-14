"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adbHostFileName = void 0;
var WINDOWS_RESERVED_BASENAME = /^(?:con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?:\.|$)/iu;
/**
 * Derive the final component of a device POSIX path without normalizing the
 * source. A trailing slash has no filename and must not silently become the
 * preceding component as `basename` would make it.
 */
var adbHostFileName = function (devicePath, platform) {
    if (platform === void 0) { platform = process.platform; }
    if (devicePath === "" || devicePath.endsWith("/"))
        return { ok: false, reason: "empty_file_name" };
    if (devicePath.includes("\0"))
        return { ok: false, reason: "unsupported_character" };
    if (!devicePath.startsWith("/"))
        return { ok: false, reason: "not_absolute_path" };
    var fileName = devicePath.slice(devicePath.lastIndexOf("/") + 1);
    if (fileName === "." || fileName === "..")
        return { ok: false, reason: "dot_segment" };
    if (platform === "win32") {
        if (/[\\:*?"<>|]/u.test(fileName) || hasWindowsControl(fileName))
            return { ok: false, reason: "unsupported_character" };
        if (WINDOWS_RESERVED_BASENAME.test(fileName))
            return { ok: false, reason: "reserved_name" };
        if (/[. ]$/u.test(fileName))
            return { ok: false, reason: "trailing_dot_or_space" };
    }
    return { ok: true, fileName: fileName };
};
exports.adbHostFileName = adbHostFileName;
var hasWindowsControl = function (fileName) {
    for (var _i = 0, fileName_1 = fileName; _i < fileName_1.length; _i++) {
        var character = fileName_1[_i];
        var code = character.codePointAt(0);
        if (code > 0 && code < 0x20)
            return true;
    }
    return false;
};
