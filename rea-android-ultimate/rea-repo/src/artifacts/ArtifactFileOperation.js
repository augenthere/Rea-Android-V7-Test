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
exports.withArtifactFileHandle = exports.withArtifactRegularFile = exports.assertArtifactReadActive = exports.artifactFileCancellationCause = exports.bindArtifactFileCleanup = exports.ArtifactFileCancelled = exports.artifactFilePrimaryFailure = exports.mapArtifactFileFailure = exports.ArtifactFileCleanupFailure = void 0;
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var OwnedFileHandle_js_1 = require("../filesystem/OwnedFileHandle.js");
var OwnedRegularFile_js_1 = require("../filesystem/OwnedRegularFile.js");
var ArtifactReader_js_1 = require("./ArtifactReader.js");
var ArtifactResourceScope_js_1 = require("./ArtifactResourceScope.js");
var AnalysisCleanupLease_js_1 = require("./AnalysisCleanupLease.js");
/** Artifact projection plus the exact descriptor owner and physical operation outcome. */
var ArtifactFileCleanupFailure = /** @class */ (function (_super) {
    __extends(ArtifactFileCleanupFailure, _super);
    function ArtifactFileCleanupFailure(fileCleanupFailure, cleanupLease) {
        var _this = this;
        var outcome = fileCleanupFailure.outcome;
        if (outcome.kind === "failed" &&
            outcome.cause instanceof RegularFile_js_1.RegularFileOperationCancelled)
            fileCleanupFailure = new OwnedRegularFile_js_1.RegularFileCleanupFailure(fileCleanupFailure.path, fileCleanupFailure.owner, { kind: "failed", cause: artifactOperationCause(outcome.cause) }, fileCleanupFailure.cleanupCause, fileCleanupFailure.retention, fileCleanupFailure.completionCancellation);
        var completionCancellation = fileCleanupFailure.completionCancellation;
        var primary = fileCleanupFailure.outcome.kind === "failed"
            ? fileCleanupFailure.outcome.cause
            : completionCancellation === undefined
                ? fileCleanupFailure.cleanupCause
                : new ArtifactReader_js_1.ArtifactReaderFailure("cancelled", "Artifact read cancelled during close", {
                    cause: completionCancellation.reason,
                });
        var projected = ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(primary, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(fileCleanupFailure.cleanupCause, fileCleanupFailure.path));
        _this = _super.call(this, projected.reason, projected.message, __assign({ cause: fileCleanupFailure, cleanup: projected.cleanup, partialObservation: projected.partialObservation, cancellation: projected.cancellation }, (projected.boundary === undefined
            ? {}
            : { boundary: projected.boundary })), projected.details) || this;
        _this.cleanupLease = cleanupLease;
        _this.fileCleanupFailure = fileCleanupFailure;
        var inherited = primary instanceof ArtifactFileCleanupFailure ||
            primary instanceof ArtifactResourceScope_js_1.ArtifactResourceRetryFailure
            ? primary.cleanupLeases
            : primary instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
                primary.cleanup !== undefined
                ? undefined
                : [];
        _this.cleanupLeases =
            inherited === undefined
                ? undefined
                : __spreadArray([], new Set(__spreadArray([cleanupLease], inherited, true)), true);
        return _this;
    }
    return ArtifactFileCleanupFailure;
}(ArtifactReader_js_1.ArtifactReaderFailure));
exports.ArtifactFileCleanupFailure = ArtifactFileCleanupFailure;
/** Normalize the physical primary failure without replacing its exact cleanup owner. */
var mapArtifactFileFailure = function (cause, classify) {
    if (!(cause instanceof ArtifactFileCleanupFailure))
        return classify(cause);
    var physical = cause.fileCleanupFailure;
    if (physical.outcome.kind !== "failed")
        return cause;
    var primary = physical.outcome.cause instanceof ArtifactFileCleanupFailure
        ? (0, exports.mapArtifactFileFailure)(physical.outcome.cause, classify)
        : classify(physical.outcome.cause);
    if (primary === physical.outcome.cause)
        return cause;
    return new ArtifactFileCleanupFailure(new OwnedRegularFile_js_1.RegularFileCleanupFailure(physical.path, physical.owner, { kind: "failed", cause: primary }, physical.cleanupCause, physical.retention, physical.completionCancellation), cause.cleanupLease);
};
exports.mapArtifactFileFailure = mapArtifactFileFailure;
/** Read only the physical outcomes carried by known nested file owners. */
var artifactFilePrimaryFailure = function (cause) {
    while (cause instanceof ArtifactFileCleanupFailure &&
        cause.fileCleanupFailure.outcome.kind === "failed")
        cause = cause.fileCleanupFailure.outcome.cause;
    return cause;
};
exports.artifactFilePrimaryFailure = artifactFilePrimaryFailure;
/** Cancellation after confirmed close retains the completed physical operation. */
var ArtifactFileCancelled = /** @class */ (function (_super) {
    __extends(ArtifactFileCancelled, _super);
    function ArtifactFileCancelled(fileCancellation) {
        var _this = _super.call(this, "cancelled", "Artifact read cancelled", {
            cause: fileCancellation.reason,
        }) || this;
        _this.fileCancellation = fileCancellation;
        return _this;
    }
    return ArtifactFileCancelled;
}(ArtifactReader_js_1.ArtifactReaderFailure));
exports.ArtifactFileCancelled = ArtifactFileCancelled;
/** Bind a translated failure to its exact descriptor leases, including failed retries. */
var bindArtifactFileCleanup = function (cause, error) {
    var leases = cause instanceof ArtifactFileCleanupFailure
        ? cause.cleanupLeases
        : cause instanceof ArtifactResourceScope_js_1.ArtifactResourceRetryFailure
            ? cause.cleanupLeases
            : undefined;
    if (leases !== undefined)
        new AnalysisCleanupLease_js_1.AnalysisCleanupLeaseGroup(error, leases);
};
exports.bindArtifactFileCleanup = bindArtifactFileCleanup;
/** Interpret this owner's typed cancellation, preserving an undefined reason. */
var artifactFileCancellationCause = function (cause) {
    return cause.cancellation === undefined
        ? cause.cause
        : cause.cancellation.reason;
};
exports.artifactFileCancellationCause = artifactFileCancellationCause;
/** Report cancellation at the read stage that actually observed the caller signal. */
var assertArtifactReadActive = function (signal) {
    if (signal === null || signal === void 0 ? void 0 : signal.aborted)
        throw new ArtifactReader_js_1.ArtifactReaderFailure("cancelled", "Artifact read cancelled", {
            cause: signal.reason,
        });
};
exports.assertArtifactReadActive = assertArtifactReadActive;
/** Admit a regular file without blocking on pipes, retaining failed admission closes. */
var withArtifactRegularFile = function (path_1, resources_1, signal_1, operation_1) {
    var args_1 = [];
    for (var _i = 4; _i < arguments.length; _i++) {
        args_1[_i - 4] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([path_1, resources_1, signal_1, operation_1], args_1, true), void 0, function (path, resources, signal, operation, symlinks) {
        var cleanupLease, value, cause_1;
        if (symlinks === void 0) { symlinks = "reject"; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    (0, exports.assertArtifactReadActive)(signal);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, (0, OwnedRegularFile_js_1.withOwnedRegularFile)(path, __assign(__assign({ symlinks: symlinks }, (signal === undefined ? {} : { signal: signal })), { retainFailedClose: function (owner) {
                                cleanupLease = new AnalysisCleanupLease_js_1.AnalysisCleanupLease(function () { return owner.close(); }, [path]);
                                resources.retain({
                                    kind: "lease",
                                    resource: path,
                                    lease: cleanupLease,
                                });
                            } }), function (file) { return __awaiter(void 0, void 0, void 0, function () {
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0:
                                        (0, exports.assertArtifactReadActive)(signal);
                                        return [4 /*yield*/, operation(file)];
                                    case 1: return [2 /*return*/, _a.sent()];
                                }
                            });
                        }); })];
                case 2:
                    value = _a.sent();
                    return [2 /*return*/, value];
                case 3:
                    cause_1 = _a.sent();
                    if (cause_1 instanceof OwnedRegularFile_js_1.RegularFileCleanupFailure &&
                        cleanupLease !== undefined)
                        throw new ArtifactFileCleanupFailure(cause_1, cleanupLease);
                    if (cause_1 instanceof OwnedRegularFile_js_1.RegularFileCancelled)
                        throw new ArtifactFileCancelled(cause_1);
                    throw artifactOperationCause(cause_1);
                case 4: return [2 /*return*/];
            }
        });
    });
};
exports.withArtifactRegularFile = withArtifactRegularFile;
/** Keep admission, operation outcome, final close and failed-owner transfer together. */
var withArtifactFileHandle = function (path, file, resources, signal, operation) { return __awaiter(void 0, void 0, void 0, function () {
    var owner, cleanupLease, cause_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                owner = new OwnedFileHandle_js_1.OwnedFileHandle(file);
                cleanupLease = new AnalysisCleanupLease_js_1.AnalysisCleanupLease(function () { return owner.close(); }, [path]);
                _a.label = 1;
            case 1:
                _a.trys.push([1, 3, , 4]);
                return [4 /*yield*/, (0, OwnedRegularFile_js_1.withOwnedFileHandle)(path, owner, __assign(__assign({}, (signal === undefined ? {} : { signal: signal })), { retainFailedClose: function () {
                            return resources === null || resources === void 0 ? void 0 : resources.retain({
                                kind: "lease",
                                resource: path,
                                lease: cleanupLease,
                            });
                        } }), operation)];
            case 2: return [2 /*return*/, _a.sent()];
            case 3:
                cause_2 = _a.sent();
                if (cause_2 instanceof OwnedRegularFile_js_1.RegularFileCleanupFailure)
                    throw new ArtifactFileCleanupFailure(cause_2, cleanupLease);
                if (cause_2 instanceof OwnedRegularFile_js_1.RegularFileCancelled)
                    throw new ArtifactFileCancelled(cause_2);
                throw artifactOperationCause(cause_2);
            case 4: return [2 /*return*/];
        }
    });
}); };
exports.withArtifactFileHandle = withArtifactFileHandle;
var artifactOperationCause = function (cause) {
    return cause instanceof RegularFile_js_1.RegularFileOperationCancelled
        ? new ArtifactReader_js_1.ArtifactReaderFailure("cancelled", "Artifact file operation cancelled", { cause: cause.reason })
        : cause;
};
