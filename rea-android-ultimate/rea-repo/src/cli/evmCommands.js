"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerEvmCommands = void 0;
var incur_1 = require("incur");
var evm_js_1 = require("../composition/evm.js");
var cliLogging_js_1 = require("../cliLogging.js");
var commandCancellation_js_1 = require("./commandCancellation.js");
var callerPath_js_1 = require("../filesystem/callerPath.js");
var finishAnalysisCommand_js_1 = require("./finishAnalysisCommand.js");
/** Resolve operator paths and preserve explicit encoding through the shared workflow. */
var registerEvmCommands = function (cli, logger, environment) {
    var service = evm_js_1.evmInterfaceModule.create(environment);
    cli.command(evm_js_1.evmInterfaceModule.cliCommand, {
        description: "Infer interface candidates from explicit local EVM bytecode",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Local bytecode carrier"),
            encoding: incur_1.z
                .enum(["raw", "hex"])
                .describe("Selected carrier representation"),
        }),
        run: function (_a) {
            var args = _a.args;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, evm_js_1.evmInterfaceModule.cliCommand, function () {
                    return (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () {
                        return service.inspect({
                            path: (0, callerPath_js_1.absoluteCallerPath)(args.path),
                            encoding: args.encoding,
                        }, { signal: signal });
                    }, service, "evmole-interface", "inspect_evm_interface");
                });
            });
        },
    });
};
exports.registerEvmCommands = registerEvmCommands;
