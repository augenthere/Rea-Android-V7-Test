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
Object.defineProperty(exports, "__esModule", { value: true });
exports.snapshotAndroidEngine = exports.snapshotAndroidTarget = void 0;
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var node_stream_1 = require("node:stream");
var promises_2 = require("node:stream/promises");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
/** Bind decompiler input to the admitted artifact, even if the original changes. */
var snapshotAndroidTarget = function (path, sha256, root, operation, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var snapshot, cause_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                snapshot = (0, node_path_1.join)(root, "target.apk");
                _a.label = 1;
            case 1:
                _a.trys.push([1, 4, , 5]);
                return [4 /*yield*/, copyAndroidSnapshot(path, snapshot, sha256, signal)];
            case 2:
                _a.sent();
                (0, RegularFile_js_1.assertRegularFileActive)(signal);
                return [4 /*yield*/, (0, promises_1.chmod)(snapshot, 256)];
            case 3:
                _a.sent();
                return [2 /*return*/, snapshot];
            case 4:
                cause_1 = _a.sent();
                if (!(cause_1 instanceof AndroidSnapshotChangedError))
                    throw cause_1;
                throw new analysisErrorCore_js_1.AnalysisInputError(operation, { cause: cause_1 }, [
                    {
                        path: ["path"],
                        reason: "invalid_value",
                        message: "APK bytes changed after admission at ".concat(path, "; retry against a stable file."),
                    },
                ]);
            case 5: return [2 /*return*/];
        }
    });
}); };
exports.snapshotAndroidTarget = snapshotAndroidTarget;
/** Fingerprint the actual immutable engine bytes executed for this observation. */
var snapshotAndroidEngine = function (source, sha256, root, operation, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var path, observed, cause_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                path = (0, node_path_1.join)(root, "engine.jar");
                _a.label = 1;
            case 1:
                _a.trys.push([1, 4, , 5]);
                return [4 /*yield*/, copyAndroidSnapshot(source, path, sha256, signal)];
            case 2:
                observed = _a.sent();
                (0, RegularFile_js_1.assertRegularFileActive)(signal);
                return [4 /*yield*/, (0, promises_1.chmod)(path, 256)];
            case 3:
                _a.sent();
                return [2 /*return*/, { path: path, sha256: observed }];
            case 4:
                cause_2 = _a.sent();
                if (!(cause_2 instanceof AndroidSnapshotChangedError))
                    throw cause_2;
                throw new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("jadx", operation, "REA_JADX_MCP_JAR bytes changed during admission at ".concat(source, "; retry with a stable engine file."), { cause: cause_2 });
            case 5: return [2 /*return*/];
        }
    });
}); };
exports.snapshotAndroidEngine = snapshotAndroidEngine;
var copyAndroidSnapshot = function (sourcePath, snapshotPath, expectedSha256, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var source, destination, inputStream, outputStream, removeSnapshot, copiedBytes, hash, initial_1, digest, observedSha256, cause_3;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                (0, RegularFile_js_1.assertRegularFileActive)(signal);
                return [4 /*yield*/, (0, RegularFile_js_1.openRegularFile)(sourcePath, {
                        symlinks: "follow",
                        signal: signal,
                    })];
            case 1:
                source = _a.sent();
                removeSnapshot = false;
                copiedBytes = 0;
                hash = (0, node_crypto_1.createHash)("sha256");
                _a.label = 2;
            case 2:
                _a.trys.push([2, , 10, 17]);
                return [4 /*yield*/, source.stat()];
            case 3:
                initial_1 = _a.sent();
                (0, RegularFile_js_1.assertRegularFileActive)(signal);
                digest = new node_stream_1.Transform({
                    transform: function (chunk, _encoding, callback) {
                        copiedBytes += chunk.length;
                        if (copiedBytes > initial_1.size) {
                            callback(new AndroidSnapshotChangedError("Android input grew while being copied: ".concat(sourcePath)));
                            return;
                        }
                        hash.update(chunk);
                        callback(null, chunk);
                    },
                });
                _a.label = 4;
            case 4:
                _a.trys.push([4, 8, , 9]);
                return [4 /*yield*/, (0, promises_1.open)(snapshotPath, "wx", 384)];
            case 5:
                destination = _a.sent();
                (0, RegularFile_js_1.assertRegularFileActive)(signal);
                inputStream = source.createReadStream({
                    start: 0,
                    end: initial_1.size,
                    autoClose: false,
                });
                outputStream = destination.createWriteStream({ autoClose: false });
                return [4 /*yield*/, (0, promises_2.pipeline)(inputStream, digest, outputStream, { signal: signal })];
            case 6:
                _a.sent();
                (0, RegularFile_js_1.assertRegularFileActive)(signal);
                return [4 /*yield*/, verifySourceState(source, sourcePath, initial_1, copiedBytes)];
            case 7:
                _a.sent();
                observedSha256 = hash.digest("hex");
                if (observedSha256 !== expectedSha256)
                    throw new AndroidSnapshotChangedError("Android snapshot digest mismatch for ".concat(sourcePath));
                return [2 /*return*/, observedSha256];
            case 8:
                cause_3 = _a.sent();
                removeSnapshot = destination !== undefined;
                throw cause_3;
            case 9: return [3 /*break*/, 17];
            case 10:
                // Non-auto-closing streams retain a reference to their FileHandle even
                // after pipeline completion. Release those references before awaiting
                // descriptor closure, after the admitted source state has been verified.
                inputStream === null || inputStream === void 0 ? void 0 : inputStream.destroy();
                outputStream === null || outputStream === void 0 ? void 0 : outputStream.destroy();
                _a.label = 11;
            case 11:
                _a.trys.push([11, , 13, 16]);
                return [4 /*yield*/, Promise.all([source.close(), destination === null || destination === void 0 ? void 0 : destination.close()])];
            case 12:
                _a.sent();
                return [3 /*break*/, 16];
            case 13:
                if (!removeSnapshot) return [3 /*break*/, 15];
                return [4 /*yield*/, (0, promises_1.rm)(snapshotPath, { force: true }).catch(function () { return undefined; })];
            case 14:
                _a.sent();
                _a.label = 15;
            case 15: return [7 /*endfinally*/];
            case 16: return [7 /*endfinally*/];
            case 17: return [2 /*return*/];
        }
    });
}); };
var verifySourceState = function (handle, path, initial, observedBytes) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, opened, currentPath;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0: return [4 /*yield*/, Promise.all([handle.stat(), (0, promises_1.stat)(path)])];
            case 1:
                _a = _b.sent(), opened = _a[0], currentPath = _a[1];
                if (observedBytes !== initial.size ||
                    !(0, RegularFile_js_1.sameRegularFileState)(initial, opened) ||
                    !(0, RegularFile_js_1.sameRegularFileState)(initial, currentPath))
                    throw new AndroidSnapshotChangedError("Android input changed while being read: ".concat(path));
                return [2 /*return*/];
        }
    });
}); };
var AndroidSnapshotChangedError = /** @class */ (function (_super) {
    __extends(AndroidSnapshotChangedError, _super);
    function AndroidSnapshotChangedError(message, options) {
        return _super.call(this, message, options) || this;
    }
    return AndroidSnapshotChangedError;
}(Error));
