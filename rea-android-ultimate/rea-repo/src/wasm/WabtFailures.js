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
exports.wabtFailure = void 0;
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var ArtifactFileOperation_js_1 = require("../artifacts/ArtifactFileOperation.js");
var boundedUtf8Text_js_1 = require("../process/boundedUtf8Text.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var OwnedCommand_js_1 = require("../process/OwnedCommand.js");
var PrivateRuntimeRootUnavailableError_js_1 = require("../process/PrivateRuntimeRootUnavailableError.js");
var WabtRelease_js_1 = require("./WabtRelease.js");
var OUTPUT_LIMIT_EXCERPT_BYTES = 4096;
var OUTPUT_LIMIT_REASON = "WABT output exceeded the ".concat(String(WabtRelease_js_1.WABT_LIMITS.outputBytes), "-byte output budget");
/** Past the output budget, retained text is a prefix of an oversized stream; keep a bounded excerpt of each. */
var outputLimitExcerpt = function (snapshot) {
    var _a, _b;
    return ({
        stdout: (0, boundedUtf8Text_js_1.boundedUtf8Text)(snapshot.stdout.text, OUTPUT_LIMIT_EXCERPT_BYTES)
            .text,
        stderr: (0, boundedUtf8Text_js_1.boundedUtf8Text)(snapshot.stderr.text, OUTPUT_LIMIT_EXCERPT_BYTES)
            .text,
        // The command reports output-limit only after retention was truncated.
        truncated: true,
        stdout_bytes: snapshot.stdout.bytes,
        stderr_bytes: snapshot.stderr.bytes,
        exit_code: (_a = snapshot.exitCode) !== null && _a !== void 0 ? _a : null,
        signal: (_b = snapshot.signal) !== null && _b !== void 0 ? _b : null,
    });
};
/** Preserve lifecycle failures and diagnostic bytes instead of returning partial success. */
var wabtFailure = function (cause, phase, path) {
    var _a;
    if (cause instanceof analysisErrorBase_js_1.AnalysisError)
        return cause;
    var artifactCleanup = cause instanceof ArtifactReader_js_1.ArtifactReaderFailure ? cause.cleanup : undefined;
    var cleanupOptions = artifactCleanup === undefined ? {} : { cleanup: artifactCleanup };
    var reason = cause instanceof Error ? cause.message : String(cause);
    if ((cause instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause.reason === "cancelled") ||
        (cause instanceof Error && cause.name === "AbortError"))
        return new analysisErrorCore_js_1.AnalysisCancelledError("inspect_wasm_artifact", __assign({ cause: cause instanceof ArtifactReader_js_1.ArtifactReaderFailure
                ? (0, ArtifactFileOperation_js_1.artifactFileCancellationCause)(cause)
                : cause }, cleanupOptions));
    if (cause instanceof OwnedCommand_js_1.OwnedCommandFailure) {
        var capturedOutput = cause.snapshot === null
            ? undefined
            : cause.reason === "output-limit"
                ? outputLimitExcerpt(cause.snapshot)
                : {
                    stdout: cause.snapshot.stdout.text,
                    stderr: cause.snapshot.stderr.text,
                    truncated: (_a = cause.snapshot.diagnosticTruncated) !== null && _a !== void 0 ? _a : false,
                };
        var options = capturedOutput === undefined ? { cause: cause } : { cause: cause, capturedOutput: capturedOutput };
        if (cause.cleanupFailure !== null)
            return new providerCleanupError_js_1.ProviderCleanupError(WabtRelease_js_1.WABT_PROVIDER_IDENTITY.id, cause.resources, __assign({ reason: cause.cleanupFailure, previous_error: cause.reason === "output-limit"
                    ? {
                        failure_kind: "output-limit",
                        message: OUTPUT_LIMIT_REASON,
                        max_output_bytes: WabtRelease_js_1.WABT_LIMITS.outputBytes,
                    }
                    : reason }, (capturedOutput === undefined
                ? {}
                : { captured_output: capturedOutput })), { operation: "inspect_wasm_artifact", cause: cause });
        if (cause.reason === "cancelled")
            return new analysisErrorCore_js_1.AnalysisCancelledError("inspect_wasm_artifact", options);
        if (cause.reason === "timeout")
            return new analysisErrorCore_js_1.AnalysisTimeoutError("inspect_wasm_artifact", WabtRelease_js_1.WABT_LIMITS.timeoutMs, options);
        if (phase !== "configuration" && cause.reason === "output-limit")
            return new analysisErrorCore_js_1.AnalysisResourceConstraintError("inspect_wasm_artifact", "memory", OUTPUT_LIMIT_REASON, { max_output_bytes: WabtRelease_js_1.WABT_LIMITS.outputBytes }, __assign(__assign({}, options), { remediationAction: "The WABT output budget is fixed, so retrying with the same input will fail the same way." }));
        if (phase === "configuration" && cause.reason === "process")
            return new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(WabtRelease_js_1.WABT_PROVIDER_IDENTITY.id, "inspect_wasm_artifact", reason, __assign(__assign({}, options), { userMessage: "Configured WABT could not start. Check executable/interpreter access and WABT 1.0.42 profile; inspect retained diagnostics." }));
        return new analysisErrorCore_js_1.AnalysisOutputError("inspect_wasm_artifact", reason, options);
    }
    if (cause instanceof PrivateRuntimeRootUnavailableError_js_1.PrivateRuntimeRootUnavailableError)
        return new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(WabtRelease_js_1.WABT_PROVIDER_IDENTITY.id, "inspect_wasm_artifact", reason, { cause: cause, retryable: cause.retryable });
    if (phase === "configuration")
        return new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(WabtRelease_js_1.WABT_PROVIDER_IDENTITY.id, "inspect_wasm_artifact", reason, __assign(__assign({ cause: cause }, cleanupOptions), { userMessage: "".concat(reason, " Supply WABT 1.0.42 via absolute REA_WABT_BIN_DIRECTORY; REA does not install tools.") }));
    if (phase === "artifact" &&
        cause instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
        cause.reason === "limit" &&
        cause.boundary === "file-size")
        return new analysisErrorCore_js_1.AnalysisResourceConstraintError("inspect_wasm_artifact", "file-size", reason, { maximum_input_bytes: WabtRelease_js_1.WABT_LIMITS.inputBytes }, __assign(__assign({ cause: cause }, cleanupOptions), { retryable: false, remediationAction: "Select a suitable stable artifact within the reported input byte allowance. Do not truncate required bytes; retrying the unchanged oversized input will fail again." }));
    if (phase === "artifact" &&
        cause instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
        cause.reason === "integrity")
        return new analysisErrorCore_js_1.AnalysisArtifactChangedError("inspect_wasm_artifact", path, reason, __assign({ cause: cause }, cleanupOptions));
    if (phase === "artifact" &&
        cause instanceof Error &&
        "code" in cause &&
        (cause.code === "EACCES" || cause.code === "EPERM"))
        return new analysisErrorCore_js_1.AnalysisAccessDeniedError("inspect_wasm_artifact", path, cause.code, __assign({ cause: cause }, cleanupOptions));
    if (phase === "artifact")
        return new analysisErrorCore_js_1.AnalysisInputError("inspect_wasm_artifact", __assign({ cause: cause }, cleanupOptions), [{ path: ["path"], reason: "invalid_value", message: reason }]);
    return new analysisErrorCore_js_1.AnalysisOutputError("inspect_wasm_artifact", reason, __assign({ cause: cause }, cleanupOptions));
};
exports.wabtFailure = wabtFailure;
