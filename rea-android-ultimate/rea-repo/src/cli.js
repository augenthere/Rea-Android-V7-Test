"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCli = exports.cliConfigurationError = void 0;
var captureCommands_js_1 = require("./cli/captureCommands.js");
var signalCommands_js_1 = require("./cli/signalCommands.js");
var wasmCommands_js_1 = require("./cli/wasmCommands.js");
var snapshotEnvironment_js_1 = require("./process/snapshotEnvironment.js");
var directAnalysis_js_1 = require("./composition/directAnalysis.js");
var evmCommands_js_1 = require("./cli/evmCommands.js");
var goCommands_js_1 = require("./cli/goCommands.js");
var rustCommands_js_1 = require("./cli/rustCommands.js");
var sqliteCommands_js_1 = require("./cli/sqliteCommands.js");
var analysisViewCommands_js_1 = require("./cli/analysisViewCommands.js");
var binaryDiagnosticsCommands_js_1 = require("./cli/binaryDiagnosticsCommands.js");
var fridaCommands_js_1 = require("./cli/fridaCommands.js");
var incur_1 = require("incur");
var logger_js_1 = require("./logger.js");
var analysisErrorProjection_js_1 = require("./domain/analysisErrorProjection.js");
var identity_js_1 = require("./identity.js");
var ClientRegistrationIdentity_js_1 = require("./application/ClientRegistrationIdentity.js");
var setupCommands_js_1 = require("./cli/setupCommands.js");
var coreAnalysisCommands_js_1 = require("./cli/coreAnalysisCommands.js");
var utilityCommands_js_1 = require("./cli/utilityCommands.js");
var artifactCommands_js_1 = require("./cli/artifactCommands.js");
var managedCommands_js_1 = require("./cli/managedCommands.js");
var firmwareCommands_js_1 = require("./cli/firmwareCommands.js");
var androidCommands_js_1 = require("./cli/androidCommands.js");
var apktoolCommands_js_1 = require("./cli/apktoolCommands.js");
var pcapCommands_js_1 = require("./cli/pcapCommands.js");
var flutterCommands_js_1 = require("./cli/flutterCommands.js");
var jebCommands_js_1 = require("./cli/jebCommands.js");
var adbCommands_js_1 = require("./cli/adbCommands.js");
var blaCommands_js_1 = require("./cli/blaCommands.js");
var fissionCommands_js_1 = require("./cli/fissionCommands.js");
var cliEvidenceCommands_js_1 = require("./cliEvidenceCommands.js");
var processCommands_js_1 = require("./cli/processCommands.js");
var browserCommands_js_1 = require("./cli/browserCommands.js");
var webScriptCommands_js_1 = require("./cli/webScriptCommands.js");
var webModuleCommands_js_1 = require("./cli/webModuleCommands.js");
var webSourceLocationCommands_js_1 = require("./cli/webSourceLocationCommands.js");
var webRuntimeCommands_js_1 = require("./cli/webRuntimeCommands.js");
var webNetworkCaptureCommands_js_1 = require("./cli/webNetworkCaptureCommands.js");
var javascriptRecoveryCommands_js_1 = require("./cli/javascriptRecoveryCommands.js");
var browserAdvancedCommands_js_1 = require("./cli/browserAdvancedCommands.js");
var cliBrowserScenarioCommands_js_1 = require("./cliBrowserScenarioCommands.js");
var electronCommands_js_1 = require("./cli/electronCommands.js");
var cliJavaScriptRuntimeCommands_js_1 = require("./cliJavaScriptRuntimeCommands.js");
var applicationCommands_js_1 = require("./cli/applicationCommands.js");
var omittableDefaults_js_1 = require("./cli/omittableDefaults.js");
var cliResultOutput_js_1 = require("./cli/cliResultOutput.js");
var reverseEngineeringCommands_js_1 = require("./cli/reverseEngineeringCommands.js");
var cutterCommands_js_1 = require("./cli/cutterCommands.js");
/** Describe CLI settings that are invalid before any command runs, as MCP does. */
var cliConfigurationError = function (selectedEnvironment) {
    var value = selectedEnvironment.REA_LOG_LEVEL;
    if (value === undefined)
        return undefined;
    var level = (0, logger_js_1.parseLogLevel)(value);
    return level.ok ? undefined : (0, analysisErrorProjection_js_1.projectAnalysisError)(level.error).message;
};
exports.cliConfigurationError = cliConfigurationError;
/**
 * Build the one-shot Incur CLI without starting Hopper at import time.
 * Analysis commands acquire and close their own sessions; bare `mcp` and
 * `--mcp` are intercepted by the executable dispatcher before this module loads.
 */
var createCli = function (selectedEnvironment, resultOutput, fridaInstrumentation) {
    if (selectedEnvironment === void 0) { selectedEnvironment = process.env; }
    var environment = (0, snapshotEnvironment_js_1.snapshotEnvironment)(selectedEnvironment);
    var analysis = (0, directAnalysis_js_1.createDirectAnalysis)(environment);
    // The executable reports an invalid level through cliConfigurationError.
    var level = environment.REA_LOG_LEVEL === undefined
        ? undefined
        : (0, logger_js_1.parseLogLevel)(environment.REA_LOG_LEVEL);
    var logger = (0, logger_js_1.createLogger)("cli", (level === null || level === void 0 ? void 0 : level.ok) === true ? level.value : "silent");
    var cli = incur_1.Cli.create(identity_js_1.PRODUCT_IDENTITY.cliBinary, {
        version: identity_js_1.PRODUCT_IDENTITY.packageVersion,
        description: "Reverse engineer anything from your terminal or agent.",
        mcp: {
            command: (0, ClientRegistrationIdentity_js_1.npxRegistrationCommand)().join(" "),
            instructions: "Ask what software, artifact, protocol, or behavior the user wants to understand, then choose the available investigation capabilities that can produce evidence.",
        },
        sync: false,
    });
    (0, setupCommands_js_1.registerSetupCommands)(cli, logger, environment);
    (0, reverseEngineeringCommands_js_1.registerReverseEngineeringCommands)(cli, logger, environment);
    (0, cutterCommands_js_1.registerCutterCommands)(cli, logger, environment);
    (0, coreAnalysisCommands_js_1.registerCoreAnalysisCommands)(cli, logger, analysis.runDirectAnalysis);
    (0, utilityCommands_js_1.registerUtilityCommands)(cli, logger, environment, analysis);
    (0, wasmCommands_js_1.registerWasmCommands)(cli, logger, environment);
    (0, captureCommands_js_1.registerCaptureCommands)(cli, logger, environment);
    (0, signalCommands_js_1.registerSignalCommands)(cli, logger, environment);
    (0, evmCommands_js_1.registerEvmCommands)(cli, logger, environment);
    (0, goCommands_js_1.registerGoCommands)(cli, logger);
    (0, rustCommands_js_1.registerRustCommands)(cli, logger);
    (0, sqliteCommands_js_1.registerSqliteCommands)(cli, logger, environment);
    (0, artifactCommands_js_1.registerArtifactCommands)(cli, logger, analysis.runProviderAnalysis);
    (0, managedCommands_js_1.registerManagedCommands)(cli, logger, analysis.runProviderAnalysis);
    (0, androidCommands_js_1.registerAndroidCommands)(cli, logger, environment);
    (0, apktoolCommands_js_1.registerApktoolCommands)(cli, logger, environment);
    (0, blaCommands_js_1.registerBlaCommands)(cli, logger);
    (0, fissionCommands_js_1.registerFissionCommands)(cli, logger);
    (0, pcapCommands_js_1.registerPcapCommands)(cli, logger, environment);
    (0, flutterCommands_js_1.registerFlutterCommands)(cli, logger);
    (0, jebCommands_js_1.registerJebCommands)(cli, logger, environment);
    (0, adbCommands_js_1.registerAdbCommands)(cli, logger, environment);
    (0, firmwareCommands_js_1.registerFirmwareCommands)(cli, logger, environment);
    (0, binaryDiagnosticsCommands_js_1.registerBinaryDiagnosticsCommands)(cli, logger, environment);
    (0, analysisViewCommands_js_1.registerAnalysisViewCommands)(cli, logger);
    (0, fridaCommands_js_1.registerFridaCommands)(cli, logger, fridaInstrumentation);
    (0, cliEvidenceCommands_js_1.registerEvidenceCommands)(cli, logger);
    (0, processCommands_js_1.registerProcessCommands)(cli, logger, environment);
    (0, browserCommands_js_1.registerBrowserCommands)(cli, logger);
    (0, webScriptCommands_js_1.registerWebScriptCommands)(cli, logger);
    (0, webModuleCommands_js_1.registerWebModuleCommands)(cli, logger, environment);
    (0, webSourceLocationCommands_js_1.registerWebSourceLocationCommands)(cli, logger, environment);
    (0, webRuntimeCommands_js_1.registerWebRuntimeCommands)(cli, logger);
    (0, webNetworkCaptureCommands_js_1.registerWebNetworkCaptureCommands)(cli, logger, environment);
    (0, javascriptRecoveryCommands_js_1.registerJavaScriptRecoveryCommands)(cli, logger, environment);
    (0, browserAdvancedCommands_js_1.registerAdvancedBrowserCommands)(cli, logger);
    (0, cliBrowserScenarioCommands_js_1.registerBrowserScenarioCommands)(cli, logger, environment);
    (0, electronCommands_js_1.registerElectronCommands)(cli, logger, environment);
    (0, cliJavaScriptRuntimeCommands_js_1.registerJavaScriptRuntimeObservationCommands)(cli, logger);
    (0, applicationCommands_js_1.registerApplicationCommands)(cli, logger);
    (0, omittableDefaults_js_1.presentOmittableDefaults)(cli);
    if (resultOutput !== undefined)
        (0, cliResultOutput_js_1.streamCliCommandResults)(cli, resultOutput);
    return cli;
};
exports.createCli = createCli;
