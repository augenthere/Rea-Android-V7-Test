"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerWebSourceLocationCommands = void 0;
var incur_1 = require("incur");
var webSourceLocations_js_1 = require("../composition/webSourceLocations.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var cliLogging_js_1 = require("../cliLogging.js");
var options_js_1 = require("./options.js");
var commandCancellation_js_1 = require("./commandCancellation.js");
var finishAnalysisCommand_js_1 = require("./finishAnalysisCommand.js");
/** Expose the same explicit selected map/point contract through the CLI. */
var registerWebSourceLocationCommands = function (cli, logger, environment) {
    var service = (0, webSourceLocations_js_1.createWebSourceLocationService)(environment);
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.traceWebSourceLocation, {
        description: "Trace one retained script position through an explicitly selected local source map",
        args: incur_1.z.object({
            manifestPath: incur_1.z
                .string()
                .describe("Absolute export_web_scripts manifest path"),
            scriptIndex: (0, options_js_1.cliIntegerArgument)(0).describe("Zero-based manifest script index"),
            sourceMapPath: incur_1.z.string().describe("Absolute local source-map path"),
            sourceMapUrl: incur_1.z
                .string()
                .describe("Absolute source-map URL context; no fetch"),
            line: (0, options_js_1.cliIntegerArgument)(1).describe("One-based generated line"),
            column: (0, options_js_1.cliIntegerArgument)(0).describe("Zero-based UTF-16 generated column"),
        }),
        run: function (_a) {
            var args = _a.args;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.traceWebSourceLocation, function () {
                    return (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () {
                        return service.trace({
                            manifest_path: args.manifestPath,
                            script_index: args.scriptIndex,
                            source_map: {
                                path: args.sourceMapPath,
                                url: args.sourceMapUrl,
                            },
                            generated_position: { line: args.line, column: args.column },
                        }, { signal: signal });
                    }, service, "web-source-location", "trace_web_source_location");
                });
            });
        },
    });
};
exports.registerWebSourceLocationCommands = registerWebSourceLocationCommands;
