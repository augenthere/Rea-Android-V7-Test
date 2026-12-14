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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var _TimelineCapture_instances, _TimelineCapture_sequence, _TimelineCapture_pendingReload, _TimelineCapture_scopeExcluded, _TimelineCapture_endReason, _TimelineCapture_listeners, _TimelineCapture_navigationRequested, _TimelineCapture_navigationCommitted, _TimelineCapture_sameDocument, _TimelineCapture_redirect, _TimelineCapture_loadingFailed, _TimelineCapture_lifecycle, _TimelineCapture_add;
Object.defineProperty(exports, "__esModule", { value: true });
exports.observeCdpSession = void 0;
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var browserObservationError_js_1 = require("../domain/browserObservationError.js");
var CdpCaptureCompleteness_js_1 = require("./CdpCaptureCompleteness.js");
var CdpAuthorizedMainFrame_js_1 = require("./CdpAuthorizedMainFrame.js");
var CdpCaptureValues_js_1 = require("./CdpCaptureValues.js");
var CdpCaptureDocuments_js_1 = require("./CdpCaptureDocuments.js");
var CdpCaptureEventHelpers_js_1 = require("./CdpCaptureEventHelpers.js");
var CdpTargetEvents_js_1 = require("./CdpTargetEvents.js");
/** Observe external user actions without rejecting approved same-origin navigation. */
var observeCdpSession = function (context) { return __awaiter(void 0, void 0, void 0, function () {
    var allowedOrigins, initial, initialUrl, mainFrameId, capture, removeListener, removeDisconnectListener, armedAt, endReason;
    var _a, _b, _c, _d, _e;
    return __generator(this, function (_f) {
        switch (_f.label) {
            case 0:
                allowedOrigins = new Set(context.input.allowed_origins);
                return [4 /*yield*/, (0, CdpAuthorizedMainFrame_js_1.authorizedMainFrame)({
                        connection: context.connection,
                        sessionId: context.sessionId,
                        signal: context.signal,
                        allowedOrigins: allowedOrigins,
                        operation: "observe_web_session",
                    })];
            case 1:
                initial = _f.sent();
                initialUrl = (_a = (0, CdpCaptureDocuments_js_1.mainFrameUrl)(initial)) !== null && _a !== void 0 ? _a : "";
                mainFrameId = frameId(initial);
                if (mainFrameId === undefined)
                    throw new browserObservationError_js_1.BrowserObservationError("inspect_web_page", "protocol_error");
                capture = new TimelineCapture(allowedOrigins, mainFrameId, initialUrl);
                removeListener = context.connection.onEvent(function (event) {
                    if ((0, CdpTargetEvents_js_1.cdpTargetEventMatches)(event, context.sessionId))
                        capture.ingest(event);
                });
                removeDisconnectListener = context.connection.onDisconnect(function () {
                    return capture.targetTerminated();
                });
                _f.label = 2;
            case 2:
                _f.trys.push([2, , 11, 12]);
                return [4 /*yield*/, context.connection.send("Page.enable", {}, context.sessionId, context.signal)];
            case 3:
                _f.sent();
                return [4 /*yield*/, context.connection.send("Network.enable", {}, context.sessionId, context.signal)];
            case 4:
                _f.sent();
                return [4 /*yield*/, context.connection.send("Page.setLifecycleEventsEnabled", { enabled: true }, context.sessionId, context.signal)];
            case 5:
                _f.sent();
                armedAt = new Date().toISOString();
                return [4 /*yield*/, ((_b = context.progress) === null || _b === void 0 ? void 0 : _b.report({
                        phase: "browser_observation",
                        completed: 1,
                        total: 2,
                        message: "Browser observation armed; perform the requested user action now",
                    }))];
            case 6:
                _f.sent();
                return [4 /*yield*/, waitForWindow(context.input.observation_ms, capture, context.signal)];
            case 7:
                endReason = _f.sent();
                if (!(endReason === "window_elapsed")) return [3 /*break*/, 9];
                return [4 /*yield*/, captureFinalUrl(context, capture, allowedOrigins)];
            case 8:
                endReason = _f.sent();
                _f.label = 9;
            case 9: return [4 /*yield*/, ((_c = context.progress) === null || _c === void 0 ? void 0 : _c.report({
                    phase: "browser_observation",
                    completed: 2,
                    total: 2,
                    message: "Browser observation window ended",
                    terminal: true,
                }))];
            case 10:
                _f.sent();
                if (capture.scopeExcluded)
                    endReason = "target_left_scope";
                return [2 /*return*/, {
                        browser: context.discovery.version,
                        target: {
                            target_id: context.target.id,
                            initial_url: (_e = (_d = (0, CdpCaptureValues_js_1.allowedSanitizedUrl)(initialUrl, allowedOrigins)) === null || _d === void 0 ? void 0 : _d.url) !== null && _e !== void 0 ? _e : "",
                            final_url: capture.finalUrl,
                        },
                        window: {
                            armed_at: armedAt,
                            ended_at: new Date().toISOString(),
                            requested_ms: context.input.observation_ms,
                            end_reason: endReason,
                        },
                        timeline: capture.timeline,
                        completeness: capture.completeness.snapshot(),
                        limitations: [
                            "The timeline begins after REA attaches; earlier navigation and network activity is unavailable.",
                            "Only navigation metadata is retained; headers, bodies, cookies, console values, and payloads are not captured by this tool.",
                            "An out-of-policy destination ends collection immediately and is recorded without its URL.",
                        ],
                    }];
            case 11:
                removeListener();
                removeDisconnectListener();
                return [7 /*endfinally*/];
            case 12: return [2 /*return*/];
        }
    });
}); };
exports.observeCdpSession = observeCdpSession;
var TimelineCapture = /** @class */ (function () {
    function TimelineCapture(allowedOrigins, mainFrameId, initialUrl) {
        var _a, _b;
        _TimelineCapture_instances.add(this);
        this.allowedOrigins = allowedOrigins;
        this.mainFrameId = mainFrameId;
        this.timeline = [];
        this.completeness = new CdpCaptureCompleteness_js_1.CdpCaptureCompleteness(["timeline"]);
        _TimelineCapture_sequence.set(this, 0);
        _TimelineCapture_pendingReload.set(this, false);
        _TimelineCapture_scopeExcluded.set(this, false);
        _TimelineCapture_endReason.set(this, void 0);
        _TimelineCapture_listeners.set(this, new Set());
        this.finalUrl =
            (_b = (_a = (0, CdpCaptureValues_js_1.allowedSanitizedUrl)(initialUrl, allowedOrigins)) === null || _a === void 0 ? void 0 : _a.url) !== null && _b !== void 0 ? _b : null;
    }
    TimelineCapture.prototype.ingest = function (event) {
        if (__classPrivateFieldGet(this, _TimelineCapture_endReason, "f") !== undefined || __classPrivateFieldGet(this, _TimelineCapture_scopeExcluded, "f"))
            return;
        var params = (0, CdpCaptureValues_js_1.recordValue)(event.params);
        if (params === undefined)
            return;
        switch (event.method) {
            case "Page.frameRequestedNavigation":
                __classPrivateFieldGet(this, _TimelineCapture_instances, "m", _TimelineCapture_navigationRequested).call(this, event, params);
                break;
            case "Page.frameNavigated":
                __classPrivateFieldGet(this, _TimelineCapture_instances, "m", _TimelineCapture_navigationCommitted).call(this, event, params);
                break;
            case "Page.navigatedWithinDocument":
                __classPrivateFieldGet(this, _TimelineCapture_instances, "m", _TimelineCapture_sameDocument).call(this, event, params);
                break;
            case "Network.requestWillBeSent":
                __classPrivateFieldGet(this, _TimelineCapture_instances, "m", _TimelineCapture_redirect).call(this, params);
                break;
            case "Network.loadingFailed":
                __classPrivateFieldGet(this, _TimelineCapture_instances, "m", _TimelineCapture_loadingFailed).call(this, params);
                break;
            case "Page.lifecycleEvent":
                __classPrivateFieldGet(this, _TimelineCapture_instances, "m", _TimelineCapture_lifecycle).call(this, params);
                break;
            case "Inspector.targetCrashed":
            case "Target.detachedFromTarget":
                this.targetTerminated();
                break;
        }
    };
    TimelineCapture.prototype.onEnd = function (listener) {
        var _this = this;
        if (__classPrivateFieldGet(this, _TimelineCapture_endReason, "f") !== undefined)
            listener(__classPrivateFieldGet(this, _TimelineCapture_endReason, "f"));
        else
            __classPrivateFieldGet(this, _TimelineCapture_listeners, "f").add(listener);
        return function () { return __classPrivateFieldGet(_this, _TimelineCapture_listeners, "f").delete(listener); };
    };
    TimelineCapture.prototype.end = function (reason) {
        if (__classPrivateFieldGet(this, _TimelineCapture_endReason, "f") !== undefined)
            return;
        __classPrivateFieldSet(this, _TimelineCapture_endReason, reason, "f");
        for (var _i = 0, _a = __classPrivateFieldGet(this, _TimelineCapture_listeners, "f"); _i < _a.length; _i++) {
            var listener = _a[_i];
            listener(reason);
        }
        __classPrivateFieldGet(this, _TimelineCapture_listeners, "f").clear();
    };
    TimelineCapture.prototype.targetTerminated = function () {
        if (__classPrivateFieldGet(this, _TimelineCapture_endReason, "f") !== undefined)
            return;
        __classPrivateFieldGet(this, _TimelineCapture_instances, "m", _TimelineCapture_add).call(this, {
            type: "target_terminated",
            params: {},
            rawUrl: null,
            requestId: null,
            detail: "target_terminated",
        });
        this.end("target_terminated");
    };
    TimelineCapture.prototype.setFinalUrl = function (rawUrl) {
        if (__classPrivateFieldGet(this, _TimelineCapture_scopeExcluded, "f"))
            return;
        var destination = scopedUrl(rawUrl, this.allowedOrigins);
        this.finalUrl = destination.scope === "approved" ? destination.url : null;
    };
    Object.defineProperty(TimelineCapture.prototype, "scopeExcluded", {
        get: function () {
            return __classPrivateFieldGet(this, _TimelineCapture_scopeExcluded, "f");
        },
        enumerable: false,
        configurable: true
    });
    TimelineCapture.prototype.excludeTargetScope = function (reason) {
        if (__classPrivateFieldGet(this, _TimelineCapture_scopeExcluded, "f"))
            return;
        __classPrivateFieldSet(this, _TimelineCapture_scopeExcluded, true, "f");
        this.finalUrl = null;
        this.completeness.exclude("timeline", reason);
    };
    return TimelineCapture;
}());
_TimelineCapture_sequence = new WeakMap(), _TimelineCapture_pendingReload = new WeakMap(), _TimelineCapture_scopeExcluded = new WeakMap(), _TimelineCapture_endReason = new WeakMap(), _TimelineCapture_listeners = new WeakMap(), _TimelineCapture_instances = new WeakSet(), _TimelineCapture_navigationRequested = function _TimelineCapture_navigationRequested(event, params) {
    var _a;
    if (!(0, CdpCaptureEventHelpers_js_1.isMainFrameNavigation)(event, this.mainFrameId))
        return;
    var reason = safeDetail(params.reason);
    __classPrivateFieldSet(this, _TimelineCapture_pendingReload, reason === "reload", "f");
    __classPrivateFieldGet(this, _TimelineCapture_instances, "m", _TimelineCapture_add).call(this, {
        type: "navigation_requested",
        params: params,
        rawUrl: (_a = (0, CdpCaptureValues_js_1.cdpStringValue)(params.url)) !== null && _a !== void 0 ? _a : null,
        requestId: null,
        detail: reason,
    });
}, _TimelineCapture_navigationCommitted = function _TimelineCapture_navigationCommitted(event, params) {
    var frame = (0, CdpCaptureValues_js_1.recordValue)(params.frame);
    if (!(0, CdpCaptureEventHelpers_js_1.isMainFrameNavigation)(event, this.mainFrameId))
        return;
    var rawUrl = (0, CdpCaptureValues_js_1.cdpStringValue)(frame === null || frame === void 0 ? void 0 : frame.url);
    var destination = scopedUrl(rawUrl, this.allowedOrigins);
    __classPrivateFieldGet(this, _TimelineCapture_instances, "m", _TimelineCapture_add).call(this, {
        type: __classPrivateFieldGet(this, _TimelineCapture_pendingReload, "f") ? "same_origin_reload" : "navigation_committed",
        params: __assign(__assign({}, params), { frameId: frame === null || frame === void 0 ? void 0 : frame.id, loaderId: frame === null || frame === void 0 ? void 0 : frame.loaderId }),
        rawUrl: rawUrl !== null && rawUrl !== void 0 ? rawUrl : null,
        requestId: null,
        detail: safeDetail(frame === null || frame === void 0 ? void 0 : frame.transitionType),
    });
    __classPrivateFieldSet(this, _TimelineCapture_pendingReload, false, "f");
    if (destination.scope === "approved")
        this.finalUrl = destination.url;
    else {
        this.excludeTargetScope("out_of_target_scope");
        this.end("target_left_scope");
    }
}, _TimelineCapture_sameDocument = function _TimelineCapture_sameDocument(event, params) {
    if (!(0, CdpCaptureEventHelpers_js_1.isMainFrameNavigation)(event, this.mainFrameId))
        return;
    var rawUrl = (0, CdpCaptureValues_js_1.cdpStringValue)(params.url);
    var destination = scopedUrl(rawUrl, this.allowedOrigins);
    __classPrivateFieldGet(this, _TimelineCapture_instances, "m", _TimelineCapture_add).call(this, {
        type: "same_document_navigation",
        params: params,
        rawUrl: rawUrl !== null && rawUrl !== void 0 ? rawUrl : null,
        requestId: null,
        detail: null,
    });
    if (destination.scope === "approved")
        this.finalUrl = destination.url;
    else {
        this.excludeTargetScope("out_of_target_scope");
        this.end("target_left_scope");
    }
}, _TimelineCapture_redirect = function _TimelineCapture_redirect(params) {
    var _a;
    var resourceType = (0, CdpCaptureValues_js_1.cdpStringValue)(params.type);
    if (resourceType !== undefined && resourceType !== "Document")
        return;
    if ((0, CdpCaptureValues_js_1.cdpStringValue)(params.frameId) !== this.mainFrameId ||
        (0, CdpCaptureValues_js_1.recordValue)(params.redirectResponse) === undefined)
        return;
    var request = (0, CdpCaptureValues_js_1.recordValue)(params.request);
    var rawUrl = (0, CdpCaptureValues_js_1.cdpStringValue)(request === null || request === void 0 ? void 0 : request.url);
    var destination = scopedUrl(rawUrl, this.allowedOrigins);
    __classPrivateFieldGet(this, _TimelineCapture_instances, "m", _TimelineCapture_add).call(this, {
        type: "redirect",
        params: params,
        rawUrl: rawUrl !== null && rawUrl !== void 0 ? rawUrl : null,
        requestId: (_a = (0, CdpCaptureValues_js_1.cdpStringValue)(params.requestId)) !== null && _a !== void 0 ? _a : null,
        detail: null,
    });
    if (destination.scope !== "approved") {
        this.excludeTargetScope("out_of_target_scope");
        this.end("target_left_scope");
    }
}, _TimelineCapture_loadingFailed = function _TimelineCapture_loadingFailed(params) {
    var _a;
    var frame = (0, CdpCaptureValues_js_1.cdpStringValue)(params.frameId);
    if (frame !== undefined && frame !== this.mainFrameId)
        return;
    __classPrivateFieldGet(this, _TimelineCapture_instances, "m", _TimelineCapture_add).call(this, {
        type: "load_failed",
        params: params,
        rawUrl: null,
        requestId: (_a = (0, CdpCaptureValues_js_1.cdpStringValue)(params.requestId)) !== null && _a !== void 0 ? _a : null,
        detail: safeNetworkError(params.errorText),
    });
}, _TimelineCapture_lifecycle = function _TimelineCapture_lifecycle(params) {
    if ((0, CdpCaptureValues_js_1.cdpStringValue)(params.frameId) !== this.mainFrameId)
        return;
    __classPrivateFieldGet(this, _TimelineCapture_instances, "m", _TimelineCapture_add).call(this, {
        type: "lifecycle",
        params: params,
        rawUrl: null,
        requestId: null,
        detail: safeDetail(params.name),
    });
}, _TimelineCapture_add = function _TimelineCapture_add(options) {
    var _a, _b;
    var type = options.type, params = options.params, _c = options.rawUrl, rawUrl = _c === void 0 ? null : _c, _d = options.requestId, requestId = _d === void 0 ? null : _d, _e = options.detail, detail = _e === void 0 ? null : _e;
    var destination = rawUrl == null ? null : scopedUrl(rawUrl, this.allowedOrigins);
    __classPrivateFieldSet(this, _TimelineCapture_sequence, __classPrivateFieldGet(this, _TimelineCapture_sequence, "f") + 1, "f");
    this.timeline.push({
        sequence: __classPrivateFieldGet(this, _TimelineCapture_sequence, "f"),
        type: type,
        timestamp: Math.max(0, (_a = (0, CdpCaptureValues_js_1.numberValue)(params.timestamp)) !== null && _a !== void 0 ? _a : 0),
        frame_id: boundedId(params.frameId),
        loader_id: boundedId(params.loaderId),
        request_id: requestId !== null && requestId !== void 0 ? requestId : null,
        url: (destination === null || destination === void 0 ? void 0 : destination.scope) === "approved" ? destination.url : null,
        destination_scope: (_b = destination === null || destination === void 0 ? void 0 : destination.scope) !== null && _b !== void 0 ? _b : null,
        detail: detail,
    });
};
var waitForWindow = function (durationMs, capture, signal) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, new Promise(function (resolve, reject) {
                    var settled = false;
                    var removeEnd = function () { };
                    var finish = function (reason) {
                        if (settled)
                            return;
                        settled = true;
                        clearTimeout(timer);
                        signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", onAbort);
                        removeEnd();
                        resolve(reason);
                    };
                    var onAbort = function () {
                        if (settled)
                            return;
                        settled = true;
                        clearTimeout(timer);
                        removeEnd();
                        reject(new analysisErrorCore_js_1.AnalysisCancelledError("observe_web_session"));
                    };
                    var timer = setTimeout(function () { return finish("window_elapsed"); }, durationMs);
                    removeEnd = capture.onEnd(finish);
                    signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", onAbort, { once: true });
                    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                        onAbort();
                })];
            case 1: return [2 /*return*/, _a.sent()];
        }
    });
}); };
var captureFinalUrl = function (context, capture, allowedOrigins) { return __awaiter(void 0, void 0, void 0, function () {
    var result, url;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (capture.scopeExcluded)
                    return [2 /*return*/, "target_left_scope"];
                return [4 /*yield*/, context.connection.send("Page.getFrameTree", {}, context.sessionId, context.signal)];
            case 1:
                result = _a.sent();
                if (capture.scopeExcluded)
                    return [2 /*return*/, "target_left_scope"];
                url = (0, CdpCaptureDocuments_js_1.mainFrameUrl)(result);
                if (url !== undefined &&
                    (0, CdpCaptureValues_js_1.allowedSanitizedUrl)(url, allowedOrigins) !== undefined) {
                    capture.setFinalUrl(url);
                    return [2 /*return*/, "window_elapsed"];
                }
                capture.excludeTargetScope(url === undefined ? "invalid_protocol_value" : "out_of_target_scope");
                return [2 /*return*/, "target_left_scope"];
        }
    });
}); };
var frameId = function (result) {
    var _a, _b, _c;
    return (0, CdpCaptureValues_js_1.cdpStringValue)((_c = (0, CdpCaptureValues_js_1.recordValue)((_b = (0, CdpCaptureValues_js_1.recordValue)((_a = (0, CdpCaptureValues_js_1.recordValue)(result)) === null || _a === void 0 ? void 0 : _a.frameTree)) === null || _b === void 0 ? void 0 : _b.frame)) === null || _c === void 0 ? void 0 : _c.id);
};
var scopedUrl = function (value, allowedOrigins) {
    var allowed = (0, CdpCaptureValues_js_1.allowedSanitizedUrl)(value, allowedOrigins);
    if (allowed !== undefined)
        return { url: allowed.url, scope: "approved" };
    return (0, CdpCaptureValues_js_1.isHttpUrl)(value)
        ? { url: null, scope: "outside_policy" }
        : { url: null, scope: "unsupported" };
};
var boundedId = function (value) { var _a; return (_a = (0, CdpCaptureValues_js_1.cdpStringValue)(value)) !== null && _a !== void 0 ? _a : null; };
var safeDetail = function (value) {
    var _a;
    var detail = (_a = (0, CdpCaptureValues_js_1.cdpStringValue)(value)) === null || _a === void 0 ? void 0 : _a.toLowerCase();
    return detail !== undefined && /^[a-z0-9_.:-]{1,100}$/u.test(detail)
        ? detail
        : null;
};
var safeNetworkError = function (value) {
    var error = (0, CdpCaptureValues_js_1.cdpStringValue)(value);
    return error !== undefined && /^net::ERR_[A-Z0-9_]{1,100}$/u.test(error)
        ? error
        : null;
};
