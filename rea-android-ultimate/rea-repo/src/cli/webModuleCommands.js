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
exports.registerWebModuleCommands = void 0;
var incur_1 = require("incur");
var webModules_js_1 = require("../composition/webModules.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var cliLogging_js_1 = require("../cliLogging.js");
var webModuleTrace_js_1 = require("../domain/webModuleTrace.js");
var options_js_1 = require("./options.js");
var commandCancellation_js_1 = require("./commandCancellation.js");
var finishAnalysisCommand_js_1 = require("./finishAnalysisCommand.js");
var importMapInputSchema = webModuleTrace_js_1.webModuleTraceInputSchema.shape.import_map.unwrap();
/** Expose the same selected-context module trace through the CLI. */
var registerWebModuleCommands = function (cli, logger, environment) {
    var service = (0, webModules_js_1.createWebModuleTraceService)(environment);
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.traceWebModuleImports, {
        description: "Trace one captured script's native imports to URLs and captured source candidates",
        args: incur_1.z.object({
            manifestPath: webModuleTrace_js_1.webModuleTraceInputSchema.shape.manifest_path,
            scriptIndex: (0, options_js_1.cliIntegerArgument)(0).describe("Zero-based manifest script index"),
        }),
        options: incur_1.z.object({
            importerUrl: webModuleTrace_js_1.webModuleTraceInputSchema.shape.importer_url,
            importMapPath: importMapInputSchema.shape.path
                .optional()
                .describe("Absolute local import-map JSON path; requires --import-map-base-url"),
            importMapBaseUrl: importMapInputSchema.shape.base_url
                .optional()
                .describe("HTTP(S) import-map base URL; requires --import-map-path"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.traceWebModuleImports, function () {
                    return (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () {
                        return service.trace(__assign(__assign({ manifest_path: args.manifestPath, script_index: args.scriptIndex }, (options.importerUrl === undefined
                            ? {}
                            : { importer_url: options.importerUrl })), (options.importMapPath === undefined &&
                            options.importMapBaseUrl === undefined
                            ? {}
                            : {
                                import_map: {
                                    path: options.importMapPath,
                                    base_url: options.importMapBaseUrl,
                                },
                            })), { signal: signal });
                    }, service, "web-module-trace", "trace_web_module_imports");
                });
            });
        },
    });
};
exports.registerWebModuleCommands = registerWebModuleCommands;
