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
exports.observeJavaScriptRuntime = exports.listJavaScriptRuntimeTargets = void 0;
var JavaScriptRuntimeObservationEvidence_js_1 = require("./JavaScriptRuntimeObservationEvidence.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var result_js_1 = require("../../domain/result.js");
var ProviderOperationExecution_js_1 = require("../ProviderOperationExecution.js");
var javascriptRuntimeObservation_js_1 = require("../../domain/javascript/javascriptRuntimeObservation.js");
/** List targets exposed by the explicitly selected loopback Inspector. */
var listJavaScriptRuntimeTargets = function (provider_1, input_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([provider_1, input_1], args_1, true), void 0, function (provider, input, options) {
        var ready, result, report;
        var _a;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    ready = requireProvider(provider, "list_javascript_runtime_targets");
                    if (!ready.ok)
                        return [2 /*return*/, ready];
                    if ((_a = options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("list_javascript_runtime_targets"))];
                    return [4 /*yield*/, ready.value.listTargets(input, options)];
                case 1:
                    result = _b.sent();
                    if (!result.ok)
                        return [2 /*return*/, result];
                    report = javascriptRuntimeObservation_js_1.javascriptRuntimeTargetListSchema.safeParse(result.value);
                    if (!report.success)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("list_javascript_runtime_targets", "Inspector returned a malformed target list.", { cause: report.error }))];
                    return [2 /*return*/, runtimeEvidence("list_javascript_runtime_targets", input, report.data, ready.value.identity(), options)];
            }
        });
    });
};
exports.listJavaScriptRuntimeTargets = listJavaScriptRuntimeTargets;
/** Observe one attach-only Inspector target selected by the request. */
var observeJavaScriptRuntime = function (provider_1, input_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([provider_1, input_1], args_1, true), void 0, function (provider, input, options) {
        var ready, result, partial, report_1, report;
        var _a;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    ready = requireProvider(provider, "observe_javascript_runtime");
                    if (!ready.ok)
                        return [2 /*return*/, ready];
                    if ((_a = options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("observe_javascript_runtime"))];
                    return [4 /*yield*/, ready.value.observe(input, options)];
                case 1:
                    result = _b.sent();
                    if (!result.ok) {
                        partial = result.error.partialObservation;
                        if (partial !== undefined &&
                            !("evidence_id" in partial) &&
                            !("kind" in partial)) {
                            report_1 = javascriptRuntimeObservation_js_1.javascriptRuntimeObservationSchema.safeParse(partial);
                            if (!report_1.success && result.error instanceof analysisErrorCore_js_1.AnalysisCancelledError)
                                return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("observe_javascript_runtime", "Inspector retained a malformed completed runtime observation.", { cause: report_1.error }))];
                            if (report_1.success)
                                result.error.partialObservation =
                                    (0, JavaScriptRuntimeObservationEvidence_js_1.createJavaScriptRuntimeObservationEvidence)("observe_javascript_runtime", input, report_1.data, ready.value.identity());
                        }
                        return [2 /*return*/, result];
                    }
                    report = javascriptRuntimeObservation_js_1.javascriptRuntimeObservationSchema.safeParse(result.value);
                    if (!report.success)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("observe_javascript_runtime", "Inspector returned a malformed runtime observation.", { cause: report.error }))];
                    return [2 /*return*/, runtimeEvidence("observe_javascript_runtime", input, report.data, ready.value.identity(), options)];
            }
        });
    });
};
exports.observeJavaScriptRuntime = observeJavaScriptRuntime;
var requireProvider = function (provider, operation) {
    return provider === undefined
        ? (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError("rea-v8-inspector", operation, "V8 Inspector observation provider is not configured"))
        : (0, result_js_1.ok)(provider);
};
var runtimeEvidence = function (operation, input, result, provider, options) {
    return (0, ProviderOperationExecution_js_1.completeProviderEvidence)((0, JavaScriptRuntimeObservationEvidence_js_1.createJavaScriptRuntimeObservationEvidence)(operation, input, result, provider), options.signal);
};
