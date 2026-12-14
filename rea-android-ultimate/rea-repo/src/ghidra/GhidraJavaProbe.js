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
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseGhidraJavaOutput = exports.probeGhidraJava = void 0;
var AnalysisClientFailure_js_1 = require("../providers/AnalysisClientFailure.js");
var node_crypto_1 = require("node:crypto");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var AnalysisCleanupLease_js_1 = require("../artifacts/AnalysisCleanupLease.js");
var DarwinProcessRunTokenReader_js_1 = require("../process/DarwinProcessRunTokenReader.js");
var OwnedCommand_js_1 = require("../process/OwnedCommand.js");
var boundedUtf8Text_js_1 = require("../process/boundedUtf8Text.js");
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var result_js_1 = require("../domain/result.js");
/**
 * Bound the Java version probe so a chatty or hostile JVM cannot force an
 * unbounded in-memory capture. Well-behaved JVMs print a few kilobytes for
 * `-XshowSettings:properties`; the same 1 MiB budget used for other Java
 * listings leaves ample headroom. A probe that exceeds the budget yields no
 * observation and is reported through the existing failed-probe path.
 */
var JAVA_PROBE_MAX_OUTPUT_BYTES = 1024 * 1024;
var JAVA_DIAGNOSTIC_STREAM_BYTES = 8192;
var capturedProbeOutput = function (observed) {
    var _a, _b;
    var stdout = (0, boundedUtf8Text_js_1.boundedUtf8Text)(observed.stdout.text, JAVA_DIAGNOSTIC_STREAM_BYTES);
    var stderr = (0, boundedUtf8Text_js_1.boundedUtf8Text)(observed.stderr.text, JAVA_DIAGNOSTIC_STREAM_BYTES);
    return {
        stdout: stdout.text,
        stderr: stderr.text,
        truncated: stdout.truncated ||
            stderr.truncated ||
            observed.diagnosticTruncated === true ||
            observed.outputIncomplete === true,
        stdout_bytes: observed.stdout.observedBytes,
        stderr_bytes: observed.stderr.observedBytes,
        exit_code: (_a = observed.exitCode) !== null && _a !== void 0 ? _a : null,
        signal: (_b = observed.signal) !== null && _b !== void 0 ? _b : null,
    };
};
var executablePath = function (path) {
    try {
        (0, node_fs_1.accessSync)(path, node_fs_1.constants.X_OK);
        return (0, node_fs_1.statSync)(path).isFile();
    }
    catch (_a) {
        return false;
    }
};
/** Admit one complete probe into its caller's durable cleanup scope. */
var probeGhidraJava = function (command, environment, options) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, options.resourceOwner.run(function () {
                        return observeGhidraJava(command, environment, options);
                    })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                cause_1 = _a.sent();
                return [2 /*return*/, (0, result_js_1.err)((0, AnalysisClientFailure_js_1.analysisClientFailureForOperation)(cause_1, "ghidra", "ghidra:java"))];
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.probeGhidraJava = probeGhidraJava;
/** Own a bounded prerequisite process, its interpretation, and exact cleanup retries. */
var observeGhidraJava = function (command, environment, options) { return __awaiter(void 0, void 0, void 0, function () {
    var interpreted, cause_2, commandFailure, preparation_1, output, primary, cleanups, cleanup_1, lease_1, supervisor_1, cleanup_2, lease_2, code, failed, _i, cleanups_1, cleanup;
    var _a, _b, _c, _d, _e, _f;
    return __generator(this, function (_g) {
        switch (_g.label) {
            case 0:
                _g.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, OwnedCommand_js_1.runOwnedCommand)({
                        command: command,
                        arguments: [
                            "-Dstdout.encoding=UTF-8",
                            "-Dstderr.encoding=UTF-8",
                            "-Dsun.stdout.encoding=UTF-8",
                            "-Dsun.stderr.encoding=UTF-8",
                            "-XX:-UsePerfData",
                            "-XshowSettings:properties",
                            "-version",
                        ],
                        runId: (0, node_crypto_1.randomUUID)(),
                        expectedCommand: null,
                        hostEnvironment: environment,
                        sweepTokenOwnedProcesses: true,
                    }, {
                        timeoutMs: (_a = options.timeoutMs) !== null && _a !== void 0 ? _a : 5000,
                        diagnosticBytes: JAVA_PROBE_MAX_OUTPUT_BYTES,
                        acceptNonZeroExit: true,
                        observeCompleted: function (snapshot) {
                            interpreted = (0, exports.parseGhidraJavaOutput)(command, snapshot);
                        },
                    }, __assign({ signal: options.signal }, (options.launcher === undefined
                        ? {}
                        : { launcher: options.launcher })))];
            case 1:
                _g.sent();
                if (interpreted === undefined)
                    throw new Error("Java command completed without an output observation");
                return [2 /*return*/, interpreted];
            case 2:
                cause_2 = _g.sent();
                commandFailure = cause_2 instanceof OwnedCommand_js_1.OwnedCommandFailure ? cause_2 : undefined;
                preparation_1 = (_b = commandFailure === null || commandFailure === void 0 ? void 0 : commandFailure.preparationFailure) !== null && _b !== void 0 ? _b : (cause_2 instanceof DarwinProcessRunTokenReader_js_1.DarwinProcessOwnershipInspectionError
                    ? cause_2
                    : undefined);
                output = (commandFailure === null || commandFailure === void 0 ? void 0 : commandFailure.snapshot) === undefined || commandFailure.snapshot === null
                    ? preparation_1 === null || preparation_1 === void 0 ? void 0 : preparation_1.capturedOutput
                    : capturedProbeOutput(commandFailure.snapshot);
                if (interpreted !== undefined &&
                    !interpreted.ok &&
                    (commandFailure === null || commandFailure === void 0 ? void 0 : commandFailure.cancellation) !== undefined)
                    Object.defineProperty(interpreted.error, "cancellation", {
                        value: commandFailure.cancellation,
                    });
                primary = void 0;
                if (interpreted !== undefined && !interpreted.ok) {
                    // A completed, invalid report remains the primary fact across cleanup-time cancellation.
                    if ((commandFailure === null || commandFailure === void 0 ? void 0 : commandFailure.cleanupOwner) === undefined &&
                        (preparation_1 === null || preparation_1 === void 0 ? void 0 : preparation_1.cleanupFailure) === undefined)
                        return [2 /*return*/, interpreted];
                    primary = probeFailureError(interpreted.error, cause_2);
                }
                else if ((commandFailure === null || commandFailure === void 0 ? void 0 : commandFailure.reason) === "cancelled" &&
                    commandFailure.cancellation !== undefined) {
                    primary = new analysisErrorCore_js_1.AnalysisCancelledError("ghidra:java", __assign(__assign({ cause: commandFailure.cancellation.reason }, (output === undefined ? {} : { capturedOutput: output })), ((interpreted === null || interpreted === void 0 ? void 0 : interpreted.ok) === true
                        ? {
                            diagnostics: {
                                java_observation: jsonValue_js_1.jsonValueSchema.parse(interpreted.value),
                            },
                        }
                        : {})));
                }
                else if ((interpreted === null || interpreted === void 0 ? void 0 : interpreted.ok) === true &&
                    (commandFailure === null || commandFailure === void 0 ? void 0 : commandFailure.cleanupOwner) !== undefined) {
                    primary = new providerAdapterError_js_1.ProviderAdapterError("ghidra", "ghidra:java", __assign(__assign({ cause: cause_2 }, (output === undefined ? {} : { capturedOutput: output })), { diagnostics: __assign({ java_observation: jsonValue_js_1.jsonValueSchema.parse(interpreted.value), stage: "cleanup" }, (commandFailure.cancellation === undefined
                            ? {}
                            : { cancellation_observed: true })) }));
                }
                else if (preparation_1 !== undefined) {
                    primary = new providerAdapterError_js_1.ProviderAdapterError("ghidra", "ghidra:java", __assign(__assign({ cause: cause_2 }, (output === undefined ? {} : { capturedOutput: output })), { diagnostics: __assign({ stage: "ownership_preparation" }, (preparation_1.compilerOutcome === undefined
                            ? {}
                            : {
                                compiler_outcome: jsonValue_js_1.jsonValueSchema.parse(preparation_1.compilerOutcome),
                            })) }));
                }
                else if (cause_2 instanceof analysisErrorBase_js_1.AnalysisError) {
                    primary = cause_2;
                }
                cleanups = [];
                if ((preparation_1 === null || preparation_1 === void 0 ? void 0 : preparation_1.cleanupFailure) !== undefined) {
                    cleanup_1 = preparation_1.cleanupFailure;
                    lease_1 = new AnalysisCleanupLease_js_1.AnalysisCleanupLease(function () { return __awaiter(void 0, void 0, void 0, function () {
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0:
                                    if (!cleanup_1.cleanupIncomplete)
                                        return [2 /*return*/];
                                    if (preparation_1.cleanupOwner === undefined)
                                        throw cleanup_1;
                                    return [4 /*yield*/, preparation_1.cleanupOwner.close()];
                                case 1:
                                    _a.sent();
                                    if (cleanup_1.cleanupIncomplete)
                                        throw cleanup_1;
                                    return [2 /*return*/];
                            }
                        });
                    }); }, cleanup_1.cleanupResources);
                    options.resourceOwner.retain({ close: function () { return lease_1.release(); } }, (_c = cleanup_1.cleanupResources[0]) !== null && _c !== void 0 ? _c : "Java prerequisite ownership preparation");
                    cleanups.push(cleanup_1);
                }
                if ((commandFailure === null || commandFailure === void 0 ? void 0 : commandFailure.cleanupOwner) !== undefined) {
                    supervisor_1 = commandFailure.cleanupOwner;
                    cleanup_2 = new providerCleanupError_js_1.ProviderCleanupError("ghidra", commandFailure.resources, __assign({ reason: (_d = commandFailure.cleanupFailure) !== null && _d !== void 0 ? _d : "Java prerequisite cleanup remains incomplete" }, (commandFailure.cleanupResult === undefined
                        ? {}
                        : {
                            process_cleanup: jsonValue_js_1.jsonValueSchema.parse(commandFailure.cleanupResult),
                        })), { cause: cause_2, operation: "ghidra:java" });
                    lease_2 = new AnalysisCleanupLease_js_1.AnalysisCleanupLease(function () { return __awaiter(void 0, void 0, void 0, function () {
                        var stopped;
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0: return [4 /*yield*/, supervisor_1.stop()];
                                case 1:
                                    stopped = _a.sent();
                                    if (stopped.status === "incomplete")
                                        throw cleanup_2;
                                    return [2 /*return*/];
                            }
                        });
                    }); }, commandFailure.resources);
                    cleanup_2.bindCleanupResourceOwner(lease_2);
                    lease_2.bindCleanupError(cleanup_2);
                    options.resourceOwner.retain({ close: function () { return lease_2.release(); } }, (_e = commandFailure.resources[0]) !== null && _e !== void 0 ? _e : "Java prerequisite process");
                    cleanups.push(cleanup_2);
                }
                if (primary === undefined) {
                    code = (commandFailure === null || commandFailure === void 0 ? void 0 : commandFailure.reason) === "timeout"
                        ? "ETIMEDOUT"
                        : (commandFailure === null || commandFailure === void 0 ? void 0 : commandFailure.reason) === "output-limit"
                            ? "ENOBUFS"
                            : systemCode((_f = commandFailure === null || commandFailure === void 0 ? void 0 : commandFailure.processError) !== null && _f !== void 0 ? _f : cause_2);
                    failed = __assign(__assign({ _tag: "GhidraJavaProbeFailure", code: code === "ENOENT" ? "runtime_missing" : "runtime_unavailable", detail: "".concat(command, ": ").concat(cause_2 instanceof Error ? cause_2.message : String(cause_2)) }, (code === undefined ? {} : { processErrorCode: code })), (output === undefined ? {} : { output: output }));
                    if ((commandFailure === null || commandFailure === void 0 ? void 0 : commandFailure.cancellation) !== undefined)
                        Object.defineProperty(failed, "cancellation", {
                            value: commandFailure.cancellation,
                        });
                    if (cleanups.length === 0)
                        return [2 /*return*/, (0, result_js_1.err)(failed)];
                    primary = probeFailureError(failed, cause_2);
                }
                for (_i = 0, cleanups_1 = cleanups; _i < cleanups_1.length; _i++) {
                    cleanup = cleanups_1[_i];
                    primary = (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(primary, cleanup, "ghidra:java").bindCleanupDependencies([primary, cleanup]);
                }
                return [2 /*return*/, (0, result_js_1.err)(primary)];
            case 3: return [2 /*return*/];
        }
    });
}); };
var systemCode = function (cause) {
    return cause instanceof Error && "code" in cause && typeof cause.code === "string"
        ? cause.code
        : undefined;
};
var probeFailureError = function (failure, cause) {
    var output = failure.output, facts = __rest(failure, ["output"]);
    return new providerAdapterError_js_1.ProviderAdapterError("ghidra", "ghidra:java", __assign(__assign({ cause: cause }, (output === undefined ? {} : { capturedOutput: output })), { diagnostics: __assign({ java_probe_failure: jsonValue_js_1.jsonValueSchema.parse(facts) }, (failure.cancellation === undefined
            ? {}
            : { cancellation_observed: true })) }));
};
/** Parse only complete command output; callers retain interruption separately. */
var parseGhidraJavaOutput = function (command, observed) {
    if (observed.exitCode !== 0 || observed.signal !== null)
        return (0, result_js_1.err)({
            _tag: "GhidraJavaProbeFailure",
            code: "runtime_unavailable",
            detail: "".concat(command, ": Java exited ").concat(String(observed.exitCode)).concat(observed.signal == null ? "" : " (".concat(observed.signal, ")")),
            output: capturedProbeOutput(observed),
        });
    var output = "".concat(observed.stdout.text, "\n").concat(observed.stderr.text);
    var version = javaProperty(output, "java.version") || null;
    var home = javaProperty(output, "java.home") || null;
    var vmName = javaProperty(output, "java.vm.name");
    var osArch = javaProperty(output, "os.arch");
    var osName = javaProperty(output, "os.name");
    var reportedBits = javaProperty(output, "sun.arch.data.model");
    var parsedBits = reportedBits !== null && /^\d+$/.test(reportedBits)
        ? Number(reportedBits)
        : null;
    var bits = parsedBits !== null && Number.isSafeInteger(parsedBits) ? parsedBits : null;
    var major = version === null ? undefined : javaMajor(version);
    if (version === null || home === null || major === undefined)
        return (0, result_js_1.err)({
            _tag: "GhidraJavaProbeFailure",
            code: "version_unresolved",
            detail: "".concat(command, ": successful Java probe did not establish a valid java.version and nonempty java.home"),
            output: capturedProbeOutput(observed),
            properties: { version: version, home: home, vmName: vmName, osArch: osArch, osName: osName, bits: bits },
        });
    return (0, result_js_1.ok)(__assign(__assign(__assign(__assign(__assign(__assign({ version: version, major: major, home: home }, (vmName === null ? {} : { vmName: vmName })), (osArch === null ? {} : { osArch: osArch })), (osName === null ? {} : { osName: osName })), { bits: bits }), (reportedBits === null || bits !== null
        ? {}
        : { unparsedBits: reportedBits })), { runtime: executablePath((process.platform === "win32" ? node_path_1.win32 : node_path_1.posix).join(home, "bin", process.platform === "win32" ? "javac.exe" : "javac"))
            ? "jdk"
            : "jre" }));
};
exports.parseGhidraJavaOutput = parseGhidraJavaOutput;
var javaProperty = function (output, name) {
    var _a, _b;
    return (_b = (_a = new RegExp("^[ \\t]*".concat(name.replaceAll(".", "\\."), "[ \\t]*=[ \\t]*([^\\r\\n]*?)[ \\t]*\\r?$"), "mu").exec(output)) === null || _a === void 0 ? void 0 : _a[1]) !== null && _b !== void 0 ? _b : null;
};
// Runtime.Version's numeric/pre-release/build grammar; Java 8 used 1.8.0_... .
// https://docs.oracle.com/en/java/javase/24/docs/api/java.base/java/lang/Runtime.Version.html
var javaMajor = function (version) {
    var _a, _b;
    var legacy = /^1\.([1-8])(?:\.[0-9]+)*(?:_[0-9]+)?(?:-[-a-zA-Z0-9.]+)?$/u.exec(version);
    if ((legacy === null || legacy === void 0 ? void 0 : legacy[1]) !== undefined)
        return Number(legacy[1]);
    var modern = /^(?<number>[1-9][0-9]*(?:(?:\.0)*\.[1-9][0-9]*)*)(?:(?:-[a-zA-Z0-9]+)?\+(?<build>0|[1-9][0-9]*)(?:-[-a-zA-Z0-9.]+)?|-[a-zA-Z0-9]+(?:-[-a-zA-Z0-9.]+)?|\+-[-a-zA-Z0-9.]+)?$/u.exec(version);
    var number = (_a = modern === null || modern === void 0 ? void 0 : modern.groups) === null || _a === void 0 ? void 0 : _a.number;
    if (number === undefined)
        return undefined;
    var parts = number.split(".").map(Number);
    var build = (_b = modern === null || modern === void 0 ? void 0 : modern.groups) === null || _b === void 0 ? void 0 : _b.build;
    // Runtime.Version parses numeric components and the build as Java integers.
    if (__spreadArray(__spreadArray([], parts, true), (build === undefined ? [] : [Number(build)]), true).some(function (value) { return !Number.isSafeInteger(value) || value > 0x7fffffff; }))
        return undefined;
    return parts[0];
};
