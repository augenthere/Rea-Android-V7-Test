"use strict";
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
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
var _CdpCaptureEvents_scriptMetadataBudgetExclusionsRecorded, _CdpCaptureEvents_networkRequestOccurrences, _CdpCaptureEvents_responseBodyExaminedOccurrences;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CdpCaptureEvents = void 0;
var CdpCaptureCompleteness_js_1 = require("./CdpCaptureCompleteness.js");
var bodyShapes = require("./CdpCaptureEventBodyShapes.js");
var handlers = require("./CdpCaptureEventHandlers.js");
var CdpCaptureEventHelpers_js_1 = require("./CdpCaptureEventHelpers.js");
var CdpCaptureValues_js_1 = require("./CdpCaptureValues.js");
/** Event accumulator that validates and normalizes payloads at ingestion. */
var CdpCaptureEvents = /** @class */ (function () {
    function CdpCaptureEvents(input, allowedOrigins) {
        _CdpCaptureEvents_scriptMetadataBudgetExclusionsRecorded.set(this, false);
        _CdpCaptureEvents_networkRequestOccurrences.set(this, new Map());
        _CdpCaptureEvents_responseBodyExaminedOccurrences.set(this, new Map());
        this.scripts = new Map();
        this.scriptMetadataBudgetOmissionsById = new Map();
        this.rejectedScriptMetadataBudgetCount = 0;
        this.rejectedSourceMapMetadataBudgetCount = 0;
        this.scriptMetadataBytesById = new Map();
        this.retainedScriptMetadataBytes = 0;
        this.executionContextFrames = new Map();
        this.network = new Map();
        this.networkRequestTimestamps = new Map();
        this.malformedRedirectRequestIds = new Set();
        this.webSocketConnectionsById = new Map();
        this.console = [];
        this.responseMetadata = [];
        this.agentHints = [];
        this.completeness = new CdpCaptureCompleteness_js_1.CdpCaptureCompleteness([
            "network_requests",
            "console_events",
            "websocket_connections",
            "websocket_frames",
            "metadata",
        ]);
        this.originViolation = false;
        this.navigationDuringCapture = false;
        this.mainFrameId = undefined;
        this.committedDocument = undefined;
        this.input = input;
        this.allowedOrigins = allowedOrigins;
    }
    CdpCaptureEvents.prototype.beginAuthorizedFrame = function (frameId) {
        this.mainFrameId = frameId;
        this.originViolation = false;
        this.navigationDuringCapture = false;
        this.committedDocument = undefined;
        this.scripts.clear();
        this.scriptMetadataBudgetOmissionsById.clear();
        this.rejectedScriptMetadataBudgetCount = 0;
        this.rejectedSourceMapMetadataBudgetCount = 0;
        this.scriptMetadataBytesById.clear();
        this.retainedScriptMetadataBytes = 0;
        __classPrivateFieldSet(this, _CdpCaptureEvents_scriptMetadataBudgetExclusionsRecorded, false, "f");
        this.executionContextFrames.clear();
        this.network.clear();
        this.networkRequestTimestamps.clear();
        __classPrivateFieldGet(this, _CdpCaptureEvents_networkRequestOccurrences, "f").clear();
        __classPrivateFieldGet(this, _CdpCaptureEvents_responseBodyExaminedOccurrences, "f").clear();
        this.malformedRedirectRequestIds.clear();
        this.webSocketConnectionsById.clear();
        this.console.length = 0;
        this.responseMetadata.length = 0;
        this.agentHints.length = 0;
        this.completeness.reset();
        if (!this.input.include_console_text)
            this.completeness.exclude("console_text", "not_approved", null);
        if (!this.input.include_json_body_shapes)
            this.completeness.exclude("json_body_shapes", "not_approved", null);
        if (!this.input.include_websocket_shapes)
            this.completeness.exclude("websocket_shapes", "not_approved", null);
    };
    CdpCaptureEvents.prototype.beginFinalCapture = function (frameId) {
        this.mainFrameId = frameId;
        // Deliberately does not clear `navigationDuringCapture`. A main-frame
        // navigation observed during the observation window means the page never
        // settled, and clearing the flag here reported the capture as clean while
        // carrying pre-navigation scripts, network and console into the inventory
        // of the new document. The caller now reports `target_changed` instead.
        // `committedDocument` is dropped so the new document's frame events are
        // compared against itself rather than the document we just left.
        this.committedDocument = undefined;
    };
    /** Record final script metadata omissions after all scriptParsed replacements. */
    CdpCaptureEvents.prototype.recordScriptMetadataBudgetExclusions = function () {
        if (__classPrivateFieldGet(this, _CdpCaptureEvents_scriptMetadataBudgetExclusionsRecorded, "f"))
            return;
        __classPrivateFieldSet(this, _CdpCaptureEvents_scriptMetadataBudgetExclusionsRecorded, true, "f");
        var omittedScripts = this.rejectedScriptMetadataBudgetCount;
        var omittedSourceMaps = this.rejectedSourceMapMetadataBudgetCount +
            this.scriptMetadataBudgetOmissionsById.size;
        if (omittedScripts > 0)
            this.completeness.exclude("scripts", "resource_budget_exhausted", omittedScripts);
        if (omittedSourceMaps > 0)
            this.completeness.exclude("source_maps", "resource_budget_exhausted", omittedSourceMaps);
    };
    CdpCaptureEvents.prototype.ingest = function (event) {
        var _a;
        var params = (0, CdpCaptureValues_js_1.recordValue)(event.params);
        if (params === undefined)
            return;
        switch (event.method) {
            case "Runtime.executionContextCreated":
                handlers.handleExecutionContextCreated(this, params);
                break;
            case "Runtime.executionContextDestroyed":
                handlers.handleExecutionContextDestroyed(this, params);
                break;
            case "Runtime.executionContextsCleared":
                this.executionContextFrames.clear();
                break;
            case "Debugger.scriptParsed":
                handlers.handleScriptParsed(this, params);
                break;
            case "Network.requestWillBeSent": {
                var requestId = (0, CdpCaptureValues_js_1.cdpStringValue)(params.requestId);
                var previous = requestId === undefined ? undefined : this.network.get(requestId);
                handlers.handleRequestWillBeSent(this, params);
                if (requestId !== undefined && this.network.get(requestId) !== previous)
                    __classPrivateFieldGet(this, _CdpCaptureEvents_networkRequestOccurrences, "f").set(requestId, ((_a = __classPrivateFieldGet(this, _CdpCaptureEvents_networkRequestOccurrences, "f").get(requestId)) !== null && _a !== void 0 ? _a : 0) + 1);
                break;
            }
            case "Network.responseReceived":
                handlers.handleResponseReceived(this, params);
                break;
            case "Network.loadingFinished":
                handlers.handleLoadingFinished(this, params);
                break;
            case "Runtime.consoleAPICalled":
                handlers.handleConsoleAPICalled(this, params);
                break;
            case "Page.frameNavigated":
                handlers.handleFrameNavigated(this, params);
                break;
            case "Network.webSocketCreated":
                handlers.handleWebSocketCreated(this, params);
                break;
            case "Network.webSocketFrameSent":
                handlers.handleWebSocketFrame(this, params, "sent");
                break;
            case "Network.webSocketFrameReceived":
                handlers.handleWebSocketFrame(this, params, "received");
                break;
        }
    };
    /** Resolve a transient execution context to one already authorized frame. */
    CdpCaptureEvents.prototype.frameForScript = function (script, allowedFrameIds) {
        return script.frameId !== null && allowedFrameIds.has(script.frameId)
            ? script.frameId
            : null;
    };
    CdpCaptureEvents.prototype.responseBodyRequests = function () {
        var _this = this;
        if (!this.input.include_json_body_shapes)
            return [];
        return __spreadArray([], this.network.values(), true).filter(function (request) { return !_this.malformedRedirectRequestIds.has(request.request_id); })
            .filter(function (request) { return (0, CdpCaptureEventHelpers_js_1.isJsonMediaType)(request.mime_type); })
            .flatMap(function (request) {
            var occurrence = __classPrivateFieldGet(_this, _CdpCaptureEvents_networkRequestOccurrences, "f").get(request.request_id);
            return occurrence === undefined
                ? []
                : [{ requestId: request.request_id, occurrence: occurrence }];
        });
    };
    CdpCaptureEvents.prototype.currentResponseBodyRequest = function (candidate) {
        if (candidate.occurrence !==
            __classPrivateFieldGet(this, _CdpCaptureEvents_networkRequestOccurrences, "f").get(candidate.requestId))
            return undefined;
        return this.network.get(candidate.requestId);
    };
    CdpCaptureEvents.prototype.responseBodyUnavailable = function (candidate) {
        if (this.currentResponseBodyRequest(candidate) === undefined)
            return;
        __classPrivateFieldGet(this, _CdpCaptureEvents_responseBodyExaminedOccurrences, "f").set(candidate.requestId, candidate.occurrence);
        if (this.malformedRedirectRequestIds.has(candidate.requestId))
            return;
        bodyShapes.updateResponseBodyShape(this, candidate.requestId, null);
        this.completeness.unavailable("json_body_shapes");
    };
    /**
     * Mark eligible response bodies that arrived after the fetch pass was
     * enumerated.
     */
    CdpCaptureEvents.prototype.settleUnexaminedResponseBodies = function () {
        for (var _i = 0, _a = this.responseBodyRequests(); _i < _a.length; _i++) {
            var candidate = _a[_i];
            var request = this.currentResponseBodyRequest(candidate);
            if ((request === null || request === void 0 ? void 0 : request.body_shapes.response) === null &&
                __classPrivateFieldGet(this, _CdpCaptureEvents_responseBodyExaminedOccurrences, "f").get(candidate.requestId) !==
                    candidate.occurrence)
                this.responseBodyUnavailable(candidate);
        }
    };
    CdpCaptureEvents.prototype.ingestResponseBody = function (candidate, value) {
        if (this.currentResponseBodyRequest(candidate) === undefined)
            return;
        __classPrivateFieldGet(this, _CdpCaptureEvents_responseBodyExaminedOccurrences, "f").set(candidate.requestId, candidate.occurrence);
        if (this.malformedRedirectRequestIds.has(candidate.requestId))
            return;
        bodyShapes.ingestResponseBodyShape(this, candidate.requestId, value);
    };
    return CdpCaptureEvents;
}());
exports.CdpCaptureEvents = CdpCaptureEvents;
_CdpCaptureEvents_scriptMetadataBudgetExclusionsRecorded = new WeakMap(), _CdpCaptureEvents_networkRequestOccurrences = new WeakMap(), _CdpCaptureEvents_responseBodyExaminedOccurrences = new WeakMap();
