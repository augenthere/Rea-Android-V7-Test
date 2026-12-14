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
exports.registerElectronCommands = void 0;
var node_path_1 = require("node:path");
var incur_1 = require("incur");
var cliLogging_js_1 = require("../cliLogging.js");
var electronObservation_js_1 = require("../domain/javascript/electronObservation.js");
var electronActiveObservation_js_1 = require("../domain/javascript/electronActiveObservation.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var inputIssueProjection_js_1 = require("../domain/inputIssueProjection.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var electronFuses_js_1 = require("../composition/electronFuses.js");
var cliJsonInput_js_1 = require("../cliJsonInput.js");
var cliObservationOptions_js_1 = require("../cliObservationOptions.js");
var javascriptApplicationAnalysis_js_1 = require("./javascriptApplicationAnalysis.js");
var commandCancellation_js_1 = require("./commandCancellation.js");
var finishAnalysisCommand_js_1 = require("./finishAnalysisCommand.js");
/** Register CLI equivalents of the Electron MCP tools. */
var registerElectronCommands = function (cli, logger, environment) {
    registerElectronObservationCommands(cli, logger);
    registerElectronFuseCommand(cli, logger);
    registerElectronActiveCommand(cli, logger, environment);
    registerJavaScriptApplicationCommand(cli, logger);
    registerJavaScriptRuntimeReconciliationCommand(cli, logger);
};
exports.registerElectronCommands = registerElectronCommands;
var registerElectronFuseCommand = function (cli, logger) {
    var service = (0, electronFuses_js_1.createElectronFuseService)();
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectElectronFuses, {
        description: "Inspect packaged Electron fuse bytes without launching the application",
        args: incur_1.z.object({
            path: incur_1.z
                .string()
                .describe("Local Electron .app, Electron Framework binary, PE executable, or ELF executable"),
        }),
        run: function (_a) {
            var args = _a.args;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.inspectElectronFuses, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var result;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, service.inspect({ path: absoluteElectronFusePath(args.path) }, { signal: signal })];
                            case 1:
                                result = _a.sent();
                                return [2 /*return*/, result.ok ? result.value : (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error)];
                        }
                    });
                }); });
            });
        },
    });
};
/** Anchor relative input without changing which file symlink/.. selects. */
var absoluteElectronFusePath = function (path) {
    if (path === "")
        return path;
    // Win32 resolves dot components before directory links, including drive-relative paths.
    if (node_path_1.sep === "\\")
        return (0, node_path_1.resolve)(path);
    if ((0, node_path_1.isAbsolute)(path))
        return path;
    var base = process.cwd();
    return "".concat(base).concat(base.endsWith(node_path_1.sep) ? "" : node_path_1.sep).concat(path);
};
var registerElectronActiveCommand = function (cli, logger, environment) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.captureElectronScenario, {
        description: "Run one owned Electron scenario with cancellable actions",
        args: incur_1.z.object({
            inputJson: incur_1.z
                .string()
                .describe("Inline JSON or a JSON file matching capture_electron_scenario"),
        }),
        run: function (_a) {
            var args = _a.args;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.captureElectronScenario, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var input, parsed, captureElectronScenario, createElectronScenarioProvider, result;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, (0, cliJsonInput_js_1.parseCliJsonInput)(args.inputJson, "capture_electron_scenario")];
                            case 1:
                                input = _a.sent();
                                if (!input.ok)
                                    return [2 /*return*/, input.error];
                                parsed = electronActiveObservation_js_1.electronActiveObservationInputSchema.safeParse((0, cliJsonInput_js_1.resolveCliJsonPaths)(input.value, [
                                    ["executable_path"],
                                    ["application_path"],
                                    ["application_root"],
                                ]));
                                if (!parsed.success)
                                    return [2 /*return*/, inputError("capture_electron_scenario", parsed.error.issues, input.value)];
                                return [4 /*yield*/, Promise.resolve().then(function () { return require("../application/javascript/ElectronActiveObservationService.js"); })];
                            case 2:
                                captureElectronScenario = (_a.sent()).captureElectronScenario;
                                return [4 /*yield*/, Promise.resolve().then(function () { return require("../composition/electronScenario.js"); })];
                            case 3:
                                createElectronScenarioProvider = (_a.sent()).createElectronScenarioProvider;
                                return [4 /*yield*/, captureElectronScenario(createElectronScenarioProvider(environment), parsed.data, { signal: signal })];
                            case 4:
                                result = _a.sent();
                                return [2 /*return*/, result.ok ? result.value : cliError(result.error)];
                        }
                    });
                }); });
            });
        },
    });
};
var registerJavaScriptRuntimeReconciliationCommand = function (cli, logger) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.reconcileJavaScriptRuntime, {
        description: "Reconcile static application and passive runtime Evidence JSON",
        args: incur_1.z.object({
            inputJson: incur_1.z
                .string()
                .describe("Inline JSON or a JSON file path matching reconcile_javascript_runtime"),
        }),
        run: function (_a) {
            var args = _a.args;
            return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.reconcileJavaScriptRuntime, function () { return __awaiter(void 0, void 0, void 0, function () {
                var input, reconcileJavaScriptRuntimeEvidence, result;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, (0, cliJsonInput_js_1.parseCliJsonInput)(args.inputJson, "reconcile_javascript_runtime")];
                        case 1:
                            input = _a.sent();
                            if (!input.ok)
                                return [2 /*return*/, input.error];
                            return [4 /*yield*/, Promise.resolve().then(function () { return require("../application/javascript/JavaScriptRuntimeReconciliationService.js"); })];
                        case 2:
                            reconcileJavaScriptRuntimeEvidence = (_a.sent()).reconcileJavaScriptRuntimeEvidence;
                            result = reconcileJavaScriptRuntimeEvidence(input.value);
                            return [2 /*return*/, result.ok ? result.value : cliError(result.error)];
                    }
                });
            }); });
        },
    });
};
var registerElectronObservationCommands = function (cli, logger) {
    registerElectronTargetList(cli, logger);
    registerElectronPageInspection(cli, logger);
};
var registerElectronTargetList = function (cli, logger) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.listElectronTargets, {
        description: "List local file pages exposed by the selected Electron CDP endpoint",
        args: incur_1.z.object({
            endpoint: incur_1.z.string().describe("Literal-loopback Electron CDP endpoint"),
        }),
        run: function (_a) {
            var args = _a.args;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, "list-electron-targets", function () { return __awaiter(void 0, void 0, void 0, function () {
                    var context, parsed, listElectronTargets;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, electronObservationContext()];
                            case 1:
                                context = _a.sent();
                                parsed = electronObservation_js_1.listElectronTargetsInputSchema.safeParse({
                                    cdp_endpoint: args.endpoint,
                                });
                                if (!parsed.success)
                                    return [2 /*return*/, inputError("list_electron_targets")];
                                return [4 /*yield*/, Promise.resolve().then(function () { return require("../application/javascript/ElectronObservationService.js"); })];
                            case 2:
                                listElectronTargets = (_a.sent()).listElectronTargets;
                                return [4 /*yield*/, (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () {
                                        return listElectronTargets(context.provider, parsed.data, { signal: signal });
                                    }, {
                                        close: function () { return __awaiter(void 0, void 0, void 0, function () {
                                            var _a, _b;
                                            return __generator(this, function (_c) {
                                                switch (_c.label) {
                                                    case 0: return [4 /*yield*/, ((_b = (_a = context.provider).close) === null || _b === void 0 ? void 0 : _b.call(_a))];
                                                    case 1:
                                                        _c.sent();
                                                        return [2 /*return*/];
                                                }
                                            });
                                        }); },
                                    }, "rea-cdp-electron", "list_electron_targets", undefined, signal)];
                            case 3: return [2 /*return*/, _a.sent()];
                        }
                    });
                }); });
            });
        },
    });
};
var registerElectronPageInspection = function (cli, logger) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectElectronPage, {
        description: "Passively inspect one Electron file page",
        args: incur_1.z.object({
            endpoint: incur_1.z.string().describe("Literal-loopback Electron CDP endpoint"),
            targetId: incur_1.z.string().describe("Target ID from list-electron-targets"),
        }),
        options: cliObservationOptions_js_1.electronPageInspectionOptions,
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, "inspect-electron-page", function () { return __awaiter(void 0, void 0, void 0, function () {
                    var context, parsed, inspectElectronPage;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, electronObservationContext()];
                            case 1:
                                context = _a.sent();
                                parsed = electronObservation_js_1.inspectElectronPageInputSchema.safeParse({
                                    cdp_endpoint: args.endpoint,
                                    target_id: args.targetId,
                                    observation_ms: options.observationMs,
                                    include_script_sources: options.includeScriptSources,
                                });
                                if (!parsed.success)
                                    return [2 /*return*/, inputError("inspect_electron_page")];
                                return [4 /*yield*/, Promise.resolve().then(function () { return require("../application/javascript/ElectronObservationService.js"); })];
                            case 2:
                                inspectElectronPage = (_a.sent()).inspectElectronPage;
                                return [4 /*yield*/, (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () {
                                        return inspectElectronPage(context.provider, parsed.data, { signal: signal });
                                    }, {
                                        close: function () { return __awaiter(void 0, void 0, void 0, function () {
                                            var _a, _b;
                                            return __generator(this, function (_c) {
                                                switch (_c.label) {
                                                    case 0: return [4 /*yield*/, ((_b = (_a = context.provider).close) === null || _b === void 0 ? void 0 : _b.call(_a))];
                                                    case 1:
                                                        _c.sent();
                                                        return [2 /*return*/];
                                                }
                                            });
                                        }); },
                                    }, "rea-cdp-electron", "inspect_electron_page", undefined, signal)];
                            case 3: return [2 /*return*/, _a.sent()];
                        }
                    });
                }); });
            });
        },
    });
};
var registerJavaScriptApplicationCommand = function (cli, logger) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.analyzeJavaScriptApplication, {
        description: "Statically reconstruct a local JavaScript/Electron application",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("ASAR or extracted application path"),
        }),
        options: cliObservationOptions_js_1.javascriptApplicationOptions,
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.analyzeJavaScriptApplication, function () {
                    return (0, javascriptApplicationAnalysis_js_1.runCliJavaScriptApplicationAnalysis)(__assign(__assign(__assign(__assign(__assign({ input_path: args.path, format: options.artifactFormat, integrity_policy: options.integrityPolicy }, (options.maxSemanticNodes === undefined
                        ? {}
                        : { max_semantic_nodes: options.maxSemanticNodes })), (options.maxSemanticNodesPerFile === undefined
                        ? {}
                        : {
                            max_semantic_nodes_per_file: options.maxSemanticNodesPerFile,
                        })), (options.sourcePath === undefined
                        ? {}
                        : { source_paths: options.sourcePath })), (options.maxHeapMb === undefined
                        ? {}
                        : { max_heap_mb: options.maxHeapMb })), (options.analysisTimeoutMs === undefined
                        ? {}
                        : { analysis_timeout_ms: options.analysisTimeoutMs })), signal);
                });
            });
        },
    });
};
var electronObservationContext = function () { return __awaiter(void 0, void 0, void 0, function () {
    var createElectronObservationProvider;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("../composition/electronObservation.js"); })];
            case 1:
                createElectronObservationProvider = (_a.sent()).createElectronObservationProvider;
                return [2 /*return*/, { provider: createElectronObservationProvider() }];
        }
    });
}); };
var inputError = function (operation, issues, input) {
    return cliError(new analysisErrorCore_js_1.AnalysisInputError(operation, undefined, issues === undefined ? [] : (0, inputIssueProjection_js_1.projectInputIssues)(issues, input)));
};
var cliError = function (error) { return (__assign({ error: "Electron analysis failed" }, (0, analysisErrorProjection_js_1.projectAnalysisError)(error))); };
