"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerSignalTools = void 0;
var toolContracts_js_1 = require("../contracts/toolContracts.js");
var contractToolHandler_js_1 = require("./contractToolHandler.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
/** Bind the named signal contract through shared admission and retained Evidence delivery. */
var registerSignalTools = function (server, service, logger, recordEvidence, withAdmittedAnalysis) {
    var contract = (0, toolContracts_js_1.toolContract)("decode_signal_recording");
    var handler = (0, contractToolHandler_js_1.createEvidenceToolHandler)(server, function (input, options) { return service.decode(input, options); }, logger, recordEvidence, withAdmittedAnalysis);
    server.registerTool(contract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(contract), handler(contract));
    var discovery = (0, toolContracts_js_1.toolContract)("inspect_signal_decoders");
    var discover = (0, contractToolHandler_js_1.createEvidenceToolHandler)(server, function (input, options) { return service.inspectDecoders(input, options); }, logger, recordEvidence, withAdmittedAnalysis);
    server.registerTool(discovery.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(discovery), discover(discovery));
};
exports.registerSignalTools = registerSignalTools;
