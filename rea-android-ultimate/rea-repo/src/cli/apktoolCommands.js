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
exports.registerApktoolCommands = void 0;
var incur_1 = require("incur");
var ApktoolResourceAnalysisService_js_1 = require("../application/apktool/ApktoolResourceAnalysisService.js");
var apktool_js_1 = require("../composition/apktool.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var cliLogging_js_1 = require("../cliLogging.js");
var apktoolResourceAnalysis_js_1 = require("../domain/apktool/apktoolResourceAnalysis.js");
var commandCancellation_js_1 = require("./commandCancellation.js");
var finishAnalysisCommand_js_1 = require("./finishAnalysisCommand.js");
/** Expose the same explicit Apktool requests through one-shot CLI commands. */
var registerApktoolCommands = function (cli, logger, environment, provider) {
    if (provider === void 0) { provider = (0, apktool_js_1.createApktoolResourceAnalysisProvider)(environment); }
    var service = new ApktoolResourceAnalysisService_js_1.ApktoolResourceAnalysisService(provider);
    var execute = function (name, operation, input) {
        return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
            return (0, cliLogging_js_1.logCliCommand)(logger, name, function () {
                return (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () { return service.execute(operation, input, { signal: signal }); }, { close: function () { return provider.close(); } }, "apktool", operation);
            });
        });
    };
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectApktoolClient, {
        description: "Inspect the caller-selected apktool launcher without decoding anything",
        args: incur_1.z.object({}),
        run: function () {
            return execute(cliCommandNames_js_1.CLI_COMMANDS.inspectApktoolClient, "inspect_apktool_client", {});
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.decodeAndroidResources, {
        description: "Decode one APK's manifest, metadata, and string resources with apktool",
        args: incur_1.z.object({
            path: incur_1.z.string().min(1).describe("Local APK file to decode"),
        }),
        // The locale grammar and the string-projection default belong to the
        // apktool input owner. Read them from that schema rather than restating a
        // narrower locale pattern, which refused the owner's own advertised
        // `b+zh+Hans+CN` form at the CLI boundary.
        options: incur_1.z.object({
            locale: apktoolResourceAnalysis_js_1.apktoolInputSchemas.decode_android_resources.shape.locale,
            strings: incur_1.z
                .boolean()
                .default(apktoolResourceAnalysis_js_1.apktoolInputSchemas.decode_android_resources.shape.include_strings.parse(undefined))
                .describe("Include string resources; use --no-strings to skip projecting them"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.decodeAndroidResources, "decode_android_resources", __assign({ path: args.path, include_strings: options.strings }, (options.locale === undefined ? {} : { locale: options.locale })));
        },
    });
};
exports.registerApktoolCommands = registerApktoolCommands;
