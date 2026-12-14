"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerFirmwareTools = void 0;
var toolContracts_js_1 = require("../contracts/toolContracts.js");
var contractToolHandler_js_1 = require("./contractToolHandler.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
/** Bind firmware handlers to their exact named schemas. */
var registerFirmwareTools = function (server, service, logger, recordEvidence, withAdmittedAnalysis) {
    var handler = (0, contractToolHandler_js_1.createContractToolHandler)(server, service, logger, recordEvidence, withAdmittedAnalysis);
    var inspect = (0, toolContracts_js_1.toolContract)("inspect_firmware_regions");
    server.registerTool(inspect.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(inspect), handler(inspect));
    var extract = (0, toolContracts_js_1.toolContract)("extract_firmware");
    server.registerTool(extract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(extract), handler(extract));
};
exports.registerFirmwareTools = registerFirmwareTools;
