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
exports.readStableArtifact = void 0;
var node_crypto_1 = require("node:crypto");
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var ArtifactReader_js_1 = require("./ArtifactReader.js");
var ArtifactFileOperation_js_1 = require("./ArtifactFileOperation.js");
var FILE_SYSTEM = {
    lstat: function (path) { return (0, promises_1.lstat)(path, { bigint: true }); },
    open: promises_1.open,
};
var afterValidation = function (path, stage, read) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, read()];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                cause_1 = _a.sent();
                if (cause_1 instanceof Error &&
                    "code" in cause_1 &&
                    ["ENOENT", "ENOTDIR", "ELOOP"].includes(String(cause_1.code)))
                    throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Artifact changed ".concat(stage, ": ").concat(path), { cause: cause_1 });
                throw cause_1;
            case 3: return [2 /*return*/];
        }
    });
}); };
/** Read one bounded regular file and reject replacement or in-place changes. */
var readStableArtifact = function (path_1, maximumBytes_1, signal_1) {
    var args_1 = [];
    for (var _i = 3; _i < arguments.length; _i++) {
        args_1[_i - 3] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([path_1, maximumBytes_1, signal_1], args_1, true), void 0, function (path, maximumBytes, signal, fileSystem, resourceScope) {
        var before, file;
        if (fileSystem === void 0) { fileSystem = FILE_SYSTEM; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                    return [4 /*yield*/, fileSystem.lstat(path)];
                case 1:
                    before = _a.sent();
                    if (!before.isFile() || before.isSymbolicLink())
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("path", "Expected a regular file without a symlink: ".concat(path));
                    if (before.size > BigInt(maximumBytes))
                        throw new ArtifactReader_js_1.ArtifactReaderFailure("limit", "Selected artifact exceeds ".concat(String(maximumBytes), " bytes: ").concat(path), { boundary: "file-size" });
                    return [4 /*yield*/, afterValidation(path, "before open", function () {
                            return fileSystem.open(path, node_fs_1.constants.O_RDONLY | node_fs_1.constants.O_NOFOLLOW | node_fs_1.constants.O_NONBLOCK);
                        })];
                case 2:
                    file = _a.sent();
                    return [2 /*return*/, (0, ArtifactFileOperation_js_1.withArtifactFileHandle)(path, file, resourceScope, signal, function (file) { return __awaiter(void 0, void 0, void 0, function () {
                            var initial, chunks, count, _a, _b, _c, chunk, value, bytes_1, e_1_1, after, current, bytes;
                            var _d, e_1, _e, _f;
                            return __generator(this, function (_g) {
                                switch (_g.label) {
                                    case 0: return [4 /*yield*/, file.stat({ bigint: true })];
                                    case 1:
                                        initial = _g.sent();
                                        if (!initial.isFile() ||
                                            initial.dev !== before.dev ||
                                            initial.ino !== before.ino)
                                            throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Artifact changed before open: ".concat(path));
                                        chunks = [];
                                        count = 0;
                                        _g.label = 2;
                                    case 2:
                                        _g.trys.push([2, 7, 8, 13]);
                                        _a = true, _b = __asyncValues(file.createReadStream({
                                            autoClose: false,
                                            highWaterMark: 65536,
                                        }));
                                        _g.label = 3;
                                    case 3: return [4 /*yield*/, _b.next()];
                                    case 4:
                                        if (!(_c = _g.sent(), _d = _c.done, !_d)) return [3 /*break*/, 6];
                                        _f = _c.value;
                                        _a = false;
                                        chunk = _f;
                                        (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                                        value = chunk;
                                        if (!Buffer.isBuffer(value))
                                            throw new ArtifactReader_js_1.ArtifactReaderFailure("format", "Artifact stream did not return bytes: ".concat(path));
                                        bytes_1 = value;
                                        count += bytes_1.length;
                                        if (count > maximumBytes)
                                            throw new ArtifactReader_js_1.ArtifactReaderFailure("limit", "Selected artifact grew beyond its byte limit: ".concat(path), { boundary: "file-size" });
                                        chunks.push(bytes_1);
                                        _g.label = 5;
                                    case 5:
                                        _a = true;
                                        return [3 /*break*/, 3];
                                    case 6: return [3 /*break*/, 13];
                                    case 7:
                                        e_1_1 = _g.sent();
                                        e_1 = { error: e_1_1 };
                                        return [3 /*break*/, 13];
                                    case 8:
                                        _g.trys.push([8, , 11, 12]);
                                        if (!(!_a && !_d && (_e = _b.return))) return [3 /*break*/, 10];
                                        return [4 /*yield*/, _e.call(_b)];
                                    case 9:
                                        _g.sent();
                                        _g.label = 10;
                                    case 10: return [3 /*break*/, 12];
                                    case 11:
                                        if (e_1) throw e_1.error;
                                        return [7 /*endfinally*/];
                                    case 12: return [7 /*endfinally*/];
                                    case 13: return [4 /*yield*/, file.stat({ bigint: true })];
                                    case 14:
                                        after = _g.sent();
                                        return [4 /*yield*/, afterValidation(path, "during read", function () {
                                                return fileSystem.lstat(path);
                                            })];
                                    case 15:
                                        current = _g.sent();
                                        if ([after, current].some(function (stat) {
                                            return !stat.isFile() ||
                                                stat.dev !== initial.dev ||
                                                stat.ino !== initial.ino ||
                                                stat.size !== initial.size ||
                                                stat.mtimeNs !== initial.mtimeNs ||
                                                stat.ctimeNs !== initial.ctimeNs;
                                        }) ||
                                            BigInt(count) !== initial.size)
                                            throw new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "Artifact changed during read: ".concat(path));
                                        (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(signal);
                                        bytes = Buffer.concat(chunks, count);
                                        return [2 /*return*/, {
                                                bytes: bytes,
                                                sha256: (0, node_crypto_1.createHash)("sha256").update(bytes).digest("hex"),
                                            }];
                                }
                            });
                        }); })];
            }
        });
    });
};
exports.readStableArtifact = readStableArtifact;
