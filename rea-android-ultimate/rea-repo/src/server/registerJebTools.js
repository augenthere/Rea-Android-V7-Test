"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerJebTools = void 0;
var toolContracts_js_1 = require("../contracts/toolContracts.js");
var contractToolHandler_js_1 = require("./contractToolHandler.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
/** Bind JEB handlers to their exact named contracts through shared workflows. */
var registerJebTools = function (server, service, logger, recordEvidence, withAdmittedAnalysis) {
    var handler = (0, contractToolHandler_js_1.createContractToolHandler)(server, service, logger, recordEvidence, withAdmittedAnalysis);
    var clientContract = (0, toolContracts_js_1.toolContract)("inspect_jeb_client");
    server.registerTool(clientContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(clientContract), handler(clientContract));
    var openContract = (0, toolContracts_js_1.toolContract)("open_jeb_project");
    server.registerTool(openContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(openContract), handler(openContract));
    var unitsContract = (0, toolContracts_js_1.toolContract)("list_jeb_units");
    server.registerTool(unitsContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(unitsContract), handler(unitsContract));
    var decompileContract = (0, toolContracts_js_1.toolContract)("decompile_jeb_item");
    server.registerTool(decompileContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(decompileContract), handler(decompileContract));
};
exports.registerJebTools = registerJebTools;
