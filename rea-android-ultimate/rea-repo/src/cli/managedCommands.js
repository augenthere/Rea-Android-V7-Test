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
exports.registerManagedCommands = void 0;
var incur_1 = require("incur");
var ManagedMemberComparisonService_js_1 = require("../application/managed/ManagedMemberComparisonService.js");
var ManagedNativeVerificationService_js_1 = require("../application/managed/ManagedNativeVerificationService.js");
var ManagedReconstructionService_js_1 = require("../application/managed/ManagedReconstructionService.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var cliJsonInput_js_1 = require("../cliJsonInput.js");
var InvestigationProviders_js_1 = require("../application/InvestigationProviders.js");
var analysisErrorCleanup_js_1 = require("../domain/analysisErrorCleanup.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var providerCleanupError_js_1 = require("../domain/providerCleanupError.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var cliLogging_js_1 = require("../cliLogging.js");
var managedProjectGraphCommand_js_1 = require("./managedProjectGraphCommand.js");
var managedToolContracts_js_1 = require("../contracts/managed/managedToolContracts.js");
var registerManagedCommands = function (cli, logger, runProviderAnalysis) {
    registerInspectManagedArtifact(cli, logger, runProviderAnalysis);
    registerInspectManagedMembers(cli, logger, runProviderAnalysis);
    registerInspectManagedNativeBoundaries(cli, logger, runProviderAnalysis);
    registerCompareManagedMembers(cli, logger);
    registerImportManagedReconstruction(cli, logger);
    registerVerifyManagedNativeBoundaries(cli, logger);
    (0, managedProjectGraphCommand_js_1.registerProjectManagedApplicationGraph)(cli, logger);
};
exports.registerManagedCommands = registerManagedCommands;
var registerInspectManagedArtifact = function (cli, logger, runProviderAnalysis) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectManagedArtifact, {
        description: "Inspect PE/CLI identity without loading target code",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Managed PE executable or assembly path"),
        }),
        run: function (_a) {
            var args = _a.args;
            return (0, cliLogging_js_1.logCliCommand)(logger, "inspect-managed-artifact", function () {
                return runProviderAnalysis(args.path, "inspect_managed_artifact", {}, logger);
            });
        },
    });
};
var registerInspectManagedMembers = function (cli, logger, runProviderAnalysis) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectManagedMembers, {
        description: "Inspect PE/CLI metadata members, signatures, CIL anchors, and ldstr string literals without loading target code",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Managed PE executable or assembly path"),
        }),
        options: incur_1.z.object({
            type: managedToolContracts_js_1.managedMembersInputSchema.shape.type_names.describe("Inspect only members declared by this exact type full name, and the string literals they load, such as System.Threading.Monitor; a nested type is named by its bare name, which selects every nested type of that name (repeatable)"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, "inspect-managed-members", function () {
                return runProviderAnalysis(args.path, "inspect_managed_members", options.type === undefined ? {} : { type_names: options.type }, logger);
            });
        },
    });
};
var registerInspectManagedNativeBoundaries = function (cli, logger, runProviderAnalysis) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectManagedNativeBoundaries, {
        description: "Inspect PE/CLI PInvoke and native implementation boundary declarations without loading target code",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Managed PE executable or assembly path"),
        }),
        run: function (_a) {
            var args = _a.args;
            return (0, cliLogging_js_1.logCliCommand)(logger, "inspect-managed-native-boundaries", function () {
                return runProviderAnalysis(args.path, "inspect_managed_native_boundaries", {}, logger);
            });
        },
    });
};
var compareManagedMemberArgs = incur_1.z.object({
    leftPath: incur_1.z.string().describe("Baseline managed PE executable or assembly"),
    rightPath: incur_1.z.string().describe("Candidate managed PE executable or assembly"),
});
var registerCompareManagedMembers = function (cli, logger) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.compareManagedMembers, {
        description: "Compare managed PE/CLI member inventories by exact declared type, name, and signature; names alone never form a match",
        args: compareManagedMemberArgs,
        run: function (_a) {
            var args = _a.args;
            return (0, cliLogging_js_1.logCliCommand)(logger, "compare-managed-members", function () { return __awaiter(void 0, void 0, void 0, function () {
                var resources, result, cause_1, cleanup, failure, error;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            resources = new ArtifactResourceScope_js_1.ArtifactResourceScope();
                            return [4 /*yield*/, (0, ManagedMemberComparisonService_js_1.compareManagedMemberPaths)({
                                    leftPath: args.leftPath,
                                    rightPath: args.rightPath,
                                }, {}, resources)];
                        case 1:
                            result = _a.sent();
                            _a.label = 2;
                        case 2:
                            _a.trys.push([2, 4, , 5]);
                            return [4 /*yield*/, resources.close()];
                        case 3:
                            _a.sent();
                            return [3 /*break*/, 5];
                        case 4:
                            cause_1 = _a.sent();
                            cleanup = ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cause_1, "Managed member comparison resources");
                            failure = new providerCleanupError_js_1.ProviderCleanupError(InvestigationProviders_js_1.MANAGED_STATIC_PROVIDER.id, cleanup.resources, { reason: cleanup.reason }, __assign({ cause: cause_1, operation: "compare_managed_members" }, (result.ok ? { partialObservation: result.value } : {})));
                            error = result.ok
                                ? failure
                                : (0, analysisErrorCleanup_js_1.analysisErrorWithCleanupFailure)(result.error, failure, "compare_managed_members");
                            return [2 /*return*/, __assign({ error: "Managed member comparison failed" }, (0, analysisErrorProjection_js_1.projectAnalysisError)(error))];
                        case 5: return [2 /*return*/, result.ok
                                ? result.value
                                : __assign({ error: "Managed member comparison failed" }, (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error))];
                    }
                });
            }); });
        },
    });
};
var registerImportManagedReconstruction = function (cli, logger) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.importManagedReconstruction, {
        description: "Import decompiler-produced managed reconstruction against exact static member evidence",
        args: incur_1.z.object({
            inputJson: incur_1.z
                .string()
                .describe("Inline managed reconstruction JSON or JSON file path"),
        }),
        run: function (_a) {
            var args = _a.args;
            return (0, cliLogging_js_1.logCliCommand)(logger, "import-managed-reconstruction", function () { return __awaiter(void 0, void 0, void 0, function () {
                var input, result;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, (0, cliJsonInput_js_1.parseCliJsonInput)(args.inputJson, "import-managed-reconstruction")];
                        case 1:
                            input = _a.sent();
                            if (!input.ok)
                                return [2 /*return*/, input.error];
                            result = (0, ManagedReconstructionService_js_1.importManagedReconstructionEvidence)(input.value);
                            return [2 /*return*/, result.ok ? result.value : (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error)];
                    }
                });
            }); });
        },
    });
};
var registerVerifyManagedNativeBoundaries = function (cli, logger) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.verifyManagedNativeBoundaries, {
        description: "Verify managed P/Invoke declarations against authenticated native Evidence",
        args: incur_1.z.object({
            inputJson: incur_1.z
                .string()
                .describe("Inline managed/native verification JSON or JSON file path"),
        }),
        run: function (_a) {
            var args = _a.args;
            return (0, cliLogging_js_1.logCliCommand)(logger, "verify-managed-native-boundaries", function () { return __awaiter(void 0, void 0, void 0, function () {
                var input, result;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, (0, cliJsonInput_js_1.parseCliJsonInput)(args.inputJson, "verify-managed-native-boundaries")];
                        case 1:
                            input = _a.sent();
                            if (!input.ok)
                                return [2 /*return*/, input.error];
                            result = (0, ManagedNativeVerificationService_js_1.verifyManagedNativeBoundariesEvidence)(input.value);
                            return [2 /*return*/, result.ok ? result.value : (0, analysisErrorProjection_js_1.projectAnalysisError)(result.error)];
                    }
                });
            }); });
        },
    });
};
