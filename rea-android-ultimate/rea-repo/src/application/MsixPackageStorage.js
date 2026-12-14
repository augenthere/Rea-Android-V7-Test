"use strict";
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
exports.packageReadTargetChanged = exports.redirectedWriteBlocker = exports.packagePrivateLauncherBlocker = exports.packagePrivateStorageFamily = exports.msixPackagesDirectory = exports.windowsAppDataRoots = void 0;
var promises_1 = require("node:fs/promises");
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var result_js_1 = require("../domain/result.js");
/** Windows' roaming and local application data roots; empty means unset. */
var windowsAppDataRoots = function (home, env) { return ({
    roaming: env.APPDATA || (0, node_path_1.join)(home, "AppData", "Roaming"),
    local: env.LOCALAPPDATA || (0, node_path_1.join)(home, "AppData", "Local"),
}); };
exports.windowsAppDataRoots = windowsAppDataRoots;
/** The per-user root of MSIX package data containers. */
var msixPackagesDirectory = function (home, env) { return (0, node_path_1.join)((0, exports.windowsAppDataRoots)(home, env).local, "Packages"); };
exports.msixPackagesDirectory = msixPackagesDirectory;
/** Whether `path` is `root` or inside it, using the host's path comparison. */
var pathWithin = function (path, root) {
    var inner = (0, node_path_1.relative)(root, path);
    return (inner === "" ||
        (inner !== ".." && !inner.startsWith("..".concat(node_path_1.sep)) && !(0, node_path_1.isAbsolute)(inner)));
};
/**
 * Name the package whose private `LocalCache` holds a canonical path. Its
 * processes see those files at virtual AppData locations; other processes do
 * not, and Windows removes them with the package.
 */
var packagePrivateStorageFamily = function (canonicalPath, packagesDirectory) {
    if (!pathWithin(canonicalPath, packagesDirectory))
        return undefined;
    var _a = (0, node_path_1.relative)(packagesDirectory, canonicalPath).split(/[\\/]/u), family = _a[0], storage = _a[1];
    return family !== undefined &&
        family !== "" &&
        (storage === null || storage === void 0 ? void 0 : storage.toLowerCase()) === "localcache"
        ? family
        : undefined;
};
exports.packagePrivateStorageFamily = packagePrivateStorageFamily;
/**
 * Explain why setup must not register a launcher that exists only in one
 * package's private storage. Other clients could not start it, and doctor
 * outside that package could not verify it.
 */
var packagePrivateLauncherBlocker = function (command, packagesDirectory, canonicalPath) {
    if (canonicalPath === void 0) { canonicalPath = node_fs_1.realpathSync.native; }
    // Compare canonical forms: a short-name, junctioned or substituted profile
    // spells the same directory differently.
    var packages = packagesDirectory;
    try {
        packages = canonicalPath(packagesDirectory);
    }
    catch (cause) {
        // Without package storage, the spelled path is the only comparison.
        void cause;
    }
    for (var _i = 0, command_1 = command; _i < command_1.length; _i++) {
        var part = command_1[_i];
        if (!(0, node_path_1.isAbsolute)(part))
            continue;
        var resolved = void 0;
        try {
            resolved = canonicalPath(part);
        }
        catch (cause) {
            // A launcher that cannot be resolved is not evidence of package storage.
            void cause;
            continue;
        }
        var family = (0, exports.packagePrivateStorageFamily)(resolved, packages);
        if (family !== undefined)
            return "The REA launcher ".concat(part, " is stored at ").concat(resolved, ", inside the private storage of MSIX package ").concat(family, ". Only processes started by that app can see it at ").concat(part, ", and Windows removes it with the package, so other clients could not start this registration. Install REA from a terminal that the app did not start (for example with `npm install -g rea-agents`), then rerun setup from that terminal.");
    }
    return undefined;
};
exports.packagePrivateLauncherBlocker = packagePrivateLauncherBlocker;
/**
 * Explain why this process must not write `targets`: the running package
 * started it, so writes under its virtualized roots land in that package's
 * private storage, which the targets' owners never read.
 */
var canonicalDestination = function (path, canonicalPath) {
    var ancestor = path;
    var missing = [];
    while (true) {
        try {
            return (0, result_js_1.ok)(node_path_1.join.apply(void 0, __spreadArray([canonicalPath(ancestor)], missing, false)));
        }
        catch (cause) {
            if (cause instanceof Error &&
                "code" in cause &&
                (cause.code === "ENOENT" || cause.code === "ENOTDIR") &&
                (0, node_path_1.dirname)(ancestor) !== ancestor) {
                missing.unshift((0, node_path_1.basename)(ancestor));
                ancestor = (0, node_path_1.dirname)(ancestor);
                continue;
            }
            return (0, result_js_1.err)({
                path: path,
                detail: cause instanceof Error ? cause.message : String(cause),
            });
        }
    }
};
var redirectedWriteBlocker = function (view, targets, operation, canonicalPath) {
    if (canonicalPath === void 0) { canonicalPath = node_fs_1.realpathSync.native; }
    if ((view === null || view === void 0 ? void 0 : view.processView) !== "redirected" || targets.length === 0)
        return undefined;
    var roots = [];
    var redirected = [];
    for (var _i = 0, _a = view.virtualizedRoots; _i < _a.length; _i++) {
        var root = _a[_i];
        var resolved = canonicalDestination(root, canonicalPath);
        if (!resolved.ok)
            return "Cannot establish the MSIX write location for ".concat(resolved.error.path, ": ").concat(resolved.error.detail, ". Rerun ").concat(operation, " from a terminal that this app did not start.");
        roots.push(resolved.value);
    }
    var _loop_1 = function (target) {
        var resolved = canonicalDestination(target, canonicalPath);
        if (!resolved.ok)
            return { value: "Cannot establish the MSIX write location for ".concat(resolved.error.path, ": ").concat(resolved.error.detail, ". Rerun ").concat(operation, " from a terminal that this app did not start.") };
        if (roots.some(function (root) { return pathWithin(resolved.value, root); }))
            redirected.push(target);
    };
    for (var _b = 0, targets_1 = targets; _b < targets_1.length; _b++) {
        var target = targets_1[_b];
        var state_1 = _loop_1(target);
        if (typeof state_1 === "object")
            return state_1.value;
    }
    if (redirected.length === 0)
        return undefined;
    return "This process was started by MSIX package ".concat(view.packageFamilyName, ", which redirects its writes under ").concat(view.virtualizedRoots.join(" and "), " into the package's private storage. Changes to ").concat(redirected.join(", "), " would not reach the files other apps read. Rerun ").concat(operation, " from a terminal that this app did not start.");
};
exports.redirectedWriteBlocker = redirectedWriteBlocker;
/**
 * Whether the package began reading its private copy after the AppData file
 * was chosen, for example by saving its settings when it quit.
 */
var packageReadTargetChanged = function (view, configPath) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (configPath !== view.appDataConfigPath)
                    return [2 /*return*/, (0, result_js_1.ok)(false)];
                _a.label = 1;
            case 1:
                _a.trys.push([1, 3, , 4]);
                return [4 /*yield*/, (0, promises_1.lstat)(view.privateConfigPath)];
            case 2:
                _a.sent();
                return [2 /*return*/, (0, result_js_1.ok)(true)];
            case 3:
                cause_1 = _a.sent();
                if (cause_1 instanceof Error &&
                    "code" in cause_1 &&
                    (cause_1.code === "ENOENT" || cause_1.code === "ENOTDIR"))
                    return [2 /*return*/, (0, result_js_1.ok)(false)];
                return [2 /*return*/, (0, result_js_1.err)({
                        _tag: "MsixReadTargetInspectionFailure",
                        path: view.privateConfigPath,
                        detail: cause_1 instanceof Error ? cause_1.message : String(cause_1),
                        cause: cause_1,
                    })];
            case 4: return [2 /*return*/];
        }
    });
}); };
exports.packageReadTargetChanged = packageReadTargetChanged;
