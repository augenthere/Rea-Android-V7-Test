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
exports.registerBrowserScenarioCommands = void 0;
var zod_1 = require("zod");
var BrowserScenarioCaptureService_js_1 = require("./application/BrowserScenarioCaptureService.js");
var commandCancellation_js_1 = require("./cli/commandCancellation.js");
var cliCommandNames_js_1 = require("./cliCommandNames.js");
var cliJsonInput_js_1 = require("./cliJsonInput.js");
var cliLogging_js_1 = require("./cliLogging.js");
var analysisErrorCore_js_1 = require("./domain/analysisErrorCore.js");
var analysisErrorBase_js_1 = require("./domain/analysisErrorBase.js");
var analysisErrorProjection_js_1 = require("./domain/analysisErrorProjection.js");
var browserObservationError_js_1 = require("./domain/browserObservationError.js");
var inputIssueProjection_js_1 = require("./domain/inputIssueProjection.js");
var browserScenario_js_1 = require("./domain/browserScenario.js");
var OPERATION = "capture_browser_scenario";
/** Register the one-shot controlled browser scenario command. */
var registerBrowserScenarioCommands = function (cli, logger, environment) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.captureBrowserScenario, {
        description: "Run one bounded Playwright browser scenario and return Evidence",
        args: zod_1.z.object({
            inputJson: zod_1.z
                .string()
                .describe("Inline browser scenario JSON or JSON file path"),
        }),
        run: function (_a) {
            var args = _a.args;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.captureBrowserScenario, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var input, scenario, createBrowserScenarioProvider, provider, result, cause_1;
                    var _a;
                    return __generator(this, function (_b) {
                        switch (_b.label) {
                            case 0: return [4 /*yield*/, (0, cliJsonInput_js_1.parseCliJsonInput)(args.inputJson, OPERATION)];
                            case 1:
                                input = _b.sent();
                                if (!input.ok)
                                    return [2 /*return*/, input.error];
                                scenario = browserScenario_js_1.browserScenarioSchema.safeParse((0, cliJsonInput_js_1.resolveCliJsonPaths)(input.value, [["browser", "executable_path"]]));
                                if (!scenario.success)
                                    return [2 /*return*/, cliError(new analysisErrorCore_js_1.AnalysisInputError(OPERATION, { cause: scenario.error }, (0, inputIssueProjection_js_1.projectInputIssues)(scenario.error.issues, input.value)))];
                                return [4 /*yield*/, Promise.resolve().then(function () { return require("./composition/browserScenario.js"); })];
                            case 2:
                                createBrowserScenarioProvider = (_b.sent()).createBrowserScenarioProvider;
                                provider = createBrowserScenarioProvider(environment);
                                _b.label = 3;
                            case 3:
                                _b.trys.push([3, , 5, 9]);
                                return [4 /*yield*/, (0, BrowserScenarioCaptureService_js_1.captureBrowserScenario)(provider, scenario.data, {
                                        signal: signal,
                                    })];
                            case 4:
                                result = _b.sent();
                                return [2 /*return*/, result.ok ? result.value : cliError(result.error)];
                            case 5:
                                _b.trys.push([5, 7, , 8]);
                                return [4 /*yield*/, ((_a = provider === null || provider === void 0 ? void 0 : provider.close) === null || _a === void 0 ? void 0 : _a.call(provider))];
                            case 6:
                                _b.sent();
                                return [3 /*break*/, 8];
                            case 7:
                                cause_1 = _b.sent();
                                // Failed captures already retain their primary error and partial
                                // observations. A cleanup retry must not replace that outcome.
                                if (result === null || result === void 0 ? void 0 : result.ok)
                                    throw new browserObservationError_js_1.BrowserObservationError(OPERATION, "cleanup_failed", {
                                        cause: cause_1,
                                        cleanup: cause_1 instanceof analysisErrorBase_js_1.AnalysisError &&
                                            cause_1.cleanup !== undefined
                                            ? cause_1.cleanup
                                            : {
                                                reason: cause_1 instanceof Error
                                                    ? cause_1.message
                                                    : String(cause_1),
                                                resources: cause_1 instanceof analysisErrorBase_js_1.AnalysisError &&
                                                    cause_1.cleanupResources.length > 0
                                                    ? cause_1.cleanupResources
                                                    : ["browser_transport"],
                                            },
                                        partialObservation: result.value,
                                    });
                                return [3 /*break*/, 8];
                            case 8: return [7 /*endfinally*/];
                            case 9: return [2 /*return*/];
                        }
                    });
                }); });
            });
        },
    });
};
exports.registerBrowserScenarioCommands = registerBrowserScenarioCommands;
var cliError = function (error) { return (__assign({ error: "Browser scenario capture failed" }, (0, analysisErrorProjection_js_1.projectAnalysisError)(error))); };
