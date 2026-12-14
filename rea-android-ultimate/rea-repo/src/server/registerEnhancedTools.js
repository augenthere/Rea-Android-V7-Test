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
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerEnhancedTools = void 0;
var EnhancedTools_js_1 = require("../application/EnhancedTools.js");
var WorkflowEvidence_js_1 = require("../application/WorkflowEvidence.js");
var toolContracts_js_1 = require("../contracts/toolContracts.js");
var mcpProgress_js_1 = require("./mcpProgress.js");
var toolLogging_js_1 = require("./toolLogging.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
var FunctionAnalysisEvidence_js_1 = require("../application/FunctionAnalysisEvidence.js");
/** Register composed workflows against the same port as direct bridge tools. */
// oxlint-disable-next-line max-lines-per-function -- direct SDK calls retain each schema-handler type correlation.
var registerEnhancedTools = function (server, options) {
    var registration = __assign(__assign({}, options), { delivery: server.delivery });
    var nativeDispatchMetadata = (0, toolContracts_js_1.toolContract)("inspect_native_dispatch_metadata");
    var objcClasses = (0, toolContracts_js_1.toolContract)("get_objc_classes");
    var objcProtocols = (0, toolContracts_js_1.toolContract)("get_objc_protocols");
    var batchDecompile = (0, toolContracts_js_1.toolContract)("batch_decompile");
    var callGraph = (0, toolContracts_js_1.toolContract)("get_call_graph");
    var swiftTypes = (0, toolContracts_js_1.toolContract)("analyze_swift_types");
    var xrefsToName = (0, toolContracts_js_1.toolContract)("find_xrefs_to_name");
    var binaryOverview = (0, toolContracts_js_1.toolContract)("binary_overview");
    var analyzeFunction = (0, toolContracts_js_1.toolContract)("analyze_function");
    var inspectNativeApi = (0, toolContracts_js_1.toolContract)("inspect_native_api");
    var traceFeature = (0, toolContracts_js_1.toolContract)("trace_feature");
    var traceCallPath = (0, toolContracts_js_1.toolContract)("trace_call_path");
    var traceNativeUiAction = (0, toolContracts_js_1.toolContract)("trace_native_ui_action");
    var traceNativeValues = (0, toolContracts_js_1.toolContract)("trace_native_values");
    server.registerTool(traceNativeValues.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(traceNativeValues), function (input, context) {
        return executeEnhancedTool(registration, traceNativeValues, {
            validatedCall: { name: "trace_native_values", input: input },
            context: context,
        });
    });
    server.registerTool(nativeDispatchMetadata.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(nativeDispatchMetadata), function (input, context) {
        return executeEnhancedTool(registration, nativeDispatchMetadata, {
            validatedCall: { name: "inspect_native_dispatch_metadata", input: input },
            context: context,
        });
    });
    server.registerTool(objcClasses.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(objcClasses), function (input, context) {
        return executeEnhancedTool(registration, objcClasses, {
            validatedCall: { name: "get_objc_classes", input: input },
            context: context,
        });
    });
    server.registerTool(objcProtocols.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(objcProtocols), function (input, context) {
        return executeEnhancedTool(registration, objcProtocols, {
            validatedCall: { name: "get_objc_protocols", input: input },
            context: context,
        });
    });
    server.registerTool(batchDecompile.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(batchDecompile), function (input, context) {
        return executeEnhancedTool(registration, batchDecompile, {
            validatedCall: { name: "batch_decompile", input: input },
            context: context,
        });
    });
    server.registerTool(callGraph.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(callGraph), function (input, context) {
        return executeEnhancedTool(registration, callGraph, {
            validatedCall: { name: "get_call_graph", input: input },
            context: context,
        });
    });
    server.registerTool(swiftTypes.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(swiftTypes), function (input, context) {
        return executeEnhancedTool(registration, swiftTypes, {
            validatedCall: { name: "analyze_swift_types", input: input },
            context: context,
        });
    });
    server.registerTool(xrefsToName.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(xrefsToName), function (input, context) {
        return executeEnhancedTool(registration, xrefsToName, {
            validatedCall: { name: "find_xrefs_to_name", input: input },
            context: context,
        });
    });
    server.registerTool(binaryOverview.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(binaryOverview), function (input, context) {
        return executeEnhancedTool(registration, binaryOverview, {
            validatedCall: { name: "binary_overview", input: input },
            context: context,
        });
    });
    server.registerTool(analyzeFunction.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(analyzeFunction), function (input, context) {
        return executeEnhancedTool(registration, analyzeFunction, {
            validatedCall: { name: "analyze_function", input: input },
            context: context,
        });
    });
    server.registerTool(inspectNativeApi.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(inspectNativeApi), function (input, context) {
        return executeEnhancedTool(registration, inspectNativeApi, {
            validatedCall: { name: "inspect_native_api", input: input },
            context: context,
        });
    });
    server.registerTool(traceFeature.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(traceFeature), function (input, context) {
        return executeEnhancedTool(registration, traceFeature, {
            validatedCall: { name: "trace_feature", input: input },
            context: context,
        });
    });
    server.registerTool(traceCallPath.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(traceCallPath), function (input, context) {
        return executeEnhancedTool(registration, traceCallPath, {
            validatedCall: { name: "trace_call_path", input: input },
            context: context,
        });
    });
    server.registerTool(traceNativeUiAction.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(traceNativeUiAction), function (input, context) {
        return executeEnhancedTool(registration, traceNativeUiAction, {
            validatedCall: { name: "trace_native_ui_action", input: input },
            context: context,
        });
    });
};
exports.registerEnhancedTools = registerEnhancedTools;
var executeEnhancedTool = function (registration, contract, request) { return __awaiter(void 0, void 0, void 0, function () {
    var admitted;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, registration.withAdmittedAnalysis(request.validatedCall.name, request.context.mcpReq.signal, function (admittedAnalysis) { return __awaiter(void 0, void 0, void 0, function () {
                    var validatedCall, context, name, progress, parsedInput, parameters, analysis, result, evidence, recorded, workflowRecord, snapshot, unknowns;
                    var _a, _b, _c, _d, _e;
                    return __generator(this, function (_f) {
                        switch (_f.label) {
                            case 0:
                                validatedCall = request.validatedCall, context = request.context;
                                name = validatedCall.name;
                                progress = (0, mcpProgress_js_1.mcpProgressReporter)(context);
                                return [4 /*yield*/, progress.report({
                                        phase: name,
                                        completed: 0,
                                        total: 1,
                                        message: "started",
                                    })];
                            case 1:
                                _f.sent();
                                parsedInput = validatedCall.input;
                                parameters = jsonParameters(parsedInput);
                                if (name === "analyze_function")
                                    return [2 /*return*/, executeFunctionTool(admittedAnalysis, registration, contract, {
                                            context: context,
                                            parameters: parameters,
                                        })];
                                analysis = {
                                    execute: function (operation, operationParameters, executionOptions) {
                                        return admittedAnalysis.execute(operation, operationParameters, __assign(__assign({}, executionOptions), { progress: progress }));
                                    },
                                };
                                return [4 /*yield*/, (0, toolLogging_js_1.logToolExecution)(registration.logger, name, function () {
                                        return (0, WorkflowEvidence_js_1.executeComposedWorkflow)(analysis, function (observed) {
                                            return new EnhancedTools_js_1.EnhancedTools(observed).executeValidated(validatedCall, context.mcpReq.signal);
                                        });
                                    })];
                            case 2:
                                result = _f.sent();
                                return [4 /*yield*/, progress.report({
                                        phase: name,
                                        completed: 1,
                                        total: 1,
                                        message: result.ok ? "completed" : "failed",
                                        terminal: true,
                                    })];
                            case 3:
                                _f.sent();
                                if (result.ok) {
                                    evidence = (0, WorkflowEvidence_js_1.createWorkflowEvidence)({
                                        target: (_a = registration.activeTarget) === null || _a === void 0 ? void 0 : _a.call(registration),
                                        operation: name,
                                        parameters: parameters,
                                        result: result.value.result,
                                        upstreamProfile: (_b = registration.analysisProfile) === null || _b === void 0 ? void 0 : _b.call(registration),
                                        upstreamLimitations: result.value.limitations,
                                    });
                                    recorded = (_c = registration.recordEvidence) === null || _c === void 0 ? void 0 : _c.call(registration, evidence);
                                    if (recorded !== undefined && !recorded.ok)
                                        return [2 /*return*/, registration.delivery.toCallToolResult(recorded, contract)];
                                    if (name !== "trace_native_ui_action" &&
                                        ((_d = registration.allowsSnapshotReplay) === null || _d === void 0 ? void 0 : _d.call(registration, name)) === true) {
                                        workflowRecord = (0, WorkflowEvidence_js_1.workflowSnapshotRecord)(evidence, name);
                                        if (workflowRecord !== undefined) {
                                            snapshot = (_e = registration.recordWorkflowSnapshot) === null || _e === void 0 ? void 0 : _e.call(registration, workflowRecord);
                                            if (snapshot !== undefined && !snapshot.ok)
                                                return [2 /*return*/, registration.delivery.toCallToolResult(snapshot, contract)];
                                        }
                                    }
                                    unknowns = (0, WorkflowEvidence_js_1.recordWorkflowUnknowns)({
                                        name: name,
                                        result: result.value.result,
                                        evidenceId: evidence.evidence_id,
                                        recordUnknown: registration.recordUnknown,
                                    });
                                    if (!unknowns.ok)
                                        return [2 /*return*/, registration.delivery.toCallToolResult(unknowns, contract)];
                                    return [2 /*return*/, registration.delivery.toEvidenceToolResult(evidence, contract, recorded)];
                                }
                                return [2 /*return*/, registration.delivery.toCallToolResult(result, contract)];
                        }
                    });
                }); })];
            case 1:
                admitted = _a.sent();
                return [2 /*return*/, admitted.ok
                        ? admitted.value
                        : registration.delivery.toCallToolResult(admitted, contract)];
        }
    });
}); };
var executeFunctionTool = function (analysis, registration, contract, request) { return __awaiter(void 0, void 0, void 0, function () {
    var context, parameters, progress, result;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                context = request.context, parameters = request.parameters;
                progress = (0, mcpProgress_js_1.mcpProgressReporter)(context);
                return [4 /*yield*/, (0, toolLogging_js_1.logToolExecution)(registration.logger, "analyze_function", function () {
                        var _a;
                        return (0, FunctionAnalysisEvidence_js_1.executeFunctionAnalysisEvidence)(analysis, parameters, (_a = registration.activeTarget) === null || _a === void 0 ? void 0 : _a.call(registration), {
                            signal: context.mcpReq.signal,
                            progress: progress,
                        });
                    })];
            case 1:
                result = _b.sent();
                return [4 /*yield*/, progress.report({
                        phase: "analyze_function",
                        completed: 1,
                        total: 1,
                        message: result.ok ? "completed" : "failed",
                        terminal: true,
                    })];
            case 2:
                _b.sent();
                if (!result.ok)
                    return [2 /*return*/, registration.delivery.toCallToolResult(result, contract)];
                return [2 /*return*/, registration.delivery.toEvidenceToolResult(result.value, contract, (_a = registration.recordEvidence) === null || _a === void 0 ? void 0 : _a.call(registration, result.value))];
        }
    });
}); };
var jsonParameters = function (input) {
    return Object.fromEntries(Object.entries(input).filter(function (entry) { return entry[1] !== undefined; }));
};
