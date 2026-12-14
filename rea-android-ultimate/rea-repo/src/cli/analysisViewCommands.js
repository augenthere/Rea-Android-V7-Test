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
exports.registerAnalysisViewCommands = void 0;
var incur_1 = require("incur");
var AnalysisViewService_js_1 = require("../application/analysisView/AnalysisViewService.js");
var EvidenceBundleFiles_js_1 = require("../application/EvidenceBundleFiles.js");
var InspectEvidenceBundle_js_1 = require("../application/investigation/InspectEvidenceBundle.js");
var sessionToolSchemas_js_1 = require("../contracts/sessionToolSchemas.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var cliJsonInput_js_1 = require("../cliJsonInput.js");
var cliLogging_js_1 = require("../cliLogging.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var inputIssueProjection_js_1 = require("../domain/inputIssueProjection.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var analysisView_js_1 = require("../domain/analysisView/analysisView.js");
/** Project selected views of completed analysis Evidence through the CLI. */
var registerAnalysisViewCommands = function (cli, logger) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectEvidenceBundle, {
        description: "Inspect complete or selected discovery metadata from a local Evidence bundle",
        args: incur_1.z.object({
            inputJson: incur_1.z
                .string()
                .describe("JSON or JSON file with absolute path, detail and optional record filters"),
        }),
        run: function (_a) {
            var args = _a.args;
            return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.inspectEvidenceBundle, function () { return __awaiter(void 0, void 0, void 0, function () {
                var input, schema, parsed, loaded, result;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, (0, cliJsonInput_js_1.parseCliJsonInput)(args.inputJson, cliCommandNames_js_1.CLI_COMMANDS.inspectEvidenceBundle)];
                        case 1:
                            input = _a.sent();
                            if (!input.ok)
                                return [2 /*return*/, input.error];
                            schema = sessionToolSchemas_js_1.getEvidenceBundleInputSchema.safeExtend({
                                path: sessionToolSchemas_js_1.importEvidenceBundleInputSchema.shape.path,
                            });
                            parsed = schema.safeParse(input.value);
                            if (!parsed.success)
                                return [2 /*return*/, __assign({ error: "Evidence bundle inspection failed" }, (0, analysisErrorProjection_js_1.projectAnalysisError)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(cliCommandNames_js_1.CLI_COMMANDS.inspectEvidenceBundle, parsed.error.issues, input.value)))];
                            return [4 /*yield*/, (0, EvidenceBundleFiles_js_1.readEvidenceBundle)(parsed.data.path)];
                        case 2:
                            loaded = _a.sent();
                            if (!loaded.ok)
                                return [2 /*return*/, __assign({ error: "Evidence bundle inspection failed" }, (0, analysisErrorProjection_js_1.projectAnalysisError)(loaded.error))];
                            result = (0, InspectEvidenceBundle_js_1.inspectEvidenceBundle)(loaded.value, parsed.data);
                            return [2 /*return*/, result.ok
                                    ? result.value
                                    : __assign({ error: "Evidence bundle inspection failed" }, (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error))];
                    }
                });
            }); });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectAnalysisView, {
        description: "Project a selected view of completed binary-layout, JavaScript application, native function, artifact-inventory, WASM, Mach-O, Interface Builder, EVM, managed, Android package, Dart AOT, web network capture or pcap Evidence JSON",
        args: incur_1.z.object({
            inputJson: incur_1.z.string().describe("Inline workflow JSON or JSON file path"),
        }),
        run: function (_a) {
            var args = _a.args;
            return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.inspectAnalysisView, function () { return __awaiter(void 0, void 0, void 0, function () {
                var input, parsed, result;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, (0, cliJsonInput_js_1.parseCliJsonInput)(args.inputJson, cliCommandNames_js_1.CLI_COMMANDS.inspectAnalysisView)];
                        case 1:
                            input = _a.sent();
                            if (!input.ok)
                                return [2 /*return*/, input.error];
                            parsed = analysisView_js_1.inspectAnalysisViewInputSchema.safeParse(input.value);
                            if (!parsed.success)
                                return [2 /*return*/, __assign({ error: "Application workflow failed" }, (0, analysisErrorProjection_js_1.projectAnalysisError)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(cliCommandNames_js_1.CLI_COMMANDS.inspectAnalysisView, parsed.error.issues, input.value)))];
                            result = (0, AnalysisViewService_js_1.inspectAnalysisViewValidated)(parsed.data);
                            return [2 /*return*/, result.ok
                                    ? jsonValue_js_1.jsonValueSchema.parse(result.value)
                                    : __assign({ error: "Application workflow failed" }, (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error))];
                    }
                });
            }); });
        },
    });
};
exports.registerAnalysisViewCommands = registerAnalysisViewCommands;
