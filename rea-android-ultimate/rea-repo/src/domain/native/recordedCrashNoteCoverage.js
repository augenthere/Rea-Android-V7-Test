"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.recordedNoteCoverageIssues = recordedNoteCoverageIssues;
var align = function (size) { return ((size + 3n) / 4n) * 4n; };
var layoutMatches = function (note) {
    var start = BigInt(note.location.offset);
    var owner = BigInt(note.owner_location.bytes);
    var descriptor = BigInt(note.descriptor_location.bytes);
    return (BigInt(note.owner_location.offset) === start + 12n &&
        BigInt(note.descriptor_location.offset) === start + 12n + align(owner) &&
        BigInt(note.location.bytes) === 12n + align(owner) + align(descriptor));
};
var paddingMatches = function (item, segment) {
    var bytes = BigInt(item.location.bytes);
    var decodedLength = (item.bytes_base64.length / 4) * 3 -
        (item.bytes_base64.endsWith("==")
            ? 2
            : item.bytes_base64.endsWith("=")
                ? 1
                : 0);
    return (bytes > 0n &&
        bytes < 12n &&
        BigInt(decodedLength) === bytes &&
        /^A*={0,2}$/.test(item.bytes_base64) &&
        segment !== undefined &&
        BigInt(item.location.offset) + bytes ===
            BigInt(segment.offset) + BigInt(segment.file_size));
};
/** Require exact aligned note layouts and one complete, nonoverlapping physical coverage. */
function recordedNoteCoverageIssues(segments, notes, padding) {
    var _a;
    var issues = [];
    var bySegment = new Map();
    var all = [];
    var add = function (segment, range) {
        var _a;
        var ranges = (_a = bySegment.get(segment)) !== null && _a !== void 0 ? _a : [];
        ranges.push(range);
        bySegment.set(segment, ranges);
        all.push(range);
    };
    for (var _i = 0, notes_1 = notes; _i < notes_1.length; _i++) {
        var note = notes_1[_i];
        if (!layoutMatches(note))
            issues.push("Recorded note layout differs from its aligned header/owner/descriptor ranges.");
        add(note.segment_index, note.location);
    }
    for (var _b = 0, padding_1 = padding; _b < padding_1.length; _b++) {
        var item = padding_1[_b];
        if (!paddingMatches(item, segments[item.segment_index]))
            issues.push("Recorded note padding must be a short zero-filled segment tail.");
        add(item.segment_index, item.location);
    }
    var compare = function (left, right) {
        return BigInt(left.offset) < BigInt(right.offset)
            ? -1
            : BigInt(left.offset) > BigInt(right.offset)
                ? 1
                : 0;
    };
    var end = 0n;
    for (var _c = 0, _d = all.sort(compare); _c < _d.length; _c++) {
        var range = _d[_c];
        var start = BigInt(range.offset);
        if (start < end)
            issues.push("Physical recorded note/padding ranges overlap or repeat.");
        if (start + BigInt(range.bytes) > end)
            end = start + BigInt(range.bytes);
    }
    for (var _e = 0, segments_1 = segments; _e < segments_1.length; _e++) {
        var segment = segments_1[_e];
        if (segment.type !== "PT_NOTE")
            continue;
        var cursor = BigInt(segment.offset);
        for (var _f = 0, _g = ((_a = bySegment.get(segment.index)) !== null && _a !== void 0 ? _a : []).sort(compare); _f < _g.length; _f++) {
            var range = _g[_f];
            if (BigInt(range.offset) !== cursor)
                issues.push("Recorded note/padding ranges leave a gap or overlap in their segment.");
            cursor = BigInt(range.offset) + BigInt(range.bytes);
        }
        if (cursor !== BigInt(segment.offset) + BigInt(segment.file_size))
            issues.push("Recorded note/padding ranges do not completely cover their segment.");
    }
    return issues;
}
