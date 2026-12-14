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
exports.updateResponseBodyShape = exports.requestBodyShape = exports.ingestResponseBodyShape = void 0;
var jsonShape_js_1 = require("../domain/jsonShape.js");
var CdpCaptureValues_js_1 = require("./CdpCaptureValues.js");
var CdpCaptureEventHelpers_js_1 = require("./CdpCaptureEventHelpers.js");
var ingestResponseBodyShape = function (state, requestId, value) {
    var _a;
    var result = (0, CdpCaptureValues_js_1.recordValue)(value);
    var body = (0, CdpCaptureValues_js_1.cdpStringValue)(result === null || result === void 0 ? void 0 : result.body);
    var base64Encoded = result === null || result === void 0 ? void 0 : result.base64Encoded;
    if (body === undefined || typeof base64Encoded !== "boolean") {
        invalidResponseBodyShape(state, requestId);
        return;
    }
    var decoded = base64Encoded ? (_a = (0, CdpCaptureEventHelpers_js_1.decodeBase64)(body)) === null || _a === void 0 ? void 0 : _a.toString("utf8") : body;
    if (decoded === undefined) {
        invalidResponseBodyShape(state, requestId);
        return;
    }
    var shape = (0, jsonShape_js_1.inferJsonShape)(decoded);
    if (shape === null)
        state.completeness.unavailable("json_body_shapes");
    (0, exports.updateResponseBodyShape)(state, requestId, shape);
};
exports.ingestResponseBodyShape = ingestResponseBodyShape;
var requestBodyShape = function (state, request) {
    if (!state.input.include_json_body_shapes)
        return { status: "not_approved", request: null, response: null };
    var body = (0, CdpCaptureValues_js_1.cdpStringValue)(request.postData);
    if (!(0, CdpCaptureEventHelpers_js_1.isJsonContentType)((0, CdpCaptureValues_js_1.recordValue)(request.headers)) || body === undefined)
        return { status: "unavailable", request: null, response: null };
    var shape = (0, jsonShape_js_1.inferJsonShape)(body);
    if (shape === null)
        state.completeness.unavailable("json_body_shapes");
    return {
        status: shape === null ? "unavailable" : "included",
        request: shape,
        response: null,
    };
};
exports.requestBodyShape = requestBodyShape;
var updateResponseBodyShape = function (state, requestId, response) {
    var current = state.network.get(requestId);
    if (current === undefined)
        return;
    var request = current.body_shapes.request;
    var status = response !== null
        ? "included"
        : request !== null
            ? "partial"
            : "unavailable";
    state.network.set(requestId, __assign(__assign({}, current), { body_shapes: { status: status, request: request, response: response } }));
};
exports.updateResponseBodyShape = updateResponseBodyShape;
var invalidResponseBodyShape = function (state, requestId) {
    (0, exports.updateResponseBodyShape)(state, requestId, null);
    state.completeness.exclude("json_body_shapes", "invalid_protocol_value");
};
