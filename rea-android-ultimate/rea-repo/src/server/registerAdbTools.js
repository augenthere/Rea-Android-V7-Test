"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerAdbTools = void 0;
var toolContracts_js_1 = require("../contracts/toolContracts.js");
var contractToolHandler_js_1 = require("./contractToolHandler.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
/** Bind ADB handlers to their exact named contracts through shared workflows. */
var registerAdbTools = function (server, service, logger, recordEvidence, withAdmittedAnalysis) {
    var handler = (0, contractToolHandler_js_1.createContractToolHandler)(server, service, logger, recordEvidence, withAdmittedAnalysis);
    for (var _i = 0, _a = [
        (0, toolContracts_js_1.toolContract)("inspect_adb_client"),
        (0, toolContracts_js_1.toolContract)("list_adb_devices"),
        (0, toolContracts_js_1.toolContract)("inspect_adb_device"),
        (0, toolContracts_js_1.toolContract)("list_adb_packages"),
        (0, toolContracts_js_1.toolContract)("pull_adb_package"),
        (0, toolContracts_js_1.toolContract)("read_adb_logcat"),
        (0, toolContracts_js_1.toolContract)("inspect_adb_package"),
        (0, toolContracts_js_1.toolContract)("pull_adb_file"),
        (0, toolContracts_js_1.toolContract)("push_adb_file"),
        (0, toolContracts_js_1.toolContract)("capture_adb_screen"),
        (0, toolContracts_js_1.toolContract)("list_adb_processes"),
        (0, toolContracts_js_1.toolContract)("list_adb_directory"),
        (0, toolContracts_js_1.toolContract)("list_adb_features"),
        (0, toolContracts_js_1.toolContract)("list_adb_services"),
        (0, toolContracts_js_1.toolContract)("inspect_adb_display"),
        (0, toolContracts_js_1.toolContract)("inspect_adb_window"),
        (0, toolContracts_js_1.toolContract)("read_adb_setting"),
        (0, toolContracts_js_1.toolContract)("collect_adb_bugreport"),
        (0, toolContracts_js_1.toolContract)("resolve_adb_packages"),
        (0, toolContracts_js_1.toolContract)("install_adb_package"),
        (0, toolContracts_js_1.toolContract)("uninstall_adb_package"),
        (0, toolContracts_js_1.toolContract)("start_adb_app"),
        (0, toolContracts_js_1.toolContract)("start_adb_activity"),
        (0, toolContracts_js_1.toolContract)("stop_adb_app"),
    ]; _i < _a.length; _i++) {
        var contract = _a[_i];
        server.registerTool(contract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(contract), handler(contract));
    }
};
exports.registerAdbTools = registerAdbTools;
