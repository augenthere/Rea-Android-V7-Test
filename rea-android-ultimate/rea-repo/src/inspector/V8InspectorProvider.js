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
Object.defineProperty(exports, "__esModule", { value: true });
exports.inspectorCleanupError = exports.closeInspectorConnection = exports.V8InspectorProvider = exports.INSPECTOR_MAX_RETAINED_METADATA_BYTES = exports.INSPECTOR_MAX_PAYLOAD_BYTES = void 0;
var javascriptRuntimeObservation_js_1 = require("../domain/javascript/javascriptRuntimeObservation.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var browserObservationError_js_1 = require("../domain/browserObservationError.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var result_js_1 = require("../domain/result.js");
var CdpCaptureValues_js_1 = require("../browser/CdpCaptureValues.js");
var CdpConnection_js_1 = require("../browser/CdpConnection.js");
var JavaScriptRuntimeScope_js_1 = require("./JavaScriptRuntimeScope.js");
var V8InspectorCaptureProjection_js_1 = require("./V8InspectorCaptureProjection.js");
var V8InspectorEndpoint_js_1 = require("./V8InspectorEndpoint.js");
var providerIdentity_js_1 = require("./providerIdentity.js");
/** Maximum decoded CDP message accepted while observing one Inspector target. */
exports.INSPECTOR_MAX_PAYLOAD_BYTES = 16 * 1024 * 1024;
/** Aggregate retained metadata budget, including an estimate of JS object overhead. */
exports.INSPECTOR_MAX_RETAINED_METADATA_BYTES = 8 * 1024 * 1024;
var RETAINED_OBJECT_OVERHEAD_BYTES = 512;
/** Attach-only provider; sends only Runtime.enable and Debugger.enable. */
var V8InspectorProvider = /** @class */ (function () {
    function V8InspectorProvider() {
    }
    V8InspectorProvider.prototype.identity = function () {
        return providerIdentity_js_1.V8_INSPECTOR_PROVIDER_IDENTITY;
    };
    V8InspectorProvider.prototype.listTargets = function (input_1) {
        return __awaiter(this, arguments, void 0, function (input, options) {
            var discovery, allowed, excluded, unconnectable, _i, _a, target, decision, cause_1;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        _b.trys.push([0, 6, , 7]);
                        return [4 /*yield*/, (0, V8InspectorEndpoint_js_1.discoverV8Inspector)(input.inspector_endpoint, "list_javascript_runtime_targets", options.signal)];
                    case 1:
                        discovery = _b.sent();
                        allowed = [];
                        excluded = (0, V8InspectorCaptureProjection_js_1.createInspectorExclusionCounts)();
                        unconnectable = 0;
                        _i = 0, _a = discovery.targets;
                        _b.label = 2;
                    case 2:
                        if (!(_i < _a.length)) return [3 /*break*/, 5];
                        target = _a[_i];
                        return [4 /*yield*/, (0, JavaScriptRuntimeScope_js_1.authorizeRuntimeTargetLocation)(target.url, {
                                type: target.type,
                                product: discovery.runtime.product,
                            })];
                    case 3:
                        decision = _b.sent();
                        if (!decision.allowed) {
                            excluded[(0, JavaScriptRuntimeScope_js_1.inspectorExclusionKey)(decision.reason)] += 1;
                            return [3 /*break*/, 4];
                        }
                        if (decision.location.kind === "builtin") {
                            excluded.unsupported_location += 1;
                            return [3 /*break*/, 4];
                        }
                        if (target.webSocketUrl === null) {
                            unconnectable += 1;
                            return [3 /*break*/, 4];
                        }
                        allowed.push({
                            id: target.id,
                            type: target.type,
                            url: target.url,
                            attached: target.attached,
                            webSocketUrl: target.webSocketUrl,
                            location: decision.location,
                        });
                        _b.label = 4;
                    case 4:
                        _i++;
                        return [3 /*break*/, 2];
                    case 5:
                        allowed.sort(function (left, right) {
                            return left.id < right.id ? -1 : left.id > right.id ? 1 : 0;
                        });
                        return [2 /*return*/, (0, result_js_1.ok)(javascriptRuntimeObservation_js_1.javascriptRuntimeTargetListSchema.parse({
                                runtime: discovery.runtime,
                                targets: allowed.map(projectTarget),
                                excluded: __assign(__assign({}, excluded), { unconnectable: unconnectable }),
                                limitations: (0, V8InspectorCaptureProjection_js_1.describeInspectorTargetLimitations)(allowed.some(function (target) { return target.attached === null; })),
                            }))];
                    case 6:
                        cause_1 = _b.sent();
                        return [2 /*return*/, (0, result_js_1.err)(providerError(cause_1, "list_javascript_runtime_targets"))];
                    case 7: return [2 /*return*/];
                }
            });
        });
    };
    V8InspectorProvider.prototype.observe = function (input_1) {
        return __awaiter(this, arguments, void 0, function (input, options) {
            var connection, discovery, target, state, primaryFailure, failed, cleanupFailure, cleanupFailed, connectionClosePromise, outcome, closeConnection, captureState_1, removeListener, result, cause_2, error, reason, cause_3, partialObservation, projectionFailure_1, cause_4;
            var _a, _b;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        failed = false;
                        cleanupFailed = false;
                        closeConnection = function () {
                            if (connection === undefined)
                                return Promise.resolve();
                            connectionClosePromise !== null && connectionClosePromise !== void 0 ? connectionClosePromise : (connectionClosePromise = (0, exports.closeInspectorConnection)(connection, options.signal));
                            return connectionClosePromise;
                        };
                        _c.label = 1;
                    case 1:
                        _c.trys.push([1, 12, 20, 25]);
                        return [4 /*yield*/, (0, V8InspectorEndpoint_js_1.discoverV8Inspector)(input.inspector_endpoint, "observe_javascript_runtime", options.signal)];
                    case 2:
                        discovery = _c.sent();
                        return [4 /*yield*/, authorizedTarget(discovery.targets, input, discovery.runtime.product)];
                    case 3:
                        target = _c.sent();
                        if (input.runtime_kind !== undefined)
                            assertRuntimeKind(target, input.runtime_kind);
                        return [4 /*yield*/, CdpConnection_js_1.CdpConnection.connect(target.webSocketUrl, "observe_javascript_runtime", options.signal, { maxPayloadBytes: exports.INSPECTOR_MAX_PAYLOAD_BYTES })];
                    case 4:
                        connection = _c.sent();
                        captureState_1 = emptyCaptureState();
                        state = captureState_1;
                        removeListener = connection.onEvent(function (event) {
                            return ingestEvent(event, captureState_1);
                        });
                        _c.label = 5;
                    case 5:
                        _c.trys.push([5, , 9, 10]);
                        return [4 /*yield*/, connection.send("Runtime.enable", {}, undefined, options.signal)];
                    case 6:
                        _c.sent();
                        return [4 /*yield*/, connection.send("Debugger.enable", {}, undefined, options.signal)];
                    case 7:
                        _c.sent();
                        return [4 /*yield*/, waitForCapture(connection, input.observation_ms, options.signal)];
                    case 8:
                        _c.sent();
                        return [3 /*break*/, 10];
                    case 9:
                        removeListener();
                        return [7 /*endfinally*/];
                    case 10: return [4 /*yield*/, (0, V8InspectorCaptureProjection_js_1.finalizeInspectorCapture)(__assign({ input: input, runtime: discovery.runtime, target: target, state: captureState_1 }, (options.signal === undefined ? {} : { signal: options.signal })))];
                    case 11:
                        result = _c.sent();
                        outcome = (0, result_js_1.ok)(javascriptRuntimeObservation_js_1.javascriptRuntimeObservationSchema.parse(result));
                        return [3 /*break*/, 25];
                    case 12:
                        cause_2 = _c.sent();
                        failed = true;
                        primaryFailure = cause_2;
                        error = providerError(cause_2, "observe_javascript_runtime");
                        if (!(state !== undefined &&
                            discovery !== undefined &&
                            target !== undefined &&
                            (cause_2 instanceof browserObservationError_js_1.BrowserObservationError ||
                                ((_a = options.signal) === null || _a === void 0 ? void 0 : _a.aborted) === true))) return [3 /*break*/, 19];
                        reason = ((_b = options.signal) === null || _b === void 0 ? void 0 : _b.aborted) === true
                            ? "cancelled"
                            : cause_2 instanceof browserObservationError_js_1.BrowserObservationError
                                ? cause_2.reason
                                : "protocol_error";
                        _c.label = 13;
                    case 13:
                        _c.trys.push([13, 15, , 16]);
                        return [4 /*yield*/, closeConnection()];
                    case 14:
                        _c.sent();
                        return [3 /*break*/, 16];
                    case 15:
                        cause_3 = _c.sent();
                        cleanupFailed = true;
                        cleanupFailure = cause_3;
                        return [3 /*break*/, 16];
                    case 16:
                        _c.trys.push([16, 18, , 19]);
                        return [4 /*yield*/, (0, V8InspectorCaptureProjection_js_1.finalizeInspectorCapture)({
                                input: input,
                                runtime: discovery.runtime,
                                target: target,
                                state: state,
                                locationMode: "reported",
                            })];
                    case 17:
                        partialObservation = _c.sent();
                        error = new browserObservationError_js_1.BrowserObservationError("observe_javascript_runtime", reason, __assign(__assign({ cause: error }, (error.userMessage === undefined
                            ? {}
                            : { detail: error.userMessage })), { partialObservation: partialObservation }));
                        return [3 /*break*/, 19];
                    case 18:
                        projectionFailure_1 = _c.sent();
                        error = new browserObservationError_js_1.BrowserObservationError("observe_javascript_runtime", reason, {
                            cause: new AggregateError([error, projectionFailure_1], "Inspector failure and partial-observation projection both failed"),
                            detail: "".concat(error.message, " Partial observations could not be projected."),
                        });
                        return [3 /*break*/, 19];
                    case 19:
                        outcome = (0, result_js_1.err)(error);
                        return [3 /*break*/, 25];
                    case 20:
                        if (!(connection !== undefined)) return [3 /*break*/, 24];
                        _c.label = 21;
                    case 21:
                        _c.trys.push([21, 23, , 24]);
                        return [4 /*yield*/, closeConnection()];
                    case 22:
                        _c.sent();
                        return [3 /*break*/, 24];
                    case 23:
                        cause_4 = _c.sent();
                        cleanupFailed = true;
                        cleanupFailure = cause_4;
                        return [3 /*break*/, 24];
                    case 24: return [7 /*endfinally*/];
                    case 25:
                        if (cleanupFailed) {
                            return [2 /*return*/, (0, result_js_1.err)((0, exports.inspectorCleanupError)(primaryFailure, cleanupFailure, failed, (outcome === null || outcome === void 0 ? void 0 : outcome.ok) === true
                                    ? outcome.value
                                    : (outcome === null || outcome === void 0 ? void 0 : outcome.ok) === false
                                        ? outcome.error.partialObservation
                                        : undefined))];
                        }
                        return [2 /*return*/, (outcome !== null && outcome !== void 0 ? outcome : (0, result_js_1.err)(new browserObservationError_js_1.BrowserObservationError("observe_javascript_runtime", "protocol_error")))];
                }
            });
        });
    };
    return V8InspectorProvider;
}());
exports.V8InspectorProvider = V8InspectorProvider;
var closeInspectorConnection = function (connection, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var closing, onAbort, cancelled;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                closing = connection.close();
                // best-effort cleanup: the race below observes the close; this only prevents
                // unhandled rejection when the caller abandons the close via cancellation.
                void closing.catch(function () { return undefined; });
                if (!(signal === undefined)) return [3 /*break*/, 2];
                return [4 /*yield*/, closing];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                cancelled = new Promise(function (resolve) {
                    onAbort = function () { return resolve(); };
                    signal.addEventListener("abort", onAbort, { once: true });
                    if (signal.aborted)
                        onAbort();
                });
                _a.label = 3;
            case 3:
                _a.trys.push([3, , 5, 6]);
                return [4 /*yield*/, Promise.race([closing, cancelled])];
            case 4:
                _a.sent();
                return [3 /*break*/, 6];
            case 5:
                if (onAbort !== undefined)
                    signal.removeEventListener("abort", onAbort);
                return [7 /*endfinally*/];
            case 6: return [2 /*return*/];
        }
    });
}); };
exports.closeInspectorConnection = closeInspectorConnection;
var inspectorCleanupError = function (primaryFailure, cleanupFailure, hasPrimaryFailure, partialObservation) {
    var cause = hasPrimaryFailure
        ? new AggregateError([primaryFailure, cleanupFailure], "Inspector observation and cleanup both failed")
        : cleanupFailure;
    var cleanupReason = cleanupFailure instanceof Error
        ? cleanupFailure.message
        : String(cleanupFailure);
    return new browserObservationError_js_1.BrowserObservationError("observe_javascript_runtime", "cleanup_failed", __assign({ cause: cause, cleanup: {
            reason: cleanupReason,
            resources: ["browser_transport"],
        } }, (partialObservation === undefined ? {} : { partialObservation: partialObservation })));
};
exports.inspectorCleanupError = inspectorCleanupError;
var projectTarget = function (target) { return ({
    target_id: target.id,
    protocol_type: target.type,
    attached: target.attached,
    location: target.location,
}); };
var authorizedTarget = function (targets, input, product) { return __awaiter(void 0, void 0, void 0, function () {
    var target, decision;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                target = targets.find(function (_a) {
                    var id = _a.id;
                    return id === input.target_id;
                });
                if (target === undefined)
                    throw new browserObservationError_js_1.BrowserObservationError("observe_javascript_runtime", "target_not_found");
                return [4 /*yield*/, (0, JavaScriptRuntimeScope_js_1.authorizeRuntimeTargetLocation)(target.url, {
                        type: target.type,
                        product: product,
                    })];
            case 1:
                decision = _a.sent();
                if (target.attached === true ||
                    !decision.allowed ||
                    decision.location.kind === "builtin")
                    throw new browserObservationError_js_1.BrowserObservationError("observe_javascript_runtime", "target_not_allowed");
                if (target.webSocketUrl === null)
                    throw new browserObservationError_js_1.BrowserObservationError("observe_javascript_runtime", "invalid_endpoint_response", {
                        detail: "The selected Inspector target has no validated direct WebSocket endpoint.",
                    });
                return [2 /*return*/, {
                        id: target.id,
                        type: target.type,
                        url: target.url,
                        attached: target.attached,
                        webSocketUrl: target.webSocketUrl,
                        location: decision.location,
                    }];
        }
    });
}); };
var assertRuntimeKind = function (target, kind) {
    var accepted = kind === "electron-preload" || kind === "electron-renderer"
        ? target.type === "page"
        : target.type === "node";
    if (!accepted)
        throw new browserObservationError_js_1.BrowserObservationError("observe_javascript_runtime", "target_not_allowed");
};
var emptyCaptureState = function () { return ({
    scripts: [],
    contexts: new Map(),
    eventsObserved: 0,
    eventsRetained: 0,
    eventsDropped: 0,
    metadataBytes: 0,
    scriptsObserved: 0,
    invalidScripts: 0,
    truncated: false,
    truncationReasons: new Set(),
}); };
var ingestEvent = function (event, state) {
    if (event.method !== "Debugger.scriptParsed" &&
        event.method !== "Debugger.scriptFailedToParse" &&
        event.method !== "Runtime.executionContextCreated" &&
        event.method !== "Runtime.executionContextDestroyed" &&
        event.method !== "Runtime.executionContextsCleared")
        return;
    state.eventsObserved += 1;
    if (event.method === "Debugger.scriptParsed") {
        ingestScript(event, state);
        return;
    }
    if (event.method === "Debugger.scriptFailedToParse") {
        state.invalidScripts += 1;
        retainEvent(state, 0);
        return;
    }
    ingestContext(event, state);
};
var ingestScript = function (event, state) {
    state.scriptsObserved += 1;
    var value = (0, CdpCaptureValues_js_1.recordValue)(event.params);
    var rawUrl = (0, CdpCaptureValues_js_1.cdpStringValue)(value === null || value === void 0 ? void 0 : value.url);
    if (rawUrl === undefined) {
        state.invalidScripts += 1;
        retainEvent(state, 0);
        return;
    }
    var metadata = (0, CdpCaptureValues_js_1.scriptMetadataValues)(value);
    var draft = {
        rawUrl: rawUrl,
        executionContextKey: contextKey(value === null || value === void 0 ? void 0 : value.executionContextId),
        cdpHash: metadata.hash,
        length: metadata.length,
        isModule: metadata.isModule,
    };
    var bytes = retainedMetadataBytes(draft);
    if (!retainEvent(state, bytes))
        return;
    state.scripts.push(draft);
};
var ingestContext = function (event, state) {
    var _a, _b, _c, _d;
    if (event.method === "Runtime.executionContextsCleared") {
        var byteDelta = 0;
        for (var _i = 0, _e = state.contexts.values(); _i < _e.length; _i++) {
            var context = _e[_i];
            byteDelta +=
                retainedMetadataBytes(__assign(__assign({}, context), { state: "cleared" })) -
                    retainedMetadataBytes(context);
        }
        if (replaceRetainedMetadata(state, byteDelta)) {
            for (var _f = 0, _g = state.contexts.values(); _f < _g.length; _f++) {
                var context = _g[_f];
                context.state = "cleared";
            }
            retainEvent(state, 0);
        }
        return;
    }
    var parameters = (0, CdpCaptureValues_js_1.recordValue)(event.params);
    var runtimeContext = event.method === "Runtime.executionContextCreated"
        ? (0, CdpCaptureValues_js_1.recordValue)(parameters === null || parameters === void 0 ? void 0 : parameters.context)
        : parameters;
    var key = contextKey(event.method === "Runtime.executionContextCreated"
        ? runtimeContext === null || runtimeContext === void 0 ? void 0 : runtimeContext.id
        : runtimeContext === null || runtimeContext === void 0 ? void 0 : runtimeContext.executionContextId);
    if (key === null) {
        retainEvent(state, 0);
        return;
    }
    var previous = state.contexts.get(key);
    var created = event.method === "Runtime.executionContextCreated";
    var draft = {
        contextKey: key,
        state: created ? "created" : "destroyed",
        name: created
            ? ((_a = (0, CdpCaptureValues_js_1.cdpStringValue)(runtimeContext === null || runtimeContext === void 0 ? void 0 : runtimeContext.name)) !== null && _a !== void 0 ? _a : null)
            : ((_b = previous === null || previous === void 0 ? void 0 : previous.name) !== null && _b !== void 0 ? _b : null),
        origin: created
            ? ((_c = (0, CdpCaptureValues_js_1.cdpStringValue)(runtimeContext === null || runtimeContext === void 0 ? void 0 : runtimeContext.origin)) !== null && _c !== void 0 ? _c : null)
            : ((_d = previous === null || previous === void 0 ? void 0 : previous.origin) !== null && _d !== void 0 ? _d : null),
    };
    var bytes = retainedMetadataBytes(draft) -
        (previous === undefined ? 0 : retainedMetadataBytes(previous));
    if (!retainEvent(state, bytes))
        return;
    state.contexts.set(key, draft);
};
var retainEvent = function (state, bytes) {
    if (!replaceRetainedMetadata(state, bytes))
        return false;
    state.eventsRetained += 1;
    return true;
};
var replaceRetainedMetadata = function (state, byteDelta) {
    if (state.metadataBytes + byteDelta > exports.INSPECTOR_MAX_RETAINED_METADATA_BYTES) {
        state.eventsDropped += 1;
        state.truncated = true;
        state.truncationReasons.add("retained_metadata_budget_exceeded");
        return false;
    }
    state.metadataBytes += byteDelta;
    return true;
};
var waitForCapture = function (connection, observationMs, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var removeDisconnect, removeProtocolFailure, disconnected, protocolFailure, timerOwner, timerSignal;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                removeDisconnect = function () { return undefined; };
                removeProtocolFailure = function () { return undefined; };
                disconnected = new Promise(function (_resolve, reject) {
                    removeDisconnect = connection.onDisconnect(function (error) { return reject(error); });
                });
                protocolFailure = new Promise(function (_resolve, reject) {
                    removeProtocolFailure = connection.onProtocolFailure(function (error) {
                        return reject(error);
                    });
                });
                timerOwner = new AbortController();
                timerSignal = signal === undefined
                    ? timerOwner.signal
                    : AbortSignal.any([signal, timerOwner.signal]);
                _a.label = 1;
            case 1:
                _a.trys.push([1, , 3, 4]);
                return [4 /*yield*/, Promise.race([
                        (0, CdpCaptureValues_js_1.delayWithCancellation)(observationMs, "observe_javascript_runtime", timerSignal),
                        disconnected,
                        protocolFailure,
                    ])];
            case 2:
                _a.sent();
                return [3 /*break*/, 4];
            case 3:
                // Cancel only this wait's timer. The caller owns and retains its signal.
                timerOwner.abort();
                removeDisconnect();
                removeProtocolFailure();
                return [7 /*endfinally*/];
            case 4: return [2 /*return*/];
        }
    });
}); };
var retainedMetadataBytes = function (value) {
    var strings = "rawUrl" in value
        ? [value.rawUrl, value.rawUrl, value.executionContextKey, value.cdpHash]
        : [value.contextKey, value.name, value.origin];
    return (RETAINED_OBJECT_OVERHEAD_BYTES +
        strings.reduce(function (total, text) { var _a; return total + ((_a = text === null || text === void 0 ? void 0 : text.length) !== null && _a !== void 0 ? _a : 0) * 2; }, 0));
};
var contextKey = function (value) {
    var identifier = (0, CdpCaptureValues_js_1.numberValue)(value);
    return identifier !== undefined && Number.isSafeInteger(identifier)
        ? String(identifier)
        : null;
};
var providerError = function (cause, operation) {
    if (cause instanceof analysisErrorBase_js_1.AnalysisError)
        return cause;
    return new providerAdapterError_js_1.ProviderAdapterError(providerIdentity_js_1.V8_INSPECTOR_PROVIDER_IDENTITY.id, operation, {
        cause: cause,
    });
};
