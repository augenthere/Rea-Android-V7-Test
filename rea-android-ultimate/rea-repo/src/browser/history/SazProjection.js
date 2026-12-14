"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.projectSazRecord = void 0;
var node_crypto_1 = require("node:crypto");
var node_buffer_1 = require("node:buffer");
var webNetworkCapture_js_1 = require("../../domain/webNetworkCapture.js");
var CaptureRedaction_js_1 = require("./CaptureRedaction.js");
var CaptureFormatError_js_1 = require("./CaptureFormatError.js");
/** Project native byte fields with the same credential and explicit-literal exclusions as HAR. */
var projectSazRecord = function (source, sensitiveValues) {
    var redactor = new CaptureRedaction_js_1.CaptureRedaction(sensitiveValues);
    var binary_fields = [];
    var visit = function (value, pointer, depth, parent) {
        if (depth > webNetworkCapture_js_1.WEB_NETWORK_CAPTURE_LIMITS.depth)
            throw new CaptureFormatError_js_1.CaptureFormatError("input-limit", "SAZ projection exceeds the complete-evidence nesting budget.", pointer);
        if (parent !== undefined && redactor.harCredential(pointer, parent))
            return redactor.credential(pointer);
        if (Buffer.isBuffer(value)) {
            var base64_1 = value.toString("base64");
            var sha256_1 = (0, node_crypto_1.createHash)("sha256").update(value).digest("hex");
            var hidden = redactor.sensitiveBytes(value) ||
                sensitiveValues.some(function (literal) {
                    return base64_1.includes(literal) ||
                        sha256_1.includes(literal) ||
                        String(value.length).includes(literal);
                });
            if (hidden) {
                binary_fields.push({
                    pointer: pointer,
                    representation: "producer-bytes",
                    state: "redacted",
                    content_base64: null,
                    bytes: null,
                    sha256: null,
                });
                redactor.redactions.push({
                    pointer: pointer,
                    reason: "explicit-sensitive-value",
                });
                return null;
            }
            binary_fields.push({
                pointer: pointer,
                representation: "producer-bytes",
                state: "retained",
                content_base64: base64_1,
                bytes: value.length,
                sha256: sha256_1,
            });
            return (0, node_buffer_1.isUtf8)(value) ? value.toString("utf8") : null;
        }
        if (typeof value === "string") {
            // HTTP fields are Latin-1 views of bytes. A UTF-8 declaration must also
            // exclude its byte spelling, even when its display is mojibake.
            if (/^\/(request|response)\//.test(pointer) &&
                !pointer.endsWith("/member") &&
                redactor.sensitiveBytes(Buffer.from(value, "latin1"))) {
                redactor.redactions.push({
                    pointer: pointer,
                    reason: "explicit-sensitive-value",
                });
                return null;
            }
            return redactor.text(value, pointer, redactor.harTransportUrl(pointer, parent));
        }
        if (value === null || typeof value === "boolean")
            return value;
        if (typeof value === "number")
            return redactor.text(String(value), pointer) === null ? null : value;
        if (Array.isArray(value))
            return value.map(function (child, i) {
                return visit(child, (0, CaptureRedaction_js_1.capturePointer)(pointer, String(i)), depth + 1);
            });
        return Object.fromEntries(Object.entries(value).flatMap(function (_a) {
            var key = _a[0], child = _a[1];
            if (sensitiveValues.some(function (literal) { return key.includes(literal); })) {
                redactor.redactions.push({
                    pointer: pointer,
                    reason: "explicit-sensitive-value",
                    scope: "property-name",
                });
                return [];
            }
            return [
                [
                    key,
                    visit(child, (0, CaptureRedaction_js_1.capturePointer)(pointer, key), depth + 1, value),
                ],
            ];
        }));
    };
    return {
        reported: visit(source, "", 0),
        binary_fields: binary_fields,
        numeric_literals: [],
        redactions: redactor.redactions,
    };
};
exports.projectSazRecord = projectSazRecord;
