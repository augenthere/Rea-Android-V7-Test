"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withoutEchoedPathHeader = void 0;
/**
 * Remove the header line otool and dyld_info print before a slice's output:
 * `<path>:`, `<path> (architecture <arch>):`, or `<path> [<arch>]:`. File
 * names may contain line breaks and tool keywords, so only the exact operand
 * path is stripped; output without that header is returned unchanged.
 */
var withoutEchoedPathHeader = function (output, path) {
    if (path === undefined || !output.startsWith(path))
        return output;
    var header = /^(?: \(architecture [^)\n]*\)| \[[^\]\n]*\])?:\r?\n/u.exec(output.slice(path.length));
    return header === null
        ? output
        : output.slice(path.length + header[0].length);
};
exports.withoutEchoedPathHeader = withoutEchoedPathHeader;
