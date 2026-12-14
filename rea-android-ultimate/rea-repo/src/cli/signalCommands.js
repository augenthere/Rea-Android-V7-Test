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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerSignalCommands = void 0;
var signalDecoders_js_1 = require("../domain/signals/signalDecoders.js");
var incur_1 = require("incur");
var signals_js_1 = require("../composition/signals.js");
var signalRecording_js_1 = require("../domain/signals/signalRecording.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var cliLogging_js_1 = require("../cliLogging.js");
var commandCancellation_js_1 = require("./commandCancellation.js");
var finishAnalysisCommand_js_1 = require("./finishAnalysisCommand.js");
var callerPath_js_1 = require("../filesystem/callerPath.js");
var registerSignalCommands = function (cli, logger, environment, service) {
    if (service === void 0) { service = (0, signals_js_1.createSignalRecordingService)(environment); }
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectSignalDecoders, {
        description: "Search installed sigrok decoders or selected decoder help",
        options: incur_1.z
            .object(__assign(__assign({}, signalDecoders_js_1.inspectSignalDecodersInputSchema.shape), { limit: incur_1.z
                .number()
                .int()
                .positive()
                .max(Number.MAX_SAFE_INTEGER)
                .optional()
                .describe("Maximum matching decoders or help lines to return; defaults to 50"), all: incur_1.z
                .boolean()
                .default(false)
                .describe("Return all remaining matches") }))
            .superRefine(function (options, context) {
            if (options.all && options.limit !== undefined)
                context.addIssue({
                    code: "custom",
                    path: ["all"],
                    message: "all and limit are mutually exclusive",
                });
        }),
        run: function (_a) {
            var _b = _a.options, all = _b.all, options = __rest(_b, ["all"]);
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.inspectSignalDecoders, function () { return __awaiter(void 0, void 0, void 0, function () {
                    return __generator(this, function (_a) {
                        return [2 /*return*/, (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () {
                                return service.inspectDecoders(__assign(__assign({}, options), (all ? { limit: null } : {})), { signal: signal });
                            }, service, "sigrok-recording", "inspect_signal_decoders")];
                    });
                }); });
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.decodeSignalRecording, {
        description: "Decode an existing signal recording with caller-supplied sigrok",
        args: incur_1.z.object({ path: incur_1.z.string().describe("Local signal recording") }),
        options: incur_1.z
            .object(__assign(__assign({}, signalRecording_js_1.signalRecordingOptionsSchema.shape), { line_limit: incur_1.z
                .number()
                .int()
                .positive()
                .optional()
                .describe("Returned output lines per page; default 50"), all_lines: incur_1.z
                .boolean()
                .default(false)
                .describe("Return all remaining output lines instead of a bounded page") }))
            .superRefine(function (options, context) {
            if (options.all_lines && options.line_limit !== undefined)
                context.addIssue({
                    code: "custom",
                    path: ["all_lines"],
                    message: "all_lines and line_limit are mutually exclusive",
                });
        })
            .refine(signalRecording_js_1.withinSignalRecordingSelectorBudget, signalRecording_js_1.signalRecordingSelectorBudgetIssue),
        run: function (_a) {
            var args = _a.args, _b = _a.options, all_lines = _b.all_lines, options = __rest(_b, ["all_lines"]);
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.decodeSignalRecording, function () { return __awaiter(void 0, void 0, void 0, function () {
                    return __generator(this, function (_a) {
                        return [2 /*return*/, (0, finishAnalysisCommand_js_1.finishAnalysisCommand)(function () {
                                return service.decode(__assign(__assign(__assign({}, options), (all_lines ? { line_limit: null } : {})), { path: (0, callerPath_js_1.absoluteCallerPath)(args.path) }), { signal: signal });
                            }, service, "sigrok-recording", "decode_signal_recording")];
                    });
                }); });
            });
        },
    });
};
exports.registerSignalCommands = registerSignalCommands;
