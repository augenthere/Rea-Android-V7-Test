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
exports.clientRegistrationEnvironmentDetails = exports.clientRegistrationEnvironment = void 0;
var zod_1 = require("zod");
var environment_js_1 = require("../config/environment.js");
var configurationErrors_js_1 = require("../domain/configurationErrors.js");
var result_js_1 = require("../domain/result.js");
var ClientConfigurationDocument_js_1 = require("./ClientConfigurationDocument.js");
var identity_js_1 = require("../identity.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
var DshCordisPatch_js_1 = require("./DshCordisPatch.js");
/** Read explicit REA overrides without dropping peers when one value is invalid. */
var clientRegistrationEnvironment = function (parsed, overrides, validation) {
    if (overrides === void 0) { overrides = {}; }
    if (validation === void 0) { validation = "effective"; }
    if ((parsed === null || parsed === void 0 ? void 0 : parsed.dialect) === "dsh")
        return (0, DshCordisPatch_js_1.dshDocument)(parsed.document).environment(overrides, validation);
    var details = (0, exports.clientRegistrationEnvironmentDetails)(parsed, overrides, validation);
    return details.ok ? (0, result_js_1.ok)(details.value.values) : details;
};
exports.clientRegistrationEnvironment = clientRegistrationEnvironment;
/** Retain original strings and the parser-owned timeout facts. */
var clientRegistrationEnvironmentDetails = function (parsed, overrides, validation, resolveProviderRequestBudget) {
    if (overrides === void 0) { overrides = {}; }
    if (validation === void 0) { validation = "effective"; }
    if ((parsed === null || parsed === void 0 ? void 0 : parsed.dialect) === "dsh") {
        var environment_1 = (0, DshCordisPatch_js_1.dshDocument)(parsed.document).environment(overrides, validation);
        if (!environment_1.ok)
            return environment_1;
        return validatedDetails(environment_1.value, validation, resolveProviderRequestBudget);
    }
    var key = (parsed === null || parsed === void 0 ? void 0 : parsed.dialect) === "opencode" || (parsed === null || parsed === void 0 ? void 0 : parsed.dialect) === "opencode_v2"
        ? "environment"
        : "env";
    var registration = parsed === undefined
        ? undefined
        : (0, ClientConfigurationDocument_js_1.effectiveClientServer)(parsed, identity_js_1.PRODUCT_IDENTITY.mcpServerKey);
    var raw = typeof registration === "object" && registration !== null
        ? Reflect.get(registration, key)
        : undefined;
    var existing = zod_1.z
        .record(zod_1.z.string(), zod_1.z.string())
        .safeParse(raw === undefined ? {} : raw);
    if (!existing.success)
        return (0, result_js_1.err)(new configurationErrors_js_1.ConfigurationError("Invalid REA server environment", {
            settings: existing.error.issues.map(function (issue) { return ({
                setting: __spreadArray([key], issue.path, true).join("."),
                constraint: "Server environment must be an object containing only string values",
            }); }),
        }));
    // Validate known settings with the runtime's parser, but retain the original
    // string overrides, including unknown client-specific keys and no defaults.
    var environment = __assign(__assign({}, existing.data), overrides);
    return validatedDetails(environment, validation, resolveProviderRequestBudget);
};
exports.clientRegistrationEnvironmentDetails = clientRegistrationEnvironmentDetails;
var validatedDetails = function (environment, validation, resolveProviderRequestBudget) {
    var _a;
    var validated = validation === "fragment"
        ? (0, environment_js_1.parseEnvironmentValues)(environment)
        : (0, environment_js_1.parseEnvironment)(environment);
    if (!validated.ok)
        return validated;
    var providerRequestBudget = (_a = resolveProviderRequestBudget === null || resolveProviderRequestBudget === void 0 ? void 0 : resolveProviderRequestBudget(validated.value.REA_ANALYSIS_PROVIDER, environment)) !== null && _a !== void 0 ? _a : (0, result_js_1.ok)(undefined);
    if (!providerRequestBudget.ok)
        return providerRequestBudget;
    return (0, result_js_1.ok)({
        values: Object.fromEntries(Object.entries(environment).sort(function (_a, _b) {
            var left = _a[0];
            var right = _b[0];
            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left, right);
        })),
        timeoutInputs: __assign(__assign({ analysisProvider: validated.value.REA_ANALYSIS_PROVIDER, ghidraStartupTimeoutMs: validated.value.REA_GHIDRA_STARTUP_TIMEOUT_MS, hopperStartupTimeoutMs: validated.value.REA_HOPPER_STARTUP_TIMEOUT_MS }, (validated.value.REA_JEB_MCP_TIMEOUT_MS === undefined
            ? {}
            : { jebMcpTimeoutMs: validated.value.REA_JEB_MCP_TIMEOUT_MS })), (providerRequestBudget.value === undefined
            ? {}
            : { providerRequestTimeoutMs: providerRequestBudget.value })),
    });
};
