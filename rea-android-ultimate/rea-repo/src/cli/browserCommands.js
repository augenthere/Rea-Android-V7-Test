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
exports.registerBrowserCommands = void 0;
var incur_1 = require("incur");
var cliBrowserContext_js_1 = require("../cliBrowserContext.js");
var BrowserObservationService_js_1 = require("../application/BrowserObservationService.js");
var cliLogging_js_1 = require("../cliLogging.js");
var browserObservation_js_1 = require("../domain/browserObservation.js");
var webBundleAnalysis_js_1 = require("../domain/webBundleAnalysis.js");
var browserSession_js_1 = require("../domain/browserSession.js");
var inputIssueProjection_js_1 = require("../domain/inputIssueProjection.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var cliObservationOptions_js_1 = require("../cliObservationOptions.js");
var commandCancellation_js_1 = require("./commandCancellation.js");
var finishAnalysisCommand_js_1 = require("./finishAnalysisCommand.js");
/** Register CLI equivalents of the passive browser MCP tools. */
var registerBrowserCommands = function (cli, logger) {
    registerTargetList(cli, logger);
    registerPageInspection(cli, logger);
    registerBundleAnalysis(cli, logger);
    registerObservationSession(cli, logger);
};
exports.registerBrowserCommands = registerBrowserCommands;
var registerTargetList = function (cli, logger) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.listBrowserTargets, {
        description: "List page targets from a selected loopback CDP browser, optionally filtered by origin",
        args: incur_1.z.object({
            endpoint: incur_1.z
                .string()
                .describe("Loopback CDP HTTP endpoint or browser WebSocket URL"),
        }),
        options: incur_1.z.object(__assign({}, cliObservationOptions_js_1.browserScopeOptions)),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, "list-browser-targets", function () { return __awaiter(void 0, void 0, void 0, function () {
                    var context, input, parsed;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                context = (0, cliBrowserContext_js_1.browserContext)();
                                input = {
                                    cdp_endpoint: args.endpoint,
                                    allowed_origins: options.allowedOrigins,
                                };
                                parsed = browserObservation_js_1.listBrowserTargetsInputSchema.safeParse(input);
                                if (!parsed.success)
                                    return [2 /*return*/, (0, cliBrowserContext_js_1.browserCliError)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)("list_browser_targets", parsed.error.issues, input))];
                                return [4 /*yield*/, (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () { return (0, BrowserObservationService_js_1.listBrowserTargets)(context.provider, parsed.data, { signal: signal }); }, {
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
                                    }, context.provider.identity().id, "list_browser_targets", undefined, signal)];
                            case 1: return [2 /*return*/, _a.sent()];
                        }
                    });
                }); });
            });
        },
    });
};
var registerPageInspection = function (cli, logger) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectWebPage, {
        description: "Passively inspect one page through CDP, defaulting to its current origin",
        args: incur_1.z.object({
            endpoint: incur_1.z
                .string()
                .describe("Loopback CDP HTTP endpoint or browser WebSocket URL"),
            targetId: incur_1.z.string().describe("Target ID from list-browser-targets"),
        }),
        options: cliObservationOptions_js_1.browserPageInspectionOptions,
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, "inspect-web-page", function () { return __awaiter(void 0, void 0, void 0, function () {
                    var context, input, parsed;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                context = (0, cliBrowserContext_js_1.browserContext)();
                                input = {
                                    cdp_endpoint: args.endpoint,
                                    allowed_origins: options.allowedOrigins,
                                    target_id: args.targetId,
                                    observation_ms: options.observationMs,
                                    include_accessibility_text: options.includeAccessibilityText,
                                    include_console_text: options.includeConsoleText,
                                    include_json_body_shapes: options.includeJsonBodyShapes,
                                    include_websocket_shapes: options.includeWebsocketShapes,
                                    include_script_sources: options.includeScriptSources,
                                    include_storage_keys: options.includeStorageKeys,
                                    include_storage_fingerprints: options.includeStorageFingerprints,
                                };
                                parsed = browserObservation_js_1.inspectWebPageInputSchema.safeParse(input);
                                if (!parsed.success)
                                    return [2 /*return*/, (0, cliBrowserContext_js_1.browserCliError)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)("inspect_web_page", parsed.error.issues, input))];
                                return [4 /*yield*/, (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () { return (0, BrowserObservationService_js_1.inspectWebPage)(context.provider, parsed.data, { signal: signal }); }, {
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
                                    }, context.provider.identity().id, "inspect_web_page", undefined, signal)];
                            case 1: return [2 /*return*/, _a.sent()];
                        }
                    });
                }); });
            });
        },
    });
};
var registerBundleAnalysis = function (cli, logger) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.analyzeWebBundle, {
        description: "Capture and statically analyze a page bundle, defaulting to the selected target origin",
        args: incur_1.z.object({
            endpoint: incur_1.z
                .string()
                .describe("Loopback CDP HTTP endpoint or browser WebSocket URL"),
            targetId: incur_1.z.string().describe("Target ID from list-browser-targets"),
        }),
        options: incur_1.z.object(__assign(__assign({}, cliObservationOptions_js_1.browserScopeOptions), { observationMs: (0, cliObservationOptions_js_1.observationDuration)(500), fetchSourceMaps: incur_1.z
                .boolean()
                .default(false)
                .describe("Fetch source maps referenced by captured scripts") })),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, "analyze-web-bundle", function () { return __awaiter(void 0, void 0, void 0, function () {
                    var context, input, parsed;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                context = (0, cliBrowserContext_js_1.browserContext)();
                                input = {
                                    cdp_endpoint: args.endpoint,
                                    allowed_origins: options.allowedOrigins,
                                    target_id: args.targetId,
                                    observation_ms: options.observationMs,
                                    include_script_sources: true,
                                    fetch_source_maps: options.fetchSourceMaps,
                                };
                                parsed = webBundleAnalysis_js_1.analyzeWebBundleInputSchema.safeParse(input);
                                if (!parsed.success)
                                    return [2 /*return*/, (0, cliBrowserContext_js_1.browserCliError)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)("analyze_web_bundle", parsed.error.issues, input))];
                                return [4 /*yield*/, (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () { return (0, BrowserObservationService_js_1.analyzeWebBundle)(context.provider, parsed.data, { signal: signal }); }, {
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
                                    }, context.provider.identity().id, "analyze_web_bundle", undefined, signal)];
                            case 1: return [2 /*return*/, _a.sent()];
                        }
                    });
                }); });
            });
        },
    });
};
var registerObservationSession = function (cli, logger) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.observeWebSession, {
        description: "Observe user-driven page navigation during a chosen window",
        args: incur_1.z.object({
            endpoint: incur_1.z
                .string()
                .describe("Loopback CDP HTTP endpoint or browser WebSocket URL"),
            targetId: incur_1.z.string().describe("Target ID from list-browser-targets"),
        }),
        options: incur_1.z.object(__assign(__assign({}, cliObservationOptions_js_1.browserScopeOptions), { observationMs: (0, cliObservationOptions_js_1.observationDuration)(10000, 1) })),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, "observe-web-session", function () { return __awaiter(void 0, void 0, void 0, function () {
                    var context, input, parsed;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                context = (0, cliBrowserContext_js_1.browserContext)();
                                input = {
                                    cdp_endpoint: args.endpoint,
                                    allowed_origins: options.allowedOrigins,
                                    target_id: args.targetId,
                                    observation_ms: options.observationMs,
                                };
                                parsed = browserSession_js_1.observeWebSessionInputSchema.safeParse(input);
                                if (!parsed.success)
                                    return [2 /*return*/, (0, cliBrowserContext_js_1.browserCliError)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)("observe_web_session", parsed.error.issues, input))];
                                return [4 /*yield*/, (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () { return (0, BrowserObservationService_js_1.observeWebSession)(context.provider, parsed.data, { signal: signal }); }, {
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
                                    }, context.provider.identity().id, "observe_web_session", undefined, signal)];
                            case 1: return [2 /*return*/, _a.sent()];
                        }
                    });
                }); });
            });
        },
    });
};
