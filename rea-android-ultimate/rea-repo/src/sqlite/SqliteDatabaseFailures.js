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
exports.sqliteDatabaseFailure = exports.capturedSqliteOutput = void 0;
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var ArtifactFileOperation_js_1 = require("../artifacts/ArtifactFileOperation.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var OwnedCommand_js_1 = require("../process/OwnedCommand.js");
var sqliteDatabase_js_1 = require("../domain/sqlite/sqliteDatabase.js");
var SqliteDatabaseLimits_js_1 = require("./SqliteDatabaseLimits.js");
/** Preserve diagnostics independently of worker exit and private-root cleanup. */
var capturedSqliteOutput = function (snapshot) { return ({
    stdout: snapshot.stdout.text,
    stderr: snapshot.stderr.text,
    truncated: snapshot.diagnosticTruncated === true,
}); };
exports.capturedSqliteOutput = capturedSqliteOutput;
/** The file-set member a filesystem error names, if it is the database, its WAL or its journal. */
var busyMember = function (cause, path) {
    var failed = "path" in cause ? cause.path : undefined;
    return typeof failed === "string" &&
        [path, "".concat(path, "-wal"), "".concat(path, "-journal")].includes(failed)
        ? failed
        : path;
};
/** Preserve artifact, caller, process, resource and output failure meanings. */
var sqliteDatabaseFailure = function (cause, path, phase, signal) {
    var _a, _b;
    var operation = "inspect_sqlite_database";
    if (cause instanceof analysisErrorBase_js_1.AnalysisError)
        return cause;
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure) {
        if (cause.cleanup !== undefined) {
            var physicalRead = cause instanceof ArtifactFileOperation_js_1.ArtifactFileCleanupFailure
                ? cause.fileCleanupFailure.outcome
                : undefined;
            var previous = (physicalRead === null || physicalRead === void 0 ? void 0 : physicalRead.kind) === "failed"
                ? (0, exports.sqliteDatabaseFailure)(physicalRead.cause, path, phase)
                : (signal === null || signal === void 0 ? void 0 : signal.aborted)
                    ? new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: signal.reason })
                    : (physicalRead === null || physicalRead === void 0 ? void 0 : physicalRead.kind) === "completed" || cause.cause === undefined
                        ? undefined
                        : (0, exports.sqliteDatabaseFailure)(cause.cause, path, phase);
            var error = new providerCleanupError_js_1.ProviderCleanupError(sqliteDatabase_js_1.SQLITE_PROVIDER_IDENTITY.id, cause.cleanup.resources, {
                reason: cause.cleanup.reason,
                previous_error: previous === undefined ? null : (0, analysisErrorProjection_js_1.projectAnalysisError)(previous),
            }, { operation: operation, cause: cause });
            (0, ArtifactFileOperation_js_1.bindArtifactFileCleanup)(cause, error);
            return error;
        }
        if (cause.reason === "io" && cause.cause !== undefined)
            return (0, exports.sqliteDatabaseFailure)(cause.cause, path, phase, signal);
        if (cause.reason === "integrity")
            return new analysisErrorCore_js_1.AnalysisArtifactChangedError(operation, path, cause.message, {
                cause: cause,
            });
        if (cause.reason === "cancelled")
            return new analysisErrorCore_js_1.AnalysisCancelledError(operation, {
                cause: (0, ArtifactFileOperation_js_1.artifactFileCancellationCause)(cause),
            });
        return new analysisErrorCore_js_1.AnalysisInputError(operation, { cause: cause }, [
            {
                path: ["path"],
                reason: "invalid_format",
                message: cause.message,
            },
        ]);
    }
    if (cause instanceof Error && cause.name === "AbortError")
        return new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: cause });
    if (cause instanceof OwnedCommand_js_1.OwnedCommandFailure) {
        var projected = ownedCommandFailure(cause);
        if (projected !== undefined)
            return projected;
    }
    if (phase === "artifact-read" && cause instanceof Error && "code" in cause) {
        if (cause.code === "EACCES" || cause.code === "EPERM")
            return new analysisErrorCore_js_1.AnalysisAccessDeniedError(operation, path, cause.code, {
                cause: cause,
            });
        // Windows reports a sharing violation as EBUSY: another process holds the file without read
        // sharing. The unchanged request succeeds once that process releases it. Name the member of the
        // file set that was busy (the database, its WAL or its journal) when the error identifies it.
        if (cause.code === "EBUSY")
            return new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(sqliteDatabase_js_1.SQLITE_PROVIDER_IDENTITY.id, operation, "Selected database file set is in use by another process (EBUSY): ".concat(busyMember(cause, path)), {
                cause: cause,
                retryable: true,
                userMessage: "The selected SQLite database is held open by another process without read sharing. Close that application or inspect a copy, then retry.",
            });
        if (cause.code === "ENOENT" ||
            cause.code === "ENOTDIR" ||
            cause.code === "ELOOP" ||
            cause.code === "ENAMETOOLONG")
            return new analysisErrorCore_js_1.AnalysisInputError(operation, { cause: cause }, [
                {
                    path: ["path"],
                    reason: "invalid_value",
                    message: "Selected database file set could not be read (".concat(String(cause.code), "): ").concat(path),
                },
            ]);
    }
    return new providerAdapterError_js_1.ProviderAdapterError(sqliteDatabase_js_1.SQLITE_PROVIDER_IDENTITY.id, operation, {
        cause: cause,
        diagnostics: __assign({ phase: phase, path: path, reason: cause instanceof Error ? cause.message : String(cause) }, (cause instanceof OwnedCommand_js_1.OwnedCommandFailure && cause.snapshot !== null
            ? {
                failure_kind: cause.reason,
                exit_code: (_a = cause.snapshot.exitCode) !== null && _a !== void 0 ? _a : null,
                signal: (_b = cause.snapshot.signal) !== null && _b !== void 0 ? _b : null,
                captured_output: __assign({}, (0, exports.capturedSqliteOutput)(cause.snapshot)),
            }
            : {})),
    });
};
exports.sqliteDatabaseFailure = sqliteDatabaseFailure;
var ownedCommandFailure = function (cause) {
    var _a;
    var operation = "inspect_sqlite_database";
    var capturedOutput = cause.snapshot === null ? undefined : (0, exports.capturedSqliteOutput)(cause.snapshot);
    var options = __assign({ cause: cause }, (capturedOutput === undefined ? {} : { capturedOutput: capturedOutput }));
    if (cause.cleanupFailure !== null)
        return new providerCleanupError_js_1.ProviderCleanupError(sqliteDatabase_js_1.SQLITE_PROVIDER_IDENTITY.id, cause.resources, __assign({ reason: cause.cleanupFailure, previous_error: {
                failure_kind: cause.reason,
                message: cause.message,
            } }, (capturedOutput === undefined
            ? {}
            : { captured_output: __assign({}, capturedOutput) })), { operation: operation, cause: cause });
    if (cause.reason === "cancelled")
        return new analysisErrorCore_js_1.AnalysisCancelledError(operation, options);
    if (cause.reason === "timeout")
        return new analysisErrorCore_js_1.AnalysisTimeoutError(operation, SqliteDatabaseLimits_js_1.SQLITE_DATABASE_LIMITS.timeoutMs, options);
    if (cause.reason === "output-limit")
        return new analysisErrorCore_js_1.AnalysisOutputError(operation, cause.message, options);
    if (((_a = cause.snapshot) === null || _a === void 0 ? void 0 : _a.stderr.text.includes("JavaScript heap out of memory")) ===
        true)
        return new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "memory", "Owned SQLite worker reported JavaScript heap exhaustion.", {
            javascript_heap_bytes: 256 * 1024 * 1024,
        }, options);
    return undefined;
};
