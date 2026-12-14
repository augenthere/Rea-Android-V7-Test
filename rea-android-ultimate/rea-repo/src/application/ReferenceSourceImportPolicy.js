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
exports.prepareReferenceSourceImport = void 0;
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var ignore_1 = require("ignore");
var RegularFileRead_js_1 = require("./RegularFileRead.js");
var result_js_1 = require("../domain/result.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var ReferenceSourceImportTypes_js_1 = require("./ReferenceSourceImportTypes.js");
var ReferenceSourceReaderErrors_js_1 = require("../reference/ReferenceSourceReaderErrors.js");
var failure = function (code, message) { return ({
    tag: "reference-source-import",
    code: code,
    message: message,
}); };
var isAborted = function (signal) { return (signal === null || signal === void 0 ? void 0 : signal.aborted) === true; };
var addMarkedPatterns = function (matcher, patterns, mark) {
    for (var _i = 0, patterns_1 = patterns; _i < patterns_1.length; _i++) {
        var pattern = patterns_1[_i];
        for (var _a = 0, _b = pattern.split(/\r?\n/u); _a < _b.length; _a++) {
            var line = _b[_a];
            matcher.add({ pattern: line, mark: mark });
        }
    }
};
var resolveRoot = function (requestedRoot, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var metadata, canonicalRoot, cause_1, rootFailure;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (isAborted(signal))
                    return [2 /*return*/, (0, result_js_1.err)(failure("cancelled", "Reference source import cancelled"))];
                _a.label = 1;
            case 1:
                _a.trys.push([1, 4, , 5]);
                return [4 /*yield*/, (0, promises_1.stat)(requestedRoot)];
            case 2:
                metadata = _a.sent();
                if (isAborted(signal))
                    return [2 /*return*/, (0, result_js_1.err)(failure("cancelled", "Reference source import cancelled"))];
                if (!metadata.isDirectory())
                    return [2 /*return*/, (0, result_js_1.err)(failure("invalid-root", "Reference source root is not a directory: ".concat(requestedRoot)))];
                return [4 /*yield*/, (0, promises_1.realpath)((0, node_path_1.resolve)(requestedRoot))];
            case 3:
                canonicalRoot = _a.sent();
                if (isAborted(signal))
                    return [2 /*return*/, (0, result_js_1.err)(failure("cancelled", "Reference source import cancelled"))];
                return [2 /*return*/, (0, result_js_1.ok)(canonicalRoot)];
            case 4:
                cause_1 = _a.sent();
                if (isAborted(signal))
                    return [2 /*return*/, (0, result_js_1.err)(failure("cancelled", "Reference source import cancelled"))];
                rootFailure = (0, ReferenceSourceReaderErrors_js_1.rootFilesystemFailure)(cause_1, "Reference source root could not be resolved");
                if (rootFailure === undefined)
                    throw cause_1;
                return [2 /*return*/, (0, result_js_1.err)(__assign(__assign({}, failure(rootFailure.code, rootFailure.message)), { cause: cause_1 }))];
            case 5: return [2 /*return*/];
        }
    });
}); };
var buildIgnored = function (root, excludePaths, resources, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var ignored, policyPath, present, cause_2, text, cause_3, retry, primary, _i, excludePaths_1, path;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                ignored = (0, ignore_1.default)();
                policyPath = (0, node_path_1.join)(root, ".gitignore");
                present = true;
                _a.label = 1;
            case 1:
                _a.trys.push([1, 3, , 4]);
                return [4 /*yield*/, (0, promises_1.lstat)(policyPath)];
            case 2:
                _a.sent();
                return [3 /*break*/, 4];
            case 3:
                cause_2 = _a.sent();
                if (!(typeof cause_2 === "object" &&
                    cause_2 !== null &&
                    "code" in cause_2 &&
                    cause_2.code === "ENOENT"))
                    throw cause_2;
                present = false;
                return [3 /*break*/, 4];
            case 4:
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                if (!present) return [3 /*break*/, 10];
                text = void 0;
                _a.label = 5;
            case 5:
                _a.trys.push([5, 7, , 9]);
                return [4 /*yield*/, (0, RegularFileRead_js_1.readRegularFileText)(policyPath, { signal: signal })];
            case 6:
                text = _a.sent();
                return [3 /*break*/, 9];
            case 7:
                cause_3 = _a.sent();
                if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true && cause_3 === signal.reason)
                    throw cause_3;
                if (!(cause_3 instanceof RegularFileRead_js_1.RegularFileCleanupFailure))
                    throw cause_3;
                return [4 /*yield*/, (0, RegularFileRead_js_1.retryRegularFileCleanup)(cause_3, resources, signal)];
            case 8:
                retry = _a.sent();
                if (retry.cleanup !== undefined) {
                    primary = retry.outcome.kind === "failed"
                        ? retry.outcome.cause
                        : cause_3.cleanupCause;
                    return [2 /*return*/, (0, result_js_1.err)(__assign(__assign({}, failure((signal === null || signal === void 0 ? void 0 : signal.aborted) === true ? "cancelled" : "io", "Reference source ignore policy could not be read at ".concat(policyPath, ": ").concat(errorMessage(primary)))), { cleanup: retry.cleanup, cause: primary }))];
                }
                if (retry.outcome.kind === "failed")
                    throw retry.outcome.cause;
                text = retry.outcome.value;
                return [3 /*break*/, 9];
            case 9:
                addMarkedPatterns(ignored, [text], "project-ignored");
                _a.label = 10;
            case 10:
                addMarkedPatterns(ignored, ReferenceSourceImportTypes_js_1.DEFAULT_REFERENCE_SOURCE_IGNORE_PATTERNS, "default-ignored");
                for (_i = 0, excludePaths_1 = excludePaths; _i < excludePaths_1.length; _i++) {
                    path = excludePaths_1[_i];
                    addMarkedPatterns(ignored, [path, "".concat(path, "/")], "caller-excluded");
                }
                return [2 /*return*/, (0, result_js_1.ok)(ignored)];
        }
    });
}); };
/** Resolve the caller-selected directory and build path filters. */
var prepareReferenceSourceImport = function (options, resources) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_4;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, resources.run(function () { return __awaiter(void 0, void 0, void 0, function () {
                        var root, ignored, cause_5;
                        var _a, _b;
                        return __generator(this, function (_c) {
                            switch (_c.label) {
                                case 0: return [4 /*yield*/, resolveRoot(options.root, options.signal)];
                                case 1:
                                    root = _c.sent();
                                    if (!root.ok)
                                        return [2 /*return*/, root];
                                    _c.label = 2;
                                case 2:
                                    _c.trys.push([2, 4, , 5]);
                                    return [4 /*yield*/, buildIgnored(root.value, (_a = options.excludePaths) !== null && _a !== void 0 ? _a : [], resources, options.signal)];
                                case 3:
                                    ignored = _c.sent();
                                    if (!ignored.ok)
                                        return [2 /*return*/, ignored];
                                    return [2 /*return*/, (0, result_js_1.ok)({
                                            root: root.value,
                                            ignored: ignored.value,
                                            secrets: (0, ignore_1.default)().add(__spreadArray([], options.policy.secretPatterns, true)),
                                        })];
                                case 4:
                                    cause_5 = _c.sent();
                                    return [2 /*return*/, (0, result_js_1.err)(__assign(__assign({}, failure(((_b = options.signal) === null || _b === void 0 ? void 0 : _b.aborted) === true ? "cancelled" : "io", "Reference source ignore policy could not be read at ".concat((0, node_path_1.join)(root.value, ".gitignore"), ": ").concat(errorMessage(cause_5)))), { cause: cause_5 }))];
                                case 5: return [2 /*return*/];
                            }
                        });
                    }); })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                cause_4 = _a.sent();
                if (!(cause_4 instanceof ArtifactReader_js_1.ArtifactReaderFailure))
                    throw cause_4;
                return [2 /*return*/, (0, result_js_1.err)(__assign(__assign(__assign({}, failure(cause_4.reason === "cancelled" ? "cancelled" : "io", cause_4.message)), (cause_4.cleanup === undefined ? {} : { cleanup: cause_4.cleanup })), { cause: cause_4 }))];
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.prepareReferenceSourceImport = prepareReferenceSourceImport;
var errorMessage = function (cause) {
    return cause instanceof Error ? cause.message : String(cause);
};
