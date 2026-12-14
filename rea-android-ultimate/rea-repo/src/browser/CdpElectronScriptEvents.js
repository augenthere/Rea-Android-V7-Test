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
exports.ingestElectronScriptEvent = void 0;
var CdpCaptureValues_js_1 = require("./CdpCaptureValues.js");
/** Retain script/frame metadata from passive Electron events. */
var ingestElectronScriptEvent = function (input) {
    var _a, _b;
    if (input.event.method === "Runtime.executionContextsCleared") {
        input.executionContextFrames.clear();
        return;
    }
    if (input.event.method === "Runtime.executionContextDestroyed") {
        var parameters = (0, CdpCaptureValues_js_1.recordValue)(input.event.params);
        var key = executionContextKey(parameters === null || parameters === void 0 ? void 0 : parameters.executionContextId);
        if (key !== null)
            input.executionContextFrames.delete(key);
        return;
    }
    if (input.event.method === "Runtime.executionContextCreated") {
        retainExecutionContext(input.event, input.executionContextFrames);
        return;
    }
    if (input.event.method !== "Debugger.scriptParsed")
        return;
    var value = (0, CdpCaptureValues_js_1.recordValue)(input.event.params);
    var scriptId = (0, CdpCaptureValues_js_1.cdpStringValue)(value === null || value === void 0 ? void 0 : value.scriptId);
    var rawUrl = (0, CdpCaptureValues_js_1.cdpStringValue)(value === null || value === void 0 ? void 0 : value.url);
    if (scriptId === undefined) {
        input.completeness.exclude("scripts", "invalid_protocol_value");
        return;
    }
    if (rawUrl === undefined || rawUrl === "") {
        input.completeness.exclude("scripts", "unattributed_origin");
        return;
    }
    var contextKey = executionContextKey(value === null || value === void 0 ? void 0 : value.executionContextId);
    input.scripts.push(__assign(__assign({ scriptId: scriptId, rawUrl: rawUrl }, (0, CdpCaptureValues_js_1.scriptMetadataValues)(value)), { language: (_a = (0, CdpCaptureValues_js_1.cdpStringValue)(value === null || value === void 0 ? void 0 : value.scriptLanguage)) !== null && _a !== void 0 ? _a : null, frameId: contextKey === null
            ? null
            : ((_b = input.executionContextFrames.get(contextKey)) !== null && _b !== void 0 ? _b : null) }));
};
exports.ingestElectronScriptEvent = ingestElectronScriptEvent;
var retainExecutionContext = function (event, frames) {
    var _a;
    var parameters = (0, CdpCaptureValues_js_1.recordValue)(event.params);
    var runtimeContext = (0, CdpCaptureValues_js_1.recordValue)(parameters === null || parameters === void 0 ? void 0 : parameters.context);
    var contextKey = executionContextKey(runtimeContext === null || runtimeContext === void 0 ? void 0 : runtimeContext.id);
    var frameId = (0, CdpCaptureValues_js_1.cdpStringValue)((_a = (0, CdpCaptureValues_js_1.recordValue)(runtimeContext === null || runtimeContext === void 0 ? void 0 : runtimeContext.auxData)) === null || _a === void 0 ? void 0 : _a.frameId);
    if (contextKey === null || frameId === undefined)
        return;
    frames.set(contextKey, frameId);
};
var executionContextKey = function (value) {
    var identifier = (0, CdpCaptureValues_js_1.numberValue)(value);
    return identifier !== undefined && Number.isSafeInteger(identifier)
        ? String(identifier)
        : null;
};
