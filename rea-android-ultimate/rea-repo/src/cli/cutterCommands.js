"use strict";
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
exports.registerCutterCommands = void 0;
var incur_1 = require("incur");
var CutterBridgeClient_js_1 = require("../cutter/CutterBridgeClient.js");
var CutterBridgeService_js_1 = require("../cutter/CutterBridgeService.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var cliLogging_js_1 = require("../cliLogging.js");
var finishAnalysisCommand_js_1 = require("./finishAnalysisCommand.js");
var result_js_1 = require("../domain/result.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var commandCancellation_js_1 = require("./commandCancellation.js");
var options_js_1 = require("./options.js");
/** Register commands that control an already-running Cutter instance. */
var registerCutterCommands = function (cli, logger, environment) {
    var createCutter = function () {
        return new CutterBridgeService_js_1.CutterBridgeService(new CutterBridgeClient_js_1.CutterBridgeClient(environment));
    };
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.listCutterSessions, {
        description: "List live Cutter instances connected through the REA Python plugin bridge",
        args: incur_1.z.object({}),
        run: function () {
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.listCutterSessions, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var cutter, result, cause_1, cause_2, cleanup;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                cutter = createCutter();
                                _a.label = 1;
                            case 1:
                                _a.trys.push([1, 3, , 4]);
                                return [4 /*yield*/, cutter.listSessions({ signal: signal })];
                            case 2:
                                result = _a.sent();
                                return [3 /*break*/, 4];
                            case 3:
                                cause_1 = _a.sent();
                                result = (0, result_js_1.err)(cause_1 instanceof analysisErrorBase_js_1.AnalysisError
                                    ? cause_1
                                    : new providerAdapterError_js_1.ProviderAdapterError("cutter", "list_cutter_sessions", {
                                        cause: cause_1,
                                    }));
                                return [3 /*break*/, 4];
                            case 4:
                                _a.trys.push([4, 6, , 7]);
                                return [4 /*yield*/, cutter.close()];
                            case 5:
                                _a.sent();
                                return [3 /*break*/, 7];
                            case 6:
                                cause_2 = _a.sent();
                                cleanup = cause_2 instanceof analysisErrorBase_js_1.AnalysisError
                                    ? cause_2
                                    : new providerAdapterError_js_1.ProviderAdapterError("cutter", "list_cutter_sessions", {
                                        cause: cause_2,
                                    });
                                result = (0, result_js_1.err)(result.ok
                                    ? cleanup
                                    : (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(result.error, cleanup, "list_cutter_sessions"));
                                return [3 /*break*/, 7];
                            case 7:
                                if (result.ok && signal.aborted)
                                    result = (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("list_cutter_sessions", {
                                        cause: signal.reason,
                                    }));
                                return [2 /*return*/, result.ok ? result.value : (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error)];
                        }
                    });
                }); });
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.cutterCommand, {
        description: "Execute one Rizin command in a selected live Cutter instance",
        args: incur_1.z.object({
            sessionId: incur_1.z
                .string()
                .uuid()
                .describe("Session ID copied from list-cutter-sessions."),
            expectedGeneration: (0, options_js_1.cliIntegerArgument)(0).describe("Session generation returned by list-cutter-sessions."),
            command: incur_1.z
                .string()
                .min(1)
                .describe("One unrestricted Rizin command to run in Cutter.")
                .refine(function (value) { return !/[\r\n]/u.test(value); }),
        }),
        options: incur_1.z.object({
            jsonOutput: incur_1.z
                .boolean()
                .optional()
                .describe("Return command-specific JSON output when available (independent of CLI output formatting)."),
            json: incur_1.z
                .boolean()
                .optional()
                .describe("Deprecated compatibility input: use --json-output; pass --json=true or --json=false (bare --json formats CLI output)."),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.cutterCommand, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var cutter;
                    return __generator(this, function (_a) {
                        cutter = createCutter();
                        return [2 /*return*/, (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () {
                                var _a, _b;
                                return cutter.execute({
                                    session_id: args.sessionId,
                                    expected_generation: args.expectedGeneration,
                                    command: args.command,
                                    json: (_b = (_a = options.jsonOutput) !== null && _a !== void 0 ? _a : options.json) !== null && _b !== void 0 ? _b : false,
                                }, { signal: signal });
                            }, cutter, "cutter", "cutter_command", undefined, signal)];
                    });
                }); });
            });
        },
    });
};
exports.registerCutterCommands = registerCutterCommands;
