"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ghidraSessionRoot = void 0;
var node_path_1 = require("node:path");
var node_os_1 = require("node:os");
/** Session roots may not contain a dot-prefixed path element. */
var hasDotPrefixElement = function (directory) {
    return (0, node_path_1.resolve)(directory)
        .split(node_path_1.sep)
        .some(function (element) { return element.startsWith("."); });
};
/** Nearest ancestor of `directory`, inclusive, that has no dot-prefixed element. */
var nearestSafeAncestor = function (directory) {
    var current = (0, node_path_1.resolve)(directory);
    for (;;) {
        if (!hasDotPrefixElement(current))
            return current;
        var parent_1 = (0, node_path_1.dirname)(current);
        if (parent_1 === current)
            return undefined;
        current = parent_1;
    }
};
/**
 * Select a session root usable as the parent of a Ghidra project path.
 *
 * Ghidra validates every project path element with `NamingUtilities.checkName`
 * and aborts the headless analyzer on any element that starts with `.`, so an
 * inherited `TMPDIR` such as `~/.cache/<tool>` fails every Ghidra operation
 * with a generic analysis failure. Prefer the inherited base when it is usable,
 * then a dot-free platform temp directory, then the nearest dot-free ancestor.
 */
var ghidraSessionRoot = function (options) {
    var _a, _b, _c, _d;
    if (options === void 0) { options = {}; }
    var base = (0, node_path_1.resolve)((_a = options.base) !== null && _a !== void 0 ? _a : (0, node_os_1.tmpdir)());
    if (!hasDotPrefixElement(base))
        return base;
    var platform = (_b = options.platform) !== null && _b !== void 0 ? _b : process.platform;
    var fallback = (_c = options.fallback) !== null && _c !== void 0 ? _c : (platform === "win32" ? undefined : "/tmp");
    if (fallback !== undefined &&
        (0, node_path_1.isAbsolute)(fallback) &&
        !hasDotPrefixElement(fallback))
        return (0, node_path_1.resolve)(fallback);
    return (_d = nearestSafeAncestor(base)) !== null && _d !== void 0 ? _d : base;
};
exports.ghidraSessionRoot = ghidraSessionRoot;
