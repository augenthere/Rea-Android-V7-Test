"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.firmwareCancellation = exports.firmwareFailure = void 0;
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var ArtifactFileOperation_js_1 = require("../artifacts/ArtifactFileOperation.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var FirmwareRelease_js_1 = require("./FirmwareRelease.js");
var zod_1 = require("zod");
/** Translate the producing file owner's outcome without guessing from a later signal. */
var firmwareFailure = function (cause, engine, operation, deadline, treeCleanupLease) {
    if (cause instanceof analysisErrorCore_js_1.AnalysisCancelledError &&
        (deadline === null || deadline === void 0 ? void 0 : deadline.aborted) &&
        cause.cause === deadline.reason)
        return new analysisErrorCore_js_1.AnalysisTimeoutError(operation, FirmwareRelease_js_1.FIRMWARE_LIMITS.timeoutMs, {
            cause: cause.cause,
            partialObservation: cause.partialObservation,
        });
    if (cause instanceof analysisErrorBase_js_1.AnalysisError)
        return cause;
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause.cleanup !== undefined) {
        var cleanup = new providerCleanupError_js_1.ProviderCleanupError(engine, cause.cleanup.resources, { reason: cause.cleanup.reason }, { operation: operation, cause: cause });
        (0, ArtifactFileOperation_js_1.bindArtifactFileCleanup)(cause, cleanup);
        if (!(cause instanceof ArtifactFileOperation_js_1.ArtifactFileCleanupFailure) &&
            !(cause instanceof ArtifactResourceScope_js_1.ArtifactResourceRetryFailure))
            treeCleanupLease === null || treeCleanupLease === void 0 ? void 0 : treeCleanupLease.bindCleanupError(cleanup);
        if (cause instanceof ArtifactFileOperation_js_1.ArtifactFileCleanupFailure) {
            var outcome = cause.fileCleanupFailure.outcome;
            var primary = outcome.kind === "failed"
                ? (0, exports.firmwareFailure)(outcome.cause, engine, operation, deadline, treeCleanupLease)
                : cause.fileCleanupFailure.completionCancellation !== undefined
                    ? (0, exports.firmwareCancellation)(operation, cause.fileCleanupFailure.completionCancellation.reason, deadline)
                    : undefined;
            if (primary !== undefined)
                return (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(primary, cleanup, operation).bindCleanupDependencies([primary, cleanup]);
        }
        if (cause.reason === "cancelled")
            return (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)((0, exports.firmwareCancellation)(operation, (0, ArtifactFileOperation_js_1.artifactFileCancellationCause)(cause), deadline), cleanup, operation).bindCleanupDependencies([cleanup]);
        return cleanup;
    }
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause.reason === "cancelled")
        return (0, exports.firmwareCancellation)(operation, (0, ArtifactFileOperation_js_1.artifactFileCancellationCause)(cause), deadline);
    if (cause instanceof zod_1.z.ZodError)
        return new analysisErrorCore_js_1.AnalysisOutputError(operation, "Tool report violated the pinned producer protocol", { cause: cause });
    return new providerAdapterError_js_1.ProviderAdapterError(engine, operation, {
        cause: cause,
        diagnostics: {
            reason: cause instanceof Error ? cause.message : String(cause),
        },
    });
};
exports.firmwareFailure = firmwareFailure;
/** Classify the interruption actually observed, before composing cleanup failures. */
var firmwareCancellation = function (operation, reason, deadline) {
    return (deadline === null || deadline === void 0 ? void 0 : deadline.aborted) && reason === deadline.reason
        ? new analysisErrorCore_js_1.AnalysisTimeoutError(operation, FirmwareRelease_js_1.FIRMWARE_LIMITS.timeoutMs, {
            cause: reason,
        })
        : new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: reason });
};
exports.firmwareCancellation = firmwareCancellation;
