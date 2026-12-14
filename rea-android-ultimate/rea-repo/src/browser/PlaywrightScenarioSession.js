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
var _PlaywrightScenarioSession_storageReleased, _PlaywrightScenarioSession_policyStopsLoading;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlaywrightScenarioSession = void 0;
var browserObservationError_js_1 = require("../domain/browserObservationError.js");
var BrowserScenarioSecrets_js_1 = require("./BrowserScenarioSecrets.js");
var PlaywrightScenarioBrowser_js_1 = require("./PlaywrightScenarioBrowser.js");
var PlaywrightScenarioActions_js_1 = require("./PlaywrightScenarioActions.js");
var PlaywrightScenarioArtifacts_js_1 = require("./PlaywrightScenarioArtifacts.js");
var PlaywrightScenarioEvents_js_1 = require("./PlaywrightScenarioEvents.js");
var PlaywrightScenarioStorage_js_1 = require("./PlaywrightScenarioStorage.js");
var PlaywrightScenarioServiceWorkers_js_1 = require("./PlaywrightScenarioServiceWorkers.js");
var PlaywrightExecutionBoundary_js_1 = require("./PlaywrightExecutionBoundary.js");
var BrowserScenarioPartialObservation_js_1 = require("./BrowserScenarioPartialObservation.js");
var OPERATION = "capture_browser_scenario";
var throwIfScenarioCancelled = function (signal) {
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "cancelled");
};
var throwCleanupFailures = function (failures) {
    if (failures.length === 1)
        throw failures[0];
    if (failures.length > 1)
        throw new AggregateError(failures, "Browser scenario cleanup failed");
};
var installCookies = function (context, scenario, secrets) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, context.addCookies(scenario.storage.cookies.map(function (cookie) { return ({
                    name: cookie.name,
                    value: secrets.value(cookie.value),
                    url: secrets.url(cookie.destination),
                    httpOnly: cookie.http_only,
                    secure: cookie.secure,
                    sameSite: cookie.same_site,
                }); }))];
            case 1:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); };
var initializePage = function (context, scenario, secrets) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                context.setDefaultTimeout(0);
                context.setDefaultNavigationTimeout(0);
                return [4 /*yield*/, installCookies(context, scenario, secrets)];
            case 1:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); };
var PlaywrightScenarioSession = /** @class */ (function () {
    function PlaywrightScenarioSession(opened, options) {
        this.opened = opened;
        this.product = "Chromium";
        _PlaywrightScenarioSession_storageReleased.set(this, false);
        _PlaywrightScenarioSession_policyStopsLoading.set(this, false);
        this.mode = options.mode;
        this.processOwnership =
            options.mode === "launch" ? "provider-owned" : "external";
        this.secrets = options.secrets;
        this.eventCapture = options.eventCapture;
        this.storage = options.storage;
        this.serviceWorkers = options.serviceWorkers;
        this.signal = options.signal;
        this.version = opened.browser.version();
        this.initialUrl = opened.page.url();
    }
    PlaywrightScenarioSession.open = function (scenario, environment, options) {
        return __awaiter(this, void 0, void 0, function () {
            var secrets, startedAt, opening, opened, cause_1, lateCleanup_1, session, cause_2, cleanup, cleanupFailure, failure_1;
            var _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        throwIfScenarioCancelled(options.signal);
                        secrets = BrowserScenarioSecrets_js_1.BrowserScenarioSecrets.resolve(scenario, environment);
                        if (secrets === undefined)
                            throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "secret_unavailable");
                        startedAt = performance.now();
                        opening = (0, PlaywrightScenarioBrowser_js_1.openPlaywrightScenarioBrowser)(scenario, environment, __assign({ signal: options.signal }, (options.retainCleanup === undefined
                            ? {}
                            : { retainCleanup: options.retainCleanup })));
                        _c.label = 1;
                    case 1:
                        _c.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () { return opening; }, undefined, options.signal)];
                    case 2:
                        opened = _c.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        cause_1 = _c.sent();
                        lateCleanup_1 = function () {
                            return opening.then(function (lateOpened) { return lateOpened.cleanup.close(); }, function () { return undefined; });
                        };
                        (_a = options.retainCleanup) === null || _a === void 0 ? void 0 : _a.call(options, function () {
                            return (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(lateCleanup_1, 1000);
                        });
                        void lateCleanup_1().catch(function (cleanupCause) {
                            // best-effort cleanup: retainCleanup keeps the retry capability.
                            void cleanupCause;
                        });
                        throw cause_1;
                    case 4: return [4 /*yield*/, this.initializeSession(opened, scenario, secrets, options)];
                    case 5:
                        session = _c.sent();
                        _c.label = 6;
                    case 6:
                        _c.trys.push([6, 10, , 15]);
                        return [4 /*yield*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () {
                                return opened.page.goto(secrets.url(scenario.start_url), {
                                    waitUntil: "load",
                                    timeout: 0,
                                });
                            }, undefined, options.signal)];
                    case 7:
                        _c.sent();
                        return [4 /*yield*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () { var _a, _b; return (_b = (_a = session.serviceWorkers) === null || _a === void 0 ? void 0 : _a.assertBlocked()) !== null && _b !== void 0 ? _b : Promise.resolve(); }, undefined, options.signal)];
                    case 8:
                        _c.sent();
                        return [4 /*yield*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () { var _a, _b; return (_b = (_a = session.storage) === null || _a === void 0 ? void 0 : _a.settle()) !== null && _b !== void 0 ? _b : Promise.resolve(); }, undefined, options.signal)];
                    case 9:
                        _c.sent();
                        return [2 /*return*/, session];
                    case 10:
                        cause_2 = _c.sent();
                        cleanup = void 0;
                        cleanupFailure = void 0;
                        _c.label = 11;
                    case 11:
                        _c.trys.push([11, 13, , 14]);
                        return [4 /*yield*/, session.close(true)];
                    case 12:
                        cleanup = _c.sent();
                        return [3 /*break*/, 14];
                    case 13:
                        failure_1 = _c.sent();
                        cleanup = "incomplete";
                        cleanupFailure = { cause: failure_1 };
                        (_b = options.retainCleanup) === null || _b === void 0 ? void 0 : _b.call(options, function () { return session.close(); });
                        return [3 /*break*/, 14];
                    case 14: throw (0, BrowserScenarioPartialObservation_js_1.browserScenarioOperationFailure)(cause_2, {
                        kind: "browser-scenario-observation",
                        capture: (0, BrowserScenarioPartialObservation_js_1.browserScenarioCaptureData)({
                            session: session,
                            scenario: scenario,
                            startedAt: startedAt,
                            steps: [],
                            cleanup: cleanup,
                            limitations: [
                                "Scenario navigation failed before the initial state was captured.",
                            ],
                        }),
                    }, cleanupFailure);
                    case 15: return [2 /*return*/];
                }
            });
        });
    };
    PlaywrightScenarioSession.initializeSession = function (opened, scenario, secrets, options) {
        return __awaiter(this, void 0, void 0, function () {
            var events, storage, serviceWorkers, cause_3, storageReleased_1, storageStopsLoading_1, policyStopsLoading_1, cleanup, failure_2;
            var _this = this;
            var _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        serviceWorkers = scenario.browser.mode === "connect" &&
                            scenario.environment.service_workers === "block"
                            ? new PlaywrightScenarioServiceWorkers_js_1.PlaywrightScenarioServiceWorkers(opened.page, scenario.browser.cdp_endpoint, scenario.browser.target_id)
                            : undefined;
                        _c.label = 1;
                    case 1:
                        _c.trys.push([1, 5, , 10]);
                        return [4 /*yield*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () { return __awaiter(_this, void 0, void 0, function () {
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0: return [4 /*yield*/, (serviceWorkers === null || serviceWorkers === void 0 ? void 0 : serviceWorkers.initialize())];
                                        case 1:
                                            _a.sent();
                                            return [4 /*yield*/, initializePage(opened.context, scenario, secrets)];
                                        case 2:
                                            _a.sent();
                                            return [2 /*return*/];
                                    }
                                });
                            }); }, undefined, options.signal)];
                    case 2:
                        _c.sent();
                        return [4 /*yield*/, PlaywrightScenarioStorage_js_1.PlaywrightScenarioStorage.create(opened, scenario, secrets, __assign(__assign({}, (options.signal === undefined ? {} : { signal: options.signal })), (options.retainCleanup === undefined
                                ? {}
                                : { retainCleanup: options.retainCleanup })))];
                    case 3:
                        storage = _c.sent();
                        return [4 /*yield*/, (storage === null || storage === void 0 ? void 0 : storage.initialize(opened.page, opened.context))];
                    case 4:
                        _c.sent();
                        throwIfScenarioCancelled(options.signal);
                        events = new PlaywrightScenarioEvents_js_1.PlaywrightScenarioEvents(__assign({ page: opened.page, context: opened.context, ownsContext: scenario.browser.mode === "launch", enabled: new Set(scenario.capture.events), secrets: secrets, network: scenario.capture.network, limits: scenario.capture.limits }, (options.signal === undefined ? {} : { signal: options.signal })));
                        return [2 /*return*/, new PlaywrightScenarioSession(opened, {
                                mode: scenario.browser.mode,
                                secrets: secrets,
                                eventCapture: events,
                                storage: storage,
                                serviceWorkers: serviceWorkers,
                                signal: options.signal,
                            })];
                    case 5:
                        cause_3 = _c.sent();
                        storageReleased_1 = false;
                        storageStopsLoading_1 = storage !== undefined && ((_a = options.signal) === null || _a === void 0 ? void 0 : _a.aborted) === true;
                        policyStopsLoading_1 = !storageStopsLoading_1;
                        cleanup = function () { return __awaiter(_this, void 0, void 0, function () {
                            var storageFailure, policyFailure, browserFailure, result, failure_3, failure_4, failure_5, failure_6;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        if (!!storageReleased_1) return [3 /*break*/, 4];
                                        _a.label = 1;
                                    case 1:
                                        _a.trys.push([1, 3, , 4]);
                                        return [4 /*yield*/, (storage === null || storage === void 0 ? void 0 : storage.close(storageStopsLoading_1))];
                                    case 2:
                                        result = _a.sent();
                                        if (storageStopsLoading_1 && (result === null || result === void 0 ? void 0 : result.loadingStopped) !== true)
                                            policyStopsLoading_1 = true;
                                        return [3 /*break*/, 4];
                                    case 3:
                                        failure_3 = _a.sent();
                                        storageFailure = { cause: failure_3 };
                                        // Ownership transfers only after the storage attempt is no longer
                                        // in flight. Its failure does not establish that navigation stop
                                        // succeeded, so the policy owner must confirm it before release.
                                        policyStopsLoading_1 = true;
                                        return [3 /*break*/, 4];
                                    case 4:
                                        _a.trys.push([4, 7, , 8]);
                                        if (!!opened.cleanup.browserClosed) return [3 /*break*/, 6];
                                        return [4 /*yield*/, (serviceWorkers === null || serviceWorkers === void 0 ? void 0 : serviceWorkers.close(policyStopsLoading_1))];
                                    case 5:
                                        _a.sent();
                                        _a.label = 6;
                                    case 6: return [3 /*break*/, 8];
                                    case 7:
                                        failure_4 = _a.sent();
                                        policyFailure = { cause: failure_4 };
                                        return [3 /*break*/, 8];
                                    case 8:
                                        if (!(policyFailure === undefined)) return [3 /*break*/, 13];
                                        _a.label = 9;
                                    case 9:
                                        _a.trys.push([9, 11, , 12]);
                                        return [4 /*yield*/, opened.cleanup.close(events === undefined
                                                ? undefined
                                                : function () { var _a; return (_a = events === null || events === void 0 ? void 0 : events.finish()) !== null && _a !== void 0 ? _a : Promise.resolve(); })];
                                    case 10:
                                        _a.sent();
                                        return [3 /*break*/, 12];
                                    case 11:
                                        failure_5 = _a.sent();
                                        browserFailure = { cause: failure_5 };
                                        return [3 /*break*/, 12];
                                    case 12: return [3 /*break*/, 16];
                                    case 13:
                                        _a.trys.push([13, 15, , 16]);
                                        return [4 /*yield*/, (events === null || events === void 0 ? void 0 : events.finish())];
                                    case 14:
                                        _a.sent();
                                        return [3 /*break*/, 16];
                                    case 15:
                                        failure_6 = _a.sent();
                                        browserFailure = { cause: failure_6 };
                                        return [3 /*break*/, 16];
                                    case 16:
                                        if (opened.cleanup.browserClosed)
                                            storageReleased_1 = true;
                                        throwCleanupFailures(__spreadArray(__spreadArray(__spreadArray([], (policyFailure === undefined ? [] : [policyFailure.cause]), true), (storageReleased_1 || storageFailure === undefined
                                            ? []
                                            : [storageFailure.cause]), true), (browserFailure === undefined ? [] : [browserFailure.cause]), true));
                                        return [2 /*return*/];
                                }
                            });
                        }); };
                        _c.label = 6;
                    case 6:
                        _c.trys.push([6, 8, , 9]);
                        return [4 /*yield*/, (0, PlaywrightScenarioBrowser_js_1.failBrowserScenarioOperation)(cleanup, cause_3)];
                    case 7: return [2 /*return*/, _c.sent()];
                    case 8:
                        failure_2 = _c.sent();
                        if (failure_2 !== cause_3)
                            (_b = options.retainCleanup) === null || _b === void 0 ? void 0 : _b.call(options, cleanup);
                        throw failure_2;
                    case 9: return [3 /*break*/, 10];
                    case 10: return [2 /*return*/];
                }
            });
        });
    };
    PlaywrightScenarioSession.prototype.currentUrl = function () {
        return this.opened.page.url();
    };
    PlaywrightScenarioSession.prototype.sanitizeUrl = function (value) {
        return this.secrets.sanitizeUrl(value);
    };
    PlaywrightScenarioSession.prototype.setStep = function (index) {
        this.eventCapture.setStep(index);
    };
    PlaywrightScenarioSession.prototype.nextEventSequence = function () {
        return this.eventCapture.nextSequence();
    };
    PlaywrightScenarioSession.prototype.lastEventSequence = function () {
        return this.eventCapture.lastSequence();
    };
    PlaywrightScenarioSession.prototype.events = function () {
        return this.eventCapture.result();
    };
    /** Preserve event coverage gaps for the aggregate capture's completeness. */
    PlaywrightScenarioSession.prototype.eventLimitations = function () {
        return this.eventCapture.limitations();
    };
    PlaywrightScenarioSession.prototype.perform = function (action, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () {
                            return (0, PlaywrightScenarioActions_js_1.performPlaywrightScenarioAction)({
                                page: _this.opened.page,
                                action: action,
                                secrets: _this.secrets,
                            });
                        }, "timeout_ms" in action ? action.timeout_ms : undefined, signal)];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () { var _a, _b; return (_b = (_a = _this.storage) === null || _a === void 0 ? void 0 : _a.settle()) !== null && _b !== void 0 ? _b : Promise.resolve(); }, undefined, signal)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    PlaywrightScenarioSession.prototype.capture = function (requested, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () { var _a, _b; return (_b = (_a = _this.serviceWorkers) === null || _a === void 0 ? void 0 : _a.assertBlocked()) !== null && _b !== void 0 ? _b : Promise.resolve(); }, undefined, signal)];
                    case 1:
                        _a.sent();
                        return [4 /*yield*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () { var _a, _b; return (_b = (_a = _this.storage) === null || _a === void 0 ? void 0 : _a.settle()) !== null && _b !== void 0 ? _b : Promise.resolve(); }, undefined, signal)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () {
                                return (0, PlaywrightScenarioArtifacts_js_1.capturePlaywrightStepArtifacts)({
                                    context: _this.opened.context,
                                    page: _this.opened.page,
                                    secrets: _this.secrets,
                                    requested: requested,
                                });
                            }, undefined, signal)];
                }
            });
        });
    };
    PlaywrightScenarioSession.prototype.close = function () {
        return __awaiter(this, arguments, void 0, function (stopLoading) {
            var storageFailure, policyFailure, browserFailure, result, failure_7, failure_8, failure_9, failure_10;
            var _this = this;
            var _a, _b, _c;
            if (stopLoading === void 0) { stopLoading = ((_a = this.signal) === null || _a === void 0 ? void 0 : _a.aborted) === true; }
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        if (stopLoading && this.storage === undefined)
                            __classPrivateFieldSet(this, _PlaywrightScenarioSession_policyStopsLoading, true, "f");
                        if (!!__classPrivateFieldGet(this, _PlaywrightScenarioSession_storageReleased, "f")) return [3 /*break*/, 4];
                        _d.label = 1;
                    case 1:
                        _d.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, ((_b = this.storage) === null || _b === void 0 ? void 0 : _b.close(stopLoading))];
                    case 2:
                        result = _d.sent();
                        if (stopLoading && (result === null || result === void 0 ? void 0 : result.loadingStopped) !== true)
                            __classPrivateFieldSet(this, _PlaywrightScenarioSession_policyStopsLoading, true, "f");
                        return [3 /*break*/, 4];
                    case 3:
                        failure_7 = _d.sent();
                        storageFailure = { cause: failure_7 };
                        if (stopLoading)
                            __classPrivateFieldSet(this, _PlaywrightScenarioSession_policyStopsLoading, true, "f");
                        return [3 /*break*/, 4];
                    case 4:
                        _d.trys.push([4, 7, , 8]);
                        if (!!this.opened.cleanup.browserClosed) return [3 /*break*/, 6];
                        return [4 /*yield*/, ((_c = this.serviceWorkers) === null || _c === void 0 ? void 0 : _c.close(__classPrivateFieldGet(this, _PlaywrightScenarioSession_policyStopsLoading, "f")))];
                    case 5:
                        _d.sent();
                        _d.label = 6;
                    case 6: return [3 /*break*/, 8];
                    case 7:
                        failure_8 = _d.sent();
                        policyFailure = { cause: failure_8 };
                        return [3 /*break*/, 8];
                    case 8:
                        if (!(policyFailure === undefined)) return [3 /*break*/, 13];
                        _d.label = 9;
                    case 9:
                        _d.trys.push([9, 11, , 12]);
                        return [4 /*yield*/, this.opened.cleanup.close(function () { return _this.eventCapture.finish(); })];
                    case 10:
                        _d.sent();
                        return [3 /*break*/, 12];
                    case 11:
                        failure_9 = _d.sent();
                        browserFailure = { cause: failure_9 };
                        return [3 /*break*/, 12];
                    case 12: return [3 /*break*/, 16];
                    case 13:
                        _d.trys.push([13, 15, , 16]);
                        return [4 /*yield*/, this.eventCapture.finish()];
                    case 14:
                        _d.sent();
                        return [3 /*break*/, 16];
                    case 15:
                        failure_10 = _d.sent();
                        browserFailure = { cause: failure_10 };
                        return [3 /*break*/, 16];
                    case 16:
                        if (this.opened.cleanup.browserClosed)
                            __classPrivateFieldSet(this, _PlaywrightScenarioSession_storageReleased, true, "f");
                        throwCleanupFailures(__spreadArray(__spreadArray(__spreadArray([], (policyFailure === undefined ? [] : [policyFailure.cause]), true), (__classPrivateFieldGet(this, _PlaywrightScenarioSession_storageReleased, "f") || storageFailure === undefined
                            ? []
                            : [storageFailure.cause]), true), (browserFailure === undefined ? [] : [browserFailure.cause]), true));
                        return [2 /*return*/, this.mode === "launch"
                                ? "terminated-owned-process"
                                : "disconnected-external"];
                }
            });
        });
    };
    PlaywrightScenarioSession.prototype.redactError = function (error) {
        return this.secrets.redact(error instanceof Error ? error.message : "browser action failed");
    };
    return PlaywrightScenarioSession;
}());
exports.PlaywrightScenarioSession = PlaywrightScenarioSession;
_PlaywrightScenarioSession_storageReleased = new WeakMap(), _PlaywrightScenarioSession_policyStopsLoading = new WeakMap();
