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
exports.safeElectronEnvironment = exports.cleanupElectronProcesses = exports.PlaywrightElectronActiveProvider = void 0;
var node_crypto_1 = require("node:crypto");
var node_url_1 = require("node:url");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var browserObservationError_js_1 = require("../domain/browserObservationError.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var result_js_1 = require("../domain/result.js");
var ProcessOwnership_js_1 = require("../process/ProcessOwnership.js");
var ProcessOwnershipObservation_js_1 = require("../process/ProcessOwnershipObservation.js");
var ProcessOwnershipProcessTree_js_1 = require("../process/ProcessOwnershipProcessTree.js");
var PlaywrightElectronActiveActions_js_1 = require("./PlaywrightElectronActiveActions.js");
var PlaywrightElectronActiveProjection_js_1 = require("./PlaywrightElectronActiveProjection.js");
var ElectronFuseReader_js_1 = require("../electron/ElectronFuseReader.js");
var PlaywrightElectronActiveFuses_js_1 = require("./PlaywrightElectronActiveFuses.js");
var OPERATION = "capture_electron_scenario";
var STARTUP_TIMEOUT_MS = 60000;
var providerIdentities_js_1 = require("./providerIdentities.js");
var hookPath = (0, node_url_1.fileURLToPath)(new URL("../../scripts/electron-active-hook.cjs", import.meta.url));
/** Launch an owned Electron application through the official Playwright API. */
var PlaywrightElectronActiveProvider = /** @class */ (function () {
    function PlaywrightElectronActiveProvider(environment, 
    // Load Playwright only when a capture launches; MCP startup stays off its module graph.
    launch, readFuseImage) {
        if (launch === void 0) { launch = function (options) { return __awaiter(_this, void 0, void 0, function () { return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("playwright-core"); })];
                case 1: return [2 /*return*/, (_a.sent())._electron.launch(options)];
            }
        }); }); }; }
        if (readFuseImage === void 0) { readFuseImage = ElectronFuseReader_js_1.readElectronFuseImage; }
        var _this = this;
        this.environment = environment;
        this.launch = launch;
        this.readFuseImage = readFuseImage;
    }
    PlaywrightElectronActiveProvider.prototype.identity = function () {
        return providerIdentities_js_1.PLAYWRIGHT_ELECTRON_ACTIVE_PROVIDER_IDENTITY;
    };
    PlaywrightElectronActiveProvider.prototype.capture = function (input_1) {
        return __awaiter(this, arguments, void 0, function (input, options) {
            var application, ownership, lineage, capture, paths, initialState, actions, outcome, runId, startupDeadline, captureBaseline, launchOptions_1, leaderPid, state, cause_1, retainedCapture, error, currentLineage, closeError, cause_2, cleanup, _a;
            var _this = this;
            var _b, _c, _d, _e, _f, _g;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_h) {
                switch (_h.label) {
                    case 0:
                        actions = [];
                        runId = (0, node_crypto_1.randomUUID)();
                        _h.label = 1;
                    case 1:
                        _h.trys.push([1, 10, , 11]);
                        if (((_b = options.signal) === null || _b === void 0 ? void 0 : _b.aborted) === true)
                            throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "cancelled");
                        return [4 /*yield*/, (0, ProcessOwnershipObservation_js_1.prepareProcessOwnershipInspection)(options.signal)];
                    case 2:
                        _h.sent();
                        startupDeadline = performance.now() + STARTUP_TIMEOUT_MS;
                        paths = {
                            executable: input.executable_path,
                            application: input.application_path,
                            root: input.application_root,
                        };
                        return [4 /*yield*/, (0, PlaywrightElectronActiveActions_js_1.runWithExecutionLimits)((0, PlaywrightElectronActiveFuses_js_1.assertNodeCliInspectArgumentsSupported)(paths.executable, __assign(__assign({}, (options.signal === undefined ? {} : { signal: options.signal })), { readFuseImage: this.readFuseImage })), options.signal, startupDeadline)];
                    case 3:
                        _h.sent();
                        return [4 /*yield*/, ((_c = ProcessOwnershipObservation_js_1.systemProcessOwnershipHost.captureBaseline) === null || _c === void 0 ? void 0 : _c.call(ProcessOwnershipObservation_js_1.systemProcessOwnershipHost, options.signal))];
                    case 4:
                        captureBaseline = _h.sent();
                        if ((_d = options.signal) === null || _d === void 0 ? void 0 : _d.aborted)
                            throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "cancelled");
                        launchOptions_1 = {
                            executablePath: paths.executable,
                            cwd: paths.root,
                            env: (0, exports.safeElectronEnvironment)(this.environment, runId),
                            args: __spreadArray(["-r", hookPath, paths.application], input.args, true),
                            timeout: Math.max(1, startupDeadline - performance.now()),
                        };
                        return [4 /*yield*/, containLaunchRejections(function () {
                                return _this.launch(launchOptions_1);
                            })];
                    case 5:
                        application = _h.sent();
                        leaderPid = application.process().pid;
                        if (typeof leaderPid !== "number" ||
                            !Number.isSafeInteger(leaderPid) ||
                            leaderPid <= 0)
                            throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "process_ownership_unavailable");
                        ownership = __assign({ runId: runId, leaderPid: leaderPid, processGroupId: leaderPid, expectedParentPid: process.pid, expectedCommand: paths.executable, sweepTokenOwnedProcesses: true }, (captureBaseline === undefined ? {} : { captureBaseline: captureBaseline }));
                        return [4 /*yield*/, (0, ProcessOwnershipObservation_js_1.observeOwnedProcessLineage)(ownership)];
                    case 6:
                        lineage = _h.sent();
                        return [4 /*yield*/, (0, PlaywrightElectronActiveActions_js_1.runWithExecutionLimits)((0, PlaywrightElectronActiveActions_js_1.readApplicationState)(application), options.signal, startupDeadline)];
                    case 7:
                        initialState = _h.sent();
                        return [4 /*yield*/, (0, PlaywrightElectronActiveActions_js_1.runElectronActions)(application, input, options)];
                    case 8:
                        actions = _h.sent();
                        return [4 /*yield*/, (0, PlaywrightElectronActiveActions_js_1.readFinalApplicationState)(application, options.signal)];
                    case 9:
                        state = _h.sent();
                        capture = (0, PlaywrightElectronActiveProjection_js_1.projectElectronActiveCapture)(paths, actions, state);
                        // Preserve a cancellation already observed before finalization so a
                        // later cleanup failure keeps its cause. Late cancellation is checked below.
                        outcome = ((_e = options.signal) === null || _e === void 0 ? void 0 : _e.aborted)
                            ? (0, result_js_1.err)(cancelledCapture(capture, options.signal.reason))
                            : (0, result_js_1.ok)(capture);
                        return [3 /*break*/, 11];
                    case 10:
                        cause_1 = _h.sent();
                        if (paths !== undefined && initialState !== undefined) {
                            retainedCapture = (0, PlaywrightElectronActiveProjection_js_1.projectElectronActiveCapture)(paths, actions, initialState);
                            capture = __assign(__assign({}, retainedCapture), { limitations: __spreadArray(__spreadArray([], retainedCapture.limitations, true), [
                                    "Capture stopped after the initial pre-action snapshot: ".concat(cause_1 instanceof Error ? cause_1.message : String(cause_1), ". Final Windows, metrics, IPC, and timeline state is unknown; the retained snapshot may omit action effects."),
                                ], false) });
                        }
                        if (((_f = options.signal) === null || _f === void 0 ? void 0 : _f.aborted) === true)
                            outcome = (0, result_js_1.err)(new browserObservationError_js_1.BrowserObservationError(OPERATION, "cancelled", __assign(__assign({}, cancellationCause(cause_1, options.signal)), (capture === undefined
                                ? {}
                                : {
                                    partialObservation: {
                                        kind: "electron-active-observation",
                                        capture: capture,
                                    },
                                }))));
                        else {
                            error = providerError(cause_1);
                            if (capture !== undefined)
                                error.retainPartialObservation({
                                    kind: "electron-active-observation",
                                    capture: capture,
                                });
                            outcome = (0, result_js_1.err)(error);
                        }
                        return [3 /*break*/, 11];
                    case 11:
                        if (!(application !== undefined)) return [3 /*break*/, 21];
                        if (!(ownership !== undefined)) return [3 /*break*/, 13];
                        return [4 /*yield*/, (0, ProcessOwnershipObservation_js_1.observeOwnedProcessLineage)(ownership)];
                    case 12:
                        currentLineage = _h.sent();
                        if (currentLineage.status === "verified" || lineage === undefined)
                            lineage = currentLineage;
                        _h.label = 13;
                    case 13:
                        closeError = void 0;
                        _h.label = 14;
                    case 14:
                        _h.trys.push([14, 16, , 17]);
                        return [4 /*yield*/, (0, PlaywrightElectronActiveActions_js_1.runWithExecutionLimits)(application.close(), undefined, performance.now() + 5000)];
                    case 15:
                        _h.sent();
                        return [3 /*break*/, 17];
                    case 16:
                        cause_2 = _h.sent();
                        closeError = cause_2;
                        return [3 /*break*/, 17];
                    case 17:
                        if (!(ownership === undefined)) return [3 /*break*/, 18];
                        _a = {
                            cleaned: false,
                            reason: "owned Electron process identity was unavailable",
                        };
                        return [3 /*break*/, 20];
                    case 18: return [4 /*yield*/, (0, exports.cleanupElectronProcesses)(ownership, lineage)];
                    case 19:
                        _a = _h.sent();
                        _h.label = 20;
                    case 20:
                        cleanup = _a;
                        if (!cleanup.cleaned)
                            return [2 /*return*/, (0, result_js_1.err)(new browserObservationError_js_1.BrowserObservationError(OPERATION, "cleanup_failed", __assign({ cause: outcome.ok ? new Error(cleanup.reason) : outcome.error, detail: "Electron cleanup could not be verified: ".concat(cleanup.reason, ".").concat(capture !== undefined ? " Collected observations are retained in partial_observation." : "").concat(outcome.ok ? "" : " Capture also failed: ".concat(outcome.error.message, "."), " Inspect the reported process resources before launching another capture."), cleanup: {
                                        reason: cleanup.reason,
                                        resources: ownership === undefined
                                            ? ["owned_process_group"]
                                            : [
                                                "owned_process_group",
                                                "run:".concat(ownership.runId),
                                                "process-group:".concat(String(ownership.processGroupId)),
                                            ],
                                    } }, (capture !== undefined
                                    ? {
                                        partialObservation: {
                                            kind: "electron-active-observation",
                                            capture: __assign(__assign({}, capture), { application: __assign(__assign({}, capture.application), { cleanup: "unverified" }) }),
                                        },
                                    }
                                    : {}))))];
                        if (closeError !== undefined)
                            return [2 /*return*/, (0, result_js_1.err)(new browserObservationError_js_1.BrowserObservationError(OPERATION, "cleanup_failed", __assign({ cause: outcome.ok ? closeError : outcome.error, detail: "Electron transport teardown failed after process cleanup: ".concat(closeError instanceof Error ? closeError.message : String(closeError), ".").concat(capture !== undefined ? " Collected observations are retained in partial_observation." : "").concat(outcome.ok ? "" : " Capture also failed: ".concat(outcome.error.message, ".")) }, (capture !== undefined
                                    ? {
                                        partialObservation: {
                                            kind: "electron-active-observation",
                                            capture: capture,
                                        },
                                    }
                                    : {}))))];
                        if (outcome.ok && cleanup.unverified !== undefined)
                            outcome = (0, result_js_1.ok)(__assign(__assign({}, outcome.value), { limitations: __spreadArray(__spreadArray([], outcome.value.limitations, true), cleanup.unverified.map(function (_a) {
                                    var pid = _a.pid, diagnostic = _a.diagnostic;
                                    return "Ownership of unrelated process ".concat(String(pid), " could not be verified; it was left untouched: ").concat(diagnostic);
                                }), true) }));
                        _h.label = 21;
                    case 21:
                        // Cleanup failures returned above keep precedence; a completed capture
                        // observed under late cancellation is retained as partial Evidence.
                        if (outcome.ok && ((_g = options.signal) === null || _g === void 0 ? void 0 : _g.aborted) === true)
                            return [2 /*return*/, (0, result_js_1.err)(cancelledCapture(outcome.value, options.signal.reason))];
                        return [2 /*return*/, outcome];
                }
            });
        });
    };
    return PlaywrightElectronActiveProvider;
}());
exports.PlaywrightElectronActiveProvider = PlaywrightElectronActiveProvider;
var cancelledCapture = function (capture, reason) {
    return new browserObservationError_js_1.BrowserObservationError(OPERATION, "cancelled", {
        cause: reason,
        partialObservation: { kind: "electron-active-observation", capture: capture },
    });
};
/**
 * A cancellation wrapper stands in for the caller's abort reason and keeps its
 * producer diagnostics; any other failure observed with cancellation stays the
 * primary cause.
 */
var cancellationCause = function (cause, signal) {
    return cause instanceof analysisErrorCore_js_1.AnalysisCancelledError ||
        (cause instanceof analysisErrorBase_js_1.AnalysisError && cause.userCategory === "cancelled")
        ? __assign({ cause: signal.reason }, (cause.diagnostics === undefined
            ? {}
            : { diagnostics: cause.diagnostics })) : { cause: cause };
};
/** Clean up an Electron launch. Windows signals a process only after lineage is verified. */
var cleanupElectronProcesses = function (ownership_1, lineage_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([ownership_1, lineage_1], args_1, true), void 0, function (ownership, lineage, host) {
        var root, root, _a, _b, descendant, result, groupIds, signaled, unverified, _c, groupIds_1, processGroupId, cleanupOwnership, result, remaining;
        var _d, _e, _f;
        if (host === void 0) { host = {
            platform: process.platform,
            terminateTree: ProcessOwnership_js_1.cleanupWindowsProcessTree,
        }; }
        return __generator(this, function (_g) {
            switch (_g.label) {
                case 0:
                    if (!((lineage === null || lineage === void 0 ? void 0 : lineage.status) !== "verified")) return [3 /*break*/, 3];
                    if (!(host.platform !== "win32")) return [3 /*break*/, 2];
                    return [4 /*yield*/, (0, ProcessOwnership_js_1.cleanupOwnedProcessGroup)(ownership)];
                case 1:
                    root = _g.sent();
                    if (!root.cleaned)
                        return [2 /*return*/, root];
                    _g.label = 2;
                case 2: return [2 /*return*/, {
                        cleaned: false,
                        reason: "".concat((_d = lineage === null || lineage === void 0 ? void 0 : lineage.reason) !== null && _d !== void 0 ? _d : "owned Electron lineage was not observed", "; helper cleanup was not proven"),
                    }];
                case 3:
                    if (!(host.platform === "win32")) return [3 /*break*/, 9];
                    return [4 /*yield*/, host.terminateTree(ownership.leaderPid)];
                case 4:
                    root = _g.sent();
                    if (!root.cleaned)
                        return [2 /*return*/, root];
                    _a = 0, _b = lineage.lineage.descendants;
                    _g.label = 5;
                case 5:
                    if (!(_a < _b.length)) return [3 /*break*/, 8];
                    descendant = _b[_a];
                    return [4 /*yield*/, host.terminateTree(descendant.pid)];
                case 6:
                    result = _g.sent();
                    if (!result.cleaned)
                        return [2 /*return*/, result];
                    _g.label = 7;
                case 7:
                    _a++;
                    return [3 /*break*/, 5];
                case 8: return [2 /*return*/, root];
                case 9:
                    groupIds = (0, ProcessOwnershipProcessTree_js_1.selectCapturedProcessGroupIds)(ownership.leaderPid, lineage.lineage.descendants.map(function (_a) {
                        var pid = _a.pid, processGroupId = _a.processGroupId;
                        return ({
                            pid: pid,
                            process_group_id: processGroupId,
                        });
                    }));
                    signaled = false;
                    unverified = [];
                    _c = 0, groupIds_1 = groupIds;
                    _g.label = 10;
                case 10:
                    if (!(_c < groupIds_1.length)) return [3 /*break*/, 13];
                    processGroupId = groupIds_1[_c];
                    cleanupOwnership = processGroupId === ownership.processGroupId
                        ? __assign(__assign({}, ownership), { leaderPid: processGroupId, processGroupId: processGroupId }) : {
                        runId: ownership.runId,
                        leaderPid: processGroupId,
                        processGroupId: processGroupId,
                    };
                    return [4 /*yield*/, (0, ProcessOwnership_js_1.cleanupOwnedProcessGroup)(cleanupOwnership)];
                case 11:
                    result = _g.sent();
                    if (!result.cleaned)
                        return [2 /*return*/, result];
                    signaled || (signaled = result.signaled);
                    unverified.push.apply(unverified, ((_e = result.unverified) !== null && _e !== void 0 ? _e : []));
                    _g.label = 12;
                case 12:
                    _c++;
                    return [3 /*break*/, 10];
                case 13: return [4 /*yield*/, (0, ProcessOwnership_js_1.verifyNoTokenOwnedProcesses)(ownership.runId, undefined, ownership.captureBaseline, __assign({ leaderPid: ownership.leaderPid, processGroupId: ownership.processGroupId }, (ownership.sampledProcessGroupIds === undefined
                        ? {}
                        : { sampledProcessGroupIds: ownership.sampledProcessGroupIds })))];
                case 14:
                    remaining = _g.sent();
                    if (!remaining.cleaned)
                        return [2 /*return*/, remaining];
                    unverified.push.apply(unverified, ((_f = remaining.unverified) !== null && _f !== void 0 ? _f : []));
                    return [2 /*return*/, __assign({ cleaned: true, signaled: signaled }, (unverified.length === 0
                            ? {}
                            : {
                                unverified: __spreadArray([], new Map(unverified.map(function (item) { return [
                                    "".concat(String(item.pid), ":").concat(item.diagnostic),
                                    item,
                                ]; })).values(), true),
                            }))];
            }
        });
    });
};
exports.cleanupElectronProcesses = cleanupElectronProcesses;
var safeElectronEnvironment = function (environment, runId, platform) {
    if (platform === void 0) { platform = process.platform; }
    return Object.fromEntries(__spreadArray(__spreadArray([], __spreadArray([
        "HOME",
        "LANG",
        "PATH",
        "TMP",
        "TMPDIR",
        "USER",
        "DISPLAY",
        "WAYLAND_DISPLAY"
    ], (platform === "win32"
        ? [
            "SYSTEMROOT",
            "TEMP",
            "APPDATA",
            "LOCALAPPDATA",
            "USERPROFILE",
            "COMSPEC",
            "PATHEXT",
            "PROGRAMDATA",
            "ALLUSERSPROFILE",
            "USERNAME",
            "SYSTEMDRIVE",
            "HOMEDRIVE",
            "HOMEPATH",
        ]
        : []), true).map(function (name) { return [name, environment[name]]; })
        .filter(function (entry) { return entry[1] !== undefined; }), true), [
        ["REA_PROCESS_RUN_ID", runId],
    ], false));
};
exports.safeElectronEnvironment = safeElectronEnvironment;
var PLAYWRIGHT_INTERNAL_FRAME = /playwright-core[\\/]lib[\\/]/;
var activeLaunches = new Set();
var heldLaunchRejections = new Map();
var holdLaunchRejection = function (reason, promise) {
    var _a;
    if (!(reason instanceof Error) ||
        !PLAYWRIGHT_INTERNAL_FRAME.test((_a = reason.stack) !== null && _a !== void 0 ? _a : ""))
        throw reason;
    if (!heldLaunchRejections.has(promise))
        heldLaunchRejections.set(promise, {
            reason: reason,
            candidates: new Set(activeLaunches),
            hadExternalListener: process
                .listeners("unhandledRejection")
                .some(function (listener) { return listener !== holdLaunchRejection; }),
        });
};
var forwardLaunchRejection = function (reason, hadExternalListener) {
    // Listeners present at the original event already observed it. When the
    // holding listener was the only listener, restore Node's fatal behavior.
    if (!hadExternalListener)
        process.nextTick(function () {
            throw reason;
        });
};
/** Playwright leaves rejected launch promises unhandled; absorb only those that repeat this launch's failure. */
var containLaunchRejections = function (launch) { return __awaiter(void 0, void 0, void 0, function () {
    var scope, cause_3, _i, heldLaunchRejections_1, _a, promise, _b, reason, candidates, hadExternalListener;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                scope = {};
                if (activeLaunches.size === 0)
                    process.on("unhandledRejection", holdLaunchRejection);
                activeLaunches.add(scope);
                _c.label = 1;
            case 1:
                _c.trys.push([1, 3, 4, 6]);
                return [4 /*yield*/, launch()];
            case 2: return [2 /*return*/, _c.sent()];
            case 3:
                cause_3 = _c.sent();
                scope.failure = cause_3;
                throw cause_3;
            case 4: return [4 /*yield*/, new Promise(function (resolve) { return setImmediate(resolve); })];
            case 5:
                _c.sent();
                activeLaunches.delete(scope);
                if (activeLaunches.size === 0)
                    process.off("unhandledRejection", holdLaunchRejection);
                for (_i = 0, heldLaunchRejections_1 = heldLaunchRejections; _i < heldLaunchRejections_1.length; _i++) {
                    _a = heldLaunchRejections_1[_i], promise = _a[0], _b = _a[1], reason = _b.reason, candidates = _b.candidates, hadExternalListener = _b.hadExternalListener;
                    if (!candidates.delete(scope))
                        continue;
                    if (scope.failure instanceof Error &&
                        reason.message !== "" &&
                        scope.failure.message.includes(reason.message))
                        heldLaunchRejections.delete(promise);
                    else if (candidates.size === 0) {
                        heldLaunchRejections.delete(promise);
                        forwardLaunchRejection(reason, hadExternalListener);
                    }
                }
                return [7 /*endfinally*/];
            case 6: return [2 /*return*/];
        }
    });
}); };
var providerError = function (cause) {
    return cause instanceof analysisErrorBase_js_1.AnalysisError
        ? cause
        : new providerAdapterError_js_1.ProviderAdapterError(providerIdentities_js_1.PLAYWRIGHT_ELECTRON_ACTIVE_PROVIDER_IDENTITY.id, OPERATION, {
            cause: cause,
            diagnostics: {
                message: cause instanceof Error ? cause.message : String(cause),
            },
        });
};
