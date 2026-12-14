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
exports.snapshotAdbInput = exports.AdbInputSnapshotFailure = void 0;
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var OwnedFileHandle_js_1 = require("../filesystem/OwnedFileHandle.js");
/** Snapshot failure with the handles that remain owned for a later retry. */
var AdbInputSnapshotFailure = /** @class */ (function (_super) {
    __extends(AdbInputSnapshotFailure, _super);
    function AdbInputSnapshotFailure(operation, sourcePath, primaryCause, cleanupResources, cleanupCause) {
        var _this = _super.call(this, "ADB input snapshot failed for ".concat(sourcePath), {
            cause: primaryCause !== null && primaryCause !== void 0 ? primaryCause : cleanupCause,
        }) || this;
        _this.operation = operation;
        _this.sourcePath = sourcePath;
        _this.primaryCause = primaryCause;
        _this.cleanupResources = cleanupResources;
        _this.cleanupCause = cleanupCause;
        _this.name = "AdbInputSnapshotFailure";
        return _this;
    }
    return AdbInputSnapshotFailure;
}(Error));
exports.AdbInputSnapshotFailure = AdbInputSnapshotFailure;
/** Copy one caller file into a private root, hashing the bytes adb will consume. */
var snapshotAdbInput = function (sourcePath_1, root_1, resources_1, operation_1, signal_1) {
    var args_1 = [];
    for (var _i = 5; _i < arguments.length; _i++) {
        args_1[_i - 5] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([sourcePath_1, root_1, resources_1, operation_1, signal_1], args_1, true), void 0, function (sourcePath, root, resources, operation, signal, dependencies) {
        var source, destination, cleanupResources, cleanupCauses, snapshot, primaryCause, _a, destinationPath, _b, initial, hash, chunk, position, read, bytes, written, result, _c, opened, named, cause_1, _d, _e, _f, owner, resource, result;
        var _g, _h;
        if (dependencies === void 0) { dependencies = {}; }
        return __generator(this, function (_j) {
            switch (_j.label) {
                case 0:
                    cleanupResources = [];
                    cleanupCauses = [];
                    _j.label = 1;
                case 1:
                    _j.trys.push([1, 14, , 15]);
                    _a = OwnedFileHandle_js_1.OwnedFileHandle.bind;
                    return [4 /*yield*/, ((_g = dependencies.openSource) !== null && _g !== void 0 ? _g : RegularFile_js_1.openRegularFile)(sourcePath, {
                            symlinks: "follow",
                            signal: signal,
                        })];
                case 2:
                    source = new (_a.apply(OwnedFileHandle_js_1.OwnedFileHandle, [void 0, _j.sent()]))();
                    destinationPath = (0, node_path_1.join)(root.path, (0, node_path_1.basename)(sourcePath));
                    _b = OwnedFileHandle_js_1.OwnedFileHandle.bind;
                    return [4 /*yield*/, ((_h = dependencies.openDestination) !== null && _h !== void 0 ? _h : promises_1.open)(destinationPath, "wx", 384)];
                case 3:
                    destination = new (_b.apply(OwnedFileHandle_js_1.OwnedFileHandle, [void 0, _j.sent()]))();
                    return [4 /*yield*/, source.handle.stat()];
                case 4:
                    initial = _j.sent();
                    if (!Number.isSafeInteger(initial.size) || initial.size < 0)
                        throw new RangeError("Regular file size cannot be represented safely: ".concat(sourcePath));
                    hash = (0, node_crypto_1.createHash)("sha256");
                    chunk = Buffer.allocUnsafe(64 * 1024);
                    position = 0;
                    _j.label = 5;
                case 5:
                    if (!(position < initial.size)) return [3 /*break*/, 10];
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    return [4 /*yield*/, source.handle.read(chunk, 0, Math.min(chunk.length, initial.size - position), position)];
                case 6:
                    read = _j.sent();
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    if (read.bytesRead === 0)
                        throw new analysisErrorCore_js_1.AnalysisArtifactChangedError(operation, sourcePath, "the file ended before its admitted size was copied");
                    bytes = chunk.subarray(0, read.bytesRead);
                    written = 0;
                    _j.label = 7;
                case 7:
                    if (!(written < bytes.length)) return [3 /*break*/, 9];
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    return [4 /*yield*/, destination.handle.write(bytes, written, bytes.length - written, position + written)];
                case 8:
                    result = _j.sent();
                    if (result.bytesWritten === 0)
                        throw new Error("Private ADB input snapshot stopped accepting bytes");
                    written += result.bytesWritten;
                    return [3 /*break*/, 7];
                case 9:
                    hash.update(bytes);
                    position += read.bytesRead;
                    return [3 /*break*/, 5];
                case 10:
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    return [4 /*yield*/, Promise.all([
                            source.handle.stat(),
                            (0, promises_1.stat)(sourcePath),
                        ])];
                case 11:
                    _c = _j.sent(), opened = _c[0], named = _c[1];
                    signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                    if (!(0, RegularFile_js_1.sameRegularFileState)(initial, opened) ||
                        !(0, RegularFile_js_1.sameRegularFileState)(initial, named))
                        throw new analysisErrorCore_js_1.AnalysisArtifactChangedError(operation, sourcePath, "the file changed while its private snapshot was copied");
                    return [4 /*yield*/, destination.handle.sync()];
                case 12:
                    _j.sent();
                    return [4 /*yield*/, destination.handle.chmod(256)];
                case 13:
                    _j.sent();
                    snapshot = {
                        path: destinationPath,
                        bytes: position,
                        sha256: hash.digest("hex"),
                    };
                    return [3 /*break*/, 15];
                case 14:
                    cause_1 = _j.sent();
                    if (cause_1 instanceof RegularFile_js_1.RegularFileAdmissionFailure) {
                        source = cause_1.owner;
                        primaryCause = cause_1.cause;
                    }
                    else if (cause_1 instanceof analysisErrorBase_js_1.AnalysisError) {
                        primaryCause = cause_1;
                    }
                    else {
                        primaryCause =
                            (signal === null || signal === void 0 ? void 0 : signal.aborted) === true
                                ? new analysisErrorCore_js_1.AnalysisCancelledError(operation, { cause: cause_1 })
                                : cause_1;
                    }
                    return [3 /*break*/, 15];
                case 15:
                    _d = 0, _e = [
                        [source, "".concat(sourcePath, " (ADB snapshot source handle)")],
                        [
                            destination,
                            "".concat((0, node_path_1.join)(root.path, (0, node_path_1.basename)(sourcePath)), " (ADB snapshot handle)"),
                        ],
                    ];
                    _j.label = 16;
                case 16:
                    if (!(_d < _e.length)) return [3 /*break*/, 19];
                    _f = _e[_d], owner = _f[0], resource = _f[1];
                    if (owner === undefined)
                        return [3 /*break*/, 18];
                    return [4 /*yield*/, resources.release({
                            kind: "file-handle",
                            resource: resource,
                            handle: owner,
                        })];
                case 17:
                    result = _j.sent();
                    if (result.kind === "failed") {
                        cleanupResources.push(resource);
                        cleanupCauses.push(result.cause);
                    }
                    _j.label = 18;
                case 18:
                    _d++;
                    return [3 /*break*/, 16];
                case 19:
                    if (cleanupCauses.length > 0)
                        throw new AdbInputSnapshotFailure(operation, sourcePath, primaryCause, cleanupResources, new AggregateError(cleanupCauses, "ADB snapshot handles remain open"));
                    if (primaryCause instanceof analysisErrorBase_js_1.AnalysisError)
                        throw primaryCause;
                    if (primaryCause !== undefined)
                        throw new analysisErrorCore_js_1.AnalysisOutputError(operation, "The caller input could not be staged for adb: ".concat(sourcePath), { cause: primaryCause });
                    if (snapshot === undefined)
                        throw new Error("ADB input snapshot ended without a result");
                    return [2 /*return*/, snapshot];
            }
        });
    });
};
exports.snapshotAdbInput = snapshotAdbInput;
