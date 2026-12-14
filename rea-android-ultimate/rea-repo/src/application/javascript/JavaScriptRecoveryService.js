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
exports.JavaScriptRecoveryService = void 0;
var node_path_1 = require("node:path");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var evidence_js_1 = require("../../domain/evidence.js");
var javascriptRecovery_js_1 = require("../../domain/javascript/javascriptRecovery.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var inputIssueProjection_js_1 = require("../../domain/inputIssueProjection.js");
var result_js_1 = require("../../domain/result.js");
var OPERATION = "recover_javascript_sources";
/** Shared CLI/MCP parsing and Evidence for derived JavaScript artifacts. */
var JavaScriptRecoveryService = /** @class */ (function () {
    function JavaScriptRecoveryService(provider) {
        this.provider = provider;
    }
    JavaScriptRecoveryService.prototype.close = function () {
        var _a, _b, _c;
        return (_c = (_b = (_a = this.provider).close) === null || _b === void 0 ? void 0 : _b.call(_a)) !== null && _c !== void 0 ? _c : Promise.resolve();
    };
    /** Recover sources and bind the result to its original immutable input. */
    JavaScriptRecoveryService.prototype.recover = function (input, options) {
        return __awaiter(this, void 0, void 0, function () {
            var parsed, invalidPaths, invalidAdditional, selectedInputs, execution, result;
            var _a, _b, _c, _d, _e, _f, _g;
            return __generator(this, function (_h) {
                switch (_h.label) {
                    case 0:
                        if (((_a = options === null || options === void 0 ? void 0 : options.signal) === null || _a === void 0 ? void 0 : _a.aborted) === true)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION))];
                        parsed = javascriptRecovery_js_1.javascriptRecoveryInputSchema.safeParse(input);
                        if (!parsed.success)
                            return [2 /*return*/, (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(OPERATION, parsed.error.issues, input, {
                                    cause: parsed.error,
                                }))];
                        invalidPaths = ["path", "output_directory"].filter(function (field) { return !(0, node_path_1.isAbsolute)(parsed.data[field]); });
                        invalidAdditional = ((_b = parsed.data.additional_paths) !== null && _b !== void 0 ? _b : []).filter(function (additional) { return !(0, node_path_1.isAbsolute)(additional); });
                        if (invalidPaths.length > 0 || invalidAdditional.length > 0)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(OPERATION, undefined, __spreadArray(__spreadArray([], invalidPaths.map(function (field) { return ({
                                    path: [field],
                                    reason: "invalid_format",
                                    message: "".concat(field, " must be an absolute filesystem path on this host."),
                                }); }), true), invalidAdditional.map(function (additional) { return ({
                                    path: ["additional_paths"],
                                    reason: "invalid_format",
                                    message: "additional_paths entries must be absolute filesystem paths on this host: ".concat(additional),
                                }); }), true)))];
                        selectedInputs = new Set(__spreadArray([parsed.data.path], ((_c = parsed.data.additional_paths) !== null && _c !== void 0 ? _c : []), true).map(function (path) {
                            return (0, node_path_1.resolve)(path);
                        }));
                        if (selectedInputs.size !== 1 + ((_d = parsed.data.additional_paths) !== null && _d !== void 0 ? _d : []).length)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(OPERATION, undefined, [
                                    {
                                        path: ["additional_paths"],
                                        reason: "invalid_format",
                                        message: "additional_paths must not repeat path or each other.",
                                    },
                                ]))];
                        return [4 /*yield*/, this.provider.recover(parsed.data, options)];
                    case 1:
                        execution = _h.sent();
                        if (!execution.ok)
                            return [2 /*return*/, execution];
                        result = javascriptRecovery_js_1.javascriptRecoveryResultSchema.safeParse(execution.value.result);
                        if (!result.success || execution.value.subject === null)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Recovery did not return a valid result bound to the original source"))];
                        if (result.data.source.path !== parsed.data.path ||
                            ((_e = result.data.additional_sources) !== null && _e !== void 0 ? _e : []).length !==
                                ((_f = parsed.data.additional_paths) !== null && _f !== void 0 ? _f : []).length ||
                            ((_g = parsed.data.additional_paths) !== null && _g !== void 0 ? _g : []).some(function (path, index) { var _a, _b; return ((_b = (_a = result.data.additional_sources) === null || _a === void 0 ? void 0 : _a[index]) === null || _b === void 0 ? void 0 : _b.path) !== path; }) ||
                            execution.value.subject.path !== result.data.source.path ||
                            execution.value.subject.sha256 !== result.data.source.sha256 ||
                            execution.value.provider.id !== result.data.engine.id ||
                            execution.value.provider.version !== result.data.engine.version)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Recovery source or engine identity disagrees with its Evidence binding"))];
                        return [2 /*return*/, (0, result_js_1.ok)((0, evidence_js_1.createEvidence)(execution.value.subject, execution.value.provider, {
                                operation: OPERATION,
                                parameters: jsonValue_js_1.jsonObjectSchema.parse(parsed.data),
                                result: jsonValue_js_1.jsonValueSchema.parse(result.data),
                                rawResult: execution.value.rawResult,
                                locations: execution.value.locations,
                                limitations: execution.value.limitations,
                                confidence: "derived",
                                authority: "shipped-artifact",
                            }))];
                }
            });
        });
    };
    return JavaScriptRecoveryService;
}());
exports.JavaScriptRecoveryService = JavaScriptRecoveryService;
