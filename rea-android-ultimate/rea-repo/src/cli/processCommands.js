"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerProcessCommands = void 0;
var incur_1 = require("incur");
var ProcessCli_js_1 = require("../application/process/ProcessCli.js");
var cliLogging_js_1 = require("../cliLogging.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var commandCancellation_js_1 = require("./commandCancellation.js");
/** Register direct process capture and comparison commands. */
var registerProcessCommands = function (cli, logger, environment) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.captureProcess, {
        description: "Capture one caller-selected process scenario",
        args: incur_1.z.object({ scenario: incur_1.z.string().describe("Scenario JSON path") }),
        run: function (_a) {
            var args = _a.args;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, "capture-process", function () { return (0, ProcessCli_js_1.captureProcessScenarioFile)(args.scenario, environment, signal); }, ProcessCli_js_1.isProcessCliFailure);
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.compareProcessCaptures, {
        description: "Compare two process capture Evidence JSON files",
        args: incur_1.z.object({
            left: incur_1.z.string().describe("Left capture Evidence JSON path"),
            right: incur_1.z.string().describe("Right capture Evidence JSON path"),
            traceSpec: incur_1.z
                .string()
                .optional()
                .describe("Optional partial-order or finite-trace specification path"),
        }),
        run: function (_a) {
            var args = _a.args;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, "compare-process-captures", function () {
                    return (0, ProcessCli_js_1.compareProcessEvidenceFiles)(args.left, args.right, args.traceSpec, signal);
                }, ProcessCli_js_1.isProcessCliFailure);
            });
        },
    });
};
exports.registerProcessCommands = registerProcessCommands;
