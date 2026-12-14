"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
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
var _AdbProvider_instances, _AdbProvider_createRuntimeRoot, _AdbProvider_resources, _AdbProvider_outputDirectoryRetryLeases, _AdbProvider_pendingOutputDirectoryCleanup, _AdbProvider_activeOperations, _AdbProvider_closing, _AdbProvider_closePromise, _AdbProvider_outputCleanupPromise, _AdbProvider_cleanupResources, _AdbProvider_cleanupError, _AdbProvider_withRuntimeRoot, _AdbProvider_retainOutputDirectoryCleanup, _AdbProvider_retryOutputDirectoryCleanup, _AdbProvider_performOutputDirectoryCleanup, _AdbProvider_executeOperation;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdbProvider = exports.ADB_PROVIDER_IDENTITY = void 0;
var node_crypto_1 = require("node:crypto");
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var providerConfigurationRefusal_js_1 = require("../domain/providerConfigurationRefusal.js");
var AnalysisProvider_js_1 = require("../application/AnalysisProvider.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var AnalysisCleanupLease_js_1 = require("../artifacts/AnalysisCleanupLease.js");
var adbDeviceAnalysis_js_1 = require("../domain/adb/adbDeviceAnalysis.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var result_js_1 = require("../domain/result.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var StableFileHash_js_1 = require("../filesystem/StableFileHash.js");
var OwnedRegularFile_js_1 = require("../filesystem/OwnedRegularFile.js");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var OwnedFileHandle_js_1 = require("../filesystem/OwnedFileHandle.js");
var evidence_js_1 = require("../domain/evidence.js");
var PrivateRuntimeRoot_js_1 = require("../process/PrivateRuntimeRoot.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var PrivateRuntimeRootUnavailableError_js_1 = require("../process/PrivateRuntimeRootUnavailableError.js");
var AdbCommand_js_1 = require("./AdbCommand.js");
var AdbConfiguration_js_1 = require("./AdbConfiguration.js");
var AdbDeviceOutput_js_1 = require("./AdbDeviceOutput.js");
var AdbHostFileName_js_1 = require("./AdbHostFileName.js");
var AdbInputSnapshot_js_1 = require("./AdbInputSnapshot.js");
var AdbDirectoryListing_js_1 = require("./AdbDirectoryListing.js");
var AdbShellOutput_js_1 = require("./AdbShellOutput.js");
/** Stable identity for the ADB device-acquisition provider. */
exports.ADB_PROVIDER_IDENTITY = {
    id: "adb",
    name: "Android Debug Bridge",
    version: null,
};
var DEVICES_TIMEOUT_MS = 20000;
var DEVICES_MAX_OUTPUT_BYTES = 1024 * 1024;
var SHELL_TIMEOUT_MS = 30000;
var GETPROP_MAX_OUTPUT_BYTES = 2 * 1024 * 1024;
var PACKAGE_LIST_TIMEOUT_MS = 60000;
var PACKAGE_LIST_MAX_OUTPUT_BYTES = 8 * 1024 * 1024;
var PM_PATH_TIMEOUT_MS = 30000;
var PM_PATH_MAX_OUTPUT_BYTES = 64 * 1024;
var PULL_TIMEOUT_MS = 600000;
var PULL_MAX_OUTPUT_BYTES = 1024 * 1024;
var LOGCAT_TIMEOUT_MS = 60000;
var LOGCAT_MAX_OUTPUT_BYTES = 4 * 1024 * 1024;
var DUMPSYS_PACKAGE_TIMEOUT_MS = 60000;
var DUMPSYS_PACKAGE_MAX_OUTPUT_BYTES = 8 * 1024 * 1024;
var DUMPSYS_WINDOW_MAX_OUTPUT_BYTES = 8 * 1024 * 1024;
var LISTING_TIMEOUT_MS = 30000;
var LISTING_MAX_OUTPUT_BYTES = 4 * 1024 * 1024;
var SETTINGS_TIMEOUT_MS = 20000;
var SETTINGS_MAX_OUTPUT_BYTES = 1024 * 1024;
var SCREEN_TIMEOUT_MS = 60000;
var SCREEN_MAX_OUTPUT_BYTES = 32 * 1024 * 1024;
var BUGREPORT_TIMEOUT_MS = 600000;
var BUGREPORT_MAX_OUTPUT_BYTES = 1024 * 1024;
var UNPARSED_LINES_REPORTED = 10;
/** Carry the exact digest owner through caller-specific partial-result mapping. */
var AdbDigestFailure = /** @class */ (function (_super) {
    __extends(AdbDigestFailure, _super);
    function AdbDigestFailure(fileFailure, bindCleanupError) {
        var _this = _super.call(this, fileFailure.message, { cause: fileFailure }) || this;
        _this.fileFailure = fileFailure;
        _this.bindCleanupError = bindCleanupError;
        return _this;
    }
    return AdbDigestFailure;
}(Error));
var hashAdbFile = function (path, operation, signal, resources) { return __awaiter(void 0, void 0, void 0, function () {
    var closeLease, cause_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, StableFileHash_js_1.hashStableFile)(path, __assign(__assign({}, (signal === undefined ? {} : { signal: signal })), { retainFailedClose: function (handle) {
                            closeLease = new AnalysisCleanupLease_js_1.AnalysisCleanupLease(function () { return handle.close(); }, [path]);
                            resources.retain({
                                kind: "lease",
                                resource: "".concat(path, " (ADB digest handle)"),
                                lease: closeLease,
                            });
                        } }))];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                cause_1 = _a.sent();
                if (cause_1 instanceof OwnedRegularFile_js_1.RegularFileCleanupFailure ||
                    cause_1 instanceof OwnedRegularFile_js_1.RegularFileCancelled)
                    throw new AdbDigestFailure(cause_1, function (error) {
                        closeLease === null || closeLease === void 0 ? void 0 : closeLease.bindCleanupError(error);
                    });
                if (cause_1 instanceof RegularFile_js_1.RegularFileOperationCancelled)
                    throw new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: cause_1.reason });
                throw cause_1;
            case 3: return [2 /*return*/];
        }
    });
}); };
var adbDigestError = function (cause, operation, partialObservation) {
    if (!(cause instanceof AdbDigestFailure))
        return undefined;
    var digestFailure = cause.fileFailure;
    var digestOutcome = digestFailure.outcome;
    if (digestOutcome.kind === "completed")
        partialObservation = partialObservationWithDigest(partialObservation, digestOutcome.value);
    if (digestFailure instanceof OwnedRegularFile_js_1.RegularFileCancelled)
        return new analysisErrorCore_js_1.AnalysisCancelledError(operation, {
            cause: digestFailure.reason,
            partialObservation: partialObservation,
        });
    var resource = "".concat(digestFailure.path, " (ADB digest handle)");
    var reason = digestFailure.cleanupCause instanceof Error
        ? digestFailure.cleanupCause.message
        : String(digestFailure.cleanupCause);
    var cleanup = new providerCleanupError_js_1.ProviderCleanupError(exports.ADB_PROVIDER_IDENTITY.id, [resource], { reason: reason }, {
        operation: operation,
        cause: digestFailure,
        partialObservation: partialObservation,
    });
    var primaryCause = digestOutcome.kind === "failed" ? digestOutcome.cause : undefined;
    var cancellation = (0, OwnedRegularFile_js_1.regularFileCancellation)(digestFailure);
    if (cancellation !== undefined) {
        var error_1 = new analysisErrorCore_js_1.AnalysisCancelledError(operation, {
            cause: cancellation.reason,
            cleanup: { reason: reason, resources: [resource] },
            partialObservation: partialObservation,
        });
        cause.bindCleanupError(error_1);
        return error_1;
    }
    var primary = primaryCause instanceof analysisErrorBase_js_1.AnalysisError
        ? primaryCause
        : new analysisErrorCore_js_1.AnalysisOutputError(operation, "The pulled file could not be fully digested or its handle could not be closed: ".concat(digestFailure.path), {
            cause: digestOutcome.kind === "failed" ? primaryCause : digestFailure,
            partialObservation: partialObservation,
        });
    primary.retainPartialObservation(partialObservation);
    var error = (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(primary, cleanup, operation);
    cause.bindCleanupError(error);
    return error;
};
var partialObservationWithDigest = function (observation, digest) {
    if (observation.operation === "pull_adb_file") {
        var result = observation.result;
        if (!("digest_status" in result))
            return observation;
        return __assign(__assign({}, observation), { result: {
                client: result.client,
                serial: result.serial,
                local_path: result.local_path,
                device_path: result.device_path,
                bytes: digest.bytes,
                sha256: digest.sha256,
            } });
    }
    if (observation.operation === "collect_adb_bugreport") {
        var result = observation.result;
        if (!("digest_status" in result))
            return observation;
        return __assign(__assign({}, observation), { result: {
                client: result.client,
                serial: result.serial,
                local_path: result.local_path,
                adb_reported_path: result.adb_reported_path,
                bytes: digest.bytes,
                sha256: digest.sha256,
            } });
    }
    return observation;
};
var syncStagedAdbFile = function (path, resources, operation) { return __awaiter(void 0, void 0, void 0, function () {
    var owner, primary, _a, cause_2, resource, stagedOwner, closeLease, released, cleanup, reported_1, failure;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 3, , 4]);
                _a = OwnedFileHandle_js_1.OwnedFileHandle.bind;
                return [4 /*yield*/, (0, promises_1.open)(path, "r+")];
            case 1:
                owner = new (_a.apply(OwnedFileHandle_js_1.OwnedFileHandle, [void 0, _b.sent()]))();
                return [4 /*yield*/, owner.handle.sync()];
            case 2:
                _b.sent();
                return [3 /*break*/, 4];
            case 3:
                cause_2 = _b.sent();
                primary = cause_2;
                return [3 /*break*/, 4];
            case 4:
                if (owner === undefined) {
                    if (primary !== undefined)
                        throw primary;
                    return [2 /*return*/];
                }
                resource = "".concat(path, " (ADB staged-output handle)");
                stagedOwner = owner;
                closeLease = new AnalysisCleanupLease_js_1.AnalysisCleanupLease(function () { return stagedOwner.close(); }, [resource]);
                return [4 /*yield*/, resources.release({
                        kind: "lease",
                        resource: resource,
                        lease: closeLease,
                    })];
            case 5:
                released = _b.sent();
                if (released.kind === "failed") {
                    cleanup = new providerCleanupError_js_1.ProviderCleanupError(exports.ADB_PROVIDER_IDENTITY.id, [resource], {
                        reason: released.cause instanceof Error
                            ? released.cause.message
                            : String(released.cause),
                    }, { operation: operation, cause: released.cause });
                    if (primary !== undefined) {
                        failure = new analysisErrorCore_js_1.AnalysisOutputError(operation, "The staged ADB output could not be synchronized: ".concat(path), { cause: primary });
                        reported_1 = (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(failure, cleanup, operation);
                    }
                    else {
                        reported_1 = cleanup;
                    }
                    closeLease.bindCleanupError(reported_1);
                    throw reported_1;
                }
                if (primary !== undefined)
                    throw primary;
                return [2 /*return*/];
        }
    });
}); };
var clientIdentityResult = function (selection, identity) { return ({
    binary_path: selection.binary,
    path_source: selection.pathSource,
    version: identity.version,
    installed_path: identity.installedPath,
}); };
var reported = function (unparsedLines, coverage) { return ({
    unparsed_lines: unparsedLines.slice(0, UNPARSED_LINES_REPORTED),
    coverage: coverage === "partial" || unparsedLines.length > 0 ? "partial" : "complete",
}); };
var unparsedOverflowLimitation = function (unparsedLines) {
    return unparsedLines.length > UNPARSED_LINES_REPORTED
        ? [
            "unparsed_lines reports the first ".concat(String(UNPARSED_LINES_REPORTED), " of ").concat(String(unparsedLines.length), " unrecognized lines"),
        ]
        : [];
};
/** Materialize the caller's output directory, refusing existing files inside. */
var prepareOutputDirectory = function (operation, directory) { return __awaiter(void 0, void 0, void 0, function () {
    var root, cause_3;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                root = (0, node_path_1.resolve)(directory);
                _a.label = 1;
            case 1:
                _a.trys.push([1, 4, , 5]);
                return [4 /*yield*/, (0, promises_1.mkdir)(root, { recursive: true })];
            case 2:
                _a.sent();
                return [4 /*yield*/, (0, promises_1.access)(root, node_fs_1.constants.W_OK)];
            case 3:
                _a.sent();
                return [3 /*break*/, 5];
            case 4:
                cause_3 = _a.sent();
                return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, "The output directory is not writable or could not be created: ".concat(root), { cause: cause_3 }))];
            case 5: return [2 /*return*/, (0, result_js_1.ok)(root)];
        }
    });
}); };
var refuseExistingTarget = function (operation, path) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, promises_1.lstat)(path).then(function () { return true; }, function () { return false; })];
            case 1:
                if (_a.sent())
                    return [2 /*return*/, new analysisErrorCore_js_1.AnalysisOutputError(operation, "The output file already exists: ".concat(path))];
                return [2 /*return*/, undefined];
        }
    });
}); };
var hardLinksUnsupported = function (cause) {
    return cause instanceof Error &&
        "code" in cause &&
        ["EPERM", "EOPNOTSUPP", "ENOTSUP", "ENOSYS", "EXDEV"].includes(String(cause.code));
};
var describeAdbFailure = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
/** Exclusive-create fallback for filesystems that cannot hard-link staged files. */
var publishScreenExclusively = function (outputPath, bytes, resources, operation, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var output, ownedOutput, handleResource, closeOnly, removeOutput, rollbackIdentity, inspectCloseAndRollback, identity, cause_4, error, writeFailure, cause_5, cause_6, rollback, closeCause_1, error, removed, error;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                    throw new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: signal.reason });
                return [4 /*yield*/, (0, promises_1.open)(outputPath, "wx", 384)];
            case 1:
                output = _a.sent();
                ownedOutput = new OwnedFileHandle_js_1.OwnedFileHandle(output);
                handleResource = "".concat(outputPath, " (ADB publication handle)");
                closeOnly = new AnalysisCleanupLease_js_1.AnalysisCleanupLease(function () { return ownedOutput.close(); }, [handleResource]);
                removeOutput = function (expected) { return __awaiter(void 0, void 0, void 0, function () {
                    var current, cause_7;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                _a.trys.push([0, 2, , 3]);
                                return [4 /*yield*/, (0, promises_1.lstat)(outputPath)];
                            case 1:
                                current = _a.sent();
                                return [3 /*break*/, 3];
                            case 2:
                                cause_7 = _a.sent();
                                if (cause_7 instanceof Error && Reflect.get(cause_7, "code") === "ENOENT")
                                    return [2 /*return*/];
                                throw cause_7;
                            case 3:
                                if (current.dev !== expected.dev ||
                                    current.ino !== expected.ino ||
                                    current.mode !== expected.mode)
                                    throw new Error("The screen output changed before cleanup: ".concat(outputPath));
                                return [4 /*yield*/, (0, promises_1.rm)(outputPath)];
                            case 4:
                                _a.sent();
                                return [2 /*return*/];
                        }
                    });
                }); };
                inspectCloseAndRollback = new AnalysisCleanupLease_js_1.AnalysisCleanupLease(function () { return __awaiter(void 0, void 0, void 0, function () {
                    var _a;
                    return __generator(this, function (_b) {
                        switch (_b.label) {
                            case 0:
                                if (!(rollbackIdentity !== null && rollbackIdentity !== void 0)) return [3 /*break*/, 1];
                                _a = rollbackIdentity;
                                return [3 /*break*/, 3];
                            case 1: return [4 /*yield*/, output.stat()];
                            case 2:
                                _a = (rollbackIdentity = _b.sent());
                                _b.label = 3;
                            case 3:
                                _a;
                                return [4 /*yield*/, ownedOutput.close()];
                            case 4:
                                _b.sent();
                                return [4 /*yield*/, removeOutput(rollbackIdentity)];
                            case 5:
                                _b.sent();
                                return [2 /*return*/];
                        }
                    });
                }); });
                _a.label = 2;
            case 2:
                _a.trys.push([2, 4, , 5]);
                return [4 /*yield*/, output.stat()];
            case 3:
                identity = _a.sent();
                return [3 /*break*/, 5];
            case 4:
                cause_4 = _a.sent();
                resources.retain({
                    kind: "lease",
                    resource: "".concat(outputPath, " (screen output and descriptor)"),
                    lease: inspectCloseAndRollback,
                });
                error = new providerCleanupError_js_1.ProviderCleanupError(exports.ADB_PROVIDER_IDENTITY.id, [handleResource, outputPath], {
                    reason: "The newly created screen output identity could not be established; its descriptor remains owned for cleanup retry",
                }, { operation: operation, cause: cause_4 });
                inspectCloseAndRollback.bindCleanupError(error);
                throw error;
            case 5:
                _a.trys.push([5, 8, , 9]);
                return [4 /*yield*/, output.writeFile(bytes)];
            case 6:
                _a.sent();
                return [4 /*yield*/, output.sync()];
            case 7:
                _a.sent();
                return [3 /*break*/, 9];
            case 8:
                cause_5 = _a.sent();
                writeFailure = { cause: cause_5 };
                return [3 /*break*/, 9];
            case 9:
                if (!(writeFailure === undefined)) return [3 /*break*/, 13];
                _a.label = 10;
            case 10:
                _a.trys.push([10, 12, , 13]);
                return [4 /*yield*/, ownedOutput.close()];
            case 11:
                _a.sent();
                return [2 /*return*/, undefined];
            case 12:
                cause_6 = _a.sent();
                resources.retain({
                    kind: "lease",
                    resource: handleResource,
                    lease: closeOnly,
                });
                return [2 /*return*/, {
                        cause: cause_6,
                        resource: handleResource,
                        bindCleanupError: function (error) {
                            closeOnly.bindCleanupError(error);
                        },
                    }];
            case 13:
                rollback = new AnalysisCleanupLease_js_1.AnalysisCleanupLease(function () { return __awaiter(void 0, void 0, void 0, function () {
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, ownedOutput.close()];
                            case 1:
                                _a.sent();
                                return [4 /*yield*/, removeOutput(identity)];
                            case 2:
                                _a.sent();
                                return [2 /*return*/];
                        }
                    });
                }); });
                _a.label = 14;
            case 14:
                _a.trys.push([14, 16, , 17]);
                return [4 /*yield*/, ownedOutput.close()];
            case 15:
                _a.sent();
                return [3 /*break*/, 17];
            case 16:
                closeCause_1 = _a.sent();
                resources.retain({ kind: "lease", resource: outputPath, lease: rollback });
                error = new providerCleanupError_js_1.ProviderCleanupError(exports.ADB_PROVIDER_IDENTITY.id, [outputPath], { reason: describeAdbFailure(closeCause_1) }, {
                    operation: operation,
                    cause: new AggregateError([writeFailure.cause, closeCause_1], "Screen output write and descriptor cleanup failed", { cause: writeFailure.cause }),
                });
                rollback.bindCleanupError(error);
                throw error;
            case 17: return [4 /*yield*/, resources.release({
                    kind: "lease",
                    resource: outputPath,
                    lease: rollback,
                })];
            case 18:
                removed = _a.sent();
                if (removed.kind === "failed") {
                    error = new providerCleanupError_js_1.ProviderCleanupError(exports.ADB_PROVIDER_IDENTITY.id, [outputPath], { reason: describeAdbFailure(removed.cause) }, {
                        operation: operation,
                        cause: new AggregateError([writeFailure.cause, removed.cause], "Screen output write and rollback failed", { cause: writeFailure.cause }),
                    });
                    rollback.bindCleanupError(error);
                    throw error;
                }
                throw writeFailure.cause;
        }
    });
}); };
var cancellationWithCleanupFailure = function (primary, cleanup, resources) {
    var _a;
    return new analysisErrorCore_js_1.AnalysisCancelledError(primary.operation, __assign(__assign({ cause: new AggregateError([primary, cleanup], "ADB cancellation cleanup failed", { cause: primary }), diagnostics: primary.diagnostics }, (primary.capturedOutput === undefined
        ? {}
        : { capturedOutput: primary.capturedOutput })), { cleanup: {
            reason: [(_a = primary.cleanup) === null || _a === void 0 ? void 0 : _a.reason, cleanup.message]
                .filter(function (reason) { return reason !== undefined; })
                .join("; "),
            resources: __spreadArray([], new Set(__spreadArray(__spreadArray([], primary.cleanupResources, true), resources, true)), true),
        }, partialObservation: primary.partialObservation }));
};
/** Publish an ADB-produced archive without replacing an existing caller file. */
var publishBugreport = function (source, directory) { return __awaiter(void 0, void 0, void 0, function () {
    var fileName, extension, stem, suffix, destination, cause_8;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                fileName = (0, node_path_1.basename)(source);
                extension = (0, node_path_1.extname)(fileName);
                stem = extension === "" ? fileName : fileName.slice(0, -extension.length);
                suffix = 0;
                _a.label = 1;
            case 1:
                destination = (0, node_path_1.join)(directory, suffix === 0 ? fileName : "".concat(stem, " (").concat(String(suffix), ")").concat(extension));
                _a.label = 2;
            case 2:
                _a.trys.push([2, 4, , 5]);
                return [4 /*yield*/, (0, promises_1.copyFile)(source, destination, node_fs_1.constants.COPYFILE_EXCL)];
            case 3:
                _a.sent();
                return [2 /*return*/, destination];
            case 4:
                cause_8 = _a.sent();
                if (cause_8 instanceof Error && "code" in cause_8 && cause_8.code === "EEXIST")
                    return [3 /*break*/, 5];
                throw cause_8;
            case 5:
                suffix += 1;
                return [3 /*break*/, 1];
            case 6: return [2 /*return*/];
        }
    });
}); };
/** A root lease releases its children before removing their containing root. */
var runtimeRootLease = function (root, children) {
    return new AnalysisCleanupLease_js_1.AnalysisCleanupLease(function () { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, children.close()];
                case 1:
                    _a.sent();
                    return [4 /*yield*/, root.close()];
                case 2:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    }); });
};
var removeOwnedOutputDirectory = function (path, identity) { return __awaiter(void 0, void 0, void 0, function () {
    var current, cause_9;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (identity === undefined)
                    throw new Error("Cannot verify the created output directory identity; refusing to remove ".concat(path));
                _a.label = 1;
            case 1:
                _a.trys.push([1, 3, , 4]);
                return [4 /*yield*/, (0, promises_1.lstat)(path)];
            case 2:
                current = _a.sent();
                return [3 /*break*/, 4];
            case 3:
                cause_9 = _a.sent();
                if (cause_9 instanceof Error && Reflect.get(cause_9, "code") === "ENOENT")
                    return [2 /*return*/];
                throw cause_9;
            case 4:
                if (!current.isDirectory() ||
                    current.isSymbolicLink() ||
                    current.dev !== identity.dev ||
                    current.ino !== identity.ino ||
                    current.mode !== identity.mode)
                    throw new Error("The created output directory was replaced or changed; refusing to remove ".concat(path));
                return [4 /*yield*/, (0, promises_1.rm)(path, { recursive: true, force: true })];
            case 5:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); };
var reservePackageDestinations = function (operation, packageName, packageDirectory, entries, capturedOutput) { return __awaiter(void 0, void 0, void 0, function () {
    var reservations, _i, entries_1, entry, path, created, cause_10, errorCode, _a, reservations_1, reservation, current, cause_11, errorCode;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                reservations = [];
                _i = 0, entries_1 = entries;
                _b.label = 1;
            case 1:
                if (!(_i < entries_1.length)) return [3 /*break*/, 7];
                entry = entries_1[_i];
                path = (0, node_path_1.join)(packageDirectory, entry.file_name);
                _b.label = 2;
            case 2:
                _b.trys.push([2, 5, , 6]);
                return [4 /*yield*/, (0, promises_1.mkdir)(path)];
            case 3:
                _b.sent();
                return [4 /*yield*/, (0, promises_1.lstat)(path)];
            case 4:
                created = _b.sent();
                if (!created.isDirectory() || created.isSymbolicLink())
                    throw new Error("Could not reserve local filename ".concat(entry.file_name));
                reservations.push({
                    path: path,
                    file_name: entry.file_name,
                    device_path: entry.device_path,
                    identity: {
                        dev: created.dev,
                        ino: created.ino,
                        mode: created.mode,
                    },
                });
                return [3 /*break*/, 6];
            case 5:
                cause_10 = _b.sent();
                errorCode = cause_10 instanceof Error &&
                    "code" in cause_10 &&
                    typeof cause_10.code === "string"
                    ? cause_10.code
                    : null;
                return [2 /*return*/, new analysisErrorCore_js_1.AnalysisOutputError(operation, "local_destination_unavailable", {
                        cause: cause_10,
                        capturedOutput: capturedOutput,
                        userMessage: "pm path for ".concat(packageName, " reported ").concat((0, AdbDeviceOutput_js_1.displayDevicePath)(entry.device_path), ", whose file name ").concat((0, AdbDeviceOutput_js_1.displayDevicePath)(entry.file_name), " cannot be written to a unique local destination (").concat(errorCode !== null && errorCode !== void 0 ? errorCode : "unknown error", "). No APK was pulled."),
                        remediationAction: "Review details.diagnostics and details.captured_output for the refused destination. Correct the output filesystem conflict before retrying; REA does not rename APKs.",
                        diagnostics: {
                            package_name: packageName,
                            device_path: entry.device_path,
                            file_name: entry.file_name,
                            error_code: errorCode,
                        },
                    })];
            case 6:
                _i++;
                return [3 /*break*/, 1];
            case 7:
                _a = 0, reservations_1 = reservations;
                _b.label = 8;
            case 8:
                if (!(_a < reservations_1.length)) return [3 /*break*/, 14];
                reservation = reservations_1[_a];
                _b.label = 9;
            case 9:
                _b.trys.push([9, 12, , 13]);
                return [4 /*yield*/, (0, promises_1.lstat)(reservation.path)];
            case 10:
                current = _b.sent();
                if (!current.isDirectory() ||
                    current.isSymbolicLink() ||
                    current.dev !== reservation.identity.dev ||
                    current.ino !== reservation.identity.ino ||
                    current.mode !== reservation.identity.mode)
                    throw new Error("The local filename reservation changed before release: ".concat(reservation.path));
                return [4 /*yield*/, (0, promises_1.rmdir)(reservation.path)];
            case 11:
                _b.sent();
                return [3 /*break*/, 13];
            case 12:
                cause_11 = _b.sent();
                errorCode = cause_11 instanceof Error &&
                    "code" in cause_11 &&
                    typeof cause_11.code === "string"
                    ? cause_11.code
                    : null;
                return [2 /*return*/, new analysisErrorCore_js_1.AnalysisOutputError(operation, "local_destination_unavailable", {
                        cause: cause_11,
                        capturedOutput: capturedOutput,
                        userMessage: "Could not release the local filename reservation for ".concat((0, AdbDeviceOutput_js_1.displayDevicePath)(reservation.device_path), " (").concat(errorCode !== null && errorCode !== void 0 ? errorCode : "unknown error", "); no APK was pulled."),
                        remediationAction: "Review details.diagnostics and details.captured_output for the refused destination. Correct the output filesystem conflict before retrying; REA does not rename APKs.",
                        diagnostics: {
                            package_name: packageName,
                            device_path: reservation.device_path,
                            file_name: reservation.file_name,
                            error_code: errorCode,
                        },
                    })];
            case 13:
                _a++;
                return [3 /*break*/, 8];
            case 14: return [2 /*return*/, undefined];
        }
    });
}); };
/**
 * ADB device inspection and acquisition over a caller-selected adb binary.
 *
 * Every operation composes fixed adb argument vectors: caller values occupy
 * positional arguments, escaped when adb forwards them to the device shell. The provider never
 * starts an emulator, installs platform tools, or drives the device UI; the
 * only device mutation is the caller-requested file push, which requires an
 * explicit overwrite choice and verifies its transfer digest.
 */
var AdbProvider = /** @class */ (function () {
    function AdbProvider(options) {
        if (options === void 0) { options = {}; }
        var _a, _b;
        _AdbProvider_instances.add(this);
        _AdbProvider_createRuntimeRoot.set(this, void 0);
        _AdbProvider_resources.set(this, new ArtifactResourceScope_js_1.ArtifactResourceScope());
        _AdbProvider_outputDirectoryRetryLeases.set(this, new WeakMap());
        _AdbProvider_pendingOutputDirectoryCleanup.set(this, new Set());
        _AdbProvider_activeOperations.set(this, new Set());
        _AdbProvider_closing.set(this, false);
        _AdbProvider_closePromise.set(this, void 0);
        _AdbProvider_outputCleanupPromise.set(this, void 0);
        this.environment = (_a = options.environment) !== null && _a !== void 0 ? _a : process.env;
        __classPrivateFieldSet(this, _AdbProvider_createRuntimeRoot, (_b = options.createRuntimeRoot) !== null && _b !== void 0 ? _b : (function (rootOptions) { return PrivateRuntimeRoot_js_1.PrivateRuntimeRoot.create(rootOptions); }), "f");
    }
    AdbProvider.prototype.selection = function () {
        return (0, AdbConfiguration_js_1.resolveAdbBinary)(this.environment);
    };
    /** Probe the selected adb binary; never contacts devices or the server. */
    AdbProvider.prototype.inspectAvailability = function (signal) {
        return __awaiter(this, void 0, void 0, function () {
            var selection, cause_12;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        selection = this.selection();
                        return [4 /*yield*/, (0, AdbConfiguration_js_1.inspectAdbClient)(selection, signal)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/, {
                                status: "available",
                                code: null,
                                reason: null,
                                diagnostics: {
                                    selected_binary: selection.binary,
                                    path_source: selection.pathSource,
                                },
                            }];
                    case 2:
                        cause_12 = _a.sent();
                        if (cause_12 instanceof AdbConfiguration_js_1.AdbConfigurationFailure)
                            return [2 /*return*/, (0, AdbConfiguration_js_1.adbConfigurationAvailability)(cause_12)];
                        throw cause_12;
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    /** Retry removal of owned output directories retained after failed cleanup. */
    AdbProvider.prototype.close = function () {
        var _this = this;
        __classPrivateFieldSet(this, _AdbProvider_closing, true, "f");
        if (__classPrivateFieldGet(this, _AdbProvider_closePromise, "f") !== undefined)
            return __classPrivateFieldGet(this, _AdbProvider_closePromise, "f");
        var closing = (function () { return __awaiter(_this, void 0, void 0, function () {
            var failures, failedLeases, allFailuresHaveExactLeaseOwners, _i, _a, cleanup, cause_13, leases, _b, _c, lease, resources, error;
            var _this = this;
            var _d;
            return __generator(this, function (_e) {
                switch (_e.label) {
                    case 0: return [4 /*yield*/, Promise.all(__classPrivateFieldGet(this, _AdbProvider_activeOperations, "f"))];
                    case 1:
                        _e.sent();
                        failures = [];
                        failedLeases = new Set();
                        allFailuresHaveExactLeaseOwners = true;
                        _i = 0, _a = [
                            function () { return __classPrivateFieldGet(_this, _AdbProvider_resources, "f").close(); },
                            function () { return __classPrivateFieldGet(_this, _AdbProvider_instances, "m", _AdbProvider_retryOutputDirectoryCleanup).call(_this); },
                        ];
                        _e.label = 2;
                    case 2:
                        if (!(_i < _a.length)) return [3 /*break*/, 7];
                        cleanup = _a[_i];
                        _e.label = 3;
                    case 3:
                        _e.trys.push([3, 5, , 6]);
                        return [4 /*yield*/, cleanup()];
                    case 4:
                        _e.sent();
                        return [3 /*break*/, 6];
                    case 5:
                        cause_13 = _e.sent();
                        failures.push(cause_13);
                        leases = (_d = (cause_13 instanceof analysisErrorBase_js_1.AnalysisError
                            ? __classPrivateFieldGet(this, _AdbProvider_outputDirectoryRetryLeases, "f").get(cause_13)
                            : undefined)) !== null && _d !== void 0 ? _d : (cause_13 instanceof ArtifactResourceScope_js_1.ArtifactResourceRetryFailure
                            ? cause_13.cleanupLeases
                            : undefined);
                        if (leases === undefined)
                            allFailuresHaveExactLeaseOwners = false;
                        for (_b = 0, _c = leases !== null && leases !== void 0 ? leases : []; _b < _c.length; _b++) {
                            lease = _c[_b];
                            failedLeases.add(lease);
                        }
                        return [3 /*break*/, 6];
                    case 6:
                        _i++;
                        return [3 /*break*/, 2];
                    case 7:
                        if (failures.length > 0) {
                            resources = failures.flatMap(function (cause) {
                                return __classPrivateFieldGet(_this, _AdbProvider_instances, "m", _AdbProvider_cleanupResources).call(_this, cause, "ADB provider-owned resource");
                            });
                            error = new providerCleanupError_js_1.ProviderCleanupError(exports.ADB_PROVIDER_IDENTITY.id, __spreadArray([], new Set(resources), true), {
                                reason: failures
                                    .map(function (cause) {
                                    return cause instanceof Error ? cause.message : String(cause);
                                })
                                    .join("; "),
                            }, {
                                operation: "close_binary",
                                cause: new AggregateError(failures, "ADB cleanup remains incomplete"),
                            });
                            if (allFailuresHaveExactLeaseOwners && failedLeases.size > 0)
                                new AnalysisCleanupLease_js_1.AnalysisCleanupLeaseGroup(error, __spreadArray([], failedLeases, true));
                            throw error;
                        }
                        return [2 /*return*/];
                }
            });
        }); })().finally(function () {
            if (__classPrivateFieldGet(_this, _AdbProvider_closePromise, "f") === closing)
                __classPrivateFieldSet(_this, _AdbProvider_closePromise, undefined, "f");
        });
        __classPrivateFieldSet(this, _AdbProvider_closePromise, closing, "f");
        return __classPrivateFieldGet(this, _AdbProvider_closePromise, "f");
    };
    AdbProvider.prototype.execute = function (request, options) {
        return __awaiter(this, void 0, void 0, function () {
            var release, active, cause_14, error, leases, cause_15;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (__classPrivateFieldGet(this, _AdbProvider_closing, "f"))
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(request.operation))];
                        active = new Promise(function (resolve) {
                            release = resolve;
                        });
                        __classPrivateFieldGet(this, _AdbProvider_activeOperations, "f").add(active);
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, , 11, 12]);
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, 4, , 5]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _AdbProvider_resources, "f").retryCleanup()];
                    case 3:
                        _a.sent();
                        return [3 /*break*/, 5];
                    case 4:
                        cause_14 = _a.sent();
                        error = __classPrivateFieldGet(this, _AdbProvider_instances, "m", _AdbProvider_cleanupError).call(this, request.operation, jsonValue_js_1.jsonObjectSchema.parse(request.input), [cause_14], __classPrivateFieldGet(this, _AdbProvider_instances, "m", _AdbProvider_cleanupResources).call(this, cause_14, "ADB provider-owned resource"));
                        leases = cause_14 instanceof ArtifactResourceScope_js_1.ArtifactResourceRetryFailure
                            ? cause_14.cleanupLeases
                            : undefined;
                        if (leases !== undefined)
                            new AnalysisCleanupLease_js_1.AnalysisCleanupLeaseGroup(error, leases);
                        return [2 /*return*/, (0, result_js_1.err)(error)];
                    case 5:
                        if (!(__classPrivateFieldGet(this, _AdbProvider_pendingOutputDirectoryCleanup, "f").size > 0)) return [3 /*break*/, 9];
                        _a.label = 6;
                    case 6:
                        _a.trys.push([6, 8, , 9]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _AdbProvider_instances, "m", _AdbProvider_retryOutputDirectoryCleanup).call(this)];
                    case 7:
                        _a.sent();
                        return [3 /*break*/, 9];
                    case 8:
                        cause_15 = _a.sent();
                        return [2 /*return*/, (0, result_js_1.err)(cause_15 instanceof analysisErrorBase_js_1.AnalysisError
                                ? cause_15
                                : new providerCleanupError_js_1.ProviderCleanupError(exports.ADB_PROVIDER_IDENTITY.id, __spreadArray([], __classPrivateFieldGet(this, _AdbProvider_pendingOutputDirectoryCleanup, "f"), true).map(function (_a) {
                                    var path = _a.path;
                                    return path;
                                }), {
                                    reason: cause_15 instanceof Error ? cause_15.message : String(cause_15),
                                }, { operation: request.operation, cause: cause_15 }))];
                    case 9: return [4 /*yield*/, __classPrivateFieldGet(this, _AdbProvider_instances, "m", _AdbProvider_executeOperation).call(this, request, options)];
                    case 10: return [2 /*return*/, _a.sent()];
                    case 11:
                        __classPrivateFieldGet(this, _AdbProvider_activeOperations, "f").delete(active);
                        release();
                        return [7 /*endfinally*/];
                    case 12: return [2 /*return*/];
                }
            });
        });
    };
    AdbProvider.prototype.pullPackage = function (operation, selection, client, provider, input, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var serial, packageName, paths, parsed, capturedOutput, first, otherCount, destinationNames, _loop_1, _i, _a, entry, state_1, directory, packageDirectory, packageDirectoryCreated, packageDirectoryIdentity, created, cause_16, primary, owner, cleanup, failOwnedPackage, destinationError, artifacts, failures, observedFailures, cancelledPackagePull, _b, _c, entry, localPath, pulled, digest, cause_17, digestFailure, completedDigest, partialObservation, cleanupError, physicalCause, primary;
            var _this = this;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        serial = input.serial, packageName = input.package;
                        return [4 /*yield*/, (0, AdbCommand_js_1.runAdb)(operation, serial, selection.binary, (0, AdbCommand_js_1.adbArguments)(serial, ["shell", "pm", "path", packageName]), {
                                timeoutMs: PM_PATH_TIMEOUT_MS,
                                maxOutputBytes: PM_PATH_MAX_OUTPUT_BYTES,
                            }, signal)];
                    case 1:
                        paths = _d.sent();
                        if (!paths.ok)
                            return [2 /*return*/, paths];
                        parsed = (0, AdbDeviceOutput_js_1.parsePmPathOutput)(paths.value.stdout);
                        capturedOutput = {
                            stdout: paths.value.stdout,
                            stderr: paths.value.stderr,
                            truncated: false,
                        };
                        if (parsed.rejectedPaths.length > 0) {
                            first = parsed.rejectedPaths[0];
                            otherCount = parsed.rejectedPaths.length - 1;
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, "unsafe_device_path", {
                                    capturedOutput: capturedOutput,
                                    userMessage: "pm path for ".concat(packageName, " reported an APK path that cannot be written as a file on this host: ").concat((0, AdbDeviceOutput_js_1.displayDevicePath)(first.device_path), " (").concat(first.reason, ")").concat(otherCount > 0 ? " and ".concat(String(otherCount), " other path(s)") : "", ". No APK was pulled."),
                                    remediationAction: "Review details.diagnostics for the refused device paths and details.captured_output for the retained pm path output. REA does not rename device-reported APK paths; correct the device path policy before retrying.",
                                    diagnostics: {
                                        package_name: packageName,
                                        rejected_paths: parsed.rejectedPaths.map(function (_a) {
                                            var device_path = _a.device_path, reason = _a.reason;
                                            return ({
                                                device_path: device_path,
                                                reason: reason,
                                            });
                                        }),
                                    },
                                }))];
                        }
                        if (parsed.paths.length === 0 && parsed.unparsedLines.length === 0)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisUnsupportedTargetError(operation, serial, "Package Manager reported no APK paths for ".concat(packageName, "; it may not be installed for user 0")))];
                        if (parsed.unparsedLines.length > 0)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisProtocolError("pm path reported an unrecognized line: ".concat(parsed.unparsedLines[0]), { capturedOutput: capturedOutput }))];
                        destinationNames = new Set();
                        _loop_1 = function (entry) {
                            if (destinationNames.has(entry.file_name))
                                return { value: (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, "duplicate_local_destination", {
                                        capturedOutput: capturedOutput,
                                        userMessage: "pm path for ".concat(packageName, " reported multiple APK paths with the same local file name ").concat((0, AdbDeviceOutput_js_1.displayDevicePath)(entry.file_name), "; no APK was pulled."),
                                        remediationAction: "Review details.diagnostics and details.captured_output for the conflicting device paths. REA does not rename device-reported paths; correct Package Manager's path response before retrying.",
                                        diagnostics: {
                                            package_name: packageName,
                                            file_name: entry.file_name,
                                            device_paths: parsed.paths
                                                .filter(function (candidate) { return candidate.file_name === entry.file_name; })
                                                .map(function (candidate) { return candidate.device_path; }),
                                        },
                                    })) };
                            destinationNames.add(entry.file_name);
                        };
                        for (_i = 0, _a = parsed.paths; _i < _a.length; _i++) {
                            entry = _a[_i];
                            state_1 = _loop_1(entry);
                            if (typeof state_1 === "object")
                                return [2 /*return*/, state_1.value];
                        }
                        return [4 /*yield*/, prepareOutputDirectory(operation, input.output_directory)];
                    case 2:
                        directory = _d.sent();
                        if (!directory.ok)
                            return [2 /*return*/, directory];
                        packageDirectory = (0, node_path_1.join)(directory.value, packageName);
                        packageDirectoryCreated = false;
                        _d.label = 3;
                    case 3:
                        _d.trys.push([3, 7, , 8]);
                        return [4 /*yield*/, (0, promises_1.lstat)(packageDirectory).then(function () { return true; }, function () { return false; })];
                    case 4:
                        if (_d.sent())
                            throw new Error("The package output directory already exists: ".concat(packageDirectory));
                        return [4 /*yield*/, (0, promises_1.mkdir)(packageDirectory)];
                    case 5:
                        _d.sent();
                        packageDirectoryCreated = true;
                        return [4 /*yield*/, (0, promises_1.lstat)(packageDirectory)];
                    case 6:
                        created = _d.sent();
                        if (!created.isDirectory() || created.isSymbolicLink())
                            throw new Error("The created package output is not a regular directory: ".concat(packageDirectory));
                        packageDirectoryIdentity = {
                            dev: created.dev,
                            ino: created.ino,
                            mode: created.mode,
                        };
                        return [3 /*break*/, 8];
                    case 7:
                        cause_16 = _d.sent();
                        primary = new analysisErrorCore_js_1.AnalysisOutputError(operation, cause_16 instanceof Error ? cause_16.message : String(cause_16), { cause: cause_16 });
                        if (!packageDirectoryCreated)
                            return [2 /*return*/, (0, result_js_1.err)(primary)];
                        owner = {
                            operation: operation,
                            path: packageDirectory,
                            primary: primary,
                            remove: function () {
                                return removeOwnedOutputDirectory(packageDirectory, packageDirectoryIdentity);
                            },
                        };
                        cleanup = new providerCleanupError_js_1.ProviderCleanupError(exports.ADB_PROVIDER_IDENTITY.id, [packageDirectory], {
                            reason: "Could not establish an owned package directory identity",
                        }, { operation: operation, cause: cause_16 });
                        return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _AdbProvider_instances, "m", _AdbProvider_retainOutputDirectoryCleanup).call(this, owner, cleanup))];
                    case 8:
                        failOwnedPackage = function (primary) { return __awaiter(_this, void 0, void 0, function () {
                            var owner, cause_18, cleanup;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        owner = {
                                            operation: operation,
                                            path: packageDirectory,
                                            primary: primary,
                                            remove: function () {
                                                return removeOwnedOutputDirectory(packageDirectory, packageDirectoryIdentity);
                                            },
                                        };
                                        _a.label = 1;
                                    case 1:
                                        _a.trys.push([1, 3, , 4]);
                                        return [4 /*yield*/, owner.remove()];
                                    case 2:
                                        _a.sent();
                                        return [3 /*break*/, 4];
                                    case 3:
                                        cause_18 = _a.sent();
                                        cleanup = new providerCleanupError_js_1.ProviderCleanupError(exports.ADB_PROVIDER_IDENTITY.id, [packageDirectory], { reason: cause_18 instanceof Error ? cause_18.message : String(cause_18) }, { operation: operation, cause: cause_18 });
                                        return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _AdbProvider_instances, "m", _AdbProvider_retainOutputDirectoryCleanup).call(this, owner, cleanup))];
                                    case 4: return [2 /*return*/, (0, result_js_1.err)(primary)];
                                }
                            });
                        }); };
                        return [4 /*yield*/, reservePackageDestinations(operation, packageName, packageDirectory, parsed.paths, capturedOutput)];
                    case 9:
                        destinationError = _d.sent();
                        if (destinationError !== undefined)
                            return [2 /*return*/, failOwnedPackage(destinationError)];
                        artifacts = [];
                        failures = [];
                        observedFailures = function () {
                            return failures.map(function (_a) {
                                var device_path = _a.device_path, stage = _a.stage, message = _a.message;
                                return ({
                                    device_path: device_path,
                                    stage: stage,
                                    message: message,
                                });
                            });
                        };
                        cancelledPackagePull = function (error, localPath, devicePath, stage) {
                            error.retainPartialObservation({
                                provider_id: "adb",
                                operation: operation,
                                result: {
                                    client: client,
                                    serial: serial,
                                    package_name: packageName,
                                    output_directory: directory.value,
                                    artifacts: artifacts,
                                    failures: __spreadArray(__spreadArray([], observedFailures(), true), [
                                        {
                                            device_path: devicePath,
                                            stage: stage,
                                            message: stage === "pull"
                                                ? "Pull cancelled; any incomplete file is retained at ".concat(localPath, ". Remaining APKs were not attempted.")
                                                : "Digesting the pulled file was cancelled; the file is retained at ".concat(localPath, ". Remaining APKs were not attempted."),
                                        },
                                    ], false),
                                    coverage: "partial",
                                },
                            });
                            return (0, result_js_1.err)(error);
                        };
                        _b = 0, _c = parsed.paths;
                        _d.label = 10;
                    case 10:
                        if (!(_b < _c.length)) return [3 /*break*/, 16];
                        entry = _c[_b];
                        localPath = (0, node_path_1.join)(packageDirectory, entry.file_name);
                        return [4 /*yield*/, (0, AdbCommand_js_1.runAdb)(operation, serial, selection.binary, (0, AdbCommand_js_1.adbArguments)(serial, ["pull", entry.device_path, localPath]), { timeoutMs: PULL_TIMEOUT_MS, maxOutputBytes: PULL_MAX_OUTPUT_BYTES }, signal)];
                    case 11:
                        pulled = _d.sent();
                        if (!pulled.ok) {
                            if (pulled.error instanceof analysisErrorCore_js_1.AnalysisCancelledError)
                                return [2 /*return*/, cancelledPackagePull(pulled.error, localPath, entry.device_path, "pull")];
                            failures.push({
                                device_path: entry.device_path,
                                stage: "pull",
                                message: pulled.error.message,
                                cause: pulled.error,
                            });
                            return [3 /*break*/, 15];
                        }
                        _d.label = 12;
                    case 12:
                        _d.trys.push([12, 14, , 15]);
                        return [4 /*yield*/, hashAdbFile(localPath, operation, signal, __classPrivateFieldGet(this, _AdbProvider_resources, "f"))];
                    case 13:
                        digest = _d.sent();
                        artifacts.push({
                            device_path: entry.device_path,
                            file_name: entry.file_name,
                            local_path: localPath,
                            bytes: digest.bytes,
                            sha256: digest.sha256,
                            role: entry.role,
                            role_basis: "file_name",
                        });
                        return [3 /*break*/, 15];
                    case 14:
                        cause_17 = _d.sent();
                        digestFailure = cause_17 instanceof AdbDigestFailure ? cause_17.fileFailure : undefined;
                        completedDigest = (digestFailure === null || digestFailure === void 0 ? void 0 : digestFailure.outcome.kind) === "completed"
                            ? digestFailure.outcome.value
                            : undefined;
                        partialObservation = {
                            provider_id: "adb",
                            operation: operation,
                            result: {
                                client: client,
                                serial: serial,
                                package_name: packageName,
                                output_directory: directory.value,
                                artifacts: completedDigest === undefined
                                    ? artifacts
                                    : __spreadArray(__spreadArray([], artifacts, true), [
                                        {
                                            device_path: entry.device_path,
                                            file_name: entry.file_name,
                                            local_path: localPath,
                                            bytes: completedDigest.bytes,
                                            sha256: completedDigest.sha256,
                                            role: entry.role,
                                            role_basis: "file_name",
                                        },
                                    ], false),
                                failures: __spreadArray(__spreadArray([], observedFailures(), true), [
                                    {
                                        device_path: entry.device_path,
                                        stage: "digest",
                                        message: completedDigest === undefined
                                            ? "The pulled file remains at ".concat(localPath, ", but its digest and descriptor cleanup are unconfirmed.")
                                            : digestFailure instanceof OwnedRegularFile_js_1.RegularFileCancelled
                                                ? "The pulled file digest and descriptor cleanup are confirmed; the request was cancelled: ".concat(localPath)
                                                : "The pulled file digest is known, but its descriptor cleanup is unconfirmed: ".concat(localPath),
                                    },
                                ], false),
                                coverage: "partial",
                            },
                        };
                        cleanupError = adbDigestError(cause_17, operation, partialObservation);
                        if (cleanupError !== undefined)
                            return [2 /*return*/, (0, result_js_1.err)(cleanupError)];
                        if (cause_17 instanceof analysisErrorCore_js_1.AnalysisCancelledError)
                            return [2 /*return*/, cancelledPackagePull(cause_17, localPath, entry.device_path, "digest")];
                        physicalCause = (0, StableFileHash_js_1.stableFileHashCause)(cause_17);
                        failures.push({
                            device_path: entry.device_path,
                            stage: "digest",
                            message: "The pulled file could not be read back after pulling: ".concat(localPath, ": ").concat(physicalCause instanceof Error ? physicalCause.message : String(physicalCause)),
                            cause: cause_17,
                        });
                        return [3 /*break*/, 15];
                    case 15:
                        _b++;
                        return [3 /*break*/, 10];
                    case 16:
                        if (artifacts.length === 0 && failures.length > 0) {
                            primary = new analysisErrorCore_js_1.AnalysisProtocolError("Every APK pull failed for ".concat(packageName, " on ").concat(serial, ": ").concat(failures[0].message), {
                                cause: new AggregateError(failures.map(function (_a) {
                                    var cause = _a.cause;
                                    return cause;
                                }), "APK pulls failed"),
                            });
                            return [2 /*return*/, failOwnedPackage(primary)];
                        }
                        return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)({
                                client: client,
                                serial: serial,
                                package_name: packageName,
                                output_directory: directory.value,
                                artifacts: artifacts,
                                failures: observedFailures(),
                                coverage: failures.length === 0 ? "complete" : "partial",
                            }, provider, {
                                limitations: [
                                    "APK role names derive from the pulled file names (base.apk, split_*.apk)",
                                    "Pulled artifacts are host-local copies; the device retains the originals",
                                ],
                            }))];
                }
            });
        });
    };
    AdbProvider.prototype.pullFile = function (operation, selection, client, provider, input, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var derived, directory, localPath, existing, pulled, digest, cause_19, partialObservation, cleanupError;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        derived = (0, AdbHostFileName_js_1.adbHostFileName)(input.device_path);
                        if (!derived.ok)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, undefined, [
                                    {
                                        path: ["device_path"],
                                        reason: "invalid_value",
                                        message: "The device path ".concat(JSON.stringify(input.device_path), " does not name a file that can be written on this host (").concat(derived.reason, "); REA never renames a device-reported file."),
                                    },
                                ]))];
                        return [4 /*yield*/, prepareOutputDirectory(operation, input.output_directory)];
                    case 1:
                        directory = _a.sent();
                        if (!directory.ok)
                            return [2 /*return*/, directory];
                        localPath = (0, node_path_1.join)(directory.value, derived.fileName);
                        return [4 /*yield*/, refuseExistingTarget(operation, localPath)];
                    case 2:
                        existing = _a.sent();
                        if (existing !== undefined)
                            return [2 /*return*/, (0, result_js_1.err)(existing)];
                        return [4 /*yield*/, (0, AdbCommand_js_1.runAdb)(operation, input.serial, selection.binary, (0, AdbCommand_js_1.adbArguments)(input.serial, ["pull", input.device_path, localPath]), { timeoutMs: PULL_TIMEOUT_MS, maxOutputBytes: PULL_MAX_OUTPUT_BYTES }, signal)];
                    case 3:
                        pulled = _a.sent();
                        if (!pulled.ok)
                            return [2 /*return*/, pulled];
                        _a.label = 4;
                    case 4:
                        _a.trys.push([4, 6, , 7]);
                        return [4 /*yield*/, hashAdbFile(localPath, operation, signal, __classPrivateFieldGet(this, _AdbProvider_resources, "f"))];
                    case 5:
                        digest = _a.sent();
                        return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)({
                                client: client,
                                serial: input.serial,
                                device_path: input.device_path,
                                local_path: localPath,
                                bytes: digest.bytes,
                                sha256: digest.sha256,
                            }, provider, {
                                limitations: [
                                    "The pulled file is a host-local copy; the device retains the original",
                                ],
                            }))];
                    case 6:
                        cause_19 = _a.sent();
                        partialObservation = {
                            provider_id: "adb",
                            operation: operation,
                            result: {
                                client: client,
                                serial: input.serial,
                                local_path: localPath,
                                device_path: input.device_path,
                                digest_status: "unknown",
                            },
                        };
                        cleanupError = adbDigestError(cause_19, operation, partialObservation);
                        if (cleanupError !== undefined)
                            return [2 /*return*/, (0, result_js_1.err)(cleanupError)];
                        if (cause_19 instanceof analysisErrorCore_js_1.AnalysisCancelledError) {
                            cause_19.retainPartialObservation(partialObservation);
                            return [2 /*return*/, (0, result_js_1.err)(cause_19)];
                        }
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, "The pulled file could not be read back after pulling: ".concat(localPath), { cause: cause_19 }))];
                    case 7: return [2 /*return*/];
                }
            });
        });
    };
    AdbProvider.prototype.pushFile = function (operation, selection, client, provider, input, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var localPath, info;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        localPath = (0, node_path_1.resolve)(input.local_path);
                        return [4 /*yield*/, (0, promises_1.stat)(localPath).then(function (value) { return value; }, function () { return null; })];
                    case 1:
                        info = _a.sent();
                        if (info === null || !info.isFile())
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, {
                                    cause: new Error("The local file does not exist: ".concat(localPath)),
                                }))];
                        return [2 /*return*/, __classPrivateFieldGet(this, _AdbProvider_instances, "m", _AdbProvider_withRuntimeRoot).call(this, operation, {
                                serial: input.serial,
                                local_path: localPath,
                                device_path: input.device_path,
                                overwrite: input.overwrite,
                            }, { prefix: "rea-adb-input-" }, signal, function (root, resources) { return __awaiter(_this, void 0, void 0, function () {
                                var digest, existsProbe, deviceExists, pushed, receipt, deviceDigest, cancelled, completed_1, digestMatch, completed;
                                var _a, _b, _c;
                                return __generator(this, function (_d) {
                                    switch (_d.label) {
                                        case 0: return [4 /*yield*/, (0, AdbInputSnapshot_js_1.snapshotAdbInput)(localPath, root, resources, operation, signal)];
                                        case 1:
                                            digest = _d.sent();
                                            return [4 /*yield*/, (0, AdbCommand_js_1.probeAdbPathExistence)(operation, input.serial, input.device_path, selection.binary, { timeoutMs: SETTINGS_TIMEOUT_MS, maxOutputBytes: 1024 }, signal)];
                                        case 2:
                                            existsProbe = _d.sent();
                                            if (!existsProbe.ok)
                                                return [2 /*return*/, existsProbe];
                                            deviceExists = existsProbe.value;
                                            if (deviceExists && !input.overwrite)
                                                return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, "The device path already exists and overwrite was not requested: ".concat(input.device_path)))];
                                            return [4 /*yield*/, (0, AdbCommand_js_1.runAdb)(operation, input.device_path, selection.binary, (0, AdbCommand_js_1.adbArguments)(input.serial, ["push", digest.path, input.device_path]), { timeoutMs: PULL_TIMEOUT_MS, maxOutputBytes: PULL_MAX_OUTPUT_BYTES }, signal)];
                                        case 3:
                                            pushed = _d.sent();
                                            if (!pushed.ok)
                                                return [2 /*return*/, pushed];
                                            receipt = function (deviceSha256, source, extra) {
                                                if (extra === void 0) { extra = []; }
                                                return (0, AnalysisProvider_js_1.createAnalysisExecution)({
                                                    client: client,
                                                    serial: input.serial,
                                                    local_path: localPath,
                                                    device_path: input.device_path,
                                                    bytes: digest.bytes,
                                                    sha256: digest.sha256,
                                                    device_sha256: deviceSha256,
                                                    overwritten: deviceExists,
                                                    device_digest_source: source,
                                                }, provider, {
                                                    limitations: __spreadArray([
                                                        "Push writes a private snapshot of the caller's file to the device"
                                                    ], extra, true),
                                                });
                                            };
                                            return [4 /*yield*/, (0, AdbCommand_js_1.runAdb)(operation, input.device_path, selection.binary, (0, AdbCommand_js_1.adbArguments)(input.serial, ["shell", "sha256sum", input.device_path]), { timeoutMs: SHELL_TIMEOUT_MS, maxOutputBytes: 1024 }, signal)];
                                        case 4:
                                            deviceDigest = _d.sent();
                                            if (!deviceDigest.ok) {
                                                cancelled = deviceDigest.error instanceof analysisErrorCore_js_1.AnalysisCancelledError;
                                                completed_1 = receipt(null, "unavailable", [
                                                    cancelled
                                                        ? "The device-side digest check was cancelled after push completed"
                                                        : "The device did not answer sha256sum, so the transfer is not device-side verified",
                                                ]);
                                                if (cancelled)
                                                    deviceDigest.error.retainPartialObservation((0, evidence_js_1.createEvidence)((_a = completed_1.subject) !== null && _a !== void 0 ? _a : undefined, completed_1.provider, {
                                                        operation: operation,
                                                        parameters: input,
                                                        result: completed_1.result,
                                                        rawResult: completed_1.rawResult,
                                                        limitations: completed_1.limitations,
                                                        locations: completed_1.locations,
                                                        confidence: "observed",
                                                    }));
                                                return [2 /*return*/, cancelled ? (0, result_js_1.err)(deviceDigest.error) : (0, result_js_1.ok)(completed_1)];
                                            }
                                            digestMatch = /^([a-f0-9]{64})\s/u.exec(deviceDigest.value.stdout);
                                            completed = receipt((_b = digestMatch === null || digestMatch === void 0 ? void 0 : digestMatch[1]) !== null && _b !== void 0 ? _b : null, "device_sha256sum");
                                            if (digestMatch !== null && digestMatch[1] !== digest.sha256)
                                                return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisArtifactChangedError(operation, input.device_path, "The device-reported digest does not match the staged local file: ".concat(localPath), {
                                                        partialObservation: (0, evidence_js_1.createEvidence)((_c = completed.subject) !== null && _c !== void 0 ? _c : undefined, completed.provider, {
                                                            operation: operation,
                                                            parameters: input,
                                                            result: completed.result,
                                                            rawResult: completed.rawResult,
                                                            limitations: completed.limitations,
                                                            locations: completed.locations,
                                                            confidence: "observed",
                                                        }),
                                                    }))];
                                            return [2 /*return*/, (0, result_js_1.ok)(completed)];
                                    }
                                });
                            }); })];
                }
            });
        });
    };
    AdbProvider.prototype.installPackage = function (operation, selection, client, provider, input, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var apkPath, info;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        apkPath = (0, node_path_1.resolve)(input.apk_path);
                        return [4 /*yield*/, (0, promises_1.stat)(apkPath).then(function (value) { return value; }, function () { return null; })];
                    case 1:
                        info = _a.sent();
                        if (info === null || !info.isFile())
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, {
                                    cause: new Error("The local APK does not exist: ".concat(apkPath)),
                                }))];
                        return [2 /*return*/, __classPrivateFieldGet(this, _AdbProvider_instances, "m", _AdbProvider_withRuntimeRoot).call(this, operation, {
                                serial: input.serial,
                                apk_path: apkPath,
                                replace: input.replace,
                            }, { prefix: "rea-adb-apk-" }, signal, function (root, resources) { return __awaiter(_this, void 0, void 0, function () {
                                var digest, installed, verdict;
                                var _a, _b;
                                return __generator(this, function (_c) {
                                    switch (_c.label) {
                                        case 0: return [4 /*yield*/, (0, AdbInputSnapshot_js_1.snapshotAdbInput)(apkPath, root, resources, operation, signal)];
                                        case 1:
                                            digest = _c.sent();
                                            return [4 /*yield*/, (0, AdbCommand_js_1.runAdb)(operation, input.serial, selection.binary, (0, AdbCommand_js_1.adbArguments)(input.serial, __spreadArray(__spreadArray([
                                                    "install"
                                                ], (input.replace ? ["-r"] : []), true), [
                                                    digest.path,
                                                ], false)), { timeoutMs: PULL_TIMEOUT_MS, maxOutputBytes: PULL_MAX_OUTPUT_BYTES }, signal)];
                                        case 2:
                                            installed = _c.sent();
                                            if (!installed.ok)
                                                return [2 /*return*/, ((_a = (0, AdbCommand_js_1.packageChangeRefusal)(operation, input.serial, installed.error)) !== null && _a !== void 0 ? _a : installed)];
                                            verdict = (0, AdbShellOutput_js_1.parsePackageChangeOutput)(installed.value.stdout);
                                            if (verdict.status === "failure")
                                                return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisUnsupportedTargetError(operation, input.serial, (_b = verdict.reason) !== null && _b !== void 0 ? _b : "the device refused the installation"))];
                                            return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)({
                                                    client: client,
                                                    serial: input.serial,
                                                    apk_path: apkPath,
                                                    bytes: digest.bytes,
                                                    sha256: digest.sha256,
                                                    replace_requested: input.replace,
                                                    replaced: null,
                                                }, provider, {
                                                    limitations: [
                                                        "Install changes device state; the installed APK's digest identifies the private host snapshot",
                                                        "Whether an existing package was replaced is unknown; replace_requested records only the adb install mode",
                                                    ],
                                                }))];
                                    }
                                });
                            }); })];
                }
            });
        });
    };
    AdbProvider.prototype.uninstallPackage = function (operation, selection, client, provider, input, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var uninstalled, verdict;
            var _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0: return [4 /*yield*/, (0, AdbCommand_js_1.runAdb)(operation, input.serial, selection.binary, (0, AdbCommand_js_1.adbArguments)(input.serial, ["uninstall", input.package]), {
                            timeoutMs: PACKAGE_LIST_TIMEOUT_MS,
                            maxOutputBytes: PULL_MAX_OUTPUT_BYTES,
                        }, signal)];
                    case 1:
                        uninstalled = _c.sent();
                        if (!uninstalled.ok)
                            return [2 /*return*/, ((_a = (0, AdbCommand_js_1.packageChangeRefusal)(operation, input.serial, uninstalled.error)) !== null && _a !== void 0 ? _a : uninstalled)];
                        verdict = (0, AdbShellOutput_js_1.parsePackageChangeOutput)(uninstalled.value.stdout);
                        if (verdict.status === "failure")
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisUnsupportedTargetError(operation, input.serial, (_b = verdict.reason) !== null && _b !== void 0 ? _b : "the device refused the removal"))];
                        return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)({
                                client: client,
                                serial: input.serial,
                                package_name: input.package,
                            }, provider, {
                                limitations: [
                                    "Uninstall removes the package and its data for user 0; keeping data (-k) is not exposed",
                                ],
                            }))];
                }
            });
        });
    };
    AdbProvider.prototype.startApp = function (operation, selection, client, provider, input, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var resolved, component;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, (0, AdbCommand_js_1.runAdb)(operation, input.serial, selection.binary, (0, AdbCommand_js_1.adbArguments)(input.serial, [
                            "shell",
                            "cmd",
                            "package",
                            "resolve-activity",
                            "--brief",
                            "-c",
                            "android.intent.category.LAUNCHER",
                            input.package,
                        ]), { timeoutMs: SHELL_TIMEOUT_MS, maxOutputBytes: PM_PATH_MAX_OUTPUT_BYTES }, signal)];
                    case 1:
                        resolved = _a.sent();
                        if (!resolved.ok)
                            return [2 /*return*/, resolved];
                        component = (0, AdbShellOutput_js_1.parseResolveActivityOutput)(resolved.value.stdout);
                        if (component === null)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisUnsupportedTargetError(operation, input.serial, "No launcher activity is declared for ".concat(input.package)))];
                        return [2 /*return*/, this.runAmStart(operation, selection, client, provider, input.serial, ["-n", component], {
                                client: client,
                                serial: input.serial,
                                package_name: input.package,
                                component: component,
                            }, signal)];
                }
            });
        });
    };
    AdbProvider.prototype.startActivity = function (operation, selection, client, provider, input, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var extraFlags, _i, _a, extra, arguments_;
            var _b, _c;
            return __generator(this, function (_d) {
                extraFlags = {
                    string: "--es",
                    boolean: "--ez",
                    int: "--ei",
                    long: "--el",
                    float: "--ef",
                };
                for (_i = 0, _a = input.extras; _i < _a.length; _i++) {
                    extra = _a[_i];
                    if (extra.type === "boolean" && !/^(true|false)$/u.test(extra.value))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, {
                                cause: new Error("Boolean extra ".concat(extra.key, " must be true or false")),
                            }))];
                    else if ((extra.type === "int" || extra.type === "long") &&
                        !/^-?\d+$/u.test(extra.value))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, {
                                cause: new Error("".concat(extra.type === "int" ? "Integer" : "Long", " extra ").concat(extra.key, " must be an integer")),
                            }))];
                    else if (extra.type === "float" && !/^-?\d+(\.\d+)?$/u.test(extra.value))
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, {
                                cause: new Error("Float extra ".concat(extra.key, " must be a number")),
                            }))];
                }
                arguments_ = __spreadArray(__spreadArray(__spreadArray([
                    "-a",
                    input.action
                ], (input.data_uri === undefined ? [] : ["-d", input.data_uri]), true), (input.component === undefined ? [] : ["-n", input.component]), true), input.extras.flatMap(function (extra) { return [
                    extraFlags[extra.type],
                    extra.key,
                    extra.value,
                ]; }), true);
                return [2 /*return*/, this.runAmStart(operation, selection, client, provider, input.serial, arguments_, {
                        client: client,
                        serial: input.serial,
                        action: input.action,
                        data_uri: (_b = input.data_uri) !== null && _b !== void 0 ? _b : null,
                        component: (_c = input.component) !== null && _c !== void 0 ? _c : null,
                        extras: input.extras.map(function (extra) { return (__assign({}, extra)); }),
                    }, signal)];
            });
        });
    };
    AdbProvider.prototype.runAmStart = function (operation, selection, client, provider, serial, arguments_, resultFields, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var started, verdict, result, partialObservation;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, (0, AdbCommand_js_1.runAdb)(operation, serial, selection.binary, (0, AdbCommand_js_1.adbArguments)(serial, __spreadArray(["shell", "am", "start", "-W"], arguments_, true)), { timeoutMs: SHELL_TIMEOUT_MS, maxOutputBytes: PM_PATH_MAX_OUTPUT_BYTES }, signal)];
                    case 1:
                        started = _b.sent();
                        if (!started.ok)
                            return [2 /*return*/, started];
                        verdict = (0, AdbShellOutput_js_1.parseAmStartOutput)(started.value.stdout, started.value.stderr);
                        result = __assign(__assign({}, resultFields), { started_activity: verdict.startedActivity, reported_activity: verdict.activity, reported_status: verdict.reportedStatus });
                        if (verdict.status === "refused") {
                            partialObservation = operation === "start_adb_app"
                                ? {
                                    provider_id: "adb",
                                    operation: operation,
                                    result: adbDeviceAnalysis_js_1.adbResultSchemas.start_adb_app.parse(result),
                                }
                                : {
                                    provider_id: "adb",
                                    operation: operation,
                                    result: adbDeviceAnalysis_js_1.adbResultSchemas.start_adb_activity.parse(result),
                                };
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisUnsupportedTargetError(operation, serial, (_a = verdict.reason) !== null && _a !== void 0 ? _a : "am start refused the intent", {
                                    capturedOutput: {
                                        stdout: started.value.stdout,
                                        stderr: started.value.stderr,
                                        truncated: false,
                                    },
                                    partialObservation: partialObservation,
                                }))];
                        }
                        return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(result, provider, {
                                rawResult: {
                                    stdout: started.value.stdout,
                                    stderr: started.value.stderr,
                                },
                                limitations: [
                                    "Starting an activity changes device state; am start -W waits for launch completion but no lifecycle observation is captured",
                                ],
                            }))];
                }
            });
        });
    };
    AdbProvider.prototype.stopApp = function (operation, selection, client, provider, input, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var stopped;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, (0, AdbCommand_js_1.runAdb)(operation, input.serial, selection.binary, (0, AdbCommand_js_1.adbArguments)(input.serial, ["shell", "am", "force-stop", input.package]), { timeoutMs: SHELL_TIMEOUT_MS, maxOutputBytes: PM_PATH_MAX_OUTPUT_BYTES }, signal)];
                    case 1:
                        stopped = _a.sent();
                        if (!stopped.ok)
                            return [2 /*return*/, stopped];
                        return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)({
                                client: client,
                                serial: input.serial,
                                package_name: input.package,
                            }, provider, {
                                limitations: [
                                    "Force-stop succeeds even for packages with no running process; it reports completion, not prior state",
                                ],
                            }))];
                }
            });
        });
    };
    AdbProvider.prototype.captureScreen = function (operation, selection, client, provider, input, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var directory, localPath, existing, captured, dimensions;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, prepareOutputDirectory(operation, input.output_directory)];
                    case 1:
                        directory = _a.sent();
                        if (!directory.ok)
                            return [2 /*return*/, directory];
                        localPath = (0, node_path_1.join)(directory.value, "screen.png");
                        return [4 /*yield*/, refuseExistingTarget(operation, localPath)];
                    case 2:
                        existing = _a.sent();
                        if (existing !== undefined)
                            return [2 /*return*/, (0, result_js_1.err)(existing)];
                        return [4 /*yield*/, (0, AdbCommand_js_1.runAdbCapture)(operation, input.serial, selection.binary, (0, AdbCommand_js_1.adbArguments)(input.serial, ["exec-out", "screencap", "-p"]), { timeoutMs: SCREEN_TIMEOUT_MS, maxOutputBytes: SCREEN_MAX_OUTPUT_BYTES }, signal)];
                    case 3:
                        captured = _a.sent();
                        if (!captured.ok)
                            return [2 /*return*/, captured];
                        if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: signal.reason }))];
                        dimensions = (0, AdbShellOutput_js_1.parsePngDimensions)(captured.value.stdout);
                        if (dimensions.width === null)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisProtocolError("screencap did not return a PNG payload; the device may not expose a display"))];
                        return [2 /*return*/, __classPrivateFieldGet(this, _AdbProvider_instances, "m", _AdbProvider_withRuntimeRoot).call(this, operation, { serial: input.serial, output_directory: directory.value }, { parent: directory.value, prefix: ".rea-screen-" }, signal, function (stage, resources) { return __awaiter(_this, void 0, void 0, function () {
                                var publicationCloseFailure, usedExclusiveFallback, stagedPath, cause_20, cause_21, sha256, completed, cleanupError;
                                var _a;
                                return __generator(this, function (_b) {
                                    switch (_b.label) {
                                        case 0:
                                            usedExclusiveFallback = false;
                                            _b.label = 1;
                                        case 1:
                                            _b.trys.push([1, 9, , 10]);
                                            stagedPath = (0, node_path_1.join)(stage.path, "screen.png");
                                            return [4 /*yield*/, (0, promises_1.writeFile)(stagedPath, captured.value.stdout, { flag: "wx" })];
                                        case 2:
                                            _b.sent();
                                            return [4 /*yield*/, syncStagedAdbFile(stagedPath, resources, operation)];
                                        case 3:
                                            _b.sent();
                                            if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                                                return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: signal.reason }))];
                                            _b.label = 4;
                                        case 4:
                                            _b.trys.push([4, 6, , 8]);
                                            // A same-filesystem hard link atomically publishes without replacing
                                            // caller output. Its success is the publication cutoff.
                                            return [4 /*yield*/, (0, promises_1.link)(stagedPath, localPath)];
                                        case 5:
                                            // A same-filesystem hard link atomically publishes without replacing
                                            // caller output. Its success is the publication cutoff.
                                            _b.sent();
                                            return [3 /*break*/, 8];
                                        case 6:
                                            cause_20 = _b.sent();
                                            if (!hardLinksUnsupported(cause_20))
                                                throw cause_20;
                                            // Exclusive creation prevents replacement, but makes the path
                                            // visible while the fallback writes the complete file.
                                            usedExclusiveFallback = true;
                                            return [4 /*yield*/, publishScreenExclusively(localPath, captured.value.stdout, resources, operation, signal)];
                                        case 7:
                                            publicationCloseFailure =
                                                (_a = (_b.sent())) !== null && _a !== void 0 ? _a : undefined;
                                            return [3 /*break*/, 8];
                                        case 8: return [3 /*break*/, 10];
                                        case 9:
                                            cause_21 = _b.sent();
                                            if (cause_21 instanceof analysisErrorBase_js_1.AnalysisError)
                                                return [2 /*return*/, (0, result_js_1.err)(cause_21)];
                                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, "The screen output could not be published exclusively: ".concat(localPath), { cause: cause_21 }))];
                                        case 10:
                                            sha256 = (0, node_crypto_1.createHash)("sha256")
                                                .update(captured.value.stdout)
                                                .digest("hex");
                                            completed = (0, AnalysisProvider_js_1.createAnalysisExecution)({
                                                client: client,
                                                serial: input.serial,
                                                local_path: localPath,
                                                bytes: captured.value.stdout.byteLength,
                                                sha256: sha256,
                                                width: dimensions.width,
                                                height: dimensions.height,
                                            }, provider, {
                                                limitations: __spreadArray([
                                                    "The capture is one frame at read time; no recording or interaction occurred"
                                                ], (usedExclusiveFallback
                                                    ? [
                                                        "The exclusive-create fallback makes the output path visible while its bytes are being written",
                                                    ]
                                                    : []), true),
                                            });
                                            if (publicationCloseFailure !== undefined) {
                                                cleanupError = __classPrivateFieldGet(this, _AdbProvider_instances, "m", _AdbProvider_cleanupError).call(this, operation, { serial: input.serial, output_directory: directory.value }, [publicationCloseFailure.cause], [publicationCloseFailure.resource], completed);
                                                publicationCloseFailure.bindCleanupError(cleanupError);
                                                return [2 /*return*/, (0, result_js_1.err)(cleanupError)];
                                            }
                                            return [2 /*return*/, (0, result_js_1.ok)(completed)];
                                    }
                                });
                            }); })];
                }
            });
        });
    };
    AdbProvider.prototype.collectBugreport = function (operation, selection, client, provider, input, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var directory, stagingDirectory, stagingIdentity, retainedObservation, publishedPath, cause_22, collectedResult, cause_23, primary;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, prepareOutputDirectory(operation, input.output_directory)];
                    case 1:
                        directory = _a.sent();
                        if (!directory.ok)
                            return [2 /*return*/, directory];
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, 4, , 5]);
                        return [4 /*yield*/, (0, promises_1.mkdtemp)((0, node_path_1.join)(directory.value, ".rea-bugreport-"))];
                    case 3:
                        stagingDirectory = _a.sent();
                        return [3 /*break*/, 5];
                    case 4:
                        cause_22 = _a.sent();
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, "The bugreport staging directory could not be created", { cause: cause_22 }))];
                    case 5: return [4 /*yield*/, (function () { return __awaiter(_this, void 0, void 0, function () {
                            var reportedPath, created, collected, archive, cause_24, digest, report, cause_25, cleanupError;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        reportedPath = null;
                                        _a.label = 1;
                                    case 1:
                                        _a.trys.push([1, 10, , 11]);
                                        return [4 /*yield*/, (0, promises_1.lstat)(stagingDirectory)];
                                    case 2:
                                        created = _a.sent();
                                        if (!created.isDirectory() || created.isSymbolicLink())
                                            throw new Error("The created bugreport staging output is not a regular directory: ".concat(stagingDirectory));
                                        stagingIdentity = {
                                            dev: created.dev,
                                            ino: created.ino,
                                            mode: created.mode,
                                        };
                                        return [4 /*yield*/, (0, AdbCommand_js_1.runAdb)(operation, input.serial, selection.binary, (0, AdbCommand_js_1.adbArguments)(input.serial, ["bugreport", stagingDirectory]), {
                                                timeoutMs: BUGREPORT_TIMEOUT_MS,
                                                maxOutputBytes: BUGREPORT_MAX_OUTPUT_BYTES,
                                            }, signal)];
                                    case 3:
                                        collected = _a.sent();
                                        if (!collected.ok)
                                            return [2 /*return*/, collected];
                                        reportedPath = (0, AdbShellOutput_js_1.parseBugreportCopiedPath)(collected.value.stdout);
                                        if (reportedPath === null)
                                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisProtocolError("adb bugreport did not report an archive path; the build may use an unsupported format"))];
                                        if ((0, node_path_1.dirname)((0, node_path_1.resolve)(reportedPath)) !== stagingDirectory)
                                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisProtocolError("adb bugreport reported an archive outside its staging directory: ".concat(reportedPath)))];
                                        return [4 /*yield*/, (0, promises_1.lstat)(reportedPath)];
                                    case 4:
                                        archive = _a.sent();
                                        if (!archive.isFile() || archive.isSymbolicLink())
                                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisProtocolError("adb bugreport did not report a regular archive file: ".concat(reportedPath)))];
                                        retainedObservation = {
                                            provider_id: "adb",
                                            operation: operation,
                                            result: {
                                                client: client,
                                                serial: input.serial,
                                                local_path: reportedPath,
                                                adb_reported_path: reportedPath,
                                                digest_status: "unknown",
                                            },
                                        };
                                        _a.label = 5;
                                    case 5:
                                        _a.trys.push([5, 7, , 8]);
                                        return [4 /*yield*/, publishBugreport(reportedPath, directory.value)];
                                    case 6:
                                        publishedPath = _a.sent();
                                        return [3 /*break*/, 8];
                                    case 7:
                                        cause_24 = _a.sent();
                                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, "The reported bugreport archive could not be published: ".concat(reportedPath), { cause: cause_24, partialObservation: retainedObservation }))];
                                    case 8:
                                        retainedObservation = __assign(__assign({}, retainedObservation), { result: __assign(__assign({}, retainedObservation.result), { local_path: publishedPath }) });
                                        return [4 /*yield*/, hashAdbFile(publishedPath, operation, signal, __classPrivateFieldGet(this, _AdbProvider_resources, "f"))];
                                    case 9:
                                        digest = _a.sent();
                                        report = {
                                            client: client,
                                            serial: input.serial,
                                            local_path: publishedPath,
                                            bytes: digest.bytes,
                                            sha256: digest.sha256,
                                            adb_reported_path: reportedPath,
                                        };
                                        retainedObservation = {
                                            provider_id: "adb",
                                            operation: operation,
                                            result: report,
                                        };
                                        return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(report, provider, {
                                                limitations: [
                                                    "The archive is device-generated: dumpstate, dumpsys, and logcat content is the device's own report",
                                                ],
                                            }))];
                                    case 10:
                                        cause_25 = _a.sent();
                                        cleanupError = retainedObservation === undefined
                                            ? undefined
                                            : adbDigestError(cause_25, operation, retainedObservation);
                                        if (cleanupError !== undefined)
                                            return [2 /*return*/, (0, result_js_1.err)(cleanupError)];
                                        if (cause_25 instanceof analysisErrorCore_js_1.AnalysisCancelledError) {
                                            if (retainedObservation !== undefined)
                                                cause_25.retainPartialObservation(retainedObservation);
                                            return [2 /*return*/, (0, result_js_1.err)(cause_25)];
                                        }
                                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, "The reported bugreport archive could not be read back: ".concat(reportedPath !== null && reportedPath !== void 0 ? reportedPath : stagingDirectory), { cause: cause_25, partialObservation: retainedObservation }))];
                                    case 11: return [2 /*return*/];
                                }
                            });
                        }); })()];
                    case 6:
                        collectedResult = _a.sent();
                        // A completed acquisition becomes caller evidence even if publication fails.
                        // Its staging directory must not enter automatic cleanup or cleanup retries.
                        if (retainedObservation !== undefined && publishedPath === undefined)
                            return [2 /*return*/, collectedResult];
                        _a.label = 7;
                    case 7:
                        _a.trys.push([7, 9, , 10]);
                        return [4 /*yield*/, removeOwnedOutputDirectory(stagingDirectory, stagingIdentity)];
                    case 8:
                        _a.sent();
                        return [3 /*break*/, 10];
                    case 9:
                        cause_23 = _a.sent();
                        primary = collectedResult.ok
                            ? new analysisErrorCore_js_1.AnalysisOutputError(operation, "The archive was published, but its staging directory could not be removed")
                            : collectedResult.error;
                        if (retainedObservation !== undefined)
                            primary.retainPartialObservation(retainedObservation);
                        return [2 /*return*/, (0, result_js_1.err)(__classPrivateFieldGet(this, _AdbProvider_instances, "m", _AdbProvider_retainOutputDirectoryCleanup).call(this, {
                                operation: operation,
                                path: stagingDirectory,
                                primary: primary,
                                remove: function () {
                                    return removeOwnedOutputDirectory(stagingDirectory, stagingIdentity);
                                },
                            }, new providerCleanupError_js_1.ProviderCleanupError(exports.ADB_PROVIDER_IDENTITY.id, [stagingDirectory], { reason: cause_23 instanceof Error ? cause_23.message : String(cause_23) }, { operation: operation, cause: cause_23 })))];
                    case 10: return [2 /*return*/, collectedResult];
                }
            });
        });
    };
    return AdbProvider;
}());
exports.AdbProvider = AdbProvider;
_AdbProvider_createRuntimeRoot = new WeakMap(), _AdbProvider_resources = new WeakMap(), _AdbProvider_outputDirectoryRetryLeases = new WeakMap(), _AdbProvider_pendingOutputDirectoryCleanup = new WeakMap(), _AdbProvider_activeOperations = new WeakMap(), _AdbProvider_closing = new WeakMap(), _AdbProvider_closePromise = new WeakMap(), _AdbProvider_outputCleanupPromise = new WeakMap(), _AdbProvider_instances = new WeakSet(), _AdbProvider_cleanupResources = function _AdbProvider_cleanupResources(cause, resource) {
    if (cause instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause.cleanup !== undefined)
        return cause.cleanup.resources;
    if (cause instanceof analysisErrorBase_js_1.AnalysisError && cause.cleanupResources.length > 0)
        return cause.cleanupResources;
    return [resource];
}, _AdbProvider_cleanupError = function _AdbProvider_cleanupError(operation, parameters, causes, resources, execution) {
    var _a;
    var partialObservation = execution === undefined
        ? undefined
        : (0, evidence_js_1.createEvidence)((_a = execution.subject) !== null && _a !== void 0 ? _a : undefined, execution.provider, {
            operation: operation,
            parameters: parameters,
            result: execution.result,
            rawResult: execution.rawResult,
            limitations: execution.limitations,
            locations: execution.locations,
            confidence: "observed",
        });
    return new providerCleanupError_js_1.ProviderCleanupError(exports.ADB_PROVIDER_IDENTITY.id, resources, {
        reason: causes
            .map(function (cause) {
            return cause instanceof Error ? cause.message : String(cause);
        })
            .join("; "),
    }, __assign({ operation: operation, cause: new AggregateError(causes, "ADB operation cleanup failed") }, (partialObservation === undefined ? {} : { partialObservation: partialObservation })));
}, _AdbProvider_withRuntimeRoot = function _AdbProvider_withRuntimeRoot(operation, parameters, options, signal, work) {
    return __awaiter(this, void 0, void 0, function () {
        var root, cause_26, result, primary, children, cause_27, rootLease, released, completed, cleanupResources, cleanup, returnCleanupError;
        var _a, _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    _c.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _AdbProvider_createRuntimeRoot, "f").call(this, options)];
                case 1:
                    root = _c.sent();
                    return [3 /*break*/, 3];
                case 2:
                    cause_26 = _c.sent();
                    return [2 /*return*/, (0, result_js_1.err)(cause_26 instanceof analysisErrorBase_js_1.AnalysisError
                            ? cause_26
                            : cause_26 instanceof PrivateRuntimeRootUnavailableError_js_1.PrivateRuntimeRootUnavailableError
                                ? new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(exports.ADB_PROVIDER_IDENTITY.id, operation, cause_26.message, { cause: cause_26, retryable: cause_26.retryable })
                                : new analysisErrorCore_js_1.AnalysisOutputError(operation, "Could not create an ADB private workspace", {
                                    cause: cause_26,
                                }))];
                case 3:
                    children = new ArtifactResourceScope_js_1.ArtifactResourceScope();
                    _c.label = 4;
                case 4:
                    _c.trys.push([4, 6, , 7]);
                    return [4 /*yield*/, work(root, children)];
                case 5:
                    result = _c.sent();
                    return [3 /*break*/, 7];
                case 6:
                    cause_27 = _c.sent();
                    if (cause_27 instanceof AdbInputSnapshot_js_1.AdbInputSnapshotFailure) {
                        primary =
                            cause_27.primaryCause instanceof analysisErrorBase_js_1.AnalysisError
                                ? cause_27.primaryCause
                                : new analysisErrorCore_js_1.AnalysisOutputError(operation, "The caller input could not be staged for adb: ".concat(cause_27.sourcePath), { cause: (_a = cause_27.primaryCause) !== null && _a !== void 0 ? _a : cause_27 });
                        // Snapshot handle cleanup may recover when the runtime-root lease is
                        // drained below. Keep that historical failure linked to the typed
                        // primary error while the lease owns and clears live cleanup state.
                        primary.retainSecondaryFailure(new analysisErrorCore_js_1.AnalysisOutputError(operation, "ADB input snapshot cleanup previously failed for ".concat(cause_27.sourcePath), { cause: cause_27 }), {});
                    }
                    else {
                        primary =
                            cause_27 instanceof analysisErrorBase_js_1.AnalysisError
                                ? cause_27
                                : new analysisErrorCore_js_1.AnalysisProtocolError("ADB ".concat(operation, " failed"), { cause: cause_27 });
                    }
                    return [3 /*break*/, 7];
                case 7:
                    rootLease = runtimeRootLease(root, children);
                    return [4 /*yield*/, __classPrivateFieldGet(this, _AdbProvider_resources, "f").release({
                            kind: "lease",
                            resource: root.path,
                            lease: rootLease,
                        })];
                case 8:
                    released = _c.sent();
                    if (primary === undefined && (result === null || result === void 0 ? void 0 : result.ok) && (signal === null || signal === void 0 ? void 0 : signal.aborted) === true) {
                        completed = result.value;
                        primary = new analysisErrorCore_js_1.AnalysisCancelledError(operation, {
                            cause: signal.reason,
                            partialObservation: (0, evidence_js_1.createEvidence)((_b = completed.subject) !== null && _b !== void 0 ? _b : undefined, completed.provider, {
                                operation: operation,
                                parameters: parameters,
                                result: completed.result,
                                rawResult: completed.rawResult,
                                limitations: completed.limitations,
                                locations: completed.locations,
                                confidence: "observed",
                            }),
                        });
                    }
                    if (released.kind === "failed") {
                        cleanupResources = __spreadArray([
                            root.path
                        ], (released.cause instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
                            released.cause.cleanup !== undefined
                            ? released.cause.cleanup.resources
                            : []), true);
                        cleanup = __classPrivateFieldGet(this, _AdbProvider_instances, "m", _AdbProvider_cleanupError).call(this, operation, parameters, [released.cause], cleanupResources, (result === null || result === void 0 ? void 0 : result.ok) ? result.value : undefined);
                        returnCleanupError = function (error) {
                            rootLease.bindCleanupError(error);
                            return (0, result_js_1.err)(error);
                        };
                        if (primary instanceof analysisErrorCore_js_1.AnalysisCancelledError) {
                            return [2 /*return*/, returnCleanupError(cancellationWithCleanupFailure(primary, cleanup, cleanupResources))];
                        }
                        if (primary !== undefined)
                            return [2 /*return*/, returnCleanupError((0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(primary, cleanup, operation))];
                        if (result !== undefined && !result.ok) {
                            if (result.error instanceof analysisErrorCore_js_1.AnalysisCancelledError) {
                                return [2 /*return*/, returnCleanupError(cancellationWithCleanupFailure(result.error, cleanup, cleanupResources))];
                            }
                            return [2 /*return*/, returnCleanupError((0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(result.error, cleanup, operation))];
                        }
                        return [2 /*return*/, returnCleanupError(cleanup)];
                    }
                    if (primary !== undefined)
                        return [2 /*return*/, (0, result_js_1.err)(primary)];
                    if (result === undefined)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisProtocolError("ADB ".concat(operation, " returned no result")))];
                    return [2 /*return*/, result];
            }
        });
    });
}, _AdbProvider_retainOutputDirectoryCleanup = function _AdbProvider_retainOutputDirectoryCleanup(owner, cleanup) {
    var _this = this;
    var lease = new AnalysisCleanupLease_js_1.AnalysisCleanupLease(function () { return __awaiter(_this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, owner.remove()];
                case 1:
                    _a.sent();
                    if (owner.primary.cleanupIncomplete)
                        throw new Error("ADB output directory primary cleanup remains incomplete");
                    return [2 /*return*/];
            }
        });
    }); });
    var error = (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(owner.primary, cleanup, owner.operation);
    lease.bindCleanupError(error);
    __classPrivateFieldGet(this, _AdbProvider_pendingOutputDirectoryCleanup, "f").add(__assign(__assign({}, owner), { lease: lease }));
    return error;
}, _AdbProvider_retryOutputDirectoryCleanup = function _AdbProvider_retryOutputDirectoryCleanup() {
    var _this = this;
    if (__classPrivateFieldGet(this, _AdbProvider_outputCleanupPromise, "f") !== undefined)
        return __classPrivateFieldGet(this, _AdbProvider_outputCleanupPromise, "f");
    var cleanup = __classPrivateFieldGet(this, _AdbProvider_instances, "m", _AdbProvider_performOutputDirectoryCleanup).call(this).finally(function () {
        if (__classPrivateFieldGet(_this, _AdbProvider_outputCleanupPromise, "f") === cleanup)
            __classPrivateFieldSet(_this, _AdbProvider_outputCleanupPromise, undefined, "f");
    });
    __classPrivateFieldSet(this, _AdbProvider_outputCleanupPromise, cleanup, "f");
    return cleanup;
}, _AdbProvider_performOutputDirectoryCleanup = function _AdbProvider_performOutputDirectoryCleanup() {
    return __awaiter(this, void 0, void 0, function () {
        var failures, _i, _a, owner, cause_28, cleanup, error, error, leases;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    failures = [];
                    _i = 0, _a = __classPrivateFieldGet(this, _AdbProvider_pendingOutputDirectoryCleanup, "f");
                    _b.label = 1;
                case 1:
                    if (!(_i < _a.length)) return [3 /*break*/, 6];
                    owner = _a[_i];
                    _b.label = 2;
                case 2:
                    _b.trys.push([2, 4, , 5]);
                    return [4 /*yield*/, owner.lease.release()];
                case 3:
                    _b.sent();
                    __classPrivateFieldGet(this, _AdbProvider_pendingOutputDirectoryCleanup, "f").delete(owner);
                    return [3 /*break*/, 5];
                case 4:
                    cause_28 = _b.sent();
                    cleanup = new providerCleanupError_js_1.ProviderCleanupError(exports.ADB_PROVIDER_IDENTITY.id, [owner.path], {
                        reason: cause_28 instanceof Error ? cause_28.message : String(cause_28),
                    }, { operation: owner.operation, cause: cause_28 });
                    error = (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(owner.primary, cleanup, owner.operation);
                    owner.lease.bindCleanupError(error);
                    failures.push(error);
                    return [3 /*break*/, 5];
                case 5:
                    _i++;
                    return [3 /*break*/, 1];
                case 6:
                    if (failures.length > 0) {
                        error = failures.length === 1
                            ? failures[0]
                            : new providerCleanupError_js_1.ProviderCleanupError(exports.ADB_PROVIDER_IDENTITY.id, __spreadArray([], new Set(failures.flatMap(function (failure) { return failure.cleanupResources; })), true), {
                                reason: "Failed ADB output directories remain after cleanup retry",
                                operations: __spreadArray([], __classPrivateFieldGet(this, _AdbProvider_pendingOutputDirectoryCleanup, "f"), true).map(function (_a) {
                                    var operation = _a.operation;
                                    return operation;
                                }),
                                failures: failures.map(function (_a) {
                                    var message = _a.message, cleanupResources = _a.cleanupResources;
                                    return ({
                                        message: message,
                                        resources: __spreadArray([], cleanupResources, true),
                                    });
                                }),
                            }, {
                                operation: "close_binary",
                                cause: new AggregateError(failures, "Multiple ADB output directory cleanups failed"),
                            });
                        leases = __spreadArray([], __classPrivateFieldGet(this, _AdbProvider_pendingOutputDirectoryCleanup, "f"), true).map(function (_a) {
                            var lease = _a.lease;
                            return lease;
                        });
                        __classPrivateFieldGet(this, _AdbProvider_outputDirectoryRetryLeases, "f").set(error, leases);
                        if (failures.length > 1)
                            new AnalysisCleanupLease_js_1.AnalysisCleanupLeaseGroup(error, leases);
                        throw error;
                    }
                    return [2 /*return*/];
            }
        });
    });
}, _AdbProvider_executeOperation = function _AdbProvider_executeOperation(request, options) {
    return __awaiter(this, void 0, void 0, function () {
        var signal, selection, identity, cause_29, client, provider, operation, shell, _a, ran, _b, devices, unparsedLines, daemonStarted, ran, _c, properties, emulatorObserved, scopeFlag, ran, _d, packages, unparsedLines, ran, lines, bounded, ran, stdout, details, ran, _e, columns, processes, unparsedLines, ran, _f, entries, unparsedLines, ran, _g, features, unparsedLines, ran, _h, services, unparsedLines, size, density, parsedSize, parsedDensity, section, ran, _j, focusedWindow, focusedApp, fallback, declared, ran, _k, value, deviceReportedNull, ran, _l, packages, unparsedLines, needle_1, matches;
        var _m;
        var _o, _p, _q;
        return __generator(this, function (_r) {
            switch (_r.label) {
                case 0:
                    signal = options === null || options === void 0 ? void 0 : options.signal;
                    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(request.operation, { cause: signal.reason }))];
                    _r.label = 1;
                case 1:
                    _r.trys.push([1, 3, , 4]);
                    selection = this.selection();
                    return [4 /*yield*/, (0, AdbConfiguration_js_1.inspectAdbClient)(selection, signal)];
                case 2:
                    identity = _r.sent();
                    return [3 /*break*/, 4];
                case 3:
                    cause_29 = _r.sent();
                    if (cause_29 instanceof analysisErrorBase_js_1.AnalysisError)
                        return [2 /*return*/, (0, result_js_1.err)(cause_29)];
                    if (cause_29 instanceof AdbConfiguration_js_1.AdbConfigurationFailure)
                        return [2 /*return*/, (0, result_js_1.err)((0, providerConfigurationRefusal_js_1.providerConfigurationRefusal)(exports.ADB_PROVIDER_IDENTITY.id, request.operation, cause_29))];
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisProtocolError("adb version probe failed for ".concat(request.operation), { cause: cause_29 }))];
                case 4:
                    client = clientIdentityResult(selection, identity);
                    provider = __assign(__assign({}, exports.ADB_PROVIDER_IDENTITY), { version: identity.version });
                    operation = request.operation;
                    shell = function (arguments_, limits) {
                        return (0, AdbCommand_js_1.runAdb)(operation, "serial" in request.input ? request.input.serial : operation, selection.binary, (0, AdbCommand_js_1.adbArguments)("serial" in request.input ? request.input.serial : undefined, __spreadArray(["shell"], arguments_, true)), limits, signal);
                    };
                    _a = operation;
                    switch (_a) {
                        case "inspect_adb_client": return [3 /*break*/, 5];
                        case "list_adb_devices": return [3 /*break*/, 6];
                        case "inspect_adb_device": return [3 /*break*/, 8];
                        case "list_adb_packages": return [3 /*break*/, 10];
                        case "pull_adb_package": return [3 /*break*/, 12];
                        case "read_adb_logcat": return [3 /*break*/, 13];
                        case "inspect_adb_package": return [3 /*break*/, 15];
                        case "pull_adb_file": return [3 /*break*/, 17];
                        case "push_adb_file": return [3 /*break*/, 18];
                        case "capture_adb_screen": return [3 /*break*/, 19];
                        case "collect_adb_bugreport": return [3 /*break*/, 20];
                        case "list_adb_processes": return [3 /*break*/, 21];
                        case "list_adb_directory": return [3 /*break*/, 23];
                        case "list_adb_features": return [3 /*break*/, 25];
                        case "list_adb_services": return [3 /*break*/, 27];
                        case "inspect_adb_display": return [3 /*break*/, 29];
                        case "inspect_adb_window": return [3 /*break*/, 32];
                        case "read_adb_setting": return [3 /*break*/, 36];
                        case "resolve_adb_packages": return [3 /*break*/, 38];
                        case "install_adb_package": return [3 /*break*/, 40];
                        case "uninstall_adb_package": return [3 /*break*/, 41];
                        case "start_adb_app": return [3 /*break*/, 42];
                        case "start_adb_activity": return [3 /*break*/, 43];
                        case "stop_adb_app": return [3 /*break*/, 44];
                    }
                    return [3 /*break*/, 45];
                case 5: return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)({ client: client, contacted_adb_server: false }, provider))];
                case 6: return [4 /*yield*/, (0, AdbCommand_js_1.runAdb)(operation, "adb-devices", selection.binary, ["devices", "-l"], {
                        timeoutMs: DEVICES_TIMEOUT_MS,
                        maxOutputBytes: DEVICES_MAX_OUTPUT_BYTES,
                    }, signal)];
                case 7:
                    ran = _r.sent();
                    if (!ran.ok)
                        return [2 /*return*/, ran];
                    _b = (0, AdbDeviceOutput_js_1.parseAdbDevicesOutput)(ran.value.stdout, ran.value.stderr), devices = _b.devices, unparsedLines = _b.unparsedLines, daemonStarted = _b.daemonStarted;
                    if (unparsedLines.length > 0)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisProtocolError("adb devices reported an unrecognized line: ".concat(unparsedLines[0])))];
                    return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)({ client: client, devices: devices, may_have_started_adb_server: daemonStarted }, provider, {
                            limitations: [
                                "Device kind is inferred from the emulator serial prefix and USB transport metadata, not from device attestation",
                                "Kind stays unknown for TCP transports unless the serial is an emulator port",
                            ],
                        }))];
                case 8: return [4 /*yield*/, (0, AdbCommand_js_1.runAdb)(operation, request.input.serial, selection.binary, (0, AdbCommand_js_1.adbArguments)(request.input.serial, ["shell", "getprop"]), {
                        timeoutMs: SHELL_TIMEOUT_MS,
                        maxOutputBytes: GETPROP_MAX_OUTPUT_BYTES,
                    }, signal)];
                case 9:
                    ran = _r.sent();
                    if (!ran.ok)
                        return [2 /*return*/, ran];
                    _c = (0, AdbDeviceOutput_js_1.parseGetpropOutput)(ran.value.stdout), properties = _c.properties, emulatorObserved = _c.emulatorObserved;
                    return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)({
                            client: client,
                            serial: request.input.serial,
                            properties: properties,
                            property_count: properties.length,
                            emulator_observed: emulatorObserved,
                        }, provider, {
                            limitations: [
                                "Properties are a fixed whitelist of build identity facts, not the full getprop dump",
                                "emulator_observed is null when the build does not report ro.kernel.qemu",
                            ],
                        }))];
                case 10:
                    scopeFlag = request.input.scope === "third_party"
                        ? "-3"
                        : request.input.scope === "system"
                            ? "-s"
                            : null;
                    return [4 /*yield*/, shell(__spreadArray([
                            "pm",
                            "list",
                            "packages",
                            "-f"
                        ], (scopeFlag === null ? [] : [scopeFlag]), true), {
                            timeoutMs: PACKAGE_LIST_TIMEOUT_MS,
                            maxOutputBytes: PACKAGE_LIST_MAX_OUTPUT_BYTES,
                        })];
                case 11:
                    ran = _r.sent();
                    if (!ran.ok)
                        return [2 /*return*/, ran];
                    _d = (0, AdbDeviceOutput_js_1.parsePackageListOutput)(ran.value.stdout), packages = _d.packages, unparsedLines = _d.unparsedLines;
                    return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(__assign({ client: client, serial: request.input.serial, scope: request.input.scope, packages: packages }, reported(unparsedLines, "complete")), provider, {
                            limitations: __spreadArray([
                                "base_apk_device_path is a device filesystem path, not a host-local path"
                            ], unparsedOverflowLimitation(unparsedLines), true),
                        }))];
                case 12: return [2 /*return*/, this.pullPackage(operation, selection, client, provider, request.input, signal)];
                case 13: return [4 /*yield*/, shell(__spreadArray([
                        "logcat",
                        "-d",
                        "-b",
                        request.input.buffer,
                        "-t",
                        String(request.input.count)
                    ], (request.input.pid === undefined
                        ? []
                        : ["--pid", String(request.input.pid)]), true), {
                        timeoutMs: LOGCAT_TIMEOUT_MS,
                        maxOutputBytes: LOGCAT_MAX_OUTPUT_BYTES,
                    })];
                case 14:
                    ran = _r.sent();
                    if (!ran.ok)
                        return [2 /*return*/, ran];
                    lines = ran.value.stdout.split(/\r?\n/u);
                    if (lines.length > 0 && lines[lines.length - 1] === "")
                        lines.pop();
                    bounded = lines.slice(-request.input.count);
                    return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)({
                            client: client,
                            serial: request.input.serial,
                            count: request.input.count,
                            buffer: request.input.buffer,
                            pid: (_o = request.input.pid) !== null && _o !== void 0 ? _o : null,
                            lines: bounded,
                            total_bytes: ran.value.stdoutBytes,
                            coverage: bounded.length !== lines.length ||
                                bounded.length === request.input.count
                                ? "partial"
                                : "complete",
                        }, provider, {
                            limitations: [
                                "Reads a bounded dump (logcat -d); the newest lines are kept when the count cap trims",
                                "coverage is partial when the requested count or capture budget truncated the dump",
                            ],
                        }))];
                case 15: return [4 /*yield*/, shell(["dumpsys", "package", request.input.package], {
                        timeoutMs: DUMPSYS_PACKAGE_TIMEOUT_MS,
                        maxOutputBytes: DUMPSYS_PACKAGE_MAX_OUTPUT_BYTES,
                    })];
                case 16:
                    ran = _r.sent();
                    if (!ran.ok)
                        return [2 /*return*/, ran];
                    stdout = ran.value.stdout;
                    if (/Unable to find package:/u.test(stdout) || stdout.trim() === "")
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisUnsupportedTargetError(operation, request.input.serial, "Package Manager did not report details for ".concat(request.input.package, "; it may not be installed for user 0")))];
                    details = (0, AdbShellOutput_js_1.parseDumpsysPackageOutput)(stdout);
                    return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)({
                            client: client,
                            serial: request.input.serial,
                            package_name: request.input.package,
                            version_name: details.versionName,
                            version_code: details.versionCode,
                            first_install_time: details.firstInstallTime,
                            last_update_time: details.lastUpdateTime,
                            installer_package_name: details.installerPackageName,
                            user_id: details.userId,
                            pkg_flags: details.pkgFlags,
                            requested_permissions_count: details.requestedPermissions,
                            coverage: details.versionCode === null && details.versionName === null
                                ? "partial"
                                : "complete",
                        }, provider, {
                            limitations: [
                                "Fields are a fixed projection of dumpsys package output; version-dependent sections are ignored rather than guessed",
                                "requested_permissions_count counts the listed requested permissions section only",
                            ],
                        }))];
                case 17: return [2 /*return*/, this.pullFile(operation, selection, client, provider, request.input, signal)];
                case 18: return [2 /*return*/, this.pushFile(operation, selection, client, provider, request.input, signal)];
                case 19: return [2 /*return*/, this.captureScreen(operation, selection, client, provider, request.input, signal)];
                case 20: return [2 /*return*/, this.collectBugreport(operation, selection, client, provider, request.input, signal)];
                case 21: return [4 /*yield*/, shell(["ps", "-A"], {
                        timeoutMs: LISTING_TIMEOUT_MS,
                        maxOutputBytes: LISTING_MAX_OUTPUT_BYTES,
                    })];
                case 22:
                    ran = _r.sent();
                    if (!ran.ok)
                        return [2 /*return*/, ran];
                    _e = (0, AdbShellOutput_js_1.parseProcessListOutput)(ran.value.stdout), columns = _e.columns, processes = _e.processes, unparsedLines = _e.unparsedLines;
                    return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(__assign({ client: client, serial: request.input.serial, columns: columns, processes: processes }, reported(unparsedLines, "complete")), provider, { limitations: unparsedOverflowLimitation(unparsedLines) }))];
                case 23: return [4 /*yield*/, (0, AdbCommand_js_1.runAdbCapture)(operation, request.input.serial, selection.binary, (0, AdbCommand_js_1.adbArguments)(request.input.serial, [
                        "shell",
                        "sh",
                        "-c",
                        'cd "$1" || exit\nexec find . -mindepth 1 -maxdepth 1 -exec sh -c "$2" rea-list-directory {} +',
                        "rea-list-directory",
                        request.input.device_path,
                        AdbDirectoryListing_js_1.ADB_DIRECTORY_BATCH_SCRIPT,
                    ]), {
                        timeoutMs: LISTING_TIMEOUT_MS,
                        maxOutputBytes: LISTING_MAX_OUTPUT_BYTES,
                    }, signal)];
                case 24:
                    ran = _r.sent();
                    if (!ran.ok)
                        return [2 /*return*/, ran];
                    _f = (0, AdbDirectoryListing_js_1.parseAdbDirectoryListing)(ran.value.stdout), entries = _f.entries, unparsedLines = _f.unparsedLines;
                    return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(__assign({ client: client, serial: request.input.serial, device_path: request.input.device_path, entries: entries }, reported(unparsedLines, "complete")), provider, {
                            limitations: __spreadArray([
                                "Entry kinds derive from stat permission mode; directory contents and link targets may change during capture"
                            ], unparsedOverflowLimitation(unparsedLines), true),
                        }))];
                case 25: return [4 /*yield*/, shell(["pm", "list", "features"], {
                        timeoutMs: LISTING_TIMEOUT_MS,
                        maxOutputBytes: LISTING_MAX_OUTPUT_BYTES,
                    })];
                case 26:
                    ran = _r.sent();
                    if (!ran.ok)
                        return [2 /*return*/, ran];
                    _g = (0, AdbShellOutput_js_1.parseFeatureListOutput)(ran.value.stdout), features = _g.features, unparsedLines = _g.unparsedLines;
                    return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(__assign({ client: client, serial: request.input.serial, features: features }, reported(unparsedLines, "complete")), provider, { limitations: unparsedOverflowLimitation(unparsedLines) }))];
                case 27: return [4 /*yield*/, shell(["service", "list"], {
                        timeoutMs: LISTING_TIMEOUT_MS,
                        maxOutputBytes: LISTING_MAX_OUTPUT_BYTES,
                    })];
                case 28:
                    ran = _r.sent();
                    if (!ran.ok)
                        return [2 /*return*/, ran];
                    _h = (0, AdbShellOutput_js_1.parseServiceListOutput)(ran.value.stdout), services = _h.services, unparsedLines = _h.unparsedLines;
                    return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)(__assign({ client: client, serial: request.input.serial, services: services }, reported(unparsedLines, "complete")), provider, { limitations: unparsedOverflowLimitation(unparsedLines) }))];
                case 29: return [4 /*yield*/, shell(["wm", "size"], {
                        timeoutMs: SETTINGS_TIMEOUT_MS,
                        maxOutputBytes: SETTINGS_MAX_OUTPUT_BYTES,
                    })];
                case 30:
                    size = _r.sent();
                    if (!size.ok)
                        return [2 /*return*/, size];
                    return [4 /*yield*/, shell(["wm", "density"], {
                            timeoutMs: SETTINGS_TIMEOUT_MS,
                            maxOutputBytes: SETTINGS_MAX_OUTPUT_BYTES,
                        })];
                case 31:
                    density = _r.sent();
                    if (!density.ok)
                        return [2 /*return*/, density];
                    parsedSize = (0, AdbShellOutput_js_1.parseWmSizeOutput)(size.value.stdout);
                    if (parsedSize.physical === null)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisProtocolError("wm size did not report a physical size; the build may use an unsupported format"))];
                    parsedDensity = (0, AdbShellOutput_js_1.parseWmDensityOutput)(density.value.stdout);
                    return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)({
                            client: client,
                            serial: request.input.serial,
                            physical_size: parsedSize.physical,
                            override_size: parsedSize.override,
                            physical_density: parsedDensity.physical,
                            override_density: parsedDensity.override,
                        }, provider, {
                            limitations: [
                                "Override values are present only when a build has overridden the physical values",
                            ],
                        }))];
                case 32:
                    section = "windows";
                    return [4 /*yield*/, shell(["dumpsys", "window", section], {
                            timeoutMs: SHELL_TIMEOUT_MS,
                            maxOutputBytes: DUMPSYS_WINDOW_MAX_OUTPUT_BYTES,
                        })];
                case 33:
                    ran = _r.sent();
                    if (!ran.ok)
                        return [2 /*return*/, ran];
                    _j = (0, AdbShellOutput_js_1.parseWindowFocusOutput)(ran.value.stdout), focusedWindow = _j.focusedWindow, focusedApp = _j.focusedApp;
                    if (!(focusedWindow === null && focusedApp === null)) return [3 /*break*/, 35];
                    section = "displays";
                    return [4 /*yield*/, shell(["dumpsys", "window", section], {
                            timeoutMs: SHELL_TIMEOUT_MS,
                            maxOutputBytes: DUMPSYS_WINDOW_MAX_OUTPUT_BYTES,
                        })];
                case 34:
                    fallback = _r.sent();
                    if (!fallback.ok)
                        return [2 /*return*/, fallback];
                    (_m = (0, AdbShellOutput_js_1.parseWindowFocusOutput)(fallback.value.stdout), focusedWindow = _m.focusedWindow, focusedApp = _m.focusedApp);
                    _r.label = 35;
                case 35:
                    declared = focusedWindow !== null || focusedApp !== null;
                    return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)({
                            client: client,
                            serial: request.input.serial,
                            focused_window: (_p = focusedWindow === null || focusedWindow === void 0 ? void 0 : focusedWindow.value) !== null && _p !== void 0 ? _p : null,
                            focused_app: (_q = focusedApp === null || focusedApp === void 0 ? void 0 : focusedApp.value) !== null && _q !== void 0 ? _q : null,
                            observed_lines: __spreadArray(__spreadArray([], (focusedWindow === null ? [] : [focusedWindow.rawLine]), true), (focusedApp === null ? [] : [focusedApp.rawLine]), true),
                        }, provider, {
                            limitations: [
                                "Focus values are the window manager's declarations at read time; no interaction occurred",
                                declared
                                    ? "Focus declarations were read from `dumpsys window ".concat(section, "`")
                                    : "Neither `dumpsys window windows` nor `dumpsys window displays` declared mCurrentFocus or mFocusedApp; focus is unknown, not absent",
                            ],
                        }))];
                case 36: return [4 /*yield*/, shell(["settings", "get", request.input.namespace, request.input.key], {
                        timeoutMs: SETTINGS_TIMEOUT_MS,
                        maxOutputBytes: SETTINGS_MAX_OUTPUT_BYTES,
                    })];
                case 37:
                    ran = _r.sent();
                    if (!ran.ok)
                        return [2 /*return*/, ran];
                    _k = (0, AdbShellOutput_js_1.parseSettingsGetOutput)(ran.value.stdout), value = _k.value, deviceReportedNull = _k.deviceReportedNull;
                    return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)({
                            client: client,
                            serial: request.input.serial,
                            namespace: request.input.namespace,
                            key: request.input.key,
                            value: value,
                            device_reported_null: deviceReportedNull,
                        }, provider, {
                            limitations: [
                                "Android prints the literal string null for absent keys; that is reported as a device-side null observation",
                            ],
                        }))];
                case 38: return [4 /*yield*/, shell(["pm", "list", "packages", "-f"], {
                        timeoutMs: PACKAGE_LIST_TIMEOUT_MS,
                        maxOutputBytes: PACKAGE_LIST_MAX_OUTPUT_BYTES,
                    })];
                case 39:
                    ran = _r.sent();
                    if (!ran.ok)
                        return [2 /*return*/, ran];
                    _l = (0, AdbDeviceOutput_js_1.parsePackageListOutput)(ran.value.stdout), packages = _l.packages, unparsedLines = _l.unparsedLines;
                    needle_1 = request.input.query.toLowerCase();
                    matches = packages.filter(function (entry) {
                        return entry.package_name.toLowerCase().includes(needle_1);
                    });
                    return [2 /*return*/, (0, result_js_1.ok)((0, AnalysisProvider_js_1.createAnalysisExecution)({
                            client: client,
                            serial: request.input.serial,
                            query: request.input.query,
                            matches: matches,
                            exact_match: matches.length === 1 &&
                                matches[0].package_name.toLowerCase() === needle_1,
                            coverage: unparsedLines.length > 0 ? "partial" : "complete",
                        }, provider, {
                            limitations: __spreadArray([
                                "Matching is a case-insensitive substring over package names; application display labels are not part of pm output"
                            ], unparsedOverflowLimitation(unparsedLines), true),
                        }))];
                case 40: return [2 /*return*/, this.installPackage(operation, selection, client, provider, request.input, signal)];
                case 41: return [2 /*return*/, this.uninstallPackage(operation, selection, client, provider, request.input, signal)];
                case 42: return [2 /*return*/, this.startApp(operation, selection, client, provider, request.input, signal)];
                case 43: return [2 /*return*/, this.startActivity(operation, selection, client, provider, request.input, signal)];
                case 44: return [2 /*return*/, this.stopApp(operation, selection, client, provider, request.input, signal)];
                case 45: return [2 /*return*/];
            }
        });
    });
};
