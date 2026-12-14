"use strict";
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
exports.resolveWindowsProviderExecutable = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var splitWindowsPath = function (value) {
    var entries = [];
    var start = 0;
    var quoted = false;
    for (var index = 0; index < value.length; index += 1) {
        if (value[index] === '"')
            quoted = !quoted;
        else if (value[index] === ";" && !quoted) {
            entries.push(value.slice(start, index));
            start = index + 1;
        }
    }
    entries.push(value.slice(start));
    return entries.flatMap(function (entry) {
        if (entry.startsWith('"') && entry.endsWith('"') && entry.length >= 2)
            return [entry.slice(1, -1)];
        return entry.includes('"') ? [] : [entry];
    });
};
var isRegularFile = function (path) {
    try {
        return (0, node_fs_1.existsSync)(path) && (0, node_fs_1.statSync)(path).isFile();
    }
    catch (_a) {
        return false;
    }
};
/** Resolve Windows bare command names against the captured child environment. */
var resolveWindowsProviderExecutable = function (executable, environment, lookup) {
    var _a, _b, _c, _d, _e, _f;
    if (lookup === void 0) { lookup = {}; }
    var cwd = (_a = lookup.cwd) !== null && _a !== void 0 ? _a : process.cwd();
    var absolute = function () {
        var paths = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            paths[_i] = arguments[_i];
        }
        return node_path_1.win32.resolve.apply(node_path_1.win32, __spreadArray([cwd], paths, false));
    };
    if (node_path_1.win32.isAbsolute(executable) ||
        executable.includes("/") ||
        executable.includes("\\") ||
        node_path_1.win32.parse(executable).root !== "")
        return absolute(executable);
    var pathValue = (_c = (_b = environment.PATH) !== null && _b !== void 0 ? _b : environment.Path) !== null && _c !== void 0 ? _c : environment.path;
    if (pathValue === undefined)
        return executable;
    var pathEntries = splitWindowsPath(pathValue);
    var explicitExtension = node_path_1.win32.extname(executable).toLowerCase();
    if (explicitExtension !== "" && ![".com", ".exe"].includes(explicitExtension))
        return executable;
    var extensions = explicitExtension !== ""
        ? [""]
        : ((_e = (_d = environment.PATHEXT) !== null && _d !== void 0 ? _d : environment.PathExt) !== null && _e !== void 0 ? _e : ".COM;.EXE")
            .split(";")
            .filter(function (extension) {
            return [".com", ".exe"].includes(extension.toLowerCase());
        });
    for (var _i = 0, pathEntries_1 = pathEntries; _i < pathEntries_1.length; _i++) {
        var entry = pathEntries_1[_i];
        if (entry.length === 0)
            continue;
        for (var _g = 0, extensions_1 = extensions; _g < extensions_1.length; _g++) {
            var extension = extensions_1[_g];
            var candidate = absolute(entry, "".concat(executable).concat(extension));
            if (((_f = lookup.isFile) !== null && _f !== void 0 ? _f : isRegularFile)(candidate))
                return candidate;
        }
    }
    return executable;
};
exports.resolveWindowsProviderExecutable = resolveWindowsProviderExecutable;
