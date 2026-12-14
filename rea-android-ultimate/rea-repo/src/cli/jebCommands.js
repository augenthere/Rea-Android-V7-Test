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
exports.registerJebCommands = void 0;
var incur_1 = require("incur");
var JebAnalysisService_js_1 = require("../application/jeb/JebAnalysisService.js");
var jeb_js_1 = require("../composition/jeb.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var cliLogging_js_1 = require("../cliLogging.js");
var commandCancellation_js_1 = require("./commandCancellation.js");
var finishAnalysisCommand_js_1 = require("./finishAnalysisCommand.js");
/** Expose the same explicit JEB requests through one-shot CLI commands. */
var registerJebCommands = function (cli, logger, environment, provider) {
    if (provider === void 0) { provider = (0, jeb_js_1.createJebAnalysisProvider)(environment); }
    var service = new JebAnalysisService_js_1.JebAnalysisService(provider);
    var execute = function (name, operation, input) {
        return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
            return (0, cliLogging_js_1.logCliCommand)(logger, name, function () {
                return (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () { return service.execute(operation, input, { signal: signal }); }, { close: function () { return provider.close(); } }, "jeb", operation);
            });
        });
    };
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectJebClient, {
        description: "Inspect the running JEB MCP client without opening a target",
        args: incur_1.z.object({}),
        run: function () { return execute(cliCommandNames_js_1.CLI_COMMANDS.inspectJebClient, "inspect_jeb_client", {}); },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.openJebProject, {
        description: "Open or create a JEB project from an artifact or .jdb2 database",
        args: incur_1.z.object({
            path: incur_1.z
                .string()
                .describe("Artifact or .jdb2 path resolved by the JEB engine host"),
        }),
        run: function (_a) {
            var args = _a.args;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.openJebProject, "open_jeb_project", args);
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.listJebUnits, {
        description: "List JEB project units by path and type with optional filter",
        args: incur_1.z.object({}),
        options: incur_1.z.object({
            filter: incur_1.z
                .string()
                .optional()
                .describe("Wildcard filter matched against unit paths"),
            "parent-unit-path": incur_1.z
                .string()
                .optional()
                .describe("Restrict results to descendants of this unit path"),
            index: incur_1.z
                .number()
                .int()
                .nonnegative()
                .default(0)
                .describe("Zero-based index of the first result to return"),
            count: incur_1.z
                .number()
                .int()
                .min(1)
                .max(100)
                .default(100)
                .describe("Maximum results; the engine caps unit pages at 100"),
        }),
        run: function (_a) {
            var options = _a.options;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.listJebUnits, "list_jeb_units", __assign(__assign({ index: options.index, count: options.count }, (options.filter === undefined ? {} : { filter: options.filter })), (options["parent-unit-path"] === undefined
                ? {}
                : { parent_unit_path: options["parent-unit-path"] })));
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.decompileJebItem, {
        description: "Decompile one JEB type or method to engine pseudo-code",
        args: incur_1.z.object({
            "item-address": incur_1.z
                .string()
                .min(1)
                .describe("Type or method address within the unit"),
            "item-kind": incur_1.z
                .enum(["type", "method"])
                .describe("Kind of item to decompile"),
        }),
        options: incur_1.z.object({
            "unit-path": incur_1.z
                .string()
                .min(1)
                .optional()
                .describe("Target code unit; the engine's first code unit when omitted"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.decompileJebItem, "decompile_jeb_item", __assign({ item_address: args["item-address"], item_kind: args["item-kind"] }, (options["unit-path"] === undefined
                ? {}
                : { unit_path: options["unit-path"] })));
        },
    });
};
exports.registerJebCommands = registerJebCommands;
