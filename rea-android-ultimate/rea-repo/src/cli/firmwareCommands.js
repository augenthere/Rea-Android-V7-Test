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
exports.registerFirmwareCommands = void 0;
var incur_1 = require("incur");
var FirmwareAnalysisService_js_1 = require("../application/firmware/FirmwareAnalysisService.js");
var firmware_js_1 = require("../composition/firmware.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var cliLogging_js_1 = require("../cliLogging.js");
var firmwareAnalysis_js_1 = require("../domain/firmware/firmwareAnalysis.js");
var localPath_js_1 = require("../domain/localPath.js");
var commandCancellation_js_1 = require("./commandCancellation.js");
var callerPath_js_1 = require("../filesystem/callerPath.js");
var finishAnalysisCommand_js_1 = require("./finishAnalysisCommand.js");
/** One-shot firmware CLI commands backed by the same workflows as MCP. */
var registerFirmwareCommands = function (cli, logger, environment) {
    var service = new FirmwareAnalysisService_js_1.FirmwareAnalysisService((0, firmware_js_1.createFirmwareAnalysisProvider)(environment));
    var extractInput = firmwareAnalysis_js_1.firmwareInputSchemas.extract_firmware.shape;
    var range = extractInput.range.unwrap().shape;
    var execute = function (name, operation, input) {
        return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
            return (0, cliLogging_js_1.logCliCommand)(logger, name, function () {
                return (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () { return service.execute(operation, input, { signal: signal }); }, service, operation === "inspect_firmware_regions" ? "binwalk" : "unblob", operation, undefined, signal);
            });
        });
    };
    var path = localPath_js_1.localPathStringSchema.describe("Local firmware path; never executed");
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectFirmwareRegions, {
        description: "Inspect firmware signature candidates without extracting them",
        args: incur_1.z.object({ path: path }),
        run: function (_a) {
            var args = _a.args;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.inspectFirmwareRegions, "inspect_firmware_regions", 
            // CLI paths are operator-relative; resolve before shared validation.
            { path: (0, callerPath_js_1.absoluteCallerPath)(args.path) });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.extractFirmware, {
        description: "Extract selected firmware bytes and return verified files and provenance",
        args: incur_1.z.object({
            path: path,
            outputDirectory: localPath_js_1.localPathStringSchema.describe("Absent output directory; parent must exist"),
        }),
        options: incur_1.z.object({
            offset: range.offset
                .optional()
                .describe("Selected byte offset; requires length"),
            length: range.length
                .optional()
                .describe("Selected byte length; requires offset"),
            maxDepth: extractInput.max_depth,
            maxOutputBytes: extractInput.max_output_bytes,
            maxOutputFiles: extractInput.max_output_files,
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return execute(cliCommandNames_js_1.CLI_COMMANDS.extractFirmware, "extract_firmware", __assign(__assign({ path: (0, callerPath_js_1.absoluteCallerPath)(args.path), output_directory: (0, callerPath_js_1.absoluteCallerPath)(args.outputDirectory) }, (options.offset === undefined && options.length === undefined
                ? {}
                : { range: { offset: options.offset, length: options.length } })), { max_depth: options.maxDepth, max_output_bytes: options.maxOutputBytes, max_output_files: options.maxOutputFiles }));
        },
    });
};
exports.registerFirmwareCommands = registerFirmwareCommands;
