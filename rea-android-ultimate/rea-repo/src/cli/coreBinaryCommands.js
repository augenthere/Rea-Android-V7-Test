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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerCoreBinaryCommands = void 0;
var incur_1 = require("incur");
var promises_1 = require("node:fs/promises");
var analysisSelector_js_1 = require("./analysisSelector.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var cliLogging_js_1 = require("../cliLogging.js");
var options_js_1 = require("./options.js");
var javascriptApplicationAnalysis_js_1 = require("./javascriptApplicationAnalysis.js");
var commandCancellation_js_1 = require("./commandCancellation.js");
var androidCommands_js_1 = require("./androidCommands.js");
var cliObservationOptions_js_1 = require("../cliObservationOptions.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var callerPath_js_1 = require("../filesystem/callerPath.js");
/** Register provider-neutral binary overview and procedure CLI commands. */
var registerCoreBinaryCommands = function (cli, logger, runDirectAnalysis) {
    registerOverviewCommands(cli, logger, runDirectAnalysis);
    registerDecompileCommand(cli, logger, runDirectAnalysis);
    registerFunctionCommand(cli, logger, runDirectAnalysis);
    registerInstructionsCommand(cli, logger, runDirectAnalysis);
    registerSearchCommand(cli, logger, runDirectAnalysis);
    registerXrefsCommand(cli, logger, runDirectAnalysis);
    registerTraceCommand(cli, logger, runDirectAnalysis);
};
exports.registerCoreBinaryCommands = registerCoreBinaryCommands;
var registerOverviewCommands = function (cli, logger, runDirectAnalysis) {
    var overviewOptions = incur_1.z.object(__assign({ snapshot: incur_1.z
            .string()
            .min(1)
            .optional()
            .describe("Load and update a local analysis snapshot") }, options_js_1.nativeOpenOptionFields));
    // `analyze` declares the JavaScript integrity policy for its JavaScript
    // lane. Preserve whether the caller supplied it until the target lane is
    // known, then apply the JavaScript default only in that lane. The owner
    // field fills an omission with that default, and an `.optional()` wrapper
    // keeps reporting it, so every binary target would look like an explicit
    // policy. Remove the owner's default before making the CLI option optional;
    // reapply its metadata so help and `--schema` keep describing the option.
    var ownerIntegrityPolicy = cliObservationOptions_js_1.javascriptApplicationOptions.shape.integrityPolicy;
    var defaultIntegrityPolicy = ownerIntegrityPolicy.parse(undefined);
    var policyMetadata = ownerIntegrityPolicy.meta();
    var omittableIntegrityPolicy = ownerIntegrityPolicy
        .removeDefault()
        .optional();
    var laneIntegrityPolicy = policyMetadata === undefined
        ? omittableIntegrityPolicy
        : omittableIntegrityPolicy.meta(policyMetadata);
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.analyze, {
        description: "Get an overview of an app",
        args: incur_1.z.object({
            path: incur_1.z
                .string()
                .min(1)
                .describe("App, program, or analysis database path"),
        }),
        options: overviewOptions.extend({
            integrityPolicy: laneIntegrityPolicy,
            sourcePath: cliObservationOptions_js_1.javascriptApplicationOptions.shape.sourcePath,
        }),
        run: function (_a) { return __awaiter(void 0, [_a], void 0, function (_b) {
            var args = _b.args, options = _b.options;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0: return [4 /*yield*/, routesToJavaScriptAnalysis(args.path, options)];
                    case 1:
                        // Route JavaScript targets exactly like analyze-javascript-application,
                        // including typed cancellation; cancellation wraps logging so its exit
                        // code is not replaced by the logged failure status.
                        if (_c.sent())
                            return [2 /*return*/, (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                                    return (0, cliLogging_js_1.logCliCommand)(logger, "analyze", function () {
                                        var _a;
                                        return (0, javascriptApplicationAnalysis_js_1.runCliJavaScriptApplicationAnalysis)(__assign({ input_path: (0, callerPath_js_1.absoluteCallerPath)(args.path), integrity_policy: (_a = options.integrityPolicy) !== null && _a !== void 0 ? _a : defaultIntegrityPolicy }, (options.sourcePath === undefined
                                            ? {}
                                            : { source_paths: options.sourcePath })), signal);
                                    });
                                })];
                        return [4 /*yield*/, routesToAndroidPackageAnalysis(args.path, options)];
                    case 2:
                        // APK/archive targets: route to Android package inspection which
                        // uses jadx/apktool instead of deep binary analysis providers.
                        if (_c.sent())
                            return [2 /*return*/, (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                                    return (0, cliLogging_js_1.logCliCommand)(logger, "analyze", function () {
                                        return (0, androidCommands_js_1.runCliAndroidPackageOverview)({ path: (0, callerPath_js_1.absoluteCallerPath)(args.path) }, signal);
                                    });
                                })];
                        return [2 /*return*/, (0, cliLogging_js_1.logCliCommand)(logger, "analyze", function () {
                                if (options.sourcePath !== undefined)
                                    throw new analysisErrorCore_js_1.AnalysisInputError("analyze_javascript_application", undefined, [
                                        {
                                            path: ["source_paths"],
                                            reason: "invalid_value",
                                            message: "Source selection requires the static JavaScript ASAR/directory analysis lane.",
                                        },
                                    ]);
                                if (options.integrityPolicy !== undefined)
                                    throw new analysisErrorCore_js_1.AnalysisInputError("analyze_javascript_application", undefined, [
                                        {
                                            path: ["integrity_policy"],
                                            reason: "invalid_value",
                                            message: "An integrity policy requires the static JavaScript ASAR/directory analysis lane; binary_overview accepts no input.",
                                        },
                                    ]);
                                return runDirectAnalysis(args.path, "binary_overview", {}, (0, options_js_1.directAnalysisOptionsFromCli)(logger, options));
                            })];
                }
            });
        }); },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspect, {
        description: "Inspect an app overview with evidence",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("App, program, or analysis database path"),
        }),
        options: overviewOptions,
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, "inspect", function () {
                return runDirectAnalysis(args.path, "binary_overview", {}, (0, options_js_1.directAnalysisOptionsFromCli)(logger, options));
            });
        },
    });
};
var registerDecompileCommand = function (cli, logger, runDirectAnalysis) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.decompile, {
        description: "Read one part of an app as code",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("App or program path"),
            address: incur_1.z
                .string()
                .min(1)
                .optional()
                .describe("Procedure name or address"),
        }),
        options: incur_1.z.object(__assign({ procedure: incur_1.z
                .string()
                .min(1)
                .optional()
                .describe("Procedure name or address; use --procedure=<value> for leading dashes"), "file-offset": incur_1.z
                .string()
                .regex(/^0x[0-9a-fA-F]+$/u)
                .optional()
                .describe("Ghidra source-file byte offset; mapped internally to an analysis address"), snapshot: incur_1.z
                .string()
                .min(1)
                .optional()
                .describe("Load and update a local analysis snapshot") }, options_js_1.nativeOpenOptionFields)),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, "decompile", function () {
                return runDirectAnalysis(args.path, "procedure_pseudo_code", {
                    procedure: (0, analysisSelector_js_1.resolveCliAnalysisSelector)(args.address, options["file-offset"] === undefined
                        ? options.procedure
                        : (0, analysisSelector_js_1.resolveCliAnalysisSelector)(options.procedure, "file-offset:".concat(options["file-offset"]), "file-offset", "procedure_pseudo_code"), options["file-offset"] === undefined
                        ? "procedure"
                        : "file-offset", "procedure_pseudo_code"),
                }, (0, options_js_1.directAnalysisOptionsFromCli)(logger, options));
            });
        },
    });
};
/** Select static JavaScript analysis only when no binary-analysis option applies. */
var routesToAndroidPackageAnalysis = function (path, options) { return __awaiter(void 0, void 0, void 0, function () { var _a; return __generator(this, function (_b) {
    switch (_b.label) {
        case 0:
            _a = options.provider === undefined;
            if (!_a) return [3 /*break*/, 2];
            return [4 /*yield*/, isApkPath(path)];
        case 1:
            _a = (_b.sent());
            _b.label = 2;
        case 2: return [2 /*return*/, _a];
    }
}); }); };
var isApkPath = function (path) { return __awaiter(void 0, void 0, void 0, function () {
    var lower;
    return __generator(this, function (_a) {
        lower = path.toLowerCase();
        return [2 /*return*/, lower.endsWith(".apk")];
    });
}); };
var routesToJavaScriptAnalysis = function (path, options) { return __awaiter(void 0, void 0, void 0, function () {
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _a = options.provider === undefined &&
                    options.snapshot === undefined &&
                    options["target-format"] === undefined &&
                    options.architecture === undefined &&
                    options["entry-point"] === undefined;
                if (!_a) return [3 /*break*/, 2];
                return [4 /*yield*/, isJavaScriptApplicationPath(path)];
            case 1:
                _a = (_b.sent());
                _b.label = 2;
            case 2: return [2 /*return*/, _a];
        }
    });
}); };
var isJavaScriptApplicationPath = function (path) { return __awaiter(void 0, void 0, void 0, function () {
    var lower, cause_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                lower = path.toLowerCase();
                if (lower.endsWith(".asar"))
                    return [2 /*return*/, true];
                // `A.app/` and `A.app/.` name the same bundle as `A.app`.
                if (lower.replace(/(?:\/\.?)+$/u, "").endsWith(".app"))
                    return [2 /*return*/, false];
                _a.label = 1;
            case 1:
                _a.trys.push([1, 3, , 4]);
                return [4 /*yield*/, (0, promises_1.stat)(path)];
            case 2: return [2 /*return*/, (_a.sent()).isDirectory()];
            case 3:
                cause_1 = _a.sent();
                // A missing or unreadable path is not a JavaScript application directory;
                // the caller falls through to direct binary analysis instead.
                void cause_1;
                return [2 /*return*/, false];
            case 4: return [2 /*return*/];
        }
    });
}); };
var registerXrefsCommand = function (cli, logger, runDirectAnalysis) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.xrefs, {
        description: "List bounded references to an analyzed address",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("App or program path"),
            address: incur_1.z.string().min(1).optional().describe("Address or symbol name"),
        }),
        options: incur_1.z.object(__assign({ address: incur_1.z
                .string()
                .min(1)
                .optional()
                .describe("Address or symbol name; use --address=<value> for leading dashes"), snapshot: incur_1.z
                .string()
                .min(1)
                .optional()
                .describe("Load and update a local analysis snapshot") }, options_js_1.nativeOpenOptionFields)),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, "xrefs", function () {
                return runDirectAnalysis(args.path, "xrefs", {
                    address: (0, analysisSelector_js_1.resolveCliAnalysisSelector)(args.address, options.address, "address", "xrefs"),
                }, (0, options_js_1.directAnalysisOptionsFromCli)(logger, options));
            });
        },
    });
};
var registerTraceCommand = function (cli, logger, runDirectAnalysis) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.trace, {
        description: "Trace a literal feature through analyzed references",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("App or program path"),
            query: incur_1.z.string().min(1).optional().describe("Literal feature query"),
        }),
        options: incur_1.z.object(__assign({ query: incur_1.z
                .string()
                .min(1)
                .optional()
                .describe("Complete literal feature query; use --query=<value> for leading dashes"), caseSensitive: incur_1.z
                .boolean()
                .default(false)
                .describe("Match the query with exact letter case"), snapshot: incur_1.z
                .string()
                .min(1)
                .optional()
                .describe("Load and update a local analysis snapshot") }, options_js_1.nativeOpenOptionFields)),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, "trace", function () {
                return runDirectAnalysis(args.path, "trace_feature", {
                    query: (0, analysisSelector_js_1.resolveCliAnalysisSelector)(args.query, options.query, "query", "trace_feature"),
                    case_sensitive: options.caseSensitive,
                }, (0, options_js_1.directAnalysisOptionsFromCli)(logger, options));
            });
        },
    });
};
var registerFunctionCommand = function (cli, logger, runDirectAnalysis) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.function, {
        description: "Analyze one complete function with evidence",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("App or program path"),
            address: incur_1.z
                .string()
                .min(1)
                .optional()
                .describe("Procedure name or address"),
        }),
        options: incur_1.z.object(__assign({ procedure: incur_1.z
                .string()
                .min(1)
                .optional()
                .describe("Procedure name or address; use --procedure=<value> for leading dashes"), snapshot: incur_1.z
                .string()
                .min(1)
                .optional()
                .describe("Load and update a local analysis snapshot") }, options_js_1.nativeOpenOptionFields)),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, "function", function () {
                return runDirectAnalysis(args.path, "analyze_function", {
                    procedure: (0, analysisSelector_js_1.resolveCliAnalysisSelector)(args.address, options.procedure, "procedure", "analyze_function"),
                }, (0, options_js_1.directAnalysisOptionsFromCli)(logger, options));
            });
        },
    });
};
var registerInstructionsCommand = function (cli, logger, runDirectAnalysis) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.instructions, {
        description: "Read every raw instruction without decompiling",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("App or program path"),
            address: incur_1.z
                .string()
                .min(1)
                .optional()
                .describe("Procedure name or address"),
        }),
        options: incur_1.z.object(__assign({ procedure: incur_1.z
                .string()
                .min(1)
                .optional()
                .describe("Procedure name or address; use --procedure=<value> for leading dashes"), snapshot: incur_1.z
                .string()
                .min(1)
                .optional()
                .describe("Load and update a local analysis snapshot") }, options_js_1.nativeOpenOptionFields)),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.instructions, function () {
                return runDirectAnalysis(args.path, "read_function_instructions", {
                    procedure: (0, analysisSelector_js_1.resolveCliAnalysisSelector)(args.address, options.procedure, "procedure", "read_function_instructions"),
                }, (0, options_js_1.directAnalysisOptionsFromCli)(logger, options));
            });
        },
    });
};
var registerSearchCommand = function (cli, logger, runDirectAnalysis) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.search, {
        description: "Search every analyzed string or procedure name",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("App or program path"),
            pattern: incur_1.z
                .string()
                .min(1)
                .optional()
                .describe("Literal text or regex pattern"),
        }),
        options: incur_1.z.object(__assign({ pattern: incur_1.z
                .string()
                .min(1)
                .optional()
                .describe("Complete literal text or regex pattern; use --pattern=<value> for leading dashes"), kind: incur_1.z
                .enum(["strings", "procedures"])
                .default("strings")
                .describe("Analyzed item kind to search"), mode: incur_1.z
                .enum(["literal", "regex"])
                .default("literal")
                .describe("Interpret the pattern as literal text or a regex"), caseSensitive: incur_1.z
                .boolean()
                .default(false)
                .describe("Match the pattern with exact letter case"), snapshot: incur_1.z
                .string()
                .min(1)
                .optional()
                .describe("Load and update a local analysis snapshot") }, options_js_1.nativeOpenOptionFields)),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, "search", function () {
                return runDirectAnalysis(args.path, options.kind === "strings" ? "search_strings" : "search_procedures", {
                    pattern: (0, analysisSelector_js_1.resolveCliAnalysisSelector)(args.pattern, options.pattern, "pattern", options.kind === "strings"
                        ? "search_strings"
                        : "search_procedures"),
                    mode: options.mode,
                    case_sensitive: options.caseSensitive,
                }, (0, options_js_1.directAnalysisOptionsFromCli)(logger, options));
            });
        },
    });
};
