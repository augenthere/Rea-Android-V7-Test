"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.encodeToolResult = exports.measureMcpResultWithinBudget = exports.carriesTargetContentMarker = exports.TARGET_CONTENT_RESULT_META = exports.MCP_RESULT_STRING_LIMIT = void 0;
var node_buffer_1 = require("node:buffer");
var jsonSerialization_js_1 = require("../domain/jsonSerialization.js");
exports.MCP_RESULT_STRING_LIMIT = node_buffer_1.constants.MAX_STRING_LENGTH - 1024;
var RESULT_ENVELOPE_BYTES = Buffer.byteLength(JSON.stringify({
    content: [{ type: "text", text: "" }],
    structuredContent: null,
})) - 4;
var ERROR_RESULT_ENVELOPE_BYTES = Buffer.byteLength(JSON.stringify({ content: [{ type: "text", text: "" }], isError: true }));
/**
 * Result metadata marking content that originates from the analysis target.
 * Hosts and hooks can read it to treat the result as untrusted data.
 */
exports.TARGET_CONTENT_RESULT_META = Object.freeze({
    provenance: Object.freeze({
        untrusted_content: true,
        source: "analysis_target",
    }),
});
/** Whether a delivered tool result already carries the untrusted target-content marker. */
var carriesTargetContentMarker = function (result) {
    var meta = result._meta;
    if (typeof meta !== "object" || meta === null)
        return false;
    var provenance = Reflect.get(meta, "provenance");
    return (typeof provenance === "object" &&
        provenance !== null &&
        Reflect.get(provenance, "untrusted_content") === true);
};
exports.carriesTargetContentMarker = carriesTargetContentMarker;
// `,"_meta":{...}` added to the delivered result object.
var TARGET_CONTENT_META_BYTES = Buffer.byteLength(JSON.stringify({ _meta: exports.TARGET_CONTENT_RESULT_META })) - 1;
/** Measure an already-formed MCP result object without allocating its JSON text. */
var measureMcpResultWithinBudget = function (value, budgetBytes) {
    var bytes = 0;
    for (var _i = 0, _a = (0, jsonSerialization_js_1.bufferedJsonParts)((0, jsonSerialization_js_1.jsonParts)(value)); _i < _a.length; _i++) {
        var part = _a[_i];
        bytes += Buffer.byteLength(part);
        if (bytes > budgetBytes)
            return { ok: false, bytesAtLeast: bytes, constraint: "receive-buffer" };
    }
    return { ok: true, bytes: bytes };
};
exports.measureMcpResultWithinBudget = measureMcpResultWithinBudget;
/** Account for the delivered JSON representations before allocating the complete text. */
var encodeToolResult = function (value, budgetBytes, representations, targetContent) {
    if (representations === void 0) { representations = "structured-and-text"; }
    if (targetContent === void 0) { targetContent = false; }
    var structured = representations === "structured-and-text";
    var parts = [];
    var bytes = (structured ? RESULT_ENVELOPE_BYTES : ERROR_RESULT_ENVELOPE_BYTES) +
        (targetContent ? TARGET_CONTENT_META_BYTES : 0);
    var codeUnits = bytes;
    for (var _i = 0, _a = (0, jsonSerialization_js_1.bufferedJsonParts)((0, jsonSerialization_js_1.jsonParts)(value)); _i < _a.length; _i++) {
        var part = _a[_i];
        var escapedPart = JSON.stringify(part);
        bytes +=
            (structured ? Buffer.byteLength(part) : 0) +
                Buffer.byteLength(escapedPart) -
                2;
        codeUnits += (structured ? part.length : 0) + escapedPart.length - 2;
        if (bytes > budgetBytes || codeUnits > exports.MCP_RESULT_STRING_LIMIT)
            return {
                ok: false,
                bytesAtLeast: bytes,
                codeUnitsAtLeast: codeUnits,
                constraint: codeUnits > exports.MCP_RESULT_STRING_LIMIT
                    ? "string-length"
                    : "receive-buffer",
            };
        parts.push(part);
    }
    return { ok: true, text: parts.join(""), bytes: bytes };
};
exports.encodeToolResult = encodeToolResult;
