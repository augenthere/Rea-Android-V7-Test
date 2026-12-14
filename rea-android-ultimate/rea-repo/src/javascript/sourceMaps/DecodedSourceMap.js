"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.decodeValidatedSourceMapLeaves = exports.isBeforeSourceMapLeafStop = void 0;
var trace_mapping_1 = require("@jridgewell/trace-mapping");
var SourceMapFormat_js_1 = require("./SourceMapFormat.js");
/** Determine whether a leaf-local mapping falls before its enclosing boundary. */
var isBeforeSourceMapLeafStop = function (leaf, line, column) {
    if (leaf.stop === null)
        return true;
    var generatedLine = leaf.offset.line + line;
    var generatedColumn = column + (line === 0 ? leaf.offset.column : 0);
    return (generatedLine < leaf.stop.line ||
        (generatedLine === leaf.stop.line && generatedColumn < leaf.stop.column));
};
exports.isBeforeSourceMapLeafStop = isBeforeSourceMapLeafStop;
/** Decode leaf mappings and validate producer indices before any consumer publishes them. */
var decodeValidatedSourceMapLeaves = function (leaves, mapUrl, check) {
    return leaves.map(function (leaf) {
        check === null || check === void 0 ? void 0 : check();
        var map = new trace_mapping_1.TraceMap(leaf.codecMap, mapUrl);
        var rows = (0, trace_mapping_1.decodedMappings)(map);
        for (var _i = 0, _a = rows.entries(); _i < _a.length; _i++) {
            var _b = _a[_i], line = _b[0], row = _b[1];
            if ((line & 255) === 0)
                check === null || check === void 0 ? void 0 : check();
            for (var _c = 0, row_1 = row; _c < row_1.length; _c++) {
                var segment = row_1[_c];
                var generatedLine = leaf.offset.line + line;
                var generatedColumn = segment[0] + (line === 0 ? leaf.offset.column : 0);
                if (!Number.isSafeInteger(generatedLine) ||
                    !Number.isSafeInteger(generatedColumn) ||
                    ![1, 4, 5].includes(segment.length) ||
                    segment.some(function (value) { return !Number.isSafeInteger(value) || value < 0; }) ||
                    (segment.length !== 1 && segment[1] >= leaf.map.sources.length) ||
                    (segment.length === 5 && segment[4] >= leaf.map.names.length))
                    throw new SourceMapFormat_js_1.SourceMapFormatFailure("format", "Decoded local or absolute position, source index or name index is invalid.");
            }
        }
        return { leaf: leaf, map: map, rows: rows, resolvedSources: map.resolvedSources };
    });
};
exports.decodeValidatedSourceMapLeaves = decodeValidatedSourceMapLeaves;
