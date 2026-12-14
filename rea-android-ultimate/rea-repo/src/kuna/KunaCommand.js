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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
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
exports.copyAndHash = exports.runKunaCommand = exports.kunaFileCleanupError = exports.KUNA_INVENTORY_OUTPUT_BYTES = void 0;
var node_crypto_1 = require("node:crypto");
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var node_stream_1 = require("node:stream");
var promises_2 = require("node:stream/promises");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var OwnedCommand_js_1 = require("../process/OwnedCommand.js");
var StableFileHash_js_1 = require("../filesystem/StableFileHash.js");
var OwnedRegularFile_js_1 = require("../filesystem/OwnedRegularFile.js");
var KunaInstallation_js_1 = require("./KunaInstallation.js");
var KunaRelease_js_1 = require("./KunaRelease.js");
/**
 * `kuna functions --json` costs ~210 bytes per function; this admits about
 * 600,000 functions, above the 392,814 of the largest image Kuna documents.
 */
exports.KUNA_INVENTORY_OUTPUT_BYTES = 128 * 1024 * 1024;
var message = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
/** Preserve the operation's typed failure while attaching descriptor cleanup. */
var kunaFileCleanupError = function (failure, operation) {
    var cleanup = new providerCleanupError_js_1.ProviderCleanupError(KunaRelease_js_1.KUNA_PROVIDER_ID, [failure.path], { reason: message(failure.cleanupCause) }, { cause: failure, operation: operation });
    var cancellation = (0, OwnedRegularFile_js_1.regularFileCancellation)(failure);
    if (cancellation !== undefined)
        return new analysisErrorCore_js_1.AnalysisCancelledError(operation, {
            cause: cancellation.reason,
            cleanup: {
                reason: message(failure.cleanupCause),
                resources: [failure.path],
            },
        });
    if (failure.outcome.kind === "completed")
        return cleanup;
    var primaryCause = failure.outcome.cause;
    var primary = primaryCause instanceof analysisErrorBase_js_1.AnalysisError
        ? primaryCause
        : new providerAdapterError_js_1.ProviderAdapterError(KunaRelease_js_1.KUNA_PROVIDER_ID, operation, {
            cause: primaryCause,
            userMessage: "Kuna ".concat(operation, " failed: ").concat(message(primaryCause)),
        });
    return (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(primary, cleanup, operation);
};
exports.kunaFileCleanupError = kunaFileCleanupError;
/** File metadata that, unchanged, lets a verified digest stand without re-hashing. */
var verifiedExecutables = new Map();
/**
 * Confirm the executable still has the digest its analysis profile committed,
 * so no answer names one Kuna build while another produced it.
 */
var verifyExecutable = function (installation, signal, retainFailedFileClose) { return __awaiter(void 0, void 0, void 0, function () {
    var status, identity, known, sha256;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, promises_1.stat)(installation.executable, { bigint: true })];
            case 1:
                status = _a.sent();
                identity = [
                    status.dev,
                    status.ino,
                    status.size,
                    status.mtimeNs,
                    status.ctimeNs,
                ].join(":");
                known = verifiedExecutables.get(installation.executable);
                sha256 = (known === null || known === void 0 ? void 0 : known.identity) === identity ? known.sha256 : undefined;
                if (!(sha256 === undefined)) return [3 /*break*/, 3];
                return [4 /*yield*/, (0, StableFileHash_js_1.hashStableFile)(installation.executable, {
                        signal: signal,
                        retainFailedClose: function (owner) {
                            return retainFailedFileClose(owner, installation.executable);
                        },
                    })];
            case 2:
                sha256 = (_a.sent()).sha256;
                verifiedExecutables.set(installation.executable, { identity: identity, sha256: sha256 });
                _a.label = 3;
            case 3: return [2 /*return*/, sha256 === installation.sha256 ? undefined : sha256];
        }
    });
}); };
/** Run Kuna under an owned process group with REA's environment and limits. */
var runKunaCommand = function (request) { return __awaiter(void 0, void 0, void 0, function () {
    var installation, changed, cause_1, cancellation, snapshot, cause_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                installation = request.installation;
                _a.label = 1;
            case 1:
                _a.trys.push([1, 3, , 4]);
                return [4 /*yield*/, verifyExecutable(installation, request.signal, request.retainFailedFileClose)];
            case 2:
                changed = _a.sent();
                if (changed !== undefined)
                    return [2 /*return*/, {
                            kind: "failed",
                            error: new providerAdapterError_js_1.ProviderAdapterError(KunaRelease_js_1.KUNA_PROVIDER_ID, request.operation, {
                                userMessage: "".concat(installation.executable, " changed after this target was opened; reopen the target so REA probes the current Kuna executable."),
                                diagnostics: {
                                    expected_sha256: installation.sha256,
                                    observed_sha256: changed,
                                },
                            }),
                        }];
                return [3 /*break*/, 4];
            case 3:
                cause_1 = _a.sent();
                if (cause_1 instanceof OwnedRegularFile_js_1.RegularFileCleanupFailure) {
                    return [2 /*return*/, {
                            kind: "failed",
                            error: (0, exports.kunaFileCleanupError)(cause_1, request.operation),
                            fileCleanupFailure: cause_1,
                        }];
                }
                cancellation = (0, OwnedRegularFile_js_1.regularFileCancellation)(cause_1);
                return [2 /*return*/, {
                        kind: "failed",
                        error: cancellation !== undefined
                            ? new analysisErrorCore_js_1.AnalysisCancelledError(request.operation, {
                                cause: cancellation.reason,
                            })
                            : new providerAdapterError_js_1.ProviderAdapterError(KunaRelease_js_1.KUNA_PROVIDER_ID, request.operation, {
                                cause: cause_1,
                                userMessage: "Cannot verify ".concat(installation.executable, ": ").concat(message(cause_1)),
                            }),
                    }];
            case 4:
                _a.trys.push([4, 6, , 7]);
                return [4 /*yield*/, (0, OwnedCommand_js_1.runOwnedCommand)(__assign(__assign({ command: installation.executable, arguments: request.arguments, runId: "rea-kuna-".concat((0, node_crypto_1.randomUUID)()) }, (installation.script ? { expectedCommand: null } : {})), { cwd: request.workspace, hostEnvironment: (0, KunaInstallation_js_1.kunaChildEnvironment)(installation.configuration), env: { TMPDIR: request.workspace } }), __assign({ timeoutMs: Math.max(1, request.timeoutMs), diagnosticBytes: request.outputBytes }, (request.stdout === undefined ? {} : { stdout: request.stdout })), __assign({ signal: request.signal }, (request.launcher === undefined
                        ? {}
                        : { launcher: request.launcher })))];
            case 5:
                snapshot = _a.sent();
                return [2 /*return*/, { kind: "ok", snapshot: snapshot }];
            case 6:
                cause_2 = _a.sent();
                return [2 /*return*/, commandFailure(cause_2, request)];
            case 7: return [2 /*return*/];
        }
    });
}); };
exports.runKunaCommand = runKunaCommand;
/** Copy a file and return the SHA-256 of exactly the bytes copied. */
var copyAndHash = function (source, destination, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var hash;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                hash = (0, node_crypto_1.createHash)("sha256");
                return [4 /*yield*/, (0, promises_2.pipeline)((0, node_fs_1.createReadStream)(source), new node_stream_1.Transform({
                        transform: function (chunk, _encoding, callback) {
                            hash.update(chunk);
                            callback(null, chunk);
                        },
                    }), (0, node_fs_1.createWriteStream)(destination, { flags: "wx", mode: 384 }), { signal: signal })];
            case 1:
                _a.sent();
                return [2 /*return*/, hash.digest("hex")];
        }
    });
}); };
exports.copyAndHash = copyAndHash;
/** Map an owned-command failure to its typed error, keeping unproven cleanup owned. */
var commandFailure = function (cause, request) {
    var _a, _b, _c;
    var operation = request.operation;
    var subcommand = (_a = request.arguments[0]) !== null && _a !== void 0 ? _a : "";
    if (!(cause instanceof OwnedCommand_js_1.OwnedCommandFailure))
        return {
            kind: "failed",
            error: request.signal.aborted
                ? new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: cause })
                : new providerAdapterError_js_1.ProviderAdapterError(KunaRelease_js_1.KUNA_PROVIDER_ID, operation, {
                    cause: cause,
                    userMessage: "Cannot run ".concat(request.installation.executable, ": ").concat(message(cause)),
                }),
        };
    var snapshot = cause.snapshot;
    var capturedOutput = snapshot === null
        ? undefined
        : {
            // Output can be evidence-sized, not diagnostic-sized; keep only its
            // tail. Output that overflowed its buffer is a cut-off document
            // whose tail explains nothing, so none of it is kept.
            stdout: cause.reason === "output-limit"
                ? ""
                : snapshot.stdout.text.slice(-4096),
            stderr: snapshot.stderr.text,
            truncated: snapshot.diagnosticTruncated === true ||
                snapshot.outputIncomplete === true ||
                snapshot.stdout.text.length > 4096,
            exit_code: (_b = snapshot.exitCode) !== null && _b !== void 0 ? _b : null,
            signal: (_c = snapshot.signal) !== null && _c !== void 0 ? _c : null,
        };
    var details = __assign({ cause: cause }, (capturedOutput === undefined ? {} : { capturedOutput: capturedOutput }));
    if (cause.cleanupFailure !== null)
        return {
            kind: "retained",
            error: new providerCleanupError_js_1.ProviderCleanupError(KunaRelease_js_1.KUNA_PROVIDER_ID, __spreadArray(__spreadArray([], cause.resources, true), [request.workspace], false), { reason: cause.cleanupFailure }, { operation: operation, cause: cause }),
            owner: cause.cleanupOwner,
        };
    if (cause.reason === "cancelled")
        return {
            kind: "failed",
            error: new analysisErrorCore_js_1.AnalysisCancelledError(operation, details),
        };
    if (cause.reason === "timeout")
        return {
            kind: "failed",
            error: new analysisErrorCore_js_1.AnalysisTimeoutError(operation, request.reportedTimeoutMs, details),
        };
    // The same target and executable always produce the same output, so a
    // fixed buffer it overflows is a memory bound, not a busy admission queue.
    if (cause.reason === "output-limit")
        return {
            kind: "failed",
            error: new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "memory", "kuna ".concat(subcommand, " wrote more than ").concat(String(request.outputBytes), " bytes of output."), { output_limit_bytes: request.outputBytes }, __assign(__assign({}, details), { remediationAction: "REA buffers at most ".concat(String(request.outputBytes), " bytes of kuna ").concat(subcommand, " output, so repeating this request for this target fails the same way. Use another provider for it.") })),
        };
    var exitCode = capturedOutput === null || capturedOutput === void 0 ? void 0 : capturedOutput.exit_code;
    return {
        kind: "failed",
        error: new providerAdapterError_js_1.ProviderAdapterError(KunaRelease_js_1.KUNA_PROVIDER_ID, operation, __assign(__assign({}, details), { userMessage: "kuna ".concat(subcommand, " failed").concat(exitCode === undefined || exitCode === null ? "" : " with exit code ".concat(String(exitCode)), ": ").concat((capturedOutput === null || capturedOutput === void 0 ? void 0 : capturedOutput.stderr.trim().split("\n").at(-1)) || cause.message) })),
    };
};
