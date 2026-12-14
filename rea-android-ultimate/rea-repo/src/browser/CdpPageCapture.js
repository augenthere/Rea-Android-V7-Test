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
exports.capturePage = void 0;
var browserObservationError_js_1 = require("../domain/browserObservationError.js");
var webInventory_js_1 = require("../domain/webInventory.js");
var CdpCaptureEvents_js_1 = require("./CdpCaptureEvents.js");
var CdpAuthorizedMainFrame_js_1 = require("./CdpAuthorizedMainFrame.js");
var CdpCaptureStorage_js_1 = require("./CdpCaptureStorage.js");
var CdpOptionalCommand_js_1 = require("./CdpOptionalCommand.js");
var CdpCommandRejection_js_1 = require("./CdpCommandRejection.js");
var CdpCaptureDocuments_js_1 = require("./CdpCaptureDocuments.js");
var CdpCaptureDomSvg_js_1 = require("./CdpCaptureDomSvg.js");
var CdpCaptureValues_js_1 = require("./CdpCaptureValues.js");
var CdpPageCaptureScripts_js_1 = require("./CdpPageCaptureScripts.js");
var CdpPageCaptureWorkers_js_1 = require("./CdpPageCaptureWorkers.js");
/** Capture and normalize one attached page without evaluating page JavaScript. */
var capturePage = function (context) { return __awaiter(void 0, void 0, void 0, function () {
    var allowedOrigins, events, removeListener, state;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                allowedOrigins = new Set(context.input.allowed_origins);
                events = new CdpCaptureEvents_js_1.CdpCaptureEvents(context.input, allowedOrigins);
                removeListener = context.connection.onEvent(function (event) {
                    if (event.sessionId !== context.sessionId)
                        return;
                    events.ingest(event);
                });
                state = {
                    context: context,
                    events: events,
                    allowedOrigins: allowedOrigins,
                    limitations: __spreadArray([
                        "Observation starts when REA attaches; prior network and console activity is unavailable.",
                        "Raw network headers, bodies, cookies, storage values, console objects, and WebSocket payloads are never retained; explicitly requested primitive console text is retained verbatim, while payload captures retain value-free shapes.",
                        "Source maps are reported only as declarative URLs and are not fetched.",
                        "URL-less scripts and console events without an allowed source URL are excluded because their origin cannot be proven."
                    ], (context.target.attached === null
                        ? [
                            "CDP discovery omitted the target attachment state; attached is reported as unknown.",
                        ]
                        : []), true),
                    startedAt: new Date().toISOString(),
                };
                _a.label = 1;
            case 1:
                _a.trys.push([1, , 3, 4]);
                return [4 /*yield*/, captureAuthorizedPage(state)];
            case 2: return [2 /*return*/, _a.sent()];
            case 3:
                removeListener();
                return [7 /*endfinally*/];
            case 4: return [2 /*return*/];
        }
    });
}); };
exports.capturePage = capturePage;
var captureAuthorizedPage = function (state) { return __awaiter(void 0, void 0, void 0, function () {
    var context, allowedOrigins, limitations, connection, sessionId, input, signal, frameResult, attachedUrl, frameCapture, frames, captureFrame, resourceCapture, _a, resources, dom, accessibility, scripts, workers, storageCapture, completedFrameResult, completedUrl;
    var _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                context = state.context, allowedOrigins = state.allowedOrigins, limitations = state.limitations;
                connection = context.connection, sessionId = context.sessionId, input = context.input, signal = context.signal;
                return [4 /*yield*/, authorizeObservationWindow(state)];
            case 1:
                _d.sent();
                return [4 /*yield*/, captureJsonResponseBodies(state)];
            case 2:
                _d.sent();
                return [4 /*yield*/, (0, CdpAuthorizedMainFrame_js_1.authorizedMainFrame)({
                        connection: context.connection,
                        sessionId: context.sessionId,
                        signal: context.signal,
                        allowedOrigins: allowedOrigins,
                        operation: context.operation,
                    })];
            case 3:
                frameResult = _d.sent();
                attachedUrl = (_b = (0, CdpCaptureDocuments_js_1.mainFrameUrl)(frameResult)) !== null && _b !== void 0 ? _b : "";
                frameCapture = (0, CdpCaptureDocuments_js_1.captureFrames)(frameResult, allowedOrigins, undefined, state.events.completeness);
                frames = frameCapture.items;
                captureFrame = frames[0];
                if (captureFrame === undefined)
                    throw new browserObservationError_js_1.BrowserObservationError("inspect_web_page", "target_not_allowed");
                state.events.beginFinalCapture(captureFrame.frame_id);
                _a = CdpCaptureDocuments_js_1.captureResources;
                return [4 /*yield*/, connection.send("Page.getResourceTree", {}, sessionId, signal)];
            case 4:
                resourceCapture = _a.apply(void 0, [_d.sent(), allowedOrigins,
                    state.events.completeness]);
                resources = (0, webInventory_js_1.stableWebResources)(resourceCapture.items.map(publicResource));
                return [4 /*yield*/, capturePageDom(state)];
            case 5:
                dom = _d.sent();
                return [4 /*yield*/, accessibilityForFrames(state, frames)];
            case 6:
                accessibility = _d.sent();
                return [4 /*yield*/, (0, CdpPageCaptureScripts_js_1.captureScripts)({
                        context: context,
                        events: state.events,
                        rawResources: resourceCapture.items,
                        resources: resources,
                        frameIds: new Set(frames.map(function (frame) { return frame.frame_id; })),
                    })];
            case 7:
                scripts = _d.sent();
                return [4 /*yield*/, (0, CdpPageCaptureWorkers_js_1.captureWorkers)({ context: context, allowedOrigins: allowedOrigins, limitations: limitations, events: state.events }, new Set(frames.map(function (frame) { return frame.frame_id; })))];
            case 8:
                workers = _d.sent();
                return [4 /*yield*/, (0, CdpCaptureStorage_js_1.captureStorage)(context, attachedUrl, limitations)];
            case 9:
                storageCapture = _d.sent();
                if (!input.include_storage_keys)
                    state.events.completeness.exclude("storage_keys", "not_approved", null);
                else if (storageCapture.keysExclusion !== undefined)
                    state.events.completeness.exclude("storage_keys", storageCapture.keysExclusion, null);
                return [4 /*yield*/, report(context.progress, 3, "Normalizing browser evidence")];
            case 10:
                _d.sent();
                return [4 /*yield*/, (0, CdpAuthorizedMainFrame_js_1.authorizedMainFrame)({
                        connection: context.connection,
                        sessionId: context.sessionId,
                        signal: context.signal,
                        allowedOrigins: allowedOrigins,
                        operation: context.operation,
                    })];
            case 11:
                completedFrameResult = _d.sent();
                completedUrl = (_c = (0, CdpCaptureDocuments_js_1.mainFrameUrl)(completedFrameResult)) !== null && _c !== void 0 ? _c : "";
                if (state.events.originViolation)
                    throw new browserObservationError_js_1.BrowserObservationError("inspect_web_page", "target_not_allowed");
                if (state.events.navigationDuringCapture || completedUrl !== attachedUrl)
                    throw new browserObservationError_js_1.BrowserObservationError("inspect_web_page", "target_changed");
                // Body IDs were enumerated before asynchronous CDP reads. Events remain
                // enabled through the final capture, so account for eligible responses that
                // arrived while those reads were pending.
                state.events.settleUnexaminedResponseBodies();
                state.events.recordScriptMetadataBudgetExclusions();
                return [2 /*return*/, {
                        inspection: normalizedInspection(state, {
                            attachedUrl: attachedUrl,
                            frames: frames,
                            dom: dom,
                            accessibility: accessibility,
                            scripts: scripts.inventory,
                            resources: resources,
                            workers: workers,
                            storage: storageCapture.value,
                        }),
                        sourceMapRequests: scripts.sourceMapRequests,
                    }];
        }
    });
}); };
var captureJsonResponseBodies = function (state) { return __awaiter(void 0, void 0, void 0, function () {
    var requests, index, candidate, current, result, cause_1, _i, _a, remaining;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                requests = state.events.responseBodyRequests();
                index = 0;
                _b.label = 1;
            case 1:
                if (!(index < requests.length)) return [3 /*break*/, 7];
                candidate = requests[index];
                if (candidate === undefined)
                    return [3 /*break*/, 6];
                current = state.events.currentResponseBodyRequest(candidate);
                if (current === undefined)
                    return [3 /*break*/, 6];
                if (current.encoded_data_length === null) {
                    state.events.responseBodyUnavailable(candidate);
                    return [3 /*break*/, 6];
                }
                result = void 0;
                _b.label = 2;
            case 2:
                _b.trys.push([2, 4, , 5]);
                return [4 /*yield*/, (0, CdpOptionalCommand_js_1.optionalCdpCommand)(state.context, "Network.getResponseBody", { requestId: candidate.requestId }, state.limitations)];
            case 3:
                result = _b.sent();
                return [3 /*break*/, 5];
            case 4:
                cause_1 = _b.sent();
                if (!(cause_1 instanceof CdpCommandRejection_js_1.CdpCommandRejection) ||
                    cause_1.command !== "Network.getResponseBody" ||
                    cause_1.code !== -32000 ||
                    cause_1.reportedMessage === null)
                    throw cause_1;
                state.events.responseBodyUnavailable(candidate);
                state.limitations.push("Response body unavailable for request ".concat(candidate.requestId, ": ").concat(cause_1.userMessage));
                return [3 /*break*/, 6];
            case 5:
                if (result !== undefined) {
                    state.events.ingestResponseBody(candidate, result);
                    return [3 /*break*/, 6];
                }
                for (_i = 0, _a = requests.slice(index); _i < _a.length; _i++) {
                    remaining = _a[_i];
                    state.events.responseBodyUnavailable(remaining);
                }
                return [2 /*return*/];
            case 6:
                index += 1;
                return [3 /*break*/, 1];
            case 7: return [2 /*return*/];
        }
    });
}); };
var authorizeObservationWindow = function (state) { return __awaiter(void 0, void 0, void 0, function () {
    var context, allowedOrigins, events, connection, sessionId, signal, initialFrameResult, mainFrame;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                context = state.context, allowedOrigins = state.allowedOrigins, events = state.events;
                connection = context.connection, sessionId = context.sessionId, signal = context.signal;
                return [4 /*yield*/, report(context.progress, 1, "Enabling passive CDP domains")];
            case 1:
                _a.sent();
                return [4 /*yield*/, connection.send("Page.enable", {}, sessionId, signal)];
            case 2:
                _a.sent();
                return [4 /*yield*/, (0, CdpAuthorizedMainFrame_js_1.authorizedMainFrame)({
                        connection: context.connection,
                        sessionId: context.sessionId,
                        signal: context.signal,
                        allowedOrigins: allowedOrigins,
                        operation: context.operation,
                    })];
            case 3:
                initialFrameResult = _a.sent();
                mainFrame = (0, CdpCaptureDocuments_js_1.captureFrames)(initialFrameResult, allowedOrigins).items[0];
                if (mainFrame === undefined)
                    throw new browserObservationError_js_1.BrowserObservationError("inspect_web_page", "target_not_allowed");
                events.beginAuthorizedFrame(mainFrame.frame_id);
                return [4 /*yield*/, enableObservationDomains(connection, sessionId, signal)];
            case 4:
                _a.sent();
                return [4 /*yield*/, report(context.progress, 2, "Observing page events")];
            case 5:
                _a.sent();
                return [4 /*yield*/, (0, CdpCaptureValues_js_1.delayWithCancellation)(context.input.observation_ms, context.operation, signal)];
            case 6:
                _a.sent();
                if (events.originViolation)
                    throw new browserObservationError_js_1.BrowserObservationError("inspect_web_page", "target_not_allowed");
                return [2 /*return*/];
        }
    });
}); };
var capturePageDom = function (state) { return __awaiter(void 0, void 0, void 0, function () {
    var context, allowedOrigins, result, capture, step, descriptionUnavailable, pendingController, signal, pending, _a, _b, cause_2;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                context = state.context, allowedOrigins = state.allowedOrigins;
                return [4 /*yield*/, context.connection.send("DOMSnapshot.captureSnapshot", {
                        computedStyles: [],
                        includePaintOrder: false,
                        includeDOMRects: false,
                    }, context.sessionId, context.signal)];
            case 1:
                result = _c.sent();
                capture = (0, CdpCaptureDocuments_js_1.captureDom)(result, allowedOrigins, context.input, state.events.completeness);
                step = capture.next();
                descriptionUnavailable = false;
                pendingController = new AbortController();
                signal = context.signal === undefined
                    ? pendingController.signal
                    : AbortSignal.any([context.signal, pendingController.signal]);
                _c.label = 2;
            case 2:
                if (!!step.done) return [3 /*break*/, 8];
                pending = step.value.map(function (query) { return __awaiter(void 0, void 0, void 0, function () {
                    var _a, _b, cause_3;
                    return __generator(this, function (_c) {
                        switch (_c.label) {
                            case 0:
                                if (descriptionUnavailable)
                                    return [2 /*return*/, undefined];
                                _c.label = 1;
                            case 1:
                                _c.trys.push([1, 3, , 4]);
                                _a = CdpCaptureDomSvg_js_1.capturedSvgNodeKind;
                                _b = [query];
                                return [4 /*yield*/, context.connection.send("DOM.describeNode", { backendNodeId: query.backendNodeId, depth: 0 }, context.sessionId, signal)];
                            case 2: return [2 /*return*/, _a.apply(void 0, _b.concat([_c.sent()]))];
                            case 3:
                                cause_3 = _c.sent();
                                // A detached node can disappear between snapshot and description.
                                // Preserve partial metadata, but propagate transport/cancellation errors.
                                if (!(cause_3 instanceof CdpCommandRejection_js_1.CdpCommandRejection))
                                    throw cause_3;
                                if (cause_3.code === -32601)
                                    descriptionUnavailable = true;
                                else if (cause_3.code !== -32000)
                                    throw cause_3;
                                return [2 /*return*/, undefined];
                            case 4: return [2 /*return*/];
                        }
                    });
                }); });
                _c.label = 3;
            case 3:
                _c.trys.push([3, 5, , 7]);
                _b = (_a = capture).next;
                return [4 /*yield*/, Promise.all(pending)];
            case 4:
                // Promise.all preserves snapshot order even when CDP replies out of order.
                step = _b.apply(_a, [_c.sent()]);
                return [3 /*break*/, 7];
            case 5:
                cause_2 = _c.sent();
                // Stop and settle this bounded batch before the session can be detached.
                pendingController.abort();
                return [4 /*yield*/, Promise.allSettled(pending)];
            case 6:
                _c.sent();
                throw cause_2;
            case 7: return [3 /*break*/, 2];
            case 8:
                if (step.value.unresolvedSvgNodes > 0)
                    state.limitations.push("SVG identity was unavailable for ".concat(String(step.value.unresolvedSvgNodes), " snapshotted XLink candidate nodes; their URL destinations remain unknown."));
                return [2 /*return*/, step.value];
        }
    });
}); };
var normalizedInspection = function (state, captured) { return ({
    browser: state.context.discovery.version,
    target: normalizedTarget(state.context.target, captured.attachedUrl, state.allowedOrigins),
    capture_window: {
        started_at: state.startedAt,
        ended_at: new Date().toISOString(),
        observation_ms: state.context.input.observation_ms,
    },
    completeness: state.events.completeness.snapshot(),
    frames: __spreadArray([], captured.frames, true),
    dom: { total_nodes: captured.dom.total, nodes: __spreadArray([], captured.dom.nodes, true) },
    accessibility: {
        total_nodes: captured.accessibility.total,
        text_capture: captured.accessibility.textCapture,
        nodes: __spreadArray([], captured.accessibility.nodes, true),
    },
    scripts: captured.scripts,
    resources: __spreadArray([], captured.resources, true),
    network: {
        requests: __spreadArray([], state.events.network.values(), true),
        websocket_connections: __spreadArray([], state.events.webSocketConnectionsById.values(), true),
        coverage_started_at: state.startedAt,
        prior_activity_available: false,
    },
    console: {
        events: __spreadArray([], state.events.console, true),
        coverage_started_at: state.startedAt,
        prior_activity_available: false,
    },
    workers: __spreadArray([], captured.workers, true),
    metadata: {
        responses: __spreadArray([], state.events.responseMetadata, true),
        dom_urls: __spreadArray([], captured.dom.urls, true),
        agent_hints: deduplicatedAgentHints(__spreadArray(__spreadArray([], state.events.agentHints, true), captured.dom.agentHints, true)),
        excluded_dom_urls: captured.dom.excludedUrls,
        headers_allowlisted: true,
    },
    storage: captured.storage,
    limitations: state.limitations,
}); };
var enableObservationDomains = function (connection, sessionId, signal) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, connection.send("Runtime.enable", {}, sessionId, signal)];
            case 1:
                _a.sent();
                return [4 /*yield*/, connection.send("Debugger.enable", {}, sessionId, signal)];
            case 2:
                _a.sent();
                return [4 /*yield*/, connection.send("Network.enable", {}, sessionId, signal)];
            case 3:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); };
var accessibilityForFrames = function (state, frames) { return __awaiter(void 0, void 0, void 0, function () {
    var context, limitations, events, results, unavailable, _i, frames_1, frame, result, capture;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                context = state.context, limitations = state.limitations, events = state.events;
                results = [];
                unavailable = false;
                _i = 0, frames_1 = frames;
                _a.label = 1;
            case 1:
                if (!(_i < frames_1.length)) return [3 /*break*/, 4];
                frame = frames_1[_i];
                return [4 /*yield*/, (0, CdpOptionalCommand_js_1.optionalCdpCommand)(context, "Accessibility.getFullAXTree", { frameId: frame.frame_id }, limitations)];
            case 2:
                result = _a.sent();
                if (result === undefined)
                    unavailable = true;
                else
                    results.push(result);
                _a.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4:
                if (unavailable)
                    events.completeness.unavailable("accessibility");
                capture = (0, CdpCaptureDocuments_js_1.captureAccessibility)(results, __assign(__assign({ includeText: context.input.include_accessibility_text }, (results.length === 0 && unavailable ? { unavailable: true } : {})), { completeness: events.completeness }));
                if (!context.input.include_accessibility_text)
                    events.completeness.exclude("accessibility", "not_approved", capture.textCapture.excluded_fields);
                if (capture.hasUnobservedChildren)
                    events.completeness.truncate("accessibility");
                return [2 /*return*/, capture];
        }
    });
}); };
var publicResource = function (_a) {
    var _rawUrl = _a.rawUrl, resource = __rest(_a, ["rawUrl"]);
    return resource;
};
var deduplicatedAgentHints = function (hints) {
    var seen = new Set();
    return hints.filter(function (hint) {
        var _a;
        var key = "".concat(hint.mechanism, "\0").concat(hint.declaration, "\0").concat((_a = hint.url) !== null && _a !== void 0 ? _a : "");
        if (seen.has(key))
            return false;
        seen.add(key);
        return true;
    });
};
var normalizedTarget = function (target, currentUrl, allowedOrigins) {
    var _a, _b;
    var url = (0, CdpCaptureValues_js_1.allowedSanitizedUrl)(currentUrl, allowedOrigins);
    return {
        target_id: target.id,
        type: target.type,
        title: target.title,
        url: (_a = url === null || url === void 0 ? void 0 : url.url) !== null && _a !== void 0 ? _a : "[unsupported-url]",
        origin: (_b = url === null || url === void 0 ? void 0 : url.origin) !== null && _b !== void 0 ? _b : "",
        attached: target.attached,
    };
};
var report = function (progress, completed, message) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (progress === null || progress === void 0 ? void 0 : progress.report(__assign({ phase: "browser_observation", completed: completed, total: 3, message: message }, (completed === 3 ? { terminal: true } : {}))))];
            case 1: return [2 /*return*/, _a.sent()];
        }
    });
}); };
