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
exports.registerJavaScriptRuntimeObservationCommands = void 0;
var incur_1 = require("incur");
var JavaScriptRuntimeObservationService_js_1 = require("./application/javascript/JavaScriptRuntimeObservationService.js");
var javascriptRuntimeObservation_js_1 = require("./composition/javascriptRuntimeObservation.js");
var cliCommandNames_js_1 = require("./cliCommandNames.js");
var cliLogging_js_1 = require("./cliLogging.js");
var javascriptRuntimeObservation_js_2 = require("./domain/javascript/javascriptRuntimeObservation.js");
var inputIssueProjection_js_1 = require("./domain/inputIssueProjection.js");
var analysisErrorProjection_js_1 = require("./domain/analysisErrorProjection.js");
var commandCancellation_js_1 = require("./cli/commandCancellation.js");
var observeOptionsSchema = incur_1.z.object({
    runtimeKind: javascriptRuntimeObservation_js_2.javascriptRuntimeKindSchema
        .optional()
        .describe("Declared target role; Inspector cannot authenticate the Electron role"),
    observationMs: incur_1.z
        .number()
        .int()
        .min(0)
        .default(100)
        .describe("Observation window in milliseconds"),
});
/** Register CLI equivalents of passive V8 Inspector tools. */
var registerJavaScriptRuntimeObservationCommands = function (cli, logger) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.listJavaScriptRuntimeTargets, {
        description: "List Node/Electron V8 Inspector targets",
        args: incur_1.z.object({
            endpoint: incur_1.z.string().describe("Literal-loopback Inspector endpoint"),
        }),
        run: function (_a) {
            var args = _a.args;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.listJavaScriptRuntimeTargets, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var context, input, parsed, result;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                context = runtimeContext();
                                input = {
                                    inspector_endpoint: args.endpoint,
                                };
                                parsed = javascriptRuntimeObservation_js_2.listJavaScriptRuntimeTargetsInputSchema.safeParse(input);
                                if (!parsed.success)
                                    return [2 /*return*/, cliError((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)("list_javascript_runtime_targets", parsed.error.issues, input))];
                                return [4 /*yield*/, (0, JavaScriptRuntimeObservationService_js_1.listJavaScriptRuntimeTargets)(context.provider, parsed.data, { signal: signal })];
                            case 1:
                                result = _a.sent();
                                return [2 /*return*/, result.ok ? result.value : cliError(result.error)];
                        }
                    });
                }); });
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.observeJavaScriptRuntime, {
        description: "Passively observe one exact Node/Electron Inspector target",
        args: incur_1.z.object({
            endpoint: incur_1.z.string().describe("Literal-loopback Inspector endpoint"),
            targetId: incur_1.z
                .string()
                .describe("Target from list-javascript-runtime-targets"),
        }),
        options: observeOptionsSchema,
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, commandCancellation_js_1.withCommandCancellation)(function (signal) {
                return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.observeJavaScriptRuntime, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var context, input, parsed, result;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                context = runtimeContext();
                                input = {
                                    inspector_endpoint: args.endpoint,
                                    target_id: args.targetId,
                                    runtime_kind: options.runtimeKind,
                                    observation_ms: options.observationMs,
                                };
                                parsed = javascriptRuntimeObservation_js_2.observeJavaScriptRuntimeInputSchema.safeParse(input);
                                if (!parsed.success)
                                    return [2 /*return*/, cliError((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)("observe_javascript_runtime", parsed.error.issues, input))];
                                return [4 /*yield*/, (0, JavaScriptRuntimeObservationService_js_1.observeJavaScriptRuntime)(context.provider, parsed.data, { signal: signal })];
                            case 1:
                                result = _a.sent();
                                return [2 /*return*/, result.ok ? result.value : cliError(result.error)];
                        }
                    });
                }); });
            });
        },
    });
};
exports.registerJavaScriptRuntimeObservationCommands = registerJavaScriptRuntimeObservationCommands;
var runtimeContext = function () { return ({
    provider: (0, javascriptRuntimeObservation_js_1.createJavaScriptRuntimeObservationProvider)(),
}); };
var cliError = function (error) { return (__assign({ error: "JavaScript runtime observation failed" }, (0, analysisErrorProjection_js_1.projectAnalysisError)(error))); };
