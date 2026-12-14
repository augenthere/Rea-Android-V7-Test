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
exports.capturedPwntoolsOutput = exports.pwntoolsUnavailable = exports.pwntoolsDecoderFailure = void 0;
var ArtifactReader_js_1 = require("../../artifacts/ArtifactReader.js");
var analysisErrorBase_js_1 = require("../../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../../domain/providerCleanupError.js");
var providerSelectionError_js_1 = require("../../domain/providerSelectionError.js");
var OwnedCommand_js_1 = require("../../process/OwnedCommand.js");
var PwntoolsRelease_js_1 = require("./PwntoolsRelease.js");
var DEFAULT_CONTEXT = {
    operation: "inspect_binary_layout",
    providerId: PwntoolsRelease_js_1.PWNTOOLS_PROVIDER_IDENTITY.id,
};
/** Keep read, engine, output and owned-lifecycle failure reasons distinct. */
var pwntoolsDecoderFailure = function (cause, phase, path, executablePath, failureEvidence, context) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _0;
    if (executablePath === void 0) { executablePath = path; }
    if (failureEvidence === void 0) { failureEvidence = {}; }
    if (context === void 0) { context = DEFAULT_CONTEXT; }
    var limitReport = failureEvidence.limits;
    if (cause instanceof analysisErrorBase_js_1.AnalysisError)
        return cause;
    if (cause instanceof OwnedCommand_js_1.OwnedCommandFailure) {
        var currentOutput = cause.snapshot === null
            ? undefined
            : (0, exports.capturedPwntoolsOutput)(cause.snapshot);
        var combinedOutput = context.precedingOutput === undefined
            ? currentOutput
            : currentOutput === undefined
                ? context.precedingOutput
                : {
                    stdout: "[core decoder]\n".concat(context.precedingOutput.stdout, "\n[debugger]\n").concat(currentOutput.stdout),
                    stderr: "[core decoder]\n".concat(context.precedingOutput.stderr, "\n[debugger]\n").concat(currentOutput.stderr),
                    truncated: context.precedingOutput.truncated || currentOutput.truncated,
                };
        var outputOptions = combinedOutput === undefined
            ? undefined
            : { capturedOutput: combinedOutput };
        if (cause.cleanupFailure !== null)
            return new providerCleanupError_js_1.ProviderCleanupError(context.providerId, cause.resources, __assign(__assign({ reason: cause.cleanupFailure }, (combinedOutput === undefined
                ? {}
                : {
                    captured_output: __assign({}, combinedOutput),
                })), { previous_error: {
                    failure_kind: cause.reason,
                    message: cause.message,
                    exit_code: (_b = (_a = cause.snapshot) === null || _a === void 0 ? void 0 : _a.exitCode) !== null && _b !== void 0 ? _b : null,
                    signal: (_d = (_c = cause.snapshot) === null || _c === void 0 ? void 0 : _c.signal) !== null && _d !== void 0 ? _d : null,
                    stdout: (_f = (_e = cause.snapshot) === null || _e === void 0 ? void 0 : _e.stdout.text) !== null && _f !== void 0 ? _f : null,
                    stderr: (_h = (_g = cause.snapshot) === null || _g === void 0 ? void 0 : _g.stderr.text) !== null && _h !== void 0 ? _h : null,
                } }), { operation: context.operation, cause: cause });
        if (cause.reason === "cancelled")
            return new analysisErrorCore_js_1.AnalysisCancelledError(context.operation, outputOptions);
        if (cause.reason === "timeout")
            return new analysisErrorCore_js_1.AnalysisTimeoutError(context.operation, PwntoolsRelease_js_1.PWNTOOLS_LIMITS.timeoutMs, outputOptions);
        if (cause.reason === "output-limit")
            return new analysisErrorCore_js_1.AnalysisOutputError(context.operation, cause.message, outputOptions);
        if (cause.reason === "process" &&
            (((_j = cause.snapshot) === null || _j === void 0 ? void 0 : _j.signal) === "SIGXFSZ" ||
                (((_k = failureEvidence.marker) === null || _k === void 0 ? void 0 : _k.resource) === "file-size" &&
                    ((_l = cause.snapshot) === null || _l === void 0 ? void 0 : _l.exitCode) === PwntoolsRelease_js_1.PWNTOOLS_FILE_SIZE_FAILURE_EXIT &&
                    cause.snapshot.signal === null)))
            return new analysisErrorCore_js_1.AnalysisResourceConstraintError(context.operation, "file-size", (cause.snapshot.signal === "SIGXFSZ"
                ? "Owned Python terminated with SIGXFSZ; the exact signal cause is unknown."
                : "The owned Python bridge reported EFBIG while writing a file; the exact write failure cause is unknown.") +
                ((limitReport === null || limitReport === void 0 ? void 0 : limitReport.failure) === null || limitReport === undefined
                    ? ""
                    : " Effective limit report unavailable: ".concat(limitReport.failure)), (_m = limitReport === null || limitReport === void 0 ? void 0 : limitReport.limits) !== null && _m !== void 0 ? _m : null, outputOptions);
        if (cause.reason === "process" && ((_o = cause.snapshot) === null || _o === void 0 ? void 0 : _o.signal) === "SIGXCPU")
            return new analysisErrorCore_js_1.AnalysisResourceConstraintError(context.operation, "cpu", "Owned Python terminated with SIGXCPU; the exact signal cause is unknown." +
                ((limitReport === null || limitReport === void 0 ? void 0 : limitReport.failure) === null || limitReport === undefined
                    ? ""
                    : " Effective limit report unavailable: ".concat(limitReport.failure)), (_p = limitReport === null || limitReport === void 0 ? void 0 : limitReport.limits) !== null && _p !== void 0 ? _p : null, outputOptions);
        if (cause.reason === "process" &&
            ((_q = failureEvidence.marker) === null || _q === void 0 ? void 0 : _q.resource) === "memory" &&
            ((_r = cause.snapshot) === null || _r === void 0 ? void 0 : _r.exitCode) === PwntoolsRelease_js_1.PWNTOOLS_MEMORY_FAILURE_EXIT &&
            cause.snapshot.signal === null)
            return new analysisErrorCore_js_1.AnalysisResourceConstraintError(context.operation, "memory", "The owned Python bridge reported a memory allocation failure without a structured reply; the exact allocation cause is unknown." +
                ((limitReport === null || limitReport === void 0 ? void 0 : limitReport.failure) === null || limitReport === undefined
                    ? ""
                    : " Effective limit report unavailable: ".concat(limitReport.failure)), (_s = limitReport === null || limitReport === void 0 ? void 0 : limitReport.limits) !== null && _s !== void 0 ? _s : null, outputOptions);
    }
    if (cause instanceof Error &&
        "code" in cause &&
        "syscall" in cause &&
        typeof cause.syscall === "string" &&
        cause.syscall.startsWith("spawn "))
        return (0, exports.pwntoolsUnavailable)("Selected Python could not launch (".concat(String(cause.code), "): ").concat(executablePath, ". Check the configured executable, its interpreter and host execute access."), executablePath, String(cause.code), undefined, context);
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure) {
        if (cause.reason === "integrity")
            return new analysisErrorCore_js_1.AnalysisArtifactChangedError(context.operation, path, cause.message, {
                cause: cause,
            });
        if (cause.reason === "cancelled")
            return new analysisErrorCore_js_1.AnalysisCancelledError(context.operation);
        if (cause.reason === "limit" ||
            cause.reason === "path" ||
            cause.reason === "format")
            return new analysisErrorCore_js_1.AnalysisInputError(context.operation, { cause: cause }, [
                {
                    path: ["path"],
                    reason: cause.reason === "limit" ? "out_of_range" : "invalid_format",
                    message: cause.message,
                },
            ]);
    }
    if (cause instanceof Error && "code" in cause) {
        if (phase === "configuration")
            return (0, exports.pwntoolsUnavailable)("Selected Python executable is unavailable (".concat(String(cause.code), "): ").concat(path, ". Check the caller-selected path and execute access."), path, String(cause.code), undefined, context);
        if (phase === "artifact-read" &&
            (cause.code === "EACCES" || cause.code === "EPERM"))
            return new analysisErrorCore_js_1.AnalysisAccessDeniedError(context.operation, path, cause.code, {
                cause: cause,
            });
        if (phase === "artifact-read" &&
            (cause.code === "ENOENT" || cause.code === "ENOTDIR"))
            return new analysisErrorCore_js_1.AnalysisInputError(context.operation, { cause: cause }, [
                {
                    path: ["path"],
                    reason: "invalid_value",
                    message: "Selected object could not be read (".concat(String(cause.code), "): ").concat(path, "."),
                },
            ]);
    }
    return new providerAdapterError_js_1.ProviderAdapterError(context.providerId, context.operation, {
        cause: cause,
        diagnostics: __assign(__assign(__assign(__assign({ phase: phase, path: path }, (context.precedingOutput === undefined
            ? {}
            : { preceding_output: __assign({}, context.precedingOutput) })), { reason: cause instanceof Error ? cause.message : String(cause) }), (failureEvidence.marker === undefined
            ? {}
            : { resource_failure_marker: __assign({}, failureEvidence.marker) })), (cause instanceof OwnedCommand_js_1.OwnedCommandFailure
            ? __assign({ failure_kind: cause.reason, exit_code: (_u = (_t = cause.snapshot) === null || _t === void 0 ? void 0 : _t.exitCode) !== null && _u !== void 0 ? _u : null, signal: (_w = (_v = cause.snapshot) === null || _v === void 0 ? void 0 : _v.signal) !== null && _w !== void 0 ? _w : null, stdout: (_y = (_x = cause.snapshot) === null || _x === void 0 ? void 0 : _x.stdout.text) !== null && _y !== void 0 ? _y : null, stderr: (_0 = (_z = cause.snapshot) === null || _z === void 0 ? void 0 : _z.stderr.text) !== null && _0 !== void 0 ? _0 : null }, (cause.snapshot === null
                ? {}
                : {
                    captured_output: __assign({}, (0, exports.capturedPwntoolsOutput)(cause.snapshot)),
                })) : {})),
    });
};
exports.pwntoolsDecoderFailure = pwntoolsDecoderFailure;
/** Report caller-selected engine absence with its actual configuration and host constraint. */
var pwntoolsUnavailable = function (reason, path, systemCode, capturedOutput, context) {
    var _a;
    if (context === void 0) { context = DEFAULT_CONTEXT; }
    return new providerSelectionError_js_1.ProviderSelectionError(__assign(__assign({}, (capturedOutput === undefined ? {} : { capturedOutput: capturedOutput })), { userMessage: reason, operation: context.operation, reason: "provider_unavailable", requestedProviderId: context.providerId, candidateIds: [context.providerId], rejections: [
            {
                providerId: context.providerId,
                code: "provider_unavailable",
                reason: reason,
                diagnostics: __assign({ configuration_key: (_a = context.configurationKey) !== null && _a !== void 0 ? _a : "REA_PWNTOOLS_PYTHON", executable_path: path }, (systemCode === undefined ? {} : { system_code: systemCode })),
            },
        ] }));
};
exports.pwntoolsUnavailable = pwntoolsUnavailable;
/** Retain bounded text output and the shared supervisor's observed truncation flag. */
var capturedPwntoolsOutput = function (snapshot) { return ({
    stdout: snapshot.stdout.text,
    stderr: snapshot.stderr.text,
    truncated: snapshot.diagnosticTruncated === true,
}); };
exports.capturedPwntoolsOutput = capturedPwntoolsOutput;
