"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerPeResourcesTool = void 0;
var toolContracts_js_1 = require("../contracts/toolContracts.js");
var contractToolHandler_js_1 = require("./contractToolHandler.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
/** Register the explicit-file PE resource workflow and retain its complete Evidence. */
var registerPeResourcesTool = function (server, service, logger, recordEvidence, withAdmittedAnalysis) {
    var contract = (0, toolContracts_js_1.toolContract)("inspect_pe_resources");
    var handler = (0, contractToolHandler_js_1.createEvidenceToolHandler)(server, function (input, options) { return service.inspect(input, options); }, logger, recordEvidence, withAdmittedAnalysis);
    server.registerTool(contract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(contract), handler(contract));
};
exports.registerPeResourcesTool = registerPeResourcesTool;
