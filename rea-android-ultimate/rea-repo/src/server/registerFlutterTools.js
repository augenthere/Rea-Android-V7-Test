"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerFlutterTools = void 0;
var DartAotInspection_js_1 = require("../application/flutter/DartAotInspection.js");
var toolContracts_js_1 = require("../contracts/toolContracts.js");
var contractToolHandler_js_1 = require("./contractToolHandler.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
/** Bind Flutter handlers to their exact named contracts through admission. */
var registerFlutterTools = function (server, service, logger, recordEvidence, withAdmittedAnalysis, evidenceById) {
    var handler = (0, contractToolHandler_js_1.createContractToolHandler)(server, service, logger, recordEvidence, withAdmittedAnalysis);
    var identify = (0, toolContracts_js_1.toolContract)("identify_flutter_build");
    server.registerTool(identify.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(identify), handler(identify));
    var aotService = {
        execute: function (_operation, input, options) {
            return (0, DartAotInspection_js_1.inspectDartAot)(service, input, { recordEvidence: recordEvidence, evidenceById: evidenceById }, options);
        },
    };
    var aotHandler = (0, contractToolHandler_js_1.createContractToolHandler)(server, aotService, logger, recordEvidence, withAdmittedAnalysis);
    var aot = (0, toolContracts_js_1.toolContract)("inspect_dart_aot");
    server.registerTool(aot.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(aot), aotHandler(aot));
};
exports.registerFlutterTools = registerFlutterTools;
