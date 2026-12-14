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
exports.readStableFilePrefix = exports.readStableFileBytes = exports.RegularFileCapacityError = void 0;
var promises_1 = require("node:fs/promises");
var RegularFile_js_1 = require("./RegularFile.js");
/** Resource refusal carries the observed extent before allocating file bytes. */
var RegularFileCapacityError = /** @class */ (function (_super) {
    __extends(RegularFileCapacityError, _super);
    function RegularFileCapacityError(path, maximumBytes, observedBytes) {
        var _this = _super.call(this, "Selected file must be at most ".concat(maximumBytes, " bytes: ").concat(path)) || this;
        _this.path = path;
        _this.maximumBytes = maximumBytes;
        _this.observedBytes = observedBytes;
        _this._tag = "RegularFileCapacityError";
        _this.name = _this._tag;
        return _this;
    }
    return RegularFileCapacityError;
}(Error));
exports.RegularFileCapacityError = RegularFileCapacityError;
/** Read an admitted descriptor completely, checking its extent and selected name. */
var readStableFileBytes = function (file, path, maximumBytes, options) { return __awaiter(void 0, void 0, void 0, function () {
    var before, bytes, extra;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (!Number.isSafeInteger(maximumBytes) || maximumBytes < 0)
                    throw new RangeError("Maximum file bytes must be a nonnegative safe integer");
                (0, RegularFile_js_1.assertRegularFileActive)(options.signal);
                return [4 /*yield*/, file.stat({ bigint: true })];
            case 1:
                before = _a.sent();
                if (before.size > BigInt(maximumBytes))
                    throw new RegularFileCapacityError(path, maximumBytes, before.size);
                return [4 /*yield*/, readExtent(file, path, Number(before.size), options.signal)];
            case 2:
                bytes = _a.sent();
                (0, RegularFile_js_1.assertRegularFileActive)(options.signal);
                extra = Buffer.alloc(1);
                return [4 /*yield*/, file.read(extra, 0, 1, bytes.length)];
            case 3:
                if ((_a.sent()).bytesRead !== 0)
                    throw new RegularFile_js_1.RegularFileChangedError(path);
                return [4 /*yield*/, assertStableIdentity(file, path, before, options)];
            case 4:
                _a.sent();
                return [2 /*return*/, bytes];
        }
    });
}); };
exports.readStableFileBytes = readStableFileBytes;
/** Read only the requested prefix, retaining the validated full file extent. */
var readStableFilePrefix = function (file, path, maximumBytes, options) { return __awaiter(void 0, void 0, void 0, function () {
    var before, length, bytes;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (!Number.isSafeInteger(maximumBytes) || maximumBytes < 0)
                    throw new RangeError("Maximum prefix bytes must be a nonnegative safe integer");
                (0, RegularFile_js_1.assertRegularFileActive)(options.signal);
                return [4 /*yield*/, file.stat({ bigint: true })];
            case 1:
                before = _a.sent();
                length = Number(before.size < BigInt(maximumBytes) ? before.size : BigInt(maximumBytes));
                return [4 /*yield*/, readExtent(file, path, length, options.signal)];
            case 2:
                bytes = _a.sent();
                return [4 /*yield*/, assertStableIdentity(file, path, before, options)];
            case 3:
                _a.sent();
                return [2 /*return*/, { bytes: bytes, size: before.size }];
        }
    });
}); };
exports.readStableFilePrefix = readStableFilePrefix;
var readExtent = function (file, path, length, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var bytes, offset, read;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                (0, RegularFile_js_1.assertRegularFileActive)(signal);
                bytes = Buffer.alloc(length);
                offset = 0;
                _a.label = 1;
            case 1:
                if (!(offset < bytes.length)) return [3 /*break*/, 3];
                (0, RegularFile_js_1.assertRegularFileActive)(signal);
                return [4 /*yield*/, file.read({
                        buffer: bytes,
                        offset: offset,
                        length: bytes.length - offset,
                        position: offset,
                    })];
            case 2:
                read = _a.sent();
                if (read.bytesRead === 0)
                    throw new RegularFile_js_1.RegularFileChangedError(path);
                offset += read.bytesRead;
                return [3 /*break*/, 1];
            case 3:
                (0, RegularFile_js_1.assertRegularFileActive)(signal);
                return [2 /*return*/, bytes];
        }
    });
}); };
var assertStableIdentity = function (file, path, before, options) { return __awaiter(void 0, void 0, void 0, function () {
    var named, _a, _b, _c, _d, _e;
    return __generator(this, function (_f) {
        switch (_f.label) {
            case 0:
                (0, RegularFile_js_1.assertRegularFileActive)(options.signal);
                named = function () { return __awaiter(void 0, void 0, void 0, function () {
                    var cause_1;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                _a.trys.push([0, 2, , 3]);
                                return [4 /*yield*/, (options.symlinks === "follow" ? promises_1.stat : promises_1.lstat)(path, {
                                        bigint: true,
                                    })];
                            case 1: return [2 /*return*/, _a.sent()];
                            case 2:
                                cause_1 = _a.sent();
                                if (cause_1 instanceof Error &&
                                    "code" in cause_1 &&
                                    (cause_1.code === "ENOENT" ||
                                        cause_1.code === "ENOTDIR" ||
                                        cause_1.code === "ELOOP"))
                                    throw new RegularFile_js_1.RegularFileChangedError(path, { cause: cause_1 });
                                throw cause_1;
                            case 3: return [2 /*return*/];
                        }
                    });
                }); };
                _b = RegularFile_js_1.sameRegularFileState;
                _c = [before];
                return [4 /*yield*/, file.stat({ bigint: true })];
            case 1:
                _a = !_b.apply(void 0, _c.concat([_f.sent()]));
                if (_a) return [3 /*break*/, 3];
                _d = RegularFile_js_1.sameRegularFileState;
                _e = [before];
                return [4 /*yield*/, named()];
            case 2:
                _a = !_d.apply(void 0, _e.concat([_f.sent()]));
                _f.label = 3;
            case 3:
                if (_a)
                    throw new RegularFile_js_1.RegularFileChangedError(path);
                (0, RegularFile_js_1.assertRegularFileActive)(options.signal);
                return [2 /*return*/];
        }
    });
}); };
