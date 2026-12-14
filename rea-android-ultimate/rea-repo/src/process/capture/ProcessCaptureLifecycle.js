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
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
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
var _ProcessCaptureResourceOwner_instances, _ProcessCaptureResourceOwner_host, _ProcessCaptureResourceOwner_terminalRenderer, _ProcessCaptureResourceOwner_ownedProcessGroup, _ProcessCaptureResourceOwner_temporaryRoot, _ProcessCaptureResourceOwner_releaseRenderer, _ProcessCaptureResourceOwner_releaseOwnedProcessGroup, _ProcessCaptureResourceOwner_releaseTemporaryRoot, _ProcessCaptureResourceScope_instances, _ProcessCaptureResourceScope_pending, _ProcessCaptureResourceScope_active, _ProcessCaptureResourceScope_draining, _ProcessCaptureResourceScope_closed, _ProcessCaptureResourceScope_drainAndRetry;
Object.defineProperty(exports, "__esModule", { value: true });
exports.prepareProcessCapture = exports.resolveProcessResult = exports.captureTerminalFrames = exports.cleanupReportFailure = exports.ProcessCaptureResourceScope = exports.releaseProcessResources = exports.awaitTerminalExit = exports.describeUnverifiedCause = exports.observeSettlement = exports.createRunManifest = exports.observeLaunchedExecutable = exports.observeSelectedExecutable = exports.buildCaptureResult = exports.settleProcessCaptureJournal = exports.createProcessCaptureObservationBuffer = void 0;
var node_crypto_1 = require("node:crypto");
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var node_os_1 = require("node:os");
var node_path_1 = require("node:path");
var promises_2 = require("node:timers/promises");
var processScenario_js_1 = require("../../domain/process/processScenario.js");
var processCaptureParsing_js_1 = require("../../domain/process/processCaptureParsing.js");
var identity_js_1 = require("../../identity.js");
var FilesystemSnapshot_js_1 = require("./FilesystemSnapshot.js");
var ProcessFilesystemEffects_js_1 = require("./ProcessFilesystemEffects.js");
var ProcessOwnership_js_1 = require("../ProcessOwnership.js");
var ProcessOwnershipObservation_js_1 = require("../ProcessOwnershipObservation.js");
var ProcessCaptureError_js_1 = require("./ProcessCaptureError.js");
var ProcessScenarioRuntimeValidation_js_1 = require("./ProcessScenarioRuntimeValidation.js");
var ProcessNormalization_js_1 = require("./ProcessNormalization.js");
var processEvidenceProvider_js_1 = require("../../domain/process/processEvidenceProvider.js");
var processCaptureCoverage_js_1 = require("../../domain/process/processCaptureCoverage.js");
var ProcessTimer_js_1 = require("./ProcessTimer.js");
var ProcessCaptureClock_js_1 = require("./ProcessCaptureClock.js");
var processCapture_js_1 = require("../../domain/process/processCapture.js");
/** Seed explicit observation availability before capture completion begins. */
var createProcessCaptureObservationBuffer = function (options) { return (__assign(__assign({ target_pid: {
        state: "unavailable",
        reason: "No PTY process was spawned before the run failed.",
    }, frames: { state: "available", value: options.frames }, rendered_frames: {
        state: "unavailable",
        reason: "Rendered terminal frames were not collected before capture completion finished.",
    }, interaction_events: { state: "available", value: options.interactions }, exit: {
        state: "unavailable",
        reason: "Terminal exit was not observed before the run failed.",
    } }, (options.finalizationEnabled === true
    ? {
        finalization: {
            state: "unavailable",
            reason: "Finalization was not observed before capture completion finished.",
        },
    }
    : {})), { settlement: {
        state: "unavailable",
        reason: "Process settlement was not observed before capture completion finished.",
    }, process_samples: { state: "available", value: options.samples }, filesystem_snapshots: {
        before: {
            state: "available",
            value: options.before,
        },
        after: {
            state: "unavailable",
            reason: "Final filesystem snapshot was not collected before capture completion finished.",
        },
    }, event_journal: { state: "available", value: options.eventJournal }, manifest: {
        state: "unavailable",
        reason: "Capture manifest was not produced before capture completion finished.",
    } })); };
exports.createProcessCaptureObservationBuffer = createProcessCaptureObservationBuffer;
var normalizePartialProcessObservations = function (observations, context) {
    var targetPid = observations.target_pid;
    var target_pid = targetPid.state === "available" && context.rootPid !== undefined
        ? {
            state: "available",
            value: context.scenario.normalization.pids ? 1 : context.rootPid,
        }
        : targetPid;
    var samples = observations.process_samples;
    var process_samples = samples.state === "available" && context.rootPid !== undefined
        ? {
            state: "available",
            value: (0, ProcessNormalization_js_1.normalizeProcessSamples)(samples.value, context.scenario, context.rootPid),
        }
        : samples;
    return __assign(__assign({}, observations), { target_pid: target_pid, process_samples: process_samples });
};
/** Wait for trailing PTY callbacks before the capture becomes immutable. */
var settleProcessCaptureJournal = function (journal_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([journal_1], args_1, true), void 0, function (journal, quietMs, maxWaitMs) {
        var deadline, observed, lastChangeAt;
        if (quietMs === void 0) { quietMs = 25; }
        if (maxWaitMs === void 0) { maxWaitMs = 500; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    deadline = (0, ProcessCaptureClock_js_1.monotonicProcessCaptureClock)() + maxWaitMs;
                    observed = journal.length;
                    lastChangeAt = (0, ProcessCaptureClock_js_1.monotonicProcessCaptureClock)();
                    _a.label = 1;
                case 1:
                    if (!((0, ProcessCaptureClock_js_1.monotonicProcessCaptureClock)() < deadline)) return [3 /*break*/, 4];
                    return [4 /*yield*/, new Promise(function (resolve) { return setTimeout(resolve, 4); })];
                case 2:
                    _a.sent();
                    // A stalled event loop can leave timer and poll callbacks that were already
                    // due queued behind this wake-up. Drain them before judging silence so a
                    // trailing observation is not dropped by an early settle.
                    return [4 /*yield*/, (0, promises_2.setImmediate)()];
                case 3:
                    // A stalled event loop can leave timer and poll callbacks that were already
                    // due queued behind this wake-up. Drain them before judging silence so a
                    // trailing observation is not dropped by an early settle.
                    _a.sent();
                    if (journal.length !== observed) {
                        observed = journal.length;
                        lastChangeAt = (0, ProcessCaptureClock_js_1.monotonicProcessCaptureClock)();
                    }
                    else if ((0, ProcessCaptureClock_js_1.monotonicProcessCaptureClock)() - lastChangeAt >= quietMs)
                        return [2 /*return*/];
                    return [3 /*break*/, 1];
                case 4: return [2 /*return*/];
            }
        });
    });
};
exports.settleProcessCaptureJournal = settleProcessCaptureJournal;
var buildCaptureResult = function (options) {
    var _a;
    var hasSensitiveScriptedInput = options.scenario.events.some(function (event) { return event.type === "input" && event.sensitive; });
    var sensitiveInputUnknown = "Sensitive scripted input values are redacted from process capture Evidence.";
    var filesystemObservationUnknown = "No filesystem observation paths were selected; filesystem effects remain unknown.";
    var hasFilesystemObservations = options.scenario.filesystem_observation_paths.length > 0;
    var filesystemEffects = (0, ProcessFilesystemEffects_js_1.classifyFilesystemEffects)(options.before, options.after);
    var filesystemUnknowns = __spreadArray([], new Set(filesystemEffects.flatMap(function (effect) {
        return effect.status === "unknown" ? [effect.reason] : [];
    })), true);
    return {
        manifest: options.manifest,
        normalization: options.scenario.normalization,
        frames: options.frames,
        rendered_frames: options.renderedFrames,
        interaction_events: options.interactions,
        exit: __assign({ code: options.exit.reason === "exited" && options.exit.exitCode >= 0
                ? options.exit.exitCode
                : null, signal: (_a = options.exit.signal) !== null && _a !== void 0 ? _a : null, reason: options.exit.reason }, (options.exit.finalization === undefined
            ? {}
            : { finalization: options.exit.finalization })),
        settlement: options.settlement,
        process_samples: (0, ProcessNormalization_js_1.normalizeProcessSamples)(options.samples, options.scenario, options.rootPid),
        filesystem_checkpoints: options.checkpoints,
        event_journal: options.eventJournal,
        files_before: options.before.files,
        files_after: options.after.files,
        filesystem_effects: filesystemEffects,
        truncated: (0, processCaptureCoverage_js_1.hasCaptureTruncation)(options.truncationDetails),
        truncation_details: options.truncationDetails,
        limitations: __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([
            "The executable digest is a prelaunch file sample; matching path metadata immediately after spawn does not prove an atomic operating-system image binding."
        ], (Date.parse(options.manifest.completed_at) <
            Date.parse(options.manifest.started_at)
            ? [
                "Wall-clock completion time precedes start time; elapsed capture timing is recorded separately and remains monotonic.",
            ]
            : []), true), [
            "Process trees are sampled and may omit short-lived descendants."
        ], false), (options.samplingPartial
            ? ["Process-tree sampling ended with an incomplete observation."]
            : []), true), [
            "Filesystem observations are before/after snapshots, not syscall traces.",
            "Inherited host environment variables are not recorded and may affect results."
        ], false), (!hasFilesystemObservations ? [filesystemObservationUnknown] : []), true), filesystemUnknowns, true), captureCoverageUnknowns(options.truncationDetails).map(function (_a) {
            var reason = _a.reason;
            return reason;
        }), true), (hasSensitiveScriptedInput ? [sensitiveInputUnknown] : []), true),
        residual_unknowns: __spreadArray(__spreadArray(__spreadArray(__spreadArray([
            {
                scope: "process",
                reason: "Process trees are sampled and may omit short-lived descendants.",
            },
            {
                scope: "process",
                reason: "The executable digest is a prelaunch file sample; operating-system image binding is not atomically observed.",
            },
            {
                scope: "environment",
                reason: "Inherited host environment variables are not recorded.",
            },
            {
                scope: "network",
                reason: "Network activity is not observed by this capture.",
            }
        ], (!hasFilesystemObservations
            ? [
                {
                    scope: "filesystem",
                    reason: filesystemObservationUnknown,
                },
            ]
            : []), true), filesystemUnknowns.map(function (reason) { return ({
            scope: "filesystem",
            reason: reason,
        }); }), true), (hasSensitiveScriptedInput
            ? [{ scope: "interaction", reason: sensitiveInputUnknown }]
            : []), true), captureCoverageUnknowns(options.truncationDetails).filter(function (_a) {
            var scope = _a.scope;
            return scope !== "terminal";
        }), true),
    };
};
exports.buildCaptureResult = buildCaptureResult;
var captureCoverageUnknowns = function (details) {
    var _a, _b, _c;
    var unknowns = [];
    if (details.raw_terminal.observed_frames > details.raw_terminal.retained_frames)
        unknowns.push({
            scope: "terminal",
            reason: ((_b = (_a = details.normalized_terminal) === null || _a === void 0 ? void 0 : _a.omitted_frames) !== null && _b !== void 0 ? _b : 0) > 0
                ? "Raw PTY chunks were omitted because original input exceeded output_bytes or an ordered normalization stage exceeded its remaining bound; final normalized sizes for the latter omissions are unknown. Rendered states also lack those inputs. See raw_terminal and normalized_terminal retention details, including the normalized omission count."
                : "Raw PTY chunks exceeded output_bytes and were omitted; rendered states also lack those inputs. See truncation_details.raw_terminal.",
        });
    if (details.rendered_terminal.observed_frames >
        details.rendered_terminal.retained_frames)
        unknowns.push({
            scope: "terminal",
            reason: ((_c = details.rendered_terminal.unknown_size_frames) !== null && _c !== void 0 ? _c : 0) > 0
                ? "Rendered frames were omitted because a normalization stage exceeded the remaining output_bytes budget; final rendered byte totals are unknown for those frames. See truncation_details.rendered_terminal."
                : "Cumulative rendered state and visible-line bytes exceeded output_bytes; whole rendered frames were omitted. Raw PTY coverage is reported separately. See truncation_details.rendered_terminal.",
        });
    for (var _i = 0, _d = [
        ["before", details.filesystem_before],
        ["after_settlement", details.filesystem_after],
    ]; _i < _d.length; _i++) {
        var _e = _d[_i], name_1 = _e[0], coverage = _e[1];
        if (coverage.enumeration_truncated)
            unknowns.push({
                scope: "filesystem",
                reason: "Filesystem ".concat(name_1, " path enumeration was incomplete: ").concat(coverage.enumeration_reasons.join(", "), ". See truncation_details."),
            });
        if (coverage.hash_omissions.length > 0)
            unknowns.push({
                scope: "filesystem",
                reason: "Filesystem ".concat(name_1, " omitted ").concat(String(coverage.hash_omissions.length), " whole-file digests; per-path reasons and remaining file_bytes budget are in truncation_details."),
            });
    }
    if (details.process.sampling_partial)
        unknowns.push({
            scope: "process",
            reason: "Process sampling stopped with incomplete observations; sample_limit is reported in truncation_details.process.",
        });
    return unknowns;
};
var identityFromStats = function (stats) { return ({
    dev: stats.dev,
    ino: stats.ino,
    mode: stats.mode,
    size: stats.size,
    mtimeNs: stats.mtimeNs,
    ctimeNs: stats.ctimeNs,
}); };
var sameExecutableIdentity = function (left, right) {
    return left.dev === right.dev &&
        left.ino === right.ino &&
        left.mode === right.mode &&
        left.size === right.size &&
        left.mtimeNs === right.mtimeNs &&
        left.ctimeNs === right.ctimeNs;
};
var filesystemFailure = function (cause) {
    if (!(cause instanceof Error) || !("code" in cause) || !("syscall" in cause))
        return undefined;
    return "Executable file observation failed: ".concat(cause.message);
};
var selectedExecutableFileSystem = {
    open: promises_1.open,
    stat: function (path) { return (0, promises_1.stat)(path, { bigint: true }); },
};
/** Sample the selected file without launching it; retain cancellation and file identity. */
var observeSelectedExecutable = function (path_1, signal_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([path_1, signal_1], args_1, true), void 0, function (path, signal, fileSystem) {
        var handle, openedStats, openedIdentity, selectedPathIdentity, _a, hash, _b, _c, _d, chunk, e_1_1, finalIdentity, _e, cause_1, reason;
        var _f, e_1, _g, _h;
        if (fileSystem === void 0) { fileSystem = selectedExecutableFileSystem; }
        return __generator(this, function (_j) {
            switch (_j.label) {
                case 0:
                    (0, ProcessScenarioRuntimeValidation_js_1.assertNotCancelled)(signal);
                    _j.label = 1;
                case 1:
                    _j.trys.push([1, 18, 19, 21]);
                    return [4 /*yield*/, fileSystem.open(path, node_fs_1.constants.O_RDONLY | node_fs_1.constants.O_NONBLOCK)];
                case 2:
                    handle = _j.sent();
                    return [4 /*yield*/, handle.stat({ bigint: true })];
                case 3:
                    openedStats = _j.sent();
                    if (!openedStats.isFile())
                        return [2 /*return*/, {
                                sha256: null,
                                identity: null,
                                reason: "Selected executable is not a regular file.",
                            }];
                    openedIdentity = identityFromStats(openedStats);
                    _a = identityFromStats;
                    return [4 /*yield*/, fileSystem.stat(path)];
                case 4:
                    selectedPathIdentity = _a.apply(void 0, [_j.sent()]);
                    if (!sameExecutableIdentity(openedIdentity, selectedPathIdentity))
                        return [2 /*return*/, {
                                sha256: null,
                                identity: null,
                                reason: "Selected executable path changed while it was being opened.",
                            }];
                    // IO above can settle after cancellation. Do not construct a stream with an
                    // already-aborted signal: Node can emit a second, unhandled AbortError.
                    (0, ProcessScenarioRuntimeValidation_js_1.assertNotCancelled)(signal);
                    hash = (0, node_crypto_1.createHash)("sha256");
                    _j.label = 5;
                case 5:
                    _j.trys.push([5, 10, 11, 16]);
                    _b = true, _c = __asyncValues(handle.createReadStream({
                        autoClose: false,
                        signal: signal,
                    }));
                    _j.label = 6;
                case 6: return [4 /*yield*/, _c.next()];
                case 7:
                    if (!(_d = _j.sent(), _f = _d.done, !_f)) return [3 /*break*/, 9];
                    _h = _d.value;
                    _b = false;
                    chunk = _h;
                    (0, ProcessScenarioRuntimeValidation_js_1.assertNotCancelled)(signal);
                    hash.update(chunk);
                    _j.label = 8;
                case 8:
                    _b = true;
                    return [3 /*break*/, 6];
                case 9: return [3 /*break*/, 16];
                case 10:
                    e_1_1 = _j.sent();
                    e_1 = { error: e_1_1 };
                    return [3 /*break*/, 16];
                case 11:
                    _j.trys.push([11, , 14, 15]);
                    if (!(!_b && !_f && (_g = _c.return))) return [3 /*break*/, 13];
                    return [4 /*yield*/, _g.call(_c)];
                case 12:
                    _j.sent();
                    _j.label = 13;
                case 13: return [3 /*break*/, 15];
                case 14:
                    if (e_1) throw e_1.error;
                    return [7 /*endfinally*/];
                case 15: return [7 /*endfinally*/];
                case 16:
                    (0, ProcessScenarioRuntimeValidation_js_1.assertNotCancelled)(signal);
                    _e = identityFromStats;
                    return [4 /*yield*/, handle.stat({ bigint: true })];
                case 17:
                    finalIdentity = _e.apply(void 0, [_j.sent()]);
                    if (!sameExecutableIdentity(openedIdentity, finalIdentity))
                        return [2 /*return*/, {
                                sha256: null,
                                identity: null,
                                reason: "Selected executable changed while its contents were sampled.",
                            }];
                    return [2 /*return*/, {
                            sha256: hash.digest("hex"),
                            identity: openedIdentity,
                            reason: null,
                        }];
                case 18:
                    cause_1 = _j.sent();
                    (0, ProcessScenarioRuntimeValidation_js_1.assertNotCancelled)(signal);
                    reason = filesystemFailure(cause_1);
                    if (reason !== undefined)
                        return [2 /*return*/, { sha256: null, identity: null, reason: reason }];
                    throw cause_1;
                case 19: return [4 /*yield*/, (handle === null || handle === void 0 ? void 0 : handle.close())];
                case 20:
                    _j.sent();
                    return [7 /*endfinally*/];
                case 21: return [2 /*return*/];
            }
        });
    });
};
exports.observeSelectedExecutable = observeSelectedExecutable;
/** Compare the selected file metadata with the path immediately after PTY spawn. */
var observeLaunchedExecutable = function (path, selected) {
    var _a;
    if (selected.identity === null || selected.sha256 === null)
        return {
            selectedSha256: selected.sha256,
            sha256: null,
            state: "unknown",
            reason: (_a = selected.reason) !== null && _a !== void 0 ? _a : "Selected executable identity is unavailable.",
        };
    try {
        var currentStats = (0, node_fs_1.statSync)(path, { bigint: true });
        var currentIdentity = identityFromStats(currentStats);
        if (currentStats.isFile() &&
            sameExecutableIdentity(selected.identity, currentIdentity))
            return {
                selectedSha256: selected.sha256,
                sha256: selected.sha256,
                state: "path_metadata_unchanged",
                reason: null,
            };
        return {
            selectedSha256: selected.sha256,
            sha256: null,
            state: "unknown",
            reason: "Executable path metadata changed between sampling and spawn.",
        };
    }
    catch (cause) {
        var reason = filesystemFailure(cause);
        if (reason !== undefined)
            return {
                selectedSha256: selected.sha256,
                sha256: null,
                state: "unknown",
                reason: reason,
            };
        throw cause;
    }
};
exports.observeLaunchedExecutable = observeLaunchedExecutable;
var createRunManifest = function (scenario_1, startedAt_1, completedAt_1, executable_1) {
    var args_1 = [];
    for (var _i = 4; _i < arguments.length; _i++) {
        args_1[_i - 4] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([scenario_1, startedAt_1, completedAt_1, executable_1], args_1, true), void 0, function (scenario, startedAt, completedAt, executable, host) {
        var scenarioCommitment, comparisonContract;
        var _a;
        if (host === void 0) { host = {
            platform: process.platform,
            architecture: process.arch,
        }; }
        return __generator(this, function (_b) {
            scenarioCommitment = (0, processScenario_js_1.processScenarioCommitment)(scenario, (_a = executable.selectedSha256) !== null && _a !== void 0 ? _a : undefined);
            comparisonContract = (0, processScenario_js_1.processComparisonContract)(scenario);
            return [2 /*return*/, {
                    rea_version: identity_js_1.PRODUCT_IDENTITY.packageVersion,
                    provider_version: processEvidenceProvider_js_1.PROCESS_PROVIDER.version,
                    platform: host.platform,
                    architecture: host.architecture,
                    pty_backend: "node-pty",
                    started_at: startedAt.toISOString(),
                    completed_at: completedAt.toISOString(),
                    scenario: scenarioCommitment,
                    comparison_contract: comparisonContract,
                    full_scenario_sha256: (0, processScenario_js_1.digestProcessCommitment)(scenarioCommitment),
                    comparison_contract_sha256: (0, processScenario_js_1.digestProcessCommitment)(comparisonContract),
                    selected_executable_sha256: executable.selectedSha256,
                    executable_sha256: executable.sha256,
                    executable_identity: {
                        state: executable.state,
                        reason: executable.reason,
                    },
                    normalization_sha256: (0, processScenario_js_1.digestProcessCommitment)(scenario.normalization),
                }];
        });
    });
};
exports.createRunManifest = createRunManifest;
var observeSettlement = function (runId_1, processGroupIds_1, settleMs_1) {
    var args_1 = [];
    for (var _i = 3; _i < arguments.length; _i++) {
        args_1[_i - 3] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([runId_1, processGroupIds_1, settleMs_1], args_1, true), void 0, function (runId, processGroupIds, settleMs, recordEvent, platform, signal, onLiveProgress) {
        var started, consecutiveEmpty, sawLive, deadlineReached, observations;
        if (recordEvent === void 0) { recordEvent = function () { return undefined; }; }
        if (platform === void 0) { platform = process.platform; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    (0, ProcessScenarioRuntimeValidation_js_1.assertNotCancelled)(signal);
                    onLiveProgress === null || onLiveProgress === void 0 ? void 0 : onLiveProgress();
                    if (platform === "win32") {
                        recordEvent("lifecycle", 1);
                        return [2 /*return*/, { state: "unverifiable", elapsed_ms: 0 }];
                    }
                    started = (0, ProcessCaptureClock_js_1.monotonicProcessCaptureClock)();
                    consecutiveEmpty = 0;
                    sawLive = false;
                    deadlineReached = false;
                    _a.label = 1;
                case 1:
                    if (!!deadlineReached) return [3 /*break*/, 4];
                    onLiveProgress === null || onLiveProgress === void 0 ? void 0 : onLiveProgress();
                    (0, ProcessScenarioRuntimeValidation_js_1.assertNotCancelled)(signal);
                    return [4 /*yield*/, (0, ProcessOwnershipObservation_js_1.observeOwnedProcessGroups)(runId, processGroupIds, undefined, signal)];
                case 2:
                    observations = _a.sent();
                    (0, ProcessScenarioRuntimeValidation_js_1.assertNotCancelled)(signal);
                    if (__spreadArray([], observations.values(), true).some(function (_a) {
                        var state = _a.state;
                        return state === "unverifiable";
                    })) {
                        recordEvent("lifecycle", 1);
                        return [2 /*return*/, {
                                state: "unverifiable",
                                elapsed_ms: (0, ProcessCaptureClock_js_1.monotonicProcessCaptureClock)() - started,
                            }];
                    }
                    if (__spreadArray([], observations.values(), true).every(function (_a) {
                        var state = _a.state;
                        return state === "empty";
                    })) {
                        consecutiveEmpty += 1;
                        if (consecutiveEmpty >= 2) {
                            recordEvent("lifecycle", 1);
                            return [2 /*return*/, {
                                    state: "quiesced",
                                    elapsed_ms: (0, ProcessCaptureClock_js_1.monotonicProcessCaptureClock)() - started,
                                }];
                        }
                    }
                    else {
                        consecutiveEmpty = 0;
                        sawLive = true;
                    }
                    deadlineReached = (0, ProcessCaptureClock_js_1.monotonicProcessCaptureClock)() - started >= settleMs;
                    if (deadlineReached)
                        return [3 /*break*/, 4];
                    return [4 /*yield*/, (0, promises_2.setTimeout)(50, undefined, { signal: signal })];
                case 3:
                    _a.sent();
                    return [3 /*break*/, 1];
                case 4:
                    recordEvent("lifecycle", 1);
                    // A lone empty observation proves neither liveness nor quiescence; only an
                    // observed live member justifies alive_at_deadline.
                    return [2 /*return*/, sawLive
                            ? {
                                state: "alive_at_deadline",
                                elapsed_ms: (0, ProcessCaptureClock_js_1.monotonicProcessCaptureClock)() - started,
                            }
                            : {
                                state: "unverifiable",
                                elapsed_ms: (0, ProcessCaptureClock_js_1.monotonicProcessCaptureClock)() - started,
                            }];
            }
        });
    });
};
exports.observeSettlement = observeSettlement;
/** Name why an attempt is unverified; a blank message never reaches the capture schema. */
var describeUnverifiedCause = function (cause, fallback) {
    var message = cause instanceof Error ? cause.message : String(cause);
    return message.trim() === "" ? fallback : message;
};
exports.describeUnverifiedCause = describeUnverifiedCause;
/**
 * Wait for the captured terminal to exit and report how it ended.
 *
 * A timeout or idle deadline kills the root at once when `finalization_ms` is
 * 0. With a positive interval it sends SIGTERM through `signalTarget`, keeps
 * observing, and sends SIGKILL once if the interval ends first; cancellation
 * during the interval sends that SIGKILL at once. Every attempt is recorded
 * with its delivery result before the delivery is awaited, and each wait is
 * bounded by the cleanup verification grace. If the SIGKILL cannot be
 * delivered the wait ends with `unobserved: true` and no invented exit, so the
 * caller can keep its observations and release the run through cleanup.
 */
var awaitTerminalExit = function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
    var terminal = _b.terminal, scenario = _b.scenario, started = _b.started, lastOutput = _b.lastOutput, signal = _b.signal, signalTarget = _b.signalTarget, recordFinalization = _b.recordFinalization, timers = _b.timers, interactions = _b.interactions, dispatchedEventIndexes = _b.dispatchedEventIndexes, recordEvent = _b.recordEvent, onLiveProgress = _b.onLiveProgress;
    return __generator(this, function (_c) {
        return [2 /*return*/, new Promise(function (resolveExit) {
                // The kill caused by a deadline is observed later as an ordinary PTY exit.
                // Keep the initiating lifecycle reason so comparisons distinguish a target
                // exit from harness-owned timeout, idle-timeout, and cancellation cleanup.
                var reason = "exited";
                onLiveProgress === null || onLiveProgress === void 0 ? void 0 : onLiveProgress();
                // A deadline with a finalization interval sends SIGTERM first and keeps
                // observing; SIGKILL follows only when the interval elapses or the request
                // is cancelled. Both go through the identity-checked signaller.
                // The interval is measured on the monotonic clock so a wall-clock change
                // cannot shorten it or produce a negative elapsed time.
                var finalizationStartedAt;
                var escalationSent = false;
                var settled = false;
                var exitObserved = false;
                var finalizationSignals = [];
                var pendingDeliveries = [];
                var snapshot = function (elapsed, exitCode) {
                    if (exitCode === void 0) { exitCode = null; }
                    return ({
                        requested_ms: scenario.finalization_ms,
                        elapsed_ms: elapsed,
                        exit_code: exitCode,
                        signals: finalizationSignals.map(function (attempt) { return (__assign({}, attempt)); }),
                    });
                };
                var unobservedExit = function () {
                    if (settled || exitObserved || finalizationStartedAt === undefined)
                        return;
                    settled = true;
                    for (var _i = 0, timers_1 = timers; _i < timers_1.length; _i++) {
                        var timer = timers_1[_i];
                        timer.cancel();
                    }
                    timers.clear();
                    resolveExit({
                        unobserved: true,
                        reason: reason === "exited" ? "timeout" : reason,
                        finalization: snapshot(null),
                    });
                };
                // An attempt is recorded before its delivery is awaited, so a hung or
                // failed delivery still leaves the attempt in the observations.
                var attempt = function (finalizationSignal) {
                    if (finalizationStartedAt === undefined)
                        return;
                    var record = {
                        signal: finalizationSignal,
                        sent_at_ms: Math.max(0, (0, ProcessCaptureClock_js_1.monotonicProcessCaptureClock)() - finalizationStartedAt),
                        delivery: "unverified",
                        reason: "delivery had not settled when the record was published",
                    };
                    finalizationSignals.push(record);
                    recordFinalization(snapshot(null));
                    var deliveryBound = new AbortController();
                    // The wait is bounded by the cleanup verification grace: a delivery that
                    // never settles is recorded as unverified instead of holding the capture.
                    pendingDeliveries.push(Promise.race([
                        signalTarget(finalizationSignal),
                        (0, promises_2.setTimeout)(PROCESS_CLEANUP_VERIFICATION_GRACE_MS, {
                            delivery: "unverified",
                            reason: "delivery did not settle within ".concat(String(PROCESS_CLEANUP_VERIFICATION_GRACE_MS), " ms"),
                        }, {
                            ref: false,
                            signal: deliveryBound.signal,
                        }).catch(function () { return ({
                            delivery: "unverified",
                            reason: "delivery wait was interrupted",
                        }); }),
                    ])
                        .finally(function () {
                        deliveryBound.abort();
                    })
                        .then(function (_a) {
                        var delivery = _a.delivery, deliveryReason = _a.reason;
                        record.delivery = delivery;
                        if (deliveryReason !== undefined)
                            record.reason = deliveryReason;
                        else
                            delete record.reason;
                    }, function (cause) {
                        record.delivery = "unverified";
                        record.reason = (0, exports.describeUnverifiedCause)(cause, "signal delivery failed without a message");
                    })
                        .then(function () {
                        recordFinalization(snapshot(null));
                        // A kill that cannot reach the root leaves no exit to wait for.
                        if (finalizationSignal === "SIGKILL" &&
                            record.delivery !== "signaled" &&
                            record.delivery !== "gone")
                            unobservedExit();
                    }));
                };
                var forceKill = function () {
                    if (finalizationStartedAt !== undefined) {
                        if (escalationSent)
                            return;
                        escalationSent = true;
                        attempt("SIGKILL");
                        return;
                    }
                    terminal.kill("SIGKILL");
                };
                var terminateAtDeadline = function () {
                    if (scenario.finalization_ms === 0) {
                        terminal.kill("SIGKILL");
                        return;
                    }
                    finalizationStartedAt = (0, ProcessCaptureClock_js_1.monotonicProcessCaptureClock)();
                    attempt("SIGTERM");
                };
                terminal.onExit(function (exit) {
                    if (settled)
                        return;
                    exitObserved = true;
                    // Measures when the exit was observed, not when the operating system
                    // ended the process; the PTY layer can deliver the notification late.
                    var finalizationElapsedMs = finalizationStartedAt === undefined
                        ? undefined
                        : Math.max(0, (0, ProcessCaptureClock_js_1.monotonicProcessCaptureClock)() - finalizationStartedAt);
                    recordEvent("lifecycle", 0);
                    for (var _i = 0, _a = scenario.events.entries(); _i < _a.length; _i++) {
                        var _b = _a[_i], eventIndex = _b[0], event_1 = _b[1];
                        if (dispatchedEventIndexes.has(eventIndex))
                            continue;
                        var sequence = interactions.length;
                        interactions.push({
                            sequence: sequence,
                            scheduled_at_ms: event_1.at_ms,
                            dispatched_at_ms: Math.max(0, (0, ProcessCaptureClock_js_1.monotonicProcessCaptureClock)() - started),
                            type: event_1.type,
                            data: event_1.type === "input"
                                ? "<not-dispatched>"
                                : event_1.type === "resize"
                                    ? "".concat(String(event_1.columns), "x").concat(String(event_1.rows))
                                    : event_1.signal,
                            outcome: "target_exited",
                        });
                        recordEvent("interaction_events", sequence);
                    }
                    for (var _c = 0, timers_2 = timers; _c < timers_2.length; _c++) {
                        var timer = timers_2[_c];
                        timer.cancel();
                    }
                    timers.clear();
                    var finish = function () {
                        var _a;
                        if (settled)
                            return;
                        settled = true;
                        resolveExit(__assign(__assign(__assign({}, exit), { reason: reason }), (finalizationElapsedMs === undefined
                            ? {}
                            : {
                                finalization: snapshot(finalizationElapsedMs, exit.exitCode >= 0 && ((_a = exit.signal) !== null && _a !== void 0 ? _a : 0) === 0
                                    ? exit.exitCode
                                    : null),
                            })));
                    };
                    if (pendingDeliveries.length === 0) {
                        finish();
                        return;
                    }
                    // A delivery that never settles must not hold back an observed exit;
                    // its attempt stays recorded as unverified.
                    var grace = new AbortController();
                    void Promise.race([
                        Promise.allSettled(pendingDeliveries),
                        (0, promises_2.setTimeout)(PROCESS_CLEANUP_VERIFICATION_GRACE_MS, undefined, {
                            ref: false,
                            signal: grace.signal,
                        }).catch(function () { return undefined; }),
                    ])
                        .finally(function () {
                        grace.abort();
                    })
                        .then(finish);
                });
                var timeout = (0, ProcessTimer_js_1.scheduleProcessInterval)(function () {
                    onLiveProgress === null || onLiveProgress === void 0 ? void 0 : onLiveProgress();
                    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true) {
                        reason = "cancelled";
                        forceKill();
                    }
                    else if (finalizationStartedAt !== undefined) {
                        if ((0, ProcessCaptureClock_js_1.monotonicProcessCaptureClock)() - finalizationStartedAt >=
                            scenario.finalization_ms)
                            forceKill();
                    }
                    else if ((0, ProcessCaptureClock_js_1.monotonicProcessCaptureClock)() - started >=
                        scenario.timeout_ms) {
                        reason = "timeout";
                        terminateAtDeadline();
                    }
                    else if ((0, ProcessCaptureClock_js_1.monotonicProcessCaptureClock)() - lastOutput() >=
                        scenario.idle_timeout_ms) {
                        reason = "idle_timeout";
                        terminateAtDeadline();
                    }
                }, 20);
                timers.add(timeout);
            })];
    });
}); };
exports.awaitTerminalExit = awaitTerminalExit;
var processCaptureCleanupHost = {
    platform: process.platform,
    cleanupProcessGroup: ProcessOwnership_js_1.cleanupOwnedProcessGroup,
    verifyTokenOwnedProcesses: ProcessOwnership_js_1.verifyNoTokenOwnedProcesses,
    removeTemporaryRoot: function (path) { return (0, promises_1.rm)(path, { recursive: true, force: true }); },
};
var PROCESS_CLEANUP_VERIFICATION_GRACE_MS = 1000;
var PROCESS_CLEANUP_VERIFICATION_INTERVAL_MS = 25;
var verifyTokenOwnedProcessesUntilSettled = function (verify) { return __awaiter(void 0, void 0, void 0, function () {
    var deadline, result, _loop_1, state_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                deadline = (0, ProcessCaptureClock_js_1.monotonicProcessCaptureClock)() + PROCESS_CLEANUP_VERIFICATION_GRACE_MS;
                return [4 /*yield*/, verify()];
            case 1:
                result = _a.sent();
                _loop_1 = function () {
                    var remaining;
                    return __generator(this, function (_b) {
                        switch (_b.label) {
                            case 0:
                                remaining = deadline - (0, ProcessCaptureClock_js_1.monotonicProcessCaptureClock)();
                                if (remaining <= 0)
                                    return [2 /*return*/, { value: result }];
                                return [4 /*yield*/, new Promise(function (resolve) {
                                        return setTimeout(resolve, Math.min(PROCESS_CLEANUP_VERIFICATION_INTERVAL_MS, remaining));
                                    })];
                            case 1:
                                _b.sent();
                                return [4 /*yield*/, verify()];
                            case 2:
                                result = _b.sent();
                                return [2 /*return*/];
                        }
                    });
                };
                _a.label = 2;
            case 2:
                if (!!result.cleaned) return [3 /*break*/, 4];
                return [5 /*yield**/, _loop_1()];
            case 3:
                state_1 = _a.sent();
                if (typeof state_1 === "object")
                    return [2 /*return*/, state_1.value];
                return [3 /*break*/, 2];
            case 4: return [2 /*return*/, result];
        }
    });
}); };
var releaseCapturedProcessGroup = function (ownership, host) { return __awaiter(void 0, void 0, void 0, function () {
    var outcome, unverified, cleaned, verified, cause_2;
    var _a, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                if (host.platform === "win32")
                    return [2 /*return*/, {
                            state: "unverified",
                            reason: "owned process cleanup is unverifiable on Windows without process-job authority",
                        }];
                outcome = {
                    state: "cleaned",
                    reason: null,
                };
                unverified = [];
                _c.label = 1;
            case 1:
                _c.trys.push([1, 6, , 7]);
                return [4 /*yield*/, host.cleanupProcessGroup(ownership)];
            case 2:
                cleaned = _c.sent();
                unverified.push.apply(unverified, ((_a = cleaned.unverified) !== null && _a !== void 0 ? _a : []));
                if (!!cleaned.cleaned) return [3 /*break*/, 3];
                outcome = { state: "unverified", reason: cleaned.reason };
                return [3 /*break*/, 5];
            case 3: return [4 /*yield*/, verifyTokenOwnedProcessesUntilSettled(function () {
                    return host.verifyTokenOwnedProcesses(ownership.runId, undefined, ownership.captureBaseline, ownership);
                })];
            case 4:
                verified = _c.sent();
                unverified.push.apply(unverified, ((_b = verified.unverified) !== null && _b !== void 0 ? _b : []));
                if (!verified.cleaned)
                    outcome = { state: "unverified", reason: verified.reason };
                _c.label = 5;
            case 5: return [3 /*break*/, 7];
            case 6:
                cause_2 = _c.sent();
                outcome = {
                    state: "failed",
                    reason: cause_2 instanceof Error
                        ? cause_2.message || cause_2.name || "owned process cleanup failed"
                        : "owned process cleanup failed",
                };
                return [3 /*break*/, 7];
            case 7: return [2 /*return*/, unverified.length === 0
                    ? outcome
                    : __assign(__assign({}, outcome), { unverified_processes: __spreadArray([], new Map(unverified.map(function (_a) {
                            var pid = _a.pid, diagnostic = _a.diagnostic;
                            return [
                                "".concat(String(pid), ":").concat(diagnostic),
                                { pid: pid, reason: diagnostic },
                            ];
                        })).values(), true) })];
        }
    });
}); };
/** One capture's exact resource owner, with completion tracked per resource. */
var ProcessCaptureResourceOwner = /** @class */ (function () {
    function ProcessCaptureResourceOwner(options) {
        var _a;
        _ProcessCaptureResourceOwner_instances.add(this);
        this.options = options;
        _ProcessCaptureResourceOwner_host.set(this, void 0);
        _ProcessCaptureResourceOwner_terminalRenderer.set(this, void 0);
        _ProcessCaptureResourceOwner_ownedProcessGroup.set(this, void 0);
        _ProcessCaptureResourceOwner_temporaryRoot.set(this, void 0);
        __classPrivateFieldSet(this, _ProcessCaptureResourceOwner_host, (_a = options.host) !== null && _a !== void 0 ? _a : processCaptureCleanupHost, "f");
        if (options.renderer === undefined)
            __classPrivateFieldSet(this, _ProcessCaptureResourceOwner_terminalRenderer, { state: "not_required", reason: null }, "f");
        if (options.terminal === undefined)
            __classPrivateFieldSet(this, _ProcessCaptureResourceOwner_ownedProcessGroup, { state: "not_required", reason: null }, "f");
    }
    ProcessCaptureResourceOwner.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _i, _a, timer;
            var _b, _c, _d;
            return __generator(this, function (_e) {
                switch (_e.label) {
                    case 0:
                        for (_i = 0, _a = this.options.timers; _i < _a.length; _i++) {
                            timer = _a[_i];
                            timer.cancel();
                        }
                        return [4 /*yield*/, __classPrivateFieldGet(this, _ProcessCaptureResourceOwner_instances, "m", _ProcessCaptureResourceOwner_releaseRenderer).call(this)];
                    case 1:
                        _e.sent();
                        return [4 /*yield*/, __classPrivateFieldGet(this, _ProcessCaptureResourceOwner_instances, "m", _ProcessCaptureResourceOwner_releaseOwnedProcessGroup).call(this)];
                    case 2:
                        _e.sent();
                        return [4 /*yield*/, __classPrivateFieldGet(this, _ProcessCaptureResourceOwner_instances, "m", _ProcessCaptureResourceOwner_releaseTemporaryRoot).call(this)];
                    case 3:
                        _e.sent();
                        return [2 /*return*/, {
                                owned_process_group: (_b = __classPrivateFieldGet(this, _ProcessCaptureResourceOwner_ownedProcessGroup, "f")) !== null && _b !== void 0 ? _b : {
                                    state: "unverified",
                                    reason: "owned process cleanup was not attempted",
                                },
                                terminal_renderer: (_c = __classPrivateFieldGet(this, _ProcessCaptureResourceOwner_terminalRenderer, "f")) !== null && _c !== void 0 ? _c : {
                                    state: "unverified",
                                    reason: "terminal renderer cleanup was not attempted",
                                },
                                temporary_root: (_d = __classPrivateFieldGet(this, _ProcessCaptureResourceOwner_temporaryRoot, "f")) !== null && _d !== void 0 ? _d : {
                                    state: "unverified",
                                    reason: "temporary root cleanup was not attempted",
                                },
                            }];
                }
            });
        });
    };
    return ProcessCaptureResourceOwner;
}());
_ProcessCaptureResourceOwner_host = new WeakMap(), _ProcessCaptureResourceOwner_terminalRenderer = new WeakMap(), _ProcessCaptureResourceOwner_ownedProcessGroup = new WeakMap(), _ProcessCaptureResourceOwner_temporaryRoot = new WeakMap(), _ProcessCaptureResourceOwner_instances = new WeakSet(), _ProcessCaptureResourceOwner_releaseRenderer = function _ProcessCaptureResourceOwner_releaseRenderer() {
    return __awaiter(this, void 0, void 0, function () {
        var cause_3;
        var _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    if (this.options.renderer === undefined ||
                        ((_a = __classPrivateFieldGet(this, _ProcessCaptureResourceOwner_terminalRenderer, "f")) === null || _a === void 0 ? void 0 : _a.state) === "cleaned" ||
                        ((_b = __classPrivateFieldGet(this, _ProcessCaptureResourceOwner_terminalRenderer, "f")) === null || _b === void 0 ? void 0 : _b.state) === "not_required")
                        return [2 /*return*/];
                    _c.label = 1;
                case 1:
                    _c.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, this.options.renderer.dispose()];
                case 2:
                    _c.sent();
                    __classPrivateFieldSet(this, _ProcessCaptureResourceOwner_terminalRenderer, { state: "cleaned", reason: null }, "f");
                    return [3 /*break*/, 4];
                case 3:
                    cause_3 = _c.sent();
                    __classPrivateFieldSet(this, _ProcessCaptureResourceOwner_terminalRenderer, {
                        state: "failed",
                        reason: cleanupFailureMessage(cause_3, "renderer dispose failed"),
                    }, "f");
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    });
}, _ProcessCaptureResourceOwner_releaseOwnedProcessGroup = function _ProcessCaptureResourceOwner_releaseOwnedProcessGroup() {
    return __awaiter(this, void 0, void 0, function () {
        var _a;
        var _b, _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    if (this.options.terminal === undefined ||
                        ((_b = __classPrivateFieldGet(this, _ProcessCaptureResourceOwner_ownedProcessGroup, "f")) === null || _b === void 0 ? void 0 : _b.state) === "cleaned" ||
                        ((_c = __classPrivateFieldGet(this, _ProcessCaptureResourceOwner_ownedProcessGroup, "f")) === null || _c === void 0 ? void 0 : _c.state) === "not_required")
                        return [2 /*return*/];
                    _a = [this, _ProcessCaptureResourceOwner_ownedProcessGroup];
                    return [4 /*yield*/, releaseCapturedProcessGroup(__assign(__assign({ runId: this.options.runId, leaderPid: this.options.terminal.pid, processGroupId: this.options.terminal.pid, sweepTokenOwnedProcesses: true }, (this.options.sampledProcessGroupIds === undefined
                            ? {}
                            : { sampledProcessGroupIds: this.options.sampledProcessGroupIds })), (this.options.captureBaseline === undefined
                            ? {}
                            : { captureBaseline: this.options.captureBaseline })), __classPrivateFieldGet(this, _ProcessCaptureResourceOwner_host, "f"))];
                case 1:
                    __classPrivateFieldSet.apply(void 0, _a.concat([_d.sent(), "f"]));
                    return [2 /*return*/];
            }
        });
    });
}, _ProcessCaptureResourceOwner_releaseTemporaryRoot = function _ProcessCaptureResourceOwner_releaseTemporaryRoot() {
    return __awaiter(this, void 0, void 0, function () {
        var owned, cause_4;
        var _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    if (((_a = __classPrivateFieldGet(this, _ProcessCaptureResourceOwner_temporaryRoot, "f")) === null || _a === void 0 ? void 0 : _a.state) === "cleaned")
                        return [2 /*return*/];
                    owned = __classPrivateFieldGet(this, _ProcessCaptureResourceOwner_ownedProcessGroup, "f");
                    if ((owned === null || owned === void 0 ? void 0 : owned.state) === "failed" || (owned === null || owned === void 0 ? void 0 : owned.state) === "unverified") {
                        __classPrivateFieldSet(this, _ProcessCaptureResourceOwner_temporaryRoot, {
                            state: "unverified",
                            reason: "temporary root retained because owned process cleanup is ".concat(owned.state, ": ").concat((_b = owned.reason) !== null && _b !== void 0 ? _b : "ownership could not be verified"),
                        }, "f");
                        return [2 /*return*/];
                    }
                    _c.label = 1;
                case 1:
                    _c.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _ProcessCaptureResourceOwner_host, "f").removeTemporaryRoot(this.options.temporaryRoot)];
                case 2:
                    _c.sent();
                    __classPrivateFieldSet(this, _ProcessCaptureResourceOwner_temporaryRoot, { state: "cleaned", reason: null }, "f");
                    return [3 /*break*/, 4];
                case 3:
                    cause_4 = _c.sent();
                    __classPrivateFieldSet(this, _ProcessCaptureResourceOwner_temporaryRoot, {
                        state: "failed",
                        reason: cleanupFailureMessage(cause_4, "temporary root removal failed"),
                    }, "f");
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    });
};
var cleanupFailureMessage = function (cause, fallback) {
    return cause instanceof Error ? cause.message || cause.name || fallback : fallback;
};
/** Release one capture's resources, retaining the exact owner for scoped retry. */
var releaseProcessResources = function (options) { return __awaiter(void 0, void 0, void 0, function () { return __generator(this, function (_a) {
    return [2 /*return*/, new ProcessCaptureResourceOwner(options).close()];
}); }); };
exports.releaseProcessResources = releaseProcessResources;
/** Run-local owner collection for resources whose first cleanup did not finish. */
var ProcessCaptureResourceScope = /** @class */ (function () {
    function ProcessCaptureResourceScope() {
        _ProcessCaptureResourceScope_instances.add(this);
        _ProcessCaptureResourceScope_pending.set(this, new Set());
        _ProcessCaptureResourceScope_active.set(this, new Set());
        _ProcessCaptureResourceScope_draining.set(this, void 0);
        _ProcessCaptureResourceScope_closed.set(this, false);
    }
    /** Admit one capture before it starts acquiring resources. */
    ProcessCaptureResourceScope.prototype.run = function (operation) {
        return __awaiter(this, void 0, void 0, function () {
            var running;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!true) return [3 /*break*/, 5];
                        _a.label = 1;
                    case 1:
                        if (!(__classPrivateFieldGet(this, _ProcessCaptureResourceScope_draining, "f") !== undefined)) return [3 /*break*/, 3];
                        return [4 /*yield*/, __classPrivateFieldGet(this, _ProcessCaptureResourceScope_draining, "f")];
                    case 2:
                        _a.sent();
                        return [3 /*break*/, 1];
                    case 3:
                        if (__classPrivateFieldGet(this, _ProcessCaptureResourceScope_closed, "f"))
                            throw new ProcessCaptureError_js_1.ProcessCaptureError("process capture lifecycle is closing; start a new server session before capturing again");
                        if (__classPrivateFieldGet(this, _ProcessCaptureResourceScope_pending, "f").size === 0)
                            return [3 /*break*/, 5];
                        return [4 /*yield*/, this.retryCleanup()];
                    case 4:
                        _a.sent();
                        return [3 /*break*/, 0];
                    case 5:
                        running = Promise.resolve().then(operation);
                        __classPrivateFieldGet(this, _ProcessCaptureResourceScope_active, "f").add(running);
                        _a.label = 6;
                    case 6:
                        _a.trys.push([6, , 8, 9]);
                        return [4 /*yield*/, running];
                    case 7: return [2 /*return*/, _a.sent()];
                    case 8:
                        __classPrivateFieldGet(this, _ProcessCaptureResourceScope_active, "f").delete(running);
                        return [7 /*endfinally*/];
                    case 9: return [2 /*return*/];
                }
            });
        });
    };
    ProcessCaptureResourceScope.prototype.release = function (options) {
        return __awaiter(this, void 0, void 0, function () {
            var owner, report;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        owner = new ProcessCaptureResourceOwner(options);
                        return [4 /*yield*/, owner.close()];
                    case 1:
                        report = _a.sent();
                        if ((0, exports.cleanupReportFailure)(report) !== undefined) {
                            __classPrivateFieldGet(this, _ProcessCaptureResourceScope_pending, "f").add(owner);
                        }
                        return [2 /*return*/, report];
                }
            });
        });
    };
    /** Drain active captures, then retry their retained resources without closing admission. */
    ProcessCaptureResourceScope.prototype.retryCleanup = function () {
        var _this = this;
        if (__classPrivateFieldGet(this, _ProcessCaptureResourceScope_draining, "f") !== undefined)
            return __classPrivateFieldGet(this, _ProcessCaptureResourceScope_draining, "f");
        __classPrivateFieldSet(this, _ProcessCaptureResourceScope_draining, __classPrivateFieldGet(this, _ProcessCaptureResourceScope_instances, "m", _ProcessCaptureResourceScope_drainAndRetry).call(this).finally(function () {
            __classPrivateFieldSet(_this, _ProcessCaptureResourceScope_draining, undefined, "f");
        }), "f");
        return __classPrivateFieldGet(this, _ProcessCaptureResourceScope_draining, "f");
    };
    /** Stop admitting new captures, drain active runs, and retry all retained owners. */
    ProcessCaptureResourceScope.prototype.close = function () {
        __classPrivateFieldSet(this, _ProcessCaptureResourceScope_closed, true, "f");
        return this.retryCleanup();
    };
    return ProcessCaptureResourceScope;
}());
exports.ProcessCaptureResourceScope = ProcessCaptureResourceScope;
_ProcessCaptureResourceScope_pending = new WeakMap(), _ProcessCaptureResourceScope_active = new WeakMap(), _ProcessCaptureResourceScope_draining = new WeakMap(), _ProcessCaptureResourceScope_closed = new WeakMap(), _ProcessCaptureResourceScope_instances = new WeakSet(), _ProcessCaptureResourceScope_drainAndRetry = function _ProcessCaptureResourceScope_drainAndRetry() {
    return __awaiter(this, void 0, void 0, function () {
        var failures, _i, _a, owner, report, cause_5;
        var _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    if (!(__classPrivateFieldGet(this, _ProcessCaptureResourceScope_active, "f").size > 0)) return [3 /*break*/, 2];
                    return [4 /*yield*/, Promise.allSettled(__classPrivateFieldGet(this, _ProcessCaptureResourceScope_active, "f"))];
                case 1:
                    _c.sent();
                    return [3 /*break*/, 0];
                case 2:
                    failures = [];
                    _i = 0, _a = __classPrivateFieldGet(this, _ProcessCaptureResourceScope_pending, "f");
                    _c.label = 3;
                case 3:
                    if (!(_i < _a.length)) return [3 /*break*/, 8];
                    owner = _a[_i];
                    _c.label = 4;
                case 4:
                    _c.trys.push([4, 6, , 7]);
                    return [4 /*yield*/, owner.close()];
                case 5:
                    report = _c.sent();
                    if ((0, exports.cleanupReportFailure)(report) === undefined)
                        __classPrivateFieldGet(this, _ProcessCaptureResourceScope_pending, "f").delete(owner);
                    else
                        failures.push((_b = (0, exports.cleanupReportFailure)(report)) !== null && _b !== void 0 ? _b : "cleanup incomplete");
                    return [3 /*break*/, 7];
                case 6:
                    cause_5 = _c.sent();
                    failures.push(cause_5 instanceof Error ? cause_5.message || cause_5.name : String(cause_5));
                    return [3 /*break*/, 7];
                case 7:
                    _i++;
                    return [3 /*break*/, 3];
                case 8:
                    if (failures.length > 0)
                        throw new AggregateError(failures, "Process capture cleanup remains incomplete: ".concat(failures.join("; ")));
                    return [2 /*return*/];
            }
        });
    });
};
var cleanupReportFailure = function (report) {
    var failures = Object.entries(report).filter(function (_a) {
        var outcome = _a[1];
        return outcome.state === "failed" || outcome.state === "unverified";
    });
    return failures.length === 0
        ? undefined
        : failures
            .map(function (_a) {
            var _b;
            var resource = _a[0], outcome = _a[1];
            return "".concat(resource, ": ").concat((_b = outcome.reason) !== null && _b !== void 0 ? _b : outcome.state);
        })
            .join("; ");
};
exports.cleanupReportFailure = cleanupReportFailure;
var captureTerminalFrames = function (options) {
    var rawBytes = 0;
    var normalizedBytes = 0;
    var observedBytes = 0;
    var observedFrames = 0;
    var normalizedOmittedFrames = 0;
    options.terminal.onData(function (data) {
        options.onOutput();
        var bytes = Buffer.byteLength(data);
        observedBytes += bytes;
        observedFrames += 1;
        var budget = options.scenario.limits.output_bytes;
        if (bytes > budget - rawBytes) {
            return;
        }
        var normalized = options.normalizeText(data, budget - normalizedBytes);
        if (normalized.state === "over_budget") {
            normalizedOmittedFrames += 1;
            return;
        }
        rawBytes += bytes;
        normalizedBytes += normalized.utf8Bytes;
        var atMs = (0, ProcessNormalization_js_1.normalizeProcessElapsedTime)((0, ProcessCaptureClock_js_1.monotonicProcessCaptureClock)() - options.started, options.scenario.normalization.time_bucket_ms);
        var sequence = options.frames.length;
        options.frames.push(__assign({ sequence: sequence, at_ms: atMs, data: normalized.value }, (normalized.value === data ? {} : { raw_data: data })));
        options.renderer.write(data, atMs);
        options.recordEvent("frames", sequence);
    });
    return function () { return ({
        raw_terminal: {
            budget_bytes: options.scenario.limits.output_bytes,
            observed_bytes: observedBytes,
            retained_bytes: rawBytes,
            observed_frames: observedFrames,
            retained_frames: options.frames.length,
        },
        normalized_terminal: {
            budget_bytes: options.scenario.limits.output_bytes,
            retained_bytes: normalizedBytes,
            omitted_frames: normalizedOmittedFrames,
        },
    }); };
};
exports.captureTerminalFrames = captureTerminalFrames;
var resolveProcessResult = function (capture, executionFailure, cleanup, observations, partialContext) {
    var cleanupFailure = (0, exports.cleanupReportFailure)(cleanup);
    var executionFailureReason = (0, ProcessCaptureError_js_1.describeProcessCaptureExecutionFailure)(executionFailure);
    var partialObservation;
    if ((cleanupFailure !== undefined || executionFailure !== undefined) &&
        (capture !== undefined || observations !== undefined)) {
        var normalizedObservations = observations === undefined || partialContext === undefined
            ? observations
            : normalizePartialProcessObservations(observations, partialContext);
        if (capture === undefined) {
            if (normalizedObservations !== undefined) {
                var partialResult = processCapture_js_1.partialProcessCaptureObservationSchema.safeParse({
                    observations: normalizedObservations,
                    cleanup: cleanup,
                    execution_failure: executionFailureReason !== null && executionFailureReason !== void 0 ? executionFailureReason : null,
                });
                if (partialResult.success)
                    partialObservation = partialResult.data;
            }
        }
        else {
            var captureData = "cleanup" in capture
                ? (function () {
                    var _cleanup = capture.cleanup, data = __rest(capture, ["cleanup"]);
                    void _cleanup;
                    return data;
                })()
                : capture;
            var settlement_1 = cleanupFailure !== undefined
                ? __assign(__assign({}, capture.settlement), { cleanup_outcome: "failed" }) : capture.settlement.state === "quiesced"
                ? __assign(__assign({}, capture.settlement), { cleanup_outcome: "not_required" }) : __assign(__assign({}, capture.settlement), { cleanup_outcome: "cleaned" });
            var partialResult = processCapture_js_1.partialProcessCaptureObservationSchema.safeParse({
                capture: __assign(__assign({}, captureData), { settlement: settlement_1 }),
                cleanup: cleanup,
                execution_failure: executionFailureReason !== null && executionFailureReason !== void 0 ? executionFailureReason : null,
            });
            if (partialResult.success)
                partialObservation = partialResult.data;
        }
    }
    if (cleanupFailure !== undefined) {
        var cleanupResources = Object.entries(cleanup)
            .filter(function (_a) {
            var outcome = _a[1];
            return outcome.state === "failed" || outcome.state === "unverified";
        })
            .map(function (_a) {
            var resource = _a[0];
            return resource;
        });
        var cleanupError = new ProcessCaptureError_js_1.ProcessCaptureError(cleanupFailure, __assign(__assign(__assign({ cause: executionFailure, reason: "cleanup_incomplete", cleanup: { reason: cleanupFailure, resources: cleanupResources } }, (executionFailureReason === undefined
            ? {}
            : { executionFailure: executionFailureReason })), (partialObservation === undefined ? {} : { partialObservation: partialObservation })), { cleanupReport: cleanup }));
        if (executionFailure instanceof ProcessCaptureError_js_1.ProcessCaptureError)
            throw executionFailure.withFinalization(__assign(__assign(__assign({}, (executionFailureReason === undefined
                ? {}
                : { executionFailure: executionFailureReason })), (partialObservation === undefined ? {} : { partialObservation: partialObservation })), { cleanupReport: cleanup, cleanupFailure: cleanupError }));
        throw cleanupError;
    }
    if (executionFailure instanceof ProcessCaptureError_js_1.ProcessCaptureError) {
        throw executionFailure.withFinalization(__assign(__assign(__assign({}, (executionFailureReason === undefined
            ? {}
            : { executionFailure: executionFailureReason })), (partialObservation === undefined ? {} : { partialObservation: partialObservation })), { cleanupReport: cleanup }));
    }
    if (executionFailure !== undefined) {
        throw new ProcessCaptureError_js_1.ProcessCaptureError("process capture failed", __assign(__assign(__assign({ cause: executionFailure, reason: "capture_failed" }, (executionFailureReason === undefined
            ? {}
            : { executionFailure: executionFailureReason })), (partialObservation === undefined ? {} : { partialObservation: partialObservation })), { cleanupReport: cleanup }));
    }
    if (capture === undefined)
        throw new ProcessCaptureError_js_1.ProcessCaptureError("process capture produced no result");
    var unverifiedProcesses = cleanup.owned_process_group.unverified_processes;
    if ("cleanup" in capture && unverifiedProcesses === undefined)
        return capture;
    var settlement = capture.settlement.state === "quiesced"
        ? __assign(__assign({}, capture.settlement), { cleanup_outcome: "not_required" }) : __assign(__assign({}, capture.settlement), { cleanup_outcome: "cleaned" });
    try {
        return (0, processCaptureParsing_js_1.parseProcessCapture)(__assign(__assign({}, capture), { settlement: settlement, residual_unknowns: __spreadArray(__spreadArray([], capture.residual_unknowns, true), (unverifiedProcesses !== null && unverifiedProcesses !== void 0 ? unverifiedProcesses : []).map(function (_a) {
                var pid = _a.pid, reason = _a.reason;
                return ({
                    scope: "process",
                    reason: "Ownership of unrelated process ".concat(String(pid), " could not be verified; it was left untouched: ").concat(reason),
                });
            }), true), cleanup: __assign(__assign(__assign({}, ("cleanup" in capture ? capture.cleanup : {})), { owned_process_group: "verified", temporary_root: "removed" }), (unverifiedProcesses === undefined
                ? {}
                : { unverified_processes: unverifiedProcesses })) }));
    }
    catch (cause) {
        throw new ProcessCaptureError_js_1.ProcessCaptureError("process capture validation failed".concat(cause instanceof Error ? ": ".concat(cause.message) : ""), { cause: cause });
    }
};
exports.resolveProcessResult = resolveProcessResult;
var prepareProcessCapture = function (scenario_1, signal_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([scenario_1, signal_1], args_1, true), void 0, function (scenario, signal, captureSnapshot, host, resourceScope) {
        var before, runId, temporaryRoot, ownershipBaseline, cause_6, cleanupOptions, cleanup, _a;
        var _b, _c, _d;
        if (captureSnapshot === void 0) { captureSnapshot = FilesystemSnapshot_js_1.snapshotRoots; }
        if (host === void 0) { host = systemProcessPreparationHost; }
        return __generator(this, function (_e) {
            switch (_e.label) {
                case 0:
                    (0, ProcessScenarioRuntimeValidation_js_1.assertNotCancelled)(signal);
                    return [4 /*yield*/, ((_b = host.prepareOwnershipInspector) === null || _b === void 0 ? void 0 : _b.call(host, signal))];
                case 1:
                    _e.sent();
                    (0, ProcessScenarioRuntimeValidation_js_1.assertNotCancelled)(signal);
                    return [4 /*yield*/, captureSnapshot(scenario, signal)];
                case 2:
                    before = _e.sent();
                    runId = (0, node_crypto_1.randomUUID)();
                    return [4 /*yield*/, host.createTemporaryRoot()];
                case 3:
                    temporaryRoot = _e.sent();
                    _e.label = 4;
                case 4:
                    _e.trys.push([4, 6, , 11]);
                    (0, ProcessScenarioRuntimeValidation_js_1.assertNotCancelled)(signal);
                    return [4 /*yield*/, ((_c = host.captureOwnershipBaseline) === null || _c === void 0 ? void 0 : _c.call(host, signal))];
                case 5:
                    ownershipBaseline = (_d = (_e.sent())) !== null && _d !== void 0 ? _d : [];
                    (0, ProcessScenarioRuntimeValidation_js_1.assertNotCancelled)(signal);
                    return [2 /*return*/, { temporaryRoot: temporaryRoot, runId: runId, ownershipBaseline: ownershipBaseline, before: before }];
                case 6:
                    cause_6 = _e.sent();
                    cleanupOptions = {
                        timers: new Set(),
                        terminal: undefined,
                        renderer: undefined,
                        runId: runId,
                        temporaryRoot: temporaryRoot,
                        host: __assign(__assign({}, processCaptureCleanupHost), { removeTemporaryRoot: host.cleanup }),
                    };
                    if (!(resourceScope === undefined)) return [3 /*break*/, 8];
                    return [4 /*yield*/, (0, exports.releaseProcessResources)(cleanupOptions)];
                case 7:
                    _a = _e.sent();
                    return [3 /*break*/, 10];
                case 8: return [4 /*yield*/, resourceScope.release(cleanupOptions)];
                case 9:
                    _a = _e.sent();
                    _e.label = 10;
                case 10:
                    cleanup = _a;
                    (0, exports.resolveProcessResult)(undefined, (0, ProcessCaptureError_js_1.normalizeCaptureFailure)(cause_6, signal), cleanup, (0, exports.createProcessCaptureObservationBuffer)({
                        frames: [],
                        interactions: [],
                        samples: [],
                        eventJournal: [],
                        before: before,
                        finalizationEnabled: scenario.finalization_ms > 0,
                    }), { scenario: scenario });
                    throw cause_6;
                case 11: return [2 /*return*/];
            }
        });
    });
};
exports.prepareProcessCapture = prepareProcessCapture;
var systemProcessPreparationHost = {
    prepareOwnershipInspector: ProcessOwnershipObservation_js_1.prepareProcessOwnershipInspection,
    captureOwnershipBaseline: function (signal) { var _a, _b; return (_b = (_a = ProcessOwnershipObservation_js_1.systemProcessOwnershipHost.captureBaseline) === null || _a === void 0 ? void 0 : _a.call(ProcessOwnershipObservation_js_1.systemProcessOwnershipHost, signal)) !== null && _b !== void 0 ? _b : Promise.resolve([]); },
    createTemporaryRoot: function () { return (0, promises_1.mkdtemp)((0, node_path_1.join)((0, node_os_1.tmpdir)(), "rea-process-")); },
    cleanup: function (path) { return (0, promises_1.rm)(path, { recursive: true, force: true }); },
};
