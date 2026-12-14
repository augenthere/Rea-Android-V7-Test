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
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebRuntimeService = void 0;
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var evidence_js_1 = require("../domain/evidence.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var inputIssueProjection_js_1 = require("../domain/inputIssueProjection.js");
var result_js_1 = require("../domain/result.js");
var webExecution_js_1 = require("../domain/webExecution.js");
var webEventListeners_js_1 = require("../domain/webEventListeners.js");
var ProviderOperationExecution_js_1 = require("./ProviderOperationExecution.js");
/** Shared public workflows keep instrumentation and listener inspection independently selectable. */
var WebRuntimeService = /** @class */ (function () {
    function WebRuntimeService(provider) {
        this.provider = provider;
    }
    /** Observe externally triggered execution; selection authorizes the declared instrumentation. */
    WebRuntimeService.prototype.observe = function (rawInput, options) {
        return __awaiter(this, void 0, void 0, function () {
            var operation, parsed, result, partial, verifiedPartial, evidence, verified;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        operation = "observe_web_execution";
                        parsed = parseInput(webExecution_js_1.observeWebExecutionInputSchema, rawInput, operation, options);
                        if (!parsed.ok)
                            return [2 /*return*/, parsed];
                        return [4 /*yield*/, this.provider.observeExecution(parsed.value, options)];
                    case 1:
                        result = _a.sent();
                        if (!result.ok) {
                            partial = result.error.partialObservation;
                            if (partial !== undefined &&
                                !("evidence_id" in partial) &&
                                "instrumentation" in partial &&
                                "window" in partial) {
                                verifiedPartial = webExecution_js_1.webExecutionSchema.safeParse(partial);
                                if (verifiedPartial.success) {
                                    evidence = this.evidence(operation, parsed.value, verifiedPartial.data);
                                    if (evidence.ok)
                                        result.error.partialObservation = evidence.value;
                                    else if (result.error instanceof analysisErrorCore_js_1.AnalysisCancelledError)
                                        return [2 /*return*/, evidence];
                                }
                                else if (result.error instanceof analysisErrorCore_js_1.AnalysisCancelledError)
                                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, "Provider retained a malformed completed execution observation.", { cause: verifiedPartial.error }))];
                            }
                            return [2 /*return*/, result];
                        }
                        verified = webExecution_js_1.webExecutionSchema.safeParse(result.value);
                        if (!verified.success)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, verified.error.message))];
                        if (verified.data.target.target_id !== parsed.value.target_id ||
                            verified.data.window.requested_ms !== parsed.value.observation_ms)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, "Provider changed the selected target or requested window."))];
                        return [2 /*return*/, this.evidence(operation, parsed.value, verified.data, options)];
                }
            });
        });
    };
    /** Inspect one selected node's listener declarations without dispatching an event. */
    WebRuntimeService.prototype.inspect = function (rawInput, options) {
        return __awaiter(this, void 0, void 0, function () {
            var operation, parsed, result, partial, verifiedPartial, evidence, verified;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        operation = "inspect_web_event_listeners";
                        parsed = parseInput(webEventListeners_js_1.inspectWebEventListenersInputSchema, rawInput, operation, options);
                        if (!parsed.ok)
                            return [2 /*return*/, parsed];
                        return [4 /*yield*/, this.provider.inspectEventListeners(parsed.value, options)];
                    case 1:
                        result = _a.sent();
                        if (!result.ok) {
                            partial = result.error.partialObservation;
                            if (partial !== undefined &&
                                !("evidence_id" in partial) &&
                                "selected_node" in partial &&
                                "listeners" in partial) {
                                verifiedPartial = webEventListeners_js_1.webEventListenersSchema.safeParse(partial);
                                if (verifiedPartial.success) {
                                    evidence = this.evidence(operation, parsed.value, verifiedPartial.data);
                                    if (evidence.ok)
                                        result.error.partialObservation = evidence.value;
                                    else if (result.error instanceof analysisErrorCore_js_1.AnalysisCancelledError)
                                        return [2 /*return*/, evidence];
                                }
                                else if (result.error instanceof analysisErrorCore_js_1.AnalysisCancelledError)
                                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, "Provider retained malformed completed event-listener data.", { cause: verifiedPartial.error }))];
                            }
                            return [2 /*return*/, result];
                        }
                        verified = webEventListeners_js_1.webEventListenersSchema.safeParse(result.value);
                        if (!verified.success)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, verified.error.message))];
                        if (verified.data.target.target_id !== parsed.value.target_id ||
                            verified.data.selected_node.selector !== parsed.value.selector)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, "Provider changed the selected target or node selector."))];
                        return [2 /*return*/, this.evidence(operation, parsed.value, verified.data, options)];
                }
            });
        });
    };
    WebRuntimeService.prototype.evidence = function (operation, input, result, options) {
        if (input.allowed_origins.length > 0 &&
            !input.allowed_origins.includes(result.target.origin))
            return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, "Provider returned a document outside the selected origin scope."));
        return (0, ProviderOperationExecution_js_1.completeProviderEvidence)((0, evidence_js_1.createEvidence)(undefined, this.provider.identity(), {
            predicateType: "rea.".concat(operation.replaceAll("_", "-")),
            operation: operation,
            parameters: jsonValue_js_1.jsonObjectSchema.parse(input),
            result: result,
            confidence: "observed",
            authority: "external-service",
            limitations: result.limitations,
        }), options === null || options === void 0 ? void 0 : options.signal);
    };
    return WebRuntimeService;
}());
exports.WebRuntimeService = WebRuntimeService;
var parseInput = function (schema, rawInput, operation, options) {
    var _a;
    if ((_a = options === null || options === void 0 ? void 0 : options.signal) === null || _a === void 0 ? void 0 : _a.aborted)
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError(operation));
    var parsed = schema.safeParse(rawInput);
    return parsed.success
        ? (0, result_js_1.ok)(parsed.data)
        : (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(operation, parsed.error.issues, rawInput, {
            cause: parsed.error,
        }));
};
