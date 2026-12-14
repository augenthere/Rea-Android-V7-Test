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
exports.projectAnalysisError = void 0;
var jsonValue_js_1 = require("./jsonValue.js");
var immutableJson_js_1 = require("./immutableJson.js");
var analysisErrorPresentation_js_1 = require("./analysisErrorPresentation.js");
var analysisErrorCore_js_1 = require("./analysisErrorCore.js");
var artifactOperationError_js_1 = require("./artifactOperationError.js");
var configurationErrors_js_1 = require("./configurationErrors.js");
var browserObservationError_js_1 = require("./browserObservationError.js");
var evidenceErrors_js_1 = require("./evidenceErrors.js");
var hopperErrors_js_1 = require("./hopperErrors.js");
var providerAdapterError_js_1 = require("./providerAdapterError.js");
var providerSelectionError_js_1 = require("./providerSelectionError.js");
var unknownRegistryError_js_1 = require("./unknownRegistryError.js");
var providerOperationHealth_js_1 = require("./providerOperationHealth.js");
var analysisErrorBase_js_1 = require("./analysisErrorBase.js");
/** Project expected failures into exhaustive, secret-safe caller fields. */
var projectAnalysisError = function (error) {
    var _a, _b, _c, _d;
    var composed = error;
    error = (0, analysisErrorBase_js_1.resolvedAnalysisError)(error);
    var diagnostics = error.diagnostics;
    var capturedOutput = (_a = composed.capturedOutput) !== null && _a !== void 0 ? _a : error.capturedOutput;
    var partialObservation = (_b = composed.partialObservation) !== null && _b !== void 0 ? _b : error.partialObservation;
    (0, analysisErrorPresentation_js_1.assertKnownAnalysisErrorTag)(error._tag);
    var underlyingCode = underlyingErrorCode(error);
    var code = error.cleanupIncomplete ? "cleanup_incomplete" : underlyingCode;
    var primaryDetails = errorDetails(error);
    var details = __assign(__assign(__assign(__assign(__assign(__assign({}, primaryDetails), (diagnostics === undefined ? {} : { diagnostics: diagnostics })), (composed === error || composed.diagnostics === undefined
        ? {}
        : { cleanup_history: composed.diagnostics })), (error.cleanupIncomplete
        ? __assign(__assign({ cleanup: "incomplete", resources: __spreadArray([], error.cleanupResources, true) }, (error.cleanup === undefined
            ? {}
            : { cleanup_reason: error.cleanup.reason })), { execution_failure: (_c = primaryDetails === null || primaryDetails === void 0 ? void 0 : primaryDetails.execution_failure) !== null && _c !== void 0 ? _c : underlyingCode }) : {})), (capturedOutput === undefined
        ? {}
        : {
            captured_output: __assign({}, capturedOutput),
        })), (partialObservation === undefined
        ? {}
        : {
            partial_observation: (0, immutableJson_js_1.isImmutableJsonSnapshot)(partialObservation)
                ? partialObservation
                : jsonValue_js_1.jsonValueSchema.parse(partialObservation),
        }));
    return __assign({ code: code, category: (0, analysisErrorPresentation_js_1.analysisErrorCategory)(error), message: (0, analysisErrorPresentation_js_1.analysisErrorUserMessage)(error), retryable: RETRYABLE_CODES.has(code) ||
            (error instanceof analysisErrorCore_js_1.AnalysisCapabilityUnavailableError &&
                error.retryable) ||
            (code === "resource_constraint" &&
                error instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError &&
                ((_d = error.retryable) !== null && _d !== void 0 ? _d : error.resource === "capacity")), remediation: {
            action: (0, analysisErrorPresentation_js_1.analysisErrorRemediationAction)(error),
        } }, (Object.keys(details).length === 0 ? {} : { details: details }));
};
exports.projectAnalysisError = projectAnalysisError;
var underlyingErrorCode = function (error) {
    if (error instanceof hopperErrors_js_1.HopperRemoteError &&
        error.diagnosticType === "invalid_request")
        return "invalid_request";
    if (error instanceof providerSelectionError_js_1.ProviderSelectionError)
        return error.reason === "provider_unavailable"
            ? "provider_unavailable"
            : "capability_unavailable";
    if (error instanceof browserObservationError_js_1.BrowserObservationError)
        return error.userCategory === "cancelled"
            ? "cancelled"
            : BROWSER_ERROR_CODES[error.reason];
    if (error instanceof artifactOperationError_js_1.ArtifactOperationError)
        return artifactOperationCode(error);
    if (error instanceof configurationErrors_js_1.BinaryTargetError)
        return error.constraint === "load_selection_rejected"
            ? "invalid_request"
            : error.systemCode === undefined
                ? "target_unavailable"
                : "access_denied";
    if (error instanceof evidenceErrors_js_1.EvidenceFileError)
        return evidenceFileCode(error.reason);
    if (error instanceof unknownRegistryError_js_1.UnknownRegistryError)
        return unknownRegistryCode(error.reason);
    if (error._tag === "ProcessCaptureError")
        return processCaptureCode(error);
    return staticErrorCode(error._tag);
};
var BROWSER_ERROR_CODES = {
    endpoint_unreachable: "provider_unavailable",
    invalid_endpoint_response: "unreadable_output",
    target_not_found: "target_unavailable",
    target_not_allowed: "target_unavailable",
    service_worker_blocked: "target_unavailable",
    target_changed: "target_unavailable",
    protocol_error: "unreadable_output",
    disconnected: "provider_unavailable",
    payload_limit: "truncated",
    window_not_found: "unreadable_output",
    window_metadata_missing: "unreadable_output",
    process_ownership_unavailable: "unreadable_output",
    cleanup_failed: "execution_failure",
    cancelled: "cancelled",
    timeout: "provider_timeout",
    secret_unavailable: "unreadable_output",
};
var artifactOperationCode = function (error) {
    if (error.reason === "integrity" && error.artifactDetails !== undefined)
        return "artifact_integrity_mismatch";
    if (error.reason === "limit")
        return "truncated";
    if (error.reason === "cancelled")
        return "cancelled";
    return "artifact_operation_failed";
};
var evidenceFileCode = function (reason) {
    if (reason === "invalid-json")
        return "evidence_integrity_mismatch";
    // A missing, non-file or already-existing path is the caller's selection.
    if (reason === "io")
        return "execution_failure";
    return "invalid_request";
};
var unknownRegistryCode = function (reason) {
    if (reason === "revision-conflict" || reason === "already-exists")
        return "revision_conflict";
    if (reason === "limit")
        return "truncated";
    if (reason === "integrity")
        return "evidence_integrity_mismatch";
    return "execution_failure";
};
var processCaptureCode = function (error) {
    if (error.cleanupIncomplete)
        return "cleanup_incomplete";
    if (error.userCategory === "cancelled")
        return "cancelled";
    return "process_capture_failed";
};
var STATIC_ERROR_CODES = {
    AnalysisProtocolError: "unreadable_output",
    AnalysisOutputError: "unreadable_output",
    HopperProtocolError: "unreadable_output",
    AnalysisInputError: "invalid_request",
    AnalysisAccessDeniedError: "access_denied",
    AnalysisArtifactChangedError: "artifact_changed",
    AnalysisCapabilityUnavailableError: "capability_unavailable",
    AnalysisUnsupportedTargetError: "unsupported_target",
    AnalysisCancelledError: "cancelled",
    HopperCancelledError: "cancelled",
    AnalysisTimeoutError: "provider_timeout",
    AnalysisResourceConstraintError: "resource_constraint",
    HopperTimeoutError: "provider_timeout",
    HopperProcessError: "provider_unavailable",
    HopperStartError: "provider_unavailable",
    ConfigurationError: "configuration_invalid",
    NoBinaryOpenError: "target_unavailable",
    EvidenceIntegrityError: "evidence_integrity_mismatch",
    ProviderAdapterError: "execution_failure",
    HopperRemoteError: "execution_failure",
};
var staticErrorCode = function (tag) {
    switch (tag) {
        case "ArtifactOperationError":
        case "BinaryTargetError":
        case "BrowserObservationError":
        case "EvidenceFileError":
        case "ProcessCaptureError":
        case "ProviderSelectionError":
        case "UnknownRegistryError":
            throw new TypeError("Unhandled specialized analysis error: ".concat(tag));
        default:
            return STATIC_ERROR_CODES[tag];
    }
};
var errorDetails = function (error) {
    var _a, _b, _c;
    return (_c = (_b = (_a = requestErrorDetails(error)) !== null && _a !== void 0 ? _a : artifactStateErrorDetails(error)) !== null && _b !== void 0 ? _b : providerErrorDetails(error)) !== null && _c !== void 0 ? _c : lifecycleErrorDetails(error);
};
var requestErrorDetails = function (error) {
    if (error instanceof analysisErrorCore_js_1.AnalysisUnsupportedTargetError)
        return {
            operation: error.operation,
            path: error.path,
            reason: error.reason,
        };
    if (error instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError)
        return {
            operation: error.operation,
            resource: error.resource,
            reason: error.reason,
            reported_limits: error.reportedLimits,
        };
    if (error instanceof analysisErrorCore_js_1.AnalysisArtifactChangedError)
        return {
            operation: error.operation,
            path: error.path,
            reason: error.reason,
            boundary: "stable-artifact-read",
        };
    if (error instanceof analysisErrorCore_js_1.AnalysisAccessDeniedError)
        return {
            operation: error.operation,
            path: error.path,
            system_code: error.systemCode,
            boundary: "filesystem-read",
        };
    if (error instanceof analysisErrorCore_js_1.AnalysisOutputError)
        return __assign({ operation: error.operation, reason: error.reason }, (error.diagnostics === undefined
            ? {}
            : { diagnostics: error.diagnostics }));
    if (error instanceof analysisErrorCore_js_1.AnalysisInputError && error.issues.length > 0)
        return {
            operation: error.operation,
            issues: error.issues.map(function (issue) { return (__assign(__assign(__assign(__assign({ path: __spreadArray([], issue.path, true), reason: issue.reason }, (issue.message === undefined ? {} : { message: issue.message })), (issue.expected === undefined ? {} : { expected: issue.expected })), (issue.minimum === undefined ? {} : { minimum: issue.minimum })), (issue.maximum === undefined ? {} : { maximum: issue.maximum }))); }),
        };
    if (error instanceof evidenceErrors_js_1.EvidenceReferenceError)
        return {
            evidence_id: error.evidenceId,
            reason: error.reason,
            expected: error.expected,
            actual: error.actual,
        };
    if (error instanceof evidenceErrors_js_1.EvidenceIntegrityError)
        return { reason: error.message };
    return undefined;
};
var artifactStateErrorDetails = function (error) {
    if (error instanceof artifactOperationError_js_1.ArtifactOperationError && error.artifactDetails)
        return {
            logical_path: error.artifactDetails.logicalPath,
            declared_sha256: error.artifactDetails.declaredSha256,
            calculated_sha256: error.artifactDetails.calculatedSha256,
            unpacked: error.artifactDetails.unpacked,
        };
    if (error instanceof artifactOperationError_js_1.ArtifactOperationError)
        return __assign(__assign({ operation: error.operation, reason: error.reason }, (error.reason === "limit" ? { truncated: true } : {})), (error.detail === undefined ? {} : { detail: error.detail }));
    if (error instanceof unknownRegistryError_js_1.UnknownRegistryError)
        return { reason: error.reason };
    if (error instanceof evidenceErrors_js_1.EvidenceFileError)
        return __assign(__assign({ operation: error.operation, reason: error.reason }, (error.path === undefined ? {} : { path: error.path })), (error.published === undefined
            ? {}
            : {
                published: true,
                bytes: error.published.bytes,
                published_path: error.published.path,
            }));
    return undefined;
};
var providerErrorDetails = function (error) {
    if (error instanceof analysisErrorCore_js_1.AnalysisCapabilityUnavailableError)
        return {
            provider_id: error.providerId,
            operation: error.operation,
            reason: error.reason,
        };
    if (error instanceof providerSelectionError_js_1.ProviderSelectionError)
        return {
            operation: error.operation,
            selection_reason: error.reason,
            requested_provider_id: error.requestedProviderId,
            candidate_ids: __spreadArray([], error.candidateIds, true),
            rejections: error.rejections.map(function (rejection) { return ({
                provider_id: rejection.providerId,
                code: rejection.code,
                reason: rejection.reason,
                diagnostics: rejection.diagnostics,
            }); }),
        };
    if (error instanceof providerAdapterError_js_1.ProviderAdapterError)
        return __assign({ provider_id: error.providerId, operation: error.operation }, (error.cleanupIncomplete
            ? {
                cleanup: "incomplete",
                resources: __spreadArray([], error.cleanupResources, true),
            }
            : {}));
    if (error instanceof browserObservationError_js_1.BrowserObservationError) {
        var primaryReason = primaryBrowserFailureReason(error);
        return __assign({ operation: error.operation, reason: error.reason }, (error.cleanupIncomplete
            ? __assign({ cleanup: "incomplete", resources: __spreadArray([], error.cleanupResources, true) }, (primaryReason === undefined
                ? {}
                : { primary_reason: primaryReason })) : {}));
    }
    if (error instanceof hopperErrors_js_1.HopperRemoteError)
        return __assign(__assign({ stage: "analysis", provider_code: error.code, diagnostic_type: error.diagnosticType }, (error.operation === undefined ? {} : { operation: error.operation })), (error.requestId === undefined ? {} : { request_id: error.requestId }));
    if (error instanceof hopperErrors_js_1.HopperProcessError) {
        var stage = error.stage;
        return __assign(__assign(__assign(__assign(__assign({ exit_code: error.exitCode, stage: stage, provider_state: error.providerState, retry_action: (0, providerOperationHealth_js_1.providerRetryAction)(error.providerState, error.failureCode !== undefined || error.stage === "launch") }, (error.failureCode === undefined
            ? {}
            : { failure_code: error.failureCode })), (error.operation === undefined ? {} : { operation: error.operation })), (error.requestId === undefined ? {} : { request_id: error.requestId })), (error.diagnostic === undefined
            ? {}
            : { diagnostics: __assign({}, error.diagnostic) })), (error.launcherFailure === undefined
            ? {}
            : { launcher: error.launcherFailure }));
    }
    if (error instanceof hopperErrors_js_1.HopperStartError)
        return __assign(__assign(__assign(__assign({ stage: "launch", provider_state: "unknown" }, (error.launchRejection === undefined
            ? {}
            : { launch_rejection: __assign({}, error.launchRejection) })), { retry_action: error.ownerRunId === undefined ? "retry" : "unknown" }), (error.ownerRunId === undefined
            ? {}
            : { owner_run_id: error.ownerRunId })), (error.launcherFailure === undefined
            ? {}
            : { launcher: error.launcherFailure }));
    return undefined;
};
var primaryBrowserFailureReason = function (error) {
    var aggregate = error.cause instanceof AggregateError;
    var primary = error.cause instanceof AggregateError ? error.cause.errors[0] : error.cause;
    if (primary instanceof browserObservationError_js_1.BrowserObservationError)
        return primary.reason;
    if (primary instanceof analysisErrorCore_js_1.AnalysisCancelledError)
        return "cancelled";
    if (primary instanceof analysisErrorCore_js_1.AnalysisTimeoutError)
        return "timeout";
    if (typeof primary === "object" && primary !== null && "_tag" in primary)
        return typeof primary._tag === "string"
            ? primary._tag
            : "execution_failure";
    return aggregate ? "execution_failure" : undefined;
};
var lifecycleErrorDetails = function (error) {
    if (error instanceof analysisErrorCore_js_1.AnalysisCancelledError)
        return __assign({ operation: error.operation, cleanup: error.cleanupIncomplete ? "incomplete" : "complete" }, (error.cleanup === undefined || !error.cleanupIncomplete
            ? {}
            : {
                cleanup_reason: error.cleanup.reason,
                resources: __spreadArray([], error.cleanup.resources, true),
                execution_failure: "cancelled",
            }));
    if (error instanceof hopperErrors_js_1.HopperCancelledError)
        return { operation: "hopper", cleanup: "complete" };
    if (error instanceof analysisErrorCore_js_1.AnalysisTimeoutError)
        return __assign({ operation: error.operation, timeout_ms: error.timeoutMs }, (error.cleanup === undefined || !error.cleanupIncomplete
            ? {}
            : {
                cleanup: "incomplete",
                cleanup_reason: error.cleanup.reason,
                resources: __spreadArray([], error.cleanup.resources, true),
            }));
    if (error instanceof hopperErrors_js_1.HopperTimeoutError)
        return __assign(__assign(__assign(__assign({ stage: error.operation === undefined ? "startup" : error.stage, timeout_ms: error.timeoutMs }, (error.launcherOutcome === undefined
            ? {}
            : { launcher: error.launcherOutcome })), { provider_state: error.providerState, retry_action: error.providerState === "busy" ? "wait" : "retry" }), (error.operation === undefined ? {} : { operation: error.operation })), (error.requestId === undefined ? {} : { request_id: error.requestId }));
    if (error._tag === "ProcessCaptureError" && error.cleanupIncomplete)
        return __assign(__assign({ cleanup: "incomplete", resources: __spreadArray([], error.cleanupResources, true) }, (error.cleanupReport === undefined
            ? {}
            : { cleanup_report: jsonValue_js_1.jsonValueSchema.parse(error.cleanupReport) })), (error.executionFailure === undefined
            ? {}
            : { execution_failure: error.executionFailure }));
    if (error._tag === "ProcessCaptureError") {
        var details = __assign(__assign(__assign({}, (error.userCategory === "cancelled"
            ? { operation: "process_capture", cleanup: "complete" }
            : {})), (error.cleanupReport === undefined
            ? {}
            : { cleanup_report: jsonValue_js_1.jsonValueSchema.parse(error.cleanupReport) })), (error.executionFailure === undefined
            ? {}
            : { execution_failure: error.executionFailure }));
        return Object.keys(details).length === 0 ? undefined : details;
    }
    if (error instanceof configurationErrors_js_1.ConfigurationError && error.settings.length > 0)
        return {
            settings: error.settings.map(function (_a) {
                var setting = _a.setting, constraint = _a.constraint;
                return ({
                    setting: setting,
                    constraint: constraint,
                });
            }),
        };
    if (error instanceof configurationErrors_js_1.BinaryTargetError)
        return __assign(__assign({ path: error.path, reason: error.reason }, (error.constraint === undefined
            ? {}
            : { constraint: error.constraint })), (error.systemCode === undefined
            ? {}
            : { system_code: error.systemCode, boundary: "filesystem-read" }));
    return undefined;
};
var RETRYABLE_CODES = new Set([
    "artifact_changed",
    "invalid_request",
    "provider_timeout",
    "cancelled",
    "revision_conflict",
    "provider_unavailable",
]);
