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
exports.prepareRoot = exports.validateDirectory = exports.noFollowOpenSupported = exports.isAborted = exports.sameFile = exports.bigLstat = void 0;
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var result_js_1 = require("../domain/result.js");
var ReferenceSourceReaderErrors_js_1 = require("./ReferenceSourceReaderErrors.js");
var localPath_js_1 = require("../domain/localPath.js");
var bigLstat = function (path) {
    return (0, promises_1.lstat)(path, { bigint: true });
};
exports.bigLstat = bigLstat;
var sameFile = function (left, right) {
    return left.dev === right.dev &&
        left.ino === right.ino &&
        left.size === right.size &&
        left.mtimeNs === right.mtimeNs &&
        left.ctimeNs === right.ctimeNs;
};
exports.sameFile = sameFile;
var isAborted = function (signal) {
    return (signal === null || signal === void 0 ? void 0 : signal.aborted) === true;
};
exports.isAborted = isAborted;
var noFollowOpenSupported = function () {
    return Number.isSafeInteger(node_fs_1.constants.O_NOFOLLOW) && node_fs_1.constants.O_NOFOLLOW !== 0;
};
exports.noFollowOpenSupported = noFollowOpenSupported;
var validateDirectory = function (root, rootIdentity, path, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var rootNow, stats, canonical, cause_1, message;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 4, , 5]);
                return [4 /*yield*/, (0, exports.bigLstat)(root)];
            case 1:
                rootNow = _a.sent();
                if (!(0, exports.sameFile)(rootIdentity, rootNow))
                    return [2 /*return*/, { ok: false, code: "changed", message: "Reference root changed" }];
                return [4 /*yield*/, (0, exports.bigLstat)(path)];
            case 2:
                stats = _a.sent();
                if (stats.isSymbolicLink())
                    return [2 /*return*/, {
                            ok: false,
                            code: "symlink",
                            message: "Symbolic links are not followed",
                        }];
                if (!stats.isDirectory())
                    return [2 /*return*/, {
                            ok: false,
                            code: "changed",
                            message: "Directory identity changed",
                        }];
                return [4 /*yield*/, (0, promises_1.realpath)(path)];
            case 3:
                canonical = _a.sent();
                if (canonical !== path || !(0, localPath_js_1.isPathWithinRoot)(root, canonical))
                    return [2 /*return*/, {
                            ok: false,
                            code: "changed",
                            message: "Directory escaped the reference root",
                        }];
                return [2 /*return*/, { ok: true, stats: stats }];
            case 4:
                cause_1 = _a.sent();
                if ((0, exports.isAborted)(signal))
                    return [2 /*return*/, {
                            ok: false,
                            code: "cancelled",
                            message: "Reference source traversal cancelled",
                        }];
                message = (0, ReferenceSourceReaderErrors_js_1.filesystemFailureDetail)(cause_1, "Directory identity could not be verified");
                if (message === undefined)
                    throw cause_1;
                return [2 /*return*/, {
                        ok: false,
                        code: "io",
                        message: message,
                    }];
            case 5: return [2 /*return*/];
        }
    });
}); };
exports.validateDirectory = validateDirectory;
var prepareRoot = function (root, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var metadata, canonicalRoot, canonicalMetadata, cause_2, rootFailure;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if ((0, exports.isAborted)(signal))
                    return [2 /*return*/, (0, result_js_1.err)((0, ReferenceSourceReaderErrors_js_1.cancelled)())];
                _a.label = 1;
            case 1:
                _a.trys.push([1, 5, , 6]);
                return [4 /*yield*/, (0, exports.bigLstat)(root)];
            case 2:
                metadata = _a.sent();
                if (metadata.isSymbolicLink() || !metadata.isDirectory())
                    return [2 /*return*/, (0, result_js_1.err)((0, ReferenceSourceReaderErrors_js_1.failure)("invalid-root", "Reference source root is not a directory: ".concat(root)))];
                return [4 /*yield*/, (0, promises_1.realpath)(root)];
            case 3:
                canonicalRoot = _a.sent();
                if ((0, exports.isAborted)(signal))
                    return [2 /*return*/, (0, result_js_1.err)((0, ReferenceSourceReaderErrors_js_1.cancelled)())];
                return [4 /*yield*/, (0, exports.bigLstat)(canonicalRoot)];
            case 4:
                canonicalMetadata = _a.sent();
                if (!(0, exports.sameFile)(metadata, canonicalMetadata))
                    return [2 /*return*/, (0, result_js_1.err)((0, ReferenceSourceReaderErrors_js_1.failure)("invalid-root", "Reference source root changed during resolution: ".concat(root)))];
                return [2 /*return*/, (0, result_js_1.ok)({ canonicalRoot: canonicalRoot, rootIdentity: canonicalMetadata })];
            case 5:
                cause_2 = _a.sent();
                if ((0, exports.isAborted)(signal))
                    return [2 /*return*/, (0, result_js_1.err)((0, ReferenceSourceReaderErrors_js_1.cancelled)())];
                rootFailure = (0, ReferenceSourceReaderErrors_js_1.rootFilesystemFailure)(cause_2, "Reference source root could not be resolved");
                if (rootFailure === undefined)
                    throw cause_2;
                return [2 /*return*/, (0, result_js_1.err)((0, ReferenceSourceReaderErrors_js_1.failure)(rootFailure.code, "".concat(rootFailure.message, ": ").concat(root)))];
            case 6: return [2 /*return*/];
        }
    });
}); };
exports.prepareRoot = prepareRoot;
