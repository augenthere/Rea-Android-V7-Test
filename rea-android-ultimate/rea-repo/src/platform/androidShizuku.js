"use strict";
/**
 * Shizuku integration for Android (Termux/AndroidHarness) hosts.
 *
 * Shizuku grants ADB-shell (UID 2000) privileges to apps without root. On
 * Android, system commands such as `pm`, `am`, `logcat` and `dumpsys` require
 * those privileges; running them as the app UID fails with permission denied.
 *
 * Shizuku ships a `rish` shell loader that runs a command with Shizuku
 * privileges. This module detects `rish`, validates that the Shizuku service is
 * reachable, and exposes a helper to run commands through it.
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
exports.shizukuStatus = exports.shizukuShell = exports.shizukuAvailable = exports.findRish = void 0;
var node_fs_1 = require("node:fs");
var node_child_process_1 = require("node:child_process");
var node_path_1 = require("node:path");
var isExecutable = function (path) {
    try {
        (0, node_fs_1.accessSync)(path, node_fs_1.constants.F_OK | node_fs_1.constants.X_OK);
        return true;
    }
    catch (_a) {
        return false;
    }
};
/** Candidate rish loader locations. */
var RISH_CANDIDATES = [
    process.env.RISH_PATH,
    "/storage/emulated/0/Podcasts/rish",
    "/data/local/tmp/rish",
    "/data/local/tmp/androidharness-scratch/rish",
    "/data/user/0/com.androidharness.app/files/rish",
];
var findRish = function () {
    var _a;
    var fromPath = (_a = process.env.PATH) === null || _a === void 0 ? void 0 : _a.split(":").map(function (dir) { return (0, node_path_1.join)(dir, "rish"); }).find(isExecutable);
    if (fromPath !== undefined)
        return fromPath;
    return RISH_CANDIDATES.find(isExecutable);
};
exports.findRish = findRish;
var shizukuEnv = __assign(__assign({}, process.env), { RISH_APPLICATION_ID: "com.androidharness.app", MANAGER_APPLICATION_ID: "moe.shizuku.privileged.api" });
var shizukuAvailable = function () {
    var _a, _b;
    var rish = (0, exports.findRish)();
    if (rish === undefined)
        return false;
    try {
        var result = (0, node_child_process_1.spawnSync)(rish, ["-c", "id"], {
            encoding: "utf8",
            timeout: 15000,
            env: shizukuEnv,
            stdio: ["ignore", "pipe", "pipe"],
        });
        var output = "".concat((_a = result.stdout) !== null && _a !== void 0 ? _a : "", "\n").concat((_b = result.stderr) !== null && _b !== void 0 ? _b : "");
        return /uid=2000/u.test(output);
    }
    catch (_c) {
        return false;
    }
};
exports.shizukuAvailable = shizukuAvailable;
var shizukuShell = function (command, timeoutMs) {
    if (timeoutMs === void 0) { timeoutMs = 30000; }
    var rish = (0, exports.findRish)();
    if (rish === undefined)
        throw new Error("rish not found");
    return (0, node_child_process_1.execFileSync)(rish, ["-c", command], {
        encoding: "utf8",
        timeout: timeoutMs,
        env: shizukuEnv,
    });
};
exports.shizukuShell = shizukuShell;
var shizukuStatus = function () {
    var _a, _b, _c;
    var rish = (0, exports.findRish)();
    if (rish === undefined)
        return { available: false, rishPath: undefined, uid: undefined };
    try {
        var result = (0, node_child_process_1.spawnSync)(rish, ["-c", "id"], {
            encoding: "utf8",
            timeout: 15000,
            env: shizukuEnv,
            stdio: ["ignore", "pipe", "pipe"],
        });
        var output = "".concat((_a = result.stdout) !== null && _a !== void 0 ? _a : "", "\n").concat((_b = result.stderr) !== null && _b !== void 0 ? _b : "").trim();
        var uid = (_c = /uid=(\d+)/u.exec(output)) === null || _c === void 0 ? void 0 : _c[1];
        return { available: uid === "2000", rishPath: rish, uid: uid };
    }
    catch (_d) {
        return { available: false, rishPath: rish, uid: undefined };
    }
};
exports.shizukuStatus = shizukuStatus;
