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
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _GhidraSessionError_instances, _a, _GhidraSessionError_copy;
Object.defineProperty(exports, "__esModule", { value: true });
exports.bindGhidraSessionFailure = exports.GhidraSessionError = exports.GHIDRA_STARTUP_DEADLINE_ELAPSED = void 0;
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var DarwinProcessRunTokenReader_js_1 = require("../process/DarwinProcessRunTokenReader.js");
var boundedUtf8Text_js_1 = require("../process/boundedUtf8Text.js");
var GhidraJavaLaunch_js_1 = require("./GhidraJavaLaunch.js");
var GhidraLauncher_js_1 = require("./GhidraLauncher.js");
var MAX_CAUSE_DEPTH = 3;
var MAX_CAUSE_MESSAGE_BYTES = 2 * 1024;
var MAX_CAUSE_FIELD_BYTES = 1024;
var MAX_COMPILER_STDERR_BYTES = 8 * 1024;
var MAX_COMMAND_OUTPUT_BYTES = 8 * 1024;
/** Message of the failure raised when the provider startup deadline elapses. */
exports.GHIDRA_STARTUP_DEADLINE_ELAPSED = "Ghidra startup deadline elapsed";
/** Provider-owned failure with bounded, token-redacted local diagnostics. */
var GhidraSessionError = /** @class */ (function (_super) {
    __extends(GhidraSessionError, _super);
    function GhidraSessionError(kind, message, diagnostics, options) {
        if (diagnostics === void 0) { diagnostics = {}; }
        if (options === void 0) { options = {}; }
        var _this = _super.call(this, message, options) || this;
        _GhidraSessionError_instances.add(_this);
        _this.kind = kind;
        _this.name = "GhidraSessionError";
        _this.diagnostics = structuredClone(diagnostics);
        _this.timeoutMs = options.timeoutMs;
        _this.remoteCode = options.remoteCode;
        _this.cleanupFailure = options.cleanupFailure;
        _this.cancellation = options.cancellation;
        return _this;
    }
    /** Refresh diagnostics without discarding owned failure or cleanup facts. */
    GhidraSessionError.prototype.withDiagnostics = function (diagnostics, message) {
        if (message === void 0) { message = this.message; }
        return __classPrivateFieldGet(this, _GhidraSessionError_instances, "m", _GhidraSessionError_copy).call(this, diagnostics, this.cleanupFailure, message);
    };
    /** Join cleanup uncertainty, following both exact owners through later retry. */
    GhidraSessionError.prototype.withCleanupFailure = function (cleanup, diagnostics) {
        if (diagnostics === void 0) { diagnostics = this.diagnostics; }
        var combined = this.cleanupFailure === undefined || this.cleanupFailure === cleanup
            ? cleanup
            : (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(this.cleanupFailure, cleanup).bindCleanupDependencies([this.cleanupFailure, cleanup]);
        return __classPrivateFieldGet(this, _GhidraSessionError_instances, "m", _GhidraSessionError_copy).call(this, diagnostics, combined);
    };
    return GhidraSessionError;
}(Error));
exports.GhidraSessionError = GhidraSessionError;
_a = GhidraSessionError, _GhidraSessionError_instances = new WeakSet(), _GhidraSessionError_copy = function _GhidraSessionError_copy(diagnostics, cleanupFailure, message) {
    if (message === void 0) { message = this.message; }
    return new _a(this.kind, message, diagnostics, __assign(__assign(__assign(__assign(__assign({}, (Object.hasOwn(this, "cause") ? { cause: this.cause } : {})), (this.cancellation === undefined
        ? {}
        : { cancellation: this.cancellation })), (this.timeoutMs === undefined ? {} : { timeoutMs: this.timeoutMs })), (this.remoteCode === undefined ? {} : { remoteCode: this.remoteCode })), (cleanupFailure === undefined ? {} : { cleanupFailure: cleanupFailure })));
};
/** Build a session failure while preserving bounded remote failure metadata. */
var createGhidraSessionError = function (failure) {
    return new GhidraSessionError(failure.kind, failure.message, __assign(__assign(__assign({}, failure.diagnostics), { failure_kind: failure.kind, failure_message: failure.message }), (failure.remoteCode === undefined
        ? {}
        : {
            remote_code: failure.redact(failure.remoteCode),
            remote_message: failure.message,
        })), __assign(__assign(__assign(__assign({}, (failure.cancellation === undefined
        ? {}
        : { cancellation: failure.cancellation })), (failure.cause === undefined ? {} : { cause: failure.cause })), (failure.timeoutMs === undefined
        ? {}
        : { timeoutMs: failure.timeoutMs })), (failure.remoteCode === undefined
        ? {}
        : { remoteCode: failure.remoteCode })));
};
/** Bind session-failure construction to a live, token-redacted diagnostic view. */
var bindGhidraSessionFailure = function (diagnostics, redact) {
    if (redact === void 0) { redact = function (value) { return value; }; }
    return function (kind, message, cause, options) {
        if (options === void 0) { options = {}; }
        var failure = createGhidraSessionError(__assign(__assign({ kind: kind, message: redact(message), diagnostics: __assign(__assign({}, diagnostics()), (cause === undefined
                ? {}
                : { failure_cause: describeCause(cause, redact) })), redact: redact }, (cause === undefined ? {} : { cause: cause })), options));
        var cleanup = cause instanceof DarwinProcessRunTokenReader_js_1.DarwinProcessOwnershipInspectionError ||
            cause instanceof GhidraLauncher_js_1.GhidraLaunchError
            ? cause.cleanupFailure
            : cause instanceof analysisErrorBase_js_1.AnalysisError && cause.cleanupIncomplete
                ? cause
                : undefined;
        return cleanup === undefined
            ? failure
            : failure.withCleanupFailure(cleanup);
    };
};
exports.bindGhidraSessionFailure = bindGhidraSessionFailure;
var describeCause = function (cause, redact, depth) {
    if (depth === void 0) { depth = 0; }
    if (cause instanceof Error) {
        return describeErrorCause(cause, redact, depth);
    }
    if (typeof cause === "string") {
        var message = (0, boundedUtf8Text_js_1.boundedUtf8Text)(redact(cause), MAX_CAUSE_MESSAGE_BYTES);
        return __assign({ type: "string", message: message.text }, (message.truncated ? { message_truncated: true } : {}));
    }
    if (cause === null || typeof cause === "boolean")
        return { type: cause === null ? "null" : "boolean", value: cause };
    if (typeof cause === "number" && Number.isFinite(cause))
        return { type: "number", value: cause };
    return { type: typeof cause };
};
var describeErrorCause = function (cause, redact, depth) {
    var message = (0, boundedUtf8Text_js_1.boundedUtf8Text)(redact(cause.message), MAX_CAUSE_MESSAGE_BYTES);
    var name = (0, boundedUtf8Text_js_1.boundedUtf8Text)(redact(cause.name), MAX_CAUSE_FIELD_BYTES);
    return __assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign({ name: name.text }, (name.truncated ? { name_truncated: true } : {})), { message: message.text }), (message.truncated ? { message_truncated: true } : {})), causeCode(cause, redact)), causeSignal(cause, redact)), causeCommandOutcome(cause, redact)), causeCompilerOutcome(cause, redact)), causeLaunchOutcome(cause, redact)), causeLaunchRollback(cause, redact, depth)), nestedErrorCause(cause, redact, depth));
};
var causeCommandOutcome = function (cause, redact) {
    var _b, _c;
    if (!(cause instanceof GhidraJavaLaunch_js_1.GhidraLaunchSupportError))
        return {};
    var outcome = cause.outcome;
    if (outcome === undefined)
        return {};
    var stdout = (0, boundedUtf8Text_js_1.boundedUtf8Text)(redact(outcome.stdout, outcome.outputTruncated !== false), MAX_COMMAND_OUTPUT_BYTES);
    var stderr = (0, boundedUtf8Text_js_1.boundedUtf8Text)(redact(outcome.stderr, outcome.outputTruncated !== false), MAX_COMMAND_OUTPUT_BYTES);
    return {
        command_outcome: {
            stdout: stdout.text,
            stderr: stderr.text,
            stdoutBytes: (_b = outcome.stdoutBytes) !== null && _b !== void 0 ? _b : Buffer.byteLength(outcome.stdout),
            stderrBytes: (_c = outcome.stderrBytes) !== null && _c !== void 0 ? _c : Buffer.byteLength(outcome.stderr),
            stdoutTruncated: stdout.truncated,
            stderrTruncated: stderr.truncated,
            outputTruncated: outcome.outputTruncated,
            killed: outcome.killed,
        },
    };
};
var causeCode = function (cause, redact) {
    var code = "code" in cause ? cause.code : undefined;
    if (typeof code === "string") {
        var bounded = (0, boundedUtf8Text_js_1.boundedUtf8Text)(redact(code), MAX_CAUSE_FIELD_BYTES);
        return __assign({ code: bounded.text }, (bounded.truncated ? { code_truncated: true } : {}));
    }
    if (typeof code === "number" && Number.isFinite(code))
        return { code: code };
    return {};
};
var causeSignal = function (cause, redact) {
    var signal = "signal" in cause ? cause.signal : undefined;
    if (typeof signal === "string") {
        var bounded = (0, boundedUtf8Text_js_1.boundedUtf8Text)(redact(signal), MAX_CAUSE_FIELD_BYTES);
        return __assign({ signal: bounded.text }, (bounded.truncated ? { signal_truncated: true } : {}));
    }
    if (signal === null)
        return { signal: null };
    return {};
};
var causeCompilerOutcome = function (cause, redact) {
    if (!(cause instanceof DarwinProcessRunTokenReader_js_1.DarwinProcessOwnershipInspectionError))
        return {};
    var outcome = cause.compilerOutcome;
    if (outcome === undefined)
        return {};
    var stderr = (0, boundedUtf8Text_js_1.boundedUtf8Text)(redact(outcome.stderr), MAX_COMPILER_STDERR_BYTES);
    var code = boundedCompilerField(outcome.code, redact);
    var signal = boundedCompilerField(outcome.signal, redact);
    return {
        compiler_outcome: __assign(__assign(__assign(__assign({}, outcome), { code: code.value, signal: signal.value, stderr: stderr.text, stderrTruncated: outcome.stderrTruncated || stderr.truncated }), (code.truncated ? { codeTruncated: true } : {})), (signal.truncated ? { signalTruncated: true } : {})),
    };
};
var boundedCompilerField = function (value, redact) {
    if (typeof value !== "string")
        return { value: value, truncated: false };
    var bounded = (0, boundedUtf8Text_js_1.boundedUtf8Text)(redact(value), MAX_CAUSE_FIELD_BYTES);
    return { value: bounded.text, truncated: bounded.truncated };
};
/** Project the producer's tagged rollback facts independently of the primary cause. */
var causeLaunchRollback = function (cause, redact, depth) {
    if (!(cause instanceof GhidraLauncher_js_1.GhidraLaunchError) ||
        cause.rollbackFailure === undefined)
        return {};
    var rollback = cause.rollbackFailure;
    if (rollback.kind === "rejected")
        return {
            rollback_failure: __assign({ kind: rollback.kind }, (depth >= MAX_CAUSE_DEPTH
                ? { cause_truncated: true }
                : { cause: describeCause(rollback.cause, redact, depth + 1) })),
        };
    var result = rollback.result;
    var reason = (0, boundedUtf8Text_js_1.boundedUtf8Text)(redact(result.reason), MAX_CAUSE_MESSAGE_BYTES);
    var diagnostic = function (value) {
        if (value === undefined)
            return {};
        var bounded = (0, boundedUtf8Text_js_1.boundedUtf8Text)(redact(value), MAX_CAUSE_MESSAGE_BYTES);
        return __assign({ diagnostic: bounded.text }, (bounded.truncated ? { diagnostic_truncated: true } : {}));
    };
    // Share one member-evidence budget, matching a retained launcher-command stream.
    // Keep the complete typed result on GhidraLaunchError for the process owner.
    var remainingBytes = GhidraLauncher_js_1.GHIDRA_LAUNCH_COMMAND_OUTPUT_BYTES;
    var members = function (values, project) {
        var rows = [];
        for (var _i = 0, values_1 = values; _i < values_1.length; _i++) {
            var value = values_1[_i];
            var row = project(value);
            var bytes = Buffer.byteLength(JSON.stringify(row)) + (rows.length === 0 ? 0 : 1);
            if (bytes > remainingBytes)
                break;
            remainingBytes -= bytes;
            rows.push(row);
        }
        return { rows: rows, omitted: values.length - rows.length };
    };
    var failures = result.failures === undefined
        ? undefined
        : members(result.failures, function (failure) { return (__assign({ pid: failure.pid, reason: failure.reason }, diagnostic(failure.diagnostic))); });
    var unverified = result.unverified === undefined
        ? undefined
        : members(result.unverified, function (member) { return (__assign({ pid: member.pid }, diagnostic(member.diagnostic))); });
    return {
        rollback_failure: {
            kind: rollback.kind,
            result: __assign(__assign(__assign({ cleaned: false, reason: reason.text }, (reason.truncated ? { reason_truncated: true } : {})), (failures === undefined
                ? {}
                : __assign({ failures: failures.rows }, (failures.omitted === 0
                    ? {}
                    : { failures_omitted: failures.omitted })))), (unverified === undefined
                ? {}
                : __assign({ unverified: unverified.rows }, (unverified.omitted === 0
                    ? {}
                    : { unverified_omitted: unverified.omitted })))),
        },
    };
};
/** Retain a launch failure's launcher command outcome in its cause envelope. */
var causeLaunchOutcome = function (cause, redact) {
    if (!(cause instanceof GhidraLauncher_js_1.GhidraLaunchError))
        return {};
    var launchSupport = cause.launchSupport.length === 0
        ? {}
        : {
            launch_support: cause.launchSupport.map(function (output) { return (__assign(__assign({}, output), { stderr: redact(output.stderr) })); }),
        };
    // A failed LaunchSupport helper reports its own command outcome in the
    // nested cause; earlier helper warnings still belong to this launch.
    if (cause.cause instanceof GhidraJavaLaunch_js_1.GhidraLaunchSupportError)
        return launchSupport;
    var output = cause.capturedOutput;
    if (output === undefined)
        return launchSupport;
    var stdout = (0, boundedUtf8Text_js_1.boundedUtf8Text)(redact(output.stdout), GhidraLauncher_js_1.GHIDRA_LAUNCH_COMMAND_OUTPUT_BYTES);
    var stderr = (0, boundedUtf8Text_js_1.boundedUtf8Text)(redact(output.stderr), GhidraLauncher_js_1.GHIDRA_LAUNCH_COMMAND_OUTPUT_BYTES);
    var truncated = output.truncated || stdout.truncated || stderr.truncated;
    return __assign(__assign({}, launchSupport), { launch_outcome: __assign(__assign(__assign(__assign({ stdout: stdout.text, stderr: stderr.text, truncated: truncated }, (output.stdout_bytes === undefined
            ? {}
            : { stdout_bytes: output.stdout_bytes })), (output.stderr_bytes === undefined
            ? {}
            : { stderr_bytes: output.stderr_bytes })), (output.exit_code === undefined
            ? {}
            : { exit_code: output.exit_code })), (output.signal === undefined ? {} : { signal: output.signal })) });
};
var nestedErrorCause = function (cause, redact, depth) {
    if (!("cause" in cause))
        return {};
    if (depth >= MAX_CAUSE_DEPTH)
        return { cause_truncated: true };
    return { cause: describeCause(cause.cause, redact, depth + 1) };
};
