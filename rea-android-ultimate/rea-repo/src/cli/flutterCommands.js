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
exports.registerFlutterCommands = void 0;
var incur_1 = require("incur");
var FlutterBuildAnalysisService_js_1 = require("../application/flutter/FlutterBuildAnalysisService.js");
var flutter_js_1 = require("../composition/flutter.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var cliLogging_js_1 = require("../cliLogging.js");
var commandCancellation_js_1 = require("./commandCancellation.js");
var finishAnalysisCommand_js_1 = require("./finishAnalysisCommand.js");
/** Expose the same explicit Flutter requests through one-shot CLI commands. */
var registerFlutterCommands = function (cli, logger, provider) {
    if (provider === void 0) { provider = (0, flutter_js_1.createFlutterBuildAnalysisProvider)(); }
    var specs = [
        {
            command: cliCommandNames_js_1.CLI_COMMANDS.identifyFlutterBuild,
            description: "Identify a Flutter build's Dart snapshot hash and engine facts by pure APK parsing",
            argumentSchema: incur_1.z.object({
                path: incur_1.z.string().min(1).describe("Local APK file to inspect"),
            }),
            operation: "identify_flutter_build",
            toInput: function (arguments_) { return arguments_; },
        },
        {
            command: cliCommandNames_js_1.CLI_COMMANDS.inspectDartAot,
            description: "Inspect one ABI's Dart AOT snapshot: sections, headers, and the string pool",
            argumentSchema: incur_1.z.object({
                path: incur_1.z
                    .string()
                    .min(1)
                    .describe("Local APK carrying a Flutter payload"),
            }),
            optionSchema: incur_1.z.object({
                abi: incur_1.z
                    .string()
                    .min(2)
                    .max(16)
                    .optional()
                    .describe("ABI under lib/ to inspect; defaults to the preferred one"),
            }),
            operation: "inspect_dart_aot",
            toInput: function (arguments_, options) { return (__assign({ path: arguments_.path }, (options.abi === undefined ? {} : { abi: options.abi }))); },
        },
    ];
    var _loop_1 = function (spec) {
        cli.command(spec.command, __assign(__assign({ description: spec.description }, (spec.optionSchema === undefined
            ? { args: spec.argumentSchema }
            : { args: spec.argumentSchema, options: spec.optionSchema })), { run: function (_a) {
                var args = _a.args, options = _a.options;
                return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                    return (0, cliLogging_js_1.logCliCommand)(logger, spec.command, function () {
                        return (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () {
                            return new FlutterBuildAnalysisService_js_1.FlutterBuildAnalysisService(provider).execute(spec.operation, spec.toInput(args, options !== null && options !== void 0 ? options : {}), { signal: signal });
                        }, { close: function () { return provider.close(); } }, "flutter", spec.operation);
                    });
                });
            } }));
    };
    for (var _i = 0, specs_1 = specs; _i < specs_1.length; _i++) {
        var spec = specs_1[_i];
        _loop_1(spec);
    }
};
exports.registerFlutterCommands = registerFlutterCommands;
