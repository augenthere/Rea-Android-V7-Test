"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerCaptureTools = void 0;
var toolContracts_js_1 = require("../contracts/toolContracts.js");
var contractToolHandler_js_1 = require("./contractToolHandler.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
/** Bind the named capture contract through shared admission and retained Evidence delivery. */
var registerCaptureTools = function (server, service, logger, recordEvidence, withAdmittedAnalysis) {
    var contract = (0, toolContracts_js_1.toolContract)("inspect_packet_capture");
    var handler = (0, contractToolHandler_js_1.createEvidenceToolHandler)(server, function (input, options) { return service.inspect(input, options); }, logger, recordEvidence, withAdmittedAnalysis);
    server.registerTool(contract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(contract), handler(contract));
    var discovery = (0, toolContracts_js_1.toolContract)("inspect_packet_fields");
    var discover = (0, contractToolHandler_js_1.createEvidenceToolHandler)(server, function (input, options) { return service.inspectFields(input, options); }, logger, recordEvidence, withAdmittedAnalysis);
    server.registerTool(discovery.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(discovery), discover(discovery));
};
exports.registerCaptureTools = registerCaptureTools;
