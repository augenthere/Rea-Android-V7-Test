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
exports.captureBrowserScenario = void 0;
var BrowserScenarioEvidence_js_1 = require("./BrowserScenarioEvidence.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var result_js_1 = require("../domain/result.js");
var browserScenarioCapture_js_1 = require("../domain/browserScenarioCapture.js");
var ProviderOperationExecution_js_1 = require("./ProviderOperationExecution.js");
var OPERATION = "capture_browser_scenario";
var PROVIDER_ID = "rea-playwright-browser-scenario";
/** Execute one controlled browser scenario using its explicit request scope. */
var captureBrowserScenario = function (provider_1, scenario_1) {
    var args_1 = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        args_1[_i - 2] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([provider_1, scenario_1], args_1, true), void 0, function (provider, scenario, options) {
        var captured, partial, report_1, report;
        var _a;
        if (options === void 0) { options = {}; }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (provider === undefined)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(PROVIDER_ID, OPERATION, "browser scenario provider is not configured"))];
                    if ((_a = options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(OPERATION))];
                    return [4 /*yield*/, provider.captureScenario(scenario, options)];
                case 1:
                    captured = _b.sent();
                    if (!captured.ok) {
                        partial = captured.error.partialObservation;
                        if (partial !== undefined &&
                            "kind" in partial &&
                            partial.kind === "browser-scenario-observation") {
                            report_1 = browserScenarioCapture_js_1.browserScenarioCaptureSchema.safeParse(partial.capture);
                            if (report_1.success &&
                                report_1.data.steps.every(function (_a) {
                                    var status = _a.status;
                                    return status === "completed";
                                })) {
                                captured.error.partialObservation = (0, BrowserScenarioEvidence_js_1.createBrowserScenarioEvidence)(scenario, report_1.data, provider.identity());
                            }
                            else if (!report_1.success) {
                                if (captured.error instanceof analysisErrorCore_js_1.AnalysisCancelledError)
                                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Browser scenario provider retained a malformed completed capture.", { cause: report_1.error }))];
                                return [2 /*return*/, captured];
                            }
                        }
                        return [2 /*return*/, captured];
                    }
                    report = browserScenarioCapture_js_1.browserScenarioCaptureSchema.safeParse(captured.value);
                    if (!report.success)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(OPERATION, "Browser scenario provider returned a malformed completed capture.", { cause: report.error }))];
                    return [2 /*return*/, (0, ProviderOperationExecution_js_1.completeProviderEvidence)((0, BrowserScenarioEvidence_js_1.createBrowserScenarioEvidence)(scenario, report.data, provider.identity()), options.signal)];
            }
        });
    });
};
exports.captureBrowserScenario = captureBrowserScenario;
