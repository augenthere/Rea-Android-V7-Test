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
exports.preserveCurrentRecoveryBackup = exports.selectCurrentRecoveryBackup = void 0;
var node_crypto_1 = require("node:crypto");
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var result_js_1 = require("../domain/result.js");
var RegularFileRead_js_1 = require("./RegularFileRead.js");
var isMissing = function (cause) {
    return cause instanceof Error && "code" in cause && cause.code === "ENOENT";
};
var errorDetail = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
/** Select a persistent snapshot only when its bytes match this transaction's original. */
var selectCurrentRecoveryBackup = function (firstBackupPath, original, resources) { return __awaiter(void 0, void 0, void 0, function () {
    var read, expected, firstBackup, cause_1, digest, recoveryPath, recovery, cause_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                read = function (path) {
                    return (0, RegularFileRead_js_1.readRegularFile)(path, __assign({ symlinks: "reject" }, (resources === undefined ? {} : { resources: resources })));
                };
                expected = Buffer.isBuffer(original)
                    ? original
                    : Buffer.from(original, "utf8");
                _a.label = 1;
            case 1:
                _a.trys.push([1, 3, , 4]);
                return [4 /*yield*/, read(firstBackupPath)];
            case 2:
                firstBackup = _a.sent();
                return [3 /*break*/, 4];
            case 3:
                cause_1 = _a.sent();
                if (cause_1 instanceof RegularFileRead_js_1.RegularFileCleanupFailure)
                    throw cause_1;
                if (!isMissing(cause_1))
                    return [2 /*return*/, (0, result_js_1.err)({
                            kind: "unreadable",
                            path: firstBackupPath,
                            detail: "The recovery backup could not be checked: ".concat(errorDetail(cause_1)),
                        })];
                return [3 /*break*/, 4];
            case 4:
                if (firstBackup === undefined)
                    return [2 /*return*/, (0, result_js_1.ok)({ backupPath: firstBackupPath, present: false })];
                if (firstBackup.equals(expected))
                    return [2 /*return*/, (0, result_js_1.ok)({ backupPath: firstBackupPath, present: true })];
                digest = (0, node_crypto_1.createHash)("sha256").update(expected).digest("hex");
                recoveryPath = "".concat(firstBackupPath, ".").concat(digest, ".recovery");
                _a.label = 5;
            case 5:
                _a.trys.push([5, 7, , 8]);
                return [4 /*yield*/, read(recoveryPath)];
            case 6:
                recovery = _a.sent();
                return [3 /*break*/, 8];
            case 7:
                cause_2 = _a.sent();
                if (cause_2 instanceof RegularFileRead_js_1.RegularFileCleanupFailure)
                    throw cause_2;
                if (!isMissing(cause_2))
                    return [2 /*return*/, (0, result_js_1.err)({
                            kind: "unreadable",
                            path: recoveryPath,
                            detail: "The recovery backup could not be checked: ".concat(errorDetail(cause_2)),
                        })];
                return [3 /*break*/, 8];
            case 8:
                if (recovery !== undefined && !recovery.equals(expected))
                    return [2 /*return*/, (0, result_js_1.err)({
                            kind: "occupied",
                            path: recoveryPath,
                            detail: "The recovery path already contains different data: ".concat(recoveryPath),
                        })];
                return [2 /*return*/, (0, result_js_1.ok)({ backupPath: recoveryPath, present: recovery !== undefined })];
        }
    });
}); };
exports.selectCurrentRecoveryBackup = selectCurrentRecoveryBackup;
var copyExclusive = function (source, destination) {
    return (0, promises_1.copyFile)(source, destination, node_fs_1.constants.COPYFILE_EXCL);
};
/**
 * Preserve a transaction's original bytes before it edits the file: keep a
 * matching first backup, otherwise copy them to the content-addressed recovery
 * path without replacing an earlier file, then verify the selected snapshot.
 */
var preserveCurrentRecoveryBackup = function (firstBackupPath_1, source_1, original_1) {
    var args_1 = [];
    for (var _i = 3; _i < arguments.length; _i++) {
        args_1[_i - 3] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([firstBackupPath_1, source_1, original_1], args_1, true), void 0, function (firstBackupPath, source, original, _a) {
        var selection, backupPath, cause_3, verified;
        var _b = _a === void 0 ? {} : _a, _c = _b.copy, copy = _c === void 0 ? copyExclusive : _c, resources = _b.resources;
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0: return [4 /*yield*/, (0, exports.selectCurrentRecoveryBackup)(firstBackupPath, original, resources)];
                case 1:
                    selection = _d.sent();
                    if (!selection.ok)
                        return [2 /*return*/, selection];
                    backupPath = selection.value.backupPath;
                    if (!!selection.value.present) return [3 /*break*/, 5];
                    _d.label = 2;
                case 2:
                    _d.trys.push([2, 4, , 5]);
                    return [4 /*yield*/, copy(source, backupPath)];
                case 3:
                    _d.sent();
                    return [3 /*break*/, 5];
                case 4:
                    cause_3 = _d.sent();
                    if (!(cause_3 instanceof Error && "code" in cause_3 && cause_3.code === "EEXIST"))
                        return [2 /*return*/, (0, result_js_1.err)({
                                kind: "copy",
                                path: backupPath,
                                detail: "The recovery backup could not be written: ".concat(errorDetail(cause_3)),
                            })];
                    return [3 /*break*/, 5];
                case 5: return [4 /*yield*/, (0, exports.selectCurrentRecoveryBackup)(firstBackupPath, original, resources)];
                case 6:
                    verified = _d.sent();
                    if (!verified.ok)
                        return [2 /*return*/, verified];
                    if (verified.value.backupPath !== backupPath || !verified.value.present)
                        return [2 /*return*/, (0, result_js_1.err)({
                                kind: "unverified",
                                path: backupPath,
                                detail: "The recovery backup does not match the configuration it preserves: ".concat(backupPath),
                            })];
                    return [2 /*return*/, (0, result_js_1.ok)(backupPath)];
            }
        });
    });
};
exports.preserveCurrentRecoveryBackup = preserveCurrentRecoveryBackup;
