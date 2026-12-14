"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerJavaScriptRecoveryTool = void 0;
var toolContracts_js_1 = require("../contracts/toolContracts.js");
var contractToolHandler_js_1 = require("./contractToolHandler.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
/** Bind optional recovery to its exact named contract without acquiring an engine. */
var registerJavaScriptRecoveryTool = function (server, service, logger, recordEvidence, withAdmittedAnalysis) {
    var contract = (0, toolContracts_js_1.toolContract)("recover_javascript_sources");
    var handler = (0, contractToolHandler_js_1.createEvidenceToolHandler)(server, function (input, options) { return service.recover(input, options); }, logger, recordEvidence, withAdmittedAnalysis);
    server.registerTool(contract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(contract), handler(contract));
};
exports.registerJavaScriptRecoveryTool = registerJavaScriptRecoveryTool;
