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
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerAnalysisViewTool = void 0;
var AnalysisViewService_js_1 = require("../application/analysisView/AnalysisViewService.js");
var toolContracts_js_1 = require("../contracts/toolContracts.js");
var contractToolHandler_js_1 = require("./contractToolHandler.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
/** Bind selected-view projection to its named contract and session Evidence owner. */
var registerAnalysisViewTool = function (server, logger, evidenceById, recordEvidence, withAdmittedAnalysis) {
    var contract = (0, toolContracts_js_1.toolContract)("inspect_analysis_view");
    var registration = (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(contract);
    var handler = (0, contractToolHandler_js_1.createEvidenceToolHandler)(server, function (input) { return Promise.resolve((0, AnalysisViewService_js_1.inspectAnalysisView)(input, evidenceById)); }, logger, recordEvidence, withAdmittedAnalysis);
    server.registerTool(contract.name, __assign(__assign({}, registration), { inputSchema: (0, toolRegistrationOptions_js_1.applicationValidatedInputSchema)(registration.inputSchema) }), handler(contract));
};
exports.registerAnalysisViewTool = registerAnalysisViewTool;
