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
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
};
var _IdaWorkspace_inputSha256;
Object.defineProperty(exports, "__esModule", { value: true });
exports.IdaWorkspace = exports.sameIdaHostPath = exports.idaFileDigest = void 0;
var node_crypto_1 = require("node:crypto");
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var node_os_1 = require("node:os");
var node_path_1 = require("node:path");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var PrivateRuntimeRoot_js_1 = require("../process/PrivateRuntimeRoot.js");
/** Read a file digest with bounded memory rather than retaining binary bytes. */
var idaFileDigest = function (path) { return __awaiter(void 0, void 0, void 0, function () {
    var hash, _a, _b, _c, chunk, e_1_1;
    var _d, e_1, _e, _f;
    return __generator(this, function (_g) {
        switch (_g.label) {
            case 0:
                hash = (0, node_crypto_1.createHash)("sha256");
                _g.label = 1;
            case 1:
                _g.trys.push([1, 6, 7, 12]);
                _a = true, _b = __asyncValues((0, node_fs_1.createReadStream)(path));
                _g.label = 2;
            case 2: return [4 /*yield*/, _b.next()];
            case 3:
                if (!(_c = _g.sent(), _d = _c.done, !_d)) return [3 /*break*/, 5];
                _f = _c.value;
                _a = false;
                chunk = _f;
                hash.update(chunk);
                _g.label = 4;
            case 4:
                _a = true;
                return [3 /*break*/, 2];
            case 5: return [3 /*break*/, 12];
            case 6:
                e_1_1 = _g.sent();
                e_1 = { error: e_1_1 };
                return [3 /*break*/, 12];
            case 7:
                _g.trys.push([7, , 10, 11]);
                if (!(!_a && !_d && (_e = _b.return))) return [3 /*break*/, 9];
                return [4 /*yield*/, _e.call(_b)];
            case 8:
                _g.sent();
                _g.label = 9;
            case 9: return [3 /*break*/, 11];
            case 10:
                if (e_1) throw e_1.error;
                return [7 /*endfinally*/];
            case 11: return [7 /*endfinally*/];
            case 12: return [2 /*return*/, hash.digest("hex")];
        }
    });
}); };
exports.idaFileDigest = idaFileDigest;
/** Compare host-local paths without confusing Windows paths with POSIX coordinates. */
var sameIdaHostPath = function (left, right) {
    return process.platform === "win32"
        ? (0, node_path_1.normalize)(left).toLowerCase() === (0, node_path_1.normalize)(right).toLowerCase()
        : (0, node_path_1.normalize)(left) === (0, node_path_1.normalize)(right);
};
exports.sameIdaHostPath = sameIdaHostPath;
/** Private input copy isolates upstream database and sidecar writes from the original. */
var IdaWorkspace = /** @class */ (function () {
    function IdaWorkspace(runtime, inputPath, target) {
        this.runtime = runtime;
        this.inputPath = inputPath;
        this.target = target;
        this.sessionId = "rea-".concat((0, node_crypto_1.randomUUID)());
        _IdaWorkspace_inputSha256.set(this, void 0);
    }
    Object.defineProperty(IdaWorkspace.prototype, "directory", {
        /** Filesystem root owned exclusively by this headless session. */
        get: function () {
            return this.runtime.path;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(IdaWorkspace.prototype, "inputSha256", {
        /** SHA-256 of the private input bytes copyInput admitted; undefined until prepared. */
        get: function () {
            return __classPrivateFieldGet(this, _IdaWorkspace_inputSha256, "f");
        },
        enumerable: false,
        configurable: true
    });
    /** Allocate a protected workspace so its owner can retain it before input preparation. */
    IdaWorkspace.allocate = function (target_1) {
        return __awaiter(this, arguments, void 0, function (target, root) {
            var runtime, _a, _b, inputPath;
            var _c;
            if (root === void 0) { root = (0, node_os_1.tmpdir)(); }
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        _b = (_a = PrivateRuntimeRoot_js_1.PrivateRuntimeRoot).create;
                        _c = {};
                        return [4 /*yield*/, (0, promises_1.realpath)((0, node_path_1.normalize)(root))];
                    case 1: return [4 /*yield*/, _b.apply(_a, [(_c.parent = _d.sent(),
                                _c.prefix = "rea-ida-",
                                _c)])];
                    case 2:
                        runtime = _d.sent();
                        inputPath = (0, node_path_1.join)(runtime.path, (0, node_path_1.basename)(target.path));
                        return [2 /*return*/, new IdaWorkspace(runtime, inputPath, target)];
                }
            });
        });
    };
    /**
     * Copy and verify admitted bytes after the session owns this workspace's
     * cleanup. Universal Mach-O containers are thinned to the selected slice so
     * the upstream engine analyzes the architecture admission reported; the
     * whole-source digest still anchors the copy against admission-time changes.
     */
    IdaWorkspace.prototype.copyInput = function () {
        return __awaiter(this, void 0, void 0, function () {
            var slice, source, input, sourceHash, inputHash, chunk, position, observed, bytes, start, end, admitted;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        slice = this.target.format === "mach-o-universal"
                            ? this.target.universalSlice
                            : undefined;
                        return [4 /*yield*/, (0, promises_1.open)(this.target.path, "r")];
                    case 1:
                        source = _a.sent();
                        _a.label = 2;
                    case 2:
                        _a.trys.push([2, , 14, 16]);
                        return [4 /*yield*/, (0, promises_1.open)(this.inputPath, "wx")];
                    case 3:
                        input = _a.sent();
                        _a.label = 4;
                    case 4:
                        _a.trys.push([4, , 11, 13]);
                        sourceHash = (0, node_crypto_1.createHash)("sha256");
                        inputHash = (0, node_crypto_1.createHash)("sha256");
                        chunk = Buffer.allocUnsafe(64 * 1024);
                        position = 0;
                        _a.label = 5;
                    case 5: return [4 /*yield*/, source.read(chunk, 0, chunk.length, position)];
                    case 6:
                        observed = _a.sent();
                        if (observed.bytesRead === 0)
                            return [3 /*break*/, 10];
                        bytes = chunk.subarray(0, observed.bytesRead);
                        sourceHash.update(bytes);
                        start = slice === undefined ? position : Math.max(position, slice.offset);
                        end = slice === undefined
                            ? position + bytes.length
                            : Math.min(position + bytes.length, slice.offset + slice.size);
                        if (!(end > start)) return [3 /*break*/, 8];
                        admitted = bytes.subarray(start - position, end - position);
                        inputHash.update(admitted);
                        return [4 /*yield*/, input.write(admitted)];
                    case 7:
                        _a.sent();
                        _a.label = 8;
                    case 8:
                        position += observed.bytesRead;
                        _a.label = 9;
                    case 9: return [3 /*break*/, 5];
                    case 10:
                        if (sourceHash.digest("hex") !== this.target.sha256)
                            throw new analysisErrorCore_js_1.AnalysisProtocolError("IDA target changed between admission and the private input copy; reopen the target.");
                        __classPrivateFieldSet(this, _IdaWorkspace_inputSha256, inputHash.digest("hex"), "f");
                        return [3 /*break*/, 13];
                    case 11: return [4 /*yield*/, input.close()];
                    case 12:
                        _a.sent();
                        return [7 /*endfinally*/];
                    case 13: return [3 /*break*/, 16];
                    case 14: return [4 /*yield*/, source.close()];
                    case 15:
                        _a.sent();
                        return [7 /*endfinally*/];
                    case 16: return [2 /*return*/];
                }
            });
        });
    };
    /** Delete only this object's privately allocated directory after worker cleanup. */
    IdaWorkspace.prototype.remove = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.runtime.close()];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    return IdaWorkspace;
}());
exports.IdaWorkspace = IdaWorkspace;
_IdaWorkspace_inputSha256 = new WeakMap();
