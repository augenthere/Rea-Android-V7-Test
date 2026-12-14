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
exports.execFileOutput = exports.execFileBytes = exports.execFileOutputFailure = exports.ExecFileOutputCancelledError = void 0;
var node_child_process_1 = require("node:child_process");
var hostPlatform_js_1 = require("../platform/hostPlatform.js");
/** How long a stopped process may take to exit before it is killed. */
var STOP_GRACE_MS = 5000;
/** Cancellation observed by the command owner, with the caller's exact reason. */
var ExecFileOutputCancelledError = /** @class */ (function (_super) {
    __extends(ExecFileOutputCancelledError, _super);
    function ExecFileOutputCancelledError(reason) {
        var _this = _super.call(this, "The operation was aborted", { cause: reason }) || this;
        _this._tag = "ExecFileOutputCancelledError";
        _this.code = "ABORT_ERR";
        _this.name = "AbortError";
        return _this;
    }
    return ExecFileOutputCancelledError;
}(Error));
exports.ExecFileOutputCancelledError = ExecFileOutputCancelledError;
/**
 * A command stopped at its timeout can still exit cleanly, so the timeout is
 * the failure. Like Node's execFile timeout, it reports `killed: true`.
 */
var timeoutError = function (command, timeout, exit) {
    var _a;
    var error = new Error("Command timed out after ".concat(String(timeout), " ms: ").concat(command), exit === null ? undefined : { cause: exit });
    Reflect.set(error, "code", "ETIMEDOUT");
    Reflect.set(error, "killed", true);
    Reflect.set(error, "signal", exit === null ? null : ((_a = Reflect.get(exit, "signal")) !== null && _a !== void 0 ? _a : null));
    return error;
};
/**
 * The `timeout` contract for both modes, checked before spawning. A stoppable
 * command keeps its own deadline, so execFile never validates it. Node 26's
 * execFile also caps it at Number.MAX_SAFE_INTEGER; Node 22 and 24 accept
 * larger integers, which their timers then clamp to 1 ms.
 */
var invalidTimeout = function (timeout) {
    if (Number.isSafeInteger(timeout) && timeout >= 0)
        return undefined;
    var error = new RangeError("The value of \"timeout\" is out of range. It must be an unsigned integer. Received ".concat(String(timeout)));
    Reflect.set(error, "code", "ERR_OUT_OF_RANGE");
    return error;
};
/** Read captured output metadata from a failed execFileOutput invocation. */
var execFileOutputFailure = function (cause) {
    if (!(cause instanceof Error))
        return undefined;
    var stdout = Reflect.get(cause, "stdout");
    var stderr = Reflect.get(cause, "stderr");
    var code = Reflect.get(cause, "code");
    var signal = Reflect.get(cause, "signal");
    var killed = Reflect.get(cause, "killed");
    var outputTruncated = Reflect.get(cause, "outputTruncated");
    var stdoutBytes = Reflect.get(cause, "stdoutBytes");
    var stderrBytes = Reflect.get(cause, "stderrBytes");
    var collectionFailure = Reflect.get(cause, "collectionFailure");
    if (typeof stdout !== "string" || typeof stderr !== "string")
        return undefined;
    return __assign(__assign(__assign(__assign({ stdout: stdout, stderr: stderr }, (typeof stdoutBytes === "number" &&
        Number.isSafeInteger(stdoutBytes) &&
        stdoutBytes >= 0
        ? { stdoutBytes: stdoutBytes }
        : {})), (typeof stderrBytes === "number" &&
        Number.isSafeInteger(stderrBytes) &&
        stderrBytes >= 0
        ? { stderrBytes: stderrBytes }
        : {})), { code: typeof code === "string" || typeof code === "number" ? code : null, signal: typeof signal === "string" ? signal : null, killed: killed === true, outputTruncated: outputTruncated === true || code === "ERR_CHILD_PROCESS_STDIO_MAXBUFFER" }), (collectionFailure === true ? { collectionFailure: true } : {}));
};
exports.execFileOutputFailure = execFileOutputFailure;
/** Run a shell-free command while capturing its complete output bytes. */
var execFileBytes = function (command, arguments_, options) {
    if (options === void 0) { options = {}; }
    return new Promise(function (resolve, reject) {
        var _a;
        var stopSignal = options.stopSignal, signal = options.signal, timeout = options.timeout, execOptions = __rest(options, ["stopSignal", "signal", "timeout"]);
        var invalid = timeout === undefined ? undefined : invalidTimeout(timeout);
        if (invalid !== undefined) {
            reject(invalid);
            return;
        }
        if (stopSignal !== undefined && (signal === null || signal === void 0 ? void 0 : signal.aborted) === true) {
            reject(new ExecFileOutputCancelledError(signal.reason));
            return;
        }
        var stopped;
        var deadline;
        var grace;
        var child = (0, node_child_process_1.execFile)(command, __spreadArray([], arguments_, true), __assign(__assign(__assign({}, (0, hostPlatform_js_1.withAndroidChildProcessEnv)(execOptions)), (stopSignal === undefined
            ? __assign(__assign({}, (signal === undefined ? {} : { signal: signal })), (timeout === undefined ? {} : { timeout: timeout })) : { killSignal: stopSignal })), { encoding: "buffer", maxBuffer: (_a = options.maxBuffer) !== null && _a !== void 0 ? _a : Number.POSITIVE_INFINITY }), function (error, stdout, stderr) {
            signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", onAbort);
            clearTimeout(deadline);
            clearTimeout(grace);
            var failure = stopped === "abort" && signal !== undefined
                ? new ExecFileOutputCancelledError(signal.reason)
                : stopped === "timeout" && timeout !== undefined
                    ? timeoutError(command, timeout, error)
                    : (error === null || error === void 0 ? void 0 : error.name) === "AbortError" && error.code === "ABORT_ERR"
                        ? new ExecFileOutputCancelledError(error.cause)
                        : error;
            if (failure !== null) {
                Reflect.set(failure, "stdout", stdout.toString("utf8"));
                Reflect.set(failure, "stderr", stderr.toString("utf8"));
                Reflect.set(failure, "stdoutBytes", stdout.byteLength);
                Reflect.set(failure, "stderrBytes", stderr.byteLength);
                reject(failure);
                return;
            }
            resolve({ stdout: stdout, stderr: stderr });
        });
        // The first stop request names the failure; a later one is not resent.
        var stop = function (reason) {
            if (stopped !== undefined)
                return;
            stopped = reason;
            child.kill(stopSignal);
            grace = setTimeout(function () { return child.kill("SIGKILL"); }, STOP_GRACE_MS);
        };
        var onAbort = function () {
            stop("abort");
        };
        if (stopSignal === undefined)
            return;
        signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", onAbort, { once: true });
        if (timeout !== undefined && timeout > 0)
            deadline = setTimeout(function () {
                stop("timeout");
            }, timeout);
    });
};
exports.execFileBytes = execFileBytes;
/** Run a shell-free command while capturing its complete UTF-8 output. */
var execFileOutput = function (command, arguments_, options) {
    if (options === void 0) { options = {}; }
    return (0, exports.execFileBytes)(command, arguments_, options).then(function (_a) {
        var stdout = _a.stdout, stderr = _a.stderr;
        return ({
            stdout: stdout.toString("utf8"),
            stderr: stderr.toString("utf8"),
            stdoutBytes: stdout.byteLength,
            stderrBytes: stderr.byteLength,
        });
    });
};
exports.execFileOutput = execFileOutput;
