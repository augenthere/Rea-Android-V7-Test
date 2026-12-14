"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
exports.nativeMacOSCapabilities = exports.NATIVE_MACOS_PROVIDER_IDENTITY = void 0;
var nativeToolContracts_js_1 = require("../contracts/native/nativeToolContracts.js");
/** Public identity committed by macOS-native inspection observations. */
exports.NATIVE_MACOS_PROVIDER_IDENTITY = Object.freeze({
    id: "native-macos",
    name: "macOS native inspection utilities",
    version: null,
});
/** Operations whose target process can show UI, use the network and write files. */
var OWNED_PROCESS_OPERATIONS = new Set([
    "capture_native_ui_scenario",
    "observe_native_calls",
]);
/** Declare native host coverage without creating a command runner. */
var nativeMacOSCapabilities = function (platform) {
    if (platform === void 0) { platform = process.platform; }
    var available = platform === "darwin";
    return Object.freeze(__spreadArray(__spreadArray([], nativeToolContracts_js_1.NATIVE_TOOL_CONTRACTS, true), [
        { name: "inspect_native_dispatch_metadata" },
    ], false).map(function (contract) {
        var availability = available
            ? { available: true, reason: null }
            : {
                available: false,
                availabilityCode: "unsupported_host",
                reason: "Native macOS utilities require macOS.",
            };
        return Object.freeze(__assign(__assign({ provider: exports.NATIVE_MACOS_PROVIDER_IDENTITY, operation: contract.name }, availability), { effects: Object.freeze({
                mutatesArtifact: false,
                launchesProcess: contract.name !== "inspect_native_dispatch_metadata",
                mayShowUi: OWNED_PROCESS_OPERATIONS.has(contract.name),
                mayAccessNetwork: OWNED_PROCESS_OPERATIONS.has(contract.name),
                mayWriteFilesystem: OWNED_PROCESS_OPERATIONS.has(contract.name) ||
                    contract.name === "observe_native_ui",
                changesPermissions: false,
                requiresRoot: false,
            }), limitations: Object.freeze([
                "Availability and textual formats depend on the installed macOS/Xcode toolchain.",
            ]) }));
    }));
};
exports.nativeMacOSCapabilities = nativeMacOSCapabilities;
