"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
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
exports.inspectSourceMapValue = exports.inspectSourceMap = exports.SourceMapFormatFailure = void 0;
var zod_1 = require("zod");
var webSourceLocation_js_1 = require("../../domain/webSourceLocation.js");
var sourceMapEnvelope_js_1 = require("../../domain/sourceMapEnvelope.js");
var leafSchema = zod_1.z.object({
    version: zod_1.z.literal(3),
    file: zod_1.z.string().nullable().optional(),
    sourceRoot: zod_1.z.string().nullable().optional(),
    sources: zod_1.z.array(zod_1.z.string().nullable()),
    sourcesContent: zod_1.z.array(zod_1.z.string().nullable()).nullable().optional(),
    names: zod_1.z.array(zod_1.z.string()).default([]),
    mappings: zod_1.z.string().regex(/^[A-Za-z0-9+/,;]*$/u),
    ignoreList: zod_1.z.array(zod_1.z.number().int().min(0)).optional(),
    x_google_ignoreList: zod_1.z.array(zod_1.z.number().int().min(0)).optional(),
});
var mapHeaderSchema = zod_1.z.object({
    version: zod_1.z.literal(3),
    file: zod_1.z.string().nullable().optional(),
    sections: zod_1.z.unknown().optional(),
});
var sectionSchema = zod_1.z.object({
    offset: zod_1.z.object({
        line: zod_1.z.number().int().min(0).max(Number.MAX_SAFE_INTEGER),
        column: zod_1.z.number().int().min(0).max(Number.MAX_SAFE_INTEGER),
    }),
    map: zod_1.z.unknown().optional(),
    url: zod_1.z.string().optional(),
});
var indexedSchema = zod_1.z.object({
    version: zod_1.z.literal(3),
    sections: zod_1.z.array(sectionSchema),
});
/** A decoder-profile failure with an actionable producer constraint. */
var SourceMapFormatFailure = /** @class */ (function (_super) {
    __extends(SourceMapFormatFailure, _super);
    function SourceMapFormatFailure(reason, message) {
        var _this = _super.call(this, message) || this;
        _this.reason = reason;
        return _this;
    }
    return SourceMapFormatFailure;
}(Error));
exports.SourceMapFormatFailure = SourceMapFormatFailure;
var codecLeaf = function (map) { return (__assign(__assign(__assign(__assign(__assign(__assign(__assign({ version: 3 }, (map.file === undefined ? {} : { file: map.file })), (typeof map.sourceRoot === "string" ? { sourceRoot: map.sourceRoot } : {})), { sources: map.sources }), (map.sourcesContent == null ? {} : { sourcesContent: map.sourcesContent })), { names: map.names, mappings: map.mappings }), (map.ignoreList === undefined ? {} : { ignoreList: map.ignoreList })), (map.x_google_ignoreList === undefined
    ? {}
    : { x_google_ignoreList: map.x_google_ignoreList }))); };
var compare = function (a, b) {
    return a.line - b.line || a.column - b.column;
};
var addOffset = function (base, offset) {
    var result = {
        line: base.line + offset.line,
        column: offset.column + (offset.line === 0 ? base.column : 0),
    };
    if (!Number.isSafeInteger(result.line) ||
        !Number.isSafeInteger(result.column) ||
        result.line >= webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.decodedRows)
        throw new SourceMapFormatFailure("limit", "Indexed offset exceeds the 262144 generated-row decoder budget.");
    return result;
};
var consumeRecords = function (budget, count) {
    if (count > webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.decodedRecords - budget.records)
        throw new SourceMapFormatFailure("limit", "Source-map structure exceeds the ".concat(webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.decodedRecords, "-record decoder budget."));
    budget.records += count;
};
var addSections = function (node, pending, budget, options) {
    var _a, _b;
    (_a = options.check) === null || _a === void 0 ? void 0 : _a.call(options);
    var header = mapHeaderSchema.parse(node.value);
    if (!Array.isArray(header.sections))
        throw new SourceMapFormatFailure("format", "Indexed source-map sections must be an array.");
    consumeRecords(budget, header.sections.length);
    var sections = indexedSchema.parse(node.value).sections;
    for (var _i = 0, _c = sections.entries(); _i < _c.length; _i++) {
        var _d = _c[_i], index = _d[0], section = _d[1];
        if ((index & 255) === 0)
            (_b = options.check) === null || _b === void 0 ? void 0 : _b.call(options);
        var previous = sections[index - 1];
        if (previous !== undefined && compare(section.offset, previous.offset) <= 0)
            throw new SourceMapFormatFailure("format", "Indexed section offsets must be strictly increasing.");
        if (section.url !== undefined)
            throw new SourceMapFormatFailure("unsupported", "External source-map section URL is not fetched: ".concat(section.url));
        if (section.map === undefined)
            throw new SourceMapFormatFailure("format", "Indexed section requires an embedded map.");
    }
    for (var index = sections.length - 1; index >= 0; index -= 1) {
        var section = sections[index];
        if (section === undefined)
            continue;
        var next = sections[index + 1];
        var nextOffset = next === undefined ? null : addOffset(node.offset, next.offset);
        var stop_1 = nextOffset === null
            ? node.stop
            : node.stop === null || compare(nextOffset, node.stop) < 0
                ? nextOffset
                : node.stop;
        var offset = addOffset(node.offset, section.offset);
        if (node.stop !== null && compare(offset, node.stop) >= 0)
            throw new SourceMapFormatFailure("format", "Nested source-map section overlaps its enclosing boundary.");
        pending.push({
            value: section.map,
            path: __spreadArray(__spreadArray([], node.path, true), [index], false),
            offset: offset,
            stop: stop_1,
        });
    }
};
var inspectMappingLayout = function (mappings, check) {
    var lines = 1;
    var segments = 0;
    var components = 0;
    var inSegment = false;
    var continued = false;
    var digits = 0;
    var finish = function () {
        if (continued)
            throw new SourceMapFormatFailure("format", "Source-map VLQ ends with an unfinished continuation.");
        if (inSegment && ![1, 4, 5].includes(components))
            throw new SourceMapFormatFailure("format", "Source-map segment requires one, four or five VLQ components.");
    };
    var index = 0;
    for (var _i = 0, mappings_1 = mappings; _i < mappings_1.length; _i++) {
        var character = mappings_1[_i];
        if ((index++ & 0x3fff) === 0)
            check === null || check === void 0 ? void 0 : check();
        if (character === "," || character === ";") {
            finish();
            inSegment = false;
            components = 0;
            if (character === ";")
                lines += 1;
        }
        else {
            digits += 1;
            if ((digits === 7 && !/[A-Dg-j]/u.test(character)) ||
                (digits > 7 && character !== "A" && character !== "g"))
                throw new SourceMapFormatFailure("format", "Source-map VLQ exceeds the format's 32-bit quantity representation.");
            if (!inSegment)
                segments += 1;
            inSegment = true;
            continued = /[g-z0-9+/]/u.test(character);
            if (!continued) {
                components += 1;
                digits = 0;
            }
        }
        if (segments > webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.decodedSegments ||
            lines > webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.decodedRows)
            throw new SourceMapFormatFailure("limit", "Source-map layout exceeds the 262144 segment/generated-row decoder budget.");
    }
    finish();
    return { lines: lines, segments: segments };
};
var inspectLeaf = function (node, budget, options) {
    var _a, _b;
    (_a = options.check) === null || _a === void 0 ? void 0 : _a.call(options);
    consumeRecords(budget, 1);
    if (typeof node.value !== "object" ||
        node.value === null ||
        Array.isArray(node.value))
        return leafSchema.parse(node.value);
    var rawMap = node.value;
    var rawSources = rawMap.sources;
    var rawNames = rawMap.names;
    var rawContents = rawMap.sourcesContent;
    consumeRecords(budget, Array.isArray(rawSources) ? rawSources.length : 0);
    consumeRecords(budget, Array.isArray(rawNames) ? rawNames.length : 0);
    consumeRecords(budget, Array.isArray(rawContents) ? rawContents.length : 0);
    (_b = options.check) === null || _b === void 0 ? void 0 : _b.call(options);
    var leaf = leafSchema.parse(node.value);
    var layout = inspectMappingLayout(leaf.mappings, options.check);
    consumeRecords(budget, layout.segments + layout.lines);
    if (layout.segments > webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.decodedSegments ||
        node.offset.line + layout.lines > webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.decodedRows)
        throw new SourceMapFormatFailure("limit", "Source-map layout exceeds the 262144 segment/generated-row decoder budget.");
    return leaf;
};
/** Validate structure before allocation, retaining raw declarations and section boundaries. */
var inspectSourceMap = function (text) {
    var jsonText = (0, sourceMapEnvelope_js_1.sourceMapJsonText)(text);
    var value = JSON.parse(jsonText);
    return (0, exports.inspectSourceMapValue)(value);
};
exports.inspectSourceMap = inspectSourceMap;
/** Return validated leaves when a consumer needs decoded rows after preflight. */
var inspectSourceMapValue = function (value, options) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j;
    if (options === void 0) { options = {}; }
    (_a = options.check) === null || _a === void 0 ? void 0 : _a.call(options);
    var root = mapHeaderSchema.parse(value);
    var declarations = [];
    var leaves = [];
    var pending = [
        { value: value, path: [], offset: { line: 0, column: 0 }, stop: null },
    ];
    var budget = (_b = options.budget) !== null && _b !== void 0 ? _b : { records: 0 };
    while (pending.length > 0) {
        (_c = options.check) === null || _c === void 0 ? void 0 : _c.call(options);
        var node = pending.pop();
        if (node === undefined)
            break;
        if (node.path.length > webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.sectionDepth)
            throw new SourceMapFormatFailure("limit", "Indexed source-map nesting exceeds the 64-level decoder stack budget.");
        if (mapHeaderSchema.parse(node.value).sections !== undefined) {
            addSections(node, pending, budget, options);
            continue;
        }
        var leaf = inspectLeaf(node, budget, options);
        leaves.push({
            map: leaf,
            codecMap: codecLeaf(leaf),
            offset: node.offset,
            stop: node.stop,
        });
        if (options.profile !== "browser-collection") {
            var ignoredSources = new Set((_e = (_d = leaf.ignoreList) !== null && _d !== void 0 ? _d : leaf.x_google_ignoreList) !== null && _e !== void 0 ? _e : []);
            for (var _i = 0, _k = leaf.sources.entries(); _i < _k.length; _i++) {
                var _l = _k[_i], sourceIndex = _l[0], source = _l[1];
                declarations.push({
                    sectionPath: node.path,
                    sourceIndex: sourceIndex,
                    source: source,
                    root: (_f = leaf.sourceRoot) !== null && _f !== void 0 ? _f : null,
                    content: (_h = (_g = leaf.sourcesContent) === null || _g === void 0 ? void 0 : _g[sourceIndex]) !== null && _h !== void 0 ? _h : null,
                    ignored: ignoredSources.has(sourceIndex),
                });
            }
        }
    }
    return {
        format: root.sections === undefined ? "regular" : "indexed",
        reportedFile: (_j = root.file) !== null && _j !== void 0 ? _j : null,
        declarations: declarations,
        leaves: leaves,
    };
};
exports.inspectSourceMapValue = inspectSourceMapValue;
