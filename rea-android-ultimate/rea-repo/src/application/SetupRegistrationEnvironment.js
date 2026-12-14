"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.providerRegistrationEnvironment = exports.explicitSetupRegistrationEnvironment = void 0;
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
var SELECTED_REGISTRATION_SETTINGS = [
    "REA_ANALYSIS_PROVIDER",
    "REA_GHIDRA_STARTUP_TIMEOUT_MS",
    "REA_HOPPER_STARTUP_TIMEOUT_MS",
    "REA_JEB_MCP_TIMEOUT_MS",
    "REA_MCP_INPUT_SCHEMA_PROFILE",
];
/** Preserve selected setup settings without copying unrelated process values. */
var explicitSetupRegistrationEnvironment = function (environment) {
    return Object.fromEntries(SELECTED_REGISTRATION_SETTINGS.flatMap(function (key) {
        var value = environment[key];
        return value === undefined ? [] : [[key, value]];
    }));
};
exports.explicitSetupRegistrationEnvironment = explicitSetupRegistrationEnvironment;
/** Preserve adapter-published settings independently of runtime readiness. */
var providerRegistrationEnvironment = function (inspections) {
    return Object.fromEntries(inspections
        .flatMap(function (_a) {
        var registrationEnvironment = _a.registrationEnvironment;
        return Object.entries(registrationEnvironment);
    })
        .sort(function (_a, _b) {
        var left = _a[0];
        var right = _b[0];
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left, right);
    }));
};
exports.providerRegistrationEnvironment = providerRegistrationEnvironment;
