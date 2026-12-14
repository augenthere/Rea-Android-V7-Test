"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerWebModuleTool = void 0;
var toolContracts_js_1 = require("../contracts/toolContracts.js");
var contractToolHandler_js_1 = require("./contractToolHandler.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
/** Bind the module relationship workflow to its exact canonical contract. */
var registerWebModuleTool = function (server, service, logger, recordEvidence, withAdmittedAnalysis) {
    var contract = (0, toolContracts_js_1.toolContract)("trace_web_module_imports");
    var handler = (0, contractToolHandler_js_1.createEvidenceToolHandler)(server, function (input, options) { return service.trace(input, options); }, logger, recordEvidence, withAdmittedAnalysis);
    server.registerTool(contract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(contract), handler(contract));
};
exports.registerWebModuleTool = registerWebModuleTool;
