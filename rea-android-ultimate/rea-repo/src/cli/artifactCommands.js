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
exports.registerArtifactCommands = void 0;
var incur_1 = require("incur");
var ArtifactExtractionDestination_js_1 = require("../application/artifacts/ArtifactExtractionDestination.js");
var cliLogging_js_1 = require("../cliLogging.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var registerArtifactCommands = function (cli, logger, runProviderAnalysis) {
    registerInspectionCommand(cli, logger, runProviderAnalysis);
    registerExtractionCommand(cli, logger, runProviderAnalysis);
    registerInterfaceBuilderCommand(cli, logger, runProviderAnalysis);
    registerAssetCatalogCommand(cli, logger, runProviderAnalysis);
    registerDylibResolutionCommand(cli, logger, runProviderAnalysis);
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectKeyedArchive, {
        description: "Inspect a Foundation keyed archive as an object-reference graph",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Foundation plist archive or Apple app bundle"),
            archive: incur_1.z
                .string()
                .default(".")
                .describe("Relative archive path when the target is a bundle"),
        }),
        options: incur_1.z.object({
            root: incur_1.z.string().optional().describe("Named $top archive root"),
            offset: incur_1.z
                .number()
                .int()
                .min(0)
                .default(0)
                .describe("First original object-table index"),
            limit: incur_1.z
                .number()
                .int()
                .min(1)
                .max(20000)
                .default(20000)
                .describe("Maximum object-table entries to return"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.inspectKeyedArchive, function () {
                return runProviderAnalysis(args.path, "inspect_keyed_archive", __assign({ path: args.archive, offset: options.offset, limit: options.limit }, (options.root === undefined ? {} : { root: options.root })), logger);
            });
        },
    });
};
exports.registerArtifactCommands = registerArtifactCommands;
var registerDylibResolutionCommand = function (cli, logger, runProviderAnalysis) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.traceDylibResolution, {
        description: "Trace dyld load-path resolution for a Mach-O or every executable in an app bundle",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Mach-O file or Apple .app bundle path"),
        }),
        options: incur_1.z.object({
            root: incur_1.z
                .array(incur_1.z.string())
                .optional()
                .describe("Process root relative to the bundle or the Mach-O's directory (repeatable)"),
            architecture: incur_1.z
                .enum(["arm64", "arm64e", "x86_64"])
                .optional()
                .describe("Trace only this slice of each root"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.traceDylibResolution, function () {
                return runProviderAnalysis(args.path, "trace_dylib_resolution", __assign(__assign({}, (options.root === undefined ? {} : { roots: options.root })), (options.architecture === undefined
                    ? {}
                    : { architecture: options.architecture })), logger);
            });
        },
    });
};
var registerAssetCatalogCommand = function (cli, logger, runProviderAnalysis) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectAssetCatalog, {
        description: "Inspect compiled Apple asset catalog metadata",
        args: incur_1.z.object({ path: incur_1.z.string().describe("Apple .app bundle path") }),
        options: incur_1.z.object({
            offset: incur_1.z
                .number()
                .int()
                .min(0)
                .default(0)
                .describe("First metadata record"),
            limit: incur_1.z
                .number()
                .int()
                .min(1)
                .max(10000)
                .default(1000)
                .describe("Maximum records to return"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.inspectAssetCatalog, function () {
                return runProviderAnalysis(args.path, "inspect_asset_catalog", { offset: options.offset, limit: options.limit }, logger);
            });
        },
    });
};
var registerInterfaceBuilderCommand = function (cli, logger, runProviderAnalysis) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.decodeInterfaceBuilder, {
        description: "Decode compiled storyboard and nib archives from an app bundle",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Apple .app bundle path"),
        }),
        options: incur_1.z.object({
            maxDocuments: incur_1.z
                .number()
                .int()
                .min(1)
                .max(64)
                .default(64)
                .describe("Maximum archives to decode"),
            maxObjects: incur_1.z
                .number()
                .int()
                .min(1)
                .max(20000)
                .default(20000)
                .describe("Maximum graph objects"),
            maxConnections: incur_1.z
                .number()
                .int()
                .min(1)
                .max(40000)
                .default(40000)
                .describe("Maximum decoded connections"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, "decode-interface-builder", function () {
                return runProviderAnalysis(args.path, "decode_interface_builder", {
                    max_documents: options.maxDocuments,
                    max_objects: options.maxObjects,
                    max_connections: options.maxConnections,
                }, logger);
            });
        },
    });
};
var registerExtractionCommand = function (cli, logger, runProviderAnalysis) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.extractArtifact, {
        description: "Extract all regular artifact contents safely",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Application or package path"),
        }),
        options: incur_1.z.object({
            integrityPolicy: incur_1.z
                .enum(["fail", "record-and-continue"])
                .default("fail")
                .describe("Behavior when declared artifact integrity does not match"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, "extract-artifact", function () {
                return runProviderAnalysis(args.path, "extract_artifact", {
                    integrity_policy: options.integrityPolicy,
                    output_root: (0, ArtifactExtractionDestination_js_1.createArtifactExtractionDestination)(),
                }, logger);
            });
        },
    });
};
var registerInspectionCommand = function (cli, logger, runProviderAnalysis) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectArtifact, {
        description: "Inspect one artifact and return all available observations and next probes",
        args: incur_1.z.object({
            path: incur_1.z.string().min(1).describe("Application or package path"),
        }),
        options: incur_1.z.object({
            integrityPolicy: incur_1.z
                .enum(["fail", "record-and-continue"])
                .default("fail")
                .describe("Behavior when declared artifact integrity does not match"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, "inspect-artifact", function () {
                return runProviderAnalysis(args.path, "inspect_artifact", {
                    integrity_policy: options.integrityPolicy,
                }, logger);
            });
        },
    });
};
