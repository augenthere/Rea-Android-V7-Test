"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.decodeCaptureText = exports.parseCaptureJson = void 0;
var jsonc_parser_1 = require("jsonc-parser");
var lossless_json_1 = require("lossless-json");
var webNetworkCapture_js_1 = require("../../domain/webNetworkCapture.js");
var CaptureFormatError_js_1 = require("./CaptureFormatError.js");
var node_util_1 = require("node:util");
/** Materialize upstream JSON events without duplicate folding, prototype setters or numeric rounding. */
var parseCaptureJson = function (text, format) {
    var frames = [];
    var result;
    var valuePointer = function () {
        var parent = frames.at(-1);
        if (parent === undefined)
            return "";
        if (parent.kind === "array")
            return "".concat(parent.pointer, "/").concat(parent.items.length);
        return parent.pendingKey === undefined
            ? parent.pointer
            : "".concat(parent.pointer, "/").concat(parent.pendingKey.replaceAll("~", "~0").replaceAll("/", "~1"));
    };
    var checkDepth = function () {
        if (frames.length > webNetworkCapture_js_1.WEB_NETWORK_CAPTURE_LIMITS.depth)
            throw new CaptureFormatError_js_1.CaptureFormatError("input-limit", "".concat(format, " exceeds the 64-level complete-evidence nesting budget."), valuePointer());
    };
    var append = function (value) {
        var parent = frames.at(-1);
        if (parent === undefined)
            result = value;
        else if (parent.kind === "array")
            parent.items.push(value);
        else {
            if (parent.pendingKey === undefined)
                throw new TypeError("JSON visitor omitted an object property identity.");
            parent.members.set(parent.pendingKey, value);
            delete parent.pendingKey;
        }
    };
    (0, jsonc_parser_1.visit)(text, {
        onObjectBegin: function () {
            checkDepth();
            frames.push({
                kind: "object",
                pointer: valuePointer(),
                members: new Map(),
            });
        },
        onObjectProperty: function (key) {
            // Prototype-named members are kept as ordinary own properties: the
            // members map keys them without prototype setters, and
            // Object.fromEntries materializes them as own data properties.
            var frame = frames.at(-1);
            if ((frame === null || frame === void 0 ? void 0 : frame.kind) !== "object")
                throw new TypeError("JSON visitor emitted a property outside an object.");
            if (frame.members.has(key))
                throw new CaptureFormatError_js_1.CaptureFormatError("format", "".concat(format, " JSON contains duplicate object members."));
            frame.pendingKey = key;
        },
        onObjectEnd: function () {
            var frame = frames.pop();
            if ((frame === null || frame === void 0 ? void 0 : frame.kind) !== "object")
                throw new TypeError("JSON visitor ended an unexpected object.");
            append(Object.fromEntries(frame.members));
        },
        onArrayBegin: function () {
            checkDepth();
            frames.push({ kind: "array", pointer: valuePointer(), items: [] });
        },
        onArrayEnd: function () {
            var frame = frames.pop();
            if ((frame === null || frame === void 0 ? void 0 : frame.kind) !== "array")
                throw new TypeError("JSON visitor ended an unexpected array.");
            append(frame.items);
        },
        onLiteralValue: function (value, offset, length) {
            checkDepth();
            if (typeof value === "number")
                append(new lossless_json_1.LosslessNumber(text.slice(offset, offset + length)));
            else if (value === null ||
                typeof value === "boolean" ||
                typeof value === "string")
                append(value);
            else
                throw new TypeError("JSON visitor emitted an unsupported literal.");
        },
        onError: function () {
            throw new CaptureFormatError_js_1.CaptureFormatError("format", "".concat(format, " is malformed JSON."));
        },
    }, {
        disallowComments: true,
        allowTrailingComma: false,
        allowEmptyContent: false,
    });
    return result;
};
exports.parseCaptureJson = parseCaptureJson;
/** UTF-8 JSON decoding skips one permitted BOM and rejects malformed bytes. */
var decodeCaptureText = function (bytes, format) {
    try {
        return new node_util_1.TextDecoder("utf-8", { fatal: true }).decode(bytes);
    }
    catch (_a) {
        throw new CaptureFormatError_js_1.CaptureFormatError("format", "".concat(format, " is not valid UTF-8 JSON."));
    }
};
exports.decodeCaptureText = decodeCaptureText;
