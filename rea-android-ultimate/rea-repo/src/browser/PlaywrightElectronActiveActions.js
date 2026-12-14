"use strict";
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
exports.runWithExecutionLimits = exports.readFinalApplicationState = exports.readApplicationState = exports.runElectronActions = void 0;
var zod_1 = require("zod");
var browserObservationError_js_1 = require("../domain/browserObservationError.js");
var electronActiveObservation_js_1 = require("../domain/javascript/electronActiveObservation.js");
var OPERATION = "capture_electron_scenario";
var CANCELLED_STATE_READ_TIMEOUT_MS = 5000;
var GRACE_EXPIRED = Symbol("cancellation grace expired");
var hookSnapshotSchema = zod_1.z.strictObject({
    events: zod_1.z.array(electronActiveObservation_js_1.electronActiveTimelineEventSchema),
    retention_budget_bytes: zod_1.z.number().int().min(0),
    estimated_retained_bytes: zod_1.z.number().int().min(0),
    event_serialized_byte_upper_bound: zod_1.z.number().int().min(0),
    retained: zod_1.z.number().int().min(0),
    dropped: zod_1.z.number().int().min(0),
    dropped_ipc: zod_1.z.number().int().min(0),
    dropped_runtime: zod_1.z.number().int().min(0),
    dropped_event_families: zod_1.z.array(zod_1.z.strictObject({
        family: zod_1.z.string().min(1),
        count: zod_1.z.number().int().min(1),
    })),
    dropped_event_roles: zod_1.z.array(zod_1.z.strictObject({
        role: zod_1.z.string().min(1),
        count: zod_1.z.number().int().min(1),
    })),
    observed: zod_1.z.number().int().min(0),
    observed_ipc: zod_1.z.number().int().min(0),
    observed_runtime: zod_1.z.number().int().min(0),
    hook_error: zod_1.z.boolean(),
});
var metricSchema = zod_1.z.strictObject({
    pid: zod_1.z.number().int().min(1),
    type: zod_1.z.string().min(1),
    name: zod_1.z.string().nullable(),
    service_name: zod_1.z.string().nullable(),
});
var windowMetadataSchema = zod_1.z.strictObject({
    window_id: zod_1.z.string(),
    web_contents_id: zod_1.z.string(),
    url: zod_1.z.string(),
    title: zod_1.z.string(),
    visible: zod_1.z.boolean().nullable(),
    destroyed: zod_1.z.boolean(),
});
/** Run explicit actions against provider-owned Electron windows. */
var runElectronActions = function (application, input, options) { return __awaiter(void 0, void 0, void 0, function () {
    var actions, _i, _a, action, actionStartedAt, windowIndex, selectedWindow, _b, cause_1;
    var _c, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                actions = [];
                _i = 0, _a = input.actions;
                _e.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 9];
                action = _a[_i];
                actionStartedAt = performance.now();
                windowIndex = actionWindowIndex(action);
                selectedWindow = void 0;
                _e.label = 2;
            case 2:
                _e.trys.push([2, 7, , 8]);
                if (((_c = options.signal) === null || _c === void 0 ? void 0 : _c.aborted) === true)
                    throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "cancelled");
                if (!(windowIndex === null)) return [3 /*break*/, 3];
                _b = undefined;
                return [3 /*break*/, 5];
            case 3: return [4 /*yield*/, waitForWindow({
                    application: application,
                    windowIndex: windowIndex,
                    signal: options.signal,
                })];
            case 4:
                _b = _e.sent();
                _e.label = 5;
            case 5:
                selectedWindow = _b;
                if ((action.kind === "click" ||
                    action.kind === "renderer-reload" ||
                    action.kind === "renderer-crash") &&
                    selectedWindow === undefined)
                    throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "window_not_found");
                return [4 /*yield*/, runAction({
                        application: application,
                        action: action,
                        selectedWindow: selectedWindow,
                        options: options,
                    })];
            case 6:
                _e.sent();
                actions.push({
                    step_id: action.step_id,
                    kind: action.kind,
                    window_index: windowIndex,
                    target: selectedWindow === undefined ? null : "window:".concat(String(windowIndex)),
                    status: "completed",
                    elapsed_ms: Math.max(0, Math.round(performance.now() - actionStartedAt)),
                    error: null,
                });
                return [3 /*break*/, 8];
            case 7:
                cause_1 = _e.sent();
                actions.push({
                    step_id: action.step_id,
                    kind: action.kind,
                    window_index: windowIndex,
                    target: selectedWindow === undefined ? null : "window:".concat(String(windowIndex)),
                    status: ((_d = options.signal) === null || _d === void 0 ? void 0 : _d.aborted) ? "cancelled" : "failed",
                    elapsed_ms: Math.max(0, Math.round(performance.now() - actionStartedAt)),
                    error: safeActionErrorMessage(cause_1),
                });
                return [3 /*break*/, 9];
            case 8:
                _i++;
                return [3 /*break*/, 1];
            case 9: return [2 /*return*/, actions];
        }
    });
}); };
exports.runElectronActions = runElectronActions;
var runAction = function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
    var _c, page, _d, crashed;
    var application = _b.application, action = _b.action, selectedWindow = _b.selectedWindow, options = _b.options;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                _c = action.kind;
                switch (_c) {
                    case "click": return [3 /*break*/, 1];
                    case "wait": return [3 /*break*/, 3];
                    case "renderer-reload": return [3 /*break*/, 8];
                    case "renderer-crash": return [3 /*break*/, 10];
                    case "deep-link": return [3 /*break*/, 12];
                }
                return [3 /*break*/, 14];
            case 1:
                if (selectedWindow === undefined)
                    throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "window_not_found");
                return [4 /*yield*/, (0, exports.runWithExecutionLimits)(selectedWindow.locator(action.selector).click({
                        timeout: 0,
                    }), options.signal)];
            case 2:
                _e.sent();
                return [2 /*return*/];
            case 3:
                if (!(selectedWindow !== null && selectedWindow !== void 0)) return [3 /*break*/, 4];
                _d = selectedWindow;
                return [3 /*break*/, 6];
            case 4: return [4 /*yield*/, (0, exports.runWithExecutionLimits)(application.firstWindow({
                    timeout: 0,
                }), options.signal)];
            case 5:
                _d = (_e.sent());
                _e.label = 6;
            case 6:
                page = _d;
                return [4 /*yield*/, (0, exports.runWithExecutionLimits)(page.waitForTimeout(action.duration_ms), options.signal)];
            case 7:
                _e.sent();
                return [2 /*return*/];
            case 8:
                if (selectedWindow === undefined)
                    throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "window_not_found");
                return [4 /*yield*/, (0, exports.runWithExecutionLimits)(selectedWindow.reload({
                        timeout: 0,
                    }), options.signal)];
            case 9:
                _e.sent();
                return [2 /*return*/];
            case 10: return [4 /*yield*/, (0, exports.runWithExecutionLimits)(application.evaluate(function (_a, index) {
                    var BrowserWindow = _a.BrowserWindow;
                    var candidate = BrowserWindow.getAllWindows()[index];
                    if (candidate === undefined || candidate.isDestroyed())
                        return false;
                    candidate.webContents.forcefullyCrashRenderer();
                    return true;
                }, action.window_index), options.signal)];
            case 11:
                crashed = _e.sent();
                if (!crashed)
                    throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "window_not_found");
                return [2 /*return*/];
            case 12: return [4 /*yield*/, (0, exports.runWithExecutionLimits)(emitDeepLink(application, action), options.signal)];
            case 13:
                _e.sent();
                return [2 /*return*/];
            case 14: return [2 /*return*/];
        }
    });
}); };
var actionWindowIndex = function (action) {
    var _a;
    switch (action.kind) {
        case "click":
        case "renderer-reload":
        case "renderer-crash":
            return action.window_index;
        case "wait":
            return (_a = action.window_index) !== null && _a !== void 0 ? _a : null;
        case "deep-link":
            return null;
    }
};
var waitForWindow = function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
    var window_1;
    var application = _b.application, windowIndex = _b.windowIndex, signal = _b.signal;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                if (!true) return [3 /*break*/, 2];
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                    throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "cancelled");
                window_1 = application.windows()[windowIndex];
                if (window_1 !== undefined)
                    return [2 /*return*/, window_1];
                return [4 /*yield*/, (0, exports.runWithExecutionLimits)(new Promise(function (resolve) { return setTimeout(resolve, 25); }), signal)];
            case 1:
                _c.sent();
                return [3 /*break*/, 0];
            case 2: return [2 /*return*/];
        }
    });
}); };
var emitDeepLink = function (application, action) {
    return application.evaluate(function (_a, payload) {
        var app = _a.app;
        if (payload.delivery === "open-url")
            return app.emit("open-url", { preventDefault: function () { return undefined; } }, payload.url);
        return app.emit("second-instance", {}, [payload.url], "", {});
    }, { delivery: action.delivery, url: action.url });
};
/** Read the current Electron windows, metrics, and hook snapshot. */
// oxlint-disable-next-line max-lines-per-function -- one state read must share one capture boundary.
var readApplicationState = function (application) { return __awaiter(void 0, void 0, void 0, function () {
    var windowMetadataPromise, processMetricsPromise, electronVersionPromise, hookSnapshotPromise, _a, windowMetadata, processMetrics, electronVersion, hookSnapshot;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                windowMetadataPromise = application
                    .evaluate(function (_a) {
                    var BrowserWindow = _a.BrowserWindow;
                    return BrowserWindow.getAllWindows().map(function (window) { return ({
                        window_id: "window:".concat(String(window.id)),
                        web_contents_id: "webContents:".concat(String(window.webContents.id)),
                        url: window.webContents.getURL(),
                        title: window.webContents.getTitle(),
                        visible: window.isDestroyed() ? null : window.isVisible(),
                        destroyed: window.isDestroyed(),
                    }); });
                })
                    .then(function (value) { return zod_1.z.array(windowMetadataSchema).parse(value); });
                processMetricsPromise = application
                    .evaluate(function (_a) {
                    var app = _a.app;
                    return app
                        .getAppMetrics()
                        .map(function (metric) {
                        var _a, _b;
                        return ({
                            pid: metric.pid,
                            type: metric.type,
                            name: (_a = metric.name) !== null && _a !== void 0 ? _a : null,
                            service_name: (_b = metric.serviceName) !== null && _b !== void 0 ? _b : null,
                        });
                    });
                })
                    .then(function (value) { return zod_1.z.array(metricSchema).parse(value); });
                electronVersionPromise = application
                    .evaluate(function () { return process.versions.electron; })
                    .then(function (value) { return zod_1.z.string().parse(value); });
                hookSnapshotPromise = application
                    .evaluate(function () {
                    var candidate = Reflect.get(globalThis, "__reaElectronActiveSnapshot");
                    return typeof candidate === "function"
                        ? candidate()
                        : {
                            events: [],
                            retention_budget_bytes: 0,
                            estimated_retained_bytes: 0,
                            event_serialized_byte_upper_bound: 0,
                            retained: 0,
                            dropped: 0,
                            dropped_ipc: 0,
                            dropped_runtime: 0,
                            dropped_event_families: [],
                            dropped_event_roles: [],
                            observed: 0,
                            observed_ipc: 0,
                            observed_runtime: 0,
                            hook_error: true,
                        };
                })
                    .then(function (value) { return hookSnapshotSchema.parse(value); });
                return [4 /*yield*/, Promise.all([
                        windowMetadataPromise,
                        processMetricsPromise,
                        electronVersionPromise,
                        hookSnapshotPromise,
                    ])];
            case 1:
                _a = _b.sent(), windowMetadata = _a[0], processMetrics = _a[1], electronVersion = _a[2], hookSnapshot = _a[3];
                return [2 /*return*/, {
                        windows: windowMetadata,
                        metrics: processMetrics,
                        electronVersion: electronVersion,
                        hookSnapshot: hookSnapshot,
                    }];
        }
    });
}); };
exports.readApplicationState = readApplicationState;
/**
 * Read the post-action state. Cancellation before or during the read leaves the
 * same bounded grace period so a responsive app still yields its final state;
 * expiry of that period is the caller's cancellation, with the expiry kept in
 * the error diagnostics.
 */
var readFinalApplicationState = function (application, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var state, cause_2, timer, graceExpired, settled;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                state = (0, exports.readApplicationState)(application);
                if (!((signal === null || signal === void 0 ? void 0 : signal.aborted) !== true)) return [3 /*break*/, 4];
                _a.label = 1;
            case 1:
                _a.trys.push([1, 3, , 4]);
                return [4 /*yield*/, (0, exports.runWithExecutionLimits)(state, signal)];
            case 2: return [2 /*return*/, _a.sent()];
            case 3:
                cause_2 = _a.sent();
                if (!(cause_2 instanceof browserObservationError_js_1.BrowserObservationError) ||
                    cause_2.reason !== "cancelled")
                    throw cause_2;
                return [3 /*break*/, 4];
            case 4:
                graceExpired = new Promise(function (resolve) {
                    timer = setTimeout(function () { return resolve(GRACE_EXPIRED); }, CANCELLED_STATE_READ_TIMEOUT_MS);
                });
                _a.label = 5;
            case 5:
                _a.trys.push([5, , 7, 8]);
                return [4 /*yield*/, Promise.race([state, graceExpired])];
            case 6:
                settled = _a.sent();
                if (settled !== GRACE_EXPIRED)
                    return [2 /*return*/, settled];
                return [3 /*break*/, 8];
            case 7:
                clearTimeout(timer);
                return [7 /*endfinally*/];
            case 8: 
            // The grace period exists only because of cancellation, so its expiry is
            // reported as that cancellation; a read failure inside it stays primary.
            throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "cancelled", {
                cause: signal === null || signal === void 0 ? void 0 : signal.reason,
                diagnostics: {
                    final_state_read: "cancellation_grace_expired",
                    cancellation_grace_ms: CANCELLED_STATE_READ_TIMEOUT_MS,
                },
            });
        }
    });
}); };
exports.readFinalApplicationState = readFinalApplicationState;
/** Apply an optional lifecycle deadline and caller cancellation to an operation. */
var runWithExecutionLimits = function (operation, signal, deadline) { return __awaiter(void 0, void 0, void 0, function () {
    var timer, abortListener, interruptions, _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true) {
                    // The operation has already started; observe its abandoned settlement.
                    void operation.catch(function () { return undefined; });
                    throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "cancelled", {
                        cause: signal.reason,
                    });
                }
                if (signal === undefined && deadline === undefined)
                    return [2 /*return*/, operation];
                interruptions = [];
                if (deadline !== undefined)
                    interruptions.push(new Promise(function (_, reject) {
                        timer = setTimeout(function () { return reject(new browserObservationError_js_1.BrowserObservationError(OPERATION, "timeout")); }, Math.max(1, deadline - performance.now()));
                    }));
                if (signal !== undefined)
                    interruptions.push(new Promise(function (_, reject) {
                        abortListener = function () {
                            return reject(new browserObservationError_js_1.BrowserObservationError(OPERATION, "cancelled", {
                                cause: signal.reason,
                            }));
                        };
                        signal.addEventListener("abort", abortListener, { once: true });
                    }));
                _b.label = 1;
            case 1:
                _b.trys.push([1, , 6, 7]);
                if (!(interruptions.length === 0)) return [3 /*break*/, 3];
                return [4 /*yield*/, operation];
            case 2:
                _a = _b.sent();
                return [3 /*break*/, 5];
            case 3: return [4 /*yield*/, Promise.race(__spreadArray([operation], interruptions, true))];
            case 4:
                _a = _b.sent();
                _b.label = 5;
            case 5: return [2 /*return*/, _a];
            case 6:
                if (timer !== undefined)
                    clearTimeout(timer);
                if (abortListener !== undefined)
                    signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", abortListener);
                return [7 /*endfinally*/];
            case 7: return [2 /*return*/];
        }
    });
}); };
exports.runWithExecutionLimits = runWithExecutionLimits;
var safeActionErrorMessage = function (cause) {
    return cause instanceof Error ? cause.message : "Electron action failed";
};
