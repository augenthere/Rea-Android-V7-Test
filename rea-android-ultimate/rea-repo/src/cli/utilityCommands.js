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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerUtilityCommands = void 0;
var incur_1 = require("incur");
var referenceSourceSummary_js_1 = require("../domain/referenceSourceSummary.js");
var ArtifactReader_js_1 = require("../artifacts/ArtifactReader.js");
var ArtifactResourceScope_js_1 = require("../artifacts/ArtifactResourceScope.js");
var ReferenceSourceImport_js_1 = require("../application/ReferenceSourceImport.js");
var ReferenceSourceImportTypes_js_1 = require("../application/ReferenceSourceImportTypes.js");
var parseConfig_js_1 = require("../config/parseConfig.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var inputIssueProjection_js_1 = require("../domain/inputIssueProjection.js");
var safeJson_js_1 = require("../domain/safeJson.js");
var nativeUiObservation_js_1 = require("../domain/native/nativeUiObservation.js");
var identity_js_1 = require("../identity.js");
var cliLogging_js_1 = require("../cliLogging.js");
var cliCommandNames_js_1 = require("../cliCommandNames.js");
var nativeToolContracts_js_1 = require("../contracts/native/nativeToolContracts.js");
var referenceSourceImportStatus_js_1 = require("./referenceSourceImportStatus.js");
var nativeCallCommands_js_1 = require("./nativeCallCommands.js");
var registerUtilityCommands = function (cli, logger, environment, analysis) {
    var runProviderAnalysis = analysis.runProviderAnalysis;
    registerCapabilityCommands(cli, logger, analysis);
    registerNativeCommands(cli, logger, runProviderAnalysis);
    (0, nativeCallCommands_js_1.registerNativeCallCommands)(cli, logger, runProviderAnalysis);
    registerNativeUiCommands(cli, logger, runProviderAnalysis);
    registerReferenceSourceCommand(cli, logger, environment);
};
exports.registerUtilityCommands = registerUtilityCommands;
var nativeUiScopeOptions = {
    pid: incur_1.z.number().int().positive().describe("Existing application PID"),
    windowId: incur_1.z
        .number()
        .int()
        .positive()
        .describe("Exact selected application window ID"),
    screenshot: incur_1.z
        .boolean()
        .default(true)
        .describe("Capture only the selected window"),
    accessibility: incur_1.z
        .boolean()
        .default(true)
        .describe("Read the selected window accessibility tree"),
    maxNodes: incur_1.z
        .number()
        .int()
        .positive()
        .safe()
        .default(500)
        .describe("Maximum accessibility nodes per capture"),
};
var nativeUiScope = function (options) { return ({
    pid: options.pid,
    window_id: options.windowId,
    screenshot: options.screenshot,
    accessibility: options.accessibility,
    max_nodes: options.maxNodes,
}); };
/**
 * Passive observation and active scenarios have different input contracts.
 * Only the scenario command accepts steps, so passive observation rejects
 * them as an unknown flag instead of silently dropping them.
 */
var registerNativeUiCommands = function (cli, logger, runProviderAnalysis) {
    var pathArgument = incur_1.z.object({
        path: incur_1.z.string().describe("Local native executable or app path"),
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.observeNativeUi, {
        description: "Observe one already-running native application window by PID and window ID",
        args: pathArgument,
        options: incur_1.z.object(nativeUiScopeOptions),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.observeNativeUi, function () {
                return runProviderAnalysis(args.path, "observe_native_ui", nativeUiScope(options), logger);
            });
        },
    });
    var operation = "capture_native_ui_scenario";
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.captureNativeUiScenario, {
        description: "Run declarative AX actions or waits in one exact native application window",
        args: pathArgument,
        options: incur_1.z.object(__assign(__assign({}, nativeUiScopeOptions), { steps: incur_1.z
                .string()
                .optional()
                .describe("JSON array of declarative AX actions or waits") })),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, cliCommandNames_js_1.CLI_COMMANDS.captureNativeUiScenario, function () { return __awaiter(void 0, void 0, void 0, function () {
                var parameters, decoded, parsed;
                return __generator(this, function (_a) {
                    parameters = nativeUiScope(options);
                    decoded = options.steps === undefined
                        ? { ok: true, value: undefined }
                        : (0, safeJson_js_1.safeParseJson)(options.steps);
                    if (!decoded.ok)
                        return [2 /*return*/, invalidNativeUiScenarioInput(operation, [
                                { path: ["steps"], reason: "invalid_format", expected: "JSON" },
                            ])];
                    parsed = nativeUiObservation_js_1.nativeUiScenarioInputSchema.safeParse(__assign(__assign({}, parameters), { steps: decoded.value }));
                    if (!parsed.success)
                        return [2 /*return*/, invalidNativeUiScenarioInput(operation, (0, inputIssueProjection_js_1.projectInputIssues)(parsed.error.issues, __assign(__assign({}, parameters), (options.steps === undefined ? {} : { steps: decoded.value }))))];
                    return [2 /*return*/, runProviderAnalysis(args.path, operation, parsed.data, logger)];
                });
            }); });
        },
    });
};
var invalidNativeUiScenarioInput = function (operation, issues) { return (__assign({ error: "Application workflow failed" }, (0, analysisErrorProjection_js_1.projectAnalysisError)(new analysisErrorCore_js_1.AnalysisInputError(operation, undefined, issues)))); };
var registerCapabilityCommands = function (cli, logger, _a) {
    var runSessionStatus = _a.runSessionStatus;
    var _loop_1 = function (command) {
        cli.command(command, {
            description: command === "capabilities"
                ? "List provider capabilities and side effects"
                : "List configured analysis providers",
            run: function () { return (0, cliLogging_js_1.logCliCommand)(logger, command, function () { return runSessionStatus(logger); }); },
        });
    };
    for (var _i = 0, _b = [
        cliCommandNames_js_1.CLI_COMMANDS.capabilities,
        cliCommandNames_js_1.CLI_COMMANDS.providers,
    ]; _i < _b.length; _i++) {
        var command = _b[_i];
        _loop_1(command);
    }
};
var registerNativeCommands = function (cli, logger, runProviderAnalysis) {
    var _loop_2 = function (command, tool) {
        cli.command(command, {
            description: "Run ".concat(tool, " without launching Hopper"),
            args: incur_1.z.object({ path: incur_1.z.string().describe("Mach-O or app path") }),
            run: function (_a) {
                var args = _a.args;
                return (0, cliLogging_js_1.logCliCommand)(logger, command, function () {
                    return runProviderAnalysis(args.path, tool, {}, logger);
                });
            },
        });
    };
    for (var _i = 0, _a = [
        [cliCommandNames_js_1.CLI_COMMANDS.inspectMacho, "inspect_macho"],
        [cliCommandNames_js_1.CLI_COMMANDS.inspectSignature, "inspect_signature"],
        [cliCommandNames_js_1.CLI_COMMANDS.listArchitectures, "list_architectures"],
    ]; _i < _a.length; _i++) {
        var _b = _a[_i], command = _b[0], tool = _b[1];
        _loop_2(command, tool);
    }
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.inspectPlist, {
        description: "Parse app plist metadata without launching Hopper",
        args: incur_1.z.object({ path: incur_1.z.string().describe("App or Mach-O path") }),
        options: incur_1.z.object({
            relativePath: incur_1.z
                .string()
                .optional()
                .describe("Plist path relative to the app root, or an absolute path (default: the bundle's Info.plist)"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, "inspect-plist", function () {
                return runProviderAnalysis(args.path, "inspect_plist", options.relativePath === undefined
                    ? {}
                    : { path: options.relativePath }, logger);
            });
        },
    });
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.demangleSwift, {
        description: "Demangle Swift symbols without Hopper",
        args: incur_1.z.object({
            path: incur_1.z.string().describe("Artifact path used for evidence identity"),
            symbols: nativeToolContracts_js_1.swiftSymbolsSchema.describe("Swift mangled symbols to demangle"),
        }),
        run: function (_a) {
            var args = _a.args;
            return (0, cliLogging_js_1.logCliCommand)(logger, "demangle-swift", function () {
                return runProviderAnalysis(args.path, "demangle_swift", { symbols: args.symbols }, logger);
            });
        },
    });
};
var registerReferenceSourceCommand = function (cli, logger, environment) {
    cli.command(cliCommandNames_js_1.CLI_COMMANDS.importReferenceSource, {
        description: "Import a source tree as historical reference only",
        args: incur_1.z.object({
            root: incur_1.z
                .string()
                .describe("Local source directory to import as historical reference"),
        }),
        options: incur_1.z.object({
            detail: incur_1.z
                .enum(["full", "summary"])
                .default("full")
                .describe("Complete committed graph or compact historical-source summary"),
            outlineDepth: incur_1.z
                .number()
                .int()
                .safe()
                // After .safe(): its safe-range check overwrites an earlier minimum,
                // which advertised negative depths the parser rejects.
                .nonnegative()
                .optional()
                .describe("Summary outline path depth (default: 2; 0 omits entries); requires --detail summary"),
        }),
        run: function (_a) {
            var args = _a.args, options = _a.options;
            return (0, cliLogging_js_1.logCliCommand)(logger, "import-reference-source", function () { return __awaiter(void 0, void 0, void 0, function () {
                var config;
                var _a;
                return __generator(this, function (_b) {
                    if (options.outlineDepth !== undefined &&
                        options.detail !== "summary")
                        return [2 /*return*/, __assign({ error: "Import failed" }, (0, analysisErrorProjection_js_1.projectAnalysisError)(new analysisErrorCore_js_1.AnalysisInputError("import-reference-source", { userMessage: "--outline-depth requires --detail summary" }, [
                                {
                                    path: ["outlineDepth"],
                                    reason: "invalid_value",
                                    message: "--outline-depth requires --detail summary",
                                },
                            ])))];
                    config = (0, parseConfig_js_1.parseConfig)(environment);
                    if (!config.ok)
                        return [2 /*return*/, __assign({ error: "Import failed" }, (0, analysisErrorProjection_js_1.projectAnalysisError)(config.error))];
                    return [2 /*return*/, runReferenceSourceImport(args.root, config.value.referenceSourcePolicy, options.detail === "summary"
                            ? ((_a = options.outlineDepth) !== null && _a !== void 0 ? _a : 2)
                            : undefined)];
                });
            }); }, referenceSourceImportStatus_js_1.isReferenceSourceImportCliFailure);
        },
    });
};
var runReferenceSourceImport = function (root, policy, outlineDepth) { return __awaiter(void 0, void 0, void 0, function () {
    var resources, outcome, cause_1, closeOutcome, cause_2, imported, cleanup;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                resources = new ArtifactResourceScope_js_1.ArtifactResourceScope();
                _b.label = 1;
            case 1:
                _b.trys.push([1, 3, , 4]);
                _a = {
                    kind: "result"
                };
                return [4 /*yield*/, (0, ReferenceSourceImport_js_1.importReferenceSource)({
                        root: root,
                        caller: "rea-cli",
                        policy: policy,
                        importer: identity_js_1.PRODUCT_IDENTITY.packageName,
                        importerVersion: identity_js_1.PRODUCT_IDENTITY.packageVersion,
                    }, resources)];
            case 2:
                outcome = (_a.imported = _b.sent(),
                    _a);
                return [3 /*break*/, 4];
            case 3:
                cause_1 = _b.sent();
                outcome = { kind: "thrown", cause: cause_1 };
                return [3 /*break*/, 4];
            case 4:
                _b.trys.push([4, 6, , 7]);
                return [4 /*yield*/, resources.close()];
            case 5:
                _b.sent();
                closeOutcome = { kind: "closed" };
                return [3 /*break*/, 7];
            case 6:
                cause_2 = _b.sent();
                closeOutcome = { kind: "failed", cause: cause_2 };
                return [3 /*break*/, 7];
            case 7:
                if (outcome.kind === "thrown") {
                    if (closeOutcome.kind === "failed")
                        throw new AggregateError([outcome.cause, closeOutcome.cause], "Reference source import and cleanup both failed", { cause: outcome.cause });
                    throw outcome.cause;
                }
                imported = outcome.imported;
                if (!imported.ok) {
                    cleanup = closeOutcome.kind === "closed"
                        ? imported.error.cleanup
                        : mergeReferenceSourceCleanup(imported.error.cleanup, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(closeOutcome.cause, "reference source"));
                    return [2 /*return*/, __assign({ error: "Import failed" }, (0, ReferenceSourceImportTypes_js_1.projectReferenceSourceImportError)(__assign(__assign({}, imported.error), (cleanup === undefined ? {} : { cleanup: cleanup }))))];
                }
                if (closeOutcome.kind === "failed")
                    return [2 /*return*/, __assign({ error: "Import failed" }, (0, ReferenceSourceImportTypes_js_1.projectReferenceSourceImportError)({
                            tag: "reference-source-import",
                            code: "io",
                            message: "Reference source cleanup failed after import",
                            cleanup: ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(closeOutcome.cause, "reference source"),
                            cause: closeOutcome.cause,
                        }))];
                return [2 /*return*/, outlineDepth === undefined
                        ? imported.value
                        : (0, referenceSourceSummary_js_1.createHistoricalSourceSummary)(imported.value, outlineDepth)];
        }
    });
}); };
var mergeReferenceSourceCleanup = function (first, second) {
    return first === undefined
        ? second
        : {
            reason: "".concat(first.reason, "; ").concat(second.reason),
            resources: __spreadArray([], new Set(__spreadArray(__spreadArray([], first.resources, true), second.resources, true)), true),
        };
};
