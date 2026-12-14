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
exports.runPcapCommand = void 0;
var node_crypto_1 = require("node:crypto");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var OwnedCommand_js_1 = require("../process/OwnedCommand.js");
var ProcessOwnershipObservation_js_1 = require("../process/ProcessOwnershipObservation.js");
var WindowsBatchCommand_js_1 = require("../process/WindowsBatchCommand.js");
var PcapConfiguration_js_1 = require("./PcapConfiguration.js");
/** Owned process execution shared by version probes and capture reads. */
var runPcapCommand = function (options) { return __awaiter(void 0, void 0, void 0, function () {
    var operation, command, limits, signal, hostEnvironment, cleanup, batch, invocation, boundedInvocation, output, cause_1, details, diagnostic;
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
    return __generator(this, function (_m) {
        switch (_m.label) {
            case 0:
                operation = options.operation, command = options.command, limits = options.limits, signal = options.signal;
                if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                    throw new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: signal.reason });
                hostEnvironment = __assign(__assign(__assign({}, process.env), options.environment), { LC_ALL: "C", LANG: "C" });
                _m.label = 1;
            case 1:
                _m.trys.push([1, 4, , 5]);
                batch = process.platform === "win32" && (0, WindowsBatchCommand_js_1.isWindowsBatchFile)(command);
                invocation = batch
                    ? (0, WindowsBatchCommand_js_1.windowsBatchCommand)({
                        environment: hostEnvironment,
                        batchPath: command,
                        arguments: options.arguments,
                    })
                    : { command: command, arguments: options.arguments };
                boundedInvocation = ((_a = options.nativeBound) === null || _a === void 0 ? void 0 : _a.limiter) === undefined
                    ? invocation
                    : {
                        command: options.nativeBound.limiter.command,
                        arguments: __spreadArray(__spreadArray(__spreadArray([], options.nativeBound.limiter.arguments, true), [
                            invocation.command
                        ], false), invocation.arguments, true),
                    };
                // Native ownership preparation has its own bounded compiler lifecycle;
                // do not spend the tool's execution deadline rebuilding a cold SDK cache.
                return [4 /*yield*/, (0, ProcessOwnershipObservation_js_1.prepareProcessOwnershipInspection)(signal)];
            case 2:
                // Native ownership preparation has its own bounded compiler lifecycle;
                // do not spend the tool's execution deadline rebuilding a cold SDK cache.
                _m.sent();
                return [4 /*yield*/, (0, OwnedCommand_js_1.runOwnedCommand)(__assign(__assign(__assign({}, boundedInvocation), { runId: (0, node_crypto_1.randomUUID)(), hostEnvironment: hostEnvironment, windowsVerbatimArguments: batch, expectedCommand: null }), (((_b = options.nativeBound) === null || _b === void 0 ? void 0 : _b.memoryLimitBytes) === undefined
                        ? {}
                        : { memoryLimitBytes: options.nativeBound.memoryLimitBytes })), { timeoutMs: limits.timeoutMs, diagnosticBytes: limits.maxOutputBytes }, __assign(__assign(__assign({}, (signal === undefined ? {} : { signal: signal })), (options.launcher === undefined
                        ? {}
                        : { launcher: options.launcher })), { retainCleanup: function (owner, stopped) {
                            var resources = owner.launch.ownership === undefined
                                ? ["owned-process"]
                                : (0, OwnedCommand_js_1.ownedCommandResources)(owner.launch.ownership);
                            var snapshot = owner.snapshot();
                            var capturedOutput = {
                                stdout: snapshot.stdout.text,
                                stderr: snapshot.stderr.text,
                                truncated: snapshot.diagnosticTruncated === true ||
                                    snapshot.outputIncomplete === true,
                            };
                            options.retain(owner, resources, stopped.reason, capturedOutput);
                            cleanup = { reason: stopped.reason, resources: resources, capturedOutput: capturedOutput };
                        } }))];
            case 3:
                output = _m.sent();
                return [2 /*return*/, __assign({ stdout: output.stdout.text, stderr: output.stderr.text }, (cleanup === undefined ? {} : { cleanup: cleanup }))];
            case 4:
                cause_1 = _m.sent();
                if (cause_1 instanceof analysisErrorBase_js_1.AnalysisError)
                    throw cause_1;
                if (cause_1 instanceof OwnedCommand_js_1.OwnedCommandFailure &&
                    cause_1.cleanupOwner !== undefined)
                    options.retain(cause_1.cleanupOwner, cause_1.resources, (_c = cause_1.cleanupFailure) !== null && _c !== void 0 ? _c : cause_1.message, cause_1.snapshot === null
                        ? { stdout: "", stderr: "", truncated: true }
                        : {
                            stdout: cause_1.snapshot.stdout.text,
                            stderr: cause_1.snapshot.stderr.text,
                            truncated: cause_1.snapshot.diagnosticTruncated === true ||
                                cause_1.snapshot.outputIncomplete === true,
                        });
                details = __assign(__assign({ cause: cause_1 }, (cause_1 instanceof OwnedCommand_js_1.OwnedCommandFailure && cause_1.snapshot !== null
                    ? {
                        capturedOutput: {
                            stdout: cause_1.snapshot.stdout.text,
                            stderr: cause_1.snapshot.stderr.text,
                            truncated: cause_1.snapshot.diagnosticTruncated === true ||
                                cause_1.snapshot.outputIncomplete === true,
                            exit_code: (_d = cause_1.snapshot.exitCode) !== null && _d !== void 0 ? _d : null,
                            signal: (_e = cause_1.snapshot.signal) !== null && _e !== void 0 ? _e : null,
                        },
                    }
                    : {})), (cause_1 instanceof OwnedCommand_js_1.OwnedCommandFailure && cause_1.cleanupFailure !== null
                    ? {
                        cleanup: {
                            reason: cause_1.cleanupFailure,
                            resources: cause_1.resources,
                        },
                    }
                    : {}));
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) ||
                    (cause_1 instanceof OwnedCommand_js_1.OwnedCommandFailure && cause_1.reason === "cancelled"))
                    throw new analysisErrorCore_js_1.AnalysisCancelledError(operation, details);
                if (cause_1 instanceof OwnedCommand_js_1.OwnedCommandFailure &&
                    ((_f = cause_1.snapshot) === null || _f === void 0 ? void 0 : _f.memoryLimitReached) === true)
                    throw new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "memory", "The owned Windows tool tree reached its enforced committed-memory limit.", {
                        process_memory_limit_bytes: (_h = (_g = options.nativeBound) === null || _g === void 0 ? void 0 : _g.memoryLimitBytes) !== null && _h !== void 0 ? _h : null,
                    }, details);
                if (cause_1 instanceof OwnedCommand_js_1.OwnedCommandFailure &&
                    (((_j = cause_1.snapshot) === null || _j === void 0 ? void 0 : _j.signal) === "SIGXCPU" ||
                        ((_k = cause_1.snapshot) === null || _k === void 0 ? void 0 : _k.signal) === "SIGXFSZ"))
                    throw new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, cause_1.snapshot.signal === "SIGXCPU" ? "cpu" : "file-size", "Producer terminated with ".concat(cause_1.snapshot.signal, "; its exact cause is not independently established."), null, details);
                if (cause_1 instanceof OwnedCommand_js_1.OwnedCommandFailure && cause_1.reason === "timeout")
                    throw new analysisErrorCore_js_1.AnalysisTimeoutError(operation, limits.timeoutMs, details);
                if (cause_1 instanceof OwnedCommand_js_1.OwnedCommandFailure && cause_1.reason === "output-limit")
                    throw new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "memory", "Tool output exceeded its complete-output budget", { max_output_bytes: limits.maxOutputBytes }, details);
                if (cause_1 instanceof WindowsBatchCommand_js_1.WindowsBatchCommandError ||
                    (cause_1 instanceof Error &&
                        "code" in cause_1 &&
                        (cause_1.code === "ENOENT" || cause_1.code === "EACCES")))
                    throw (0, PcapConfiguration_js_1.pcapToolUnavailable)(operation, "Cannot run selected tool ".concat(command, ": ").concat(cause_1.message), details);
                diagnostic = cause_1 instanceof OwnedCommand_js_1.OwnedCommandFailure
                    ? ((_l = cause_1.snapshot) === null || _l === void 0 ? void 0 : _l.stderr.text.trim()) || cause_1.message
                    : cause_1 instanceof Error
                        ? cause_1.message
                        : String(cause_1);
                if (options.inputPath === undefined)
                    throw (0, PcapConfiguration_js_1.pcapToolUnavailable)(operation, "The selected tool ".concat(command, " cannot report its version: ").concat(diagnostic), details);
                if (options.inputPath !== undefined &&
                    /not a capture file|file.*isn't a capture file|file format.*not supported/iu.test(diagnostic))
                    throw new analysisErrorCore_js_1.AnalysisUnsupportedTargetError(operation, options.inputPath, diagnostic, details);
                throw new analysisErrorCore_js_1.AnalysisProtocolError("Packet capture tool ".concat(command, " failed: ").concat(diagnostic), details);
            case 5: return [2 /*return*/];
        }
    });
}); };
exports.runPcapCommand = runPcapCommand;
