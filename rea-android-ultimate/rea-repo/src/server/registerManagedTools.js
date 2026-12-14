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
exports.registerManagedTools = void 0;
var managedToolContracts_js_1 = require("../contracts/managed/managedToolContracts.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var result_js_1 = require("../domain/result.js");
var registerEvidenceTools_js_1 = require("./registerEvidenceTools.js");
var retainedSummaryDelivery_js_1 = require("./retainedSummaryDelivery.js");
var directAnalysis_js_1 = require("../composition/directAnalysis.js");
var managedToolContracts_js_2 = require("../contracts/managed/managedToolContracts.js");
/** Operations whose MCP delivery may be a retained summary view. */
var SUMMARY_DELIVERY = new Set([
    "inspect_managed_artifact",
    "inspect_managed_members",
]);
/** Register execution-free managed PE/CLI inspection. */
var registerManagedTools = function (server, options) {
    var selectedManagedPath;
    var withoutDelivery = (0, retainedSummaryDelivery_js_1.withoutDeliveryDetail)(SUMMARY_DELIVERY);
    var analysisForAdmission = function (analysis) { return ({
        execute: function (operation, parameters, executionOptions) { return __awaiter(void 0, void 0, void 0, function () {
            var requestedPath, activeTarget, path, execution;
            var _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (!(0, managedToolContracts_js_2.isManagedToolName)(operation))
                            return [2 /*return*/, analysis.execute(operation, parameters, executionOptions)];
                        requestedPath = parameters.path;
                        activeTarget = (_a = options.activeTarget) === null || _a === void 0 ? void 0 : _a.call(options);
                        path = typeof requestedPath === "string"
                            ? requestedPath
                            : (selectedManagedPath !== null && selectedManagedPath !== void 0 ? selectedManagedPath : ((activeTarget === null || activeTarget === void 0 ? void 0 : activeTarget.format) === "pe" && activeTarget.managed
                                ? activeTarget.path
                                : undefined));
                        if (path === undefined)
                            return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(operation, undefined, [
                                    {
                                        path: ["path"],
                                        reason: "missing_argument",
                                        message: "Provide a managed PE/CLI path or first select one with inspect_managed_artifact.",
                                    },
                                ]))];
                        return [4 /*yield*/, (0, directAnalysis_js_1.runManagedProviderExecution)(path, operation, executionOptions === null || executionOptions === void 0 ? void 0 : executionOptions.signal, parameters)];
                    case 1:
                        execution = _b.sent();
                        if (execution.ok && typeof requestedPath === "string")
                            selectedManagedPath = requestedPath;
                        return [2 /*return*/, execution];
                }
            });
        }); },
    }); };
    (0, registerEvidenceTools_js_1.registerEvidenceTools)(server, managedToolContracts_js_1.MANAGED_TOOL_CONTRACTS, __assign(__assign(__assign({}, options), (0, retainedSummaryDelivery_js_1.retainedSummaryDelivery)(SUMMARY_DELIVERY, options)), { parametersForExecution: withoutDelivery, parametersForEvidence: withoutDelivery, analysisForAdmission: analysisForAdmission }));
};
exports.registerManagedTools = registerManagedTools;
