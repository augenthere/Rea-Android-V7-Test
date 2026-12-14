"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.webSourceOffset = void 0;
/** Verify a selected position against actual text without splitting the whole source. */
var webSourceOffset = function (text, position) {
    if (!Number.isSafeInteger(position.line) ||
        position.line < 1 ||
        !Number.isSafeInteger(position.column) ||
        position.column < 0)
        return undefined;
    var line = 1;
    var start = 0;
    for (var _i = 0, _a = text.matchAll(/\r\n?|\n|\u2028|\u2029/gu); _i < _a.length; _i++) {
        var boundary = _a[_i];
        if (line === position.line)
            return position.column <= boundary.index - start
                ? start + position.column
                : undefined;
        line += 1;
        start = boundary.index + boundary[0].length;
    }
    return line === position.line && position.column <= text.length - start
        ? start + position.column
        : undefined;
};
exports.webSourceOffset = webSourceOffset;
