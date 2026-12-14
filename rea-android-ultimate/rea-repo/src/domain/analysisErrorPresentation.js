"use strict";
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
exports.assertKnownAnalysisErrorTag = exports.analysisErrorUserMessage = exports.analysisErrorCategory = exports.analysisErrorRemediationAction = void 0;
var analysisErrorCore_js_1 = require("./analysisErrorCore.js");
var artifactOperationError_js_1 = require("./artifactOperationError.js");
var configurationErrors_js_1 = require("./configurationErrors.js");
var browserObservationError_js_1 = require("./browserObservationError.js");
var evidenceErrors_js_1 = require("./evidenceErrors.js");
var hopperErrors_js_1 = require("./hopperErrors.js");
var providerSelectionError_js_1 = require("./providerSelectionError.js");
var providerAdapterError_js_1 = require("./providerAdapterError.js");
var unknownRegistryError_js_1 = require("./unknownRegistryError.js");
var providerOperationHealth_js_1 = require("./providerOperationHealth.js");
var analysisErrorBase_js_1 = require("./analysisErrorBase.js");
var analysisErrorRemediationAction = function (error) {
    var _a, _b;
    error = (0, analysisErrorBase_js_1.resolvedAnalysisError)(error);
    if (error instanceof providerAdapterError_js_1.ProviderAdapterError &&
        error.remediationAction !== undefined)
        return error.remediationAction;
    if (error instanceof browserObservationError_js_1.BrowserObservationError &&
        error.reason === "service_worker_blocked")
        return "Set environment.service_workers to allow to permit this capture, or remove the service worker registration through the browser. REA never removes existing registrations.";
    if (error instanceof analysisErrorCore_js_1.AnalysisCapabilityUnavailableError && error.retryable)
        return "Review details.reason, then retry the same analysis after the condition clears.";
    if (error instanceof evidenceErrors_js_1.EvidenceFileError && error.published !== undefined)
        return "Use the published file at details.published_path and resolve the reported staging cleanup failure.";
    if (error instanceof evidenceErrors_js_1.AnalysisSnapshotMismatchError)
        return "Run analysis without this snapshot, then save a fresh snapshot using the intended artifact, provider, and analysis profile.";
    if (error instanceof analysisErrorCore_js_1.AnalysisUnsupportedTargetError)
        return ((_a = error.remediationAction) !== null && _a !== void 0 ? _a : "Select a target supported by this operation or choose an operation supporting the reported target format.");
    if (error instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError)
        return ((_b = error.remediationAction) !== null && _b !== void 0 ? _b : (error.resource === "capacity"
            ? "Wait for an active analysis to complete, then retry within the reported admission limits."
            : error.resource === "transport"
                ? "Discover retained records with get_evidence_bundle and detail: summary, then inspect compatible records through inspect_analysis_view using an exact Evidence reference. Export complete retained session evidence through export_evidence_bundle to a caller-selected path, or use complete CLI JSON output. The connection remains usable."
                : error.resource === "cpu"
                    ? "Review the reported worker CPU limits and observed signal. Retry with sufficient CPU time or a smaller artifact; REA retains tighter inherited limits."
                    : error.resource === "file-size"
                        ? "Review the reported worker file-size limits and write failure. Retry with a sufficient file-size allowance for the evidence reply; REA retains tighter inherited limits."
                        : "Review the reported worker memory limits and available host memory. Retry with sufficient memory or a smaller artifact; REA retains tighter inherited limits."));
    if (error instanceof analysisErrorCore_js_1.AnalysisTimeoutError &&
        error.remediationAction !== undefined)
        return error.remediationAction;
    if (error instanceof hopperErrors_js_1.HopperTimeoutError)
        return error.operation === undefined
            ? "Review details.launcher and inspect Hopper for ongoing initial analysis or a pending loader, demo, or license dialog. For a large target, increase REA_HOPPER_STARTUP_TIMEOUT_MS in the environment that starts REA and allow at least that long in the MCP client. Resolve retained cleanup before reopening."
            : error.providerState === "busy"
                ? "Check binary_session.analysis_activity, wait for the active Hopper request to finish, then retry."
                : "Check binary_session for Hopper health, then retry the operation.";
    if (error instanceof hopperErrors_js_1.HopperProcessError)
        return hopperProcessRemediation(error);
    if (error instanceof hopperErrors_js_1.HopperStartError)
        return error.ownerRunId === undefined
            ? "Check the Hopper launcher and target details, then retry opening the target."
            : "Use the active REA session ".concat(error.ownerRunId, " or close it before opening this target again.");
    if (error instanceof hopperErrors_js_1.HopperRemoteError)
        return error.diagnosticType === "invalid_request"
            ? "Correct the reported address, document, or arguments and retry."
            : "Review the Hopper diagnostic details and correct the request or target; run `rea doctor` if the provider itself is failing. Repeating the unchanged request is not expected to succeed.";
    if (error instanceof evidenceErrors_js_1.EvidenceReferenceError)
        return "Use an exact Evidence reference retained by this session, supply the complete inline Evidence, re-run its producer, or import its Evidence bundle. close_binary clears retained records.";
    if (error instanceof configurationErrors_js_1.BinaryTargetError &&
        error.constraint === "directory_requires_file")
        return "For a JavaScript/Electron application directory, call analyze_javascript_application with input_path or run `rea analyze <directory>`. For binary analysis, select its executable file.";
    if (error instanceof configurationErrors_js_1.BinaryTargetError &&
        error.constraint === "load_selection_rejected")
        return "Correct the reported load argument (--target-format, --architecture, or --entry-point on the CLI; format, architecture, or entry_point through MCP) and retry.";
    if (error instanceof configurationErrors_js_1.BinaryTargetError &&
        error.constraint === "file_format_rejected")
        return "Review the reported file-format reason and select a supported, well-formed target.";
    if (error instanceof configurationErrors_js_1.BinaryTargetError &&
        error.constraint === "wasm_requires_static_inspection")
        return "For static inspection, call inspect_wasm_artifact with ".concat(JSON.stringify({ path: error.path }), " or run `rea inspect-wasm-artifact <path> --format json`. This separate lane requires caller-supplied WABT 1.0.42 via absolute REA_WABT_BIN_DIRECTORY; check its availability in binary_session. REA does not execute WASM or install tools, and the header alone does not establish that the complete module is valid.");
    if (error instanceof analysisErrorCore_js_1.AnalysisAccessDeniedError ||
        (error instanceof configurationErrors_js_1.BinaryTargetError && error.systemCode !== undefined))
        return "Check the current process's read access to the selected path. Retry with a readable local file.";
    if (error instanceof analysisErrorCore_js_1.AnalysisArtifactChangedError)
        return "Wait until the selected file is stable. For an active binary session, reopen the target with open_binary before retrying so REA acquires its current identity; for a CLI command or target-free tool, rerun the operation.";
    if (error instanceof configurationErrors_js_1.ConfigurationError && error.settings.length > 0)
        return "Correct ".concat(__spreadArray([], new Set(error.settings.map(function (_a) {
            var setting = _a.setting;
            return setting;
        })), true).join(", "), " in the environment that starts REA (your shell or the MCP client's registration), then rerun.");
    if (error instanceof analysisErrorCore_js_1.AnalysisInputError)
        return "Correct the listed arguments and retry.";
    if (error instanceof analysisErrorCore_js_1.AnalysisOutputError &&
        error.remediationAction !== undefined)
        return error.remediationAction;
    if (error instanceof unknownRegistryError_js_1.UnknownRegistryError && error.reason === "not-found")
        return "Check that the unknown_id belongs to this session, then retry.";
    return (0, exports.analysisErrorUserMessage)(error);
};
exports.analysisErrorRemediationAction = analysisErrorRemediationAction;
var analysisErrorCategory = function (error) {
    var _a, _b, _c;
    error = (0, analysisErrorBase_js_1.resolvedAnalysisError)(error);
    if (error instanceof analysisErrorCore_js_1.AnalysisCapabilityUnavailableError && error.retryable)
        return "unavailable";
    if (error instanceof configurationErrors_js_1.BinaryTargetError &&
        error.constraint === "load_selection_rejected")
        return "invalid_input";
    if (error instanceof configurationErrors_js_1.BinaryTargetError &&
        (error.constraint === "wasm_requires_static_inspection" ||
            error.constraint === "file_format_rejected"))
        return "unsupported_target";
    if (error instanceof providerSelectionError_js_1.ProviderSelectionError &&
        error.reason === "provider_unavailable")
        return "unavailable";
    if (error._tag === "ProcessCaptureError")
        return (_a = error.userCategory) !== null && _a !== void 0 ? _a : "execution_failure";
    if (error instanceof browserObservationError_js_1.BrowserObservationError)
        return (_b = error.userCategory) !== null && _b !== void 0 ? _b : browserErrorCategory(error.reason);
    if (error instanceof hopperErrors_js_1.HopperRemoteError &&
        error.diagnosticType === "invalid_request")
        return "invalid_input";
    if (error instanceof hopperErrors_js_1.HopperRemoteError &&
        error.diagnosticType === "authorization")
        return "unavailable";
    if (error instanceof hopperErrors_js_1.HopperProcessError || error instanceof hopperErrors_js_1.HopperStartError)
        return "unavailable";
    if (error instanceof artifactOperationError_js_1.ArtifactOperationError)
        return artifactErrorCategory(error.reason);
    if (error instanceof evidenceErrors_js_1.EvidenceFileError &&
        (error.reason === "missing" ||
            error.reason === "not-file" ||
            error.reason === "wrong-kind" ||
            error.reason === "exists"))
        return "invalid_input";
    return (_c = STATIC_ERROR_CATEGORIES[error._tag]) !== null && _c !== void 0 ? _c : "execution_failure";
};
exports.analysisErrorCategory = analysisErrorCategory;
var browserErrorCategory = function (reason) {
    if (reason === "cancelled")
        return "cancelled";
    if (reason === "timeout")
        return "timeout";
    if (reason === "payload_limit")
        return "truncated";
    if (reason === "target_not_found" ||
        reason === "target_not_allowed" ||
        reason === "service_worker_blocked" ||
        reason === "target_changed" ||
        reason === "endpoint_unreachable" ||
        reason === "disconnected")
        return "unavailable";
    return "execution_failure";
};
var artifactErrorCategory = function (reason) {
    if (reason === "integrity")
        return "integrity_mismatch";
    if (reason === "limit")
        return "truncated";
    if (reason === "cancelled")
        return "cancelled";
    if (reason === "unavailable")
        return "unavailable";
    return "execution_failure";
};
var STATIC_ERROR_CATEGORIES = {
    ConfigurationError: "invalid_input",
    AnalysisInputError: "invalid_input",
    AnalysisAccessDeniedError: "unavailable",
    AnalysisArtifactChangedError: "integrity_mismatch",
    AnalysisCapabilityUnavailableError: "unsupported_provider",
    AnalysisUnsupportedTargetError: "unsupported_target",
    ProviderSelectionError: "unsupported_provider",
    EvidenceIntegrityError: "integrity_mismatch",
    AnalysisCancelledError: "cancelled",
    HopperCancelledError: "cancelled",
    AnalysisTimeoutError: "timeout",
    AnalysisResourceConstraintError: "resource_constraint",
    HopperTimeoutError: "timeout",
    NoBinaryOpenError: "unavailable",
    BinaryTargetError: "unavailable",
};
var analysisErrorUserMessage = function (error) {
    var _a, _b;
    error = (0, analysisErrorBase_js_1.resolvedAnalysisError)(error);
    if (error instanceof evidenceErrors_js_1.AnalysisSnapshotMismatchError)
        return error.message;
    if (error instanceof analysisErrorCore_js_1.AnalysisUnsupportedTargetError)
        return error.message;
    if (error instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError)
        return error.reason;
    if (error instanceof analysisErrorCore_js_1.AnalysisAccessDeniedError)
        return "Host filesystem permissions denied read access to the selected path.";
    if (error instanceof analysisErrorCore_js_1.AnalysisArtifactChangedError)
        return "The selected artifact changed during acquisition; no stable snapshot was decoded.";
    if (error instanceof analysisErrorCore_js_1.AnalysisInputError)
        return ((_a = error.userMessage) !== null && _a !== void 0 ? _a : "Analysis input is invalid. Check the arguments and try again.");
    var hopperMessage = hopperErrorUserMessage(error);
    if (hopperMessage !== undefined)
        return hopperMessage;
    if (error.userMessage !== undefined)
        return error.userMessage;
    if (error instanceof analysisErrorCore_js_1.AnalysisCapabilityUnavailableError && error.retryable)
        return "Required runtime controls are unavailable for this attempt.";
    var standardMessage = standardErrorMessage(error._tag);
    if (standardMessage !== undefined)
        return standardMessage;
    if (error instanceof artifactOperationError_js_1.ArtifactOperationError)
        return artifactMessage(error);
    if (error instanceof evidenceErrors_js_1.EvidenceReferenceError)
        return error.reason === "missing"
            ? "Evidence ".concat(error.evidenceId, " is not retained in this session. Supply complete inline Evidence, re-run its producer, or import its bundle before using this reference.")
            : "Evidence ".concat(error.evidenceId, " does not match the requested reference (").concat(error.reason, "). Check the expected and actual identity in the diagnostic details.");
    if (error instanceof evidenceErrors_js_1.EvidenceIntegrityError)
        return "Evidence is invalid or has changed. Recreate or re-import it, then try again.";
    if (error instanceof evidenceErrors_js_1.EvidenceFileError)
        return evidenceFileMessage(error);
    if (error instanceof unknownRegistryError_js_1.UnknownRegistryError && error.reason === "not-found")
        return "The requested residual unknown does not exist in this session. Check the unknown_id and try again.";
    if (error instanceof unknownRegistryError_js_1.UnknownRegistryError)
        return "Evidence state changed before the update completed. Refresh the current state and try again.";
    if (error instanceof configurationErrors_js_1.ConfigurationError)
        return error.settings.length === 0
            ? "REA configuration is invalid. Run `rea doctor` and fix the reported setting."
            : "REA configuration is invalid: ".concat(error.settings
                .map(function (_a) {
                var setting = _a.setting, constraint = _a.constraint;
                return constraint.includes(setting)
                    ? constraint.replace(/\.$/u, "")
                    : "".concat(setting, ": ").concat(constraint);
            })
                .join("; "), ".");
    if (error instanceof configurationErrors_js_1.NoBinaryOpenError)
        return error.message;
    if (error instanceof configurationErrors_js_1.BinaryTargetError &&
        error.constraint === "wasm_requires_static_inspection")
        return "".concat(error.message, ". Static WebAssembly inspection uses a separate optional WABT lane, not a native analysis engine.");
    if (error instanceof configurationErrors_js_1.BinaryTargetError)
        return error.constraint === "directory_requires_file"
            ? "open_binary accepts files and macOS app bundles. This target is a directory; JavaScript/Electron application directories can be analyzed directly with analyze_javascript_application or `rea analyze <directory>`."
            : error.constraint === "file_format_rejected" ||
                error.constraint === "load_selection_rejected"
                ? "".concat(error.message, ".")
                : "".concat(error.message, ". Check that the path exists, is readable, and points to a supported file.");
    if (error._tag === "ProcessCaptureError")
        return ((_b = error.userMessage) !== null && _b !== void 0 ? _b : "Process capture could not complete. Run `rea doctor`, then review capture policy and try again.");
    return "Analysis could not complete. Run `rea doctor`, then try again.";
};
exports.analysisErrorUserMessage = analysisErrorUserMessage;
var hopperErrorUserMessage = function (error) {
    var _a, _b;
    if (error instanceof hopperErrors_js_1.HopperTimeoutError) {
        if (error.operation === undefined)
            return "REA timed out waiting for Hopper bridge readiness, which includes initial analysis. Hopper may still be analyzing the target or waiting for a loader, demo, or license dialog. Review the captured launcher outcome and resolve retained cleanup before retrying.";
        var request = error.operation;
        return error.providerState === "busy"
            ? "Hopper timed out during ".concat(request, " while the provider remained busy. Check binary_session.analysis_activity, wait for the active request to finish, then retry.")
            : "Hopper timed out during ".concat(request, " before it started. Check binary_session for provider health, then retry.");
    }
    if (error instanceof hopperErrors_js_1.HopperProcessError)
        return hopperProcessMessage(error);
    if (error instanceof hopperErrors_js_1.HopperStartError)
        return ((_a = error.userMessage) !== null && _a !== void 0 ? _a : "Hopper could not start. Check the launcher and target details, then retry opening the target.");
    if (error instanceof hopperErrors_js_1.HopperRemoteError)
        return "Hopper ".concat((_b = error.operation) !== null && _b !== void 0 ? _b : "analysis", " failed (").concat(String(error.code), ", ").concat(error.diagnosticType, "): ").concat(error.safeMessage);
    return undefined;
};
var RESTART_OWNED_PROVIDER = "Restart the owned provider by calling close_binary, then open the target again and retry.";
var RESTART_UNREACHABLE_HOPPER = "".concat(RESTART_OWNED_PROVIDER, " If Hopper may have exited, call export_evidence_bundle before close_binary; closing clears retained records.");
var hopperProcessRemediation = function (error) {
    if (error.failureCode !== undefined && error.userMessage !== undefined)
        return error.userMessage;
    if (error.stage === "launch")
        return "Review the captured launcher diagnostics and Hopper setup, then retry opening the target.";
    if (error.providerState === "unreachable")
        return RESTART_UNREACHABLE_HOPPER;
    if ((0, providerOperationHealth_js_1.providerRetryAction)(error.providerState) === "restart_provider")
        return RESTART_OWNED_PROVIDER;
    return "Read binary_session.provider_operation_health for this request before retrying or restarting the owned provider.";
};
var hopperProcessMessage = function (error) {
    var _a, _b;
    var stage = error.stage;
    var where = (_a = error.operation) !== null && _a !== void 0 ? _a : stage;
    var request = error.requestId === undefined
        ? ""
        : " Request id ".concat(String(error.requestId), ".");
    var startup = error.userMessage === undefined ? "" : " ".concat(error.userMessage);
    if (error.providerState === "exited") {
        var signal = (_b = error.launcherFailure) === null || _b === void 0 ? void 0 : _b.signal;
        var exit = error.exitCode === null
            ? signal === undefined || signal === null
                ? "no exit code was observed"
                : "signal ".concat(signal)
            : "exit code ".concat(String(error.exitCode));
        var recovery = error.failureCode === undefined && stage !== "launch"
            ? " ".concat(RESTART_OWNED_PROVIDER)
            : "";
        return "Hopper exited during ".concat(where, " (").concat(exit, ").").concat(startup).concat(recovery).concat(request);
    }
    if (error.providerState === "unreachable")
        return "Hopper became unreachable during ".concat(where, "; its process exit was not observed. ").concat(RESTART_UNREACHABLE_HOPPER).concat(startup).concat(request);
    return "Hopper failed during ".concat(where, " and REA could not determine whether the provider is busy, exited, or unreachable.").concat(startup, " Read binary_session.provider_operation_health for this request before retrying or restarting.").concat(request);
};
var standardErrorMessage = function (tag) {
    if (UNREADABLE_OUTPUT_TAGS.has(tag))
        return "Analysis returned an unreadable result. Run `rea doctor` and review the reported details; repeating the unchanged request is not expected to succeed.";
    if (UNSUPPORTED_PROVIDER_TAGS.has(tag))
        return "This analysis is unavailable for the current target. Choose another analysis or target.";
    if (CANCELLED_TAGS.has(tag))
        return "Analysis was cancelled. Start it again when ready.";
    if (TIMEOUT_TAGS.has(tag))
        return "Analysis took too long. Try a smaller request, then run `rea doctor` if it continues.";
    if (ADAPTER_FAILURE_TAGS.has(tag))
        return "Analysis could not complete. Run `rea doctor` and review the reported details; repeating the unchanged request is not expected to succeed.";
    if (START_FAILURE_TAGS.has(tag))
        return "Analysis could not start or stopped unexpectedly. Run `rea doctor`, then try again.";
    return undefined;
};
var UNREADABLE_OUTPUT_TAGS = new Set([
    "AnalysisProtocolError",
    "AnalysisOutputError",
    "HopperProtocolError",
]);
var UNSUPPORTED_PROVIDER_TAGS = new Set([
    "AnalysisCapabilityUnavailableError",
    "ProviderSelectionError",
]);
var CANCELLED_TAGS = new Set([
    "AnalysisCancelledError",
    "HopperCancelledError",
]);
var TIMEOUT_TAGS = new Set([
    "AnalysisTimeoutError",
    "HopperTimeoutError",
]);
var ADAPTER_FAILURE_TAGS = new Set([
    "ProviderAdapterError",
    "HopperRemoteError",
]);
var START_FAILURE_TAGS = new Set([
    "HopperProcessError",
    "HopperStartError",
]);
/** Operations that accept integrity_policy for declared-integrity mismatches. */
var INTEGRITY_POLICY_OPERATIONS = new Set([
    "inventory_artifact",
    "inspect_artifact",
    "extract_artifact",
    "analyze_javascript_application",
]);
var artifactMessage = function (_a) {
    var operation = _a.operation, reason = _a.reason, details = _a.artifactDetails, detail = _a.detail;
    if (reason === "cancelled")
        return "Artifact operation was cancelled. Start it again when ready.";
    if (reason === "limit")
        return "Artifact is too large to process safely. Narrow the requested path or use a smaller artifact.";
    if (reason === "path")
        return (detail !== null && detail !== void 0 ? detail : "Artifact contains a conflicting internal path. Inspect the reported path before retrying.");
    if (reason === "unavailable" && (details === null || details === void 0 ? void 0 : details.unpacked) === true)
        return "ASAR unpacked companion bytes are unavailable for ".concat(details.logicalPath, ". Select the archive in place with its .unpacked directory beside it, then retry.");
    if (reason === "unavailable")
        return "Artifact processing is unavailable for the current target or host. Check artifact support and required tools.";
    if (reason === "integrity" && INTEGRITY_POLICY_OPERATIONS.has(operation))
        return "".concat((details === null || details === void 0 ? void 0 : details.unpacked) === true && details.calculatedSha256 !== null
            ? "Declared ASAR integrity for unpacked entry ".concat(details.logicalPath, " contradicts its companion file; packaging tools commonly sign or strip unpacked native binaries after writing the archive.")
            : "Artifact bytes contradict declared integrity.", " If expected, rerun ").concat(operation === "inventory_artifact" ? "inspect_artifact" : operation, " with integrity_policy=record-and-continue (CLI: --integrity-policy record-and-continue) to retain observed bytes as untrusted; otherwise get a fresh copy.");
    if (reason === "format" || reason === "integrity")
        return "Artifact is invalid or has changed. Get a fresh copy and try again.";
    return "Artifact could not be read or written. Check file access and try again.";
};
var evidenceFileMessage = function (_a) {
    var operation = _a.operation, reason = _a.reason, published = _a.published;
    if (published !== undefined)
        return "The output file was published, but staging cleanup remains incomplete.";
    if (reason === "missing")
        return operation === "read"
            ? "Evidence file does not exist at the selected path. Check the path and try again."
            : "Evidence output directory does not exist. Choose an existing directory and try again.";
    if (reason === "not-file")
        return "Evidence path does not point to a regular file. Choose a file and try again.";
    if (reason === "exists")
        return "Evidence file already exists. Choose another path or allow overwrite.";
    if (reason === "invalid-json")
        return "Evidence file is not valid JSON. Repair or recreate the file and try again.";
    return "Evidence file could not be accessed. Check file permissions and try again.";
};
var KNOWN_ERROR_TAGS = {
    AnalysisProtocolError: true,
    AnalysisInputError: true,
    AnalysisAccessDeniedError: true,
    AnalysisArtifactChangedError: true,
    AnalysisOutputError: true,
    AnalysisCapabilityUnavailableError: true,
    AnalysisUnsupportedTargetError: true,
    AnalysisCancelledError: true,
    AnalysisTimeoutError: true,
    AnalysisResourceConstraintError: true,
    ProviderSelectionError: true,
    ProviderAdapterError: true,
    BrowserObservationError: true,
    ArtifactOperationError: true,
    ProcessCaptureError: true,
    EvidenceIntegrityError: true,
    EvidenceFileError: true,
    UnknownRegistryError: true,
    HopperTimeoutError: true,
    HopperCancelledError: true,
    HopperProtocolError: true,
    HopperRemoteError: true,
    HopperProcessError: true,
    HopperStartError: true,
    ConfigurationError: true,
    NoBinaryOpenError: true,
    BinaryTargetError: true,
};
var assertKnownAnalysisErrorTag = function (tag) {
    if (KNOWN_ERROR_TAGS[tag] !== true)
        throw new TypeError("Unknown analysis error tag");
};
exports.assertKnownAnalysisErrorTag = assertKnownAnalysisErrorTag;
