"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
var _GhidraLaunchError_partialLaunch, _GhidraLaunchError_capturedOutput;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ghidraHeadlessJavaOptions = exports.ghidraHeadlessArguments = exports.ghidraHeadlessCommand = exports.GhidraHeadlessLauncher = exports.GhidraLaunchError = exports.GHIDRA_LAUNCH_COMMAND_OUTPUT_BYTES = void 0;
var GhidraBridgeSources_js_1 = require("./GhidraBridgeSources.js");
var GhidraAnalysisSeeds_js_1 = require("./GhidraAnalysisSeeds.js");
var snapshotEnvironment_js_1 = require("../process/snapshotEnvironment.js");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var write_file_atomic_1 = require("write-file-atomic");
var WindowsPrivateRuntime_js_1 = require("../windows/WindowsPrivateRuntime.js");
var WindowsBatchCommand_js_1 = require("../process/WindowsBatchCommand.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var DarwinProcessRunTokenReader_js_1 = require("../process/DarwinProcessRunTokenReader.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var result_js_1 = require("../domain/result.js");
var ExecFileOutput_js_1 = require("../process/ExecFileOutput.js");
var boundedUtf8Text_js_1 = require("../process/boundedUtf8Text.js");
var ProviderDiagnosticRedaction_js_1 = require("../process/ProviderDiagnosticRedaction.js");
var ProcessOwnership_js_1 = require("../process/ProcessOwnership.js");
var ProviderProcess_js_1 = require("../process/ProviderProcess.js");
var GhidraInstallation_js_1 = require("./GhidraInstallation.js");
var GhidraJavaLaunch_js_1 = require("./GhidraJavaLaunch.js");
var GhidraExtensions_js_1 = require("./extensions/GhidraExtensions.js");
var GhidraPspExtension_js_1 = require("./GhidraPspExtension.js");
/** Same per-stream projection budget for helper warnings and failed commands. */
exports.GHIDRA_LAUNCH_COMMAND_OUTPUT_BYTES = 8 * 1024;
/** Local launch failure retained as the cause of a provider-neutral error. */
var GhidraLaunchError = /** @class */ (function (_super) {
    __extends(GhidraLaunchError, _super);
    function GhidraLaunchError(message, options) {
        var _this = this;
        var _a = options !== null && options !== void 0 ? options : {}, partialLaunch = _a.partialLaunch, capturedOutput = _a.capturedOutput, launchSupport = _a.launchSupport, rollbackFailure = _a.rollbackFailure, cleanupFailure = _a.cleanupFailure, errorOptions = __rest(_a, ["partialLaunch", "capturedOutput", "launchSupport", "rollbackFailure", "cleanupFailure"]);
        _this = _super.call(this, message, errorOptions) || this;
        _GhidraLaunchError_partialLaunch.set(_this, void 0);
        _GhidraLaunchError_capturedOutput.set(_this, void 0);
        _this.name = "GhidraLaunchError";
        __classPrivateFieldSet(_this, _GhidraLaunchError_partialLaunch, partialLaunch, "f");
        _this.rollbackFailure = rollbackFailure;
        _this.primaryFailure =
            errorOptions.cause instanceof analysisErrorBase_js_1.AnalysisError
                ? errorOptions.cause
                : errorOptions.cause instanceof GhidraLaunchError
                    ? errorOptions.cause.primaryFailure
                    : undefined;
        var inherited = errorOptions.cause instanceof DarwinProcessRunTokenReader_js_1.DarwinProcessOwnershipInspectionError ||
            errorOptions.cause instanceof GhidraLaunchError
            ? errorOptions.cause.cleanupFailure
            : errorOptions.cause instanceof analysisErrorBase_js_1.AnalysisError &&
                errorOptions.cause.cleanupIncomplete
                ? errorOptions.cause
                : undefined;
        _this.cleanupFailure =
            cleanupFailure === undefined
                ? inherited
                : inherited === undefined || inherited === cleanupFailure
                    ? cleanupFailure
                    : (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(inherited, cleanupFailure).bindCleanupDependencies([inherited, cleanupFailure]);
        var output = capturedOutput !== null && capturedOutput !== void 0 ? capturedOutput : (errorOptions.cause instanceof DarwinProcessRunTokenReader_js_1.DarwinProcessOwnershipInspectionError ||
            errorOptions.cause instanceof GhidraLaunchError
            ? errorOptions.cause.capturedOutput
            : undefined);
        __classPrivateFieldSet(_this, _GhidraLaunchError_capturedOutput, output === undefined ? undefined : __assign({}, output), "f");
        _this.launchSupport = (launchSupport !== null && launchSupport !== void 0 ? launchSupport : []).map(function (output) { return (__assign({}, output)); });
        return _this;
    }
    Object.defineProperty(GhidraLaunchError.prototype, "partialLaunch", {
        /** Process ownership retained for the client to retry an incomplete rollback. */
        get: function () {
            return __classPrivateFieldGet(this, _GhidraLaunchError_partialLaunch, "f");
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(GhidraLaunchError.prototype, "capturedOutput", {
        /** Launcher command outcome retained when a launch command reported one. */
        get: function () {
            return __classPrivateFieldGet(this, _GhidraLaunchError_capturedOutput, "f") === undefined
                ? undefined
                : __assign({}, __classPrivateFieldGet(this, _GhidraLaunchError_capturedOutput, "f"));
        },
        enumerable: false,
        configurable: true
    });
    return GhidraLaunchError;
}(Error));
exports.GhidraLaunchError = GhidraLaunchError;
_GhidraLaunchError_partialLaunch = new WeakMap(), _GhidraLaunchError_capturedOutput = new WeakMap();
/**
 * Retain a failed launcher command's exit/signal and output in the shared
 * captured-output envelope. Bounds apply at projection; truncation there stays
 * explicit, matching the compiler-outcome diagnostics.
 */
var ghidraLaunchCommandOutput = function (cause) {
    if (cause instanceof DarwinProcessRunTokenReader_js_1.DarwinProcessOwnershipInspectionError)
        return cause.capturedOutput;
    var failure = (0, ExecFileOutput_js_1.execFileOutputFailure)(cause);
    if (failure === undefined)
        return undefined;
    return __assign(__assign(__assign({ stdout: failure.stdout, stderr: failure.stderr, truncated: failure.outputTruncated }, (failure.stdoutBytes === undefined
        ? {}
        : { stdout_bytes: failure.stdoutBytes })), (failure.stderrBytes === undefined
        ? {}
        : { stderr_bytes: failure.stderrBytes })), { exit_code: typeof failure.code === "number" ? failure.code : null, signal: failure.signal });
};
/** Launch Ghidra without copying scripts into or modifying its installation. */
var GhidraHeadlessLauncher = /** @class */ (function () {
    function GhidraHeadlessLauncher(options) {
        this.options = __assign(__assign({}, options), { environment: (0, snapshotEnvironment_js_1.snapshotEnvironment)(options.environment, options.platform) });
    }
    GhidraHeadlessLauncher.prototype.launch = function (session_1) {
        return __awaiter(this, arguments, void 0, function (session, options) {
            var paths, platform, started, configuredMaxHeap, launchSupport, psp, installedRoot, inspected, seedPath, extensions, headlessArguments, scriptCommand, environment, inspectedJavaLaunch, command, partialLaunch, cause_1, capturedOutput, launchFailure, primary, cleanupOwner_1, rollback, partialLaunch, primaryMessage;
            var _a, _b, _c, _d, _e, _f, _g;
            if (options === void 0) { options = {}; }
            return __generator(this, function (_h) {
                switch (_h.label) {
                    case 0:
                        if (isAborted(options.signal))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary", {
                                    cause: (_a = options.signal) === null || _a === void 0 ? void 0 : _a.reason,
                                }))];
                        paths = ghidraRuntimePaths(session.runtimeRoot);
                        platform = (_b = this.options.platform) !== null && _b !== void 0 ? _b : process.platform;
                        launchSupport = [];
                        _h.label = 1;
                    case 1:
                        _h.trys.push([1, 14, , 16]);
                        if (this.options.configurationDirectoryName === null)
                            throw new GhidraLaunchError("Ghidra configuration directory identity is unresolved; restore application.version and application.release.name in the selected installation's application.properties.");
                        psp = this.options.pspExtension;
                        if (!(psp !== undefined)) return [3 /*break*/, 4];
                        return [4 /*yield*/, (0, promises_1.realpath)((0, node_path_1.join)((0, node_path_1.dirname)(this.options.analyzeHeadlessPath), "..", "Ghidra", "Extensions", "ghidra-allegrex"))];
                    case 2:
                        installedRoot = _h.sent();
                        if (installedRoot !== psp.root)
                            throw new GhidraLaunchError("Allegrex profile does not belong to the selected Ghidra installation.");
                        if (options.resourceScope === undefined)
                            throw new GhidraLaunchError("PSP inspection requires a caller-owned resource scope.");
                        return [4 /*yield*/, (0, GhidraPspExtension_js_1.inspectGhidraPspExtension)(psp.root, psp.ghidra_version, options.resourceScope, options.signal)];
                    case 3:
                        inspected = _h.sent();
                        if (inspected.sha256 !== psp.sha256)
                            throw new GhidraLaunchError("Installed Allegrex content changed since profile resolution; reopen the target to resolve a fresh profile.");
                        _h.label = 4;
                    case 4: return [4 /*yield*/, createGhidraRuntimeDirectories(paths, platform, this.options.configurationDirectoryName)];
                    case 5:
                        _h.sent();
                        seedPath = void 0;
                        extensions = [];
                        if (!(this.options.analysisSeeds !== undefined ||
                            ((_d = (_c = this.options.analysisExtensions) === null || _c === void 0 ? void 0 : _c.length) !== null && _d !== void 0 ? _d : 0) > 0)) return [3 /*break*/, 9];
                        if (options.resourceScope === undefined)
                            throw new GhidraLaunchError("Configured Ghidra artifacts require a caller-owned resource scope.");
                        if (!(this.options.analysisSeeds !== undefined)) return [3 /*break*/, 7];
                        return [4 /*yield*/, (0, GhidraAnalysisSeeds_js_1.snapshotGhidraAnalysisSeeds)(this.options.analysisSeeds, session.runtimeRoot, options.resourceScope, options.signal)];
                    case 6:
                        seedPath = _h.sent();
                        _h.label = 7;
                    case 7: return [4 /*yield*/, (0, GhidraExtensions_js_1.snapshotGhidraExtensions)((_e = this.options.analysisExtensions) !== null && _e !== void 0 ? _e : [], session.runtimeRoot, options.resourceScope, options.signal)];
                    case 8:
                        extensions = _h.sent();
                        _h.label = 9;
                    case 9: return [4 /*yield*/, writeGhidraRuntimeFile(paths.descriptorPath, "".concat(JSON.stringify(__assign({ transport: session.transport, endpoint_path: session.endpointPath, token: session.token, run_id: session.runId, target_sha256: session.targetSha256, provider_version: session.providerVersion, profile_digest: session.profileDigest }, (extensions.length === 0
                            ? {}
                            : { analysis_extensions: extensions }))), "\n"), platform)];
                    case 10:
                        _h.sent();
                        if (isAborted(options.signal))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary"))];
                        headlessArguments = (0, exports.ghidraHeadlessArguments)(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign({ platform: platform }, (psp === undefined ? {} : { psp: true })), (this.options.mipsSoftFloat === undefined
                            ? {}
                            : { mipsSoftFloat: this.options.mipsSoftFloat })), { projectRoot: paths.projectRoot, targetPath: session.targetPath, bridgeScriptPath: this.options.bridgeScriptPath, descriptorPath: paths.descriptorPath, ghidraLogPath: paths.ghidraLogPath, scriptLogPath: paths.scriptLogPath }), (this.options.dosCom === undefined
                            ? {}
                            : { dosCom: this.options.dosCom })), (this.options.dosMz === undefined
                            ? {}
                            : { dosMz: this.options.dosMz })), (this.options.rawBinary === undefined
                            ? {}
                            : { rawBinary: this.options.rawBinary })), (this.options.languageOverride === undefined
                            ? {}
                            : { languageOverride: this.options.languageOverride })), (seedPath === undefined ? {} : { seedPath: seedPath })), (this.options.disabledAnalyzers === undefined
                            ? {}
                            : { disabledAnalyzers: this.options.disabledAnalyzers })));
                        scriptCommand = (0, exports.ghidraHeadlessCommand)(__assign({ environment: this.options.environment, platform: platform, analyzeHeadlessPath: this.options.analyzeHeadlessPath, arguments: headlessArguments }, (this.options.comSpec === undefined
                            ? {}
                            : { comSpec: this.options.comSpec })));
                        environment = ghidraLaunchEnvironment(paths, this.options.javaHome, platform, scriptCommand.command, this.options.environment);
                        if (platform !== "win32" && this.options.javaHome === undefined)
                            throw new GhidraLaunchError("POSIX Ghidra requires its inspected JDK home");
                        return [4 /*yield*/, ((_f = this.options.javaLaunch) !== null && _f !== void 0 ? _f : GhidraJavaLaunch_js_1.ghidraJavaLaunch)(__assign(__assign(__assign(__assign({ platform: platform, analyzeHeadlessPath: this.options.analyzeHeadlessPath }, (this.options.javaHome === undefined
                                ? {}
                                : { javaHome: this.options.javaHome })), (this.options.javaVmName === undefined
                                ? {}
                                : { javaVmName: this.options.javaVmName })), { homeRoot: paths.homeRoot, tempRoot: paths.tempRoot, arguments: headlessArguments, environment: environment, onStderr: function (mode, stderr) {
                                    if (stderr === "")
                                        return;
                                    var bytes = Buffer.byteLength(stderr);
                                    var redacted = (0, ProviderDiagnosticRedaction_js_1.redactCapturedTransportCredential)({ text: stderr, bytes: bytes, observedBytes: bytes }, session.token, "[REDACTED]");
                                    var bounded = (0, boundedUtf8Text_js_1.boundedUtf8Text)(redacted, exports.GHIDRA_LAUNCH_COMMAND_OUTPUT_BYTES);
                                    launchSupport.push({
                                        mode: mode,
                                        stderr: bounded.text,
                                        stderr_bytes: bytes,
                                        stderr_truncated: bounded.truncated,
                                    });
                                } }), (options.signal === undefined ? {} : { signal: options.signal })))];
                    case 11:
                        inspectedJavaLaunch = _h.sent();
                        // Windows starts the script wrapper rather than this inspected JVM command.
                        configuredMaxHeap =
                            platform === "win32"
                                ? undefined
                                : inspectedJavaLaunch.configuredMaxHeap;
                        command = platform === "win32"
                            ? __assign(__assign({}, scriptCommand), { environment: environment }) : inspectedJavaLaunch;
                        return [4 /*yield*/, ((_g = this.options.spawnProcess) !== null && _g !== void 0 ? _g : ProviderProcess_js_1.spawnOwnedProviderProcess)(__assign({ command: command.command, arguments: command.arguments, runId: session.runId, 
                                // POSIX launches the inspected JVM directly; script wrappers cannot
                                // preserve JVM property paths containing spaces as single arguments.
                                expectedCommand: platform !== "win32" ? command.command : null, windowsVerbatimArguments: platform === "win32", platform: platform, env: command.environment, hostEnvironment: {} }, (options.signal === undefined ? {} : { signal: options.signal })))];
                    case 12:
                        started = _h.sent();
                        partialLaunch = ownedGhidraLaunch(started, paths, platform, launchSupport, configuredMaxHeap);
                        return [4 /*yield*/, writeGhidraRuntimeFile(paths.ownershipPath, "".concat(JSON.stringify({
                                run_id: session.runId,
                                transport: session.transport,
                                endpoint_path: session.endpointPath,
                                pid: started.ownership.leaderPid,
                                process_group_id: started.ownership.processGroupId,
                                parent_pid: process.pid,
                                ownership_kind: platform === "win32" ? "windows-job-object" : "posix-process-group",
                                launcher: command.command,
                                headless_script: this.options.analyzeHeadlessPath,
                                created_at: new Date().toISOString(),
                            }), "\n"), platform)];
                    case 13:
                        _h.sent();
                        if (isAborted(options.signal)) {
                            throw new analysisErrorCore_js_1.AnalysisCancelledError("open_binary");
                        }
                        return [2 /*return*/, (0, result_js_1.ok)(partialLaunch)];
                    case 14:
                        cause_1 = _h.sent();
                        if (cause_1 instanceof analysisErrorCore_js_1.AnalysisCancelledError && started === undefined)
                            return [2 /*return*/, (0, result_js_1.err)(cause_1)];
                        capturedOutput = ghidraLaunchCommandOutput(cause_1);
                        launchFailure = new GhidraLaunchError("Ghidra headless launch failed", __assign({ cause: cause_1, launchSupport: launchSupport }, (capturedOutput === undefined ? {} : { capturedOutput: capturedOutput })));
                        primary = cause_1 instanceof analysisErrorCore_js_1.AnalysisCancelledError ||
                            (!(cause_1 instanceof analysisErrorBase_js_1.AnalysisError) && isAborted(options.signal))
                            ? new analysisErrorCore_js_1.AnalysisCancelledError("open_binary", __assign({ cause: launchFailure }, (launchFailure.cleanupFailure === undefined
                                ? {}
                                : {
                                    cleanup: {
                                        reason: launchFailure.cleanupFailure.message,
                                        resources: launchFailure.cleanupFailure.cleanupResources,
                                    },
                                }))).bindCleanupDependencies(launchFailure.cleanupFailure === undefined
                                ? []
                                : [launchFailure.cleanupFailure])
                            : launchFailure;
                        if (started === undefined)
                            return [2 /*return*/, (0, result_js_1.err)(primary)];
                        cleanupOwner_1 = started;
                        return [4 /*yield*/, Promise.resolve()
                                .then(function () { return cleanupStartedProcess(cleanupOwner_1, platform); })
                                .then(function (result) {
                                return result.cleaned ? (0, result_js_1.ok)(null) : (0, result_js_1.err)({ kind: "incomplete", result: result });
                            }, function (cause) {
                                return (0, result_js_1.err)({ kind: "rejected", cause: cause });
                            })];
                    case 15:
                        rollback = _h.sent();
                        if (!rollback.ok) {
                            partialLaunch = ownedGhidraLaunch(started, paths, platform, launchSupport, configuredMaxHeap);
                            primaryMessage = isAborted(options.signal)
                                ? primary.message
                                : "Ghidra headless launch failed: ".concat(cause_1 instanceof Error ? cause_1.message : String(cause_1));
                            return [2 /*return*/, (0, result_js_1.err)(new GhidraLaunchError("".concat(primaryMessage, "; process cleanup remains incomplete"), __assign(__assign(__assign({ cause: new AggregateError([
                                        primary,
                                        rollback.error.kind === "rejected"
                                            ? rollback.error.cause
                                            : rollback.error.result,
                                    ], "Ghidra launch rollback did not release its process", { cause: primary }), partialLaunch: partialLaunch, rollbackFailure: rollback.error }, (launchFailure.cleanupFailure === undefined
                                    ? {}
                                    : { cleanupFailure: launchFailure.cleanupFailure })), { launchSupport: launchSupport }), (capturedOutput === undefined ? {} : { capturedOutput: capturedOutput }))))];
                        }
                        return [2 /*return*/, (0, result_js_1.err)(primary)];
                    case 16: return [2 /*return*/];
                }
            });
        });
    };
    return GhidraHeadlessLauncher;
}());
exports.GhidraHeadlessLauncher = GhidraHeadlessLauncher;
var ownedGhidraLaunch = function (spawned, paths, platform, launchSupport, configuredMaxHeap) { return (__assign(__assign(__assign(__assign({}, ownedGhidraProcess(spawned, platform)), { projectRoot: paths.projectRoot, ghidraLogPath: paths.ghidraLogPath, scriptLogPath: paths.scriptLogPath }), (configuredMaxHeap === undefined ? {} : { configuredMaxHeap: configuredMaxHeap })), (launchSupport.length === 0 ? {} : { launchSupport: __spreadArray([], launchSupport, true) }))); };
var ownedGhidraProcess = function (spawned, platform) { return ({
    process: spawned.process,
    ownsProcessLifetime: true,
    ownership: spawned.ownership,
    cleanup: function () { return cleanupStartedProcess(spawned, platform); },
}); };
/** Build a direct POSIX launch or a conservatively quoted Windows batch call. */
var ghidraHeadlessCommand = function (options) {
    var _a, _b;
    if (options.platform !== "win32")
        return {
            command: options.analyzeHeadlessPath,
            arguments: __spreadArray([], options.arguments, true),
        };
    var command = ghidraBatchStep(function () {
        return (0, WindowsBatchCommand_js_1.windowsBatchCommand)(__assign({ environment: options.environment, batchPath: options.analyzeHeadlessPath, arguments: options.arguments }, (options.comSpec === undefined ? {} : { comSpec: options.comSpec })));
    });
    if (((_b = (_a = command.arguments.at(-1)) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0) > 30000)
        throw new GhidraLaunchError("Windows Ghidra command exceeds the P0 length limit");
    return command;
};
exports.ghidraHeadlessCommand = ghidraHeadlessCommand;
/** Keep Ghidra's launch error type and P0 wording for shared batch checks. */
var ghidraBatchStep = function (step) {
    try {
        return step();
    }
    catch (cause) {
        if (!(cause instanceof WindowsBatchCommand_js_1.WindowsBatchCommandError))
            throw cause;
        throw new GhidraLaunchError(cause.reason === "metacharacter"
            ? "Windows Ghidra P0 paths cannot contain command-interpreter metacharacters"
            : cause.message, { cause: cause });
    }
};
var cleanupStartedProcess = function (started, platform) {
    return started.cleanup !== undefined
        ? started.cleanup()
        : platform === "win32"
            ? (0, ProcessOwnership_js_1.cleanupWindowsProcessTree)(started.ownership.leaderPid)
            : (0, ProcessOwnership_js_1.cleanupOwnedProcessGroup)(started.ownership);
};
/** Build the complete read-only headless invocation in deterministic order. */
var ghidraHeadlessArguments = function (options) {
    var _a, _b;
    // Bridge script paths use the target platform's syntax, which differs from
    // the host when building a cross-platform invocation.
    var scriptPath = ((_a = options.platform) !== null && _a !== void 0 ? _a : process.platform) === "win32" ? node_path_1.win32 : node_path_1.posix;
    var bridgeDirectory = scriptPath.dirname(options.bridgeScriptPath);
    var override = options.languageOverride;
    var rawBinary = options.rawBinary;
    if (options.psp === true &&
        (options.dosMz === true ||
            options.dosCom === true ||
            override !== undefined))
        throw new Error("A PSP ELF import cannot be combined with DOS or a generic Ghidra language override.");
    if (options.psp === true && rawBinary !== undefined)
        throw new Error("A PSP ELF import cannot be combined with a raw-binary import.");
    if (options.mipsSoftFloat === true &&
        (options.psp === true ||
            options.dosMz === true ||
            options.dosCom === true ||
            rawBinary !== undefined))
        throw new Error("MIPS soft-float storage applies only to a generic MIPS ELF import.");
    if (override !== undefined &&
        (options.dosMz === true || options.dosCom === true))
        throw new Error("A Ghidra language override cannot be combined with a DOS import.");
    if (override !== undefined && rawBinary !== undefined)
        throw new Error("A Ghidra language override cannot be combined with a raw-binary import.");
    if (rawBinary !== undefined &&
        (options.dosMz === true || options.dosCom === true))
        throw new Error("A raw-binary import cannot be combined with a DOS import.");
    return __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([
        options.projectRoot,
        "rea-project",
        "-import",
        options.targetPath
    ], (options.dosMz === true
        ? [
            "-loader",
            "MzLoader",
            "-processor",
            "x86:LE:16:Real Mode",
            "-cspec",
            "default",
        ]
        : options.dosCom === true
            ? [
                "-loader",
                "BinaryLoader",
                "-loader-baseAddr",
                "1000:0100",
                "-processor",
                "x86:LE:16:Real Mode",
                "-cspec",
                "default",
            ]
            : rawBinary === undefined
                ? options.psp === true
                    ? [
                        "-loader",
                        "PspElfLoader",
                        "-processor",
                        "Allegrex:LE:32:default",
                        "-cspec",
                        "default",
                    ]
                    : override !== undefined
                        ? __spreadArray([
                            "-processor",
                            override.languageId
                        ], (override.compilerSpecId === undefined
                            ? []
                            : ["-cspec", override.compilerSpecId]), true) : []
                : [
                    "-loader",
                    "BinaryLoader",
                    "-loader-baseAddr",
                    rawBinary.baseAddr,
                    "-processor",
                    rawBinary.languageId,
                    "-cspec",
                    rawBinary.compilerSpecId,
                ]), true), [
        "-readOnly",
        "-deleteProject",
        "-log",
        options.ghidraLogPath,
        "-scriptlog",
        options.scriptLogPath,
        "-scriptPath",
        bridgeDirectory
    ], false), (options.dosCom === true
        ? [
            "-preScript",
            scriptPath.join(bridgeDirectory, GhidraBridgeSources_js_1.GHIDRA_BRIDGE_SOURCES.prepareCom),
        ]
        : []), true), (rawBinary === undefined
        ? []
        : [
            "-preScript",
            scriptPath.join(bridgeDirectory, GhidraBridgeSources_js_1.GHIDRA_BRIDGE_SOURCES.prepareRaw),
            rawBinary.languageId,
            rawBinary.baseAddr,
        ]), true), (options.seedPath === undefined
        ? []
        : [
            "-preScript",
            scriptPath.join(bridgeDirectory, GhidraBridgeSources_js_1.GHIDRA_BRIDGE_SOURCES.applySeeds),
            options.seedPath,
        ]), true), (options.disabledAnalyzers === undefined ||
        options.disabledAnalyzers.length === 0
        ? []
        : [
            "-preScript",
            scriptPath.join(bridgeDirectory, GhidraBridgeSources_js_1.GHIDRA_BRIDGE_SOURCES.analysisOptions),
            options.disabledAnalyzers.join(","),
        ]), true), (((_b = options.platform) !== null && _b !== void 0 ? _b : process.platform) === "win32"
        ? []
        : [
            "-postScript",
            scriptPath.join(bridgeDirectory, GhidraBridgeSources_js_1.GHIDRA_BRIDGE_SOURCES.noReturnFix),
        ]), true), (options.mipsSoftFloat === true
        ? [
            "-postScript",
            scriptPath.join(bridgeDirectory, GhidraBridgeSources_js_1.GHIDRA_BRIDGE_SOURCES.mipsSoftFloat),
        ]
        : []), true), [
        "-postScript",
        // Ghidra checks the caller's cwd before scriptPath for a basename. Select
        // the packaged source explicitly so unrelated entries cannot shadow it.
        options.bridgeScriptPath,
        options.descriptorPath,
    ], false);
};
exports.ghidraHeadlessArguments = ghidraHeadlessArguments;
var ghidraRuntimePaths = function (runtimeRoot) { return ({
    projectRoot: (0, node_path_1.join)(runtimeRoot, "project"),
    homeRoot: (0, node_path_1.join)(runtimeRoot, "home"),
    tempRoot: (0, node_path_1.join)(runtimeRoot, "tmp"),
    cacheRoot: (0, node_path_1.join)(runtimeRoot, "cache"),
    configRoot: (0, node_path_1.join)(runtimeRoot, "config"),
    dataRoot: (0, node_path_1.join)(runtimeRoot, "data"),
    descriptorPath: (0, node_path_1.join)(runtimeRoot, "session.json"),
    ownershipPath: (0, node_path_1.join)(runtimeRoot, "ownership.json"),
    ghidraLogPath: (0, node_path_1.join)(runtimeRoot, "ghidra.log"),
    scriptLogPath: (0, node_path_1.join)(runtimeRoot, "script.log"),
}); };
/**
 * Ghidra's launch support resolves its JDK before the headless run and then
 * persists that choice under `<config>/ghidra/<release directory>`. Inside
 * REA's Windows private runtime a child JVM cannot create those directories
 * itself, so startup aborted with "Failed to create directory" and reported
 * that no supported JDK was found. Create the release directory while this
 * process still owns the runtime, leaving Ghidra only a file write inside it.
 */
var createGhidraRuntimeDirectories = function (paths, platform, configReleaseDirectory) { return __awaiter(void 0, void 0, void 0, function () {
    var runtime, _i, _a, path, configRoot;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                if (platform === "win32") {
                    runtime = (0, WindowsPrivateRuntime_js_1.windowsPrivateRuntime)((0, node_path_1.dirname)(paths.projectRoot));
                    for (_i = 0, _a = [
                        paths.projectRoot,
                        paths.homeRoot,
                        paths.tempRoot,
                        paths.cacheRoot,
                        paths.configRoot,
                        paths.dataRoot,
                    ]; _i < _a.length; _i++) {
                        path = _a[_i];
                        runtime.mkdir((0, node_path_1.basename)(path));
                    }
                    configRoot = (0, node_path_1.basename)(paths.configRoot);
                    runtime.mkdir(node_path_1.win32.join(configRoot, "ghidra"));
                    runtime.mkdir(node_path_1.win32.join(configRoot, "ghidra", configReleaseDirectory));
                    return [2 /*return*/];
                }
                return [4 /*yield*/, Promise.all([
                        paths.projectRoot,
                        paths.homeRoot,
                        paths.tempRoot,
                        paths.cacheRoot,
                        paths.configRoot,
                        paths.dataRoot,
                        (0, node_path_1.join)(paths.configRoot, "ghidra", configReleaseDirectory),
                    ].map(function (path) { return (0, promises_1.mkdir)(path, { recursive: true, mode: 448 }); }))];
            case 1:
                _b.sent();
                return [2 /*return*/];
        }
    });
}); };
var writeGhidraRuntimeFile = function (path, content, platform) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (platform === "win32") {
                    (0, WindowsPrivateRuntime_js_1.windowsPrivateRuntime)((0, node_path_1.dirname)(path)).writeFile((0, node_path_1.basename)(path), content);
                    return [2 /*return*/];
                }
                return [4 /*yield*/, (0, write_file_atomic_1.default)(path, content, { encoding: "utf8", mode: 384 })];
            case 1:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); };
var ghidraLaunchEnvironment = function (paths, javaHome, platform, executable, selectedEnvironment) {
    return __assign(__assign(__assign(__assign(__assign({}, (0, GhidraInstallation_js_1.ghidraJavaEnvironment)(javaHome, selectedEnvironment, platform)), (0, exports.ghidraHeadlessJavaOptions)(paths.homeRoot, paths.tempRoot, platform)), { HOME: paths.homeRoot, TMPDIR: paths.tempRoot }), (platform === "win32"
        ? {
            // Batch FOR /F launches another command interpreter through ComSpec.
            // Use the same executable with the spelling consumed by cmd.exe.
            ComSpec: executable.replaceAll("/", "\\"),
            USERPROFILE: paths.homeRoot,
            APPDATA: paths.configRoot,
            LOCALAPPDATA: paths.cacheRoot,
            TEMP: paths.tempRoot,
            TMP: paths.tempRoot,
        }
        : {})), { XDG_CACHE_HOME: paths.cacheRoot, XDG_CONFIG_HOME: paths.configRoot, XDG_DATA_HOME: paths.dataRoot });
};
/** Encode provider-owned JVM paths for the platform launcher that consumes them. */
var ghidraHeadlessJavaOptions = function (homeRoot, tempRoot, platform) {
    var options = ["-Duser.home=".concat(homeRoot), "-Djava.io.tmpdir=".concat(tempRoot)];
    if (platform === "win32")
        return {
            JDK_JAVA_OPTIONS: __spreadArray(__spreadArray([], options, true), ["-XX:-UsePerfData"], false).map(function (option) { return ghidraBatchStep(function () { return (0, WindowsBatchCommand_js_1.quoteWindowsBatchToken)(option); }); })
                .join(" "),
            GHIDRA_HEADLESS_JAVA_OPTIONS: "",
        };
    // POSIX launches the JVM directly, so these properties travel as separate
    // argv items instead of the shell-split analyzeHeadless option list.
    return { JDK_JAVA_OPTIONS: "", GHIDRA_HEADLESS_JAVA_OPTIONS: "" };
};
exports.ghidraHeadlessJavaOptions = ghidraHeadlessJavaOptions;
var isAborted = function (signal) { return (signal === null || signal === void 0 ? void 0 : signal.aborted) === true; };
