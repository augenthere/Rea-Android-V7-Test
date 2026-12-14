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
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerJavaScriptRecoveryCommands = void 0;
var incur_1 = require("incur");
var JavaScriptRecoveryService_js_1 = require("../application/javascript/JavaScriptRecoveryService.js");
var javascriptRecovery_js_1 = require("../composition/javascriptRecovery.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var cliLogging_js_1 = require("../cliLogging.js");
var commandCancellation_js_1 = require("./commandCancellation.js");
var finishAnalysisCommand_js_1 = require("./finishAnalysisCommand.js");
/** Share source recovery with MCP while keeping CLI spelling at this boundary. */
var registerJavaScriptRecoveryCommands = function (cli, logger, environment) {
    var service = new JavaScriptRecoveryService_js_1.JavaScriptRecoveryService((0, javascriptRecovery_js_1.createJavaScriptRecoveryProvider)(environment));
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.recoverJavaScriptSources, {
        description: "Recover readable JavaScript modules with source provenance and verified files",
        args: incur_1.z.object({
            path: incur_1.z
                .string()
                .describe("Absolute UTF-8 JavaScript input; never executed"),
            outputDirectory: incur_1.z.string().describe("Absolute absent output directory"),
        }),
        options: incur_1.z.object({
            additionalPath: incur_1.z
                .array(incur_1.z.string())
                .optional()
                .describe("Related absolute UTF-8 JavaScript file; repeat for multiple chunks"),
            extractionMode: incur_1.z
                .enum(["structural", "heuristic", "inspection"])
                .optional()
                .describe("Structural boundaries, heuristic fallback, or inspection-only regions"),
            rewriteLevel: incur_1.z
                .enum(["minimal", "standard", "aggressive"])
                .optional()
                .describe("Upstream syntax recovery level; runtime equivalence remains unknown"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.recoverJavaScriptSources, function () {
                    return (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () {
                        return service.recover(__assign(__assign(__assign({ path: args.path, output_directory: args.outputDirectory }, (options.additionalPath === undefined
                            ? {}
                            : { additional_paths: options.additionalPath })), (options.extractionMode === undefined
                            ? {}
                            : { extraction_mode: options.extractionMode })), (options.rewriteLevel === undefined
                            ? {}
                            : { rewrite_level: options.rewriteLevel })), { signal: signal });
                    }, service, "wakaru", "recover_javascript_sources");
                });
            });
        },
    });
};
exports.registerJavaScriptRecoveryCommands = registerJavaScriptRecoveryCommands;
