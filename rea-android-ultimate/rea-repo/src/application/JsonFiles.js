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
Object.defineProperty(exports, "__esModule", { value: true });
exports.writeTextFile = exports.readJsonObjectMembersFile = exports.readJsonFile = void 0;
exports.writeTextParts = writeTextParts;
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var evidenceErrors_js_1 = require("../domain/evidenceErrors.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var result_js_1 = require("../domain/result.js");
var JsonInputFile_js_1 = require("./JsonInputFile.js");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var RegularFileRead_js_1 = require("./RegularFileRead.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var OwnedFileHandle_js_1 = require("../filesystem/OwnedFileHandle.js");
var OwnedStagedOutput_js_1 = require("../filesystem/OwnedStagedOutput.js");
/** Read JSON data from a regular file at the caller-supplied path. */
var readJsonFile = function (path, signal, resources) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        return [2 /*return*/, readJsonFileInput(path, function (selected) {
                return (0, JsonInputFile_js_1.readJsonInputFile)(selected, "read_evidence_file", signal, resources);
            }, signal)];
    });
}); };
exports.readJsonFile = readJsonFile;
/** Read selected JSON members through the same regular-file error boundary. */
var readJsonObjectMembersFile = function (path, scans, signal, resources) {
    return readJsonFileInput(path, function (selected) {
        return (0, JsonInputFile_js_1.readJsonObjectFile)(selected, "read_evidence_file", scans, signal, resources);
    }, signal);
};
exports.readJsonObjectMembersFile = readJsonObjectMembersFile;
var readJsonFileInput = function (path, read, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var requestedPath, decoded, cause_1;
    var _a, _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                requestedPath = (0, node_path_1.resolve)(path);
                _d.label = 1;
            case 1:
                _d.trys.push([1, 3, , 4]);
                return [4 /*yield*/, read(requestedPath)];
            case 2:
                decoded = _d.sent();
                if (!decoded.ok) {
                    if (decoded.error instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError)
                        return [2 /*return*/, (0, result_js_1.err)(decoded.error)];
                    return [2 /*return*/, (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceFileError("read", "invalid-json", {
                            cause: (_a = decoded.error.cause) !== null && _a !== void 0 ? _a : new SyntaxError((_c = (_b = decoded.error.issues[0]) === null || _b === void 0 ? void 0 : _b.message) !== null && _c !== void 0 ? _c : decoded.error.message),
                            path: requestedPath,
                        }))];
                }
                return [2 /*return*/, (0, result_js_1.ok)(decoded.value)];
            case 3:
                cause_1 = _d.sent();
                if (cause_1 instanceof RegularFileRead_js_1.RegularFileCleanupFailure)
                    throw cause_1;
                if (cause_1 instanceof analysisErrorCore_js_1.AnalysisResourceConstraintError)
                    return [2 /*return*/, (0, result_js_1.err)(cause_1)];
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                    throw cause_1;
                return [2 /*return*/, (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceFileError("read", cause_1 instanceof RegularFile_js_1.NonRegularFileReadError
                        ? "not-file"
                        : missingOrIo(cause_1), {
                        cause: cause_1,
                        path: requestedPath,
                    }))];
            case 4: return [2 /*return*/];
        }
    });
}); };
/** Atomically write text to the caller-supplied path. */
var writeTextFile = function (encoded, path, overwrite, resources) { return __awaiter(void 0, void 0, void 0, function () { return __generator(this, function (_a) {
    return [2 /*return*/, writeTextParts([encoded], path, overwrite, resources)];
}); }); };
exports.writeTextFile = writeTextFile;
function writeTextParts(parts, path, overwrite, resources, cancellation) {
    return resources
        .run(function () {
        return writeTextPartsOwned(parts, path, overwrite, resources, cancellation);
    })
        .catch(function (cause) {
        var cleanup = cause instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause.cleanup !== undefined
            ? cause.cleanup
            : undefined;
        return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceFileError("write", "io", __assign({ cause: cause, path: (0, node_path_1.resolve)(path) }, (cleanup === undefined ? {} : { cleanup: cleanup }))));
    });
}
var writeTextPartsOwned = function (parts, path, overwrite, resources, cancellation) { return __awaiter(void 0, void 0, void 0, function () {
    var requestedPath, canonicalParent, destination, existing, bytes, cause_2, cleanup;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                requestedPath = (0, node_path_1.resolve)(path);
                _a.label = 1;
            case 1:
                _a.trys.push([1, 5, , 6]);
                assertWriteActive(cancellation);
                return [4 /*yield*/, (0, promises_1.realpath)((0, node_path_1.dirname)(requestedPath))];
            case 2:
                canonicalParent = _a.sent();
                destination = (0, node_path_1.resolve)(canonicalParent, (0, node_path_1.basename)(requestedPath));
                return [4 /*yield*/, (0, promises_1.lstat)(destination).catch(function (cause) {
                        if (fileErrorCode(cause) === "ENOENT")
                            return undefined;
                        throw cause;
                    })];
            case 3:
                existing = _a.sent();
                if (existing !== undefined) {
                    if (!overwrite)
                        return [2 /*return*/, (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceFileError("write", "exists", { path: requestedPath }))];
                    if (!existing.isFile() || existing.isSymbolicLink())
                        return [2 /*return*/, (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceFileError("write", "not-file", { path: requestedPath }))];
                }
                assertWriteActive(cancellation);
                return [4 /*yield*/, publishFile(destination, parts, overwrite, resources, cancellation)];
            case 4:
                bytes = _a.sent();
                return [2 /*return*/, (0, result_js_1.ok)({ path: requestedPath, bytes: bytes })];
            case 5:
                cause_2 = _a.sent();
                if (cause_2 instanceof StagedOutputCleanupFailure) {
                    cleanup = {
                        reason: failureMessage(cause_2.cleanupCause),
                        resources: [cause_2.owner.directory],
                    };
                    if (cause_2.outcome.ok)
                        return [2 /*return*/, (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceFileError("write", "io", {
                                cause: cause_2,
                                path: requestedPath,
                                cleanup: cleanup,
                                published: __assign(__assign({}, cause_2.outcome.value), { path: requestedPath }),
                            }))];
                    if (cause_2.outcome.error instanceof analysisErrorCore_js_1.AnalysisCancelledError)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(cause_2.outcome.error.operation, {
                                cause: cause_2,
                                cleanup: cleanup,
                            }))];
                    return [2 /*return*/, (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceFileError("write", missingOrIo(cause_2.outcome.error), {
                            cause: cause_2,
                            path: requestedPath,
                            cleanup: cleanup,
                        }))];
                }
                if ((cancellation === null || cancellation === void 0 ? void 0 : cancellation.signal.aborted) === true &&
                    cause_2 instanceof analysisErrorCore_js_1.AnalysisCancelledError &&
                    cause_2.operation === cancellation.operation)
                    return [2 /*return*/, (0, result_js_1.err)(cause_2)];
                if (!overwrite && fileErrorCode(cause_2) === "EEXIST")
                    return [2 /*return*/, (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceFileError("write", "exists", {
                            cause: cause_2,
                            path: requestedPath,
                        }))];
                return [2 /*return*/, (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceFileError("write", missingOrIo(cause_2), {
                        cause: cause_2,
                        path: requestedPath,
                    }))];
            case 6: return [2 /*return*/];
        }
    });
}); };
/** A missing path or parent is a selection error, not a permission failure. */
var missingOrIo = function (cause) {
    var code = fileErrorCode(cause);
    return code === "ENOENT" || code === "ENOTDIR" ? "missing" : "io";
};
var publishFile = function (destination, parts, overwrite, resources, cancellation) { return __awaiter(void 0, void 0, void 0, function () {
    var stagingDirectory, owner, outcome, staged, file, written, bytes, cause_3, cause_4, cause_5, released;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, promises_1.mkdtemp)((0, node_path_1.resolve)((0, node_path_1.dirname)(destination), ".rea-write-"))];
            case 1:
                stagingDirectory = _a.sent();
                return [4 /*yield*/, OwnedStagedOutput_js_1.OwnedStagedOutput.create(stagingDirectory)];
            case 2:
                owner = _a.sent();
                staged = (0, node_path_1.resolve)(stagingDirectory, "content");
                _a.label = 3;
            case 3:
                _a.trys.push([3, 19, , 20]);
                return [4 /*yield*/, (0, promises_1.open)(staged, "wx", 384)];
            case 4:
                file = _a.sent();
                return [4 /*yield*/, owner.setFile(new OwnedFileHandle_js_1.OwnedFileHandle(file))];
            case 5:
                _a.sent();
                written = void 0;
                _a.label = 6;
            case 6:
                _a.trys.push([6, 9, , 10]);
                return [4 /*yield*/, writeStagedParts(file, parts, cancellation)];
            case 7:
                bytes = _a.sent();
                assertWriteActive(cancellation);
                return [4 /*yield*/, file.sync()];
            case 8:
                _a.sent();
                written = (0, result_js_1.ok)(bytes);
                return [3 /*break*/, 10];
            case 9:
                cause_3 = _a.sent();
                written = (0, result_js_1.err)(cause_3);
                return [3 /*break*/, 10];
            case 10:
                _a.trys.push([10, 12, , 13]);
                return [4 /*yield*/, owner.closeFile()];
            case 11:
                _a.sent();
                return [3 /*break*/, 13];
            case 12:
                cause_4 = _a.sent();
                if (written.ok)
                    written = (0, result_js_1.err)(cause_4);
                return [3 /*break*/, 13];
            case 13:
                if (!written.ok)
                    throw written.error;
                // Once submitted, atomic publication can win a later cancellation race.
                assertWriteActive(cancellation);
                return [4 /*yield*/, owner.assertReadyForPublication(staged)];
            case 14:
                _a.sent();
                assertWriteActive(cancellation);
                if (!overwrite) return [3 /*break*/, 16];
                return [4 /*yield*/, (0, promises_1.rename)(staged, destination)];
            case 15:
                _a.sent();
                owner.recordPublishedRename();
                return [3 /*break*/, 18];
            case 16: return [4 /*yield*/, (0, promises_1.link)(staged, destination)];
            case 17:
                _a.sent();
                _a.label = 18;
            case 18:
                outcome = (0, result_js_1.ok)({ path: destination, bytes: written.value });
                return [3 /*break*/, 20];
            case 19:
                cause_5 = _a.sent();
                outcome = (0, result_js_1.err)(cause_5);
                return [3 /*break*/, 20];
            case 20: return [4 /*yield*/, resources.release({
                    kind: "staged-output",
                    resource: owner.directory,
                    output: owner,
                })];
            case 21:
                released = _a.sent();
                if (released.kind === "failed")
                    throw new StagedOutputCleanupFailure(outcome, released.cause, owner);
                if (!outcome.ok)
                    throw outcome.error;
                return [2 /*return*/, outcome.value.bytes];
        }
    });
}); };
var StagedOutputCleanupFailure = /** @class */ (function (_super) {
    __extends(StagedOutputCleanupFailure, _super);
    function StagedOutputCleanupFailure(outcome, cleanupCause, owner) {
        var _this = _super.call(this, "Staged output cleanup failed", {
            cause: outcome.ok ? cleanupCause : outcome.error,
        }) || this;
        _this.outcome = outcome;
        _this.cleanupCause = cleanupCause;
        _this.owner = owner;
        return _this;
    }
    return StagedOutputCleanupFailure;
}(Error));
var failureMessage = function (cause) {
    return cause instanceof Error ? cause.message || cause.name : String(cause);
};
var writeStagedParts = function (file, parts, cancellation) { return __awaiter(void 0, void 0, void 0, function () {
    var iterator, exhausted, bytes, part;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                assertWriteActive(cancellation);
                iterator = parts[Symbol.iterator]();
                exhausted = false;
                bytes = 0;
                _b.label = 1;
            case 1:
                _b.trys.push([1, , 6, 7]);
                _b.label = 2;
            case 2:
                assertWriteActive(cancellation);
                part = iterator.next();
                if (part.done)
                    exhausted = true;
                assertWriteActive(cancellation);
                if (part.done)
                    return [2 /*return*/, bytes];
                return [4 /*yield*/, file.writeFile(part.value, { encoding: "utf8" })];
            case 3:
                _b.sent();
                bytes += Buffer.byteLength(part.value, "utf8");
                _b.label = 4;
            case 4: return [3 /*break*/, 2];
            case 5: return [3 /*break*/, 7];
            case 6:
                if (!exhausted)
                    (_a = iterator.return) === null || _a === void 0 ? void 0 : _a.call(iterator);
                return [7 /*endfinally*/];
            case 7: return [2 /*return*/];
        }
    });
}); };
var assertWriteActive = function (cancellation) {
    if ((cancellation === null || cancellation === void 0 ? void 0 : cancellation.signal.aborted) === true)
        throw new analysisErrorCore_js_1.AnalysisCancelledError(cancellation.operation);
};
var fileErrorCode = function (cause) {
    return typeof cause === "object" && cause !== null && "code" in cause
        ? cause.code
        : undefined;
};
