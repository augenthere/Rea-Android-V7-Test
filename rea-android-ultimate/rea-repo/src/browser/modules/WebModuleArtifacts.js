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
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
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
var _LocalWebModuleArtifacts_instances, _LocalWebModuleArtifacts_resources, _LocalWebModuleArtifacts_load;
Object.defineProperty(exports, "__esModule", { value: true });
exports.LocalWebModuleArtifacts = void 0;
var ArtifactResourceScope_js_1 = require("../../artifacts/ArtifactResourceScope.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var result_js_1 = require("../../domain/result.js");
var WebArtifactCleanup_js_1 = require("../WebArtifactCleanup.js");
var LocalWebScriptArtifacts_js_1 = require("../assets/LocalWebScriptArtifacts.js");
var WebArtifactReads_js_1 = require("../assets/WebArtifactReads.js");
/** Add an explicitly selected import map to a verified captured-script source. */
var LocalWebModuleArtifacts = /** @class */ (function () {
    function LocalWebModuleArtifacts(scripts, resources) {
        if (resources === void 0) { resources = scripts instanceof LocalWebScriptArtifacts_js_1.LocalWebScriptArtifacts
            ? scripts.resources
            : new ArtifactResourceScope_js_1.ArtifactResourceScope(); }
        _LocalWebModuleArtifacts_instances.add(this);
        _LocalWebModuleArtifacts_resources.set(this, void 0);
        __classPrivateFieldSet(this, _LocalWebModuleArtifacts_resources, resources, "f");
        this.scripts =
            scripts !== null && scripts !== void 0 ? scripts : new LocalWebScriptArtifacts_js_1.LocalWebScriptArtifacts("trace_web_module_imports", resources);
    }
    LocalWebModuleArtifacts.prototype.close = function () {
        return __awaiter(this, void 0, void 0, function () {
            var closeScript, results, failures, error;
            var _this = this;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        closeScript = this.scripts instanceof LocalWebScriptArtifacts_js_1.LocalWebScriptArtifacts &&
                            this.scripts.resources === __classPrivateFieldGet(this, _LocalWebModuleArtifacts_resources, "f")
                            ? undefined
                            : (_a = this.scripts.close) === null || _a === void 0 ? void 0 : _a.bind(this.scripts);
                        return [4 /*yield*/, Promise.allSettled(__spreadArray([
                                Promise.resolve().then(function () { return __classPrivateFieldGet(_this, _LocalWebModuleArtifacts_resources, "f").close(); })
                            ], (closeScript === undefined
                                ? []
                                : [Promise.resolve().then(closeScript)]), true))];
                    case 1:
                        results = _b.sent();
                        failures = results.flatMap(function (result, index) {
                            return result.status === "rejected"
                                ? [
                                    {
                                        cause: result.reason,
                                        resource: index === 0 ? "web module artifacts" : "web scripts",
                                    },
                                ]
                                : [];
                        });
                        error = (0, WebArtifactCleanup_js_1.webArtifactCleanupFailures)("web-module-artifacts", "trace_web_module_imports", failures);
                        if (error !== undefined)
                            throw error;
                        return [2 /*return*/];
                }
            });
        });
    };
    /** Read selected source and optional map without website requests. */
    LocalWebModuleArtifacts.prototype.load = function (input, options) {
        return __awaiter(this, void 0, void 0, function () {
            var cause_1;
            var _this = this;
            var _a, _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        _c.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, __classPrivateFieldGet(this, _LocalWebModuleArtifacts_resources, "f").run(function () { return __classPrivateFieldGet(_this, _LocalWebModuleArtifacts_instances, "m", _LocalWebModuleArtifacts_load).call(_this, input, options); })];
                    case 1: return [2 /*return*/, _c.sent()];
                    case 2:
                        cause_1 = _c.sent();
                        return [2 /*return*/, (0, result_js_1.err)((0, WebArtifactReads_js_1.webArtifactReadError)(cause_1, {
                                operation: "trace_web_module_imports",
                                field: input.import_map === undefined
                                    ? ["manifest_path"]
                                    : ["import_map", "path"],
                                targetPath: (_b = (_a = input.import_map) === null || _a === void 0 ? void 0 : _a.path) !== null && _b !== void 0 ? _b : input.manifest_path,
                                callerSelected: input.import_map !== undefined,
                            }, options === null || options === void 0 ? void 0 : options.signal))];
                    case 3: return [2 /*return*/];
                }
            });
        });
    };
    return LocalWebModuleArtifacts;
}());
exports.LocalWebModuleArtifacts = LocalWebModuleArtifacts;
_LocalWebModuleArtifacts_resources = new WeakMap(), _LocalWebModuleArtifacts_instances = new WeakSet(), _LocalWebModuleArtifacts_load = function _LocalWebModuleArtifacts_load(input, options) {
    return __awaiter(this, void 0, void 0, function () {
        var loaded, selected, data, importMap, cause_2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, this.scripts.load(input, options)];
                case 1:
                    loaded = _a.sent();
                    if (!loaded.ok)
                        return [2 /*return*/, loaded];
                    if (input.import_map === undefined)
                        return [2 /*return*/, (0, result_js_1.ok)(__assign(__assign({}, loaded.value), { importMap: null }))];
                    selected = input.import_map;
                    _a.label = 2;
                case 2:
                    _a.trys.push([2, 4, , 5]);
                    return [4 /*yield*/, (0, WebArtifactReads_js_1.readWebArtifactJson)(selected.path, 4 * 1024 * 1024, options === null || options === void 0 ? void 0 : options.signal, __classPrivateFieldGet(this, _LocalWebModuleArtifacts_resources, "f"))];
                case 3:
                    data = _a.sent();
                    importMap = {
                        file: {
                            path: selected.path,
                            sha256: data.sha256,
                            bytes: data.bytes.length,
                        },
                        baseUrl: selected.base_url,
                        value: jsonValue_js_1.jsonObjectSchema.parse(data.value),
                    };
                    return [2 /*return*/, (0, result_js_1.ok)(__assign(__assign({}, loaded.value), { importMap: importMap }))];
                case 4:
                    cause_2 = _a.sent();
                    return [2 /*return*/, (0, result_js_1.err)((0, WebArtifactReads_js_1.webArtifactReadError)(cause_2, {
                            operation: "trace_web_module_imports",
                            field: ["import_map", "path"],
                            targetPath: selected.path,
                            callerSelected: true,
                        }, options === null || options === void 0 ? void 0 : options.signal))];
                case 5: return [2 /*return*/];
            }
        });
    });
};
