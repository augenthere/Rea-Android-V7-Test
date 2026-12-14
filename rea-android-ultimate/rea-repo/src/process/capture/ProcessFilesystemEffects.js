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
exports.classifyFilesystemEffects = void 0;
var node_path_1 = require("node:path");
var unobservedAbsenceReason = function (path, phase, completeRoots, filesByPath) {
    var _a, _b;
    var alias = path.slice(0, path.indexOf(":"));
    if (!completeRoots.has(alias))
        return "The ".concat(phase, " snapshot did not exhaust path enumeration under ").concat(alias, "; absence remains unknown.");
    var rootPath = "".concat(alias, ":.");
    if (path !== rootPath && ((_a = filesByPath.get(rootPath)) === null || _a === void 0 ? void 0 : _a.type) === "symlink")
        return "The ".concat(phase, " snapshot did not follow the symbolic link at ").concat(rootPath, "; descendant absence remains unknown.");
    for (var index = path.lastIndexOf(node_path_1.sep); index > 0; index = path.lastIndexOf(node_path_1.sep, index - 1)) {
        var parent_1 = path.slice(0, index);
        if (((_b = filesByPath.get(parent_1)) === null || _b === void 0 ? void 0 : _b.type) === "symlink")
            return "The ".concat(phase, " snapshot did not follow the symbolic link at ").concat(parent_1, "; descendant absence remains unknown.");
    }
    return undefined;
};
/** Classify effects only from observed path absence, metadata, and content hashes. */
var classifyFilesystemEffects = function (before, after) {
    var beforeByPath = new Map(before.files.map(function (file) { return [file.path, file]; }));
    var afterByPath = new Map(after.files.map(function (file) { return [file.path, file]; }));
    var beforeCompleteRoots = new Set(before.completeRoots);
    var afterCompleteRoots = new Set(after.completeRoots);
    return __spreadArray([], new Set(__spreadArray(__spreadArray([], beforeByPath.keys(), true), afterByPath.keys(), true)), true).sort()
        .map(function (path) {
        var _a, _b;
        var beforeFile = (_a = beforeByPath.get(path)) !== null && _a !== void 0 ? _a : null;
        var afterFile = (_b = afterByPath.get(path)) !== null && _b !== void 0 ? _b : null;
        var reason = beforeFile === null
            ? unobservedAbsenceReason(path, "before", beforeCompleteRoots, beforeByPath)
            : afterFile === null
                ? unobservedAbsenceReason(path, "after", afterCompleteRoots, afterByPath)
                : undefined;
        if (reason !== undefined)
            return {
                path: path,
                status: "unknown",
                before: beforeFile,
                after: afterFile,
                reason: reason,
            };
        if (beforeFile === null) {
            if (afterFile === null)
                throw new TypeError("Filesystem effect ".concat(path, " has no file state"));
            return {
                path: path,
                status: "created",
                before: null,
                after: afterFile,
            };
        }
        if (afterFile === null)
            return {
                path: path,
                status: "deleted",
                before: beforeFile,
                after: null,
            };
        var metadataChanged = beforeFile.type !== afterFile.type ||
            beforeFile.mode !== afterFile.mode ||
            beforeFile.size !== afterFile.size ||
            beforeFile.symlink_target !== afterFile.symlink_target;
        if (!metadataChanged &&
            beforeFile.type === "file" &&
            afterFile.type === "file" &&
            (beforeFile.sha256 === null || afterFile.sha256 === null))
            return {
                path: path,
                status: "unknown",
                before: beforeFile,
                after: afterFile,
                reason: "A file content hash is unavailable in at least one snapshot; matching metadata does not establish unchanged contents.",
            };
        return {
            path: path,
            status: metadataChanged || beforeFile.sha256 !== afterFile.sha256
                ? "modified"
                : "unchanged",
            before: beforeFile,
            after: afterFile,
        };
    });
};
exports.classifyFilesystemEffects = classifyFilesystemEffects;
