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
exports.hashStableFile = exports.stableFileHashCause = exports.StableFileHashFailure = void 0;
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var OwnedRegularFile_js_1 = require("./OwnedRegularFile.js");
var RegularFile_js_1 = require("./RegularFile.js");
/** Physical hash admission/read failure with no outstanding descriptor cleanup. */
var StableFileHashFailure = /** @class */ (function (_super) {
    __extends(StableFileHashFailure, _super);
    function StableFileHashFailure(path, cause) {
        var _this = _super.call(this, "Could not hash ".concat(path, ": ").concat(cause instanceof Error ? cause.message : String(cause)), { cause: cause }) || this;
        _this.path = path;
        _this.cause = cause;
        _this._tag = "StableFileHashFailure";
        _this.name = _this._tag;
        return _this;
    }
    return StableFileHashFailure;
}(Error));
exports.StableFileHashFailure = StableFileHashFailure;
/** Read the producing boundary's physical failure without guessing from signal state. */
var stableFileHashCause = function (cause) {
    return cause instanceof StableFileHashFailure ? cause.cause : cause;
};
exports.stableFileHashCause = stableFileHashCause;
/** Hash one regular file from its admitted descriptor and verify its path state. */
var hashStableFile = function (path, options) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, OwnedRegularFile_js_1.withOwnedRegularFile)(path, options, function (handle) { return __awaiter(void 0, void 0, void 0, function () {
                        var initial, hash, chunk, position, length_1, read, _a, opened, currentPath;
                        return __generator(this, function (_b) {
                            switch (_b.label) {
                                case 0: return [4 /*yield*/, handle.stat()];
                                case 1:
                                    initial = _b.sent();
                                    if (!Number.isSafeInteger(initial.size) || initial.size < 0)
                                        throw new RangeError("Regular file size cannot be represented safely: ".concat(path));
                                    hash = (0, node_crypto_1.createHash)("sha256");
                                    chunk = Buffer.allocUnsafe(64 * 1024);
                                    position = 0;
                                    _b.label = 2;
                                case 2:
                                    if (!(position <= initial.size)) return [3 /*break*/, 4];
                                    (0, RegularFile_js_1.assertRegularFileActive)(options.signal);
                                    length_1 = Math.min(chunk.length, initial.size - position + 1);
                                    if (length_1 <= 0)
                                        return [3 /*break*/, 4];
                                    return [4 /*yield*/, handle.read(chunk, 0, length_1, position)];
                                case 3:
                                    read = _b.sent();
                                    if (position + read.bytesRead > initial.size ||
                                        (read.bytesRead === 0 && position < initial.size))
                                        throw new RegularFile_js_1.RegularFileChangedError(path);
                                    (0, RegularFile_js_1.assertRegularFileActive)(options.signal);
                                    if (read.bytesRead === 0)
                                        return [3 /*break*/, 4];
                                    hash.update(chunk.subarray(0, read.bytesRead));
                                    position += read.bytesRead;
                                    return [3 /*break*/, 2];
                                case 4:
                                    (0, RegularFile_js_1.assertRegularFileActive)(options.signal);
                                    return [4 /*yield*/, Promise.all([
                                            handle.stat(),
                                            (0, promises_1.stat)(path),
                                        ])];
                                case 5:
                                    _a = _b.sent(), opened = _a[0], currentPath = _a[1];
                                    if (position !== initial.size ||
                                        !(0, RegularFile_js_1.sameRegularFileState)(initial, opened) ||
                                        !(0, RegularFile_js_1.sameRegularFileState)(initial, currentPath))
                                        throw new RegularFile_js_1.RegularFileChangedError(path);
                                    (0, RegularFile_js_1.assertRegularFileActive)(options.signal);
                                    return [2 /*return*/, { sha256: hash.digest("hex"), bytes: position }];
                            }
                        });
                    }); })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                cause_1 = _a.sent();
                if (cause_1 instanceof OwnedRegularFile_js_1.RegularFileCleanupFailure ||
                    cause_1 instanceof OwnedRegularFile_js_1.RegularFileCancelled ||
                    cause_1 instanceof RegularFile_js_1.RegularFileOperationCancelled)
                    throw cause_1;
                throw new StableFileHashFailure(path, cause_1);
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.hashStableFile = hashStableFile;
