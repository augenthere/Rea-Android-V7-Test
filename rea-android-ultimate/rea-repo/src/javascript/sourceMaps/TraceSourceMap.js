"use strict";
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
exports.traceSourceMap = void 0;
var node_crypto_1 = require("node:crypto");
var node_module_1 = require("node:module");
var node_v8_1 = require("node:v8");
var trace_mapping_1 = require("@jridgewell/trace-mapping");
var zod_1 = require("zod");
var runtimeVersion_js_1 = require("../../domain/runtimeVersion.js");
var JavaScriptWorkerMemoryLimit_js_1 = require("../../process/JavaScriptWorkerMemoryLimit.js");
var webSourcePosition_js_1 = require("../../domain/webSourcePosition.js");
var webSourceLocation_js_1 = require("../../domain/webSourceLocation.js");
var SourceMapFormat_js_1 = require("./SourceMapFormat.js");
var DecodedSourceMap_js_1 = require("./DecodedSourceMap.js");
/** Decode with the pinned upstream codec; preserve every equal-position candidate. */
var traceSourceMap = function (text, url, position) {
    var _a, _b, _c;
    var inspected = (0, SourceMapFormat_js_1.inspectSourceMap)(text);
    var decodedLeaves = (0, DecodedSourceMap_js_1.decodeValidatedSourceMapLeaves)(inspected.leaves, url);
    for (var _i = 0, decodedLeaves_1 = decodedLeaves; _i < decodedLeaves_1.length; _i++) {
        var _d = decodedLeaves_1[_i], leaf = _d.leaf, rows_1 = _d.rows;
        for (var _e = 0, _f = rows_1.entries(); _e < _f.length; _e++) {
            var _g = _f[_e], line = _g[0], row = _g[1];
            for (var _h = 0, row_1 = row; _h < row_1.length; _h++) {
                var segment = row_1[_h];
                if (!(0, DecodedSourceMap_js_1.isBeforeSourceMapLeafStop)(leaf, line, segment[0]))
                    throw new SourceMapFormat_js_1.SourceMapFormatFailure("format", "Embedded source-map mappings overlap the following section boundary.");
            }
        }
    }
    var map;
    if (inspected.format === "regular") {
        var decoded = decodedLeaves[0];
        if (decoded === undefined)
            throw new SourceMapFormat_js_1.SourceMapFormatFailure("format", "Regular source map has no validated leaf.");
        map = decoded.map;
    }
    else {
        map = new trace_mapping_1.AnyMap({
            version: 3,
            sections: decodedLeaves.map(function (_a) {
                var leaf = _a.leaf, sectionMap = _a.map;
                return ({
                    offset: leaf.offset,
                    map: sectionMap,
                });
            }),
        }, url);
    }
    var rows = inspected.format === "regular"
        ? ((_b = (_a = decodedLeaves[0]) === null || _a === void 0 ? void 0 : _a.rows) !== null && _b !== void 0 ? _b : [])
        : (0, trace_mapping_1.decodedMappings)(map);
    validateFlattenedRows(inspected, rows, map);
    var matched = greatestPosition(rows, position);
    var segments = matched === null
        ? []
        : ((_c = rows[matched.line - 1]) !== null && _c !== void 0 ? _c : []).filter(function (segment) { return segment[0] === matched.column; });
    var bytes = 0;
    var matches = [];
    for (var _j = 0, segments_1 = segments; _j < segments_1.length; _j++) {
        var segment = segments_1[_j];
        var match = originalMatch(segment, map, inspected.declarations);
        bytes += Buffer.byteLength(JSON.stringify(match)) + 1;
        if (bytes > webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.outputBytes)
            throw new SourceMapFormat_js_1.SourceMapFormatFailure("limit", "Complete source-map point evidence exceeds the 32 MiB output budget; no partial evidence was returned.");
        matches.push(match);
    }
    var metadata = (0, node_module_1.createRequire)(import.meta.url)("@jridgewell/trace-mapping/package.json");
    var version = zod_1.z
        .object({ version: zod_1.z.string().min(1) })
        .parse(metadata).version;
    var runtime = (0, runtimeVersion_js_1.javaScriptRuntime)(process.versions);
    return webSourceLocation_js_1.webSourceMapReportSchema.parse({
        source_map_sha256: (0, node_crypto_1.createHash)("sha256").update(text).digest("hex"),
        url_context: url,
        engine: { id: "jridgewell-trace-mapping", version: version },
        // Bun reports V8-shaped heap statistics but ignores the codec's heap flags.
        // Its launcher applies the same runtime policy, and the parent verifies it.
        runtime: runtime.id === "node"
            ? {
                id: "node-v8",
                version: process.version,
                v8_heap_limit_bytes: (0, node_v8_1.getHeapStatistics)().heap_size_limit,
            }
            : {
                id: "bun",
                version: runtime.version,
                node_compatibility_version: runtime.nodeCompatibilityVersion,
                v8_heap_limit_bytes: null,
                process_memory_limit_bytes: (0, JavaScriptWorkerMemoryLimit_js_1.javaScriptWorkerMemoryLimitBytes)(webSourceLocation_js_1.WEB_SOURCE_MAP_LIMITS.codecHeapMiB),
            },
        format: inspected.format,
        reported_file: inspected.reportedFile,
        lookup: {
            requested: position,
            matched_generated_position: matched,
            semantics: "greatest generated position <= requested, across lines; all equal-position segments",
            location_units: "one-based lines; zero-based UTF-16 columns",
        },
        matches: matches,
        diagnostics: [],
    });
};
exports.traceSourceMap = traceSourceMap;
var validateFlattenedRows = function (inspected, rows, map) {
    for (var _i = 0, rows_2 = rows; _i < rows_2.length; _i++) {
        var row = rows_2[_i];
        for (var _a = 0, row_2 = row; _a < row_2.length; _a++) {
            var segment = row_2[_a];
            if ((segment.length !== 1 && segment[1] >= inspected.declarations.length) ||
                (segment.length === 5 && segment[4] >= map.names.length))
                throw new SourceMapFormat_js_1.SourceMapFormatFailure("format", "Decoded mapping has invalid component count, position, source index or name index.");
        }
    }
};
var greatestPosition = function (rows, position) {
    var _a;
    for (var line = Math.min(position.line - 1, rows.length - 1); line >= 0; line -= 1) {
        var column = void 0;
        for (var _i = 0, _b = (_a = rows[line]) !== null && _a !== void 0 ? _a : []; _i < _b.length; _i++) {
            var segment = _b[_i];
            if (line < position.line - 1 || segment[0] <= position.column)
                column = segment[0];
        }
        if (column !== undefined)
            return { line: line + 1, column: column };
    }
    return null;
};
var originalMatch = function (segment, map, declarations) {
    var _a, _b;
    if (segment.length === 1)
        return { state: "generated-only" };
    var declaration = declarations[segment[1]];
    if (declaration === undefined)
        throw new SourceMapFormat_js_1.SourceMapFormatFailure("format", "Mapping references an absent source declaration.");
    var original = { line: segment[2] + 1, column: segment[3] };
    var offset = declaration.content === null
        ? undefined
        : (0, webSourcePosition_js_1.webSourceOffset)(declaration.content, original);
    return {
        state: "mapped",
        flattened_source_index: segment[1],
        section_path: __spreadArray([], declaration.sectionPath, true),
        source_index: declaration.sourceIndex,
        reported_source: declaration.source,
        reported_source_root: declaration.root,
        resolved_url: declaration.source === null
            ? null
            : ((_a = map.resolvedSources[segment[1]]) !== null && _a !== void 0 ? _a : null),
        ignored: declaration.ignored,
        content: declaration.content === null
            ? { state: "unavailable", reason: "sourcesContent-not-retained" }
            : {
                state: "embedded",
                text: declaration.content,
                utf8_sha256: (0, node_crypto_1.createHash)("sha256")
                    .update(declaration.content)
                    .digest("hex"),
                utf8_bytes: Buffer.byteLength(declaration.content),
                representation: "UTF-8 encoding of decoded sourcesContent text",
            },
        original_position: __assign(__assign({}, original), { offset: offset !== null && offset !== void 0 ? offset : null, content_position: declaration.content === null
                ? "content-unavailable"
                : offset === undefined
                    ? "outside-embedded-text"
                    : "verified-in-embedded-text" }),
        name: segment.length === 5 ? ((_b = map.names[segment[4]]) !== null && _b !== void 0 ? _b : null) : null,
    };
};
