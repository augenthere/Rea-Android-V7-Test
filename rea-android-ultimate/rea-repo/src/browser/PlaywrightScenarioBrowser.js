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
var _PlaywrightScenarioBrowserCleanupOwner_instances, _PlaywrightScenarioBrowserCleanupOwner_browserClosed, _PlaywrightScenarioBrowserCleanupOwner_profileRemoved, _PlaywrightScenarioBrowserCleanupOwner_closePromise, _PlaywrightScenarioBrowserCleanupOwner_eventFinalizationPromise, _PlaywrightScenarioBrowserCleanupOwner_awaitCleanup, _PlaywrightScenarioBrowserCleanupOwner_closeResources, _AttachedScenarioEnvironmentOwner_instances, _AttachedScenarioEnvironmentOwner_mediaOverride, _AttachedScenarioEnvironmentOwner_deviceMetricsOverride, _AttachedScenarioEnvironmentOwner_localeOverride, _AttachedScenarioEnvironmentOwner_timezoneOverride, _AttachedScenarioEnvironmentOwner_detached, _AttachedScenarioEnvironmentOwner_application, _AttachedScenarioEnvironmentOwner_applyEnvironment;
Object.defineProperty(exports, "__esModule", { value: true });
exports.openPlaywrightScenarioBrowser = exports.failBrowserScenarioOperation = exports.attachedScenarioLeaseKey = exports.PlaywrightScenarioBrowserCleanupOwner = void 0;
var promises_1 = require("node:fs/promises");
var node_os_1 = require("node:os");
var node_path_1 = require("node:path");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var browserObservation_js_1 = require("../domain/browserObservation.js");
var browserObservationError_js_1 = require("../domain/browserObservationError.js");
var PlaywrightExecutionBoundary_js_1 = require("./PlaywrightExecutionBoundary.js");
var OPERATION = "capture_browser_scenario";
// Closing a real Chrome persistent context can take several seconds even when
// it succeeds. The shorter operation deadline must not misreport cleanup.
var CLEANUP_CONFIRMATION_TIMEOUT_MS = 30000;
var throwIfScenarioCancelled = function (signal) {
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "cancelled");
};
/** Owns one browser connection and optional private profile through cleanup retries. */
var PlaywrightScenarioBrowserCleanupOwner = /** @class */ (function () {
    /** Keep the narrow provider actions needed to release one opened browser. */
    function PlaywrightScenarioBrowserCleanupOwner(resources) {
        _PlaywrightScenarioBrowserCleanupOwner_instances.add(this);
        this.resources = resources;
        _PlaywrightScenarioBrowserCleanupOwner_browserClosed.set(this, false);
        _PlaywrightScenarioBrowserCleanupOwner_profileRemoved.set(this, void 0);
        _PlaywrightScenarioBrowserCleanupOwner_closePromise.set(this, void 0);
        _PlaywrightScenarioBrowserCleanupOwner_eventFinalizationPromise.set(this, void 0);
        __classPrivateFieldSet(this, _PlaywrightScenarioBrowserCleanupOwner_profileRemoved, resources.removeProfile === undefined, "f");
    }
    Object.defineProperty(PlaywrightScenarioBrowserCleanupOwner.prototype, "browserClosed", {
        get: function () {
            return __classPrivateFieldGet(this, _PlaywrightScenarioBrowserCleanupOwner_browserClosed, "f");
        },
        enumerable: false,
        configurable: true
    });
    PlaywrightScenarioBrowserCleanupOwner.prototype.close = function (finishEvents) {
        var _this = this;
        var _a;
        var cleanup = (_a = __classPrivateFieldGet(this, _PlaywrightScenarioBrowserCleanupOwner_closePromise, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _PlaywrightScenarioBrowserCleanupOwner_instances, "m", _PlaywrightScenarioBrowserCleanupOwner_closeResources).call(this, finishEvents);
        if (__classPrivateFieldGet(this, _PlaywrightScenarioBrowserCleanupOwner_closePromise, "f") === undefined) {
            __classPrivateFieldSet(this, _PlaywrightScenarioBrowserCleanupOwner_closePromise, cleanup, "f");
            void cleanup.then(function () { var _a, _b; return (_b = (_a = _this.resources).onSettled) === null || _b === void 0 ? void 0 : _b.call(_a, __classPrivateFieldGet(_this, _PlaywrightScenarioBrowserCleanupOwner_browserClosed, "f")); }, function () {
                var _a, _b;
                if (__classPrivateFieldGet(_this, _PlaywrightScenarioBrowserCleanupOwner_closePromise, "f") === cleanup)
                    __classPrivateFieldSet(_this, _PlaywrightScenarioBrowserCleanupOwner_closePromise, undefined, "f");
                (_b = (_a = _this.resources).onSettled) === null || _b === void 0 ? void 0 : _b.call(_a, __classPrivateFieldGet(_this, _PlaywrightScenarioBrowserCleanupOwner_browserClosed, "f"));
            });
        }
        return __classPrivateFieldGet(this, _PlaywrightScenarioBrowserCleanupOwner_instances, "m", _PlaywrightScenarioBrowserCleanupOwner_awaitCleanup).call(this, cleanup);
    };
    return PlaywrightScenarioBrowserCleanupOwner;
}());
exports.PlaywrightScenarioBrowserCleanupOwner = PlaywrightScenarioBrowserCleanupOwner;
_PlaywrightScenarioBrowserCleanupOwner_browserClosed = new WeakMap(), _PlaywrightScenarioBrowserCleanupOwner_profileRemoved = new WeakMap(), _PlaywrightScenarioBrowserCleanupOwner_closePromise = new WeakMap(), _PlaywrightScenarioBrowserCleanupOwner_eventFinalizationPromise = new WeakMap(), _PlaywrightScenarioBrowserCleanupOwner_instances = new WeakSet(), _PlaywrightScenarioBrowserCleanupOwner_awaitCleanup = function _PlaywrightScenarioBrowserCleanupOwner_awaitCleanup(cleanup) {
    return __awaiter(this, void 0, void 0, function () {
        var cause_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () { return cleanup; }, CLEANUP_CONFIRMATION_TIMEOUT_MS)];
                case 1:
                    _a.sent();
                    return [3 /*break*/, 3];
                case 2:
                    cause_1 = _a.sent();
                    throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "cleanup_failed", {
                        cause: cause_1,
                        cleanup: {
                            reason: cause_1 instanceof Error ? cause_1.message : String(cause_1),
                            resources: __spreadArray([
                                "browser_transport"
                            ], (this.resources.removeProfile === undefined
                                ? []
                                : ["browser_profile"]), true),
                        },
                    });
                case 3: return [2 /*return*/];
            }
        });
    });
}, _PlaywrightScenarioBrowserCleanupOwner_closeResources = function _PlaywrightScenarioBrowserCleanupOwner_closeResources(finishEvents) {
    return __awaiter(this, void 0, void 0, function () {
        var failures, eventFinalization, cause_2, cause_3, cause_4;
        var _this = this;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    failures = [];
                    eventFinalization = (__classPrivateFieldSet(this, _PlaywrightScenarioBrowserCleanupOwner_eventFinalizationPromise, (_a = __classPrivateFieldGet(this, _PlaywrightScenarioBrowserCleanupOwner_eventFinalizationPromise, "f")) !== null && _a !== void 0 ? _a : Promise.resolve().then(function () { return __awaiter(_this, void 0, void 0, function () {
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0: return [4 /*yield*/, (finishEvents === null || finishEvents === void 0 ? void 0 : finishEvents())];
                                case 1:
                                    _a.sent();
                                    return [2 /*return*/];
                            }
                        });
                    }); }), "f"));
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, eventFinalization];
                case 2:
                    _b.sent();
                    return [3 /*break*/, 4];
                case 3:
                    cause_2 = _b.sent();
                    // A failed finalization stays failed: the memoized attempt rejects on
                    // every retry so cleanup can never report success for unfinalized
                    // events.
                    failures.push(cause_2);
                    return [3 /*break*/, 4];
                case 4:
                    if (!!__classPrivateFieldGet(this, _PlaywrightScenarioBrowserCleanupOwner_browserClosed, "f")) return [3 /*break*/, 8];
                    _b.label = 5;
                case 5:
                    _b.trys.push([5, 7, , 8]);
                    return [4 /*yield*/, this.resources.closeBrowser()];
                case 6:
                    _b.sent();
                    __classPrivateFieldSet(this, _PlaywrightScenarioBrowserCleanupOwner_browserClosed, true, "f");
                    return [3 /*break*/, 8];
                case 7:
                    cause_3 = _b.sent();
                    failures.push(cause_3);
                    return [3 /*break*/, 8];
                case 8:
                    if (!(__classPrivateFieldGet(this, _PlaywrightScenarioBrowserCleanupOwner_browserClosed, "f") &&
                        !__classPrivateFieldGet(this, _PlaywrightScenarioBrowserCleanupOwner_profileRemoved, "f") &&
                        this.resources.removeProfile !== undefined)) return [3 /*break*/, 12];
                    _b.label = 9;
                case 9:
                    _b.trys.push([9, 11, , 12]);
                    return [4 /*yield*/, this.resources.removeProfile()];
                case 10:
                    _b.sent();
                    __classPrivateFieldSet(this, _PlaywrightScenarioBrowserCleanupOwner_profileRemoved, true, "f");
                    return [3 /*break*/, 12];
                case 11:
                    cause_4 = _b.sent();
                    failures.push(cause_4);
                    return [3 /*break*/, 12];
                case 12:
                    if (failures.length === 1)
                        throw failures[0];
                    if (failures.length > 1)
                        throw new AggregateError(failures, "Browser session cleanup failed");
                    return [2 /*return*/];
            }
        });
    });
};
var attachedScenarioAdmissions = new Map();
var releaseAttachedScenario = function (key, admission) {
    var _a, _b;
    var waiter = admission.waiters.shift();
    if (waiter === undefined) {
        admission.active = false;
        if (admission.cleanupOwner === undefined &&
            attachedScenarioAdmissions.get(key) === admission)
            attachedScenarioAdmissions.delete(key);
        return;
    }
    if (waiter.onAbort !== undefined)
        (_a = waiter.signal) === null || _a === void 0 ? void 0 : _a.removeEventListener("abort", waiter.onAbort);
    if (((_b = waiter.signal) === null || _b === void 0 ? void 0 : _b.aborted) === true) {
        waiter.reject(new browserObservationError_js_1.BrowserObservationError(OPERATION, "cancelled"));
        releaseAttachedScenario(key, admission);
        return;
    }
    waiter.resolve(createAttachedScenarioRelease(key, admission));
};
var createAttachedScenarioRelease = function (key, admission) {
    var released = false;
    return function () {
        if (released)
            return;
        released = true;
        releaseAttachedScenario(key, admission);
    };
};
/** One browser admission. The key is the discovery URL this endpoint already parses. */
var attachedScenarioLeaseKey = function (endpoint, targetId) {
    var discovery = new URL("/json/version", endpoint);
    // One CDP browser serves every loopback stack on one port, so spellings that
    // reach it through 127.0.0.1 or ::1 must share a single admission.
    if ((0, browserObservation_js_1.isLiteralLoopbackHostname)(discovery.hostname))
        discovery.hostname = "127.0.0.1";
    return JSON.stringify([discovery.href, targetId]);
};
exports.attachedScenarioLeaseKey = attachedScenarioLeaseKey;
var acquireAttachedScenario = function (scenario, signal) {
    var _a;
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        return Promise.reject(new browserObservationError_js_1.BrowserObservationError(OPERATION, "cancelled"));
    var key = (0, exports.attachedScenarioLeaseKey)(scenario.cdp_endpoint, scenario.target_id);
    var admission = (_a = attachedScenarioAdmissions.get(key)) !== null && _a !== void 0 ? _a : {
        active: false,
        waiters: [],
        cleanupOwner: undefined,
    };
    attachedScenarioAdmissions.set(key, admission);
    return new Promise(function (resolve, reject) {
        var grant = function (release) {
            return resolve({ admission: admission, release: release });
        };
        if (!admission.active) {
            admission.active = true;
            grant(createAttachedScenarioRelease(key, admission));
            return;
        }
        var waiter = {
            signal: signal,
            resolve: function (release) { return grant(release); },
            reject: reject,
            onAbort: undefined,
        };
        admission.waiters.push(waiter);
        if (signal !== undefined) {
            var onAbort_1 = function () {
                var index = admission.waiters.indexOf(waiter);
                if (index < 0)
                    return;
                admission.waiters.splice(index, 1);
                signal.removeEventListener("abort", onAbort_1);
                reject(new browserObservationError_js_1.BrowserObservationError(OPERATION, "cancelled"));
                if (!admission.active && admission.waiters.length === 0)
                    releaseAttachedScenario(key, admission);
            };
            waiter.onAbort = onAbort_1;
            signal.addEventListener("abort", onAbort_1, { once: true });
            if (signal.aborted) {
                onAbort_1();
                return;
            }
        }
    });
};
var allowedBrowserEnvironment = function (environment) {
    var allowed = [
        "DBUS_SESSION_BUS_ADDRESS",
        "DISPLAY",
        "HOME",
        "LANG",
        "LD_LIBRARY_PATH",
        "PATH",
        "SystemRoot",
        "TEMP",
        "TMP",
        "TMPDIR",
        "WAYLAND_DISPLAY",
        "XAUTHORITY",
        "XDG_RUNTIME_DIR",
    ];
    var selected = Object.fromEntries(allowed
        .map(function (name) { return [name, environment[name]]; })
        .filter(function (entry) { return entry[1] !== undefined; }));
    if (process.platform !== "android")
        return selected;
    // Android rejects execve() for binaries below Termux's application data
    // directory. Termux supplies an exec interceptor that rewrites those calls
    // through the system linker and removes itself for the launched program.
    // Playwright must retain it for its Chromium child process.
    var prefix = environment.PREFIX;
    if (prefix === undefined)
        return selected;
    return __assign(__assign({}, selected), { LD_PRELOAD: "".concat(prefix, "/lib/libtermux-exec.so"), TERMUX_EXEC__PROC_SELF_EXE: process.execPath });
};
var findConnectedPage = function (browser, targetId, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var _i, _a, context, _b, _c, page, session, targetInfo;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                _i = 0, _a = browser.contexts();
                _d.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 10];
                context = _a[_i];
                _b = 0, _c = context.pages();
                _d.label = 2;
            case 2:
                if (!(_b < _c.length)) return [3 /*break*/, 9];
                page = _c[_b];
                return [4 /*yield*/, context.newCDPSession(page)];
            case 3:
                session = _d.sent();
                _d.label = 4;
            case 4:
                _d.trys.push([4, , 6, 8]);
                throwIfScenarioCancelled(signal);
                return [4 /*yield*/, session.send("Target.getTargetInfo")];
            case 5:
                targetInfo = (_d.sent()).targetInfo;
                throwIfScenarioCancelled(signal);
                if (targetInfo.targetId !== targetId)
                    return [3 /*break*/, 8];
                return [2 /*return*/, { context: context, page: page }];
            case 6: return [4 /*yield*/, session.detach()];
            case 7:
                _d.sent();
                return [7 /*endfinally*/];
            case 8:
                _b++;
                return [3 /*break*/, 2];
            case 9:
                _i++;
                return [3 /*break*/, 1];
            case 10: throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "target_not_found");
        }
    });
}); };
/** Owns the target state changed while one scenario uses an attached page. */
var AttachedScenarioEnvironmentOwner = /** @class */ (function () {
    function AttachedScenarioEnvironmentOwner(page, session) {
        _AttachedScenarioEnvironmentOwner_instances.add(this);
        this.page = page;
        this.session = session;
        _AttachedScenarioEnvironmentOwner_mediaOverride.set(this, false);
        _AttachedScenarioEnvironmentOwner_deviceMetricsOverride.set(this, false);
        _AttachedScenarioEnvironmentOwner_localeOverride.set(this, false);
        _AttachedScenarioEnvironmentOwner_timezoneOverride.set(this, false);
        _AttachedScenarioEnvironmentOwner_detached.set(this, false);
        _AttachedScenarioEnvironmentOwner_application.set(this, void 0);
    }
    AttachedScenarioEnvironmentOwner.create = function (context, page) {
        return __awaiter(this, void 0, void 0, function () {
            var _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        _a = AttachedScenarioEnvironmentOwner.bind;
                        _b = [void 0, page];
                        return [4 /*yield*/, context.newCDPSession(page)];
                    case 1: return [2 /*return*/, new (_a.apply(AttachedScenarioEnvironmentOwner, _b.concat([_c.sent()])))()];
                }
            });
        });
    };
    Object.defineProperty(AttachedScenarioEnvironmentOwner.prototype, "restored", {
        get: function () {
            return (!__classPrivateFieldGet(this, _AttachedScenarioEnvironmentOwner_mediaOverride, "f") &&
                !__classPrivateFieldGet(this, _AttachedScenarioEnvironmentOwner_deviceMetricsOverride, "f") &&
                !__classPrivateFieldGet(this, _AttachedScenarioEnvironmentOwner_localeOverride, "f") &&
                !__classPrivateFieldGet(this, _AttachedScenarioEnvironmentOwner_timezoneOverride, "f"));
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(AttachedScenarioEnvironmentOwner.prototype, "targetClosed", {
        get: function () {
            return this.page.isClosed();
        },
        enumerable: false,
        configurable: true
    });
    AttachedScenarioEnvironmentOwner.prototype.apply = function (environment, signal) {
        var _a;
        var application = (_a = __classPrivateFieldGet(this, _AttachedScenarioEnvironmentOwner_application, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _AttachedScenarioEnvironmentOwner_instances, "m", _AttachedScenarioEnvironmentOwner_applyEnvironment).call(this, environment, signal);
        __classPrivateFieldSet(this, _AttachedScenarioEnvironmentOwner_application, application, "f");
        return application;
    };
    AttachedScenarioEnvironmentOwner.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _a, failures, cause_5, cause_6, cause_7, cause_8;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (__classPrivateFieldGet(this, _AttachedScenarioEnvironmentOwner_detached, "f"))
                            return [2 /*return*/];
                        _b.label = 1;
                    case 1:
                        _b.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _AttachedScenarioEnvironmentOwner_application, "f")];
                    case 2:
                        _b.sent();
                        return [3 /*break*/, 4];
                    case 3:
                        _a = _b.sent();
                        return [3 /*break*/, 4];
                    case 4:
                        failures = [];
                        if (!__classPrivateFieldGet(this, _AttachedScenarioEnvironmentOwner_timezoneOverride, "f")) return [3 /*break*/, 8];
                        _b.label = 5;
                    case 5:
                        _b.trys.push([5, 7, , 8]);
                        return [4 /*yield*/, this.session.send("Emulation.setTimezoneOverride", {
                                timezoneId: "",
                            })];
                    case 6:
                        _b.sent();
                        __classPrivateFieldSet(this, _AttachedScenarioEnvironmentOwner_timezoneOverride, false, "f");
                        return [3 /*break*/, 8];
                    case 7:
                        cause_5 = _b.sent();
                        failures.push(cause_5);
                        return [3 /*break*/, 8];
                    case 8:
                        if (!__classPrivateFieldGet(this, _AttachedScenarioEnvironmentOwner_localeOverride, "f")) return [3 /*break*/, 12];
                        _b.label = 9;
                    case 9:
                        _b.trys.push([9, 11, , 12]);
                        return [4 /*yield*/, this.session.send("Emulation.setLocaleOverride", { locale: "" })];
                    case 10:
                        _b.sent();
                        __classPrivateFieldSet(this, _AttachedScenarioEnvironmentOwner_localeOverride, false, "f");
                        return [3 /*break*/, 12];
                    case 11:
                        cause_6 = _b.sent();
                        failures.push(cause_6);
                        return [3 /*break*/, 12];
                    case 12:
                        if (!__classPrivateFieldGet(this, _AttachedScenarioEnvironmentOwner_deviceMetricsOverride, "f")) return [3 /*break*/, 16];
                        _b.label = 13;
                    case 13:
                        _b.trys.push([13, 15, , 16]);
                        return [4 /*yield*/, this.session.send("Emulation.clearDeviceMetricsOverride")];
                    case 14:
                        _b.sent();
                        __classPrivateFieldSet(this, _AttachedScenarioEnvironmentOwner_deviceMetricsOverride, false, "f");
                        return [3 /*break*/, 16];
                    case 15:
                        cause_7 = _b.sent();
                        failures.push(cause_7);
                        return [3 /*break*/, 16];
                    case 16:
                        if (!__classPrivateFieldGet(this, _AttachedScenarioEnvironmentOwner_mediaOverride, "f")) return [3 /*break*/, 20];
                        _b.label = 17;
                    case 17:
                        _b.trys.push([17, 19, , 20]);
                        return [4 /*yield*/, this.page.emulateMedia({
                                colorScheme: null,
                                reducedMotion: null,
                            })];
                    case 18:
                        _b.sent();
                        __classPrivateFieldSet(this, _AttachedScenarioEnvironmentOwner_mediaOverride, false, "f");
                        return [3 /*break*/, 20];
                    case 19:
                        cause_8 = _b.sent();
                        failures.push(cause_8);
                        return [3 /*break*/, 20];
                    case 20:
                        if (failures.length === 1)
                            throw failures[0];
                        if (failures.length > 1)
                            throw new AggregateError(failures, "Attached browser environment restoration failed");
                        return [4 /*yield*/, this.session.detach()];
                    case 21:
                        _b.sent();
                        __classPrivateFieldSet(this, _AttachedScenarioEnvironmentOwner_detached, true, "f");
                        return [2 /*return*/];
                }
            });
        });
    };
    return AttachedScenarioEnvironmentOwner;
}());
_AttachedScenarioEnvironmentOwner_mediaOverride = new WeakMap(), _AttachedScenarioEnvironmentOwner_deviceMetricsOverride = new WeakMap(), _AttachedScenarioEnvironmentOwner_localeOverride = new WeakMap(), _AttachedScenarioEnvironmentOwner_timezoneOverride = new WeakMap(), _AttachedScenarioEnvironmentOwner_detached = new WeakMap(), _AttachedScenarioEnvironmentOwner_application = new WeakMap(), _AttachedScenarioEnvironmentOwner_instances = new WeakSet(), _AttachedScenarioEnvironmentOwner_applyEnvironment = function _AttachedScenarioEnvironmentOwner_applyEnvironment(environment, signal) {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, this.page.emulateMedia({
                        colorScheme: environment.color_scheme,
                        reducedMotion: environment.reduced_motion,
                    })];
                case 1:
                    _a.sent();
                    __classPrivateFieldSet(this, _AttachedScenarioEnvironmentOwner_mediaOverride, true, "f");
                    throwIfScenarioCancelled(signal);
                    // setViewportSize also resizes the external browser window. CDP metrics
                    // provide the scenario viewport without changing that caller-owned window.
                    return [4 /*yield*/, this.session.send("Emulation.setDeviceMetricsOverride", {
                            width: environment.viewport.width,
                            height: environment.viewport.height,
                            deviceScaleFactor: environment.viewport.device_scale_factor,
                            mobile: false,
                            dontSetVisibleSize: true,
                        })];
                case 2:
                    // setViewportSize also resizes the external browser window. CDP metrics
                    // provide the scenario viewport without changing that caller-owned window.
                    _a.sent();
                    __classPrivateFieldSet(this, _AttachedScenarioEnvironmentOwner_deviceMetricsOverride, true, "f");
                    throwIfScenarioCancelled(signal);
                    return [4 /*yield*/, this.session.send("Emulation.setLocaleOverride", {
                            locale: environment.locale,
                        })];
                case 3:
                    _a.sent();
                    __classPrivateFieldSet(this, _AttachedScenarioEnvironmentOwner_localeOverride, true, "f");
                    throwIfScenarioCancelled(signal);
                    return [4 /*yield*/, this.session.send("Emulation.setTimezoneOverride", {
                            timezoneId: environment.timezone,
                        })];
                case 4:
                    _a.sent();
                    __classPrivateFieldSet(this, _AttachedScenarioEnvironmentOwner_timezoneOverride, true, "f");
                    throwIfScenarioCancelled(signal);
                    return [2 /*return*/];
            }
        });
    });
};
/** Preserve an operation failure while reporting any incomplete cleanup. */
var failBrowserScenarioOperation = function (cleanup_1, primaryFailure_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([cleanup_1, primaryFailure_1], args_1, true), void 0, function (cleanup, primaryFailure, fallbackCleanupResources) {
        var cleanupFailure_1, cleanupDetails;
        if (fallbackCleanupResources === void 0) { fallbackCleanupResources = ["browser_transport"]; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, cleanup()];
                case 1:
                    _a.sent();
                    return [3 /*break*/, 3];
                case 2:
                    cleanupFailure_1 = _a.sent();
                    cleanupDetails = cleanupFailure_1 instanceof analysisErrorBase_js_1.AnalysisError &&
                        cleanupFailure_1.cleanup !== undefined
                        ? cleanupFailure_1.cleanup
                        : {
                            reason: cleanupFailure_1 instanceof Error
                                ? cleanupFailure_1.message
                                : String(cleanupFailure_1),
                            resources: cleanupFailure_1 instanceof analysisErrorBase_js_1.AnalysisError
                                ? cleanupFailure_1.cleanupResources
                                : fallbackCleanupResources,
                        };
                    throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "cleanup_failed", {
                        cause: new AggregateError([primaryFailure, cleanupFailure_1], "Browser scenario operation and cleanup both failed", { cause: primaryFailure }),
                        cleanup: cleanupDetails,
                    });
                case 3: throw primaryFailure;
            }
        });
    });
};
exports.failBrowserScenarioOperation = failBrowserScenarioOperation;
var openAttachedScenarioBrowser = function (browserRequest, environment, launcher, signal, retainCleanup) { return __awaiter(void 0, void 0, void 0, function () {
    var lease, cleanupOwner, environmentOwner, priorOwner, browser_1, cleanup_1, target_1, configuredEnvironment_1, cause_9, cleanup_2, close_1, failure_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, acquireAttachedScenario(browserRequest, signal)];
            case 1:
                lease = _a.sent();
                _a.label = 2;
            case 2:
                _a.trys.push([2, 9, , 14]);
                priorOwner = lease.admission.cleanupOwner;
                if (!(priorOwner !== undefined)) return [3 /*break*/, 4];
                return [4 /*yield*/, priorOwner.close()];
            case 3:
                _a.sent();
                _a.label = 4;
            case 4:
                throwIfScenarioCancelled(signal);
                return [4 /*yield*/, launcher.connectOverCDP(browserRequest.cdp_endpoint)];
            case 5:
                browser_1 = _a.sent();
                cleanup_1 = new PlaywrightScenarioBrowserCleanupOwner({
                    closeBrowser: function () { return __awaiter(void 0, void 0, void 0, function () {
                        var environmentFailure, ownedEnvironment, cause_10, browserConnected, browserFailure_1;
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0:
                                    ownedEnvironment = environmentOwner;
                                    if (!(ownedEnvironment !== undefined)) return [3 /*break*/, 4];
                                    _a.label = 1;
                                case 1:
                                    _a.trys.push([1, 3, , 4]);
                                    return [4 /*yield*/, ownedEnvironment.close()];
                                case 2:
                                    _a.sent();
                                    environmentOwner = undefined;
                                    return [3 /*break*/, 4];
                                case 3:
                                    cause_10 = _a.sent();
                                    environmentFailure = cause_10;
                                    browserConnected = browser_1.isConnected();
                                    if (ownedEnvironment.targetClosed || !browserConnected) {
                                        // A destroyed target has no remaining emulation state. A lost
                                        // transport cannot be retained or retried; release its local
                                        // owner so later discovery can establish current target state.
                                        environmentOwner = undefined;
                                        if (!browserConnected)
                                            return [2 /*return*/];
                                    }
                                    else if (!ownedEnvironment.restored) {
                                        // Keep the live transport and target session for a cleanup
                                        // retry while any target override remains.
                                        throw cause_10;
                                    }
                                    return [3 /*break*/, 4];
                                case 4:
                                    _a.trys.push([4, 6, , 7]);
                                    return [4 /*yield*/, browser_1.close()];
                                case 5:
                                    _a.sent();
                                    // Once target state is restored, disconnecting the transport is a
                                    // definitive fallback for an explicit session detach failure.
                                    environmentOwner = undefined;
                                    return [3 /*break*/, 7];
                                case 6:
                                    browserFailure_1 = _a.sent();
                                    if (environmentFailure !== undefined)
                                        throw new AggregateError([environmentFailure, browserFailure_1], "Attached browser environment cleanup failed");
                                    throw browserFailure_1;
                                case 7: return [2 /*return*/];
                            }
                        });
                    }); },
                    onSettled: function (browserClosed) {
                        if (browserClosed && lease.admission.cleanupOwner === cleanup_1)
                            lease.admission.cleanupOwner = undefined;
                        lease.release();
                    },
                    removeProfile: undefined,
                });
                cleanupOwner = cleanup_1;
                lease.admission.cleanupOwner = cleanup_1;
                throwIfScenarioCancelled(signal);
                return [4 /*yield*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () { return findConnectedPage(browser_1, browserRequest.target_id, signal); }, undefined, signal)];
            case 6:
                target_1 = _a.sent();
                throwIfScenarioCancelled(signal);
                return [4 /*yield*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () {
                        return AttachedScenarioEnvironmentOwner.create(target_1.context, target_1.page);
                    }, undefined, signal)];
            case 7:
                configuredEnvironment_1 = _a.sent();
                environmentOwner = configuredEnvironment_1;
                return [4 /*yield*/, (0, PlaywrightExecutionBoundary_js_1.withPlaywrightExecutionBoundary)(function () { return configuredEnvironment_1.apply(environment, signal); }, undefined, signal)];
            case 8:
                _a.sent();
                return [2 /*return*/, __assign(__assign({}, target_1), { browser: browser_1, profilePath: undefined, cleanup: cleanup_1 })];
            case 9:
                cause_9 = _a.sent();
                if (cleanupOwner === undefined) {
                    lease.release();
                    throw cause_9;
                }
                cleanup_2 = cleanupOwner;
                close_1 = function () { return cleanup_2.close(); };
                _a.label = 10;
            case 10:
                _a.trys.push([10, 12, , 13]);
                return [4 /*yield*/, (0, exports.failBrowserScenarioOperation)(close_1, cause_9)];
            case 11: return [2 /*return*/, _a.sent()];
            case 12:
                failure_1 = _a.sent();
                if (failure_1 !== cause_9)
                    retainCleanup === null || retainCleanup === void 0 ? void 0 : retainCleanup(close_1);
                throw failure_1;
            case 13: return [3 /*break*/, 14];
            case 14: return [2 /*return*/];
        }
    });
}); };
/** Launch or attach using the caller-selected environment and browser engine. */
var openPlaywrightScenarioBrowser = function (scenario_1, environment_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([scenario_1, environment_1], args_1, true), void 0, function (scenario, environment, options) {
        var launcher, _a, profilePath, context, cause_11, cleanup_3, failure_2, cleanup, browser, page, _b, cause_12, close_2, failure_3;
        var _c, _d, _e, _f;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_g) {
            switch (_g.label) {
                case 0:
                    if (!((_c = options.launcher) !== null && _c !== void 0)) return [3 /*break*/, 1];
                    _a = _c;
                    return [3 /*break*/, 3];
                case 1: return [4 /*yield*/, Promise.resolve().then(function () { return require("playwright-core"); })];
                case 2:
                    _a = (_g.sent()).chromium;
                    _g.label = 3;
                case 3:
                    launcher = _a;
                    if (scenario.browser.mode === "connect")
                        return [2 /*return*/, openAttachedScenarioBrowser(scenario.browser, scenario.environment, launcher, options.signal, options.retainCleanup)];
                    return [4 /*yield*/, (0, promises_1.mkdtemp)((0, node_path_1.join)((0, node_os_1.tmpdir)(), "rea-browser-scenario-"))];
                case 4:
                    profilePath = _g.sent();
                    _g.label = 5;
                case 5:
                    _g.trys.push([5, 8, , 13]);
                    return [4 /*yield*/, (0, promises_1.chmod)(profilePath, 448)];
                case 6:
                    _g.sent();
                    return [4 /*yield*/, launcher.launchPersistentContext(profilePath, {
                            executablePath: (0, node_path_1.resolve)(scenario.browser.executable_path),
                            headless: scenario.browser.headless,
                            acceptDownloads: false,
                            viewport: {
                                width: scenario.environment.viewport.width,
                                height: scenario.environment.viewport.height,
                            },
                            deviceScaleFactor: scenario.environment.viewport.device_scale_factor,
                            locale: scenario.environment.locale,
                            timezoneId: scenario.environment.timezone,
                            colorScheme: scenario.environment.color_scheme,
                            reducedMotion: scenario.environment.reduced_motion,
                            serviceWorkers: scenario.environment.service_workers,
                            env: allowedBrowserEnvironment(environment),
                            handleSIGHUP: false,
                            handleSIGINT: false,
                            handleSIGTERM: false,
                            timeout: 0,
                            // Termux's Chromium cannot create its renderer process through Android's
                            // executable boundary. Single-process mode keeps the browser and page in
                            // the Termux-launched process so scenario navigation remains available.
                            args: process.platform === "android"
                                ? ["--no-sandbox", "--single-process"]
                                : [],
                        })];
                case 7:
                    context = _g.sent();
                    return [3 /*break*/, 13];
                case 8:
                    cause_11 = _g.sent();
                    cleanup_3 = function () {
                        return (0, promises_1.rm)(profilePath, { recursive: true, force: true, maxRetries: 3 });
                    };
                    _g.label = 9;
                case 9:
                    _g.trys.push([9, 11, , 12]);
                    return [4 /*yield*/, (0, exports.failBrowserScenarioOperation)(cleanup_3, cause_11, [
                            "browser_profile",
                        ])];
                case 10: return [2 /*return*/, _g.sent()];
                case 11:
                    failure_2 = _g.sent();
                    if (failure_2 !== cause_11)
                        (_d = options.retainCleanup) === null || _d === void 0 ? void 0 : _d.call(options, cleanup_3);
                    throw failure_2;
                case 12: return [3 /*break*/, 13];
                case 13:
                    cleanup = new PlaywrightScenarioBrowserCleanupOwner({
                        closeBrowser: function () { return context.close(); },
                        removeProfile: function () {
                            return (0, promises_1.rm)(profilePath, { recursive: true, force: true, maxRetries: 3 });
                        },
                    });
                    _g.label = 14;
                case 14:
                    _g.trys.push([14, 18, , 23]);
                    browser = context.browser();
                    if (browser === null)
                        throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "protocol_error");
                    if (!((_e = context.pages()[0]) !== null && _e !== void 0)) return [3 /*break*/, 15];
                    _b = _e;
                    return [3 /*break*/, 17];
                case 15: return [4 /*yield*/, context.newPage()];
                case 16:
                    _b = (_g.sent());
                    _g.label = 17;
                case 17:
                    page = _b;
                    return [2 /*return*/, {
                            context: context,
                            page: page,
                            browser: browser,
                            profilePath: profilePath,
                            cleanup: cleanup,
                        }];
                case 18:
                    cause_12 = _g.sent();
                    close_2 = function () { return cleanup.close(); };
                    _g.label = 19;
                case 19:
                    _g.trys.push([19, 21, , 22]);
                    return [4 /*yield*/, (0, exports.failBrowserScenarioOperation)(close_2, cause_12)];
                case 20: return [2 /*return*/, _g.sent()];
                case 21:
                    failure_3 = _g.sent();
                    if (failure_3 !== cause_12)
                        (_f = options.retainCleanup) === null || _f === void 0 ? void 0 : _f.call(options, close_2);
                    throw failure_3;
                case 22: return [3 /*break*/, 23];
                case 23: return [2 /*return*/];
            }
        });
    });
};
exports.openPlaywrightScenarioBrowser = openPlaywrightScenarioBrowser;
