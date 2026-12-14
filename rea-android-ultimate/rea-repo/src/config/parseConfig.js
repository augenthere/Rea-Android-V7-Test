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
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseConfig = exports.defaultHopperLauncherPath = void 0;
var node_fs_1 = require("node:fs");
var result_js_1 = require("../domain/result.js");
var environment_js_1 = require("./environment.js");
var homeDirectory_js_1 = require("./homeDirectory.js");
var LinuxHopper_js_1 = require("../application/LinuxHopper.js");
var MacHopperPaths_js_1 = require("../application/MacHopperPaths.js");
var executableAvailable = function (path) {
    try {
        (0, node_fs_1.accessSync)(path, node_fs_1.constants.X_OK);
        return (0, node_fs_1.statSync)(path).isFile();
    }
    catch (_a) {
        return false;
    }
};
var defaultHopperLauncherPath = function (platform, homeDirectory, executable) {
    var _a;
    if (executable === void 0) { executable = executableAvailable; }
    if (platform === "darwin") {
        for (var _i = 0, _b = (0, MacHopperPaths_js_1.macHopperLauncherCandidates)(homeDirectory); _i < _b.length; _i++) {
            var candidate = _b[_i];
            if (executable(candidate))
                return candidate;
        }
        return MacHopperPaths_js_1.MAC_HOPPER_SYSTEM_LAUNCHER;
    }
    if (platform !== "linux")
        return MacHopperPaths_js_1.MAC_HOPPER_SYSTEM_LAUNCHER;
    return ((_a = (0, LinuxHopper_js_1.linuxHopperLauncherCandidates)(homeDirectory).find(executable)) !== null && _a !== void 0 ? _a : LinuxHopper_js_1.REA_MANAGED_LINUX_HOPPER_LAUNCHER);
};
exports.defaultHopperLauncherPath = defaultHopperLauncherPath;
/** Parse provider configuration and runtime prerequisites at the composition root. */
var parseConfig = function (environment) {
    var _a;
    // JEB validates its own timeout during optional provider composition. It is
    // not an AppConfig setting and must not prevent unrelated CLI/MCP startup.
    // Registration validation still checks the complete environment directly.
    var _jebTimeout = environment.REA_JEB_MCP_TIMEOUT_MS, appEnvironment = __rest(environment, ["REA_JEB_MCP_TIMEOUT_MS"]);
    var parsed = (0, environment_js_1.parseEnvironment)(appEnvironment);
    if (!parsed.ok)
        return parsed;
    var env = parsed.value;
    return (0, result_js_1.ok)(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign(__assign({}, (env.REA_MCP_MAX_RESPONSE_BYTES === undefined
        ? {}
        : { mcpMaxResponseBytes: env.REA_MCP_MAX_RESPONSE_BYTES })), (env.REA_MCP_INPUT_SCHEMA_PROFILE === undefined
        ? {}
        : { mcpInputSchemaProfile: env.REA_MCP_INPUT_SCHEMA_PROFILE })), { analysisProvider: env.REA_ANALYSIS_PROVIDER }), (env.REA_IDA_MCP_CONFIG === undefined
        ? {}
        : { idaMcpConfigPath: env.REA_IDA_MCP_CONFIG })), { ghidraInstallDir: env.GHIDRA_INSTALL_DIR, ghidraJavaHome: env.JAVA_HOME, ghidraStartupTimeoutMs: env.REA_GHIDRA_STARTUP_TIMEOUT_MS }), (env.REA_GHIDRA_LANGUAGE_ID === undefined
        ? {}
        : {
            ghidraLanguageOverride: __assign({ languageId: env.REA_GHIDRA_LANGUAGE_ID }, (env.REA_GHIDRA_COMPILER_SPEC_ID === undefined
                ? {}
                : { compilerSpecId: env.REA_GHIDRA_COMPILER_SPEC_ID })),
        })), (env.REA_GHIDRA_SEED_FILE === undefined
        ? {}
        : { ghidraSeedFile: env.REA_GHIDRA_SEED_FILE })), (env.REA_GHIDRA_DISABLED_ANALYZERS === undefined
        ? {}
        : { ghidraDisabledAnalyzers: env.REA_GHIDRA_DISABLED_ANALYZERS })), (env.REA_GHIDRA_NATIVEAOT_JAR === undefined
        ? {}
        : { ghidraNativeAotJar: env.REA_GHIDRA_NATIVEAOT_JAR })), { ilspyCmdPath: env.REA_ILSPY_CMD_PATH, hopperLauncherPath: (_a = env.HOPPER_LAUNCHER_PATH) !== null && _a !== void 0 ? _a : (0, exports.defaultHopperLauncherPath)(process.platform, (0, homeDirectory_js_1.homeDirectoryFromEnvironment)(environment, process.platform)), hopperStartupTimeoutMs: env.REA_HOPPER_STARTUP_TIMEOUT_MS, hopperTargetPath: env.HOPPER_TARGET_PATH, hopperTargetKind: env.HOPPER_TARGET_KIND, hopperLoaderArgs: env.loaderArgs, logLevel: env.REA_LOG_LEVEL, referenceSourcePolicy: {
            secretPatterns: env.referenceSecretPatterns,
        } }));
};
exports.parseConfig = parseConfig;
