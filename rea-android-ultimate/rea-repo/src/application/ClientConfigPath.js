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
exports.resolveClientConfigTransactionPath = void 0;
var promises_1 = require("node:fs/promises");
var systemFileSystem = { lstat: promises_1.lstat, realpath: promises_1.realpath };
/**
 * Resolve an existing, user-owned config symlink to one stable transaction
 * path. Missing regular paths remain eligible for first-run creation.
 */
var resolveClientConfigTransactionPath = function (requestedPath_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([requestedPath_1], args_1, true), void 0, function (requestedPath, fileSystem) {
        var requestedStats, cause_1, currentUid, canonicalPath, targetStats, cause_2;
        var _a;
        if (fileSystem === void 0) { fileSystem = systemFileSystem; }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    _b.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, fileSystem.lstat(requestedPath)];
                case 1:
                    requestedStats = _b.sent();
                    return [3 /*break*/, 3];
                case 2:
                    cause_1 = _b.sent();
                    return [2 /*return*/, isMissing(cause_1) ? requestedPath : undefined];
                case 3:
                    if (!requestedStats.isSymbolicLink())
                        return [2 /*return*/, requestedPath];
                    currentUid = typeof process.getuid === "function" ? process.getuid() : undefined;
                    if (currentUid === undefined ||
                        requestedStats.uid !== currentUid ||
                        fileSystem.realpath === undefined)
                        return [2 /*return*/, undefined];
                    _b.label = 4;
                case 4:
                    _b.trys.push([4, 7, , 8]);
                    return [4 /*yield*/, fileSystem.realpath(requestedPath)];
                case 5:
                    canonicalPath = _b.sent();
                    return [4 /*yield*/, fileSystem.lstat(canonicalPath)];
                case 6:
                    targetStats = _b.sent();
                    return [2 /*return*/, ((_a = targetStats.isFile) === null || _a === void 0 ? void 0 : _a.call(targetStats)) === true && targetStats.uid === currentUid
                            ? canonicalPath
                            : undefined];
                case 7:
                    cause_2 = _b.sent();
                    // best-effort cleanup: unreadable or vanishing config paths mean no registration.
                    void cause_2;
                    return [2 /*return*/, undefined];
                case 8: return [2 /*return*/];
            }
        });
    });
};
exports.resolveClientConfigTransactionPath = resolveClientConfigTransactionPath;
var isMissing = function (cause) {
    return cause instanceof Error && "code" in cause && cause.code === "ENOENT";
};
