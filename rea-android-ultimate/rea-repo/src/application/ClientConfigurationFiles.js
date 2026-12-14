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
exports.readEffectiveClientRegistrationConfiguration = exports.effectiveClientConfiguration = exports.readClientConfigurationFiles = exports.readConfigurationFile = exports.readConfigurationText = void 0;
var result_js_1 = require("../domain/result.js");
var RegularFileRead_js_1 = require("./RegularFileRead.js");
var ClientConfigurationDocument_js_1 = require("./ClientConfigurationDocument.js");
var ClientRegistrationEnvironment_js_1 = require("./ClientRegistrationEnvironment.js");
var invalidEnvironment = function (path, error) { return ({
    kind: "malformed",
    path: path,
    detail: "Configuration ".concat(path, " has an invalid REA server environment: ").concat(error.settings.map(function (_a) {
        var setting = _a.setting, constraint = _a.constraint;
        return "".concat(setting, ": ").concat(constraint);
    }).join("; "), ". Repair it before rerunning setup."),
}); };
/** Preserve named read failures and distinguish a missing source from an empty file. */
var readConfigurationText = function (path, resources) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, cause_1;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 2, , 3]);
                _a = result_js_1.ok;
                return [4 /*yield*/, (0, RegularFileRead_js_1.readRegularFileText)(path, resources === undefined ? {} : { resources: resources })];
            case 1: return [2 /*return*/, _a.apply(void 0, [_b.sent()])];
            case 2:
                cause_1 = _b.sent();
                if (cause_1 instanceof Error && "code" in cause_1 && cause_1.code === "ENOENT")
                    return [2 /*return*/, (0, result_js_1.ok)(undefined)];
                return [2 /*return*/, (0, result_js_1.err)(__assign({ kind: "unreadable", path: path, detail: "Configuration ".concat(path, " could not be read: ").concat(cause_1 instanceof Error ? cause_1.message : String(cause_1)) }, (cause_1 instanceof RegularFileRead_js_1.RegularFileCleanupFailure
                        ? { cleanupFailure: cause_1 }
                        : {})))];
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.readConfigurationText = readConfigurationText;
/** Read and parse one configuration at its source boundary. */
var readConfigurationFile = function (path, format, resources) { return __awaiter(void 0, void 0, void 0, function () {
    var source, content;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, exports.readConfigurationText)(path, resources)];
            case 1:
                source = _a.sent();
                if (!source.ok)
                    return [2 /*return*/, source];
                content = source.value;
                if (content === undefined)
                    return [2 /*return*/, (0, result_js_1.ok)(undefined)];
                try {
                    return [2 /*return*/, (0, result_js_1.ok)((0, ClientConfigurationDocument_js_1.parseClientConfiguration)(content, format))];
                }
                catch (cause) {
                    return [2 /*return*/, (0, result_js_1.err)({
                            kind: "malformed",
                            path: path,
                            detail: "Configuration ".concat(path, " is malformed: ").concat(cause instanceof Error ? cause.message : String(cause)),
                        })];
                }
                return [2 /*return*/];
        }
    });
}); };
exports.readConfigurationFile = readConfigurationFile;
/** Read every applicable user file; malformed lower-priority files also stop setup. */
var readClientConfigurationFiles = function (client, resources) { return __awaiter(void 0, void 0, void 0, function () {
    var documents, _i, _a, path, document_1, environment_1, environment;
    var _b;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                documents = [];
                _i = 0, _a = (_b = client.configPaths) !== null && _b !== void 0 ? _b : [client.configPath];
                _c.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 4];
                path = _a[_i];
                return [4 /*yield*/, (0, exports.readConfigurationFile)(path, client.format, resources)];
            case 2:
                document_1 = _c.sent();
                if (!document_1.ok)
                    return [2 /*return*/, document_1];
                if (document_1.value !== undefined) {
                    environment_1 = (0, ClientRegistrationEnvironment_js_1.clientRegistrationEnvironment)(document_1.value, {}, "fragment");
                    if (!environment_1.ok)
                        return [2 /*return*/, (0, result_js_1.err)(invalidEnvironment(path, environment_1.error))];
                    documents.push(__assign(__assign({}, document_1.value), { sourcePath: path }));
                }
                _c.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4:
                environment = (0, ClientRegistrationEnvironment_js_1.clientRegistrationEnvironment)((0, exports.effectiveClientConfiguration)(documents));
                if (!environment.ok)
                    return [2 /*return*/, (0, result_js_1.err)(invalidEnvironment(client.configPath, environment.error))];
                return [2 /*return*/, (0, result_js_1.ok)(documents)];
        }
    });
}); };
exports.readClientConfigurationFiles = readClientConfigurationFiles;
/** OpenCode merges server objects in file order, replacing arrays and scalar values. */
var mergeConfigurationValue = function (previous, next) {
    if (!isObject(previous) || !isObject(next))
        return next;
    return Object.fromEntries(__spreadArray([], new Set(__spreadArray(__spreadArray([], Object.keys(previous), true), Object.keys(next), true)), true).map(function (key) { return [
        key,
        Object.hasOwn(next, key)
            ? mergeConfigurationValue(previous[key], next[key])
            : previous[key],
    ]; }));
};
var isObject = function (value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
};
/** Project a client's effective user registration without modifying its source files. */
var effectiveClientConfiguration = function (sources, target) {
    var _a;
    var documents = target === undefined
        ? sources
        : ((_a = target.client.configPaths) !== null && _a !== void 0 ? _a : [target.client.configPath]).flatMap(function (path) {
            var document = path === target.client.configPath
                ? target.document
                : sources.find(function (_a) {
                    var sourcePath = _a.sourcePath;
                    return sourcePath === path;
                });
            return document === undefined ? [] : [document];
        });
    var last = documents.at(-1);
    if (last === undefined)
        return undefined;
    if (documents.length === 1)
        return last;
    var servers = {};
    for (var _i = 0, documents_1 = documents; _i < documents_1.length; _i++) {
        var document_2 = documents_1[_i];
        var names = new Set(__spreadArray(__spreadArray([], Object.keys(document_2.legacyServers), true), Object.keys(document_2.servers), true));
        for (var _b = 0, names_1 = names; _b < names_1.length; _b++) {
            var name_1 = names_1[_b];
            servers[name_1] = mergeConfigurationValue(servers[name_1], (0, ClientConfigurationDocument_js_1.effectiveClientServer)(document_2, name_1));
        }
    }
    return __assign(__assign({}, last), { servers: servers, legacyServers: {} });
};
exports.effectiveClientConfiguration = effectiveClientConfiguration;
/** Read the configuration ZCode will load, preserving its same-scope fallback rule. */
var readEffectiveClientRegistrationConfiguration = function (client, resources) { return __awaiter(void 0, void 0, void 0, function () {
    var nativeSources, nativeDocument, fallbackPath, fallbackClient, fallbackSources, fallbackDocument;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, exports.readClientConfigurationFiles)(client, resources)];
            case 1:
                nativeSources = _a.sent();
                if (!nativeSources.ok)
                    return [2 /*return*/, nativeSources];
                nativeDocument = (0, exports.effectiveClientConfiguration)(nativeSources.value);
                fallbackPath = client.format === "zcode" ? client.zcodeFallbackPath : undefined;
                if (fallbackPath === undefined ||
                    (nativeDocument !== undefined &&
                        Object.keys(nativeDocument.servers).length > 0))
                    return [2 /*return*/, (0, result_js_1.ok)({ document: nativeDocument, configPath: client.configPath })];
                fallbackClient = __assign(__assign({}, client), { configPath: fallbackPath, configPaths: [fallbackPath], format: "zcode_fallback" });
                return [4 /*yield*/, (0, exports.readClientConfigurationFiles)(fallbackClient, resources)];
            case 2:
                fallbackSources = _a.sent();
                if (!fallbackSources.ok)
                    return [2 /*return*/, fallbackSources];
                fallbackDocument = (0, exports.effectiveClientConfiguration)(fallbackSources.value);
                return [2 /*return*/, (0, result_js_1.ok)(fallbackDocument === undefined
                        ? { document: nativeDocument, configPath: client.configPath }
                        : { document: fallbackDocument, configPath: fallbackPath })];
        }
    });
}); };
exports.readEffectiveClientRegistrationConfiguration = readEffectiveClientRegistrationConfiguration;
