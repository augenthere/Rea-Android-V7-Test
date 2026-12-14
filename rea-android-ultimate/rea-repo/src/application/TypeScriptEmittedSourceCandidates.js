"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.typescriptEmittedSourceCandidates = void 0;
/** Emitted NodeNext suffixes and the TypeScript source counterparts they name. */
var EMITTED_SUFFIXES = [
    [".js", [".ts", ".tsx", ".d.ts"]],
    [".mjs", [".mts", ".d.mts"]],
    [".cjs", [".cts", ".d.cts"]],
    [".jsx", [".tsx", ".d.ts"]],
];
/**
 * Return TypeScript source counterparts for an explicit emitted filename.
 * Callers retain exact runtime-file precedence and must not use these for
 * directory/index, URL, HTML, or package target resolution.
 */
var typescriptEmittedSourceCandidates = function (sourcePath, candidate) {
    if (!/\.(?:ts|tsx|mts|cts)$/u.test(sourcePath))
        return [];
    var emitted = EMITTED_SUFFIXES.find(function (_a) {
        var suffix = _a[0];
        return candidate.endsWith(suffix);
    });
    if (emitted === undefined)
        return [];
    // Strip the matched suffix by length. posix.extname would miss dotfile
    // names such as ".js", whose whole basename is the emitted suffix itself.
    var stem = candidate.slice(0, candidate.length - emitted[0].length);
    return emitted[1].map(function (suffix) { return ({
        path: "".concat(stem).concat(suffix),
        kind: suffix.startsWith(".d.") ? "declaration" : "implementation",
    }); });
};
exports.typescriptEmittedSourceCandidates = typescriptEmittedSourceCandidates;
