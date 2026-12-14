"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.decodeBase64 = exports.consolePrimitive = exports.isJsonMediaType = exports.isJsonContentType = exports.executionContextKey = exports.integerOrNull = exports.exclusionReasonForUrl = exports.initiatorLocation = exports.firstCallFrame = exports.isMainFrameNavigation = void 0;
var CdpCaptureValues_js_1 = require("./CdpCaptureValues.js");
/** Identify a top-level navigation event from its untrusted CDP envelope. */
var isMainFrameNavigation = function (event, mainFrameId) {
    var _a;
    var params = (0, CdpCaptureValues_js_1.recordValue)(event.params);
    if (params === undefined)
        return false;
    var frameId = event.method === "Page.frameNavigated"
        ? (0, CdpCaptureValues_js_1.cdpStringValue)((_a = (0, CdpCaptureValues_js_1.recordValue)(params.frame)) === null || _a === void 0 ? void 0 : _a.id)
        : event.method === "Page.frameRequestedNavigation" ||
            event.method === "Page.navigatedWithinDocument"
            ? (0, CdpCaptureValues_js_1.cdpStringValue)(params.frameId)
            : undefined;
    return frameId === mainFrameId;
};
exports.isMainFrameNavigation = isMainFrameNavigation;
var firstCallFrame = function (value) { return (0, CdpCaptureValues_js_1.recordsValue)(value === null || value === void 0 ? void 0 : value.callFrames)[0]; };
exports.firstCallFrame = firstCallFrame;
var initiatorLocation = function (initiator) {
    var stack = (0, CdpCaptureValues_js_1.recordValue)(initiator === null || initiator === void 0 ? void 0 : initiator.stack);
    for (var depth = 0; depth < 32 && stack !== undefined; depth += 1) {
        var frame = (0, exports.firstCallFrame)(stack);
        if (frame !== undefined)
            return frame;
        stack = (0, CdpCaptureValues_js_1.recordValue)(stack.parent);
    }
    return (0, CdpCaptureValues_js_1.cdpStringValue)(initiator === null || initiator === void 0 ? void 0 : initiator.url) === undefined ? undefined : initiator;
};
exports.initiatorLocation = initiatorLocation;
var exclusionReasonForUrl = function (value) {
    return value === undefined || value === ""
        ? "unattributed_origin"
        : (0, CdpCaptureValues_js_1.isHttpUrl)(value)
            ? "disallowed_origin"
            : "unsupported_url";
};
exports.exclusionReasonForUrl = exclusionReasonForUrl;
var integerOrNull = function (value) {
    var number = (0, CdpCaptureValues_js_1.numberValue)(value);
    return number === undefined ? null : Math.max(0, Math.trunc(number));
};
exports.integerOrNull = integerOrNull;
var executionContextKey = function (value) {
    var identifier = (0, CdpCaptureValues_js_1.numberValue)(value);
    return identifier !== undefined && Number.isSafeInteger(identifier)
        ? String(identifier)
        : null;
};
exports.executionContextKey = executionContextKey;
var isJsonContentType = function (headers) {
    if (headers === undefined)
        return false;
    for (var _i = 0, _a = Object.entries(headers); _i < _a.length; _i++) {
        var _b = _a[_i], name_1 = _b[0], value = _b[1];
        if (name_1.toLowerCase() === "content-type" &&
            (0, exports.isJsonMediaType)((0, CdpCaptureValues_js_1.cdpStringValue)(value)))
            return true;
    }
    return false;
};
exports.isJsonContentType = isJsonContentType;
var isJsonMediaType = function (value) {
    var _a;
    var mediaType = (_a = value === null || value === void 0 ? void 0 : value.split(";", 1)[0]) === null || _a === void 0 ? void 0 : _a.trim().toLowerCase();
    return (mediaType === "application/json" || (mediaType === null || mediaType === void 0 ? void 0 : mediaType.endsWith("+json")) === true);
};
exports.isJsonMediaType = isJsonMediaType;
var consolePrimitive = function (value) {
    var type = (0, CdpCaptureValues_js_1.cdpStringValue)(value.type);
    switch (type) {
        case "string":
            return typeof value.value === "string"
                ? { type: type, text: value.value }
                : undefined;
        case "boolean":
            return typeof value.value === "boolean"
                ? { type: type, text: String(value.value) }
                : undefined;
        case "number":
            return typeof value.value === "number"
                ? { type: type, text: String(value.value) }
                : typeof value.unserializableValue === "string"
                    ? { type: type, text: value.unserializableValue }
                    : undefined;
        case "bigint":
            return typeof value.unserializableValue === "string"
                ? { type: type, text: value.unserializableValue }
                : undefined;
        case "undefined":
            return { type: type, text: "undefined" };
        default:
            return undefined;
    }
};
exports.consolePrimitive = consolePrimitive;
var BASE64 = /^(?:[A-Za-z\d+/]{4})*(?:[A-Za-z\d+/]{2}==|[A-Za-z\d+/]{3}=)?$/u;
var decodeBase64 = function (value) {
    return value.length % 4 === 0 && BASE64.test(value)
        ? Buffer.from(value, "base64")
        : undefined;
};
exports.decodeBase64 = decodeBase64;
