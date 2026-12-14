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
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
};
var _DylibFileAccess_instances, _DylibFileAccess_read;
Object.defineProperty(exports, "__esModule", { value: true });
exports.classifyDylibReadFailure = exports.DylibFileAccess = void 0;
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var RegularFile_js_1 = require("../../filesystem/RegularFile.js");
var ArtifactReader_js_1 = require("../ArtifactReader.js");
var ArtifactFileOperation_js_1 = require("../ArtifactFileOperation.js");
var readArtifactFileChunks_js_1 = require("../readArtifactFileChunks.js");
var MachoLoadCommandReader_js_1 = require("./MachoLoadCommandReader.js");
/** One owner for dyld descriptor admission, physical identity and finalization. */
var DylibFileAccess = /** @class */ (function () {
    function DylibFileAccess(resources, root, signal) {
        _DylibFileAccess_instances.add(this);
        this.resources = resources;
        this.root = root;
        this.signal = signal;
    }
    DylibFileAccess.prototype.startsWithMachoMagic = function (entry) {
        var _this = this;
        return __classPrivateFieldGet(this, _DylibFileAccess_instances, "m", _DylibFileAccess_read).call(this, entry.adapterKey, function (file, initial) { return __awaiter(_this, void 0, void 0, function () {
            var bytes, bytesRead;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!(0, ArtifactReader_js_1.sameArtifactSourceIdentity)(entry.sourceIdentity, initial))
                            throw changed(entry.adapterKey);
                        bytes = new Uint8Array(4);
                        return [4 /*yield*/, file.read(bytes, 0, bytes.length, 0)];
                    case 1:
                        bytesRead = (_a.sent()).bytesRead;
                        return [2 /*return*/, (0, MachoLoadCommandReader_js_1.hasMachoMagic)(bytes.subarray(0, bytesRead))];
                }
            });
        }); });
    };
    DylibFileAccess.prototype.image = function (path) {
        var _this = this;
        return __classPrivateFieldGet(this, _DylibFileAccess_instances, "m", _DylibFileAccess_read).call(this, path, function (file, identity) { return __awaiter(_this, void 0, void 0, function () {
            var size, facts;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        size = Number(identity.size);
                        if (!Number.isSafeInteger(size))
                            throw new ArtifactReader_js_1.ArtifactReaderFailure("limit", "Mach-O file extent is not safely addressable: ".concat(path));
                        return [4 /*yield*/, (0, MachoLoadCommandReader_js_1.readMachoImage)(function (offset, length) { return __awaiter(_this, void 0, void 0, function () {
                                var bytes, bytesRead;
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0:
                                            (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(this.signal);
                                            bytes = new Uint8Array(Math.max(0, Math.min(length, size - offset)));
                                            return [4 /*yield*/, file.read(bytes, 0, bytes.length, offset)];
                                        case 1:
                                            bytesRead = (_a.sent()).bytesRead;
                                            (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(this.signal);
                                            return [2 /*return*/, bytes.subarray(0, bytesRead)];
                                    }
                                });
                            }); }, size)];
                    case 1:
                        facts = _a.sent();
                        return [2 /*return*/, { facts: facts, identity: identity }];
                }
            });
        }); });
    };
    DylibFileAccess.prototype.sha256 = function (path, expected) {
        var _this = this;
        return __classPrivateFieldGet(this, _DylibFileAccess_instances, "m", _DylibFileAccess_read).call(this, path, function (file, initial) { return __awaiter(_this, void 0, void 0, function () {
            var hash, source, _a, source_1, source_1_1, chunk, e_1_1, coverage;
            var _b, e_1, _c, _d;
            return __generator(this, function (_e) {
                switch (_e.label) {
                    case 0:
                        if (expected !== undefined && !(0, RegularFile_js_1.sameRegularFileState)(expected, initial))
                            throw changed(path);
                        hash = (0, node_crypto_1.createHash)("sha256");
                        source = (0, readArtifactFileChunks_js_1.readArtifactFileChunks)(file, {
                            end: initial.size,
                            signal: this.signal,
                        });
                        _e.label = 1;
                    case 1:
                        _e.trys.push([1, 6, 7, 12]);
                        _a = true, source_1 = __asyncValues(source);
                        _e.label = 2;
                    case 2: return [4 /*yield*/, source_1.next()];
                    case 3:
                        if (!(source_1_1 = _e.sent(), _b = source_1_1.done, !_b)) return [3 /*break*/, 5];
                        _d = source_1_1.value;
                        _a = false;
                        chunk = _d;
                        hash.update(chunk);
                        _e.label = 4;
                    case 4:
                        _a = true;
                        return [3 /*break*/, 2];
                    case 5: return [3 /*break*/, 12];
                    case 6:
                        e_1_1 = _e.sent();
                        e_1 = { error: e_1_1 };
                        return [3 /*break*/, 12];
                    case 7:
                        _e.trys.push([7, , 10, 11]);
                        if (!(!_a && !_b && (_c = source_1.return))) return [3 /*break*/, 9];
                        return [4 /*yield*/, _c.call(source_1)];
                    case 8:
                        _e.sent();
                        _e.label = 9;
                    case 9: return [3 /*break*/, 11];
                    case 10:
                        if (e_1) throw e_1.error;
                        return [7 /*endfinally*/];
                    case 11: return [7 /*endfinally*/];
                    case 12:
                        coverage = source.readCoverage();
                        if (coverage.kind !== "complete" || coverage.bytes !== initial.size)
                            throw changed(path);
                        return [2 /*return*/, hash.digest("hex")];
                }
            });
        }); });
    };
    return DylibFileAccess;
}());
exports.DylibFileAccess = DylibFileAccess;
_DylibFileAccess_instances = new WeakSet(), _DylibFileAccess_read = function _DylibFileAccess_read(path, operation) {
    return __awaiter(this, void 0, void 0, function () {
        var cause_1;
        var _this = this;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, (0, ArtifactFileOperation_js_1.withArtifactRegularFile)(path, this.resources, this.signal, function (file) { return __awaiter(_this, void 0, void 0, function () {
                            var initial, result, opened, named;
                            return __generator(this, function (_a) {
                                switch (_a.label) {
                                    case 0: return [4 /*yield*/, file.stat({ bigint: true })];
                                    case 1:
                                        initial = _a.sent();
                                        (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(this.signal);
                                        return [4 /*yield*/, operation(file, initial)];
                                    case 2:
                                        result = _a.sent();
                                        return [4 /*yield*/, file.stat({ bigint: true })];
                                    case 3:
                                        opened = _a.sent();
                                        return [4 /*yield*/, (0, promises_1.lstat)(path, { bigint: true })];
                                    case 4:
                                        named = _a.sent();
                                        if (!(0, RegularFile_js_1.sameRegularFileState)(initial, opened) ||
                                            !(0, RegularFile_js_1.sameRegularFileState)(initial, named))
                                            throw changed(path);
                                        (0, ArtifactFileOperation_js_1.assertArtifactReadActive)(this.signal);
                                        return [2 /*return*/, result];
                                }
                            });
                        }); })];
                case 1: return [2 /*return*/, _a.sent()];
                case 2:
                    cause_1 = _a.sent();
                    throw (0, exports.classifyDylibReadFailure)(this.root, cause_1);
                case 3: return [2 /*return*/];
            }
        });
    });
};
/** Normalize dyld admission and permission facts inside their physical outcome. */
var classifyDylibReadFailure = function (root, cause) {
    return (0, ArtifactFileOperation_js_1.mapArtifactFileFailure)(cause, function (primary) {
        if (primary instanceof RegularFile_js_1.NonRegularFileReadError)
            return new ArtifactReader_js_1.ArtifactReaderFailure("format", "Dyld input is not a regular file: ".concat(primary.path), { cause: primary });
        if (primary instanceof Error &&
            "code" in primary &&
            (primary.code === "EACCES" || primary.code === "EPERM")) {
            var path = "path" in primary && typeof primary.path === "string"
                ? primary.path
                : undefined;
            var display = path === undefined
                ? "a file in the analyzed root"
                : deniedDisplayPath(root, path);
            return new ArtifactReader_js_1.ArtifactReaderFailure("unavailable", "Permission denied (".concat(primary.code, ") reading ").concat(display), { cause: primary });
        }
        return primary;
    });
};
exports.classifyDylibReadFailure = classifyDylibReadFailure;
var deniedDisplayPath = function (root, path) {
    var inside = (0, node_path_1.relative)(root, path);
    var outside = (0, node_path_1.isAbsolute)(inside) || inside === ".." || inside.startsWith("..".concat(node_path_1.sep));
    return inside === "" || outside ? path : inside;
};
var changed = function (path) {
    return new ArtifactReader_js_1.ArtifactReaderFailure("integrity", "".concat(path, " changed while its dyld load commands were traced"));
};
