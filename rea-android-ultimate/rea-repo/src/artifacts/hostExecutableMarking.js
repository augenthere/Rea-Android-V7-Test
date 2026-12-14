"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hostExecutableMarking = void 0;
var node_path_1 = require("node:path");
/** Extensions Windows launches directly through CreateProcess or cmd.exe. */
var windowsLaunchableExtensions = new Set([".bat", ".cmd", ".com", ".exe"]);
/**
 * Whether a host filesystem entry carries the host's executable marking.
 *
 * POSIX hosts mark executability with permission bits. Windows has no execute
 * bit (Node reports file modes from the read-only attribute alone), so it marks
 * launchable files by extension instead.
 */
var hostExecutableMarking = function (path, metadata, platform) {
    if (platform === void 0) { platform = process.platform; }
    return platform === "win32"
        ? metadata.isFile() &&
            windowsLaunchableExtensions.has((0, node_path_1.extname)(path).toLowerCase())
        : typeof metadata.mode === "bigint"
            ? (metadata.mode & 73n) !== 0n
            : (metadata.mode & 73) !== 0;
};
exports.hostExecutableMarking = hostExecutableMarking;
