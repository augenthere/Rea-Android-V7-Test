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
exports.ghidraFileFailure = exports.writeGhidraProfileArtifact = exports.readGhidraProfileArtifact = void 0;
var promises_1 = require("node:fs/promises");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var ArtifactFileOperation_js_1 = require("../artifacts/ArtifactFileOperation.js");
var readStableFileBytes_js_1 = require("../filesystem/readStableFileBytes.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
/** Bounded serial read; the caller owns admission and final descriptor cleanup. */
var readGhidraProfileArtifact = function (path, maximumBytes, resources, signal, interpret) {
    return (0, ArtifactFileOperation_js_1.withArtifactRegularFile)(path, resources, signal, function (file) { return __awaiter(void 0, void 0, void 0, function () {
        var bytes;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, readStableFileBytes_js_1.readStableFileBytes)(file, path, maximumBytes, __assign({ symlinks: "reject" }, (signal === undefined ? {} : { signal: signal })))];
                case 1:
                    bytes = _a.sent();
                    return [2 /*return*/, interpret(bytes)];
            }
        });
    }); });
};
exports.readGhidraProfileArtifact = readGhidraProfileArtifact;
/** Own the new private snapshot descriptor through write and final close. */
var writeGhidraProfileArtifact = function (path, bytes, resources, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var file;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                return [4 /*yield*/, (0, promises_1.open)(path, "wx", 384)];
            case 1:
                file = _a.sent();
                return [4 /*yield*/, (0, ArtifactFileOperation_js_1.withArtifactFileHandle)(path, file, resources, signal, function (handle) {
                        return handle.writeFile(bytes);
                    })];
            case 2:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); };
exports.writeGhidraProfileArtifact = writeGhidraProfileArtifact;
/** Preserve physical failure, exact cancellation, and all retained file leases. */
var ghidraFileFailure = function (cause, operation, diagnostics) {
    if (diagnostics === void 0) { diagnostics = {}; }
    cause = (0, ArtifactFileOperation_js_1.mapArtifactFileFailure)(cause, function (primary) {
        if (primary instanceof readStableFileBytes_js_1.RegularFileCapacityError)
            return new analysisErrorCore_js_1.AnalysisResourceConstraintError(operation, "file-size", primary.message, {
                maximum_bytes: primary.maximumBytes,
                observed_bytes: primary.observedBytes.toString(),
            }, { cause: primary, diagnostics: diagnostics, retryable: false });
        if (primary instanceof RegularFile_js_1.RegularFileChangedError)
            return new analysisErrorCore_js_1.AnalysisArtifactChangedError(operation, primary.path, primary.message, { cause: primary, diagnostics: diagnostics });
        if (primary instanceof Error &&
            "code" in primary &&
            (primary.code === "EACCES" || primary.code === "EPERM")) {
            var path = "path" in primary && typeof primary.path === "string"
                ? primary.path
                : diagnostics.path;
            if (typeof path === "string")
                return new analysisErrorCore_js_1.AnalysisAccessDeniedError(operation, path, primary.code, {
                    cause: primary,
                    diagnostics: diagnostics,
                });
        }
        return primary;
    });
    if (cause instanceof analysisErrorBase_js_1.AnalysisError)
        return cause;
    var primary = (0, ArtifactFileOperation_js_1.artifactFilePrimaryFailure)(cause);
    var reason = primary instanceof Error ? primary.message : String(primary);
    var cleanup = cause instanceof ArtifactReader_js_1.ArtifactReaderFailure ? cause.cleanup : undefined;
    if (primary instanceof analysisErrorBase_js_1.AnalysisError) {
        if (cleanup === undefined)
            return primary;
        var failure = new providerCleanupError_js_1.ProviderCleanupError("ghidra", cleanup.resources, {
            reason: cleanup.reason,
        }, { cause: cause });
        (0, ArtifactFileOperation_js_1.bindArtifactFileCleanup)(cause, failure);
        return (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(primary, failure, operation).bindCleanupDependencies(__spreadArray(__spreadArray([], (primary.cleanupIncomplete ? [primary] : []), true), [
            failure,
        ], false));
    }
    var error = cause instanceof ArtifactReader_js_1.ArtifactReaderFailure && cause.reason === "cancelled"
        ? new analysisErrorCore_js_1.AnalysisCancelledError(operation, {
            cause: (0, ArtifactFileOperation_js_1.artifactFileCancellationCause)(cause),
            cleanup: cleanup,
            diagnostics: diagnostics,
        })
        : new providerAdapterError_js_1.ProviderAdapterError("ghidra", operation, {
            cause: cause,
            cleanup: cleanup,
            diagnostics: __assign(__assign(__assign(__assign({}, diagnostics), (primary instanceof Error &&
                "code" in primary &&
                typeof primary.code === "string"
                ? { system_code: primary.code }
                : {})), (primary instanceof Error &&
                "syscall" in primary &&
                typeof primary.syscall === "string"
                ? { syscall: primary.syscall }
                : {})), { reason: reason }),
            userMessage: reason,
        });
    (0, ArtifactFileOperation_js_1.bindArtifactFileCleanup)(cause, error);
    return error;
};
exports.ghidraFileFailure = ghidraFileFailure;
