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
exports.resolveAppBundleExecutable = void 0;
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var plist_1 = require("plist");
var zod_1 = require("zod");
var InterfaceBuilderDecodeBudget_js_1 = require("../artifacts/apple/InterfaceBuilderDecodeBudget.js");
var configurationErrors_js_1 = require("../domain/configurationErrors.js");
var localPath_js_1 = require("../domain/localPath.js");
var propertyListKeys_js_1 = require("../domain/propertyListKeys.js");
var propertyListXmlText_js_1 = require("../domain/propertyListXmlText.js");
var appleArchiveFormat_js_1 = require("../domain/apple/appleArchiveFormat.js");
var result_js_1 = require("../domain/result.js");
/** Decoded representation bound for one binary Info.plist. */
var BINARY_PLIST_DECODE_BYTES = 16 * 1024 * 1024;
var BUNDLE_LAYOUTS = [
    // macOS bundles keep both under Contents.
    {
        plist: ["Contents", "Info.plist"],
        programs: ["Contents", "MacOS"],
        programsLabel: "Contents/MacOS",
    },
    // iOS-style bundles, as extracted from an IPA, keep both at the root.
    { plist: ["Info.plist"], programs: [], programsLabel: "the bundle root" },
];
var defaultFileSystem = { readFile: promises_1.readFile, realpath: promises_1.realpath };
/**
 * Resolve an app bundle directory to its declared program file. macOS and
 * flat iOS-style layouts are read directly. An iOS app installed on a Mac is
 * a wrapper whose `Wrapper` directory holds the iOS bundle; that bundle is
 * found by listing `Wrapper`, never by following the `WrappedBundle` link.
 */
var resolveAppBundleExecutable = function (path_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([path_1], args_1, true), void 0, function (path, fileSystem) {
        var layout, wrapped, wrappedLayout, cause_1;
        if (fileSystem === void 0) { fileSystem = defaultFileSystem; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 5, , 6]);
                    return [4 /*yield*/, presentLayout(path)];
                case 1:
                    layout = _a.sent();
                    if (layout !== undefined)
                        return [2 /*return*/, resolveLayoutExecutable(path, layout, fileSystem)];
                    return [4 /*yield*/, wrappedBundle(path)];
                case 2:
                    wrapped = _a.sent();
                    if (!(wrapped !== undefined)) return [3 /*break*/, 4];
                    return [4 /*yield*/, presentLayout(wrapped)];
                case 3:
                    wrappedLayout = _a.sent();
                    if (wrappedLayout !== undefined)
                        return [2 /*return*/, resolveLayoutExecutable(wrapped, wrappedLayout, fileSystem)];
                    _a.label = 4;
                case 4: return [3 /*break*/, 6];
                case 5:
                    cause_1 = _a.sent();
                    if (cause_1 instanceof configurationErrors_js_1.BinaryTargetError)
                        return [2 /*return*/, (0, result_js_1.err)(cause_1)];
                    return [2 /*return*/, (0, result_js_1.err)(new configurationErrors_js_1.BinaryTargetError(path, errorReason(cause_1, path), { cause: cause_1 }))];
                case 6: return [2 /*return*/, (0, result_js_1.err)(new configurationErrors_js_1.BinaryTargetError(path, "app Info.plist is missing or no supported bundle layout was found: ".concat(path), {
                        cause: new Error("No Contents/Info.plist, root Info.plist, or single Wrapper/*.app bundle was found"),
                    }))];
            }
        });
    });
};
exports.resolveAppBundleExecutable = resolveAppBundleExecutable;
var presentLayout = function (bundle) { return __awaiter(void 0, void 0, void 0, function () {
    var _i, BUNDLE_LAYOUTS_1, layout;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _i = 0, BUNDLE_LAYOUTS_1 = BUNDLE_LAYOUTS;
                _a.label = 1;
            case 1:
                if (!(_i < BUNDLE_LAYOUTS_1.length)) return [3 /*break*/, 4];
                layout = BUNDLE_LAYOUTS_1[_i];
                return [4 /*yield*/, layoutPlistPresent(node_path_1.join.apply(void 0, __spreadArray([bundle], layout.plist, false)))];
            case 2:
                if (_a.sent())
                    return [2 /*return*/, layout];
                _a.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4: return [2 /*return*/, undefined];
        }
    });
}); };
/**
 * Whether a layout's Info.plist exists. Readable symlinks count, as they did
 * when the plist was read directly; any failure other than absence, such as
 * a permission denial, is left for the caller to report.
 */
var layoutPlistPresent = function (path) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, promises_1.stat)(path)];
            case 1: return [2 /*return*/, (_a.sent()).isFile()];
            case 2:
                cause_2 = _a.sent();
                if (isAbsence(cause_2))
                    return [2 /*return*/, false];
                if (isPermissionDenied(cause_2))
                    throw new configurationErrors_js_1.BinaryTargetError(path, "permission denied inspecting app Info.plist ".concat(path), { cause: cause_2 });
                throw cause_2;
            case 3: return [2 /*return*/];
        }
    });
}); };
var isAbsence = function (cause) {
    var code = errorCode(cause);
    return code === "ENOENT" || code === "ENOTDIR";
};
var errorCode = function (cause) {
    return cause instanceof Error ? Reflect.get(cause, "code") : undefined;
};
var codeDescription = function (cause) {
    var code = errorCode(cause);
    return typeof code === "string" || typeof code === "number"
        ? " (".concat(String(code), ")")
        : "";
};
var isSystemErrorCode = function (cause) {
    var code = errorCode(cause);
    return (typeof code === "string" &&
        /^[A-Z][A-Z0-9_]+$/u.test(code) &&
        !code.startsWith("ERR_"));
};
var isPermissionDenied = function (cause) {
    return errorCode(cause) === "EACCES" || errorCode(cause) === "EPERM";
};
var errorReason = function (cause, path) {
    return isPermissionDenied(cause)
        ? "permission denied accessing app bundle path ".concat(path)
        : isAbsence(cause)
            ? "app bundle path is missing: ".concat(path)
            : "could not inspect app bundle path ".concat(path);
};
/** The single real `.app` directory inside an iOS-on-Mac `Wrapper`. */
var wrappedBundle = function (bundle) { return __awaiter(void 0, void 0, void 0, function () {
    var wrapper, cause_3, app, _a, _b, _c, entry, e_1_1;
    var _d, e_1, _e, _f;
    return __generator(this, function (_g) {
        switch (_g.label) {
            case 0:
                wrapper = (0, node_path_1.join)(bundle, "Wrapper");
                _g.label = 1;
            case 1:
                _g.trys.push([1, 3, , 4]);
                return [4 /*yield*/, (0, promises_1.lstat)(wrapper)];
            case 2:
                if (!(_g.sent()).isDirectory())
                    return [2 /*return*/, undefined];
                return [3 /*break*/, 4];
            case 3:
                cause_3 = _g.sent();
                if (isAbsence(cause_3))
                    return [2 /*return*/, undefined];
                throw cause_3;
            case 4:
                _g.trys.push([4, 10, 11, 16]);
                _a = true;
                return [4 /*yield*/, (0, promises_1.opendir)(wrapper)];
            case 5:
                _b = __asyncValues.apply(void 0, [_g.sent()]);
                _g.label = 6;
            case 6: return [4 /*yield*/, _b.next()];
            case 7:
                if (!(_c = _g.sent(), _d = _c.done, !_d)) return [3 /*break*/, 9];
                _f = _c.value;
                _a = false;
                entry = _f;
                if (!entry.isDirectory() || !entry.name.toLowerCase().endsWith(".app"))
                    return [3 /*break*/, 8];
                if (app !== undefined)
                    return [2 /*return*/, undefined];
                app = (0, node_path_1.join)(wrapper, entry.name);
                _g.label = 8;
            case 8:
                _a = true;
                return [3 /*break*/, 6];
            case 9: return [3 /*break*/, 16];
            case 10:
                e_1_1 = _g.sent();
                e_1 = { error: e_1_1 };
                return [3 /*break*/, 16];
            case 11:
                _g.trys.push([11, , 14, 15]);
                if (!(!_a && !_d && (_e = _b.return))) return [3 /*break*/, 13];
                return [4 /*yield*/, _e.call(_b)];
            case 12:
                _g.sent();
                _g.label = 13;
            case 13: return [3 /*break*/, 15];
            case 14:
                if (e_1) throw e_1.error;
                return [7 /*endfinally*/];
            case 15: return [7 /*endfinally*/];
            case 16: return [2 /*return*/, app];
        }
    });
}); };
var resolveLayoutExecutable = function (bundle, layout, fileSystem) { return __awaiter(void 0, void 0, void 0, function () {
    var plistPath, plist, cause_4, name, _a, cause_5, programs, executable, canonicalBundle, cause_6, canonicalPrograms, canonicalExecutable, cause_7;
    var _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                plistPath = node_path_1.join.apply(void 0, __spreadArray([bundle], layout.plist, false));
                _d.label = 1;
            case 1:
                _d.trys.push([1, 3, , 4]);
                return [4 /*yield*/, fileSystem.readFile(plistPath)];
            case 2:
                plist = _d.sent();
                return [3 /*break*/, 4];
            case 3:
                cause_4 = _d.sent();
                return [2 /*return*/, (0, result_js_1.err)(new configurationErrors_js_1.BinaryTargetError(plistPath, isPermissionDenied(cause_4)
                        ? "permission denied reading app Info.plist ".concat(plistPath)
                        : isAbsence(cause_4)
                            ? "app Info.plist is missing: ".concat(plistPath)
                            : "could not read app Info.plist ".concat(plistPath).concat(codeDescription(cause_4)), { cause: cause_4 }))];
            case 4:
                _d.trys.push([4, 8, , 9]);
                if (!(0, appleArchiveFormat_js_1.hasBinaryPlistSignature)(plist)) return [3 /*break*/, 6];
                return [4 /*yield*/, ((_c = (_b = fileSystem.decodeBinaryPlist) === null || _b === void 0 ? void 0 : _b.call(fileSystem, plistPath)) !== null && _c !== void 0 ? _c : parseBinaryPlistExecutable(plist))];
            case 5:
                _a = _d.sent();
                return [3 /*break*/, 7];
            case 6:
                _a = parseXmlPlistExecutable((0, propertyListXmlText_js_1.decodeXmlPlistText)(plist));
                _d.label = 7;
            case 7:
                name = _a;
                return [3 /*break*/, 9];
            case 8:
                cause_5 = _d.sent();
                return [2 /*return*/, (0, result_js_1.err)(new configurationErrors_js_1.BinaryTargetError(plistPath, isPermissionDenied(cause_5)
                        ? "permission denied decoding app Info.plist ".concat(plistPath).concat(codeDescription(cause_5))
                        : isSystemErrorCode(cause_5)
                            ? "could not decode app Info.plist ".concat(plistPath).concat(codeDescription(cause_5))
                            : "app Info.plist is malformed, unsupported, or lacks CFBundleExecutable: ".concat(plistPath).concat(cause_5 instanceof Error ? " (".concat(cause_5.message, ")") : ""), { cause: cause_5 }))];
            case 9:
                if (!isSafeExecutableName(name))
                    return [2 /*return*/, (0, result_js_1.err)(new configurationErrors_js_1.BinaryTargetError(bundle, "app has an unsafe CFBundleExecutable"))];
                programs = node_path_1.join.apply(void 0, __spreadArray([bundle], layout.programs, false));
                executable = (0, node_path_1.join)(programs, name);
                _d.label = 10;
            case 10:
                _d.trys.push([10, 12, , 13]);
                return [4 /*yield*/, fileSystem.realpath(bundle)];
            case 11:
                canonicalBundle = _d.sent();
                return [3 /*break*/, 13];
            case 12:
                cause_6 = _d.sent();
                return [2 /*return*/, (0, result_js_1.err)(new configurationErrors_js_1.BinaryTargetError(bundle, errorReason(cause_6, bundle), { cause: cause_6 }))];
            case 13:
                _d.trys.push([13, 16, , 17]);
                return [4 /*yield*/, fileSystem.realpath(programs)];
            case 14:
                canonicalPrograms = _d.sent();
                if (!(0, localPath_js_1.isPathWithinRoot)(canonicalBundle, canonicalPrograms))
                    return [2 /*return*/, (0, result_js_1.err)(new configurationErrors_js_1.BinaryTargetError(bundle, "app program directory leaves ".concat(layout.programsLabel)))];
                return [4 /*yield*/, fileSystem.realpath(executable)];
            case 15:
                canonicalExecutable = _d.sent();
                if (!(0, localPath_js_1.isPathWithinRoot)(canonicalPrograms, canonicalExecutable))
                    return [2 /*return*/, (0, result_js_1.err)(new configurationErrors_js_1.BinaryTargetError(bundle, "app program file leaves ".concat(layout.programsLabel)))];
                return [2 /*return*/, (0, result_js_1.ok)({ executable: canonicalExecutable, infoPlist: plistPath })];
            case 16:
                cause_7 = _d.sent();
                return [2 /*return*/, (0, result_js_1.err)(new configurationErrors_js_1.BinaryTargetError(executable, isPermissionDenied(cause_7)
                        ? "permission denied resolving app program file ".concat(executable)
                        : isAbsence(cause_7)
                            ? "app program file is missing: ".concat(executable)
                            : "could not resolve app program file ".concat(executable), { cause: cause_7 }))];
            case 17: return [2 /*return*/];
        }
    });
}); };
/** Decode the top-level executable name with an XML parser, not a pattern. */
var parseXmlPlistExecutable = function (plist) {
    // An unrelated `__proto__` entry must not make the bundle unreadable.
    var value = (0, propertyListKeys_js_1.parseXmlPropertyList)(plist).value;
    return executableName(value);
};
var executableName = function (value) {
    var executable = executableEntrySchema.safeParse(value);
    if (!executable.success)
        throw new Error("CFBundleExecutable is missing");
    return executable.data.CFBundleExecutable;
};
var executableEntrySchema = zod_1.z.looseObject({ CFBundleExecutable: zod_1.z.string() });
/** Decode a binary plist in-process, so no host plist tool is required. */
var parseBinaryPlistExecutable = function (plist) {
    (0, InterfaceBuilderDecodeBudget_js_1.preflightPropertyListDecode)(plist, BINARY_PLIST_DECODE_BYTES);
    // `plist` assigns a `__proto__` key as the prototype; copying drops it, as
    // the XML path does.
    return executableName((0, propertyListKeys_js_1.omitPrototypeKeys)((0, plist_1.parseBinary)(plist)).value);
};
var isSafeExecutableName = function (name) {
    return name.length > 0 &&
        name !== "." &&
        name !== ".." &&
        !name.includes("\0") &&
        !/[/\\]/u.test(name);
};
