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
exports.registerApplicationCommands = void 0;
var reconstructionCoverageInput_js_1 = require("../domain/reconstructionCoverageInput.js");
var incur_1 = require("incur");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var cliJsonInput_js_1 = require("../cliJsonInput.js");
var cliLogging_js_1 = require("../cliLogging.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var androidApplication_js_1 = require("../domain/android/androidApplication.js");
var appleApplication_js_1 = require("../domain/apple/appleApplication.js");
var harmonyApplication_js_1 = require("../domain/harmony/harmonyApplication.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var javascriptFeatureTraceSchemas_js_1 = require("../domain/javascript/javascriptFeatureTraceSchemas.js");
var javascriptSemanticTraceSchemas_js_1 = require("../domain/javascript/javascriptSemanticTraceSchemas.js");
var javascriptApplicationVersionComparisonSchemas_js_1 = require("../domain/javascript/javascriptApplicationVersionComparisonSchemas.js");
var sourceToBundleComparisonSchemas_js_1 = require("../domain/javascript/sourceToBundleComparisonSchemas.js");
var javascriptExportShapeComparisonSchemas_js_1 = require("../domain/javascript/javascriptExportShapeComparisonSchemas.js");
var inputIssueProjection_js_1 = require("../domain/inputIssueProjection.js");
var reconstructionObligationLedgerSchemas_js_1 = require("../domain/reconstructionObligationLedgerSchemas.js");
/** Register CLI equivalents of provider-neutral application graph workflows. */
var registerApplicationCommands = function (cli, logger) {
    registerJsonCommand({
        cli: cli,
        logger: logger,
        name: cliCommandNames_js_1.CLI_COMMANDS.traceApplicationFeature,
        description: "Trace a typed seed through authenticated application Evidence JSON",
        inputSchema: javascriptFeatureTraceSchemas_js_1.traceApplicationFeatureInputSchema,
        workflow: function (input) { return __awaiter(void 0, void 0, void 0, function () {
            var traceApplicationFeatureEvidenceValidated;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("../application/javascript/JavaScriptApplicationWorkflowService.js"); })];
                    case 1:
                        traceApplicationFeatureEvidenceValidated = (_a.sent()).traceApplicationFeatureEvidenceValidated;
                        return [2 /*return*/, traceApplicationFeatureEvidenceValidated(input)];
                }
            });
        }); },
    });
    registerJsonCommand({
        cli: cli,
        logger: logger,
        name: cliCommandNames_js_1.CLI_COMMANDS.traceJavaScriptSemantics,
        description: "Trace bounded static semantic relations through authenticated application Evidence",
        inputSchema: javascriptSemanticTraceSchemas_js_1.traceJavaScriptSemanticsInputSchema,
        workflow: function (input) { return __awaiter(void 0, void 0, void 0, function () {
            var traceJavaScriptSemanticsEvidenceValidated;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("../application/javascript/JavaScriptSemanticTraceService.js"); })];
                    case 1:
                        traceJavaScriptSemanticsEvidenceValidated = (_a.sent()).traceJavaScriptSemanticsEvidenceValidated;
                        return [2 /*return*/, traceJavaScriptSemanticsEvidenceValidated(input)];
                }
            });
        }); },
    });
    registerJsonCommand({
        cli: cli,
        logger: logger,
        name: cliCommandNames_js_1.CLI_COMMANDS.compareApplicationVersions,
        description: "Compare two authenticated JavaScript Application Graph versions",
        inputSchema: javascriptApplicationVersionComparisonSchemas_js_1.compareApplicationVersionsInputSchema,
        workflow: function (input) { return __awaiter(void 0, void 0, void 0, function () {
            var compareApplicationVersionsEvidenceValidated;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("../application/javascript/JavaScriptApplicationWorkflowService.js"); })];
                    case 1:
                        compareApplicationVersionsEvidenceValidated = (_a.sent()).compareApplicationVersionsEvidenceValidated;
                        return [2 /*return*/, compareApplicationVersionsEvidenceValidated(input)];
                }
            });
        }); },
    });
    registerJsonCommand({
        cli: cli,
        logger: logger,
        name: cliCommandNames_js_1.CLI_COMMANDS.compareSourceToBundle,
        description: "Compare committed historical source with authenticated application Evidence",
        inputSchema: sourceToBundleComparisonSchemas_js_1.compareSourceToBundleInputSchema,
        workflow: function (input) { return __awaiter(void 0, void 0, void 0, function () {
            var compareSourceToBundleEvidenceValidated;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("../application/javascript/JavaScriptApplicationWorkflowService.js"); })];
                    case 1:
                        compareSourceToBundleEvidenceValidated = (_a.sent()).compareSourceToBundleEvidenceValidated;
                        return [2 /*return*/, compareSourceToBundleEvidenceValidated(input)];
                }
            });
        }); },
    });
    registerJsonCommand({
        cli: cli,
        logger: logger,
        name: cliCommandNames_js_1.CLI_COMMANDS.compareJavaScriptExportShapes,
        description: "Compare exact static JavaScript export return shapes without execution",
        inputSchema: javascriptExportShapeComparisonSchemas_js_1.compareJavaScriptExportShapesInputSchema,
        workflow: function (input) { return __awaiter(void 0, void 0, void 0, function () {
            var compareJavaScriptExportShapesEvidenceValidated;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("../application/javascript/JavaScriptApplicationWorkflowService.js"); })];
                    case 1:
                        compareJavaScriptExportShapesEvidenceValidated = (_a.sent()).compareJavaScriptExportShapesEvidenceValidated;
                        return [2 /*return*/, compareJavaScriptExportShapesEvidenceValidated(input)];
                }
            });
        }); },
    });
    registerObligationLedgerCommand(cli, logger);
    registerCoverageCommand(cli, logger);
    registerJsonCommand({
        cli: cli,
        logger: logger,
        name: cliCommandNames_js_1.CLI_COMMANDS.projectAndroidApplicationGraph,
        description: "Project authenticated APK inventory Evidence into an Android application graph",
        inputSchema: androidApplication_js_1.androidApplicationProjectionInputSchema,
        workflow: function (input) { return __awaiter(void 0, void 0, void 0, function () {
            var projectAndroidApplicationEvidence, result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("../application/android/AndroidApplicationService.js"); })];
                    case 1:
                        projectAndroidApplicationEvidence = (_a.sent()).projectAndroidApplicationEvidence;
                        result = projectAndroidApplicationEvidence(input);
                        return [2 /*return*/, result.ok
                                ? { ok: true, value: jsonValue_js_1.jsonValueSchema.parse(result.value) }
                                : result];
                }
            });
        }); },
    });
    registerJsonCommand({
        cli: cli,
        logger: logger,
        name: cliCommandNames_js_1.CLI_COMMANDS.projectAppleApplicationGraph,
        description: "Project authenticated IPA or macOS app inventory Evidence into an Apple application graph",
        inputSchema: appleApplication_js_1.appleApplicationProjectionInputSchema,
        workflow: function (input) { return __awaiter(void 0, void 0, void 0, function () {
            var projectAppleApplicationEvidence, result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("../application/apple/AppleApplicationService.js"); })];
                    case 1:
                        projectAppleApplicationEvidence = (_a.sent()).projectAppleApplicationEvidence;
                        result = projectAppleApplicationEvidence(input);
                        return [2 /*return*/, result.ok
                                ? { ok: true, value: jsonValue_js_1.jsonValueSchema.parse(result.value) }
                                : result];
                }
            });
        }); },
    });
    registerJsonCommand({
        cli: cli,
        logger: logger,
        name: cliCommandNames_js_1.CLI_COMMANDS.projectHarmonyApplicationGraph,
        description: "Project authenticated HarmonyOS HAP, HSP, or App Pack inventory Evidence into an application graph",
        inputSchema: harmonyApplication_js_1.harmonyApplicationProjectionInputSchema,
        workflow: function (input) { return __awaiter(void 0, void 0, void 0, function () {
            var projectHarmonyApplicationEvidence, result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("../application/harmony/HarmonyApplicationService.js"); })];
                    case 1:
                        projectHarmonyApplicationEvidence = (_a.sent()).projectHarmonyApplicationEvidence;
                        result = projectHarmonyApplicationEvidence(input);
                        return [2 /*return*/, result.ok
                                ? { ok: true, value: jsonValue_js_1.jsonValueSchema.parse(result.value) }
                                : result];
                }
            });
        }); },
    });
};
exports.registerApplicationCommands = registerApplicationCommands;
var registerObligationLedgerCommand = function (cli, logger) {
    return registerJsonCommand({
        cli: cli,
        logger: logger,
        name: cliCommandNames_js_1.CLI_COMMANDS.buildReconstructionObligationLedger,
        description: "Generate a deterministic Evidence-backed reconstruction obligation ledger page",
        inputSchema: reconstructionObligationLedgerSchemas_js_1.reconstructionObligationLedgerInputSchema,
        workflow: function (input) { return __awaiter(void 0, void 0, void 0, function () {
            var buildReconstructionObligationLedgerEvidenceValidated, result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("../application/ReconstructionObligationLedgerService.js"); })];
                    case 1:
                        buildReconstructionObligationLedgerEvidenceValidated = (_a.sent()).buildReconstructionObligationLedgerEvidenceValidated;
                        result = buildReconstructionObligationLedgerEvidenceValidated(input);
                        return [2 /*return*/, result.ok
                                ? { ok: true, value: jsonValue_js_1.jsonValueSchema.parse(result.value) }
                                : result];
                }
            });
        }); },
    });
};
var registerCoverageCommand = function (cli, logger) {
    return registerJsonCommand({
        cli: cli,
        logger: logger,
        name: cliCommandNames_js_1.CLI_COMMANDS.evaluateReconstructionCoverage,
        description: "Evaluate inline fail-closed reconstruction coverage",
        inputSchema: reconstructionCoverageInput_js_1.reconstructionCoverageEvaluationInputSchema,
        workflow: function (input) { return __awaiter(void 0, void 0, void 0, function () {
            var evaluateReconstructionCoverage, result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, Promise.resolve().then(function () { return require("../application/ReconstructionCoverageService.js"); })];
                    case 1:
                        evaluateReconstructionCoverage = (_a.sent()).evaluateReconstructionCoverage;
                        result = evaluateReconstructionCoverage(input);
                        return [2 /*return*/, result.ok
                                ? { ok: true, value: jsonValue_js_1.jsonValueSchema.parse(result.value) }
                                : result];
                }
            });
        }); },
    });
};
var registerJsonCommand = function (_a) {
    var cli = _a.cli, logger = _a.logger, name = _a.name, description = _a.description, inputSchema = _a.inputSchema, workflow = _a.workflow;
    cli.command(name, {
        description: description,
        args: incur_1.z.object({
            inputJson: incur_1.z.string().describe("Inline workflow JSON or JSON file path"),
        }),
        run: function (_a) {
            var args = _a.args;
            return (0, cliLogging_js_1.logCliCommand)(logger, name, function () { return __awaiter(void 0, void 0, void 0, function () {
                var input, parsed, result;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, (0, cliJsonInput_js_1.parseCliJsonInput)(args.inputJson, name)];
                        case 1:
                            input = _a.sent();
                            if (!input.ok)
                                return [2 /*return*/, input.error];
                            parsed = inputSchema.safeParse(input.value);
                            if (!parsed.success)
                                return [2 /*return*/, __assign({ error: "Application workflow failed" }, (0, analysisErrorProjection_js_1.projectAnalysisError)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(name, parsed.error.issues, input.value)))];
                            return [4 /*yield*/, workflow(parsed.data)];
                        case 2:
                            result = _a.sent();
                            return [2 /*return*/, result.ok
                                    ? result.value
                                    : __assign({ error: "Application workflow failed" }, (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error))];
                    }
                });
            }); });
        },
    });
};
