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
exports.readFirmwareCommandReport = exports.runFirmwareCommand = exports.resolveFirmwareCommand = exports.firmwareToolUnavailable = void 0;
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var ProviderProcess_js_1 = require("../process/ProviderProcess.js");
var ProcessOwnership_js_1 = require("../process/ProcessOwnership.js");
var FirmwareRelease_js_1 = require("./FirmwareRelease.js");
var FirmwareFiles_js_1 = require("./FirmwareFiles.js");
/** Refuse an unmet host or tool requirement, which another target cannot satisfy. */
var firmwareToolUnavailable = function (engine, operation, reason) {
    return new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(engine, operation, reason, {
        userMessage: reason,
    });
};
exports.firmwareToolUnavailable = firmwareToolUnavailable;
/** Resolve explicitly supplied executable paths; never install or search for engines. */
var resolveFirmwareCommand = function (environment, engine, operation, files, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var variable, configured, command, sha256, cause_1, limiter, cause_2;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                variable = engine === "binwalk" ? "REA_BINWALK_COMMAND" : "REA_UNBLOB_COMMAND";
                configured = environment[variable];
                if (process.platform !== "linux" ||
                    configured === undefined ||
                    !(0, node_path_1.isAbsolute)(configured))
                    throw (0, exports.firmwareToolUnavailable)(engine, operation, "This integration requires Linux and an absolute ".concat(variable, " path to the caller-supplied tool"));
                return [4 /*yield*/, (0, promises_1.realpath)(configured).catch(function (cause) {
                        throw (0, exports.firmwareToolUnavailable)(engine, operation, "".concat(variable, " is unavailable: ").concat(cause instanceof Error ? cause.message : String(cause)));
                    })];
            case 1:
                command = _b.sent();
                _b.label = 2;
            case 2:
                _b.trys.push([2, 6, , 7]);
                return [4 /*yield*/, (0, promises_1.access)(command, node_fs_1.constants.R_OK | node_fs_1.constants.X_OK)];
            case 3:
                _b.sent();
                return [4 /*yield*/, (0, promises_1.stat)(command)];
            case 4:
                if (!(_b.sent()).isFile())
                    throw new TypeError("Configured path is not a regular file");
                return [4 /*yield*/, files.hash(command, signal)];
            case 5:
                sha256 = _b.sent();
                return [3 /*break*/, 7];
            case 6:
                cause_1 = _b.sent();
                if (cause_1 instanceof ArtifactReader_js_1.ArtifactReaderFailure)
                    throw cause_1;
                throw (0, exports.firmwareToolUnavailable)(engine, operation, "".concat(variable, " is not a readable executable regular file: ").concat(command, ": ").concat(cause_1 instanceof Error ? cause_1.message : String(cause_1)));
            case 7:
                limiter = (_a = environment.REA_FIRMWARE_PRLIMIT_COMMAND) !== null && _a !== void 0 ? _a : "/usr/bin/prlimit";
                if (!(0, node_path_1.isAbsolute)(limiter))
                    throw (0, exports.firmwareToolUnavailable)(engine, operation, "REA_FIRMWARE_PRLIMIT_COMMAND must be absolute");
                _b.label = 8;
            case 8:
                _b.trys.push([8, 11, , 12]);
                return [4 /*yield*/, (0, promises_1.access)(limiter, node_fs_1.constants.X_OK)];
            case 9:
                _b.sent();
                return [4 /*yield*/, (0, promises_1.stat)(limiter)];
            case 10:
                if (!(_b.sent()).isFile())
                    throw new TypeError("Configured path is not a regular file");
                return [3 /*break*/, 12];
            case 11:
                cause_2 = _b.sent();
                throw (0, exports.firmwareToolUnavailable)(engine, operation, "Resource limiter is not an executable regular file: ".concat(limiter, ": ").concat(cause_2 instanceof Error ? cause_2.message : String(cause_2), "; provide util-linux prlimit"));
            case 12: return [2 /*return*/, { command: command, limiter: limiter, sha256: sha256 }];
        }
    });
}); };
exports.resolveFirmwareCommand = resolveFirmwareCommand;
/** Execute one bounded provider command and verify its owned descendants have stopped. */
var runFirmwareCommand = function (context) { return __awaiter(void 0, void 0, void 0, function () {
    var engine, operation, signal, runId, spawned, diagnosticTruncated, supervisor, checkDiagnostics, failure, deadline, cause_3, stopped, snapshot;
    var _a, _b, _c, _d, _e, _f, _g, _h, _j;
    return __generator(this, function (_k) {
        switch (_k.label) {
            case 0:
                engine = context.engine, operation = context.operation, signal = context.signal;
                if (signal.aborted)
                    throw new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: signal.reason });
                runId = "rea-firmware-".concat((0, node_crypto_1.randomUUID)());
                return [4 /*yield*/, ((_a = context.launcher) !== null && _a !== void 0 ? _a : ProviderProcess_js_1.spawnOwnedProviderProcess)({
                        command: context.limiter,
                        arguments: __spreadArray([
                            "--as=".concat(FirmwareRelease_js_1.FIRMWARE_LIMITS.addressSpaceBytes),
                            "--fsize=".concat((_c = (_b = context.outputBudget) === null || _b === void 0 ? void 0 : _b.bytes) !== null && _c !== void 0 ? _c : FirmwareRelease_js_1.FIRMWARE_LIMITS.reportBytes),
                            "--core=0",
                            "--cpu=120",
                            "--",
                            context.command
                        ], context.args, true),
                        expectedCommand: null,
                        runId: runId,
                        cwd: context.cwd,
                        hostEnvironment: context.environment,
                        signal: signal,
                        env: {
                            TMPDIR: context.cwd,
                            OMP_NUM_THREADS: "1",
                            OPENBLAS_NUM_THREADS: "1",
                            RAYON_NUM_THREADS: "1",
                            NO_COLOR: "1",
                        },
                    })];
            case 1:
                spawned = _k.sent();
                diagnosticTruncated = false;
                supervisor = new ProviderProcess_js_1.ProviderProcessSupervisor(__assign(__assign({}, spawned), { ownsProcessLifetime: true, cleanup: (_d = spawned.cleanup) !== null && _d !== void 0 ? _d : (function () { return (0, ProcessOwnership_js_1.cleanupOwnedProcessGroup)(spawned.ownership); }) }), {
                    maxDiagnosticBytes: FirmwareRelease_js_1.FIRMWARE_LIMITS.diagnosticBytes,
                    onDiagnostic: function (event) {
                        if (event.type === "output" && event.truncated === true)
                            diagnosticTruncated = true;
                    },
                });
                checkDiagnostics = function () {
                    if (diagnosticTruncated) {
                        var snapshot_1 = supervisor.snapshot();
                        throw new analysisErrorCore_js_1.AnalysisOutputError(operation, "Tool diagnostics exceeded the ".concat(FirmwareRelease_js_1.FIRMWARE_LIMITS.diagnosticBytes, "-byte capture budget"), {
                            capturedOutput: {
                                stdout: snapshot_1.stdout.text,
                                stderr: snapshot_1.stderr.text,
                                truncated: true,
                            },
                        });
                    }
                };
                _k.label = 2;
            case 2:
                _k.trys.push([2, 8, , 9]);
                deadline = performance.now() + FirmwareRelease_js_1.FIRMWARE_LIMITS.timeoutMs;
                _k.label = 3;
            case 3: return [4 /*yield*/, supervisor.waitForOutputClose(100)];
            case 4:
                if (!!(_k.sent())) return [3 /*break*/, 7];
                checkDiagnostics();
                if (signal.aborted)
                    throw new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: signal.reason });
                if (performance.now() >= deadline)
                    throw new analysisErrorCore_js_1.AnalysisTimeoutError(operation, FirmwareRelease_js_1.FIRMWARE_LIMITS.timeoutMs);
                if (!(context.outputBudget !== undefined)) return [3 /*break*/, 6];
                return [4 /*yield*/, (0, FirmwareFiles_js_1.inventoryFirmwareOutput)(context.outputBudget.root, context.outputBudget.bytes, context.outputBudget.entries, operation, signal)];
            case 5:
                _k.sent();
                _k.label = 6;
            case 6: return [3 /*break*/, 3];
            case 7:
                checkDiagnostics();
                if (signal.aborted)
                    throw new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: signal.reason });
                return [3 /*break*/, 9];
            case 8:
                cause_3 = _k.sent();
                failure = cause_3;
                return [3 /*break*/, 9];
            case 9: return [4 /*yield*/, supervisor.stop()];
            case 10:
                stopped = _k.sent();
                snapshot = supervisor.snapshot();
                if (stopped.status === "incomplete") {
                    context.retainCleanup(supervisor);
                    throw new providerCleanupError_js_1.ProviderCleanupError(engine, [runId, context.cwd], {
                        reason: stopped.reason,
                        leader_pid: spawned.ownership.leaderPid,
                        process_group_id: spawned.ownership.processGroupId,
                        exit_code: (_e = snapshot.exitCode) !== null && _e !== void 0 ? _e : null,
                        signal: (_f = snapshot.signal) !== null && _f !== void 0 ? _f : null,
                        stdout: snapshot.stdout.text,
                        stderr: snapshot.stderr.text,
                        stdout_bytes: snapshot.stdout.bytes,
                        stderr_bytes: snapshot.stderr.bytes,
                        previous_error: failure instanceof Error ? failure.message : null,
                    });
                }
                if (failure !== undefined)
                    throw failure;
                if (snapshot.exitCode !== 0 &&
                    !(context.acceptReportedExtractionFailure === true &&
                        snapshot.exitCode === 1))
                    throw new providerAdapterError_js_1.ProviderAdapterError(engine, operation, {
                        diagnostics: {
                            reason: "Tool failed; inspect exit status and stderr for format, dependency, sandbox or resource-limit failures",
                            exit_code: (_g = snapshot.exitCode) !== null && _g !== void 0 ? _g : null,
                            signal: (_h = snapshot.signal) !== null && _h !== void 0 ? _h : null,
                            stdout: snapshot.stdout.text,
                            stderr: snapshot.stderr.text,
                            stdout_bytes: snapshot.stdout.bytes,
                            stderr_bytes: snapshot.stderr.bytes,
                        },
                    });
                return [2 /*return*/, {
                        stdout: snapshot.stdout,
                        stderr: snapshot.stderr,
                        exit_code: snapshot.exitCode,
                        signal: (_j = snapshot.signal) !== null && _j !== void 0 ? _j : null,
                        command: context.command,
                        args: __spreadArray([], context.args, true),
                        resource_limiter: context.limiter,
                    }];
        }
    });
}); };
exports.runFirmwareCommand = runFirmwareCommand;
/** Preserve tool failure diagnostics when an accepted exit 1 has no usable report. */
var readFirmwareCommandReport = function (context) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_4, diagnostics;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, context.files.report(context.path, context.operation, context.signal)];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                cause_4 = _a.sent();
                if (cause_4 instanceof ArtifactReader_js_1.ArtifactReaderFailure)
                    throw cause_4;
                if (context.execution.exit_code === 1)
                    throw new providerAdapterError_js_1.ProviderAdapterError(context.engine, context.operation, {
                        cause: cause_4,
                        diagnostics: {
                            reason: "Tool exited 1 without a usable analysis report; inspect stderr for startup, sandbox or dependency failures",
                            report_failure: cause_4 instanceof Error ? cause_4.message : String(cause_4),
                            exit_code: 1,
                            signal: context.execution.signal,
                            stdout: context.execution.stdout.text,
                            stderr: context.execution.stderr.text,
                            stdout_bytes: context.execution.stdout.bytes,
                            stderr_bytes: context.execution.stderr.bytes,
                        },
                    });
                diagnostics = "stdout (".concat(context.execution.stdout.bytes, " bytes): ").concat(context.execution.stdout.text, "; stderr (").concat(context.execution.stderr.bytes, " bytes): ").concat(context.execution.stderr.text);
                if (cause_4 instanceof analysisErrorCore_js_1.AnalysisOutputError)
                    throw new analysisErrorCore_js_1.AnalysisOutputError(context.operation, "".concat(cause_4.reason, "; ").concat(diagnostics), { cause: cause_4 });
                throw new analysisErrorCore_js_1.AnalysisOutputError(context.operation, "Tool did not produce the expected complete report: ".concat(context.path, "; ").concat(diagnostics), { cause: cause_4 });
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.readFirmwareCommandReport = readFirmwareCommandReport;
