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
Object.defineProperty(exports, "__esModule", { value: true });
exports.captureMemoryFailure = exports.historicalCaptureFailure = exports.CAPTURE_PROCESS_MEMORY_LIMIT_REASON = void 0;
var ArtifactReader_js_1 = require("../../artifacts/ArtifactReader.js");
var ArtifactFileOperation_js_1 = require("../../artifacts/ArtifactFileOperation.js");
var analysisErrorBase_js_1 = require("../../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../../domain/providerCleanupError.js");
var webNetworkCapture_js_1 = require("../../domain/webNetworkCapture.js");
var OwnedCommand_js_1 = require("../../process/OwnedCommand.js");
var CaptureRelease_js_1 = require("./CaptureRelease.js");
var OPERATION = "inspect_web_network_capture";
/** Reason for a decoder whose owned process tree reached its Job Object commit limit. */
exports.CAPTURE_PROCESS_MEMORY_LIMIT_REASON = "The capture decoder reached its Windows Job Object memory limit";
/** Preserve the origin and typed cause of a historical capture failure. */
var historicalCaptureFailure = function (input, cause, phase, options) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s;
    if (cause instanceof analysisErrorBase_js_1.AnalysisError)
        return cause;
    if (cause instanceof OwnedCommand_js_1.OwnedCommandFailure) {
        if (cause.cleanupFailure !== null)
            return new providerCleanupError_js_1.ProviderCleanupError(input.format, cause.resources, {
                reason: cause.cleanupFailure,
                previous_error: {
                    failure_kind: cause.reason,
                    message: cause.message,
                    exit_code: (_b = (_a = cause.snapshot) === null || _a === void 0 ? void 0 : _a.exitCode) !== null && _b !== void 0 ? _b : null,
                    signal: (_d = (_c = cause.snapshot) === null || _c === void 0 ? void 0 : _c.signal) !== null && _d !== void 0 ? _d : null,
                    stdout: (_f = (_e = cause.snapshot) === null || _e === void 0 ? void 0 : _e.stdout.text) !== null && _f !== void 0 ? _f : null,
                    stderr: (_h = (_g = cause.snapshot) === null || _g === void 0 ? void 0 : _g.stderr.text) !== null && _h !== void 0 ? _h : null,
                    diagnostic_truncated: (_k = (_j = cause.snapshot) === null || _j === void 0 ? void 0 : _j.diagnosticTruncated) !== null && _k !== void 0 ? _k : null,
                },
            }, { operation: OPERATION, cause: cause });
        if (cause.reason === "cancelled")
            return new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION);
        if (cause.reason === "timeout")
            return new analysisErrorCore_js_1.AnalysisTimeoutError(OPERATION, webNetworkCapture_js_1.WEB_NETWORK_CAPTURE_LIMITS.timeoutMs);
        if (cause.reason === "output-limit")
            return new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, cause.message);
        // The job's own notification is runtime-independent; Bun's exit status
        // and diagnostics for an allocation failure are not.
        if (phase === "decoder" &&
            cause.reason === "process" &&
            ((_l = cause.snapshot) === null || _l === void 0 ? void 0 : _l.memoryLimitReached) === true)
            return (0, exports.captureMemoryFailure)(input, exports.CAPTURE_PROCESS_MEMORY_LIMIT_REASON, cause);
        if (phase === "decoder" &&
            input.format !== "mitmproxy" &&
            cause.reason === "process" &&
            (((_m = cause.snapshot) === null || _m === void 0 ? void 0 : _m.signal) === "SIGABRT" ||
                (((_o = cause.snapshot) === null || _o === void 0 ? void 0 : _o.signal) === null && cause.snapshot.exitCode === 134)) &&
            /FATAL ERROR:[^\r\n]*heap out of memory/u.test(cause.snapshot.stderr.text))
            return (0, exports.captureMemoryFailure)(input, "The ".concat(input.format, " decoder exhausted its fixed V8 heap"), cause);
    }
    if ((_p = options === null || options === void 0 ? void 0 : options.signal) === null || _p === void 0 ? void 0 : _p.aborted)
        return new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, {
            cause: options.signal.reason,
        });
    if (phase === "capture-read" &&
        cause instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
        cause.reason === "integrity")
        return new analysisErrorCore_js_1.AnalysisArtifactChangedError(OPERATION, input.capture_path, cause.message, { cause: cause });
    if (phase === "capture-read" &&
        cause instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
        cause.reason === "cancelled")
        return new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION, {
            cause: (0, ArtifactFileOperation_js_1.artifactFileCancellationCause)(cause),
        });
    if (phase === "capture-read" &&
        cause instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
        (cause.reason === "limit" ||
            cause.reason === "format" ||
            cause.reason === "path"))
        return new analysisErrorCore_js_1.AnalysisInputError(OPERATION, { cause: cause }, [
            __assign({ path: ["capture_path"], reason: cause.reason === "limit" ? "out_of_range" : "invalid_format", message: cause.reason === "limit"
                    ? "".concat(cause.message, ". Select a capture within the ").concat(webNetworkCapture_js_1.WEB_NETWORK_CAPTURE_LIMITS.inputBytes, "-byte input budget.")
                    : cause.message }, (cause.reason === "limit"
                ? {
                    expected: {
                        maximum_capture_bytes: webNetworkCapture_js_1.WEB_NETWORK_CAPTURE_LIMITS.inputBytes,
                    },
                }
                : {})),
        ]);
    if (phase === "capture-read" &&
        cause instanceof Error &&
        "code" in cause &&
        (cause.code === "EACCES" || cause.code === "EPERM"))
        return new analysisErrorCore_js_1.AnalysisAccessDeniedError(OPERATION, input.capture_path, cause.code, { cause: cause });
    if (phase === "capture-read" &&
        cause instanceof Error &&
        "code" in cause &&
        ["ENOENT", "ENOTDIR"].includes(String(cause.code)))
        return new analysisErrorCore_js_1.AnalysisInputError(OPERATION, { cause: cause }, [
            {
                path: ["capture_path"],
                reason: "invalid_value",
                message: "Selected capture could not be read (".concat(String(cause.code), "): ").concat(input.capture_path, "."),
            },
        ]);
    return new providerAdapterError_js_1.ProviderAdapterError(input.format, OPERATION, {
        cause: cause,
        diagnostics: __assign(__assign({ phase: phase, capture_path: input.capture_path, reason: cause instanceof Error ? cause.message : String(cause) }, (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure
            ? { failure_kind: cause.reason }
            : {})), (cause instanceof OwnedCommand_js_1.OwnedCommandFailure && cause.snapshot !== null
            ? {
                exit_code: (_q = cause.snapshot.exitCode) !== null && _q !== void 0 ? _q : null,
                signal: (_r = cause.snapshot.signal) !== null && _r !== void 0 ? _r : null,
                stdout: cause.snapshot.stdout.text,
                stderr: cause.snapshot.stderr.text,
                diagnostic_truncated: (_s = cause.snapshot.diagnosticTruncated) !== null && _s !== void 0 ? _s : false,
            }
            : {})),
    });
};
exports.historicalCaptureFailure = historicalCaptureFailure;
/** Preserve a decoder's observed memory failure and its actual workload limits. */
var captureMemoryFailure = function (input, reason, cause) {
    var _a, _b, _c, _d, _e;
    return new analysisErrorCore_js_1.AnalysisResourceConstraintError(OPERATION, "memory", "".concat(reason, ": ").concat(input.capture_path, ". No complete capture result is available."), __assign(__assign(__assign({ boundary: "historical-capture-decoder", capture_path: input.capture_path, format: input.format, maximum_input_bytes: webNetworkCapture_js_1.WEB_NETWORK_CAPTURE_LIMITS.inputBytes, maximum_reply_bytes: webNetworkCapture_js_1.WEB_NETWORK_CAPTURE_LIMITS.outputBytes }, (input.format !== "mitmproxy" && CaptureRelease_js_1.NODE_CAPTURE_HEAP_ENFORCED
        ? {
            old_generation_heap_mib: CaptureRelease_js_1.NODE_CAPTURE_HEAP_LIMITS.oldGenerationMiB,
            semi_space_heap_mib: CaptureRelease_js_1.NODE_CAPTURE_HEAP_LIMITS.semiSpaceMiB,
        }
        : {})), (input.format !== "mitmproxy" &&
        CaptureRelease_js_1.NODE_CAPTURE_PROCESS_MEMORY_LIMIT_BYTES !== null
        ? {
            process_memory_limit_bytes: CaptureRelease_js_1.NODE_CAPTURE_PROCESS_MEMORY_LIMIT_BYTES,
        }
        : {})), (cause instanceof OwnedCommand_js_1.OwnedCommandFailure
        ? {
            observed_exit_code: (_b = (_a = cause.snapshot) === null || _a === void 0 ? void 0 : _a.exitCode) !== null && _b !== void 0 ? _b : null,
            observed_signal: (_d = (_c = cause.snapshot) === null || _c === void 0 ? void 0 : _c.signal) !== null && _d !== void 0 ? _d : null,
        }
        : {})), __assign({ cause: cause, remediationAction: "Use a smaller capture exported by its producer, or another decoder with sufficient capacity for the original capture. Preserve the original for provenance; a subset does not establish complete-capture coverage.".concat(input.format !== "mitmproxy" && CaptureRelease_js_1.NODE_CAPTURE_HEAP_ENFORCED ? " REA's Node capture old-generation heap is fixed at ".concat(CaptureRelease_js_1.NODE_CAPTURE_HEAP_LIMITS.oldGenerationMiB, " MiB; inherited NODE_OPTIONS cannot raise it.") : "").concat(input.format !== "mitmproxy" && CaptureRelease_js_1.NODE_CAPTURE_PROCESS_MEMORY_LIMIT_BYTES !== null ? " REA's Node capture decoder process commit limit is fixed at ".concat(String(CaptureRelease_js_1.NODE_CAPTURE_PROCESS_MEMORY_LIMIT_BYTES), " bytes.") : "") }, (cause instanceof OwnedCommand_js_1.OwnedCommandFailure && cause.snapshot !== null
        ? {
            capturedOutput: {
                stdout: cause.snapshot.stdout.text,
                stderr: cause.snapshot.stderr.text,
                truncated: (_e = cause.snapshot.diagnosticTruncated) !== null && _e !== void 0 ? _e : false,
            },
        }
        : {})));
};
exports.captureMemoryFailure = captureMemoryFailure;
