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
exports.decodeHarCapture = void 0;
var node_crypto_1 = require("node:crypto");
var lossless_json_1 = require("lossless-json");
var CaptureJson_js_1 = require("./CaptureJson.js");
var webNetworkCapture_js_1 = require("../../domain/webNetworkCapture.js");
var CaptureFormatError_js_1 = require("./CaptureFormatError.js");
var CaptureRedaction_js_1 = require("./CaptureRedaction.js");
var HarSchema_js_1 = require("./HarSchema.js");
var CaptureRelease_js_1 = require("./CaptureRelease.js");
/** Decode a retained HAR, validating a disposable projection of source facts. */
var decodeHarCapture = function (text, sensitiveValues) {
    var raw = (0, CaptureJson_js_1.parseCaptureJson)(text, "HAR");
    var validation = projectHar(raw, [], false);
    var adaptedPlaywrightEntries = new Set((0, HarSchema_js_1.createHarValidator)()(validation.reported));
    if (!(0, CaptureRedaction_js_1.captureObject)(raw) ||
        !(0, CaptureRedaction_js_1.captureObject)(raw.log) ||
        !Array.isArray(raw.log.entries))
        throw new CaptureFormatError_js_1.CaptureFormatError("format", "HAR must contain log.entries.");
    if (raw.log.version !== "1.2")
        throw new CaptureFormatError_js_1.CaptureFormatError("unsupported", "Only the pinned HAR 1.2 schema profile is supported.", "/log/version");
    var entries = raw.log.entries;
    var recordsExcluded = ["log", "entries"].some(function (key) {
        return sensitiveValues.some(function (literal) { return key.includes(literal); });
    });
    var container = projectHar(__assign(__assign({}, raw), { log: __assign(__assign({}, raw.log), { entries: null }) }), sensitiveValues, true);
    var records = entries.map(function (entry, ordinal) {
        // Validate each original record even when a structural ancestor excludes it.
        var projected = projectHar(entry, sensitiveValues, true);
        var projection = recordsExcluded
            ? {
                reported: null,
                numeric_literals: [],
                binary_fields: [],
                redactions: [{ pointer: "", reason: "explicit-sensitive-value" }],
            }
            : projected;
        return __assign(__assign({ ordinal: ordinal, location: recordsExcluded
                ? { kind: "unknown", reason: "explicit-sensitive-value" }
                : { kind: "json-pointer", pointer: "/log/entries/".concat(ordinal) } }, projection), { limitations: __spreadArray(__spreadArray([
                "HAR text is producer-decoded Unicode. Original body bytes remain unknown unless content explicitly uses valid base64; declared sizes are preserved independently of retained bytes. mitmproxy 12.2.3 SaveHar may report null optional postData.text; that null is retained and omitted only from the upstream validation copy."
            ], (adaptedPlaywrightEntries.has(ordinal)
                ? [
                    "This capture declares Playwright 1.58.2 and reports bracketed IPv6 serverIPAddress. Original spellings are retained; brackets were removed only from valid IPv6 values in the validation copy. Producer declarations are not authenticated.",
                ]
                : []), true), (recordsExcluded
                ? [
                    "This record's payload and sidecars are excluded because its structural ancestor property was explicitly marked sensitive.",
                ]
                : []), true) });
    });
    return {
        decoder: __assign({}, CaptureRelease_js_1.HAR_CAPTURE_PROVIDER_IDENTITY),
        container: {
            reported: container.reported,
            numeric_literals: container.numeric_literals,
            redactions: container.redactions,
            records_pointer: recordsExcluded ? null : "/log/entries",
        },
        total_records: records.length,
        records: records,
    };
};
exports.decodeHarCapture = decodeHarCapture;
/** Evidence projection when `redact` is true; the upstream schema validation copy otherwise. */
var projectHar = function (value, sensitiveValues, redact) {
    var redactor = new CaptureRedaction_js_1.CaptureRedaction(sensitiveValues);
    var numeric_literals = [];
    var binary_fields = [];
    var projectNumber = function (item, pointer) {
        // Evidence publishes an unsafe number as null; the schema must still judge it as a number.
        if (!redact)
            return validationNumber(item.value);
        var number = redactor.number(item, pointer, redact);
        if (number === null)
            return null;
        numeric_literals.push({
            pointer: pointer,
            producer_type: "json-number",
            literal: number.literal,
        });
        return number.reported;
    };
    var visit = function (item, pointer, depth, parent) {
        if (depth > webNetworkCapture_js_1.WEB_NETWORK_CAPTURE_LIMITS.depth)
            throw new CaptureFormatError_js_1.CaptureFormatError("input-limit", "HAR exceeds the 64-level complete-evidence nesting budget.", pointer);
        if (redact &&
            parent !== undefined &&
            redactor.harCredential(pointer, parent))
            return redactor.credential(pointer);
        if (item instanceof lossless_json_1.LosslessNumber)
            return projectNumber(item, pointer);
        if (typeof item === "string") {
            if (redact &&
                pointer === "/response/content/text" &&
                (parent === null || parent === void 0 ? void 0 : parent.encoding) === "base64") {
                var bytes_1 = decodeHarBase64(item, pointer);
                var contentBase64_1 = bytes_1.toString("base64");
                var sha256_1 = (0, node_crypto_1.createHash)("sha256").update(bytes_1).digest("hex");
                var hidden = redactor.sensitiveBytes(bytes_1) ||
                    sensitiveValues.some(function (literal) {
                        return item.includes(literal) ||
                            contentBase64_1.includes(literal) ||
                            sha256_1.includes(literal) ||
                            String(bytes_1.length).includes(literal);
                    });
                binary_fields.push(hidden
                    ? {
                        pointer: pointer,
                        representation: "har-base64-content",
                        state: "redacted",
                        content_base64: null,
                        bytes: null,
                        sha256: null,
                    }
                    : {
                        pointer: pointer,
                        representation: "har-base64-content",
                        state: "retained",
                        content_base64: contentBase64_1,
                        bytes: bytes_1.length,
                        sha256: sha256_1,
                    });
                if (hidden) {
                    redactor.redactions.push({
                        pointer: pointer,
                        reason: "explicit-sensitive-value",
                    });
                    return null;
                }
            }
            return redact
                ? redactor.text(item, pointer, redactor.harTransportUrl(pointer, parent))
                : item;
        }
        if (item === null || typeof item === "boolean")
            return item;
        if (Array.isArray(item))
            return item.map(function (child, index) {
                return visit(child, (0, CaptureRedaction_js_1.capturePointer)(pointer, String(index)), depth + 1);
            });
        if ((0, CaptureRedaction_js_1.captureObject)(item))
            return Object.fromEntries(Object.entries(item).flatMap(function (_a) {
                var key = _a[0], child = _a[1];
                if (redact &&
                    sensitiveValues.some(function (literal) { return key.includes(literal); })) {
                    var beforeNumbers = numeric_literals.length;
                    var beforeBinaries = binary_fields.length;
                    var beforeRedactions = redactor.redactions.length;
                    visit(child, (0, CaptureRedaction_js_1.capturePointer)(pointer, key), depth + 1, item);
                    numeric_literals.splice(beforeNumbers);
                    binary_fields.splice(beforeBinaries);
                    redactor.redactions.splice(beforeRedactions);
                    redactor.redactions.push({
                        pointer: pointer,
                        reason: "explicit-sensitive-value",
                        scope: "property-name",
                    });
                    return [];
                }
                return [
                    [key, visit(child, (0, CaptureRedaction_js_1.capturePointer)(pointer, key), depth + 1, item)],
                ];
            }));
        throw new CaptureFormatError_js_1.CaptureFormatError("format", "HAR parser returned a non-JSON value.", pointer);
    };
    return {
        reported: visit(value, "", 0),
        numeric_literals: numeric_literals,
        binary_fields: binary_fields,
        redactions: redactor.redactions,
    };
};
/**
 * A JSON number lexeme as the validation copy carries it: its nearest double, unless rounding or
 * overflow erased a fractional part, so the schema's `integer` checks the lexeme, not the double.
 */
var validationNumber = function (literal) {
    var nearest = Number(literal);
    if (integerLexeme(literal))
        return nearest;
    if (Number.isFinite(nearest) && !Number.isInteger(nearest))
        return nearest;
    return literal.startsWith("-") ? -0.5 : 0.5;
};
/** Whether a JSON number lexeme denotes an integer, decided from its digits and exponent. */
var integerLexeme = function (literal) {
    var match = /^-?(\d+)(?:\.(\d+))?(?:[eE]([+-]?\d+))?$/.exec(literal);
    if (match === null)
        return false;
    var _a = match[1], whole = _a === void 0 ? "" : _a, _b = match[2], fraction = _b === void 0 ? "" : _b, _c = match[3], exponent = _c === void 0 ? "0" : _c;
    var digits = "".concat(whole).concat(fraction);
    var significant = digits.replace(/0+$/, "");
    if (/^0*$/.test(significant))
        return true;
    var trailingZeros = digits.length - significant.length;
    return Number(exponent) - fraction.length + trailingZeros >= 0;
};
var decodeHarBase64 = function (value, pointer) {
    var compact = value.replace(/[\t\n\r ]/g, "");
    var bytes = Buffer.from(compact, "base64");
    if (!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(compact) ||
        bytes.toString("base64") !== compact)
        throw new CaptureFormatError_js_1.CaptureFormatError("format", "HAR content declares base64 but its text is not valid canonical base64 (ASCII whitespace is allowed).", pointer);
    return bytes;
};
