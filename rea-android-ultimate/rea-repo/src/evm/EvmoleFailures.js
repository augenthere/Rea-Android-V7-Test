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
exports.capturedEvmOutput = exports.evmInterfaceFailure = void 0;
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var OwnedCommand_js_1 = require("../process/OwnedCommand.js");
var EvmoleRelease_js_1 = require("./EvmoleRelease.js");
/** Keep carrier read, engine and owned lifecycle failures distinct. */
var evmInterfaceFailure = function (cause, phase, path, workerLimits, limiter, fileFailure) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
    if (limiter === void 0) { limiter = "/usr/bin/prlimit"; }
    var cleanup = cause instanceof ArtifactReader_js_1.ArtifactReaderFailure ? cause.cleanup : undefined;
    var cleanupOptions = cleanup === undefined ? {} : { cleanup: cleanup };
    if (cause instanceof analysisErrorBase_js_1.AnalysisError)
        return cause;
    if (cause instanceof OwnedCommand_js_1.OwnedCommandFailure) {
        var outputOptions = cause.snapshot === null
            ? undefined
            : { capturedOutput: (0, exports.capturedEvmOutput)(cause.snapshot) };
        if (cause.cleanupFailure !== null)
            return new providerCleanupError_js_1.ProviderCleanupError(EvmoleRelease_js_1.EVMOLE_PROVIDER_IDENTITY.id, cause.resources, __assign(__assign({ reason: cause.cleanupFailure }, (cause.snapshot === null
                ? {}
                : { captured_output: __assign({}, (0, exports.capturedEvmOutput)(cause.snapshot)) })), { previous_error: {
                    failure_kind: cause.reason,
                    message: cause.message,
                    exit_code: (_b = (_a = cause.snapshot) === null || _a === void 0 ? void 0 : _a.exitCode) !== null && _b !== void 0 ? _b : null,
                    signal: (_d = (_c = cause.snapshot) === null || _c === void 0 ? void 0 : _c.signal) !== null && _d !== void 0 ? _d : null,
                } }), { operation: "inspect_evm_interface", cause: cause });
        if (cause.reason === "cancelled")
            return new analysisErrorCore_js_1.AnalysisCancelledError("inspect_evm_interface", __assign(__assign({}, outputOptions), cleanupOptions));
        if (cause.reason === "timeout")
            return new analysisErrorCore_js_1.AnalysisTimeoutError("inspect_evm_interface", EvmoleRelease_js_1.EVM_INTERFACE_LIMITS.timeoutMs, __assign(__assign({}, outputOptions), cleanupOptions));
        if (cause.reason === "output-limit")
            return new analysisErrorCore_js_1.AnalysisOutputError("inspect_evm_interface", cause.message, outputOptions);
        if (cause.reason === "process" &&
            (((_e = cause.snapshot) === null || _e === void 0 ? void 0 : _e.signal) === "SIGXCPU" ||
                ((_f = cause.snapshot) === null || _f === void 0 ? void 0 : _f.signal) === "SIGXFSZ" ||
                ((fileFailure === null || fileFailure === void 0 ? void 0 : fileFailure.verified) === true &&
                    ((_g = cause.snapshot) === null || _g === void 0 ? void 0 : _g.exitCode) === EvmoleRelease_js_1.EVM_FILE_SIZE_FAILURE_EXIT &&
                    cause.snapshot.signal === null)))
            return new analysisErrorCore_js_1.AnalysisResourceConstraintError("inspect_evm_interface", cause.snapshot.signal === "SIGXCPU" ? "cpu" : "file-size", (cause.snapshot.signal === null
                ? "Owned EVM worker reported EFBIG while writing its reply; the exact write failure cause is unknown."
                : "Owned EVM command terminated with ".concat(cause.snapshot.signal, "; the exact signal cause is unknown.")) +
                " Effective worker limits are unknown. Configured soft limits are retained separately.", workerLimits === undefined
                ? null
                : {
                    configured_soft_limits: {
                        address_space_bytes: workerLimits.addressSpaceBytes,
                        cpu_seconds: workerLimits.cpuSeconds,
                        file_size_bytes: workerLimits.fileSizeBytes,
                    },
                    effective_soft_limits: null,
                }, outputOptions);
    }
    if (cause instanceof Error &&
        "code" in cause &&
        "syscall" in cause &&
        typeof cause.syscall === "string" &&
        cause.syscall.startsWith("spawn ")) {
        var reason = "Configured util-linux prlimit could not launch (".concat(String(cause.code), "): ").concat(limiter, ". Check its executable/interpreter and host execute access.");
        return new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(EvmoleRelease_js_1.EVMOLE_PROVIDER_IDENTITY.id, "inspect_evm_interface", reason, { cause: cause, userMessage: reason });
    }
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure) {
        if (cause.reason === "cancelled")
            return new analysisErrorCore_js_1.AnalysisCancelledError("inspect_evm_interface", __assign({ cause: cause }, cleanupOptions));
        if (cause.reason === "integrity")
            return new analysisErrorCore_js_1.AnalysisArtifactChangedError("inspect_evm_interface", path, cause.message, __assign({ cause: cause }, cleanupOptions));
        if (phase === "artifact-read" &&
            ["limit", "path", "format"].includes(cause.reason))
            return new analysisErrorCore_js_1.AnalysisInputError("inspect_evm_interface", __assign({ cause: cause }, cleanupOptions), [
                {
                    path: ["path"],
                    reason: cause.reason === "limit" ? "out_of_range" : "invalid_format",
                    message: cause.message,
                },
            ]);
    }
    if (phase === "artifact-read" && cause instanceof Error && "code" in cause) {
        if (cause.code === "EACCES" || cause.code === "EPERM")
            return new analysisErrorCore_js_1.AnalysisAccessDeniedError("inspect_evm_interface", path, cause.code, __assign({ cause: cause }, cleanupOptions));
        if (cause.code === "ENOENT" || cause.code === "ENOTDIR")
            return new analysisErrorCore_js_1.AnalysisInputError("inspect_evm_interface", __assign({ cause: cause }, cleanupOptions), [
                {
                    path: ["path"],
                    reason: "invalid_value",
                    message: "Selected bytecode carrier could not be read (".concat(String(cause.code), "): ").concat(path, "."),
                },
            ]);
    }
    return new providerAdapterError_js_1.ProviderAdapterError(EvmoleRelease_js_1.EVMOLE_PROVIDER_IDENTITY.id, "inspect_evm_interface", __assign(__assign(__assign({ cause: cause }, cleanupOptions), (cause instanceof OwnedCommand_js_1.OwnedCommandFailure && cause.snapshot !== null
        ? { capturedOutput: (0, exports.capturedEvmOutput)(cause.snapshot) }
        : {})), { diagnostics: __assign(__assign(__assign(__assign({ phase: phase, path: path }, (workerLimits === undefined
            ? {}
            : { configured_resource_limits: __assign({}, workerLimits) })), { reason: cause instanceof Error ? cause.message : String(cause) }), (fileFailure === undefined
            ? {}
            : { file_size_failure_marker: __assign({}, fileFailure) })), (cause instanceof OwnedCommand_js_1.OwnedCommandFailure
            ? {
                failure_kind: cause.reason,
                exit_code: (_j = (_h = cause.snapshot) === null || _h === void 0 ? void 0 : _h.exitCode) !== null && _j !== void 0 ? _j : null,
                signal: (_l = (_k = cause.snapshot) === null || _k === void 0 ? void 0 : _k.signal) !== null && _l !== void 0 ? _l : null,
            }
            : {})) }));
};
exports.evmInterfaceFailure = evmInterfaceFailure;
/** Preserve retained worker diagnostics with their observed truncation status. */
var capturedEvmOutput = function (snapshot) { return ({
    stdout: snapshot.stdout.text,
    stderr: snapshot.stderr.text,
    truncated: snapshot.diagnosticTruncated === true,
}); };
exports.capturedEvmOutput = capturedEvmOutput;
