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
var _ProviderProcessSupervisor_instances, _ProviderProcessSupervisor_options, _ProviderProcessSupervisor_stdout, _ProviderProcessSupervisor_stderr, _ProviderProcessSupervisor_exit, _ProviderProcessSupervisor_outputClose, _ProviderProcessSupervisor_outputClosed, _ProviderProcessSupervisor_stdoutObservedBytes, _ProviderProcessSupervisor_stderrObservedBytes, _ProviderProcessSupervisor_diagnosticTruncated, _ProviderProcessSupervisor_onStdout, _ProviderProcessSupervisor_onStderr, _ProviderProcessSupervisor_onStdoutError, _ProviderProcessSupervisor_onStderrError, _ProviderProcessSupervisor_onExit, _ProviderProcessSupervisor_onClose, _ProviderProcessSupervisor_onError, _ProviderProcessSupervisor_exitObservation, _ProviderProcessSupervisor_stopPromise, _ProviderProcessSupervisor_disposed, _ProviderProcessSupervisor_maxDiagnosticBytes, _ProviderProcessSupervisor_outputEpoch, _ProviderProcessSupervisor_stop, _ProviderProcessSupervisor_stopWithin, _ProviderProcessSupervisor_ownedCleanup, _ProviderProcessSupervisor_signal, _ProviderProcessSupervisor_attach, _ProviderProcessSupervisor_recordStreamError, _ProviderProcessSupervisor_capture, _ProviderProcessSupervisor_recordExit, _ProcessOutputCapture_instances, _ProcessOutputCapture_chunks, _ProcessOutputCapture_bytes, _ProcessOutputCapture_snapshotBuffer;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProviderProcessSupervisor = exports.spawnOwnedProviderProcess = void 0;
var node_child_process_1 = require("node:child_process");
var WindowsOwnedProcess_js_1 = require("../windows/WindowsOwnedProcess.js");
var ProcessOwnershipObservation_js_1 = require("./ProcessOwnershipObservation.js");
var DEFAULT_TERMINATION_GRACE_MS = 250;
var DEFAULT_KILL_GRACE_MS = 1000;
var outputCheckpoints = new WeakMap();
/**
 * Spawn a provider in an owned Windows job or dedicated POSIX process group.
 *
 * The caller remains responsible for persisting any ownership manifest and for
 * selecting provider-specific command arguments or environment values.
 */
var spawnOwnedProviderProcess = function (options) { return __awaiter(void 0, void 0, void 0, function () {
    var platform, sweepTokenOwnedProcesses, captureBaseline, capture, hostEnvironment, environment, child_1, child, pid, ownership;
    var _a, _b, _c, _d, _e, _f, _g, _h, _j;
    return __generator(this, function (_k) {
        switch (_k.label) {
            case 0:
                (_a = options.signal) === null || _a === void 0 ? void 0 : _a.throwIfAborted();
                return [4 /*yield*/, (0, ProcessOwnershipObservation_js_1.prepareProcessOwnershipInspection)(options.signal)];
            case 1:
                _k.sent();
                (_b = options.signal) === null || _b === void 0 ? void 0 : _b.throwIfAborted();
                platform = (_c = options.platform) !== null && _c !== void 0 ? _c : process.platform;
                sweepTokenOwnedProcesses = options.sweepTokenOwnedProcesses === true && platform !== "win32";
                if (!sweepTokenOwnedProcesses) return [3 /*break*/, 3];
                capture = ProcessOwnershipObservation_js_1.systemProcessOwnershipHost.captureBaseline;
                if (capture === undefined)
                    throw new Error("Process ownership baseline is unavailable on this host");
                return [4 /*yield*/, capture(options.signal)];
            case 2:
                captureBaseline = _k.sent();
                (_d = options.signal) === null || _d === void 0 ? void 0 : _d.throwIfAborted();
                _k.label = 3;
            case 3:
                hostEnvironment = (_e = options.hostEnvironment) !== null && _e !== void 0 ? _e : process.env;
                environment = __assign(__assign(__assign({}, hostEnvironment), options.env), { REA_PROCESS_RUN_ID: options.runId });
                if (platform === "win32" && process.platform === "win32") {
                    child_1 = new WindowsOwnedProcess_js_1.WindowsOwnedProcess(options.command, options.arguments, options.cwd, environment, (_f = options.windowsVerbatimArguments) !== null && _f !== void 0 ? _f : false, __assign({ protocolStdin: options.stdin === "pipe" }, (options.memoryLimitBytes === undefined
                        ? {}
                        : { memoryLimitBytes: options.memoryLimitBytes })));
                    return [2 /*return*/, {
                            process: child_1,
                            ownership: {
                                runId: options.runId,
                                leaderPid: child_1.pid,
                                processGroupId: child_1.pid,
                                expectedParentPid: process.pid,
                            },
                            cleanup: function () { return child_1.cleanup(); },
                        }];
                }
                if (options.memoryLimitBytes !== undefined)
                    throw new Error("Owned process memory limits require the Windows Job Object launcher; no limit can be enforced on this host.");
                child = (0, node_child_process_1.spawn)(options.command, __spreadArray([], options.arguments, true), __assign({ shell: false, windowsHide: true, stdio: [(_g = options.stdin) !== null && _g !== void 0 ? _g : "ignore", "pipe", "pipe"], detached: platform !== "win32", windowsVerbatimArguments: (_h = options.windowsVerbatimArguments) !== null && _h !== void 0 ? _h : false, env: environment }, (options.cwd === undefined ? {} : { cwd: options.cwd })));
                return [4 /*yield*/, waitForSpawn(child)];
            case 4:
                _k.sent();
                pid = child.pid;
                if (pid === undefined)
                    throw new Error("Provider launcher has no process ID");
                ownership = __assign(__assign({ runId: options.runId, leaderPid: pid, processGroupId: pid, expectedParentPid: process.pid }, (sweepTokenOwnedProcesses
                    ? {
                        sweepTokenOwnedProcesses: true,
                        captureBaseline: captureBaseline,
                    }
                    : {})), (options.expectedCommand === null
                    ? {}
                    : { expectedCommand: (_j = options.expectedCommand) !== null && _j !== void 0 ? _j : options.command }));
                return [2 /*return*/, { process: child, ownership: ownership }];
        }
    });
}); };
exports.spawnOwnedProviderProcess = spawnOwnedProviderProcess;
/**
 * Supervises only generic process resources; wire protocol remains adapter-owned.
 *
 * Output retention is complete per stream; adapters own resource budgets. Stop
 * first honors token-verified group cleanup when supplied, otherwise it uses a
 * bounded TERM-to-KILL escalation for a directly owned child.
 */
var ProviderProcessSupervisor = /** @class */ (function () {
    function ProviderProcessSupervisor(launch, options) {
        if (options === void 0) { options = {}; }
        var _this = this;
        _ProviderProcessSupervisor_instances.add(this);
        this.launch = launch;
        _ProviderProcessSupervisor_options.set(this, void 0);
        _ProviderProcessSupervisor_stdout.set(this, new ProcessOutputCapture());
        _ProviderProcessSupervisor_stderr.set(this, new ProcessOutputCapture());
        _ProviderProcessSupervisor_exit.set(this, deferred());
        _ProviderProcessSupervisor_outputClose.set(this, deferred());
        _ProviderProcessSupervisor_outputClosed.set(this, false);
        _ProviderProcessSupervisor_stdoutObservedBytes.set(this, 0);
        _ProviderProcessSupervisor_stderrObservedBytes.set(this, 0);
        _ProviderProcessSupervisor_diagnosticTruncated.set(this, false);
        _ProviderProcessSupervisor_onStdout.set(this, function (chunk) {
            __classPrivateFieldGet(_this, _ProviderProcessSupervisor_instances, "m", _ProviderProcessSupervisor_capture).call(_this, "stdout", __classPrivateFieldGet(_this, _ProviderProcessSupervisor_stdout, "f"), chunk);
        });
        _ProviderProcessSupervisor_onStderr.set(this, function (chunk) {
            __classPrivateFieldGet(_this, _ProviderProcessSupervisor_instances, "m", _ProviderProcessSupervisor_capture).call(_this, "stderr", __classPrivateFieldGet(_this, _ProviderProcessSupervisor_stderr, "f"), chunk);
        });
        _ProviderProcessSupervisor_onStdoutError.set(this, function (cause) {
            __classPrivateFieldGet(_this, _ProviderProcessSupervisor_instances, "m", _ProviderProcessSupervisor_recordStreamError).call(_this, "stdout", cause);
        });
        _ProviderProcessSupervisor_onStderrError.set(this, function (cause) {
            __classPrivateFieldGet(_this, _ProviderProcessSupervisor_instances, "m", _ProviderProcessSupervisor_recordStreamError).call(_this, "stderr", cause);
        });
        _ProviderProcessSupervisor_onExit.set(this, function (code, signal) {
            __classPrivateFieldGet(_this, _ProviderProcessSupervisor_instances, "m", _ProviderProcessSupervisor_recordExit).call(_this, code, signal);
        });
        _ProviderProcessSupervisor_onClose.set(this, function (code, signal) {
            __classPrivateFieldGet(_this, _ProviderProcessSupervisor_instances, "m", _ProviderProcessSupervisor_recordExit).call(_this, code, signal);
            __classPrivateFieldSet(_this, _ProviderProcessSupervisor_outputClosed, true, "f");
            __classPrivateFieldGet(_this, _ProviderProcessSupervisor_outputClose, "f").resolve(undefined);
        });
        _ProviderProcessSupervisor_onError.set(this, function (cause) {
            var _a, _b;
            (_b = (_a = __classPrivateFieldGet(_this, _ProviderProcessSupervisor_options, "f")).onDiagnostic) === null || _b === void 0 ? void 0 : _b.call(_a, {
                type: "error",
                message: cause.message,
                cause: cause,
            });
        });
        _ProviderProcessSupervisor_exitObservation.set(this, void 0);
        _ProviderProcessSupervisor_stopPromise.set(this, void 0);
        _ProviderProcessSupervisor_disposed.set(this, false);
        _ProviderProcessSupervisor_maxDiagnosticBytes.set(this, void 0);
        _ProviderProcessSupervisor_outputEpoch.set(this, 0);
        __classPrivateFieldSet(this, _ProviderProcessSupervisor_options, options, "f");
        __classPrivateFieldSet(this, _ProviderProcessSupervisor_maxDiagnosticBytes, options.maxDiagnosticBytes, "f");
        if (options.captureStdout !== false)
            __classPrivateFieldGet(this, _ProviderProcessSupervisor_instances, "m", _ProviderProcessSupervisor_attach).call(this, launch.process.stdout, "stdout");
        __classPrivateFieldGet(this, _ProviderProcessSupervisor_instances, "m", _ProviderProcessSupervisor_attach).call(this, launch.process.stderr, "stderr");
        launch.process.once("exit", __classPrivateFieldGet(this, _ProviderProcessSupervisor_onExit, "f"));
        launch.process.once("close", __classPrivateFieldGet(this, _ProviderProcessSupervisor_onClose, "f"));
        launch.process.on("error", __classPrivateFieldGet(this, _ProviderProcessSupervisor_onError, "f"));
        if (launch.process.exitCode !== null || launch.process.signalCode !== null)
            __classPrivateFieldGet(this, _ProviderProcessSupervisor_instances, "m", _ProviderProcessSupervisor_recordExit).call(this, launch.process.exitCode, launch.process.signalCode);
    }
    /**
     * Recorded process exit without concatenating retained stream diagnostics.
     * Undefined until exit or close is observed.
     */
    ProviderProcessSupervisor.prototype.observedExit = function () {
        var exit = __classPrivateFieldGet(this, _ProviderProcessSupervisor_exitObservation, "f");
        if (exit === undefined)
            return undefined;
        return { code: exit.code, signal: exit.signal };
    };
    /** Latest retained output and exit observation, with explicit configured truncation. */
    ProviderProcessSupervisor.prototype.snapshot = function () {
        var _a, _b;
        var outputIncomplete = this.launch.process.outputIncomplete === true;
        return __assign(__assign(__assign(__assign({}, (__classPrivateFieldGet(this, _ProviderProcessSupervisor_diagnosticTruncated, "f") || outputIncomplete
            ? { diagnosticTruncated: true }
            : {})), { stdout: __classPrivateFieldGet(this, _ProviderProcessSupervisor_stdout, "f").snapshot(__classPrivateFieldGet(this, _ProviderProcessSupervisor_stdoutObservedBytes, "f")), stderr: __classPrivateFieldGet(this, _ProviderProcessSupervisor_stderr, "f").snapshot(__classPrivateFieldGet(this, _ProviderProcessSupervisor_stderrObservedBytes, "f")), exitCode: (_a = __classPrivateFieldGet(this, _ProviderProcessSupervisor_exitObservation, "f")) === null || _a === void 0 ? void 0 : _a.code, signal: (_b = __classPrivateFieldGet(this, _ProviderProcessSupervisor_exitObservation, "f")) === null || _b === void 0 ? void 0 : _b.signal }), (this.launch.process.memoryLimitReached === true
            ? { memoryLimitReached: true }
            : {})), (outputIncomplete ? { outputIncomplete: true } : {}));
    };
    /** Mark the current raw-byte position without copying or retaining output. */
    ProviderProcessSupervisor.prototype.checkpointOutput = function () {
        var checkpoint = Object.freeze({});
        outputCheckpoints.set(checkpoint, {
            owner: this,
            epoch: __classPrivateFieldGet(this, _ProviderProcessSupervisor_outputEpoch, "f"),
            stdout: __classPrivateFieldGet(this, _ProviderProcessSupervisor_stdoutObservedBytes, "f"),
            stderr: __classPrivateFieldGet(this, _ProviderProcessSupervisor_stderrObservedBytes, "f"),
        });
        return checkpoint;
    };
    /** Snapshot only bytes produced after a valid checkpoint on this supervisor. */
    ProviderProcessSupervisor.prototype.snapshotOutputSince = function (checkpoint) {
        var _a, _b, _c, _d;
        var position = typeof checkpoint === "object" && checkpoint !== null
            ? outputCheckpoints.get(checkpoint)
            : undefined;
        if (position === undefined ||
            position.owner !== this ||
            position.epoch !== __classPrivateFieldGet(this, _ProviderProcessSupervisor_outputEpoch, "f"))
            return {
                snapshot: {
                    stdout: { text: "", bytes: 0, observedBytes: 0 },
                    stderr: { text: "", bytes: 0, observedBytes: 0 },
                    exitCode: (_a = __classPrivateFieldGet(this, _ProviderProcessSupervisor_exitObservation, "f")) === null || _a === void 0 ? void 0 : _a.code,
                    signal: (_b = __classPrivateFieldGet(this, _ProviderProcessSupervisor_exitObservation, "f")) === null || _b === void 0 ? void 0 : _b.signal,
                    outputIncomplete: true,
                    diagnosticTruncated: true,
                },
                complete: false,
            };
        var stdout = __classPrivateFieldGet(this, _ProviderProcessSupervisor_stdout, "f").snapshotRange(position.stdout, __classPrivateFieldGet(this, _ProviderProcessSupervisor_stdoutObservedBytes, "f"));
        var stderr = __classPrivateFieldGet(this, _ProviderProcessSupervisor_stderr, "f").snapshotRange(position.stderr, __classPrivateFieldGet(this, _ProviderProcessSupervisor_stderrObservedBytes, "f"));
        var incomplete = stdout.complete === false ||
            stderr.complete === false ||
            this.launch.process.outputIncomplete === true;
        return {
            snapshot: __assign(__assign(__assign(__assign({}, (incomplete || __classPrivateFieldGet(this, _ProviderProcessSupervisor_diagnosticTruncated, "f")
                ? { diagnosticTruncated: true }
                : {})), { stdout: stdout.stream, stderr: stderr.stream, exitCode: (_c = __classPrivateFieldGet(this, _ProviderProcessSupervisor_exitObservation, "f")) === null || _c === void 0 ? void 0 : _c.code, signal: (_d = __classPrivateFieldGet(this, _ProviderProcessSupervisor_exitObservation, "f")) === null || _d === void 0 ? void 0 : _d.signal }), (this.launch.process.memoryLimitReached === true
                ? { memoryLimitReached: true }
                : {})), (incomplete ? { outputIncomplete: true } : {})),
            complete: !incomplete && !__classPrivateFieldGet(this, _ProviderProcessSupervisor_diagnosticTruncated, "f"),
        };
    };
    /** Begin a new observation on a retained process without retaining earlier output. */
    ProviderProcessSupervisor.prototype.resetOutput = function () {
        __classPrivateFieldSet(this, _ProviderProcessSupervisor_outputEpoch, __classPrivateFieldGet(this, _ProviderProcessSupervisor_outputEpoch, "f") + 1, "f");
        __classPrivateFieldGet(this, _ProviderProcessSupervisor_stdout, "f").reset();
        __classPrivateFieldGet(this, _ProviderProcessSupervisor_stderr, "f").reset();
        __classPrivateFieldSet(this, _ProviderProcessSupervisor_stdoutObservedBytes, 0, "f");
        __classPrivateFieldSet(this, _ProviderProcessSupervisor_stderrObservedBytes, 0, "f");
        __classPrivateFieldSet(this, _ProviderProcessSupervisor_diagnosticTruncated, false, "f");
    };
    /** Wait for process exit up to a caller-owned bounded interval. */
    ProviderProcessSupervisor.prototype.waitForExit = function (timeoutMs) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, waitForProcessEvent(__classPrivateFieldGet(this, _ProviderProcessSupervisor_exitObservation, "f") !== undefined, __classPrivateFieldGet(this, _ProviderProcessSupervisor_exit, "f").promise, timeoutMs)];
            });
        });
    };
    /** Wait until output streams close; WindowsOwnedProcess closes only after its whole Job Object settles. */
    ProviderProcessSupervisor.prototype.waitForOutputClose = function (timeoutMs, signal) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, waitForProcessEvent(__classPrivateFieldGet(this, _ProviderProcessSupervisor_outputClosed, "f"), __classPrivateFieldGet(this, _ProviderProcessSupervisor_outputClose, "f").promise, timeoutMs, signal)];
            });
        });
    };
    /** Bound additional retained bytes while still draining all later output. */
    ProviderProcessSupervisor.prototype.limitAdditionalOutputBytes = function (maxBytes) {
        if (!Number.isSafeInteger(maxBytes) || maxBytes < 0)
            throw new RangeError("Additional output limit must be a non-negative safe integer.");
        var retained = __classPrivateFieldGet(this, _ProviderProcessSupervisor_stdout, "f").bytes + __classPrivateFieldGet(this, _ProviderProcessSupervisor_stderr, "f").bytes;
        var requestedLimit = Math.min(Number.MAX_SAFE_INTEGER, retained + maxBytes);
        __classPrivateFieldSet(this, _ProviderProcessSupervisor_maxDiagnosticBytes, __classPrivateFieldGet(this, _ProviderProcessSupervisor_maxDiagnosticBytes, "f") === undefined
            ? requestedLimit
            : Math.min(__classPrivateFieldGet(this, _ProviderProcessSupervisor_maxDiagnosticBytes, "f"), requestedLimit), "f");
    };
    /** Unreference inherited output pipes without closing streams shared with descendants. */
    ProviderProcessSupervisor.prototype.unrefOutputStreams = function () {
        for (var _i = 0, _a = [
            this.launch.process.stdout,
            this.launch.process.stderr,
        ]; _i < _a.length; _i++) {
            var stream = _a[_i];
            var unref = stream === null || stream === void 0 ? void 0 : stream.unref;
            unref === null || unref === void 0 ? void 0 : unref.call(stream);
        }
    };
    /** Share each stop attempt; incomplete cleanup retains ownership and permits retry. */
    ProviderProcessSupervisor.prototype.stop = function (options) {
        var _this = this;
        var _a;
        if (options === void 0) { options = {}; }
        __classPrivateFieldSet(this, _ProviderProcessSupervisor_stopPromise, (_a = __classPrivateFieldGet(this, _ProviderProcessSupervisor_stopPromise, "f")) !== null && _a !== void 0 ? _a : __classPrivateFieldGet(this, _ProviderProcessSupervisor_instances, "m", _ProviderProcessSupervisor_stop).call(this, options).then(function (result) {
            if (result.status === "incomplete")
                __classPrivateFieldSet(_this, _ProviderProcessSupervisor_stopPromise, undefined, "f");
            return result;
        }), "f");
        return __classPrivateFieldGet(this, _ProviderProcessSupervisor_stopPromise, "f");
    };
    /** Detach capture and process listeners after an adapter releases ownership. */
    ProviderProcessSupervisor.prototype.dispose = function () {
        var _a, _b, _c, _d;
        if (__classPrivateFieldGet(this, _ProviderProcessSupervisor_disposed, "f"))
            return;
        __classPrivateFieldSet(this, _ProviderProcessSupervisor_disposed, true, "f");
        (_a = this.launch.process.stdout) === null || _a === void 0 ? void 0 : _a.off("data", __classPrivateFieldGet(this, _ProviderProcessSupervisor_onStdout, "f"));
        (_b = this.launch.process.stdout) === null || _b === void 0 ? void 0 : _b.off("error", __classPrivateFieldGet(this, _ProviderProcessSupervisor_onStdoutError, "f"));
        (_c = this.launch.process.stderr) === null || _c === void 0 ? void 0 : _c.off("data", __classPrivateFieldGet(this, _ProviderProcessSupervisor_onStderr, "f"));
        (_d = this.launch.process.stderr) === null || _d === void 0 ? void 0 : _d.off("error", __classPrivateFieldGet(this, _ProviderProcessSupervisor_onStderrError, "f"));
        this.launch.process.off("exit", __classPrivateFieldGet(this, _ProviderProcessSupervisor_onExit, "f"));
        this.launch.process.off("close", __classPrivateFieldGet(this, _ProviderProcessSupervisor_onClose, "f"));
        this.launch.process.off("error", __classPrivateFieldGet(this, _ProviderProcessSupervisor_onError, "f"));
    };
    /** Release event-loop references so incomplete cleanup does not prevent host exit. */
    ProviderProcessSupervisor.prototype.unref = function () {
        var _a, _b, _c, _d, _e, _f, _g;
        var process = this.launch.process;
        (_a = process.unref) === null || _a === void 0 ? void 0 : _a.call(process);
        (_c = (_b = process.stdin) === null || _b === void 0 ? void 0 : _b.unref) === null || _c === void 0 ? void 0 : _c.call(_b);
        (_e = (_d = process.stdout) === null || _d === void 0 ? void 0 : _d.unref) === null || _e === void 0 ? void 0 : _e.call(_d);
        (_g = (_f = process.stderr) === null || _f === void 0 ? void 0 : _f.unref) === null || _g === void 0 ? void 0 : _g.call(_f);
    };
    /** Restore event-loop references when retrying supervised process cleanup. */
    ProviderProcessSupervisor.prototype.ref = function () {
        var _a, _b, _c, _d, _e, _f, _g;
        var process = this.launch.process;
        (_a = process.ref) === null || _a === void 0 ? void 0 : _a.call(process);
        (_c = (_b = process.stdin) === null || _b === void 0 ? void 0 : _b.ref) === null || _c === void 0 ? void 0 : _c.call(_b);
        (_e = (_d = process.stdout) === null || _d === void 0 ? void 0 : _d.ref) === null || _e === void 0 ? void 0 : _e.call(_d);
        (_g = (_f = process.stderr) === null || _f === void 0 ? void 0 : _f.ref) === null || _g === void 0 ? void 0 : _g.call(_f);
    };
    return ProviderProcessSupervisor;
}());
exports.ProviderProcessSupervisor = ProviderProcessSupervisor;
_ProviderProcessSupervisor_options = new WeakMap(), _ProviderProcessSupervisor_stdout = new WeakMap(), _ProviderProcessSupervisor_stderr = new WeakMap(), _ProviderProcessSupervisor_exit = new WeakMap(), _ProviderProcessSupervisor_outputClose = new WeakMap(), _ProviderProcessSupervisor_outputClosed = new WeakMap(), _ProviderProcessSupervisor_stdoutObservedBytes = new WeakMap(), _ProviderProcessSupervisor_stderrObservedBytes = new WeakMap(), _ProviderProcessSupervisor_diagnosticTruncated = new WeakMap(), _ProviderProcessSupervisor_onStdout = new WeakMap(), _ProviderProcessSupervisor_onStderr = new WeakMap(), _ProviderProcessSupervisor_onStdoutError = new WeakMap(), _ProviderProcessSupervisor_onStderrError = new WeakMap(), _ProviderProcessSupervisor_onExit = new WeakMap(), _ProviderProcessSupervisor_onClose = new WeakMap(), _ProviderProcessSupervisor_onError = new WeakMap(), _ProviderProcessSupervisor_exitObservation = new WeakMap(), _ProviderProcessSupervisor_stopPromise = new WeakMap(), _ProviderProcessSupervisor_disposed = new WeakMap(), _ProviderProcessSupervisor_maxDiagnosticBytes = new WeakMap(), _ProviderProcessSupervisor_outputEpoch = new WeakMap(), _ProviderProcessSupervisor_instances = new WeakSet(), _ProviderProcessSupervisor_stop = function _ProviderProcessSupervisor_stop(options) {
    return __awaiter(this, void 0, void 0, function () {
        var completed, result;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    this.ref();
                    completed = false;
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, , 3, 4]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _ProviderProcessSupervisor_instances, "m", _ProviderProcessSupervisor_stopWithin).call(this, options)];
                case 2:
                    result = _a.sent();
                    completed = result.status !== "incomplete";
                    if (!completed)
                        this.unref();
                    return [2 /*return*/, result];
                case 3:
                    if (completed)
                        this.dispose();
                    return [7 /*endfinally*/];
                case 4: return [2 /*return*/];
            }
        });
    });
}, _ProviderProcessSupervisor_stopWithin = function _ProviderProcessSupervisor_stopWithin(options) {
    return __awaiter(this, void 0, void 0, function () {
        var cleanup, graceMs, retried, cause_1;
        var _a, _b, _c;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    _d.trys.push([0, 8, , 9]);
                    if (!this.launch.ownsProcessLifetime)
                        return [2 /*return*/, { status: "not-owned" }];
                    if (!(this.launch.cleanup !== undefined)) return [3 /*break*/, 5];
                    return [4 /*yield*/, __classPrivateFieldGet(this, _ProviderProcessSupervisor_instances, "m", _ProviderProcessSupervisor_ownedCleanup).call(this, options.cleanupResult)];
                case 1:
                    cleanup = _d.sent();
                    if (!cleanup.cleaned)
                        return [2 /*return*/, {
                                status: "incomplete",
                                reason: cleanup.reason,
                                cleanupResult: cleanup,
                            }];
                    graceMs = (_a = options.killGraceMs) !== null && _a !== void 0 ? _a : DEFAULT_KILL_GRACE_MS;
                    return [4 /*yield*/, this.waitForExit(graceMs)];
                case 2:
                    if (_d.sent())
                        return [2 /*return*/, { status: "verified-cleanup" }];
                    return [4 /*yield*/, this.launch.cleanup()];
                case 3:
                    retried = _d.sent();
                    if (!retried.cleaned)
                        return [2 /*return*/, {
                                status: "incomplete",
                                reason: retried.reason,
                                cleanupResult: retried,
                            }];
                    return [4 /*yield*/, this.waitForExit(graceMs)];
                case 4:
                    if (_d.sent())
                        return [2 /*return*/, { status: "verified-cleanup" }];
                    return [2 /*return*/, {
                            status: "incomplete",
                            reason: "verified process-group cleanup did not stop the launcher",
                        }];
                case 5:
                    if (__classPrivateFieldGet(this, _ProviderProcessSupervisor_exitObservation, "f") !== undefined)
                        return [2 /*return*/, { status: "already-exited" }];
                    __classPrivateFieldGet(this, _ProviderProcessSupervisor_instances, "m", _ProviderProcessSupervisor_signal).call(this, "SIGTERM");
                    return [4 /*yield*/, this.waitForExit((_b = options.terminationGraceMs) !== null && _b !== void 0 ? _b : DEFAULT_TERMINATION_GRACE_MS)];
                case 6:
                    if (_d.sent())
                        return [2 /*return*/, { status: "terminated" }];
                    __classPrivateFieldGet(this, _ProviderProcessSupervisor_instances, "m", _ProviderProcessSupervisor_signal).call(this, "SIGKILL");
                    return [4 /*yield*/, this.waitForExit((_c = options.killGraceMs) !== null && _c !== void 0 ? _c : DEFAULT_KILL_GRACE_MS)];
                case 7:
                    if (_d.sent())
                        return [2 /*return*/, { status: "killed" }];
                    return [2 /*return*/, {
                            status: "incomplete",
                            reason: "owned provider process did not exit after SIGKILL",
                        }];
                case 8:
                    cause_1 = _d.sent();
                    return [2 /*return*/, {
                            status: "incomplete",
                            reason: cause_1 instanceof Error
                                ? cause_1.message
                                : "owned provider process cleanup failed",
                        }];
                case 9: return [2 /*return*/];
            }
        });
    });
}, _ProviderProcessSupervisor_ownedCleanup = function _ProviderProcessSupervisor_ownedCleanup(supplied) {
    if (supplied !== undefined)
        return Promise.resolve(supplied);
    var cleanup = this.launch.cleanup;
    return cleanup === undefined
        ? Promise.resolve({
            cleaned: false,
            reason: "owned provider process has no cleanup capability",
        })
        : cleanup();
}, _ProviderProcessSupervisor_signal = function _ProviderProcessSupervisor_signal(signal) {
    if (__classPrivateFieldGet(this, _ProviderProcessSupervisor_exitObservation, "f") !== undefined)
        return;
    this.launch.process.kill(signal);
}, _ProviderProcessSupervisor_attach = function _ProviderProcessSupervisor_attach(stream, name) {
    if (name === "stdout") {
        stream === null || stream === void 0 ? void 0 : stream.on("data", __classPrivateFieldGet(this, _ProviderProcessSupervisor_onStdout, "f"));
        stream === null || stream === void 0 ? void 0 : stream.on("error", __classPrivateFieldGet(this, _ProviderProcessSupervisor_onStdoutError, "f"));
    }
    else {
        stream === null || stream === void 0 ? void 0 : stream.on("data", __classPrivateFieldGet(this, _ProviderProcessSupervisor_onStderr, "f"));
        stream === null || stream === void 0 ? void 0 : stream.on("error", __classPrivateFieldGet(this, _ProviderProcessSupervisor_onStderrError, "f"));
    }
}, _ProviderProcessSupervisor_recordStreamError = function _ProviderProcessSupervisor_recordStreamError(stream, cause) {
    var _a, _b;
    (_b = (_a = __classPrivateFieldGet(this, _ProviderProcessSupervisor_options, "f")).onDiagnostic) === null || _b === void 0 ? void 0 : _b.call(_a, {
        type: "error",
        message: "".concat(stream, " stream failed: ").concat(cause.message),
        cause: cause,
    });
}, _ProviderProcessSupervisor_capture = function _ProviderProcessSupervisor_capture(stream, capture, chunk) {
    var _a, _b;
    var bytes = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    if (stream === "stdout")
        __classPrivateFieldSet(this, _ProviderProcessSupervisor_stdoutObservedBytes, __classPrivateFieldGet(this, _ProviderProcessSupervisor_stdoutObservedBytes, "f") + bytes.byteLength, "f");
    else
        __classPrivateFieldSet(this, _ProviderProcessSupervisor_stderrObservedBytes, __classPrivateFieldGet(this, _ProviderProcessSupervisor_stderrObservedBytes, "f") + bytes.byteLength, "f");
    var remaining = __classPrivateFieldGet(this, _ProviderProcessSupervisor_maxDiagnosticBytes, "f") === undefined
        ? bytes.byteLength
        : Math.max(0, __classPrivateFieldGet(this, _ProviderProcessSupervisor_maxDiagnosticBytes, "f") - __classPrivateFieldGet(this, _ProviderProcessSupervisor_stdout, "f").bytes - __classPrivateFieldGet(this, _ProviderProcessSupervisor_stderr, "f").bytes);
    var retained = Math.min(bytes.byteLength, remaining);
    if (retained < bytes.byteLength)
        __classPrivateFieldSet(this, _ProviderProcessSupervisor_diagnosticTruncated, true, "f");
    if (retained > 0)
        capture.append(bytes.subarray(0, retained));
    (_b = (_a = __classPrivateFieldGet(this, _ProviderProcessSupervisor_options, "f")).onDiagnostic) === null || _b === void 0 ? void 0 : _b.call(_a, __assign({ type: "output", stream: stream, bytes: bytes.byteLength, totalBytes: stream === "stdout"
            ? __classPrivateFieldGet(this, _ProviderProcessSupervisor_stdoutObservedBytes, "f")
            : __classPrivateFieldGet(this, _ProviderProcessSupervisor_stderrObservedBytes, "f") }, (retained < bytes.byteLength ? { truncated: true } : {})));
}, _ProviderProcessSupervisor_recordExit = function _ProviderProcessSupervisor_recordExit(code, signal) {
    var _a, _b;
    if (__classPrivateFieldGet(this, _ProviderProcessSupervisor_exitObservation, "f") !== undefined)
        return;
    __classPrivateFieldSet(this, _ProviderProcessSupervisor_exitObservation, { code: code, signal: signal }, "f");
    __classPrivateFieldGet(this, _ProviderProcessSupervisor_exit, "f").resolve(__classPrivateFieldGet(this, _ProviderProcessSupervisor_exitObservation, "f"));
    (_b = (_a = __classPrivateFieldGet(this, _ProviderProcessSupervisor_options, "f")).onDiagnostic) === null || _b === void 0 ? void 0 : _b.call(_a, {
        type: "exit",
        code: code,
        signal: signal,
        snapshot: this.snapshot(),
    });
};
var ProcessOutputCapture = /** @class */ (function () {
    function ProcessOutputCapture() {
        _ProcessOutputCapture_instances.add(this);
        _ProcessOutputCapture_chunks.set(this, []);
        _ProcessOutputCapture_bytes.set(this, 0);
    }
    Object.defineProperty(ProcessOutputCapture.prototype, "bytes", {
        get: function () {
            return __classPrivateFieldGet(this, _ProcessOutputCapture_bytes, "f");
        },
        enumerable: false,
        configurable: true
    });
    ProcessOutputCapture.prototype.reset = function () {
        __classPrivateFieldGet(this, _ProcessOutputCapture_chunks, "f").length = 0;
        __classPrivateFieldSet(this, _ProcessOutputCapture_bytes, 0, "f");
    };
    ProcessOutputCapture.prototype.append = function (chunk) {
        __classPrivateFieldSet(this, _ProcessOutputCapture_bytes, __classPrivateFieldGet(this, _ProcessOutputCapture_bytes, "f") + chunk.byteLength, "f");
        __classPrivateFieldGet(this, _ProcessOutputCapture_chunks, "f").push(Buffer.from(chunk));
    };
    ProcessOutputCapture.prototype.snapshot = function (observedBytes) {
        return __classPrivateFieldGet(this, _ProcessOutputCapture_instances, "m", _ProcessOutputCapture_snapshotBuffer).call(this, Buffer.concat(__classPrivateFieldGet(this, _ProcessOutputCapture_chunks, "f"), __classPrivateFieldGet(this, _ProcessOutputCapture_bytes, "f")), observedBytes);
    };
    ProcessOutputCapture.prototype.snapshotRange = function (start, end) {
        var availableEnd = Math.min(end, __classPrivateFieldGet(this, _ProcessOutputCapture_bytes, "f"));
        var availableStart = Math.min(start, availableEnd);
        var chunks = [];
        var offset = 0;
        for (var _i = 0, _a = __classPrivateFieldGet(this, _ProcessOutputCapture_chunks, "f"); _i < _a.length; _i++) {
            var chunk = _a[_i];
            var chunkEnd = offset + chunk.byteLength;
            var from = Math.max(availableStart, offset);
            var to = Math.min(availableEnd, chunkEnd);
            if (to > from)
                chunks.push(chunk.subarray(from - offset, to - offset));
            offset = chunkEnd;
            if (offset >= availableEnd)
                break;
        }
        var buffer = Buffer.concat(chunks, availableEnd - availableStart);
        return {
            stream: __classPrivateFieldGet(this, _ProcessOutputCapture_instances, "m", _ProcessOutputCapture_snapshotBuffer).call(this, buffer, Math.max(0, end - start)),
            complete: start <= __classPrivateFieldGet(this, _ProcessOutputCapture_bytes, "f") && end <= __classPrivateFieldGet(this, _ProcessOutputCapture_bytes, "f"),
        };
    };
    return ProcessOutputCapture;
}());
_ProcessOutputCapture_chunks = new WeakMap(), _ProcessOutputCapture_bytes = new WeakMap(), _ProcessOutputCapture_instances = new WeakSet(), _ProcessOutputCapture_snapshotBuffer = function _ProcessOutputCapture_snapshotBuffer(buffer, observedBytes) {
    var text = buffer.toString("utf8");
    var invalidUtf8 = false;
    try {
        new TextDecoder("utf-8", { fatal: true }).decode(buffer);
    }
    catch (_a) {
        invalidUtf8 = true;
    }
    return __assign({ text: text, bytes: buffer.byteLength, observedBytes: observedBytes }, (invalidUtf8 ? { invalidUtf8: true } : {}));
};
var deferred = function () {
    var resolver;
    var promise = new Promise(function (resolve) {
        resolver = resolve;
    });
    return {
        promise: promise,
        resolve: function (value) {
            resolver === null || resolver === void 0 ? void 0 : resolver(value);
        },
    };
};
var waitForSpawn = function (child) {
    return new Promise(function (resolve, reject) {
        var onSpawn = function () {
            child.off("error", onError);
            resolve();
        };
        var onError = function (cause) {
            child.off("spawn", onSpawn);
            reject(cause);
        };
        child.once("spawn", onSpawn);
        child.once("error", onError);
    });
};
var waitForProcessEvent = function (observed, event, timeoutMs, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var timer, onAbort;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (observed)
                    return [2 /*return*/, true];
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                    return [2 /*return*/, false];
                _a.label = 1;
            case 1:
                _a.trys.push([1, , 3, 4]);
                return [4 /*yield*/, Promise.race([
                        event.then(function () { return true; }),
                        new Promise(function (resolve) {
                            timer = setTimeout(function () { return resolve(false); }, Math.max(0, timeoutMs));
                            if (signal !== undefined) {
                                onAbort = function () { return resolve(false); };
                                signal.addEventListener("abort", onAbort, { once: true });
                            }
                        }),
                    ])];
            case 2: return [2 /*return*/, _a.sent()];
            case 3:
                if (timer !== undefined)
                    clearTimeout(timer);
                if (onAbort !== undefined)
                    signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", onAbort);
                return [7 /*endfinally*/];
            case 4: return [2 /*return*/];
        }
    });
}); };
