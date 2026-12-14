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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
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
exports.analyzeJavaScriptApplicationValidated = exports.analyzeJavaScriptApplication = void 0;
var zod_1 = require("zod");
var ArtifactReader_js_1 = require("../../artifacts/ArtifactReader.js");
var javascriptApplicationAnalysis_js_1 = require("../../domain/javascript/javascriptApplicationAnalysis.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var artifactOperationError_js_1 = require("../../domain/artifactOperationError.js");
var analysisErrorBase_js_1 = require("../../domain/analysisErrorBase.js");
var inputIssueProjection_js_1 = require("../../domain/inputIssueProjection.js");
var result_js_1 = require("../../domain/result.js");
var providerAdapterError_js_1 = require("../../domain/providerAdapterError.js");
var JavaScriptApplicationEvidence_js_1 = require("./JavaScriptApplicationEvidence.js");
var JavaScriptAnalysisControl_js_1 = require("./JavaScriptAnalysisControl.js");
var JavaScriptArtifactReconstruction_js_1 = require("./JavaScriptArtifactReconstruction.js");
var InvestigationProviders_js_1 = require("../InvestigationProviders.js");
var OPERATION = "analyze_javascript_application";
/** Statically analyze one local JavaScript/Electron application. */
var analyzeJavaScriptApplication = function (rawInput_1, scope_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([rawInput_1, scope_1], args_1, true), void 0, function (rawInput, scope, options) {
        var parsed;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_a) {
            parsed = javascriptApplicationAnalysis_js_1.analyzeJavaScriptApplicationInputSchema.safeParse(rawInput);
            if (!parsed.success)
                return [2 /*return*/, (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(OPERATION, parsed.error.issues, rawInput))];
            return [2 /*return*/, (0, exports.analyzeJavaScriptApplicationValidated)(parsed.data, scope, options)];
        });
    });
};
exports.analyzeJavaScriptApplication = analyzeJavaScriptApplication;
/** Analyze input already parsed by a trusted adapter boundary. */
var analyzeJavaScriptApplicationValidated = function (input_1, scope_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([input_1, scope_1], args_1, true), void 0, function (input, scope, options) {
        var reconstructed, result, evidence, summary, application, cause_1, summary, application, _a, completionCause_1;
        var _b, _c, _d, _e;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_f) {
            switch (_f.label) {
                case 0:
                    _f.trys.push([0, 12, , 21]);
                    (0, JavaScriptAnalysisControl_js_1.assertJavaScriptAnalysisActive)(options.signal);
                    return [4 /*yield*/, ((_b = options.progress) === null || _b === void 0 ? void 0 : _b.report({
                            phase: "analyze_javascript_application",
                            completed: 0,
                            total: 1,
                            message: "Inventorying and parsing application artifacts",
                        }))];
                case 1:
                    _f.sent();
                    return [4 /*yield*/, (0, JavaScriptAnalysisControl_js_1.checkpointJavaScriptAnalysis)(options.signal)];
                case 2:
                    _f.sent();
                    return [4 /*yield*/, (0, JavaScriptArtifactReconstruction_js_1.reconstructJavaScriptArtifact)(input, scope, options.signal, options.progress)];
                case 3:
                    reconstructed = _f.sent();
                    summary = reconstructed.electron_summary, application = __rest(reconstructed, ["electron_summary"]);
                    return [4 /*yield*/, ((_c = options.progress) === null || _c === void 0 ? void 0 : _c.report({
                            phase: "validate_javascript_application_result",
                            completed: 0,
                            total: 1,
                            message: "Validating result metadata and cross-graph bindings",
                        }))];
                case 4:
                    _f.sent();
                    return [4 /*yield*/, (0, JavaScriptAnalysisControl_js_1.checkpointJavaScriptAnalysis)(options.signal)];
                case 5:
                    _f.sent();
                    return [4 /*yield*/, (0, JavaScriptAnalysisControl_js_1.completeJavaScriptAnalysisSteps)((0, javascriptApplicationAnalysis_js_1.parseOwnedJavaScriptApplicationAnalysisSteps)(__assign(__assign({}, application), { summary: summary, limitations: reconstructed.graph.limitations })), options.signal)];
                case 6:
                    result = _f.sent();
                    return [4 /*yield*/, ((_d = options.progress) === null || _d === void 0 ? void 0 : _d.report({
                            phase: "create_javascript_application_evidence",
                            completed: 0,
                            total: 1,
                            message: "Creating and hashing application analysis Evidence",
                        }))];
                case 7:
                    _f.sent();
                    return [4 /*yield*/, (0, JavaScriptAnalysisControl_js_1.checkpointJavaScriptAnalysis)(options.signal)];
                case 8:
                    _f.sent();
                    return [4 /*yield*/, (0, JavaScriptApplicationEvidence_js_1.createOwnedJavaScriptApplicationEvidenceCooperatively)(input, result, options.signal, options.progress)];
                case 9:
                    evidence = _f.sent();
                    return [4 /*yield*/, (0, JavaScriptAnalysisControl_js_1.checkpointJavaScriptAnalysis)(options.signal)];
                case 10:
                    _f.sent();
                    return [4 /*yield*/, ((_e = options.progress) === null || _e === void 0 ? void 0 : _e.report({
                            phase: "analyze_javascript_application",
                            completed: 1,
                            total: 1,
                            message: "Application graph and Electron boundaries reconstructed",
                            terminal: true,
                        }))];
                case 11:
                    _f.sent();
                    (0, JavaScriptAnalysisControl_js_1.assertJavaScriptAnalysisActive)(options.signal);
                    return [2 /*return*/, (0, result_js_1.ok)(evidence)];
                case 12:
                    cause_1 = _f.sent();
                    if (!(cause_1 instanceof ArtifactReader_js_1.ArtifactReaderFailure &&
                        cause_1.reason === "cancelled" &&
                        reconstructed !== undefined)) return [3 /*break*/, 20];
                    _f.label = 13;
                case 13:
                    _f.trys.push([13, 19, , 20]);
                    if (!(result === undefined)) return [3 /*break*/, 15];
                    summary = reconstructed.electron_summary, application = __rest(reconstructed, ["electron_summary"]);
                    return [4 /*yield*/, (0, JavaScriptAnalysisControl_js_1.completeJavaScriptAnalysisSteps)((0, javascriptApplicationAnalysis_js_1.parseOwnedJavaScriptApplicationAnalysisSteps)(__assign(__assign({}, application), { summary: summary, limitations: reconstructed.graph.limitations })))];
                case 14:
                    result = _f.sent();
                    _f.label = 15;
                case 15:
                    if (!(evidence !== null && evidence !== void 0)) return [3 /*break*/, 16];
                    _a = evidence;
                    return [3 /*break*/, 18];
                case 16: return [4 /*yield*/, (0, JavaScriptApplicationEvidence_js_1.createOwnedJavaScriptApplicationEvidenceCooperatively)(input, result)];
                case 17:
                    _a = (evidence = _f.sent());
                    _f.label = 18;
                case 18:
                    _a;
                    return [2 /*return*/, (0, result_js_1.err)(artifactFailureToOperationError(cause_1).retainPartialObservation(evidence))];
                case 19:
                    completionCause_1 = _f.sent();
                    // A validation or Evidence failure while finishing the partial result
                    // remains the primary failure instead of being hidden by cancellation.
                    cause_1 = completionCause_1;
                    return [3 /*break*/, 20];
                case 20:
                    // Preserve execution constraints and their completed partial Evidence.
                    if (cause_1 instanceof analysisErrorBase_js_1.AnalysisError)
                        return [2 /*return*/, (0, result_js_1.err)(cause_1)];
                    if (cause_1 instanceof ArtifactReader_js_1.ArtifactReaderFailure)
                        return [2 /*return*/, (0, result_js_1.err)(artifactFailureToOperationError(cause_1))];
                    if (cause_1 instanceof zod_1.z.ZodError)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, describeResultSchemaFailure(cause_1), {
                                cause: cause_1,
                            }))];
                    if (cause_1 instanceof Error &&
                        "code" in cause_1 &&
                        typeof cause_1.code === "string" &&
                        FILESYSTEM_ERROR_CODES.has(cause_1.code))
                        return [2 /*return*/, (0, result_js_1.err)(new artifactOperationError_js_1.ArtifactOperationError(OPERATION, "io"))];
                    return [2 /*return*/, (0, result_js_1.err)(new providerAdapterError_js_1.ProviderAdapterError(InvestigationProviders_js_1.JAVASCRIPT_APPLICATION_PROVIDER.id, OPERATION, {
                            cause: cause_1,
                            diagnostics: {
                                input_path: input.input_path,
                                error_name: cause_1 instanceof Error ? cause_1.name : "UnknownError",
                                error_message: cause_1 instanceof Error
                                    ? cause_1.message
                                    : typeof cause_1 === "string"
                                        ? cause_1
                                        : "JavaScript analysis failed with a non-Error value",
                            },
                        }))];
                case 21: return [2 /*return*/];
            }
        });
    });
};
exports.analyzeJavaScriptApplicationValidated = analyzeJavaScriptApplicationValidated;
var artifactFailureToOperationError = function (cause) {
    return new artifactOperationError_js_1.ArtifactOperationError(OPERATION, cause.reason, cause.details, cause.message, __assign(__assign({ cause: cause }, (cause.cleanup === undefined ? {} : { cleanup: cause.cleanup })), (cause.partialObservation === undefined
        ? {}
        : { partialObservation: cause.partialObservation })));
};
var describeResultSchemaFailure = function (cause) {
    var issue = cause.issues[0];
    if (issue === undefined)
        return "Result schema rejected an unknown issue";
    var path = issue.path.flatMap(function (part) {
        return typeof part === "string" || typeof part === "number" ? [part] : [];
    });
    var pointer = path.length === 0
        ? "/"
        : "/".concat(path.map(function (part) { return escapePointerPart(String(part)); }).join("/"));
    return "Result schema rejected ".concat(String(cause.issues.length), " ").concat(cause.issues.length === 1 ? "issue" : "issues", " at ").concat(pointer, " (").concat(issue.code, ")");
};
var escapePointerPart = function (part) {
    return part.replaceAll("~", "~0").replaceAll("/", "~1");
};
var FILESYSTEM_ERROR_CODES = new Set([
    "ENOENT",
    "EACCES",
    "EPERM",
    "ENOTDIR",
    "EISDIR",
    "EIO",
    "ELOOP",
    "ENAMETOOLONG",
    "EMFILE",
    "ENFILE",
    "ENOSPC",
    "EROFS",
]);
