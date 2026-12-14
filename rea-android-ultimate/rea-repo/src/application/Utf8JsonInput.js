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
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseUtf8Json = exports.JSON_BYTE_ORDER_MARK_MESSAGE = exports.JSON_INPUT_RESOURCE_REMEDIATION = void 0;
var node_buffer_1 = require("node:buffer");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var safeJson_js_1 = require("../domain/safeJson.js");
/** Recovery that preserves complete, authenticated Evidence workflow inputs. */
exports.JSON_INPUT_RESOURCE_REMEDIATION = "Provide a smaller valid JSON value. For Evidence workflows, re-analyze a smaller selection of the original target and use its complete Evidence; splitting JSON text or trimming Evidence fields does not produce valid workflow input.";
/**
 * Strict JSON input keeps rejecting a leading byte-order mark, but names it:
 * the parser's own message quotes the invisible U+FEFF as the bad token.
 */
exports.JSON_BYTE_ORDER_MARK_MESSAGE = "JSON input begins with a UTF-8 byte-order mark (EF BB BF), which strict JSON input does not accept. Save the file as UTF-8 without a byte-order mark.";
/** Decode JSON bytes without confusing a runtime string limit with malformed input. */
var parseUtf8Json = function (bytes, operation, path, boundary) {
    if (boundary === void 0) { boundary = "json-input"; }
    var stringLimitFailure = function (cause, decodedUnits) {
        return new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "memory", "JSON input exceeds the runtime's maximum decoded string length", __assign({ boundary: boundary, input_path: path, input_bytes: bytes.byteLength, max_string_code_units: node_buffer_1.constants.MAX_STRING_LENGTH }, (decodedUnits === undefined
            ? {}
            : { decoded_string_code_units_at_least: decodedUnits })), __assign(__assign({}, (cause === undefined ? {} : { cause: cause })), { remediationAction: exports.JSON_INPUT_RESOURCE_REMEDIATION }));
    };
    var text;
    try {
        var decoder = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
        if (bytes.byteLength <= node_buffer_1.constants.MAX_STRING_LENGTH) {
            text = decoder.decode(bytes);
        }
        else {
            // Node 22's UTF-8 fast path bounds encoded bytes before decoding. Decode
            // large inputs in chunks so valid multibyte text is bounded by its actual
            // UTF-16 length. Streaming also preserves characters spanning chunks.
            var parts_1 = [];
            var decodedUnits_1 = 0;
            var append = function (part) {
                decodedUnits_1 += part.length;
                if (decodedUnits_1 > node_buffer_1.constants.MAX_STRING_LENGTH)
                    throw stringLimitFailure(undefined, decodedUnits_1);
                parts_1.push(part);
            };
            var chunkBytes = 1024 * 1024;
            for (var offset = 0; offset < bytes.byteLength; offset += chunkBytes)
                append(decoder.decode(bytes.subarray(offset, offset + chunkBytes), {
                    stream: true,
                }));
            append(decoder.decode());
            text = parts_1.join("");
        }
    }
    catch (cause) {
        if (cause instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError)
            throw cause;
        var code = typeof cause === "object" && cause !== null && "code" in cause
            ? cause.code
            : undefined;
        if (code === "ERR_STRING_TOO_LONG")
            throw stringLimitFailure(cause);
        if (code !== "ERR_ENCODING_INVALID_ENCODED_DATA")
            throw cause;
        return {
            ok: false,
            error: "JSON input is not valid UTF-8",
            cause: cause,
        };
    }
    if (text.startsWith("\uFEFF"))
        return { ok: false, error: exports.JSON_BYTE_ORDER_MARK_MESSAGE, cause: undefined };
    return (0, safeJson_js_1.safeParseJson)(text);
};
exports.parseUtf8Json = parseUtf8Json;
