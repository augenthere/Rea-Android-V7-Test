"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.toolContract = exports.TOOL_CONTRACTS = void 0;
var captureToolContracts_js_1 = require("./captures/captureToolContracts.js");
var signalToolContracts_js_1 = require("./signals/signalToolContracts.js");
var wasmToolContracts_js_1 = require("./wasm/wasmToolContracts.js");
var evmToolContracts_js_1 = require("./evm/evmToolContracts.js");
var goToolContracts_js_1 = require("./go/goToolContracts.js");
var rustToolContracts_js_1 = require("./rust/rustToolContracts.js");
var sqliteToolContracts_js_1 = require("./sqlite/sqliteToolContracts.js");
var analysisViewToolContracts_js_1 = require("./analysisViewToolContracts.js");
var binaryDiagnosticsToolContracts_js_1 = require("./native/binaryDiagnosticsToolContracts.js");
var nativeToolContracts_js_1 = require("./native/nativeToolContracts.js");
var artifactToolContracts_js_1 = require("./artifactToolContracts.js");
var managedToolContracts_js_1 = require("./managed/managedToolContracts.js");
var firmwareToolContracts_js_1 = require("./firmware/firmwareToolContracts.js");
var androidToolContracts_js_1 = require("./android/androidToolContracts.js");
var apktoolToolContracts_js_1 = require("./apktool/apktoolToolContracts.js");
var pcapToolContracts_js_1 = require("./pcap/pcapToolContracts.js");
var flutterToolContracts_js_1 = require("./flutter/flutterToolContracts.js");
var jebToolContracts_js_1 = require("./jeb/jebToolContracts.js");
var adbToolContracts_js_1 = require("./adb/adbToolContracts.js");
var managedWorkflowToolContracts_js_1 = require("./managed/managedWorkflowToolContracts.js");
var browserProviderToolContracts_js_1 = require("./browserProviderToolContracts.js");
var electronToolContracts_js_1 = require("./javascript/electronToolContracts.js");
var javascriptRuntimeObservationToolContracts_js_1 = require("./javascript/javascriptRuntimeObservationToolContracts.js");
var applicationToolContracts_js_1 = require("./applicationToolContracts.js");
var webScriptToolContracts_js_1 = require("./webScriptToolContracts.js");
var webRuntimeToolContracts_js_1 = require("./webRuntimeToolContracts.js");
var webNetworkCaptureToolContracts_js_1 = require("./webNetworkCaptureToolContracts.js");
var javascriptRecoveryToolContracts_js_1 = require("./javascript/javascriptRecoveryToolContracts.js");
var officialToolContracts_js_1 = require("./officialToolContracts.js");
var enhancedToolContracts_js_1 = require("./enhancedToolContracts.js");
var sessionToolContracts_js_1 = require("./sessionToolContracts.js");
var cutterToolContracts_js_1 = require("./cutterToolContracts.js");
var reverseEngineeringToolContracts_js_1 = require("./reverseEngineeringToolContracts.js");
var gdbToolContracts_js_1 = require("./gdbToolContracts.js");
var rizinDebugToolContracts_js_1 = require("./rizinDebugToolContracts.js");
var fridaToolContracts_js_1 = require("./fridaToolContracts.js");
/** Complete ordered public inventory used by registration and verification. */
exports.TOOL_CONTRACTS = __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], officialToolContracts_js_1.OFFICIAL_TOOL_CONTRACTS, true), enhancedToolContracts_js_1.ENHANCED_TOOL_CONTRACTS, true), nativeToolContracts_js_1.NATIVE_TOOL_CONTRACTS, true), binaryDiagnosticsToolContracts_js_1.BINARY_DIAGNOSTICS_TOOL_CONTRACTS, true), analysisViewToolContracts_js_1.ANALYSIS_VIEW_TOOL_CONTRACTS, true), artifactToolContracts_js_1.ARTIFACT_TOOL_CONTRACTS, true), evmToolContracts_js_1.EVM_TOOL_CONTRACTS, true), goToolContracts_js_1.GO_TOOL_CONTRACTS, true), rustToolContracts_js_1.RUST_TOOL_CONTRACTS, true), wasmToolContracts_js_1.WASM_TOOL_CONTRACTS, true), sqliteToolContracts_js_1.SQLITE_TOOL_CONTRACTS, true), captureToolContracts_js_1.CAPTURE_TOOL_CONTRACTS, true), signalToolContracts_js_1.SIGNAL_TOOL_CONTRACTS, true), managedToolContracts_js_1.MANAGED_TOOL_CONTRACTS, true), androidToolContracts_js_1.ANDROID_TOOL_CONTRACTS, true), apktoolToolContracts_js_1.APKTOOL_TOOL_CONTRACTS, true), pcapToolContracts_js_1.PCAP_TOOL_CONTRACTS, true), flutterToolContracts_js_1.FLUTTER_TOOL_CONTRACTS, true), jebToolContracts_js_1.JEB_TOOL_CONTRACTS, true), adbToolContracts_js_1.ADB_TOOL_CONTRACTS, true), firmwareToolContracts_js_1.FIRMWARE_TOOL_CONTRACTS, true), managedWorkflowToolContracts_js_1.MANAGED_WORKFLOW_TOOL_CONTRACTS, true), browserProviderToolContracts_js_1.BROWSER_PROVIDER_TOOL_CONTRACTS, true), electronToolContracts_js_1.ELECTRON_TOOL_CONTRACTS, true), javascriptRuntimeObservationToolContracts_js_1.JAVASCRIPT_RUNTIME_OBSERVATION_TOOL_CONTRACTS, true), applicationToolContracts_js_1.APPLICATION_TOOL_CONTRACTS, true), webScriptToolContracts_js_1.WEB_SCRIPT_TOOL_CONTRACTS, true), webRuntimeToolContracts_js_1.WEB_RUNTIME_TOOL_CONTRACTS, true), webNetworkCaptureToolContracts_js_1.WEB_NETWORK_CAPTURE_TOOL_CONTRACTS, true), javascriptRecoveryToolContracts_js_1.JAVASCRIPT_RECOVERY_TOOL_CONTRACTS, true), sessionToolContracts_js_1.SESSION_TOOL_CONTRACTS, true), cutterToolContracts_js_1.CUTTER_TOOL_CONTRACTS, true), reverseEngineeringToolContracts_js_1.REVERSE_ENGINEERING_TOOL_CONTRACTS, true), gdbToolContracts_js_1.GDB_TOOL_CONTRACTS, true), rizinDebugToolContracts_js_1.RIZIN_DEBUG_TOOL_CONTRACTS, true), fridaToolContracts_js_1.FRIDA_TOOL_CONTRACTS, true);
/** Resolve a public contract by name while retaining its exact schema types. */
var toolContract = function (name) {
    var contract = exports.TOOL_CONTRACTS.find(function (candidate) { return candidate.name === name; });
    if (contract === undefined)
        throw new Error("Missing tool contract: ".concat(name));
    return contract;
};
exports.toolContract = toolContract;
