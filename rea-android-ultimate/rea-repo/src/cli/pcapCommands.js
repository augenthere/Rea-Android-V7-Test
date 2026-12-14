"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerPcapCommands = void 0;
var incur_1 = require("incur");
var PcapAnalysisService_js_1 = require("../application/pcap/PcapAnalysisService.js");
var pcap_js_1 = require("../composition/pcap.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var cliLogging_js_1 = require("../cliLogging.js");
var commandCancellation_js_1 = require("./commandCancellation.js");
var finishAnalysisCommand_js_1 = require("./finishAnalysisCommand.js");
/** Expose the same explicit pcap requests through one-shot CLI commands. */
var registerPcapCommands = function (cli, logger, environment, provider) {
    if (provider === void 0) { provider = (0, pcap_js_1.createPcapAnalysisProvider)(environment); }
    var service = new PcapAnalysisService_js_1.PcapAnalysisService(provider);
    var execute = function (name, operation, input) {
        return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
            return (0, cliLogging_js_1.logCliCommand)(logger, name, function () {
                return (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () { return service.execute(operation, input, { signal: signal }); }, { close: function () { return provider.close(); } }, "pcap", operation);
            });
        });
    };
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectPcapClient, {
        description: "Inspect the caller-selected tshark and capinfos binaries without reading a capture",
        args: incur_1.z.object({}),
        run: function () {
            return execute(cliCommandNames_js_1.CLI_COMMANDS.inspectPcapClient, "inspect_pcap_client", {});
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectPcapCapture, {
        description: "Inspect one pcap/pcapng capture: endpoints, DNS, TLS SNI, and protocol distribution",
        args: incur_1.z.object({
            path: incur_1.z
                .string()
                .min(1)
                .describe("Local pcap or pcapng capture file to inspect"),
        }),
        run: function (_a) {
            var args = _a.args;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.inspectPcapCapture, "inspect_pcap_capture", {
                path: args.path,
            });
        },
    });
};
exports.registerPcapCommands = registerPcapCommands;
