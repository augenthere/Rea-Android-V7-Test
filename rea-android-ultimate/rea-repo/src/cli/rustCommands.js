"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerRustCommands = void 0;
var incur_1 = require("incur");
var rust_js_1 = require("../composition/rust.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var cliLogging_js_1 = require("../cliLogging.js");
var finishAnalysisCommand_js_1 = require("./finishAnalysisCommand.js");
var commandCancellation_js_1 = require("./commandCancellation.js");
var callerPath_js_1 = require("../filesystem/callerPath.js");
/** Resolve caller paths and inspect embedded Rust dependencies through the shared workflow. */
var registerRustCommands = function (cli, logger) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectRustBinary, {
        description: "Inspect an embedded cargo-auditable Rust dependency list without target execution",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Local ELF, PE or thin Mach-O image"),
        }),
        run: function (_a) {
            var args = _a.args;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                var service = (0, rust_js_1.createRustBinaryService)();
                return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.inspectRustBinary, function () {
                    return (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () {
                        return service.inspect({ path: (0, callerPath_js_1.absoluteCallerPath)(args.path) }, { signal: signal });
                    }, service, "rust-auditable", "inspect_rust_binary", undefined, signal);
                });
            });
        },
    });
};
exports.registerRustCommands = registerRustCommands;
