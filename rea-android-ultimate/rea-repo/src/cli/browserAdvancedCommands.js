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
exports.registerAdvancedBrowserCommands = void 0;
var incur_1 = require("incur");
var cliBrowserContext_js_1 = require("../cliBrowserContext.js");
var cliObservationOptions_js_1 = require("../cliObservationOptions.js");
var BrowserObservationService_js_1 = require("../application/BrowserObservationService.js");
var CdpBrowserProvider_js_1 = require("../browser/CdpBrowserProvider.js");
var cliLogging_js_1 = require("../cliLogging.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var browserScenarioDiffValues_js_1 = require("../domain/browserScenarioDiffValues.js");
var browserScenarioCapture_js_1 = require("../domain/browserScenarioCapture.js");
var webCaptureDiffSchemas_js_1 = require("../domain/webCaptureDiffSchemas.js");
var inputIssueProjection_js_1 = require("../domain/inputIssueProjection.js");
var webMcpDiscovery_js_1 = require("../domain/webMcpDiscovery.js");
var webScreenshot_js_1 = require("../domain/webScreenshot.js");
var cliJsonInput_js_1 = require("../cliJsonInput.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var commandCancellation_js_1 = require("./commandCancellation.js");
var finishAnalysisCommand_js_1 = require("./finishAnalysisCommand.js");
/** Register WebMCP, capture-diff, and screenshot CLI equivalents. */
var registerAdvancedBrowserCommands = function (cli, logger) {
    registerWebMcp(cli, logger);
    registerCaptureDiff(cli, logger);
    registerScreenshot(cli, logger);
    registerScreenshotDiff(cli, logger);
};
exports.registerAdvancedBrowserCommands = registerAdvancedBrowserCommands;
var registerWebMcp = function (cli, logger) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.discoverWebMcpTools, {
        description: "Passively discover page-declared WebMCP tools",
        args: incur_1.z.object({
            endpoint: incur_1.z
                .string()
                .describe("Loopback CDP HTTP endpoint or browser WebSocket URL"),
            targetId: incur_1.z.string().describe("Target ID from list-browser-targets"),
        }),
        options: incur_1.z.object(__assign(__assign({}, cliObservationOptions_js_1.browserScopeOptions), { observationMs: incur_1.z
                .number()
                .int()
                .min(0)
                .default(100)
                .describe("Observation duration in milliseconds") })),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, "discover-webmcp-tools", function () { return __awaiter(void 0, void 0, void 0, function () {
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
                                parsed = webMcpDiscovery_js_1.discoverWebMcpToolsInputSchema.safeParse(input);
                                if (!parsed.success)
                                    return [2 /*return*/, inputError("discover_webmcp_tools", (0, inputIssueProjection_js_1.projectInputIssues)(parsed.error.issues, input))];
                                return [4 /*yield*/, (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () {
                                        return (0, BrowserObservationService_js_1.discoverWebMcpTools)(context.provider, parsed.data, { signal: signal });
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
                                    }, context.provider.identity().id, "discover_webmcp_tools", undefined, signal)];
                            case 1: return [2 /*return*/, _a.sent()];
                        }
                    });
                }); });
            });
        },
    });
};
var registerCaptureDiff = function (cli, logger) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.compareWebCaptures, {
        description: "Compare two normalized passive captures or recorded browser scenarios",
        args: incur_1.z.object({
            beforeJson: incur_1.z
                .string()
                .describe("Earlier normalized web capture JSON or JSON file path"),
            afterJson: incur_1.z
                .string()
                .describe("Later normalized web capture JSON or JSON file path"),
        }),
        options: incur_1.z.object({
            normalizationJson: incur_1.z
                .string()
                .default('{"rules":[]}')
                .describe("Recorded literal normalization policy JSON or JSON file path for browser scenarios"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, "compare-web-captures", function () { return __awaiter(void 0, void 0, void 0, function () {
                var inputs, _a, before, after, normalization, scenarioInput, input, parsed, result;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0: return [4 /*yield*/, parseJsonArguments("compare_web_captures", {
                                before: args.beforeJson,
                                after: args.afterJson,
                                normalization: options.normalizationJson,
                            })];
                        case 1:
                            inputs = _b.sent();
                            if (!inputs.ok)
                                return [2 /*return*/, inputs.error];
                            _a = inputs.value, before = _a.before, after = _a.after, normalization = _a.normalization;
                            scenarioInput = [before, after].some(function (capture) {
                                return typeof capture === "object" &&
                                    capture !== null &&
                                    !("inspection" in capture) &&
                                    Object.keys(browserScenarioCapture_js_1.browserScenarioCaptureSchema.shape).some(function (field) { return field in capture; });
                            });
                            input = scenarioInput
                                ? { before_scenario: before, after_scenario: after, normalization: normalization }
                                : { before: before, after: after };
                            parsed = scenarioInput
                                ? browserScenarioDiffValues_js_1.compareBrowserScenariosInputSchema.safeParse(input)
                                : webCaptureDiffSchemas_js_1.compareWebCapturesInputSchema.safeParse(input);
                            if (!parsed.success)
                                return [2 /*return*/, inputError("compare_web_captures", (0, inputIssueProjection_js_1.projectInputIssues)(parsed.error.issues, input))];
                            return [4 /*yield*/, (0, BrowserObservationService_js_1.compareWebCaptureEvidence)(new CdpBrowserProvider_js_1.CdpBrowserProvider(), parsed.data)];
                        case 2:
                            result = _b.sent();
                            return [2 /*return*/, result.ok ? result.value : (0, cliBrowserContext_js_1.browserCliError)(result.error)];
                    }
                });
            }); });
        },
    });
};
var registerScreenshot = function (cli, logger) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.captureWebScreenshot, {
        description: "Capture one visible page viewport within the supplied origin scope",
        args: incur_1.z.object({
            endpoint: incur_1.z
                .string()
                .describe("Loopback CDP HTTP endpoint or browser WebSocket URL"),
            targetId: incur_1.z.string().describe("Target ID from list-browser-targets"),
        }),
        options: incur_1.z.object(__assign({}, cliObservationOptions_js_1.browserScopeOptions)),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, "capture-web-screenshot", function () { return __awaiter(void 0, void 0, void 0, function () {
                    var context, input, parsed;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                context = (0, cliBrowserContext_js_1.browserContext)();
                                input = {
                                    cdp_endpoint: args.endpoint,
                                    allowed_origins: options.allowedOrigins,
                                    target_id: args.targetId,
                                };
                                parsed = webScreenshot_js_1.captureWebScreenshotInputSchema.safeParse(input);
                                if (!parsed.success)
                                    return [2 /*return*/, inputError("capture_web_screenshot", (0, inputIssueProjection_js_1.projectInputIssues)(parsed.error.issues, input))];
                                return [4 /*yield*/, (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () {
                                        return (0, BrowserObservationService_js_1.captureWebScreenshot)(context.provider, parsed.data, { signal: signal });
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
                                    }, context.provider.identity().id, "capture_web_screenshot", undefined, signal)];
                            case 1: return [2 /*return*/, _a.sent()];
                        }
                    });
                }); });
            });
        },
    });
};
var registerScreenshotDiff = function (cli, logger) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.compareWebScreenshots, {
        description: "Compare two self-verifying PNG artifact JSON values",
        args: incur_1.z.object({
            beforeJson: incur_1.z
                .string()
                .describe("Earlier screenshot artifact JSON or JSON file path"),
            afterJson: incur_1.z
                .string()
                .describe("Later screenshot artifact JSON or JSON file path"),
        }),
        options: incur_1.z.object({
            channelThreshold: incur_1.z
                .number()
                .int()
                .min(0)
                .max(255)
                .default(0)
                .describe("Per-channel difference threshold for changed pixels"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, "compare-web-screenshots", function () { return __awaiter(void 0, void 0, void 0, function () {
                var operation, inputs, _a, before, after, input, parsed, result;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            operation = "compare_web_screenshots";
                            return [4 /*yield*/, parseJsonArguments(operation, {
                                    before: args.beforeJson,
                                    after: args.afterJson,
                                })];
                        case 1:
                            inputs = _b.sent();
                            if (!inputs.ok)
                                return [2 /*return*/, inputs.error];
                            _a = inputs.value, before = _a.before, after = _a.after;
                            input = {
                                before: before,
                                after: after,
                                channel_threshold: options.channelThreshold,
                            };
                            parsed = webScreenshot_js_1.compareWebScreenshotsInputSchema.safeParse(input);
                            if (!parsed.success)
                                return [2 /*return*/, (0, cliBrowserContext_js_1.browserCliError)(new analysisErrorCore_js_1.AnalysisInputError(operation, { cause: parsed.error }, (0, inputIssueProjection_js_1.projectInputIssues)(parsed.error.issues, input)))];
                            return [4 /*yield*/, (0, BrowserObservationService_js_1.compareWebScreenshotEvidence)(new CdpBrowserProvider_js_1.CdpBrowserProvider(), parsed.data)];
                        case 2:
                            result = _b.sent();
                            return [2 /*return*/, result.ok ? result.value : (0, cliBrowserContext_js_1.browserCliError)(result.error)];
                    }
                });
            }); });
        },
    });
};
/**
 * Parse each named inline JSON argument or local JSON file, like other
 * JSON-input commands. Screenshot artifacts and scenario captures embed PNG
 * bytes that can exceed the host's command-line length limit.
 */
var parseJsonArguments = function (operation, fields) { return __awaiter(void 0, void 0, void 0, function () {
    var values, _i, _a, _b, field, value, parsed;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                values = {};
                _i = 0, _a = Object.entries(fields);
                _c.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 4];
                _b = _a[_i], field = _b[0], value = _b[1];
                return [4 /*yield*/, (0, cliJsonInput_js_1.parseCliJsonInput)(value, operation)];
            case 2:
                parsed = _c.sent();
                if (!parsed.ok)
                    return [2 /*return*/, isFileInputFailure(parsed.error)
                            ? parsed
                            : {
                                ok: false,
                                error: inputError(operation, [invalidJsonIssue(field)]),
                            }];
                values[field] = parsed.value;
                _c.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4: return [2 /*return*/, { ok: true, value: values }];
        }
    });
}); };
/** File read and decode failures name the selected path; inline JSON does not. */
var isFileInputFailure = function (error) {
    return typeof error === "object" &&
        error !== null &&
        !Array.isArray(error) &&
        "input_path" in error;
};
var invalidJsonIssue = function (field) { return ({
    path: [field],
    reason: "invalid_format",
    expected: "JSON",
}); };
var inputError = function (operation, issues) {
    if (issues === void 0) { issues = []; }
    return (0, cliBrowserContext_js_1.browserCliError)(new analysisErrorCore_js_1.AnalysisInputError(operation, undefined, issues));
};
