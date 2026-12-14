"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerGoTools = void 0;
var toolContracts_js_1 = require("../contracts/toolContracts.js");
var contractToolHandler_js_1 = require("./contractToolHandler.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
/** Bind the exact Go contract to its shared workflow and owning session Evidence ledger. */
var registerGoTools = function (server, service, logger, recordEvidence, withAdmittedAnalysis) {
    var contract = (0, toolContracts_js_1.toolContract)("inspect_go_binary");
    var handler = (0, contractToolHandler_js_1.createEvidenceToolHandler)(server, function (input, options) { return service.inspect(input, options); }, logger, recordEvidence, withAdmittedAnalysis);
    server.registerTool(contract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(contract), handler(contract));
};
exports.registerGoTools = registerGoTools;
