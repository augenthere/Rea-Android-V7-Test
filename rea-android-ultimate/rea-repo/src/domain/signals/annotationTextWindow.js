"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.windowAnnotationText = void 0;
/** Page literal LF-separated display lines without interpreting annotation semantics. */
var windowAnnotationText = function (text, offset, limit) {
    var total = 0;
    var returned = 0;
    var start = text.length;
    var end = text.length;
    for (var from = 0; from < text.length;) {
        var newline = text.indexOf("\n", from);
        var next = newline < 0 ? text.length : newline + 1;
        if (total === offset)
            start = from;
        if (total >= offset && (limit === null || returned < limit)) {
            end = next;
            returned++;
        }
        total++;
        from = next;
    }
    return {
        // Copy partial windows so retained Evidence does not retain the full producer
        // string. UTF-16 preserves every source code unit, including lone surrogates.
        annotations_text: start === 0 && end === text.length
            ? text
            : Buffer.from(text.slice(start, end), "utf16le").toString("utf16le"),
        output_window: {
            total_lines: total,
            returned_lines: returned,
            has_more: Math.min(offset, total) + returned < total,
        },
    };
};
exports.windowAnnotationText = windowAnnotationText;
