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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var _PlaywrightBrowserScenarioProvider_instances, _PlaywrightBrowserScenarioProvider_tail, _PlaywrightBrowserScenarioProvider_closing, _PlaywrightBrowserScenarioProvider_closePromise, _PlaywrightBrowserScenarioProvider_pendingCleanup, _PlaywrightBrowserScenarioProvider_captureScenario, _PlaywrightBrowserScenarioProvider_closedError, _PlaywrightBrowserScenarioProvider_retryCleanup;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlaywrightBrowserScenarioProvider = void 0;
var browserScenarioCapture_js_1 = require("../domain/browserScenarioCapture.js");
var browserScenarioCaptureValues_js_1 = require("../domain/browserScenarioCaptureValues.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var browserObservationError_js_1 = require("../domain/browserObservationError.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var result_js_1 = require("../domain/result.js");
var BrowserScenarioPartialObservation_js_1 = require("./BrowserScenarioPartialObservation.js");
var OPERATION = "capture_browser_scenario";
var providerIdentities_js_1 = require("./providerIdentities.js");
var signalIsAborted = function (signal) {
    return (signal === null || signal === void 0 ? void 0 : signal.aborted) === true;
};
var SNAPSHOT_KINDS = [
    "screenshot",
    "dom",
    "accessibility",
    "url",
    "history",
    "storage",
];
var requestedForStep = function (scenario, stepIndex) {
    return new Set(__spreadArray(__spreadArray([], scenario.capture.after_each_step, true), (stepIndex === scenario.actions.length ? scenario.capture.at_end : []), true));
};
var unavailableArtifacts = function (requested, reason) {
    var state = function (kind) {
        return requested.has(kind)
            ? { state: "missing", reason: reason }
            : { state: "not_requested" };
    };
    return browserScenarioCaptureValues_js_1.browserStepArtifactsSchema.parse({
        screenshot: state("screenshot"),
        dom: state("dom"),
        accessibility: state("accessibility"),
        url: state("url"),
        history: state("history"),
        storage: state("storage"),
    });
};
var stepCompleteness = function (artifacts, status) {
    var missing = SNAPSHOT_KINDS.filter(function (section) { return artifacts[section].state === "missing"; });
    var truncated = SNAPSHOT_KINDS.filter(function (section) { return artifacts[section].state === "truncated"; });
    if (status !== "completed")
        missing.push("action");
    return (0, browserScenarioCaptureValues_js_1.classifyBrowserScenarioCompleteness)(missing, truncated);
};
var createStep = function (input) {
    return browserScenarioCaptureValues_js_1.browserScenarioStepSchema.parse({
        step_index: input.stepIndex,
        step_id: input.stepId,
        action: input.action,
        status: input.status,
        elapsed_ms: input.elapsedMs,
        before_url: input.beforeUrl,
        after_url: input.afterUrl,
        error: input.error,
        event_sequence_start: input.eventStart,
        event_sequence_end: input.eventEnd,
        artifacts: input.artifacts,
        completeness: stepCompleteness(input.artifacts, input.status),
    });
};
var initialStep = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var session, scenario, elapsedMs, signal, artifacts;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                session = input.session, scenario = input.scenario, elapsedMs = input.elapsedMs, signal = input.signal;
                return [4 /*yield*/, session.capture(requestedForStep(scenario, 0), signal)];
            case 1:
                artifacts = _a.sent();
                return [2 /*return*/, createStep({
                        stepIndex: 0,
                        stepId: "scenario_start",
                        action: "goto_start",
                        status: "completed",
                        elapsedMs: elapsedMs,
                        beforeUrl: session.sanitizeUrl(session.initialUrl),
                        afterUrl: session.sanitizeUrl(session.currentUrl()),
                        error: null,
                        eventStart: 1,
                        eventEnd: session.lastEventSequence(),
                        artifacts: artifacts,
                    })];
        }
    });
}); };
var executeStep = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var session, scenario, action, stepIndex, priorFailure, signal, beforeUrl, eventStart, requested, actionStartedAt, requestCancelled, outcome, cause_1, artifacts, _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                session = input.session, scenario = input.scenario, action = input.action, stepIndex = input.stepIndex, priorFailure = input.priorFailure, signal = input.signal;
                beforeUrl = session.sanitizeUrl(session.currentUrl());
                eventStart = session.nextEventSequence();
                requested = requestedForStep(scenario, stepIndex);
                if (priorFailure)
                    return [2 /*return*/, createStep({
                            stepIndex: stepIndex,
                            stepId: action.step_id,
                            action: action.action,
                            status: "cancelled",
                            elapsedMs: 0,
                            beforeUrl: beforeUrl,
                            afterUrl: beforeUrl,
                            error: "not executed after an earlier action failure",
                            eventStart: eventStart,
                            eventEnd: session.lastEventSequence(),
                            artifacts: unavailableArtifacts(requested, "action was not executed after an earlier failure"),
                        })];
                actionStartedAt = performance.now();
                session.setStep(stepIndex);
                requestCancelled = function () { return (signal === null || signal === void 0 ? void 0 : signal.aborted) === true; };
                outcome = {
                    status: "completed",
                    error: null,
                };
                if (!requestCancelled()) return [3 /*break*/, 1];
                outcome = { status: "cancelled", error: "scenario request cancelled" };
                return [3 /*break*/, 4];
            case 1:
                _b.trys.push([1, 3, , 4]);
                return [4 /*yield*/, session.perform(action, signal)];
            case 2:
                _b.sent();
                return [3 /*break*/, 4];
            case 3:
                cause_1 = _b.sent();
                outcome = {
                    status: requestCancelled() ? "cancelled" : "failed",
                    error: session.redactError(cause_1),
                };
                return [3 /*break*/, 4];
            case 4:
                if (!(outcome.status === "cancelled")) return [3 /*break*/, 5];
                _a = unavailableArtifacts(requested, "scenario request cancelled");
                return [3 /*break*/, 7];
            case 5: return [4 /*yield*/, session.capture(requested, signal)];
            case 6:
                _a = _b.sent();
                _b.label = 7;
            case 7:
                artifacts = _a;
                return [2 /*return*/, createStep(__assign(__assign({ stepIndex: stepIndex, stepId: action.step_id, action: action.action }, outcome), { elapsedMs: Math.max(0, Math.round(performance.now() - actionStartedAt)), beforeUrl: beforeUrl, afterUrl: session.sanitizeUrl(session.currentUrl()), eventStart: eventStart, eventEnd: session.lastEventSequence(), artifacts: artifacts }))];
        }
    });
}); };
var globalCompleteness = function (scenario, session, steps) {
    var _a, _b;
    var missing = steps.flatMap(function (_a) {
        var completeness = _a.completeness;
        return completeness.missing_sections;
    });
    var truncated = steps.flatMap(function (_a) {
        var completeness = _a.completeness;
        return completeness.truncated_sections;
    });
    if (session.mode === "connect")
        missing.push("events");
    if (((_b = (_a = session.eventLimitations) === null || _a === void 0 ? void 0 : _a.call(session).length) !== null && _b !== void 0 ? _b : 0) > 0)
        missing.push("events");
    return (0, browserScenarioCaptureValues_js_1.classifyBrowserScenarioCompleteness)(missing, truncated);
};
var runScenario = function (openSession, scenario, options, retainCleanup) { return __awaiter(void 0, void 0, void 0, function () {
    var startedAt, session, steps, operationOutcome, _a, _b, failed, _i, _c, _d, offset, action, step, cause_2, cleanupOutcome, cause_3, cleanup, partialObservation, completeness, capture;
    var _e;
    var _f, _g;
    return __generator(this, function (_h) {
        switch (_h.label) {
            case 0:
                if ((_f = options.signal) === null || _f === void 0 ? void 0 : _f.aborted)
                    throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "cancelled");
                startedAt = performance.now();
                return [4 /*yield*/, openSession(scenario, __assign(__assign({}, (options.signal === undefined ? {} : { signal: options.signal })), { retainCleanup: retainCleanup }))];
            case 1:
                session = _h.sent();
                steps = [];
                operationOutcome = { ok: true };
                _h.label = 2;
            case 2:
                _h.trys.push([2, 8, , 9]);
                _b = (_a = steps).push;
                return [4 /*yield*/, initialStep({
                        session: session,
                        scenario: scenario,
                        elapsedMs: Math.max(0, Math.round(performance.now() - startedAt)),
                        signal: options.signal,
                    })];
            case 3:
                _b.apply(_a, [_h.sent()]);
                failed = false;
                _i = 0, _c = scenario.actions.entries();
                _h.label = 4;
            case 4:
                if (!(_i < _c.length)) return [3 /*break*/, 7];
                _d = _c[_i], offset = _d[0], action = _d[1];
                return [4 /*yield*/, executeStep({
                        session: session,
                        scenario: scenario,
                        action: action,
                        stepIndex: offset + 1,
                        priorFailure: failed,
                        signal: options.signal,
                    })];
            case 5:
                step = _h.sent();
                steps.push(step);
                failed || (failed = step.status !== "completed");
                _h.label = 6;
            case 6:
                _i++;
                return [3 /*break*/, 4];
            case 7: return [3 /*break*/, 9];
            case 8:
                cause_2 = _h.sent();
                operationOutcome = { ok: false, cause: cause_2 };
                return [3 /*break*/, 9];
            case 9:
                _h.trys.push([9, 11, , 12]);
                _e = { ok: true };
                return [4 /*yield*/, session.close()];
            case 10:
                cleanupOutcome = (_e.cleanup = _h.sent(), _e);
                return [3 /*break*/, 12];
            case 11:
                cause_3 = _h.sent();
                cleanupOutcome = { ok: false, cause: cause_3 };
                retainCleanup(function () { return session.close(); });
                return [3 /*break*/, 12];
            case 12:
                if (!cleanupOutcome.ok) {
                    cleanup = (0, BrowserScenarioPartialObservation_js_1.browserScenarioCleanupObservation)(cleanupOutcome.cause);
                    partialObservation = {
                        kind: "browser-scenario-observation",
                        capture: (0, BrowserScenarioPartialObservation_js_1.browserScenarioCaptureData)({
                            session: session,
                            scenario: scenario,
                            startedAt: startedAt,
                            steps: steps,
                            cleanup: "incomplete",
                            limitations: [
                                "Scenario observations are partial because browser cleanup could not be confirmed.",
                            ],
                        }),
                    };
                    if (!operationOutcome.ok)
                        throw (0, BrowserScenarioPartialObservation_js_1.browserScenarioOperationFailure)(operationOutcome.cause, partialObservation, { cause: cleanupOutcome.cause });
                    throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "cleanup_failed", {
                        cause: cleanupOutcome.cause,
                        cleanup: cleanup,
                        partialObservation: partialObservation,
                        detail: "Browser scenario cleanup could not be confirmed: ".concat(cleanup.reason, ". Collected steps and events are retained in partial_observation. Review the reported resources before retrying."),
                    });
                }
                if (!operationOutcome.ok)
                    throw (0, BrowserScenarioPartialObservation_js_1.browserScenarioOperationFailure)(operationOutcome.cause, {
                        kind: "browser-scenario-observation",
                        capture: (0, BrowserScenarioPartialObservation_js_1.browserScenarioCaptureData)({
                            session: session,
                            scenario: scenario,
                            startedAt: startedAt,
                            steps: steps,
                            cleanup: cleanupOutcome.cleanup,
                            limitations: [
                                "Scenario capture ended after an operation failed; uncollected steps are not represented.",
                            ],
                        }),
                    });
                completeness = globalCompleteness(scenario, session, steps);
                capture = browserScenarioCapture_js_1.browserScenarioCaptureSchema.parse(__assign(__assign({}, (0, BrowserScenarioPartialObservation_js_1.browserScenarioCaptureData)({
                    session: session,
                    scenario: scenario,
                    startedAt: startedAt,
                    steps: steps,
                    cleanup: cleanupOutcome.cleanup,
                })), { completeness: completeness }));
                if (signalIsAborted(options.signal))
                    throw new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, {
                        cause: (_g = options.signal) === null || _g === void 0 ? void 0 : _g.reason,
                        partialObservation: {
                            kind: "browser-scenario-observation",
                            capture: __assign(__assign({}, capture), { limitations: __spreadArray(__spreadArray([], capture.limitations, true), [
                                    "Scenario capture was cancelled; collected steps, observations, and cleanup state are retained.",
                                ], false) }),
                        },
                    });
                return [2 /*return*/, capture];
        }
    });
}); };
/** Controlled Playwright/CDP scenario driver with exact process ownership. */
var PlaywrightBrowserScenarioProvider = /** @class */ (function () {
    function PlaywrightBrowserScenarioProvider(openSession) {
        _PlaywrightBrowserScenarioProvider_instances.add(this);
        this.openSession = openSession;
        _PlaywrightBrowserScenarioProvider_tail.set(this, Promise.resolve());
        _PlaywrightBrowserScenarioProvider_closing.set(this, false);
        _PlaywrightBrowserScenarioProvider_closePromise.set(this, void 0);
        _PlaywrightBrowserScenarioProvider_pendingCleanup.set(this, new Set());
    }
    PlaywrightBrowserScenarioProvider.prototype.identity = function () {
        return providerIdentities_js_1.PLAYWRIGHT_BROWSER_SCENARIO_PROVIDER_IDENTITY;
    };
    PlaywrightBrowserScenarioProvider.prototype.captureScenario = function (scenario, options) {
        var _this = this;
        if (options === void 0) { options = {}; }
        if (__classPrivateFieldGet(this, _PlaywrightBrowserScenarioProvider_closing, "f"))
            return Promise.resolve((0, result_js_1.err)(__classPrivateFieldGet(this, _PlaywrightBrowserScenarioProvider_instances, "m", _PlaywrightBrowserScenarioProvider_closedError).call(this)));
        var operation = __classPrivateFieldGet(this, _PlaywrightBrowserScenarioProvider_tail, "f").then(function () {
            return __classPrivateFieldGet(_this, _PlaywrightBrowserScenarioProvider_closing, "f")
                ? (0, result_js_1.err)(__classPrivateFieldGet(_this, _PlaywrightBrowserScenarioProvider_instances, "m", _PlaywrightBrowserScenarioProvider_closedError).call(_this))
                : __classPrivateFieldGet(_this, _PlaywrightBrowserScenarioProvider_instances, "m", _PlaywrightBrowserScenarioProvider_captureScenario).call(_this, scenario, options);
        });
        __classPrivateFieldSet(this, _PlaywrightBrowserScenarioProvider_tail, operation.then(function () { return undefined; }, function () { return undefined; }), "f");
        return operation;
    };
    PlaywrightBrowserScenarioProvider.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            var _a;
            return __generator(this, function (_b) {
                __classPrivateFieldSet(this, _PlaywrightBrowserScenarioProvider_closing, true, "f");
                __classPrivateFieldSet(this, _PlaywrightBrowserScenarioProvider_closePromise, (_a = __classPrivateFieldGet(this, _PlaywrightBrowserScenarioProvider_closePromise, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _PlaywrightBrowserScenarioProvider_tail, "f")
                    .then(function () { return __awaiter(_this, void 0, void 0, function () {
                    var failure;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _PlaywrightBrowserScenarioProvider_instances, "m", _PlaywrightBrowserScenarioProvider_retryCleanup).call(this)];
                            case 1:
                                failure = _a.sent();
                                if (failure !== undefined)
                                    throw failure;
                                return [2 /*return*/];
                        }
                    });
                }); })
                    .catch(function (cause) {
                    __classPrivateFieldSet(_this, _PlaywrightBrowserScenarioProvider_closePromise, undefined, "f");
                    throw cause;
                }), "f");
                return [2 /*return*/, __classPrivateFieldGet(this, _PlaywrightBrowserScenarioProvider_closePromise, "f")];
            });
        });
    };
    return PlaywrightBrowserScenarioProvider;
}());
exports.PlaywrightBrowserScenarioProvider = PlaywrightBrowserScenarioProvider;
_PlaywrightBrowserScenarioProvider_tail = new WeakMap(), _PlaywrightBrowserScenarioProvider_closing = new WeakMap(), _PlaywrightBrowserScenarioProvider_closePromise = new WeakMap(), _PlaywrightBrowserScenarioProvider_pendingCleanup = new WeakMap(), _PlaywrightBrowserScenarioProvider_instances = new WeakSet(), _PlaywrightBrowserScenarioProvider_captureScenario = function _PlaywrightBrowserScenarioProvider_captureScenario(scenario, options) {
    return __awaiter(this, void 0, void 0, function () {
        var pending, _a, cause_4;
        var _this = this;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0: return [4 /*yield*/, __classPrivateFieldGet(this, _PlaywrightBrowserScenarioProvider_instances, "m", _PlaywrightBrowserScenarioProvider_retryCleanup).call(this)];
                case 1:
                    pending = _b.sent();
                    if (pending !== undefined)
                        return [2 /*return*/, (0, result_js_1.err)(pending)];
                    _b.label = 2;
                case 2:
                    _b.trys.push([2, 4, , 5]);
                    _a = result_js_1.ok;
                    return [4 /*yield*/, runScenario(this.openSession, scenario, options, function (close) {
                            __classPrivateFieldGet(_this, _PlaywrightBrowserScenarioProvider_pendingCleanup, "f").add(close);
                        })];
                case 3: return [2 /*return*/, _a.apply(void 0, [_b.sent()])];
                case 4:
                    cause_4 = _b.sent();
                    if (cause_4 instanceof analysisErrorBase_js_1.AnalysisError)
                        return [2 /*return*/, (0, result_js_1.err)(cause_4)];
                    return [2 /*return*/, (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError(providerIdentities_js_1.PLAYWRIGHT_BROWSER_SCENARIO_PROVIDER_IDENTITY.id, OPERATION, { cause: cause_4 }))];
                case 5: return [2 /*return*/];
            }
        });
    });
}, _PlaywrightBrowserScenarioProvider_closedError = function _PlaywrightBrowserScenarioProvider_closedError() {
    return new browserObservationError_js_1.BrowserObservationError(OPERATION, "cleanup_failed", {
        detail: "Browser scenario provider is closing.",
        cleanup: { reason: "Provider is closing", resources: [] },
    });
}, _PlaywrightBrowserScenarioProvider_retryCleanup = function _PlaywrightBrowserScenarioProvider_retryCleanup() {
    return __awaiter(this, void 0, void 0, function () {
        var _i, _a, pending, cause_5;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _i = 0, _a = __classPrivateFieldGet(this, _PlaywrightBrowserScenarioProvider_pendingCleanup, "f");
                    _b.label = 1;
                case 1:
                    if (!(_i < _a.length)) return [3 /*break*/, 6];
                    pending = _a[_i];
                    _b.label = 2;
                case 2:
                    _b.trys.push([2, 4, , 5]);
                    return [4 /*yield*/, pending()];
                case 3:
                    _b.sent();
                    __classPrivateFieldGet(this, _PlaywrightBrowserScenarioProvider_pendingCleanup, "f").delete(pending);
                    return [3 /*break*/, 5];
                case 4:
                    cause_5 = _b.sent();
                    return [2 /*return*/, cause_5 instanceof analysisErrorBase_js_1.AnalysisError
                            ? cause_5
                            : new providerAdapterError_js_1.ProviderAdapterError(providerIdentities_js_1.PLAYWRIGHT_BROWSER_SCENARIO_PROVIDER_IDENTITY.id, OPERATION, { cause: cause_5 })];
                case 5:
                    _i++;
                    return [3 /*break*/, 1];
                case 6: return [2 /*return*/, undefined];
            }
        });
    });
};
