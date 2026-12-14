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
var javascriptModuleResolutionMode_js_1 = require("../domain/javascript/javascriptModuleResolutionMode.js");
var javascriptSourceParser_js_1 = require("../domain/javascript/javascriptSourceParser.js");
var javascriptStaticAnalysis_js_1 = require("../domain/javascript/javascriptStaticAnalysis.js");
var javascriptSemanticAnalysis_js_1 = require("../domain/javascript/javascriptSemanticAnalysis.js");
var javascriptStaticAnalysisHelpers_js_1 = require("../domain/javascript/javascriptStaticAnalysisHelpers.js");
var javascriptModuleSemanticIr_js_1 = require("../domain/javascript/javascriptModuleSemanticIr.js");
var JavaScriptAnalysisTransfer_js_1 = require("../javascript/analysis/JavaScriptAnalysisTransfer.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var JavaScriptSemanticGraphBuilder_js_1 = require("../application/javascript/JavaScriptSemanticGraphBuilder.js");
var JavaScriptAnalysisControl_js_1 = require("../application/javascript/JavaScriptAnalysisControl.js");
var JavaScriptAnalysisWorkerServer_js_1 = require("../javascript/analysis/JavaScriptAnalysisWorkerServer.js");
var analyze = function (file, nodeBudget, callbacks) { return __awaiter(void 0, void 0, void 0, function () {
    var parsed, facts, resultBudgetBytes, ir, module, measured, projection;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (!file.text.included)
                    throw new TypeError("JavaScript worker requires decoded source text");
                return [4 /*yield*/, callbacks.phase("parse")];
            case 1:
                _a.sent();
                parsed = (0, javascriptSourceParser_js_1.parseJavaScriptSource)(file.text.value, file.path);
                if (!(parsed === null)) return [3 /*break*/, 3];
                return [4 /*yield*/, callbacks.checkpoint((0, javascriptStaticAnalysisHelpers_js_1.failedJavaScriptStaticAnalysis)())];
            case 2:
                _a.sent();
                return [2 /*return*/, null];
            case 3: return [4 /*yield*/, callbacks.phase("static")];
            case 4:
                _a.sent();
                return [4 /*yield*/, (0, JavaScriptAnalysisControl_js_1.completeJavaScriptAnalysisSteps)((0, javascriptStaticAnalysis_js_1.analyzeParsedJavaScriptStaticSourceSteps)(file.text.value, parsed))];
            case 5:
                facts = _a.sent();
                return [4 /*yield*/, callbacks.checkpoint(facts)];
            case 6:
                resultBudgetBytes = _a.sent();
                if (facts.parse_status === "failed")
                    return [2 /*return*/, null];
                if (resultBudgetBytes === 0)
                    throw new analysisErrorCore_js_1.AnalysisResourceConstraintError("analyze_javascript_application", "memory", "The parent reserved its remaining result capacity for static observations; semantic analysis of ".concat(file.path, " was not started"), { semantic_result_budget_bytes: 0 });
                return [4 /*yield*/, callbacks.phase("semantic")];
            case 7:
                _a.sent();
                return [4 /*yield*/, (0, JavaScriptAnalysisControl_js_1.completeJavaScriptAnalysisSteps)((0, javascriptSemanticAnalysis_js_1.analyzeParsedJavaScriptSemanticsSteps)(parsed, (0, javascriptModuleResolutionMode_js_1.moduleResolutionModeForJavaScriptReference)(file.path, "static-import")))];
            case 8:
                ir = _a.sent();
                parsed = null;
                module = (0, javascriptModuleSemanticIr_js_1.projectJavaScriptModuleSemantics)(ir);
                measured = (0, JavaScriptAnalysisTransfer_js_1.measureJavaScriptModuleTransfer)(module, (0, JavaScriptAnalysisTransfer_js_1.javaScriptTransferByteBudget)(resultBudgetBytes));
                if (measured.retentionBytes > resultBudgetBytes)
                    throw new analysisErrorCore_js_1.AnalysisResourceConstraintError("analyze_javascript_application", "memory", "Completed module facts for ".concat(file.path, " exceed the parent's offered result budget; static facts were retained"), {
                        semantic_result_budget_bytes: resultBudgetBytes,
                        module_transfer_bytes: measured.bytes,
                    });
                return [4 /*yield*/, callbacks.phase("projection")];
            case 9:
                _a.sent();
                return [4 /*yield*/, (0, JavaScriptAnalysisControl_js_1.completeJavaScriptAnalysisSteps)((0, JavaScriptSemanticGraphBuilder_js_1.projectJavaScriptSemanticFileSteps)(file, ir, nodeBudget, facts.electron.call_paths))];
            case 10:
                projection = _a.sent();
                return [2 /*return*/, { module: module, projection: projection }];
        }
    });
}); };
try {
    await (0, JavaScriptAnalysisWorkerServer_js_1.serveJavaScriptAnalysisWorker)(analyze);
}
catch (cause) {
    process.stderr.write("".concat(cause instanceof Error ? cause.message : String(cause), "\n"));
    process.exitCode = 1;
}
