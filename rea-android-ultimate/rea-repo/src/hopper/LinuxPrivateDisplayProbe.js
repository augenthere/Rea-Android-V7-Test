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
Object.defineProperty(exports, "__esModule", { value: true });
exports.runLinuxPrivateDisplayProbe = exports.selectLinuxPrivateDisplayStrategy = void 0;
var node_crypto_1 = require("node:crypto");
var hopperStartupFailure_js_1 = require("../domain/hopperStartupFailure.js");
var ProcessOwnership_js_1 = require("../process/ProcessOwnership.js");
var ProviderProcess_js_1 = require("../process/ProviderProcess.js");
var LinuxPrivateDisplayDiagnostic_js_1 = require("./LinuxPrivateDisplayDiagnostic.js");
var PYTHON_PATH = "/usr/bin/python3";
var UNSHARE_PATH = "/usr/bin/unshare";
var DEFAULT_PROBE_TIMEOUT_MS = 5000;
var isAborted = function (signal) {
    return (signal === null || signal === void 0 ? void 0 : signal.aborted) === true;
};
/** Probe the exact Xvfb boundary and select the least-privileged viable strategy. */
var selectLinuxPrivateDisplayStrategy = function (options) { return __awaiter(void 0, void 0, void 0, function () {
    var timeoutMs, runner, direct, isolated;
    var _a, _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                timeoutMs = (_a = options.timeoutMs) !== null && _a !== void 0 ? _a : DEFAULT_PROBE_TIMEOUT_MS;
                runner = (_b = options.runProbe) !== null && _b !== void 0 ? _b : exports.runLinuxPrivateDisplayProbe;
                return [4 /*yield*/, evaluatedProbe("direct", options, timeoutMs, runner)];
            case 1:
                direct = _c.sent();
                if (direct.ok)
                    return [2 /*return*/, direct];
                if (direct.diagnostic.failure_code !== "x11_socket_directory_unusable")
                    return [2 /*return*/, unavailable(direct.diagnostic)];
                return [4 /*yield*/, evaluatedProbe("user-mount-namespace", options, timeoutMs, runner)];
            case 2:
                isolated = _c.sent();
                if (!isolated.ok)
                    return [2 /*return*/, unavailable(__assign(__assign({}, direct.diagnostic), { strategy: "unavailable", reason: "namespace_unavailable", fallback_reason: isolated.diagnostic.reason, effective_socket_directory_mode: isolated.diagnostic.effective_socket_directory_mode, effective_mount_read_only: isolated.diagnostic.effective_mount_read_only, xvfb_stderr_bytes: isolated.diagnostic.xvfb_stderr_bytes }))];
                return [2 /*return*/, {
                        ok: true,
                        strategy: "user-mount-namespace",
                        diagnostic: __assign(__assign({}, isolated.diagnostic), { socket_directory_mode: direct.diagnostic.socket_directory_mode, mount_read_only: direct.diagnostic.mount_read_only, fallback_reason: null }),
                    }];
        }
    });
}); };
exports.selectLinuxPrivateDisplayStrategy = selectLinuxPrivateDisplayStrategy;
/** Run one helper probe in an owned process group and retain its full diagnostics. */
var runLinuxPrivateDisplayProbe = function (strategy, options) { return __awaiter(void 0, void 0, void 0, function () {
    var command, started, cause_1, launch, supervisor, outcome, cleanupIncomplete, stopped, snapshot;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (isAborted(options.signal))
                    return [2 /*return*/, emptyProcessResult("cancelled")];
                command = privateDisplayProbeCommand(options.helperPath, strategy);
                _a.label = 1;
            case 1:
                _a.trys.push([1, 3, , 4]);
                return [4 /*yield*/, (0, ProviderProcess_js_1.spawnOwnedProviderProcess)(__assign(__assign({ command: command.command, arguments: command.arguments, runId: (0, node_crypto_1.randomUUID)(), expectedCommand: null }, (options.environment === undefined
                        ? {}
                        : { hostEnvironment: options.environment })), (options.signal === undefined ? {} : { signal: options.signal })))];
            case 2:
                started = _a.sent();
                return [3 /*break*/, 4];
            case 3:
                cause_1 = _a.sent();
                // best-effort cleanup: probe spawn failure is reported as launch-failed.
                void cause_1;
                return [2 /*return*/, emptyProcessResult(isAborted(options.signal) ? "cancelled" : "launch-failed")];
            case 4:
                launch = {
                    process: started.process,
                    ownsProcessLifetime: true,
                    cleanup: function () { return (0, ProcessOwnership_js_1.cleanupOwnedProcessGroup)(started.ownership); },
                };
                supervisor = new ProviderProcess_js_1.ProviderProcessSupervisor(launch);
                return [4 /*yield*/, waitForProbeOutputClose(supervisor, options.timeoutMs, options.signal)];
            case 5:
                outcome = _a.sent();
                cleanupIncomplete = false;
                if (!(outcome !== "exit")) return [3 /*break*/, 7];
                return [4 /*yield*/, supervisor.stop()];
            case 6:
                stopped = _a.sent();
                cleanupIncomplete = stopped.status === "incomplete";
                return [3 /*break*/, 8];
            case 7:
                supervisor.dispose();
                _a.label = 8;
            case 8:
                snapshot = supervisor.snapshot();
                return [2 /*return*/, {
                        outcome: outcome === "exit"
                            ? "exited"
                            : outcome === "timeout"
                                ? "timed-out"
                                : "cancelled",
                        exitCode: snapshot.exitCode,
                        stderr: snapshot.stderr.text,
                        stderrBytes: snapshot.stderr.bytes,
                        cleanupIncomplete: cleanupIncomplete,
                    }];
        }
    });
}); };
exports.runLinuxPrivateDisplayProbe = runLinuxPrivateDisplayProbe;
var privateDisplayProbeCommand = function (helperPath, strategy) {
    return strategy === "direct"
        ? {
            command: PYTHON_PATH,
            arguments: [helperPath, "--probe", "--strategy", "direct"],
        }
        : {
            command: UNSHARE_PATH,
            arguments: [
                "--user",
                "--map-root-user",
                "--mount",
                "--propagation",
                "private",
                PYTHON_PATH,
                helperPath,
                "--probe",
                "--strategy",
                "user-mount-namespace",
                "--mount-private-x11",
            ],
        };
};
var evaluatedProbe = function (strategy, options, timeoutMs, runner) { return __awaiter(void 0, void 0, void 0, function () {
    var processResult, cause_2, parsed, diagnostic;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, runner(strategy, __assign(__assign(__assign({ helperPath: options.helperPath }, (options.environment === undefined
                        ? {}
                        : { environment: options.environment })), { timeoutMs: timeoutMs }), (options.signal === undefined ? {} : { signal: options.signal })))];
            case 1:
                processResult = _a.sent();
                return [3 /*break*/, 3];
            case 2:
                cause_2 = _a.sent();
                // Runner failure is reported with the synthetic probe_failed diagnostic.
                void cause_2;
                return [2 /*return*/, {
                        ok: false,
                        diagnostic: syntheticDiagnostic(strategy, "probe_failed"),
                    }];
            case 3:
                if (processResult.outcome === "cancelled")
                    return [2 /*return*/, {
                            ok: false,
                            diagnostic: syntheticDiagnostic(strategy, "cancelled"),
                        }];
                if (processResult.outcome === "timed-out")
                    return [2 /*return*/, {
                            ok: false,
                            diagnostic: syntheticDiagnostic(strategy, "probe_timeout"),
                        }];
                if (processResult.outcome === "launch-failed")
                    return [2 /*return*/, {
                            ok: false,
                            diagnostic: syntheticDiagnostic(strategy, "probe_failed"),
                        }];
                if (processResult.cleanupIncomplete)
                    return [2 /*return*/, {
                            ok: false,
                            diagnostic: syntheticDiagnostic(strategy, "cleanup_incomplete"),
                        }];
                parsed = (0, LinuxPrivateDisplayDiagnostic_js_1.parseLinuxPrivateDisplayDiagnostic)(processResult.stderr);
                if (!parsed.ok)
                    return [2 /*return*/, {
                            ok: false,
                            diagnostic: syntheticDiagnostic(strategy, parsed.reason),
                        }];
                diagnostic = parsed.value;
                if (diagnostic.strategy !== strategy ||
                    diagnostic.operation !== "probe" ||
                    !exitMatchesDiagnostic(processResult.exitCode, diagnostic))
                    return [2 /*return*/, {
                            ok: false,
                            diagnostic: syntheticDiagnostic(strategy, "diagnostic_malformed"),
                        }];
                return [2 /*return*/, diagnostic.status === "ready"
                        ? { ok: true, strategy: strategy, diagnostic: diagnostic }
                        : { ok: false, diagnostic: diagnostic }];
        }
    });
}); };
var exitMatchesDiagnostic = function (exitCode, diagnostic) {
    return diagnostic.status === "ready"
        ? exitCode === 0
        : (0, hopperStartupFailure_js_1.hopperStartupExitCode)(diagnostic.failure_code) === exitCode;
};
var syntheticDiagnostic = function (strategy, reason, failureCode) {
    if (failureCode === void 0) { failureCode = "private_display_unavailable"; }
    return ({
        component: "hopper_private_display",
        operation: "probe",
        status: "error",
        failure_code: failureCode,
        reason: reason,
        socket_directory: "/tmp/.X11-unix",
        socket_directory_mode: null,
        mount_read_only: null,
        effective_socket_directory_mode: null,
        effective_mount_read_only: null,
        wsl: false,
        strategy: strategy,
        fallback_reason: null,
        xvfb_stderr_bytes: 0,
    });
};
var unavailable = function (diagnostic) {
    var _a;
    return ({
        ok: false,
        strategy: "unavailable",
        exitCode: (_a = (0, hopperStartupFailure_js_1.hopperStartupExitCode)(diagnostic.failure_code)) !== null && _a !== void 0 ? _a : 70,
        diagnostic: __assign(__assign({}, diagnostic), { strategy: "unavailable" }),
    });
};
var emptyProcessResult = function (outcome) { return ({
    outcome: outcome,
    exitCode: undefined,
    stderr: "",
    stderrBytes: 0,
    cleanupIncomplete: false,
}); };
var waitForProbeOutputClose = function (supervisor, timeoutMs, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var releaseAbort, aborted;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                    return [2 /*return*/, "cancelled"];
                aborted = new Promise(function (resolve) {
                    if (signal === undefined)
                        return;
                    var listener = function () { return resolve("cancelled"); };
                    signal.addEventListener("abort", listener, { once: true });
                    releaseAbort = function () { return signal.removeEventListener("abort", listener); };
                });
                _a.label = 1;
            case 1:
                _a.trys.push([1, , 3, 4]);
                return [4 /*yield*/, Promise.race([
                        supervisor
                            .waitForOutputClose(Math.max(1, timeoutMs))
                            .then(function (closed) { return (closed ? "exit" : "timeout"); }),
                        aborted,
                    ])];
            case 2: return [2 /*return*/, _a.sent()];
            case 3:
                releaseAbort === null || releaseAbort === void 0 ? void 0 : releaseAbort();
                return [7 /*endfinally*/];
            case 4: return [2 /*return*/];
        }
    });
}); };
