"use strict";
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
exports.hashStableRootArtifactHandle = exports.hashStableRootArtifact = exports.openRootArtifact = void 0;
var OwnedRegularFile_js_1 = require("../../filesystem/OwnedRegularFile.js");
var promises_1 = require("node:fs/promises");
var readArtifactFileChunks_js_1 = require("../readArtifactFileChunks.js");
var OwnedFileHandle_js_1 = require("../../filesystem/OwnedFileHandle.js");
var ArtifactReader_js_1 = require("../ArtifactReader.js");
var RegularFile_js_1 = require("../../filesystem/RegularFile.js");
var ArtifactHash_js_1 = require("../ArtifactHash.js");
/** Admit a root descriptor without losing ownership when validation cleanup fails. */
var openRootArtifact = function (path, resourceScope, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, cause_1, primary, cancellation, failure, resource, cleanup;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 2, , 5]);
                _a = OwnedFileHandle_js_1.OwnedFileHandle.bind;
                return [4 /*yield*/, (0, RegularFile_js_1.openRegularFile)(path, { symlinks: "reject", signal: signal })];
            case 1: return [2 /*return*/, new (_a.apply(OwnedFileHandle_js_1.OwnedFileHandle, [void 0, _b.sent()]))()];
            case 2:
                cause_1 = _b.sent();
                primary = cause_1 instanceof RegularFile_js_1.RegularFileAdmissionFailure ? cause_1.cause : cause_1;
                cancellation = (0, OwnedRegularFile_js_1.regularFileCancellation)(primary);
                failure = cancellation !== undefined
                    ? new ArtifactReader_js_1.ArtifactReaderFailure("cancelled", "Artifact admission cancelled", { cause: cancellation.reason })
                    : primary instanceof RegularFile_js_1.NonRegularFileReadError
                        ? new ArtifactReader_js_1.ArtifactReaderFailure("format", "Artifact root is not a regular file: ".concat(path), { cause: primary })
                        : primary;
                if (!(cause_1 instanceof RegularFile_js_1.RegularFileAdmissionFailure)) return [3 /*break*/, 4];
                resource = "root artifact descriptor for ".concat(path);
                return [4 /*yield*/, resourceScope.release({
                        kind: "file-handle",
                        resource: resource,
                        handle: cause_1.owner,
                    })];
            case 3:
                cleanup = _b.sent();
                if (cleanup.kind === "failed")
                    throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(failure, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cleanup.cause, resource));
                _b.label = 4;
            case 4: throw failure;
            case 5: return [2 /*return*/];
        }
    });
}); };
exports.openRootArtifact = openRootArtifact;
/** Hash one stable regular root file from the same descriptor that was checked. */
var hashStableRootArtifact = function (path, resourceScope, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var owner, handle, outcome, initial, cause_2, resource, cleanup;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0: return [4 /*yield*/, (0, exports.openRootArtifact)(path, resourceScope, signal)];
            case 1:
                owner = _b.sent();
                handle = owner.handle;
                _b.label = 2;
            case 2:
                _b.trys.push([2, 5, , 6]);
                return [4 /*yield*/, handle.stat()];
            case 3:
                initial = _b.sent();
                _a = {
                    kind: "completed"
                };
                return [4 /*yield*/, (0, exports.hashStableRootArtifactHandle)(path, handle, initial, signal)];
            case 4:
                outcome = (_a.value = _b.sent(),
                    _a);
                return [3 /*break*/, 6];
            case 5:
                cause_2 = _b.sent();
                outcome = { kind: "failed", cause: cause_2 };
                return [3 /*break*/, 6];
            case 6:
                resource = "root artifact descriptor for ".concat(path);
                return [4 /*yield*/, resourceScope.release({
                        kind: "file-handle",
                        resource: resource,
                        handle: owner,
                    })];
            case 7:
                cleanup = _b.sent();
                if (cleanup.kind === "failed")
                    throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(outcome.kind === "failed" ? outcome.cause : cleanup.cause, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cleanup.cause, resource));
                if (outcome.kind === "failed")
                    throw outcome.cause;
                return [2 /*return*/, outcome.value];
        }
    });
}); };
exports.hashStableRootArtifact = hashStableRootArtifact;
/** Hash and revalidate the same open descriptor used for root classification. */
var hashStableRootArtifactHandle = function (path, handle, initial, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var digest, _a, opened, currentPath;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0: return [4 /*yield*/, (0, ArtifactHash_js_1.hashReadable)(
                // Read at most the admitted extent plus one byte to detect growth without
                // following an actively appended file indefinitely.
                (0, readArtifactFileChunks_js_1.readArtifactFileChunks)(handle, { start: 0, end: initial.size, signal: signal }), signal)];
            case 1:
                digest = _b.sent();
                (0, ArtifactHash_js_1.abortIfNeeded)(signal);
                return [4 /*yield*/, Promise.all([handle.stat(), (0, promises_1.lstat)(path)])];
            case 2:
                _a = _b.sent(), opened = _a[0], currentPath = _a[1];
                if (!(0, RegularFile_js_1.sameRegularFileState)(initial, opened) ||
                    !(0, RegularFile_js_1.sameRegularFileState)(initial, currentPath) ||
                    digest.bytes !== initial.size)
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Root artifact changed during inventory: ".concat(path));
                (0, ArtifactHash_js_1.abortIfNeeded)(signal);
                return [2 /*return*/, digest];
        }
    });
}); };
exports.hashStableRootArtifactHandle = hashStableRootArtifactHandle;
