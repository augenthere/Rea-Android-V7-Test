"use strict";
/**
 * Host-platform helpers for environments where `process.platform` is not one
 * of the desktop values REA historically assumed (linux/darwin/win32).
 *
 * Android (Termux/AndroidHarness) reports `process.platform === "android"`.
 * Centralising the checks here keeps provider host gates, temp-directory
 * resolution, and spawn behaviour consistent instead of scattering string
 * comparisons across the codebase.
 */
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
exports.isSupportedAnalysisHost = exports.defaultAndroidJvmHeapMib = exports.androidJvmArguments = exports.withAndroidChildProcessEnv = exports.androidChildProcessEnv = exports.resolveWritableTempDir = exports.isLinuxHost = exports.isMacHost = exports.isWindowsHost = exports.isAndroidHost = void 0;
var node_fs_1 = require("node:fs");
var node_os_1 = require("node:os");
var node_path_1 = require("node:path");
var isAndroidHost = function () { return process.platform === "android"; };
exports.isAndroidHost = isAndroidHost;
var isWindowsHost = function () { return process.platform === "win32"; };
exports.isWindowsHost = isWindowsHost;
var isMacHost = function () { return process.platform === "darwin"; };
exports.isMacHost = isMacHost;
var isLinuxHost = function () {
    return process.platform === "linux" || process.platform === "android";
};
exports.isLinuxHost = isLinuxHost;
/**
 * Candidate writable temp directories on an Android host, in priority order.
 * Mirrors the layout used by AndroidHarness (app-private Linux prefix) and
 * Termux, falling back to the system temp location.
 */
var ANDROID_TEMP_CANDIDATES = [
    process.env.TMPDIR,
    process.env.TMP,
    process.env.TEMP,
    "/data/user/0/com.androidharness.app/files/linux/tmp",
    "/data/local/tmp/androidharness-scratch",
    "/data/local/tmp",
];
var isWritableDir = function (path) {
    try {
        (0, node_fs_1.accessSync)(path, node_fs_1.constants.W_OK);
        return true;
    }
    catch (_a) {
        return false;
    }
};
/**
 * Resolve a writable temporary directory for the current host.
 *
 * On Android the default `os.tmpdir()` often points at a non-existent or
 * non-writable `/tmp`, so we probe a prioritised list of known-writable
 * locations and fall back to `os.tmpdir()` (which is correct on desktop).
 */
var resolveWritableTempDir = function () {
    if ((0, exports.isAndroidHost)()) {
        for (var _i = 0, ANDROID_TEMP_CANDIDATES_1 = ANDROID_TEMP_CANDIDATES; _i < ANDROID_TEMP_CANDIDATES_1.length; _i++) {
            var candidate = ANDROID_TEMP_CANDIDATES_1[_i];
            if (candidate !== undefined && candidate.length > 0 && (0, node_path_1.isAbsolute)(candidate) && isWritableDir(candidate)) {
                return candidate;
            }
        }
        // Last resort: try to create/use the app-private path even if the probe
        // failed (the caller is expected to mkdir it).
        var fallback = "/data/user/0/com.androidharness.app/files/linux/tmp";
        return fallback;
    }
    return (0, node_os_1.tmpdir)();
};
exports.resolveWritableTempDir = resolveWritableTempDir;
/**
 * Environment variables that should be propagated to child processes on an
 * Android host so the Termux exec interceptor and Android linker resolve
 * correctly. Returns an empty object on non-Android hosts.
 */
var androidChildProcessEnv = function () {
    if (!(0, exports.isAndroidHost)())
        return {};
    var result = {};
    var prefix = process.env.PREFIX;
    if (prefix !== undefined && prefix.length > 0) {
        result.LD_PRELOAD = "".concat(prefix, "/lib/libtermux-exec-ld-preload.so");
        result.TERMUX_EXEC__PROC_SELF_EXE = process.execPath;
    }
    var temp = (0, exports.resolveWritableTempDir)();
    result.TMPDIR = temp;
    result.TMP = temp;
    result.TEMP = temp;
    return result;
};
exports.androidChildProcessEnv = androidChildProcessEnv;
/**
 * Merge Android child-process environment variables into a base environment.
 * On non-Android hosts returns the base unchanged.
 */
var withAndroidChildProcessEnv = function (base) {
    if (!(0, exports.isAndroidHost)())
        return base;
    var extra = (0, exports.androidChildProcessEnv)();
    // If the caller passed an `env` object, merge the Android extras into it
    // instead of replacing the whole environment.
    var mergedEnv = base.env === undefined
        ? __assign(__assign({}, process.env), extra) : __assign(__assign({}, base.env), extra);
    return __assign(__assign({}, base), { env: mergedEnv });
};
exports.withAndroidChildProcessEnv = withAndroidChildProcessEnv;
/**
 * JVM arguments that must be injected for Android hosts (writable tmpdir).
 */
var androidJvmArguments = function () {
    if (!(0, exports.isAndroidHost)())
        return [];
    return ["-Djava.io.tmpdir=".concat((0, exports.resolveWritableTempDir)())];
};
exports.androidJvmArguments = androidJvmArguments;
/**
 * Suggest a conservative JVM heap (in MiB) for an Android host, based on
 * available memory. Returns undefined on non-Android hosts or when memory
 * cannot be determined, so callers keep their existing defaults.
 */
var defaultAndroidJvmHeapMib = function () {
    if (!(0, exports.isAndroidHost)())
        return undefined;
    try {
        var meminfo = (0, node_fs_1.readFileSync)("/proc/meminfo", "utf8");
        var match = /^MemAvailable:\s*(\d+)\s*kB/mu.exec(meminfo);
        if (match === null)
            return undefined;
        var availableKb = Number(match[1]);
        if (!Number.isFinite(availableKb) || availableKb <= 0)
            return undefined;
        // Use ~25% of available memory, clamped to a sane phone range.
        var mib = Math.floor((availableKb / 1024) * 0.25);
        return Math.min(Math.max(mib, 256), 2048);
    }
    catch (_a) {
        return undefined;
    }
};
exports.defaultAndroidJvmHeapMib = defaultAndroidJvmHeapMib;
/**
 * Returns true when the given platform string is one REA can run analysis on.
 * Keeps the definition in one place so provider host gates stay consistent.
 */
var isSupportedAnalysisHost = function (platform) {
    if (platform === void 0) { platform = process.platform; }
    if (platform === "linux" || platform === "darwin" || platform === "android")
        return true;
    if (platform === "win32")
        return true; // x64 checked separately by callers
    return false;
};
exports.isSupportedAnalysisHost = isSupportedAnalysisHost;
