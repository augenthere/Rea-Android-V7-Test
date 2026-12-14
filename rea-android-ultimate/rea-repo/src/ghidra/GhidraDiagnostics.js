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
exports.ghidraDiagnosticStream = exports.createGhidraDiagnostics = exports.GHIDRA_PROCESS_DIAGNOSTIC_BYTES = void 0;
var ProviderDiagnosticRedaction_js_1 = require("../process/ProviderDiagnosticRedaction.js");
/** Aggregate in-memory retention budget for this provider's launcher output. */
exports.GHIDRA_PROCESS_DIAGNOSTIC_BYTES = 8 * 1024 * 1024;
/** Preserve actionable runtime coordinates after cleanup and redact bearer data. */
var createGhidraDiagnostics = function (options) {
    var _a, _b, _c, _d;
    if (options.runtimeRoot === undefined &&
        options.launch === undefined &&
        Object.keys(options.previous).length > 0) {
        var history_1 = __assign({}, options.previous);
        delete history_1.failure_output;
        return history_1;
    }
    return __assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign({ target_path: options.targetPath, target_sha256: options.targetSha256 }, (options.targetAdmission === undefined
        ? {}
        : { target_admission: options.targetAdmission })), { transport: options.transport, provider_version: options.providerVersion, profile_digest: options.profileDigest }), (options.runId === undefined ? {} : { run_id: options.runId })), (options.runtimeRoot === undefined
        ? {}
        : { runtime_root: options.runtimeRoot })), (options.socketRoot === undefined
        ? {}
        : { socket_root: options.socketRoot })), (options.endpointPath === undefined
        ? {}
        : { endpoint_path: options.endpointPath })), (options.launch === undefined
        ? {}
        : __assign({ project_root: options.launch.projectRoot, ghidra_log_path: options.launch.ghidraLogPath, script_log_path: options.launch.scriptLogPath, process_id: (_a = options.launch.process.pid) !== null && _a !== void 0 ? _a : null }, (options.launch.launchSupport === undefined
            ? {}
            : {
                launch_support: options.launch.launchSupport.map(function (output) { return (__assign({}, output)); }),
            })))), (((_b = options.launch) === null || _b === void 0 ? void 0 : _b.configuredMaxHeap) === undefined
        ? {}
        : { configured_jvm_max_heap: options.launch.configuredMaxHeap })), (options.snapshot === undefined
        ? {}
        : {
            exit_code: (_c = options.snapshot.exitCode) !== null && _c !== void 0 ? _c : null,
            exit_signal: (_d = options.snapshot.signal) !== null && _d !== void 0 ? _d : null,
            diagnostic_truncated: options.snapshot.diagnosticTruncated === true,
            output_incomplete: options.snapshot.outputIncomplete === true,
            stdout: (0, exports.ghidraDiagnosticStream)(options.snapshot.stdout, options.token),
            stderr: (0, exports.ghidraDiagnosticStream)(options.snapshot.stderr, options.token),
        })), (options.failure_output === undefined
        ? {}
        : { failure_output: options.failure_output }));
};
exports.createGhidraDiagnostics = createGhidraDiagnostics;
var ghidraDiagnosticStream = function (stream, token) { return (__assign({ text: (0, ProviderDiagnosticRedaction_js_1.redactCapturedTransportCredential)(stream, token, "[REDACTED]"), 
    // Preserve the historical total-byte counter; text is now bounded separately.
    bytes: stream.observedBytes, retained_bytes: stream.bytes }, (stream.invalidUtf8 === true ? { invalid_utf8: true } : {}))); };
exports.ghidraDiagnosticStream = ghidraDiagnosticStream;
