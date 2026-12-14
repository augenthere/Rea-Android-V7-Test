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
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerElectronTools = void 0;
var AnalysisViewService_js_1 = require("../application/analysisView/AnalysisViewService.js");
var OptionalObservationProviders_js_1 = require("../application/OptionalObservationProviders.js");
var result_js_1 = require("../domain/result.js");
var ElectronActiveObservationService_js_1 = require("../application/javascript/ElectronActiveObservationService.js");
var ElectronObservationService_js_1 = require("../application/javascript/ElectronObservationService.js");
var JavaScriptApplicationService_js_1 = require("../application/javascript/JavaScriptApplicationService.js");
var JavaScriptRuntimeReconciliationService_js_1 = require("../application/javascript/JavaScriptRuntimeReconciliationService.js");
var toolContracts_js_1 = require("../contracts/toolContracts.js");
var mcpProgress_js_1 = require("./mcpProgress.js");
var toolLogging_js_1 = require("./toolLogging.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
var admittedToolOperation_js_1 = require("./admittedToolOperation.js");
var contractToolHandler_js_1 = require("./contractToolHandler.js");
var contractToolHandler_js_2 = require("./contractToolHandler.js");
/** Register Electron tools even when a provider is absent. */
// oxlint-disable-next-line max-lines-per-function -- direct SDK calls retain each schema-handler type correlation.
var registerElectronTools = function (server, options) {
    var registration = __assign(__assign({}, options), { delivery: server.delivery, server: server });
    registerElectronFuseTool(server, options);
    var listContract = (0, toolContracts_js_1.toolContract)("list_electron_targets");
    var inspectContract = (0, toolContracts_js_1.toolContract)("inspect_electron_page");
    var analyzeContract = (0, toolContracts_js_1.toolContract)("analyze_javascript_application");
    var reconcileContract = (0, toolContracts_js_1.toolContract)("reconcile_javascript_runtime");
    var activeContract = (0, toolContracts_js_1.toolContract)("capture_electron_scenario");
    server.registerTool(listContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(listContract), function (input, context) {
        return runElectronTool(registration, listContract, { input: input, context: context }, function (parsed, _a) {
            var signal = _a.signal;
            return (0, ElectronObservationService_js_1.listElectronTargets)(options.electron, parsed, {
                signal: signal,
            });
        });
    });
    server.registerTool(inspectContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(inspectContract), function (input, context) {
        return runElectronTool(registration, inspectContract, { input: input, context: context }, function (parsed, _a) {
            var signal = _a.signal, progress = _a.progress;
            return (0, ElectronObservationService_js_1.inspectElectronPage)(options.electron, parsed, {
                signal: signal,
                progress: progress,
            });
        });
    });
    server.registerTool(analyzeContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(analyzeContract), function (input, context) {
        return runElectronTool(registration, analyzeContract, { input: input, context: context }, function (_a, _b) { return __awaiter(void 0, void 0, void 0, function () {
            var analyzed;
            var detail = _a.detail, request = __rest(_a, ["detail"]);
            var signal = _b.signal, progress = _b.progress;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0: return [4 /*yield*/, (0, JavaScriptApplicationService_js_1.analyzeJavaScriptApplicationValidated)(request, options.artifactResources, { signal: signal, progress: progress })];
                    case 1:
                        analyzed = _c.sent();
                        return [2 /*return*/, detail === "summary" && analyzed.ok
                                ? (0, AnalysisViewService_js_1.summarizeRetainedAnalysis)(analyzed.value, options)
                                : analyzed];
                }
            });
        }); });
    });
    server.registerTool(reconcileContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(reconcileContract), function (input, context) {
        return runElectronTool(registration, reconcileContract, { input: input, context: context }, function (parsed) {
            return Promise.resolve((0, JavaScriptRuntimeReconciliationService_js_1.reconcileJavaScriptRuntimeEvidenceValidated)(parsed));
        });
    });
    server.registerTool(activeContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(activeContract), function (input, context) {
        return runElectronTool(registration, activeContract, { input: input, context: context }, function (parsed, _a) {
            var signal = _a.signal, progress = _a.progress;
            return (0, ElectronActiveObservationService_js_1.captureElectronScenario)(options.electronActive, parsed, {
                signal: signal,
                progress: progress,
            });
        });
    });
};
exports.registerElectronTools = registerElectronTools;
var registerElectronFuseTool = function (server, options) {
    var contract = (0, toolContracts_js_1.toolContract)("inspect_electron_fuses");
    var handler = (0, contractToolHandler_js_1.createEvidenceToolHandler)(server, function (input, execution) { return options.electronFuses.inspect(input, execution); }, options.logger, options.recordEvidence, options.withAdmittedAnalysis);
    server.registerTool(contract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(contract), handler(contract));
};
var runElectronTool = function (options, contract, request, execute) { return __awaiter(void 0, void 0, void 0, function () {
    var input, context, failure;
    return __generator(this, function (_a) {
        input = request.input, context = request.context;
        failure = contract.name === "capture_electron_scenario"
            ? options.activeLoadFailure
            : contract.name === "list_electron_targets" ||
                contract.name === "inspect_electron_page"
                ? options.observationLoadFailure
                : undefined;
        if (failure !== undefined)
            return [2 /*return*/, options.delivery.toCallToolResult((0, result_js_1.err)((0, OptionalObservationProviders_js_1.optionalProviderUnavailable)(failure, contract.name)), contract)];
        return [2 /*return*/, (0, admittedToolOperation_js_1.runAdmittedToolOperation)(options.server, options.withAdmittedAnalysis, contract.name, context.mcpReq.signal, function () { return __awaiter(void 0, void 0, void 0, function () {
                var result;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, (0, toolLogging_js_1.logToolExecution)(options.logger, contract.name, function () {
                                return execute(input, {
                                    signal: context.mcpReq.signal,
                                    progress: (0, mcpProgress_js_1.mcpProgressReporter)(context),
                                });
                            })];
                        case 1:
                            result = _a.sent();
                            return [2 /*return*/, (0, contractToolHandler_js_2.deliverEvidenceResult)(options.server, result, contract, options.recordEvidence)];
                    }
                });
            }); })];
    });
}); };
