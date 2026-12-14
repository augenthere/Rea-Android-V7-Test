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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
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
exports.parseEnvironment = exports.parseEnvironmentValues = exports.parseJebMcpTimeoutMs = void 0;
var zod_1 = require("zod");
var node_path_1 = require("node:path");
var configurationErrors_js_1 = require("../domain/configurationErrors.js");
var result_js_1 = require("../domain/result.js");
var providerSelection_js_1 = require("../contracts/providerSelection.js");
var ghidraLanguageOverride_js_1 = require("./ghidraLanguageOverride.js");
var ghidraDisabledAnalyzers_js_1 = require("./ghidraDisabledAnalyzers.js");
var providerStartupTimeout_js_1 = require("./providerStartupTimeout.js");
var mcpInputSchemaProfile_js_1 = require("./mcpInputSchemaProfile.js");
var mcpOutputSchemaProfile_js_1 = require("./mcpOutputSchemaProfile.js");
var mcpResponseBudget_js_1 = require("./mcpResponseBudget.js");
var parsers_js_1 = require("./parsers.js");
var environmentSchema = zod_1.z.object({
    REA_ANALYSIS_PROVIDER: providerSelection_js_1.analysisProviderSelectorSchema.default("auto"),
    REA_MCP_MAX_RESPONSE_BYTES: mcpResponseBudget_js_1.mcpResponseBudgetSchema.optional(),
    REA_MCP_INPUT_SCHEMA_PROFILE: mcpInputSchemaProfile_js_1.mcpInputSchemaProfileSchema.optional(),
    REA_MCP_OUTPUT_SCHEMA_PROFILE: mcpOutputSchemaProfile_js_1.mcpOutputSchemaProfileSchema.optional(),
    REA_IDA_MCP_CONFIG: zod_1.z
        .string()
        .min(1)
        .refine(node_path_1.isAbsolute, "REA_IDA_MCP_CONFIG must be absolute")
        .optional(),
    REA_JEB_MCP_TIMEOUT_MS: providerStartupTimeout_js_1.providerStartupTimeoutSchema.optional(),
    GHIDRA_INSTALL_DIR: zod_1.z
        .string()
        .min(1)
        .refine(node_path_1.isAbsolute, "GHIDRA_INSTALL_DIR must be absolute")
        .optional(),
    JAVA_HOME: zod_1.z
        .string()
        .min(1)
        .refine(node_path_1.isAbsolute, "JAVA_HOME must be absolute")
        .optional(),
    REA_GHIDRA_NATIVEAOT_JAR: zod_1.z
        .string()
        .min(1)
        .refine(node_path_1.isAbsolute, "REA_GHIDRA_NATIVEAOT_JAR must be absolute")
        .optional(),
    REA_GHIDRA_STARTUP_TIMEOUT_MS: providerStartupTimeout_js_1.providerStartupTimeoutSchema.default(providerStartupTimeout_js_1.DEFAULT_GHIDRA_STARTUP_TIMEOUT_MS),
    REA_HOPPER_STARTUP_TIMEOUT_MS: providerStartupTimeout_js_1.providerStartupTimeoutSchema.default(providerStartupTimeout_js_1.DEFAULT_HOPPER_STARTUP_TIMEOUT_MS),
    REA_SWIFTC_COMPILE_TIMEOUT_MS: providerStartupTimeout_js_1.providerStartupTimeoutSchema.default(providerStartupTimeout_js_1.DEFAULT_SWIFTC_COMPILE_TIMEOUT_MS),
    REA_GHIDRA_LANGUAGE_ID: ghidraLanguageOverride_js_1.ghidraLanguageIdSchema.optional(),
    REA_GHIDRA_COMPILER_SPEC_ID: ghidraLanguageOverride_js_1.ghidraCompilerSpecIdSchema.optional(),
    REA_GHIDRA_DISABLED_ANALYZERS: ghidraDisabledAnalyzers_js_1.ghidraDisabledAnalyzersSchema.optional(),
    REA_GHIDRA_SEED_FILE: zod_1.z
        .string()
        .min(1)
        .refine(node_path_1.isAbsolute, "REA_GHIDRA_SEED_FILE must be absolute")
        .optional(),
    REA_ILSPY_CMD_PATH: zod_1.z
        .string()
        .min(1)
        .refine(node_path_1.isAbsolute, "REA_ILSPY_CMD_PATH must be absolute")
        .optional(),
    HOPPER_LAUNCHER_PATH: zod_1.z.string().min(1).optional(),
    HOPPER_TARGET_PATH: zod_1.z.string().min(1).optional(),
    HOPPER_TARGET_KIND: zod_1.z.enum(["executable", "database"]).default("executable"),
    HOPPER_LOADER_ARGS_JSON: zod_1.z.string().optional(),
    REA_LOG_LEVEL: zod_1.z
        .enum(["trace", "debug", "info", "warn", "error", "fatal", "silent"])
        .default("info"),
    REA_REFERENCE_SECRET_PATTERNS_JSON: zod_1.z.string().default("[]"),
});
/** Parse the JEB-only timeout at its isolated provider-composition boundary. */
var parseJebMcpTimeoutMs = function (value) {
    var _a, _b;
    if (value === undefined)
        return (0, result_js_1.ok)(undefined);
    var parsed = providerStartupTimeout_js_1.providerStartupTimeoutSchema.safeParse(value);
    if (parsed.success)
        return (0, result_js_1.ok)(parsed.data);
    return (0, result_js_1.err)(new configurationErrors_js_1.ConfigurationError("Invalid REA environment configuration", {
        cause: parsed.error,
        settings: [
            {
                setting: "REA_JEB_MCP_TIMEOUT_MS",
                constraint: (_b = (_a = parsed.error.issues[0]) === null || _a === void 0 ? void 0 : _a.message) !== null && _b !== void 0 ? _b : "must be a valid timeout",
            },
        ],
    }));
};
exports.parseJebMcpTimeoutMs = parseJebMcpTimeoutMs;
/** Parse individual settings before layered registration fragments are merged. */
var parseEnvironmentValues = function (environment, unresolvedSettings) {
    if (unresolvedSettings === void 0) { unresolvedSettings = new Set(); }
    // Unknown client-specific entries are preserved by registration owners and
    // still cross the child-process boundary. Check their byte admission before
    // the known-setting schema strips them; never include rejected values.
    // Cordis expression values stay unknown, but their literal names are known.
    var keys = new Set(__spreadArray(__spreadArray([], Object.keys(environment), true), unresolvedSettings, true));
    var invalidEntries = __spreadArray([], keys, true).filter(function (key) {
        var _a;
        return key.includes("\0") ||
            (Object.hasOwn(environment, key) && ((_a = environment[key]) === null || _a === void 0 ? void 0 : _a.includes("\0")));
    })
        .map(function (setting) { return ({
        setting: setting,
        constraint: "Environment variable names and values must not contain NUL bytes",
    }); });
    if (invalidEntries.length > 0)
        return (0, result_js_1.err)(new configurationErrors_js_1.ConfigurationError("Invalid REA environment configuration", {
            settings: invalidEntries,
        }));
    var parsed = environmentSchema.safeParse(environment);
    if (!parsed.success) {
        // Zod messages name the constraint, never the rejected value.
        var settings = parsed.error.issues.map(function (issue) {
            var _a;
            return ({
                setting: String((_a = issue.path[0]) !== null && _a !== void 0 ? _a : "environment"),
                constraint: issue.message,
            });
        });
        return (0, result_js_1.err)(new configurationErrors_js_1.ConfigurationError("Invalid REA environment configuration", {
            cause: parsed.error,
            settings: settings,
        }));
    }
    var _a = parsed.data, encodedLoaderArgs = _a.HOPPER_LOADER_ARGS_JSON, encodedSecretPatterns = _a.REA_REFERENCE_SECRET_PATTERNS_JSON, env = __rest(_a, ["HOPPER_LOADER_ARGS_JSON", "REA_REFERENCE_SECRET_PATTERNS_JSON"]);
    var loaderArgs = (0, parsers_js_1.parseLoaderArgs)(encodedLoaderArgs);
    if (!loaderArgs.ok)
        return loaderArgs;
    var secretPatterns = (0, parsers_js_1.parseStringArray)(encodedSecretPatterns, "REA_REFERENCE_SECRET_PATTERNS_JSON");
    if (!secretPatterns.ok)
        return secretPatterns;
    return (0, result_js_1.ok)(__assign(__assign({}, env), { loaderArgs: loaderArgs.value, referenceSecretPatterns: secretPatterns.value }));
};
exports.parseEnvironmentValues = parseEnvironmentValues;
/** Validate complete runtime semantics without probing the host or persisting defaults. */
var parseEnvironment = function (environment, 
// Registration expressions are not evaluated; their absence is not proven.
unresolvedSettings) {
    if (unresolvedSettings === void 0) { unresolvedSettings = new Set(); }
    var parsed = (0, exports.parseEnvironmentValues)(environment, unresolvedSettings);
    if (!parsed.ok)
        return parsed;
    var env = parsed.value;
    // Ghidra's analyzeHeadless accepts -cspec only together with -processor.
    if (env.REA_GHIDRA_COMPILER_SPEC_ID !== undefined &&
        env.REA_GHIDRA_LANGUAGE_ID === undefined &&
        !unresolvedSettings.has("REA_GHIDRA_LANGUAGE_ID"))
        return (0, result_js_1.err)(new configurationErrors_js_1.ConfigurationError("Invalid REA environment configuration", {
            settings: [
                {
                    setting: "REA_GHIDRA_COMPILER_SPEC_ID",
                    constraint: "requires REA_GHIDRA_LANGUAGE_ID",
                },
            ],
        }));
    return parsed;
};
exports.parseEnvironment = parseEnvironment;
