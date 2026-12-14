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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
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
exports.handleFrameNavigated = exports.handleWebSocketCreated = exports.handleWebSocketFrame = exports.handleConsoleAPICalled = exports.handleLoadingFinished = exports.handleResponseReceived = exports.handleRequestWillBeSent = exports.handleScriptParsed = exports.handleExecutionContextDestroyed = exports.handleExecutionContextCreated = void 0;
var browserObservation_js_1 = require("../domain/browserObservation.js");
var jsonShape_js_1 = require("../domain/jsonShape.js");
var CdpSafeMetadata_js_1 = require("./CdpSafeMetadata.js");
var CdpCaptureValues_js_1 = require("./CdpCaptureValues.js");
var CdpCaptureEventBodyShapes_js_1 = require("./CdpCaptureEventBodyShapes.js");
var CdpCaptureEventHelpers_js_1 = require("./CdpCaptureEventHelpers.js");
var CdpCaptureEventTypes_js_1 = require("./CdpCaptureEventTypes.js");
var handleExecutionContextCreated = function (state, params) {
    var _a;
    var context = (0, CdpCaptureValues_js_1.recordValue)(params.context);
    var identifier = (0, CdpCaptureValues_js_1.numberValue)(context === null || context === void 0 ? void 0 : context.id);
    var frameId = (0, CdpCaptureValues_js_1.cdpStringValue)((_a = (0, CdpCaptureValues_js_1.recordValue)(context === null || context === void 0 ? void 0 : context.auxData)) === null || _a === void 0 ? void 0 : _a.frameId);
    if (identifier === undefined ||
        !Number.isSafeInteger(identifier) ||
        frameId === undefined)
        return;
    var key = String(identifier);
    // New contexts may reuse an id. Scripts already parsed keep the frame stored on them.
    state.executionContextFrames.set(key, frameId);
};
exports.handleExecutionContextCreated = handleExecutionContextCreated;
var handleExecutionContextDestroyed = function (state, params) {
    var key = (0, CdpCaptureEventHelpers_js_1.executionContextKey)(params.executionContextId);
    if (key !== null)
        state.executionContextFrames.delete(key);
};
exports.handleExecutionContextDestroyed = handleExecutionContextDestroyed;
var handleScriptParsed = function (state, params) {
    var _a, _b, _c, _d;
    var scriptId = (0, CdpCaptureValues_js_1.cdpStringValue)(params.scriptId);
    var rawUrl = (_a = (0, CdpCaptureValues_js_1.cdpStringValue)(params.url)) !== null && _a !== void 0 ? _a : "";
    var sanitized = (0, CdpCaptureValues_js_1.allowedSanitizedUrl)(rawUrl, state.allowedOrigins);
    if (scriptId === undefined) {
        state.completeness.exclude("scripts", "invalid_protocol_value");
        return;
    }
    var replacedBytes = (_b = state.scriptMetadataBytesById.get(scriptId)) !== null && _b !== void 0 ? _b : 0;
    state.scriptMetadataBudgetOmissionsById.delete(scriptId);
    if (replacedBytes > 0) {
        state.scripts.delete(scriptId);
        state.scriptMetadataBytesById.delete(scriptId);
        state.retainedScriptMetadataBytes -= replacedBytes;
    }
    if (sanitized === undefined) {
        state.completeness.exclude("scripts", (0, CdpCaptureEventHelpers_js_1.exclusionReasonForUrl)(rawUrl));
        return;
    }
    var executionContext = (0, CdpCaptureEventHelpers_js_1.executionContextKey)(params.executionContextId);
    var baseScript = __assign(__assign({ scriptId: scriptId, rawUrl: rawUrl, url: sanitized.url, origin: sanitized.origin }, (0, CdpCaptureValues_js_1.scriptMetadataValues)(params)), { language: (_c = (0, CdpCaptureValues_js_1.cdpStringValue)(params.scriptLanguage)) !== null && _c !== void 0 ? _c : null, executionContextKey: executionContext, frameId: executionContext === null
            ? null
            : ((_d = state.executionContextFrames.get(executionContext)) !== null && _d !== void 0 ? _d : null) });
    var baseBytes = scriptMetadataStringBytes(baseScript);
    var sourceMapDeclared = typeof params.sourceMapURL === "string" && params.sourceMapURL.length > 0;
    if (state.scripts.size >= CdpCaptureEventTypes_js_1.CDP_CAPTURE_SCRIPT_METADATA_LIMITS.scripts ||
        baseBytes >
            CdpCaptureEventTypes_js_1.CDP_CAPTURE_SCRIPT_METADATA_LIMITS.retainedBytes -
                state.retainedScriptMetadataBytes) {
        state.rejectedScriptMetadataBudgetCount += 1;
        if (sourceMapDeclared)
            state.rejectedSourceMapMetadataBudgetCount += 1;
        return;
    }
    var sourceMap = sourceMapForScript(params.sourceMapURL, rawUrl, state, CdpCaptureEventTypes_js_1.CDP_CAPTURE_SCRIPT_METADATA_LIMITS.retainedBytes -
        state.retainedScriptMetadataBytes -
        baseBytes);
    var budgetExhausted = sourceMap.budgetExhausted, sourceMapFields = __rest(sourceMap, ["budgetExhausted"]);
    var script = __assign(__assign({}, baseScript), sourceMapFields);
    if (budgetExhausted)
        state.scriptMetadataBudgetOmissionsById.set(scriptId, true);
    var retainedBytes = baseBytes +
        stringByteLength(sourceMap.sourceMapUrl) +
        stringByteLength(sourceMap.sourceMapRawUrl);
    state.retainedScriptMetadataBytes += retainedBytes;
    state.scriptMetadataBytesById.set(scriptId, retainedBytes);
    state.scripts.set(scriptId, script);
};
exports.handleScriptParsed = handleScriptParsed;
var scriptMetadataStringBytes = function (script) {
    return stringByteLength(script.scriptId) +
        stringByteLength(script.rawUrl) +
        stringByteLength(script.url) +
        stringByteLength(script.origin) +
        stringByteLength(script.hash) +
        stringByteLength(script.language) +
        stringByteLength(script.executionContextKey) +
        stringByteLength(script.frameId);
};
var stringByteLength = function (value) {
    return value === null ? 0 : Buffer.byteLength(value, "utf8");
};
var sourceMapForScript = function (value, scriptUrl, state, remainingBytes) {
    var declaredUrl = (0, CdpCaptureValues_js_1.cdpStringValue)(value);
    if (declaredUrl === undefined || declaredUrl === "")
        return {
            sourceMapUrl: null,
            sourceMapRawUrl: null,
            budgetExhausted: false,
        };
    var rawUrl;
    try {
        rawUrl = new URL(declaredUrl, scriptUrl).href;
    }
    catch (cause) {
        // Unparseable URLs are recorded as unsupported, not as failures.
        void cause;
        state.completeness.exclude("source_maps", "unsupported_url");
        return {
            sourceMapUrl: null,
            sourceMapRawUrl: null,
            budgetExhausted: false,
        };
    }
    var sanitized = (0, CdpCaptureValues_js_1.allowedSanitizedUrl)(rawUrl, state.allowedOrigins);
    if (sanitized !== undefined) {
        if (stringByteLength(rawUrl) + stringByteLength(sanitized.url) >
            remainingBytes) {
            return {
                sourceMapUrl: null,
                sourceMapRawUrl: null,
                budgetExhausted: true,
            };
        }
        return {
            sourceMapUrl: sanitized.url,
            sourceMapRawUrl: rawUrl,
            budgetExhausted: false,
        };
    }
    state.completeness.exclude("source_maps", (0, CdpCaptureEventHelpers_js_1.exclusionReasonForUrl)(rawUrl));
    return {
        sourceMapUrl: null,
        sourceMapRawUrl: null,
        budgetExhausted: false,
    };
};
var handleRequestWillBeSent = function (state, params) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    var requestId = (0, CdpCaptureValues_js_1.cdpStringValue)(params.requestId);
    var request = (0, CdpCaptureValues_js_1.recordValue)(params.request);
    if (requestId === undefined) {
        state.completeness.exclude("network_requests", "invalid_protocol_value");
        return;
    }
    if (state.malformedRedirectRequestIds.has(requestId))
        return;
    var previous = state.network.get(requestId);
    if (!Object.hasOwn(params, "redirectResponse") &&
        previous !== undefined &&
        preserveMalformedRedirectEvidence(state, requestId, previous))
        return;
    var method = (0, CdpCaptureValues_js_1.cdpStringValue)(request === null || request === void 0 ? void 0 : request.method);
    var initiator = (0, CdpCaptureValues_js_1.recordValue)(params.initiator);
    var initiatorType = (0, CdpCaptureValues_js_1.cdpStringValue)(initiator === null || initiator === void 0 ? void 0 : initiator.type);
    if (request === undefined ||
        method === undefined ||
        method.length === 0 ||
        initiatorType === undefined ||
        initiatorType.length === 0) {
        preserveMalformedRedirectEvidence(state, requestId, previous);
        return;
    }
    var sanitized = (0, CdpCaptureValues_js_1.allowedSanitizedUrl)(request.url, state.allowedOrigins);
    if (sanitized === undefined) {
        state.completeness.exclude("network_requests", (0, CdpCaptureEventHelpers_js_1.exclusionReasonForUrl)((0, CdpCaptureValues_js_1.cdpStringValue)(request.url)));
        state.network.delete(requestId);
        state.networkRequestTimestamps.delete(requestId);
        return;
    }
    var redirectResponse = (0, CdpCaptureValues_js_1.recordValue)(params.redirectResponse);
    if (Object.hasOwn(params, "redirectResponse") &&
        redirectResponse === undefined &&
        preserveMalformedRedirectEvidence(state, requestId, previous))
        return;
    var redirects = __spreadArray([], ((_a = previous === null || previous === void 0 ? void 0 : previous.redirects) !== null && _a !== void 0 ? _a : []), true);
    if (redirectResponse !== undefined) {
        var rawResponseUrl = (0, CdpCaptureValues_js_1.cdpStringValue)(redirectResponse.url);
        var responseUrl = rawResponseUrl === undefined || rawResponseUrl === ""
            ? undefined
            : (0, CdpCaptureValues_js_1.allowedSanitizedUrl)(rawResponseUrl, state.allowedOrigins);
        var responseUrlReason = redirectResponseUrlReason(rawResponseUrl);
        if (previous === undefined) {
            if (responseUrl === undefined)
                state.completeness.exclude("network_requests", responseUrlReason);
            else
                // CDP may deliver the continuation after its predecessor was excluded
                // by origin policy or before capture began. Keep the final request but
                // report missing prior coverage without calling it malformed protocol.
                state.completeness.attachLimited("network_requests");
        }
        else if (responseUrl === undefined) {
            // redirectResponse belongs to the same request ID and can contain an
            // excluded origin. Drop the entire chain before retaining any details.
            state.completeness.exclude("network_requests", responseUrlReason);
            state.network.delete(requestId);
            state.networkRequestTimestamps.delete(requestId);
            return;
        }
        else {
            var encodedDataLength = (0, CdpCaptureValues_js_1.numberValue)(redirectResponse.encodedDataLength);
            if (encodedDataLength === undefined || encodedDataLength < 0)
                state.completeness.exclude("network_requests", "invalid_protocol_value");
            redirects.push({
                url: previous.url,
                response_url: responseUrl.url,
                method: previous.method,
                resource_type: previous.resource_type,
                status: (_b = (0, CdpCaptureValues_js_1.numberValue)(redirectResponse.status)) !== null && _b !== void 0 ? _b : null,
                mime_type: (_c = (0, CdpCaptureValues_js_1.cdpStringValue)(redirectResponse.mimeType)) !== null && _c !== void 0 ? _c : null,
                encoded_data_length: encodedDataLength === undefined || encodedDataLength < 0
                    ? null
                    : encodedDataLength,
                request_timestamp: (_d = state.networkRequestTimestamps.get(requestId)) !== null && _d !== void 0 ? _d : null,
                // CDP reports redirectResponse on the next requestWillBeSent event.
                // This is the event boundary, not a separately observed response time.
                redirect_event_timestamp: (_e = (0, CdpCaptureValues_js_1.numberValue)(params.timestamp)) !== null && _e !== void 0 ? _e : null,
            });
        }
    }
    var initiatorFrame = (0, CdpCaptureEventHelpers_js_1.initiatorLocation)(initiator);
    var rawInitiatorUrl = (0, CdpCaptureValues_js_1.cdpStringValue)(initiatorFrame === null || initiatorFrame === void 0 ? void 0 : initiatorFrame.url);
    var initiatorUrl = (0, CdpCaptureValues_js_1.allowedSanitizedUrl)(rawInitiatorUrl, state.allowedOrigins);
    if (rawInitiatorUrl !== undefined && initiatorUrl === undefined)
        state.completeness.exclude("network_initiators", (0, CdpCaptureEventHelpers_js_1.exclusionReasonForUrl)(rawInitiatorUrl));
    state.network.set(requestId, {
        request_id: requestId,
        url: sanitized.url,
        origin: (_f = sanitized.origin) !== null && _f !== void 0 ? _f : "",
        method: method,
        resource_type: (_g = (0, CdpCaptureValues_js_1.cdpStringValue)(params.type)) !== null && _g !== void 0 ? _g : null,
        status: null,
        mime_type: null,
        encoded_data_length: null,
        redirects: redirects,
        initiator: {
            type: initiatorType,
            url: (_h = initiatorUrl === null || initiatorUrl === void 0 ? void 0 : initiatorUrl.url) !== null && _h !== void 0 ? _h : null,
            line: (0, CdpCaptureEventHelpers_js_1.integerOrNull)(initiatorFrame === null || initiatorFrame === void 0 ? void 0 : initiatorFrame.lineNumber),
            column: (0, CdpCaptureEventHelpers_js_1.integerOrNull)(initiatorFrame === null || initiatorFrame === void 0 ? void 0 : initiatorFrame.columnNumber),
        },
        body_shapes: (0, CdpCaptureEventBodyShapes_js_1.requestBodyShape)(state, request),
    });
    var timestamp = (0, CdpCaptureValues_js_1.numberValue)(params.timestamp);
    if (timestamp === undefined)
        state.networkRequestTimestamps.delete(requestId);
    else
        state.networkRequestTimestamps.set(requestId, timestamp);
};
exports.handleRequestWillBeSent = handleRequestWillBeSent;
var preserveMalformedRedirectEvidence = function (state, requestId, previous) {
    state.completeness.exclude("network_requests", "invalid_protocol_value");
    if (previous === undefined)
        return false;
    state.malformedRedirectRequestIds.add(requestId);
    if (state.input.include_json_body_shapes &&
        (0, CdpCaptureEventHelpers_js_1.isJsonMediaType)(previous.mime_type) &&
        previous.body_shapes.response === null) {
        (0, CdpCaptureEventBodyShapes_js_1.updateResponseBodyShape)(state, requestId, null);
        state.completeness.exclude("json_body_shapes", "invalid_protocol_value");
    }
    return true;
};
var redirectResponseUrlReason = function (value) {
    if (value === undefined || value === "")
        return "invalid_protocol_value";
    try {
        new URL(value);
    }
    catch (_a) {
        return "invalid_protocol_value";
    }
    return (0, CdpCaptureEventHelpers_js_1.exclusionReasonForUrl)(value);
};
var handleResponseReceived = function (state, params) {
    var _a;
    var _b, _c;
    var requestId = (0, CdpCaptureValues_js_1.cdpStringValue)(params.requestId);
    if (requestId === undefined) {
        state.completeness.exclude("network_requests", "invalid_protocol_value");
        return;
    }
    if (state.malformedRedirectRequestIds.has(requestId))
        return;
    var current = state.network.get(requestId);
    var response = (0, CdpCaptureValues_js_1.recordValue)(params.response);
    if (current === undefined)
        return;
    var sanitized = (0, CdpCaptureValues_js_1.allowedSanitizedUrl)(response === null || response === void 0 ? void 0 : response.url, state.allowedOrigins);
    if (response === undefined || sanitized === undefined) {
        state.completeness.exclude("network_requests", response === undefined
            ? "invalid_protocol_value"
            : (0, CdpCaptureEventHelpers_js_1.exclusionReasonForUrl)((0, CdpCaptureValues_js_1.cdpStringValue)(response.url)));
        state.network.delete(requestId);
        state.networkRequestTimestamps.delete(requestId);
        return;
    }
    state.network.set(requestId, __assign(__assign({}, current), { status: (_b = (0, CdpCaptureValues_js_1.numberValue)(response.status)) !== null && _b !== void 0 ? _b : null, mime_type: (_c = (0, CdpCaptureValues_js_1.cdpStringValue)(response.mimeType)) !== null && _c !== void 0 ? _c : null }));
    var metadata = (0, CdpSafeMetadata_js_1.safeResponseMetadata)(requestId, sanitized.url, response, state.allowedOrigins);
    state.responseMetadata.push(metadata.response);
    (_a = state.agentHints).push.apply(_a, metadata.agentHints);
};
exports.handleResponseReceived = handleResponseReceived;
var handleLoadingFinished = function (state, params) {
    var requestId = (0, CdpCaptureValues_js_1.cdpStringValue)(params.requestId);
    if (requestId === undefined)
        return;
    if (state.malformedRedirectRequestIds.has(requestId))
        return;
    var current = state.network.get(requestId);
    if (current === undefined)
        return;
    var encodedDataLength = (0, CdpCaptureValues_js_1.numberValue)(params.encodedDataLength);
    if (encodedDataLength === undefined || encodedDataLength < 0) {
        state.completeness.exclude("network_requests", "invalid_protocol_value");
        return;
    }
    state.network.set(requestId, __assign(__assign({}, current), { encoded_data_length: encodedDataLength }));
};
exports.handleLoadingFinished = handleLoadingFinished;
var handleConsoleAPICalled = function (state, params) {
    var _a, _b;
    var frame = (0, CdpCaptureEventHelpers_js_1.firstCallFrame)((0, CdpCaptureValues_js_1.recordValue)(params.stackTrace));
    if (frame === undefined) {
        state.completeness.exclude("console_events", "unattributed_origin");
        return;
    }
    var source = (0, CdpCaptureValues_js_1.allowedSanitizedUrl)(frame.url, state.allowedOrigins);
    if (source === undefined) {
        state.completeness.exclude("console_events", (0, CdpCaptureEventHelpers_js_1.exclusionReasonForUrl)((0, CdpCaptureValues_js_1.cdpStringValue)(frame.url)));
        return;
    }
    var arguments_ = (0, CdpCaptureValues_js_1.recordsValue)(params.args);
    state.console.push({
        type: (_a = (0, CdpCaptureValues_js_1.cdpStringValue)(params.type)) !== null && _a !== void 0 ? _a : "unknown",
        timestamp: (_b = (0, CdpCaptureValues_js_1.numberValue)(params.timestamp)) !== null && _b !== void 0 ? _b : 0,
        argument_types: arguments_.map(function (argument) { var _a; return (_a = (0, CdpCaptureValues_js_1.cdpStringValue)(argument.type)) !== null && _a !== void 0 ? _a : "unknown"; }),
        url: source.url,
        line: (0, CdpCaptureEventHelpers_js_1.integerOrNull)(frame.lineNumber),
        column: (0, CdpCaptureEventHelpers_js_1.integerOrNull)(frame.columnNumber),
        text_capture: captureConsoleText(state, arguments_),
    });
};
exports.handleConsoleAPICalled = handleConsoleAPICalled;
var captureConsoleText = function (state, arguments_) {
    if (!state.input.include_console_text)
        return {
            status: "not_approved",
            values: [],
            retained_bytes: 0,
        };
    var values = [];
    var retainedBytes = 0;
    for (var _i = 0, _a = arguments_.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], argumentIndex = _b[0], argument = _b[1];
        var primitive = (0, CdpCaptureEventHelpers_js_1.consolePrimitive)(argument);
        if (primitive === undefined)
            continue;
        var text = primitive.text;
        values.push({
            argument_index: argumentIndex,
            type: primitive.type,
            text: text,
        });
        retainedBytes += Buffer.byteLength(text);
    }
    return {
        status: "included",
        values: values,
        retained_bytes: retainedBytes,
    };
};
var handleWebSocketFrame = function (state, params, direction) {
    var _a, _b, _c;
    var requestId = (0, CdpCaptureValues_js_1.cdpStringValue)(params.requestId);
    if (requestId === undefined)
        return;
    var connection = state.webSocketConnectionsById.get(requestId);
    if (connection === undefined)
        return;
    var response = (0, CdpCaptureValues_js_1.recordValue)(params.response);
    var payload = (_a = (0, CdpCaptureValues_js_1.cdpStringValue)(response === null || response === void 0 ? void 0 : response.payloadData)) !== null && _a !== void 0 ? _a : "";
    var opcode = Math.max(0, Math.trunc((_b = (0, CdpCaptureValues_js_1.numberValue)(response === null || response === void 0 ? void 0 : response.opcode)) !== null && _b !== void 0 ? _b : 0));
    var decoded = opcode === 1 ? undefined : (0, CdpCaptureEventHelpers_js_1.decodeBase64)(payload);
    if (opcode !== 1 && decoded === undefined)
        state.completeness.exclude("websocket_frames", "invalid_protocol_value");
    connection.events.push({
        direction: direction,
        opcode: opcode,
        payload_bytes: opcode === 1 ? Buffer.byteLength(payload) : ((_c = decoded === null || decoded === void 0 ? void 0 : decoded.byteLength) !== null && _c !== void 0 ? _c : null),
        payload_shape: captureWebSocketShape(state, payload, opcode),
    });
};
exports.handleWebSocketFrame = handleWebSocketFrame;
var captureWebSocketShape = function (state, payload, opcode) {
    if (!state.input.include_websocket_shapes)
        return null;
    if (opcode !== 1)
        return { format: "binary", json_shape: null };
    var shape = (0, jsonShape_js_1.inferJsonShape)(payload);
    return {
        format: shape === null ? "text" : "json",
        json_shape: shape,
    };
};
var handleWebSocketCreated = function (state, params) {
    var requestId = (0, CdpCaptureValues_js_1.cdpStringValue)(params.requestId);
    var rawUrl = (0, CdpCaptureValues_js_1.cdpStringValue)(params.url);
    if (requestId === undefined) {
        state.completeness.exclude("websocket_connections", "invalid_protocol_value");
        return;
    }
    if (rawUrl === undefined) {
        state.completeness.exclude("websocket_connections", "invalid_protocol_value");
        return;
    }
    var sourceUrl = (0, browserObservation_js_1.sanitizeBrowserUrl)(rawUrl).url;
    var parsed;
    try {
        parsed = new URL(sourceUrl);
    }
    catch (cause) {
        // Unparseable URLs are recorded as unsupported, not as failures.
        void cause;
        state.completeness.exclude("websocket_connections", "unsupported_url");
        return;
    }
    if (parsed.protocol === "ws:")
        parsed.protocol = "http:";
    else if (parsed.protocol === "wss:")
        parsed.protocol = "https:";
    else {
        state.completeness.exclude("websocket_connections", "unsupported_url");
        return;
    }
    if (!state.allowedOrigins.has(parsed.origin)) {
        state.completeness.exclude("websocket_connections", "disallowed_origin");
        return;
    }
    if (state.webSocketConnectionsById.has(requestId)) {
        state.completeness.exclude("websocket_connections", "invalid_protocol_value");
        return;
    }
    state.webSocketConnectionsById.set(requestId, {
        request_id: requestId,
        url: sourceUrl,
        events: [],
    });
};
exports.handleWebSocketCreated = handleWebSocketCreated;
var handleFrameNavigated = function (state, params) {
    var frame = (0, CdpCaptureValues_js_1.recordValue)(params.frame);
    if (state.mainFrameId === undefined)
        return;
    if (!(0, CdpCaptureEventHelpers_js_1.isMainFrameNavigation)({ method: "Page.frameNavigated", params: params }, state.mainFrameId))
        return;
    var rawUrl = (0, CdpCaptureValues_js_1.cdpStringValue)(frame === null || frame === void 0 ? void 0 : frame.url);
    var loaderId = (0, CdpCaptureValues_js_1.cdpStringValue)(frame === null || frame === void 0 ? void 0 : frame.loaderId);
    // `frameNavigated` re-fires for a document already reported (same URL and
    // loader). Treating that as a navigation aborted a valid capture with
    // `target_changed`, which is a false claim that the target moved.
    var document = "".concat(String(loaderId !== null && loaderId !== void 0 ? loaderId : ""), "\0").concat(String(rawUrl !== null && rawUrl !== void 0 ? rawUrl : ""));
    if (state.committedDocument === document)
        return;
    state.committedDocument = document;
    state.navigationDuringCapture = true;
    if ((0, CdpCaptureValues_js_1.isHttpUrl)(rawUrl) &&
        (0, CdpCaptureValues_js_1.allowedSanitizedUrl)(rawUrl, state.allowedOrigins) === undefined)
        state.originViolation = true;
};
exports.handleFrameNavigated = handleFrameNavigated;
