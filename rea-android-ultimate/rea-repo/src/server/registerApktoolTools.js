"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerApktoolTools = void 0;
var toolContracts_js_1 = require("../contracts/toolContracts.js");
var contractToolHandler_js_1 = require("./contractToolHandler.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
/** Bind Apktool handlers to their exact named contracts. */
var registerApktoolTools = function (server, service, logger, recordEvidence, withAdmittedAnalysis) {
    var handler = (0, contractToolHandler_js_1.createContractToolHandler)(server, service, logger, recordEvidence, withAdmittedAnalysis);
    for (var _i = 0, _a = [
        (0, toolContracts_js_1.toolContract)("inspect_apktool_client"),
        (0, toolContracts_js_1.toolContract)("decode_android_resources"),
    ]; _i < _a.length; _i++) {
        var contract = _a[_i];
        server.registerTool(contract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(contract), handler(contract));
    }
};
exports.registerApktoolTools = registerApktoolTools;
