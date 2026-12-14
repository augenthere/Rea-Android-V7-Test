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
exports.captureProcessScenario = exports.retainRootSignaller = void 0;
var processCaptureParsing_js_1 = require("../../domain/process/processCaptureParsing.js");
var result_js_1 = require("../../domain/result.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var analysisErrorBase_js_1 = require("../../domain/analysisErrorBase.js");
var ProcessCaptureError_js_1 = require("./ProcessCaptureError.js");
var ProcessSampling_js_1 = require("./ProcessSampling.js");
var FilesystemSnapshot_js_1 = require("./FilesystemSnapshot.js");
var TerminalRenderer_js_1 = require("./TerminalRenderer.js");
var ProcessNormalization_js_1 = require("./ProcessNormalization.js");
var ProcessOwnershipProcessTree_js_1 = require("../ProcessOwnershipProcessTree.js");
var ProcessCaptureLifecycle_js_1 = require("./ProcessCaptureLifecycle.js");
var ProcessScenarioRuntimeValidation_js_1 = require("./ProcessScenarioRuntimeValidation.js");
var ProcessCaptureJournal_js_1 = require("./ProcessCaptureJournal.js");
var ProcessCaptureEnvironment_js_1 = require("./ProcessCaptureEnvironment.js");
var ProcessFilesystemEffects_js_1 = require("./ProcessFilesystemEffects.js");
var ProcessCaptureCapability_js_1 = require("./ProcessCaptureCapability.js");
var ProcessCaptureProgress_js_1 = require("./ProcessCaptureProgress.js");
var ProcessOwnershipObservation_js_1 = require("../ProcessOwnershipObservation.js");
var ProcessCaptureClock_js_1 = require("./ProcessCaptureClock.js");
/** Bind the captured root's initial identity to its run token before retaining it. */
var retainRootSignaller = function (pid, finalizationMs, runId, host) {
    if (host === void 0) { host = {
        observe: function (rootPid) {
            return (0, ProcessOwnershipObservation_js_1.observeProcessStartIdentity)(rootPid, undefined, runId);
        },
        signal: ProcessOwnershipObservation_js_1.signalProcessWithStartIdentity,
    }; }
    var retained = finalizationMs > 0
        ? host.observe(pid).then(function (observation) {
            return observation === undefined
                ? { state: "gone" }
                : observation.state === "readable"
                    ? {
                        state: "identity",
                        identity: observation.identity,
                    }
                    : {
                        state: "unverified",
                        reason: observation.reason.trim() === ""
                            ? "start identity is unavailable without a diagnostic"
                            : observation.reason,
                    };
        }, function (cause) {
            return ({
                state: "unverified",
                reason: (0, ProcessCaptureLifecycle_js_1.describeUnverifiedCause)(cause, "start identity inspection failed without a message"),
            });
        })
        : undefined;
    return function (signal) { return __awaiter(void 0, void 0, void 0, function () {
        var identity, delivery;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, retained];
                case 1:
                    identity = _a.sent();
                    if (identity === undefined)
                        return [2 /*return*/, {
                                delivery: "unverified",
                                reason: "root identity was not retained",
                            }];
                    if (identity.state === "unverified")
                        return [2 /*return*/, { delivery: "unverified", reason: identity.reason }];
                    if (identity.state === "gone")
                        return [2 /*return*/, { delivery: "gone" }];
                    return [4 /*yield*/, host.signal(pid, identity.identity, signal)];
                case 2:
                    delivery = _a.sent();
                    return [2 /*return*/, delivery === "unverified"
                            ? {
                                delivery: delivery,
                                reason: "start identity could not be verified or the signal call failed",
                            }
                            : { delivery: delivery }];
            }
        });
    }); };
};
exports.retainRootSignaller = retainRootSignaller;
var cleanupFailedStartup = function (options) { return __awaiter(void 0, void 0, void 0, function () {
    var sampledProcessGroupIds, _a, cause_1, cleanupOptions, cleanup, _b, cleanupFailure;
    var _c;
    var _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                sampledProcessGroupIds = options.terminal !== undefined &&
                    ((_d = options.observations) === null || _d === void 0 ? void 0 : _d.process_samples.state) === "available"
                    ? (0, ProcessOwnershipProcessTree_js_1.selectCapturedProcessGroupIds)(options.terminal.pid, options.observations.process_samples.value).filter(function (groupId) { var _a; return groupId !== ((_a = options.terminal) === null || _a === void 0 ? void 0 : _a.pid); })
                    : undefined;
                if (!(options.observations !== undefined && options.renderer !== undefined)) return [3 /*break*/, 4];
                _e.label = 1;
            case 1:
                _e.trys.push([1, 3, , 4]);
                _a = options.observations;
                _c = {
                    state: "available"
                };
                return [4 /*yield*/, options.renderer.frames()];
            case 2:
                _a.rendered_frames = (_c.value = _e.sent(),
                    _c);
                return [3 /*break*/, 4];
            case 3:
                cause_1 = _e.sent();
                options.observations.rendered_frames = {
                    state: "unavailable",
                    reason: "Rendered terminal frame collection failed: ".concat(cause_1 instanceof Error ? cause_1.message : "unknown failure"),
                };
                return [3 /*break*/, 4];
            case 4:
                cleanupOptions = __assign(__assign(__assign({ timers: options.timers, terminal: options.terminal, renderer: options.renderer, runId: options.runId, captureBaseline: options.captureBaseline }, (sampledProcessGroupIds === undefined ? {} : { sampledProcessGroupIds: sampledProcessGroupIds })), { temporaryRoot: options.temporaryRoot }), (options.cleanupHost === undefined ? {} : { host: options.cleanupHost }));
                if (!(options.resourceScope === undefined)) return [3 /*break*/, 6];
                return [4 /*yield*/, (0, ProcessCaptureLifecycle_js_1.releaseProcessResources)(cleanupOptions)];
            case 5:
                _b = _e.sent();
                return [3 /*break*/, 8];
            case 6: return [4 /*yield*/, options.resourceScope.release(cleanupOptions)];
            case 7:
                _b = _e.sent();
                _e.label = 8;
            case 8:
                cleanup = _b;
                cleanupFailure = (0, ProcessCaptureLifecycle_js_1.cleanupReportFailure)(cleanup);
                if (cleanupFailure !== undefined) {
                    (0, ProcessCaptureLifecycle_js_1.resolveProcessResult)(undefined, options.cause, cleanup, options.observations, __assign({ scenario: options.scenario }, (options.terminal === undefined
                        ? {}
                        : { rootPid: options.terminal.pid })));
                }
                throw options.cause;
        }
    });
}); };
var createTerminalRenderer = function (scenario, normalizeText, recordEvent) {
    return new TerminalRenderer_js_1.TerminalRenderer({
        columns: scenario.terminal.columns,
        rows: scenario.terminal.rows,
        scrollback: scenario.terminal.scrollback,
        maxBytes: scenario.limits.output_bytes,
        normalize: normalizeText,
        recordEvent: recordEvent,
    });
};
var startCaptureRuntime = function (options) { return __awaiter(void 0, void 0, void 0, function () {
    var scenario, renderer, terminal, spawn, selectedExecutable, startedAt, started, lastOutput_1, normalizeText, executableIdentity, terminalRetention, stopSampler, cause_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                scenario = options.scenario;
                _a.label = 1;
            case 1:
                _a.trys.push([1, 4, , 5]);
                return [4 /*yield*/, Promise.resolve().then(function () { return require("@lydell/node-pty"); })];
            case 2:
                spawn = (_a.sent()).spawn;
                return [4 /*yield*/, (0, ProcessCaptureLifecycle_js_1.observeSelectedExecutable)(scenario.executable, options.signal)];
            case 3:
                selectedExecutable = _a.sent();
                startedAt = new Date();
                started = (0, ProcessCaptureClock_js_1.monotonicProcessCaptureClock)();
                lastOutput_1 = started;
                normalizeText = (0, ProcessNormalization_js_1.createBoundedProcessTextNormalizer)(scenario, options.temporaryRoot, function () { var _a; return (_a = terminal === null || terminal === void 0 ? void 0 : terminal.pid) !== null && _a !== void 0 ? _a : -1; });
                renderer = createTerminalRenderer(scenario, normalizeText, options.recordEvent);
                terminal = spawn(scenario.executable, __spreadArray([], scenario.arguments, true), {
                    cwd: scenario.working_directory,
                    env: (0, ProcessCaptureEnvironment_js_1.makeProcessCaptureEnvironment)(options),
                    cols: scenario.terminal.columns,
                    rows: scenario.terminal.rows,
                    name: "xterm-256color",
                });
                options.onSpawn(terminal.pid);
                options.observationBuffer.target_pid = {
                    state: "available",
                    value: scenario.normalization.pids ? 1 : terminal.pid,
                };
                executableIdentity = (0, ProcessCaptureLifecycle_js_1.observeLaunchedExecutable)(scenario.executable, selectedExecutable);
                terminalRetention = (0, ProcessCaptureLifecycle_js_1.captureTerminalFrames)(__assign(__assign({}, options), { terminal: terminal, started: started, onOutput: function () { return (lastOutput_1 = (0, ProcessCaptureClock_js_1.monotonicProcessCaptureClock)()); }, renderer: renderer, normalizeText: normalizeText }));
                (0, ProcessCaptureJournal_js_1.scheduleScenarioInteractions)(__assign(__assign({}, options), { getTerminal: function () { return terminal; }, renderer: renderer, started: started }));
                stopSampler = (0, ProcessSampling_js_1.startProcessSampler)({
                    rootPid: terminal.pid,
                    runId: options.runId,
                    started: started,
                    limit: scenario.limits.processes,
                    samples: options.samples,
                    recordEvent: options.recordEvent,
                });
                return [2 /*return*/, {
                        renderer: renderer,
                        terminal: terminal,
                        started: started,
                        startedAt: startedAt,
                        executableIdentity: executableIdentity,
                        lastOutput: function () { return lastOutput_1; },
                        terminalRetention: terminalRetention,
                        stopSampler: stopSampler,
                        signalRoot: (0, exports.retainRootSignaller)(terminal.pid, scenario.finalization_ms, options.runId, options.finalizationHost),
                    }];
            case 4:
                cause_2 = _a.sent();
                return [2 /*return*/, cleanupFailedStartup(__assign(__assign(__assign({ cause: cause_2, timers: options.timers, terminal: terminal, renderer: renderer, runId: options.runId, captureBaseline: options.ownershipBaseline, scenario: scenario }, (options.cleanupHost === undefined
                        ? {}
                        : { cleanupHost: options.cleanupHost })), { observations: options.observationBuffer, temporaryRoot: options.temporaryRoot }), (options.resourceScope === undefined
                        ? {}
                        : { resourceScope: options.resourceScope })))];
            case 5: return [2 /*return*/];
        }
    });
}); };
var finishProcessRun = function (options) { return __awaiter(void 0, void 0, void 0, function () {
    var sampledProcessGroupIds, cleanupOptions, cleanup, _a, capture, executionFailure, observedExit, cleanupFailure, verifiedCapture, settlement, completedCapture, rootPid, partialContext;
    var _b, _c, _d, _e, _f, _g, _h, _j;
    return __generator(this, function (_k) {
        switch (_k.label) {
            case 0:
                options.progress.closeLive();
                return [4 /*yield*/, options.stopSampler()];
            case 1:
                _k.sent();
                sampledProcessGroupIds = options.runtime === undefined
                    ? undefined
                    : (0, ProcessOwnershipProcessTree_js_1.selectCapturedProcessGroupIds)(options.runtime.terminal.pid, options.samples).filter(function (groupId) { var _a; return groupId !== ((_a = options.runtime) === null || _a === void 0 ? void 0 : _a.terminal.pid); });
                cleanupOptions = __assign(__assign(__assign({ timers: options.timers, terminal: (_b = options.runtime) === null || _b === void 0 ? void 0 : _b.terminal, renderer: (_c = options.runtime) === null || _c === void 0 ? void 0 : _c.renderer, runId: options.runId, captureBaseline: options.captureBaseline }, (sampledProcessGroupIds === undefined ? {} : { sampledProcessGroupIds: sampledProcessGroupIds })), { temporaryRoot: options.temporaryRoot }), (options.cleanupHost === undefined ? {} : { host: options.cleanupHost }));
                if (!(options.resourceScope === undefined)) return [3 /*break*/, 3];
                return [4 /*yield*/, (0, ProcessCaptureLifecycle_js_1.releaseProcessResources)(cleanupOptions)];
            case 2:
                _a = _k.sent();
                return [3 /*break*/, 5];
            case 3: return [4 /*yield*/, options.resourceScope.release(cleanupOptions)];
            case 4:
                _a = _k.sent();
                _k.label = 5;
            case 5:
                cleanup = _a;
                capture = options.capture, executionFailure = options.executionFailure;
                if (executionFailure === undefined && ((_d = options.signal) === null || _d === void 0 ? void 0 : _d.aborted))
                    executionFailure = (0, ProcessCaptureError_js_1.processCaptureCancelled)();
                observedExit = ((_e = options.observations) === null || _e === void 0 ? void 0 : _e.exit.state) === "available"
                    ? options.observations.exit.value.reason
                    : (_f = options.capture) === null || _f === void 0 ? void 0 : _f.exit.reason;
                return [4 /*yield*/, options.progress.report({
                        phase: "cleanup",
                        counts: options.progressCounts(),
                        terminal: true,
                        disposition: captureProgressDisposition(observedExit, executionFailure),
                        cleanup: cleanup,
                    })];
            case 6:
                _k.sent();
                cleanupFailure = (0, ProcessCaptureLifecycle_js_1.cleanupReportFailure)(cleanup);
                if (capture !== undefined && cleanupFailure === undefined) {
                    settlement = capture.settlement.state === "quiesced"
                        ? __assign(__assign({}, capture.settlement), { cleanup_outcome: "not_required" }) : __assign(__assign({}, capture.settlement), { cleanup_outcome: "cleaned" });
                    completedCapture = __assign(__assign({}, capture), { settlement: settlement, cleanup: {
                            owned_process_group: "verified",
                            temporary_root: "removed",
                        } });
                    try {
                        verifiedCapture = (0, processCaptureParsing_js_1.parseProcessCapture)(completedCapture);
                    }
                    catch (cause) {
                        executionFailure = new ProcessCaptureError_js_1.ProcessCaptureError("process capture validation failed".concat(cause instanceof Error ? ": ".concat(cause.message) : ""), { cause: cause });
                    }
                }
                rootPid = (_h = (_g = options.runtime) === null || _g === void 0 ? void 0 : _g.terminal.pid) !== null && _h !== void 0 ? _h : options.rootPid;
                partialContext = rootPid === undefined
                    ? { scenario: options.scenario }
                    : { scenario: options.scenario, rootPid: rootPid };
                // Cancellation remains authoritative until finalization has settled, even
                // when the workload exited normally before cleanup began.
                if (executionFailure === undefined && ((_j = options.signal) === null || _j === void 0 ? void 0 : _j.aborted))
                    executionFailure = (0, ProcessCaptureError_js_1.processCaptureCancelled)();
                return [2 /*return*/, (0, ProcessCaptureLifecycle_js_1.resolveProcessResult)(cleanupFailure === undefined ? verifiedCapture : capture, executionFailure, cleanup, options.observations, partialContext)];
        }
    });
}); };
var completeCapture = function (options) { return __awaiter(void 0, void 0, void 0, function () {
    var unavailableReason, runtime, scenario, reason, settlement, cause_3, sampling, samplingPartial, after, cause_4, renderedFrames, cause_5, checkpoints, manifest, cause_6;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                unavailableReason = function (stage, cause) {
                    return "".concat(stage, " failed: ").concat(cause instanceof Error ? cause.message : "unknown failure");
                };
                runtime = options.runtime, scenario = options.scenario;
                reason = options.exit.reason;
                if (reason === "cancelled")
                    throw (0, ProcessCaptureError_js_1.processCaptureCancelled)();
                _a.label = 1;
            case 1:
                _a.trys.push([1, 3, , 4]);
                return [4 /*yield*/, (0, ProcessCaptureLifecycle_js_1.observeSettlement)(options.runId, (0, ProcessOwnershipProcessTree_js_1.selectCapturedProcessGroupIds)(runtime.terminal.pid, options.samples), scenario.settle_ms, options.recordEvent, options.hostPlatform, options.signal, options.onLiveProgress)];
            case 2:
                settlement = _a.sent();
                return [3 /*break*/, 4];
            case 3:
                cause_3 = _a.sent();
                options.observationBuffer.settlement = {
                    state: "unavailable",
                    reason: unavailableReason("Process settlement observation", cause_3),
                };
                throw cause_3;
            case 4:
                options.observationBuffer.settlement = {
                    state: "available",
                    value: settlement,
                };
                return [4 /*yield*/, runtime.stopSampler()];
            case 5:
                sampling = _a.sent();
                samplingPartial = sampling.partial;
                return [4 /*yield*/, (0, ProcessCaptureLifecycle_js_1.settleProcessCaptureJournal)(options.eventJournal)];
            case 6:
                _a.sent();
                (0, ProcessScenarioRuntimeValidation_js_1.assertNotCancelled)(options.signal);
                _a.label = 7;
            case 7:
                _a.trys.push([7, 9, , 10]);
                return [4 /*yield*/, options.captureSnapshot(scenario, options.signal, options.before)];
            case 8:
                after = _a.sent();
                return [3 /*break*/, 10];
            case 9:
                cause_4 = _a.sent();
                options.observationBuffer.filesystem_snapshots = __assign(__assign({}, options.observationBuffer.filesystem_snapshots), { after: {
                        state: "unavailable",
                        reason: unavailableReason("Final filesystem snapshot", cause_4),
                    } });
                throw cause_4;
            case 10:
                options.observationBuffer.filesystem_snapshots = __assign(__assign({}, options.observationBuffer.filesystem_snapshots), { after: {
                        state: "available",
                        value: after,
                    } });
                options.recordEvent("filesystem_checkpoints", 1);
                _a.label = 11;
            case 11:
                _a.trys.push([11, 13, , 14]);
                return [4 /*yield*/, runtime.renderer.frames()];
            case 12:
                renderedFrames = _a.sent();
                return [3 /*break*/, 14];
            case 13:
                cause_5 = _a.sent();
                options.observationBuffer.rendered_frames = {
                    state: "unavailable",
                    reason: unavailableReason("Rendered terminal frame collection", cause_5),
                };
                throw cause_5;
            case 14:
                options.observationBuffer.rendered_frames = {
                    state: "available",
                    value: renderedFrames,
                };
                checkpoints = [
                    {
                        name: "before",
                        at_ms: 0,
                        files: options.before.files,
                        effects: [],
                        truncated: options.before.truncated,
                    },
                    {
                        name: "after_settlement",
                        at_ms: Math.max(0, (0, ProcessCaptureClock_js_1.monotonicProcessCaptureClock)() - runtime.started),
                        files: after.files,
                        effects: (0, ProcessFilesystemEffects_js_1.classifyFilesystemEffects)(options.before, after),
                        truncated: after.truncated,
                    },
                ];
                _a.label = 15;
            case 15:
                _a.trys.push([15, 17, , 18]);
                return [4 /*yield*/, (0, ProcessCaptureLifecycle_js_1.createRunManifest)(scenario, runtime.startedAt, new Date(), runtime.executableIdentity, { platform: options.hostPlatform, architecture: process.arch })];
            case 16:
                manifest = _a.sent();
                return [3 /*break*/, 18];
            case 17:
                cause_6 = _a.sent();
                options.observationBuffer.manifest = {
                    state: "unavailable",
                    reason: unavailableReason("Capture manifest creation", cause_6),
                };
                throw cause_6;
            case 18:
                options.observationBuffer.manifest = { state: "available", value: manifest };
                return [2 /*return*/, (0, ProcessCaptureLifecycle_js_1.buildCaptureResult)({
                        frames: options.frames,
                        exit: __assign(__assign({}, options.exit), { reason: reason }),
                        samples: options.samples,
                        before: options.before,
                        after: after,
                        truncationDetails: __assign(__assign({}, runtime.terminalRetention()), { rendered_terminal: runtime.renderer.retention(), filesystem_before: options.before.coverage, filesystem_after: after.coverage, process: sampling.coverage }),
                        scenario: scenario,
                        rootPid: runtime.terminal.pid,
                        samplingPartial: samplingPartial,
                        renderedFrames: renderedFrames,
                        interactions: options.interactions,
                        checkpoints: checkpoints,
                        settlement: settlement,
                        manifest: manifest,
                        eventJournal: options.eventJournal,
                    })];
        }
    });
}); };
var captureProgressDisposition = function (exitReason, executionFailure) {
    if (exitReason === "exited" ||
        exitReason === "timeout" ||
        exitReason === "idle_timeout" ||
        exitReason === "cancelled")
        return exitReason;
    if (executionFailure instanceof ProcessCaptureError_js_1.ProcessCaptureError &&
        executionFailure.reason === "cancelled")
        return "cancelled";
    return "failed";
};
/** Execute one caller-selected scenario and return bounded observations. */
var runProcessScenario = function (scenario_1, signal_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([scenario_1, signal_1], args_1, true), void 0, function (scenario, signal, hostEnvironment, hostPlatform, captureSnapshot, cleanupHost, progress, resourceScope, finalizationHost) {
        var progressTracker, frames, samples, interactions, progressCounts, reportRunning, reportSettling, prepared, cause_7, temporaryRoot, runId, ownershipBaseline, before, journal, eventJournal, recordEvent, observations, runtime, actualRootPid, timers, capture, executionFailure, stopSampler, dispatchedEventIndexes, exit, cause_8, _a, renderCause_1, renderFailure;
        var _b;
        var _c;
        if (hostEnvironment === void 0) { hostEnvironment = process.env; }
        if (hostPlatform === void 0) { hostPlatform = process.platform; }
        if (captureSnapshot === void 0) { captureSnapshot = FilesystemSnapshot_js_1.snapshotRoots; }
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    progressTracker = (0, ProcessCaptureProgress_js_1.createProcessCaptureProgressTracker)(progress);
                    frames = [];
                    samples = [];
                    interactions = [];
                    progressCounts = function () { return ({
                        frames: frames.length,
                        samples: samples.length,
                        interactions: interactions.length,
                    }); };
                    reportRunning = function () {
                        void progressTracker.report({ phase: "running", counts: progressCounts() });
                    };
                    reportSettling = function () {
                        void progressTracker.report({
                            phase: "settling",
                            counts: progressCounts(),
                        });
                    };
                    _d.label = 1;
                case 1:
                    _d.trys.push([1, 4, , 6]);
                    return [4 /*yield*/, progressTracker.report({
                            phase: "prepare",
                            counts: progressCounts(),
                        })];
                case 2:
                    _d.sent();
                    return [4 /*yield*/, (0, ProcessCaptureLifecycle_js_1.prepareProcessCapture)(scenario, signal, captureSnapshot, undefined, resourceScope)];
                case 3:
                    prepared = _d.sent();
                    return [3 /*break*/, 6];
                case 4:
                    cause_7 = _d.sent();
                    progressTracker.closeLive();
                    return [4 /*yield*/, progressTracker.report(__assign({ phase: "cleanup", counts: progressCounts(), terminal: true, disposition: (signal === null || signal === void 0 ? void 0 : signal.aborted) === true ? "cancelled" : "failed" }, (cause_7 instanceof ProcessCaptureError_js_1.ProcessCaptureError &&
                            cause_7.cleanupReport !== undefined
                            ? { cleanup: cause_7.cleanupReport }
                            : {})))];
                case 5:
                    _d.sent();
                    throw cause_7;
                case 6:
                    temporaryRoot = prepared.temporaryRoot, runId = prepared.runId, ownershipBaseline = prepared.ownershipBaseline, before = prepared.before;
                    journal = (0, ProcessCaptureJournal_js_1.createProcessCaptureJournal)();
                    eventJournal = journal.entries, recordEvent = journal.recordEvent;
                    recordEvent("filesystem_checkpoints", 0);
                    observations = (0, ProcessCaptureLifecycle_js_1.createProcessCaptureObservationBuffer)({
                        frames: frames,
                        interactions: interactions,
                        samples: samples,
                        eventJournal: eventJournal,
                        before: before,
                        finalizationEnabled: scenario.finalization_ms > 0,
                    });
                    timers = new Set();
                    stopSampler = function () { return __awaiter(void 0, void 0, void 0, function () { return __generator(this, function (_a) {
                        return [2 /*return*/, ({ partial: false })];
                    }); }); };
                    dispatchedEventIndexes = new Set();
                    _d.label = 7;
                case 7:
                    _d.trys.push([7, 11, , 16]);
                    return [4 /*yield*/, startCaptureRuntime(__assign(__assign(__assign(__assign(__assign({ scenario: scenario, hostEnvironment: hostEnvironment, temporaryRoot: temporaryRoot, runId: runId, ownershipBaseline: ownershipBaseline }, (cleanupHost === undefined ? {} : { cleanupHost: cleanupHost })), (resourceScope === undefined ? {} : { resourceScope: resourceScope })), { observationBuffer: observations, onSpawn: function (pid) {
                                actualRootPid = pid;
                            }, frames: frames, samples: samples, interactions: interactions, timers: timers, dispatchedEventIndexes: dispatchedEventIndexes, recordEvent: recordEvent }), (signal === undefined ? {} : { signal: signal })), (finalizationHost === undefined ? {} : { finalizationHost: finalizationHost })))];
                case 8:
                    runtime = _d.sent();
                    stopSampler = runtime.stopSampler;
                    return [4 /*yield*/, (0, ProcessCaptureLifecycle_js_1.awaitTerminalExit)(__assign({ terminal: runtime.terminal, scenario: scenario, started: runtime.started, lastOutput: runtime.lastOutput, signal: signal, signalTarget: runtime.signalRoot, recordFinalization: function (finalization) {
                                observations.finalization = { state: "available", value: finalization };
                            }, timers: timers, interactions: interactions, dispatchedEventIndexes: dispatchedEventIndexes, recordEvent: recordEvent }, (progress === undefined ? {} : { onLiveProgress: reportRunning })))];
                case 9:
                    exit = _d.sent();
                    if (exit.unobserved === true) {
                        observations.finalization = {
                            state: "available",
                            value: exit.finalization,
                        };
                        observations.exit = {
                            state: "unavailable",
                            reason: "The captured process exit was not observed because the finalization SIGKILL could not be delivered (initiating reason: ".concat(exit.reason, ")."),
                        };
                        if (exit.reason === "cancelled")
                            throw (0, ProcessCaptureError_js_1.processCaptureCancelled)();
                        throw new Error("The captured process exit was not observed because the finalization SIGKILL could not be delivered.");
                    }
                    if (exit.finalization !== undefined)
                        observations.finalization = {
                            state: "available",
                            value: exit.finalization,
                        };
                    observations.exit = {
                        state: "available",
                        value: __assign({ code: exit.reason === "exited" && exit.exitCode >= 0 ? exit.exitCode : null, signal: (_c = exit.signal) !== null && _c !== void 0 ? _c : null, reason: exit.reason }, (exit.finalization === undefined
                            ? {}
                            : { finalization: exit.finalization })),
                    };
                    return [4 /*yield*/, completeCapture(__assign(__assign({ scenario: scenario, hostPlatform: hostPlatform, runtime: runtime, runId: runId, temporaryRoot: temporaryRoot, before: before, frames: frames, samples: samples, interactions: interactions, exit: exit, eventJournal: eventJournal, observationBuffer: observations, recordEvent: recordEvent, captureSnapshot: captureSnapshot }, (signal === undefined ? {} : { signal: signal })), (progress === undefined ? {} : { onLiveProgress: reportSettling })))];
                case 10:
                    capture = _d.sent();
                    return [3 /*break*/, 16];
                case 11:
                    cause_8 = _d.sent();
                    executionFailure = (0, ProcessCaptureError_js_1.normalizeCaptureFailure)(cause_8, signal);
                    if (!(runtime !== undefined &&
                        observations.rendered_frames.state === "unavailable" &&
                        observations.rendered_frames.reason.startsWith("Rendered terminal frames were not collected"))) return [3 /*break*/, 15];
                    _d.label = 12;
                case 12:
                    _d.trys.push([12, 14, , 15]);
                    _a = observations;
                    _b = {
                        state: "available"
                    };
                    return [4 /*yield*/, runtime.renderer.frames()];
                case 13:
                    _a.rendered_frames = (_b.value = _d.sent(),
                        _b);
                    return [3 /*break*/, 15];
                case 14:
                    renderCause_1 = _d.sent();
                    renderFailure = renderCause_1 instanceof Error
                        ? renderCause_1.message
                        : "unknown failure";
                    observations.rendered_frames = {
                        state: "unavailable",
                        reason: "Rendered terminal frame collection failed: ".concat(renderFailure),
                    };
                    return [3 /*break*/, 15];
                case 15: return [3 /*break*/, 16];
                case 16: return [2 /*return*/, finishProcessRun(__assign(__assign(__assign(__assign(__assign(__assign({ runtime: runtime, timers: timers, runId: runId, captureBaseline: ownershipBaseline }, (cleanupHost === undefined ? {} : { cleanupHost: cleanupHost })), { temporaryRoot: temporaryRoot, scenario: scenario, samples: samples, stopSampler: stopSampler, capture: capture, executionFailure: executionFailure, observations: observations }), (actualRootPid === undefined ? {} : { rootPid: actualRootPid })), { progress: progressTracker, progressCounts: progressCounts }), (resourceScope === undefined ? {} : { resourceScope: resourceScope })), (signal === undefined ? {} : { signal: signal })))];
            }
        });
    });
};
/** Execute one scenario through a typed expected-failure channel. */
var captureProcessScenario = function (scenario_1, signal_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([scenario_1, signal_1], args_1, true), void 0, function (scenario, signal, platform, environment, captureSnapshot, cleanupHost, progress, resourceScope, finalizationHost) {
        var ownershipReason, runResourceScope, execute, cause_9, failure, executionFailure, capture;
        if (platform === void 0) { platform = process.platform; }
        if (environment === void 0) { environment = process.env; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    ownershipReason = (0, ProcessCaptureCapability_js_1.processCaptureOwnershipUnavailableReason)(platform);
                    if (ownershipReason !== undefined)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("rea-process", "capture_process_scenario", ownershipReason, { userMessage: ownershipReason }))];
                    runResourceScope = resourceScope !== null && resourceScope !== void 0 ? resourceScope : new ProcessCaptureLifecycle_js_1.ProcessCaptureResourceScope();
                    execute = function () { return __awaiter(void 0, void 0, void 0, function () {
                        var resolvedScenario, capture_1, cause_10, failure, executionFailureReason;
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0:
                                    _a.trys.push([0, 3, , 4]);
                                    (0, ProcessScenarioRuntimeValidation_js_1.assertNotCancelled)(signal);
                                    return [4 /*yield*/, (0, ProcessScenarioRuntimeValidation_js_1.resolveProcessScenarioRuntimePaths)(scenario, environment)];
                                case 1:
                                    resolvedScenario = _a.sent();
                                    return [4 /*yield*/, runProcessScenario(resolvedScenario, signal, environment, platform, captureSnapshot !== null && captureSnapshot !== void 0 ? captureSnapshot : FilesystemSnapshot_js_1.snapshotRoots, cleanupHost, progress, runResourceScope, finalizationHost)];
                                case 2:
                                    capture_1 = _a.sent();
                                    return [2 /*return*/, (0, result_js_1.ok)(capture_1)];
                                case 3:
                                    cause_10 = _a.sent();
                                    failure = (0, ProcessCaptureError_js_1.normalizeCaptureFailure)(cause_10, signal);
                                    executionFailureReason = (0, ProcessCaptureError_js_1.describeProcessCaptureExecutionFailure)(cause_10);
                                    return [2 /*return*/, (0, result_js_1.err)(failure instanceof analysisErrorBase_js_1.AnalysisError
                                            ? failure
                                            : new ProcessCaptureError_js_1.ProcessCaptureError("process capture failed", __assign({ cause: cause_10 }, (executionFailureReason === undefined
                                                ? {}
                                                : { executionFailure: executionFailureReason }))))];
                                case 4: return [2 /*return*/];
                            }
                        });
                    }); };
                    if (!(resourceScope !== undefined)) return [3 /*break*/, 4];
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, resourceScope.run(execute)];
                case 2: return [2 /*return*/, _a.sent()];
                case 3:
                    cause_9 = _a.sent();
                    failure = (0, ProcessCaptureError_js_1.normalizeCaptureFailure)(cause_9, signal);
                    executionFailure = (0, ProcessCaptureError_js_1.describeProcessCaptureExecutionFailure)(cause_9);
                    return [2 /*return*/, (0, result_js_1.err)(failure instanceof analysisErrorBase_js_1.AnalysisError
                            ? failure
                            : new ProcessCaptureError_js_1.ProcessCaptureError("process capture lifecycle failed", __assign({ cause: cause_9, reason: "cleanup_incomplete", cleanup: {
                                    reason: "process capture lifecycle failed",
                                    resources: ["process_capture_lifecycle"],
                                } }, (executionFailure === undefined ? {} : { executionFailure: executionFailure }))))];
                case 4: return [4 /*yield*/, runResourceScope.run(execute)];
                case 5:
                    capture = _a.sent();
                    return [4 /*yield*/, runResourceScope.close().catch(function () { return undefined; })];
                case 6:
                    _a.sent();
                    return [2 /*return*/, capture];
            }
        });
    });
};
exports.captureProcessScenario = captureProcessScenario;
