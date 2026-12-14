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
exports.admitGhidraLanguageOverride = exports.readGhidraLanguageCatalog = exports.parseGhidraLanguageDefinitions = exports.GhidraLanguageCatalogCleanupError = void 0;
var promises_1 = require("node:fs/promises");
var node_path_1 = require("node:path");
var xmldom_1 = require("@xmldom/xmldom");
var configurationErrors_js_1 = require("../domain/configurationErrors.js");
var OwnedFileHandle_js_1 = require("../filesystem/OwnedFileHandle.js");
var BoundedFileBytes_js_1 = require("../process/BoundedFileBytes.js");
// Language definitions are small XML files; refuse anything implausibly large.
var MAX_LDEFS_BYTES = 4 * 1024 * 1024;
// Processor modules ship under Processors; installed extensions may add more.
var LANGUAGE_ROOTS = ["Ghidra/Processors", "Ghidra/Extensions"];
/** Language definition handles whose close is unconfirmed but retryable. */
var pendingLanguageFileCleanup = new Set();
/**
 * Cleanup of one or more language definition handles is unconfirmed. Any
 * read failure that preceded it is kept as the primary failure.
 */
var GhidraLanguageCatalogCleanupError = /** @class */ (function (_super) {
    __extends(GhidraLanguageCatalogCleanupError, _super);
    function GhidraLanguageCatalogCleanupError(paths, causes, readFailure) {
        var _this = _super.call(this, "Language definition cleanup is unconfirmed: ".concat(paths.join(", ")), readFailure === undefined ? undefined : { cause: readFailure }) || this;
        _this.paths = paths;
        _this.causes = causes;
        _this.readFailure = readFailure;
        return _this;
    }
    return GhidraLanguageCatalogCleanupError;
}(Error));
exports.GhidraLanguageCatalogCleanupError = GhidraLanguageCatalogCleanupError;
/** Close one owner; retain it only while a later close can still succeed. */
var closeLanguageFile = function (file) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, file.owner.close()];
            case 1:
                _a.sent();
                pendingLanguageFileCleanup.delete(file);
                return [2 /*return*/, undefined];
            case 2:
                cause_1 = _a.sent();
                // Descriptor invalidation does not prove that this owner confirmed close.
                // Keep even sticky failures in the lifecycle scope so later reads surface
                // the unresolved cleanup instead of silently abandoning ownership.
                pendingLanguageFileCleanup.add(file);
                return [2 /*return*/, cause_1];
            case 3: return [2 /*return*/];
        }
    });
}); };
/** Retry every retained owner before reporting the failures together. */
var retryLanguageFileCleanup = function () { return __awaiter(void 0, void 0, void 0, function () {
    var failed, _i, pendingLanguageFileCleanup_1, file, cause;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                failed = [];
                _i = 0, pendingLanguageFileCleanup_1 = pendingLanguageFileCleanup;
                _a.label = 1;
            case 1:
                if (!(_i < pendingLanguageFileCleanup_1.length)) return [3 /*break*/, 4];
                file = pendingLanguageFileCleanup_1[_i];
                return [4 /*yield*/, closeLanguageFile(file)];
            case 2:
                cause = _a.sent();
                if (cause !== undefined)
                    failed.push({ path: file.path, cause: cause });
                _a.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4:
                if (failed.length > 0)
                    throw new GhidraLanguageCatalogCleanupError(failed.map(function (_a) {
                        var path = _a.path;
                        return path;
                    }), failed.map(function (_a) {
                        var cause = _a.cause;
                        return cause;
                    }));
                return [2 /*return*/];
        }
    });
}); };
/** Parse the `<language>` elements of one `.ldefs` document. */
var parseGhidraLanguageDefinitions = function (text) {
    var definitions = [];
    var document = new xmldom_1.DOMParser({
        onError: xmldom_1.onWarningStopParsing,
    }).parseFromString(text, "application/xml");
    var root = document.documentElement;
    if ((root === null || root === void 0 ? void 0 : root.tagName) !== "language_definitions")
        throw new SyntaxError("Expected Ghidra language_definitions XML root");
    for (var _i = 0, _a = Array.from(root.getElementsByTagName("language")); _i < _a.length; _i++) {
        var language = _a[_i];
        if (language.parentNode !== root)
            continue;
        var id = language.getAttribute("id");
        if (id === null)
            continue;
        var compilerSpecIds = [];
        for (var _b = 0, _c = Array.from(language.getElementsByTagName("compiler")); _b < _c.length; _b++) {
            var compiler = _c[_b];
            if (compiler.parentNode !== language)
                continue;
            var compilerId = compiler.getAttribute("id");
            if (compilerId !== null)
                compilerSpecIds.push(compilerId);
        }
        definitions.push({ id: id, compilerSpecIds: compilerSpecIds });
    }
    return definitions;
};
exports.parseGhidraLanguageDefinitions = parseGhidraLanguageDefinitions;
var languageDirectories = function (installDir) { return __awaiter(void 0, void 0, void 0, function () {
    var directories, _i, LANGUAGE_ROOTS_1, root, modules, _a, _b, _c, module_1;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                directories = [];
                _i = 0, LANGUAGE_ROOTS_1 = LANGUAGE_ROOTS;
                _d.label = 1;
            case 1:
                if (!(_i < LANGUAGE_ROOTS_1.length)) return [3 /*break*/, 7];
                root = LANGUAGE_ROOTS_1[_i];
                modules = void 0;
                _d.label = 2;
            case 2:
                _d.trys.push([2, 4, , 5]);
                return [4 /*yield*/, (0, promises_1.readdir)((0, node_path_1.join)(installDir, root))];
            case 3:
                modules = _d.sent();
                return [3 /*break*/, 5];
            case 4:
                _a = _d.sent();
                return [3 /*break*/, 6];
            case 5:
                for (_b = 0, _c = modules.sort(); _b < _c.length; _b++) {
                    module_1 = _c[_b];
                    directories.push((0, node_path_1.join)(installDir, root, module_1, "data", "languages"));
                }
                _d.label = 6;
            case 6:
                _i++;
                return [3 /*break*/, 1];
            case 7: return [2 /*return*/, directories];
        }
    });
}); };
/** Read at most the catalog limit; undefined marks an oversized file. */
var readLanguageDefinitionFile = function (path) { return __awaiter(void 0, void 0, void 0, function () {
    var file, _a, read, cause_2, cleanup;
    var _b, _c;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0: return [4 /*yield*/, retryLanguageFileCleanup()];
            case 1:
                _d.sent();
                _b = { path: path };
                _a = OwnedFileHandle_js_1.OwnedFileHandle.bind;
                return [4 /*yield*/, (0, promises_1.open)(path, "r")];
            case 2:
                file = (_b.owner = new (_a.apply(OwnedFileHandle_js_1.OwnedFileHandle, [void 0, _d.sent()]))(), _b);
                _d.label = 3;
            case 3:
                _d.trys.push([3, 5, , 6]);
                _c = {
                    ok: true
                };
                return [4 /*yield*/, (0, BoundedFileBytes_js_1.readBoundedFileBytes)(file.owner.handle, MAX_LDEFS_BYTES)];
            case 4:
                read = (_c.bytes = _d.sent(),
                    _c);
                return [3 /*break*/, 6];
            case 5:
                cause_2 = _d.sent();
                read = { ok: false, cause: cause_2 };
                return [3 /*break*/, 6];
            case 6: return [4 /*yield*/, closeLanguageFile(file)];
            case 7:
                cleanup = _d.sent();
                if (cleanup !== undefined)
                    throw new GhidraLanguageCatalogCleanupError([path], [cleanup], read.ok ? undefined : read.cause);
                if (!read.ok)
                    throw read.cause;
                return [2 /*return*/, read.bytes];
        }
    });
}); };
/** Read every language definition shipped by one Ghidra installation. */
var readGhidraLanguageCatalog = function (installDir) { return __awaiter(void 0, void 0, void 0, function () {
    var definitions, _i, _a, directory, entries, _b, _c, _d, entry, bytes;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0: 
            // Surface retained cleanup even when this catalog has no definitions to read.
            return [4 /*yield*/, retryLanguageFileCleanup()];
            case 1:
                // Surface retained cleanup even when this catalog has no definitions to read.
                _e.sent();
                definitions = [];
                _i = 0;
                return [4 /*yield*/, languageDirectories(installDir)];
            case 2:
                _a = _e.sent();
                _e.label = 3;
            case 3:
                if (!(_i < _a.length)) return [3 /*break*/, 12];
                directory = _a[_i];
                entries = void 0;
                _e.label = 4;
            case 4:
                _e.trys.push([4, 6, , 7]);
                return [4 /*yield*/, (0, promises_1.readdir)(directory)];
            case 5:
                entries = _e.sent();
                return [3 /*break*/, 7];
            case 6:
                _b = _e.sent();
                return [3 /*break*/, 11];
            case 7:
                _c = 0, _d = entries.sort();
                _e.label = 8;
            case 8:
                if (!(_c < _d.length)) return [3 /*break*/, 11];
                entry = _d[_c];
                if (!entry.endsWith(".ldefs"))
                    return [3 /*break*/, 10];
                return [4 /*yield*/, readLanguageDefinitionFile((0, node_path_1.join)(directory, entry))];
            case 9:
                bytes = _e.sent();
                if (bytes === undefined)
                    return [3 /*break*/, 10];
                // XML 1.0 section 4.3.3: a leading UTF-8 BOM is an encoding signature,
                // not document content; TextDecoder consumes it, Buffer#toString does not.
                definitions.push.apply(definitions, (0, exports.parseGhidraLanguageDefinitions)(new TextDecoder().decode(bytes)));
                _e.label = 10;
            case 10:
                _c++;
                return [3 /*break*/, 8];
            case 11:
                _i++;
                return [3 /*break*/, 3];
            case 12: return [2 /*return*/, definitions];
        }
    });
}); };
exports.readGhidraLanguageCatalog = readGhidraLanguageCatalog;
/**
 * Check a configured import language against the installation before launch,
 * so an unknown ID fails as configuration instead of as a failed import.
 */
var admitGhidraLanguageOverride = function (override, catalog, providerVersion) {
    var language = catalog.find(function (value) { return value.id === override.languageId; });
    if (language === undefined)
        return new configurationErrors_js_1.ConfigurationError("Invalid REA environment configuration", {
            settings: [
                {
                    setting: "REA_GHIDRA_LANGUAGE_ID",
                    constraint: "is not a language defined by Ghidra ".concat(providerVersion),
                },
            ],
        });
    if (override.compilerSpecId !== undefined &&
        !language.compilerSpecIds.includes(override.compilerSpecId))
        return new configurationErrors_js_1.ConfigurationError("Invalid REA environment configuration", {
            settings: [
                {
                    setting: "REA_GHIDRA_COMPILER_SPEC_ID",
                    constraint: "must be one of the selected language's compiler specs: ".concat(language.compilerSpecIds.join(", ")),
                },
            ],
        });
    return null;
};
exports.admitGhidraLanguageOverride = admitGhidraLanguageOverride;
