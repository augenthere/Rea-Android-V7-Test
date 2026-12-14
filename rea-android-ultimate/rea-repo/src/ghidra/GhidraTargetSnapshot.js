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
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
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
exports.createGhidraTargetSnapshot = void 0;
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var ArtifactFileOperation_js_1 = require("../artifacts/ArtifactFileOperation.js");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var readArtifactFileChunks_js_1 = require("../artifacts/readArtifactFileChunks.js");
var RegularFile_js_1 = require("../filesystem/RegularFile.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var WindowsPrivateRuntime_js_1 = require("../windows/WindowsPrivateRuntime.js");
/** Copy one target and require its bytes to match the parsed target identity. */
var createGhidraTargetSnapshot = function (sourcePath_1, runtimeRoot_1, expectedSha256_1) {
    var args_1 = [];
    for (var _i = 3; _i < arguments.length; _i++) {
        args_1[_i - 3] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([sourcePath_1, runtimeRoot_1, expectedSha256_1], args_1, true), void 0, function (sourcePath, runtimeRoot, expectedSha256, options) {
        var suffix, snapshotPath, observed, resources, cause_1;
        var _a, _b;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    if (!/^[a-f0-9]{64}$/u.test(expectedSha256))
                        throw new TypeError("Ghidra target SHA-256 commitment is invalid");
                    suffix = safeExtension(sourcePath);
                    snapshotPath = (0, node_path_1.join)(runtimeRoot, "target-".concat(expectedSha256.slice(0, 12)).concat(suffix));
                    if (!(((_a = options.platform) !== null && _a !== void 0 ? _a : process.platform) === "win32")) return [3 /*break*/, 2];
                    return [4 /*yield*/, (0, WindowsPrivateRuntime_js_1.windowsPrivateRuntime)(runtimeRoot)
                            .snapshot(sourcePath, "target-".concat(expectedSha256.slice(0, 12)).concat(suffix), options.signal)
                            .catch(function (cause) {
                            if (cause instanceof WindowsPrivateRuntime_js_1.WindowsSnapshotCancelledError)
                                throw new ArtifactReader_js_1.ArtifactReaderFailure("cancelled", cause.message, {
                                    cause: cause,
                                    cancellation: { reason: cause.reason },
                                });
                            throw cause;
                        })];
                case 1:
                    observed = _c.sent();
                    if (observed.sha256 !== expectedSha256)
                        throw new analysisErrorCore_js_1.AnalysisArtifactChangedError("open_binary", sourcePath, "Ghidra target snapshot digest mismatch: expected ".concat(expectedSha256, ", observed ").concat(observed.sha256));
                    return [2 /*return*/, {
                            path: snapshotPath,
                            sha256: observed.sha256,
                            admission: { source: observed.source, snapshot: observed.snapshot },
                        }];
                case 2:
                    resources = (_b = options.resourceScope) !== null && _b !== void 0 ? _b : new ArtifactResourceScope_js_1.ArtifactResourceScope();
                    _c.label = 3;
                case 3:
                    _c.trys.push([3, 5, , 6]);
                    return [4 /*yield*/, resources.run(function () {
                            return (0, ArtifactFileOperation_js_1.withArtifactRegularFile)(sourcePath, resources, options.signal, function (source) { return __awaiter(void 0, void 0, void 0, function () {
                                var initial, _a, _b;
                                return __generator(this, function (_c) {
                                    switch (_c.label) {
                                        case 0: return [4 /*yield*/, source.stat({ bigint: true })];
                                        case 1:
                                            initial = _c.sent();
                                            (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(options.signal);
                                            _a = ArtifactFileOperation_js_1.withArtifactFileHandle;
                                            _b = [snapshotPath];
                                            return [4 /*yield*/, (0, promises_1.open)(snapshotPath, "wx", 384)];
                                        case 2: return [4 /*yield*/, _a.apply(void 0, _b.concat([_c.sent(), resources,
                                                options.signal,
                                                function (destination) { return __awaiter(void 0, void 0, void 0, function () {
                                                    var hash, input, _a, input_1, input_1_1, chunk, e_1_1, coverage, observed, after;
                                                    var _b, e_1, _c, _d;
                                                    return __generator(this, function (_e) {
                                                        switch (_e.label) {
                                                            case 0: return [4 /*yield*/, destination.chmod(384)];
                                                            case 1:
                                                                _e.sent();
                                                                hash = (0, node_crypto_1.createHash)("sha256");
                                                                input = (0, readArtifactFileChunks_js_1.readArtifactFileChunks)(source, {
                                                                    end: initial.size,
                                                                    signal: options.signal,
                                                                });
                                                                _e.label = 2;
                                                            case 2:
                                                                _e.trys.push([2, 8, 9, 14]);
                                                                _a = true, input_1 = __asyncValues(input);
                                                                _e.label = 3;
                                                            case 3: return [4 /*yield*/, input_1.next()];
                                                            case 4:
                                                                if (!(input_1_1 = _e.sent(), _b = input_1_1.done, !_b)) return [3 /*break*/, 7];
                                                                _d = input_1_1.value;
                                                                _a = false;
                                                                chunk = _d;
                                                                (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(options.signal);
                                                                // writeFile completes the entire supplied chunk at the current
                                                                // descriptor offset. Only this owner closes either descriptor.
                                                                return [4 /*yield*/, destination.writeFile(chunk)];
                                                            case 5:
                                                                // writeFile completes the entire supplied chunk at the current
                                                                // descriptor offset. Only this owner closes either descriptor.
                                                                _e.sent();
                                                                hash.update(chunk);
                                                                (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(options.signal);
                                                                _e.label = 6;
                                                            case 6:
                                                                _a = true;
                                                                return [3 /*break*/, 3];
                                                            case 7: return [3 /*break*/, 14];
                                                            case 8:
                                                                e_1_1 = _e.sent();
                                                                e_1 = { error: e_1_1 };
                                                                return [3 /*break*/, 14];
                                                            case 9:
                                                                _e.trys.push([9, , 12, 13]);
                                                                if (!(!_a && !_b && (_c = input_1.return))) return [3 /*break*/, 11];
                                                                return [4 /*yield*/, _c.call(input_1)];
                                                            case 10:
                                                                _e.sent();
                                                                _e.label = 11;
                                                            case 11: return [3 /*break*/, 13];
                                                            case 12:
                                                                if (e_1) throw e_1.error;
                                                                return [7 /*endfinally*/];
                                                            case 13: return [7 /*endfinally*/];
                                                            case 14:
                                                                coverage = input.readCoverage();
                                                                observed = hash.digest("hex");
                                                                return [4 /*yield*/, source.stat({ bigint: true })];
                                                            case 15:
                                                                after = _e.sent();
                                                                if (coverage.kind !== "complete" ||
                                                                    coverage.bytes !== initial.size ||
                                                                    !(0, RegularFile_js_1.sameRegularFileState)(initial, after) ||
                                                                    observed !== expectedSha256)
                                                                    throw new analysisErrorCore_js_1.AnalysisArtifactChangedError("open_binary", sourcePath, "Ghidra target snapshot digest or source identity changed: expected ".concat(expectedSha256, ", observed ").concat(observed));
                                                                (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(options.signal);
                                                                return [2 /*return*/, { path: snapshotPath, sha256: observed }];
                                                        }
                                                    });
                                                }); }]))];
                                        case 3: return [2 /*return*/, _c.sent()];
                                    }
                                });
                            }); }, "follow");
                        })];
                case 4: return [2 /*return*/, _c.sent()];
                case 5:
                    cause_1 = _c.sent();
                    // The private runtime owns partial snapshot entries. Its owner removes the
                    // tree after every retained descriptor settles; do not unlink a raw name.
                    throw (0, ArtifactFileOperation_js_1.mapArtifactFileFailure)(cause_1, classifySnapshotFailure);
                case 6: return [2 /*return*/];
            }
        });
    });
};
exports.createGhidraTargetSnapshot = createGhidraTargetSnapshot;
var classifySnapshotFailure = function (cause) {
    if (cause instanceof RegularFile_js_1.NonRegularFileReadError)
        return new analysisErrorCore_js_1.AnalysisArtifactChangedError("open_binary", cause.path, "The selected Ghidra source is no longer a regular file", { cause: cause });
    if (!(cause instanceof Error) || !("code" in cause))
        return cause;
    var path = "path" in cause && typeof cause.path === "string"
        ? cause.path
        : "Ghidra snapshot file";
    if (cause.code === "EACCES" || cause.code === "EPERM")
        return new analysisErrorCore_js_1.AnalysisAccessDeniedError("open_binary", path, cause.code, {
            cause: cause,
        });
    if (cause.code === "ENOENT" ||
        cause.code === "ENOTDIR" ||
        cause.code === "ELOOP")
        return new analysisErrorCore_js_1.AnalysisArtifactChangedError("open_binary", path, "The selected Ghidra file could not be opened (".concat(cause.code, ")"), { cause: cause });
    return cause;
};
var safeExtension = function (path) {
    var extension = (0, node_path_1.extname)(path);
    return /^\.[A-Za-z0-9]{1,12}$/u.test(extension) ? extension : ".bin";
};
