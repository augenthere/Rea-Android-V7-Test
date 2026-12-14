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
exports.registerSessionTools = void 0;
var AnalysisContextQueries_js_1 = require("../application/AnalysisContextQueries.js");
var AnalysisSnapshotFiles_js_1 = require("../application/binary/AnalysisSnapshotFiles.js");
var ProcessEvidence_js_1 = require("../application/process/ProcessEvidence.js");
var ProcessHarness_js_1 = require("../process/capture/ProcessHarness.js");
var ProcessCaptureLifecycle_js_1 = require("../process/capture/ProcessCaptureLifecycle.js");
var ProcessCaptureError_js_1 = require("../process/capture/ProcessCaptureError.js");
var toolContracts_js_1 = require("../contracts/toolContracts.js");
var BinaryTargetSummary_js_1 = require("../application/binary/BinaryTargetSummary.js");
var unknownRegistryError_js_1 = require("../domain/unknownRegistryError.js");
var result_js_1 = require("../domain/result.js");
var mcpProgress_js_1 = require("./mcpProgress.js");
var registerArtifactComparisonTool_js_1 = require("./registerArtifactComparisonTool.js");
var registerBundleComparisonTool_js_1 = require("./registerBundleComparisonTool.js");
var registerCloseLifecycleTool_js_1 = require("./registerCloseLifecycleTool.js");
var registerFunctionComparisonTool_js_1 = require("./registerFunctionComparisonTool.js");
var registerInvestigationTools_js_1 = require("./registerInvestigationTools.js");
var registerProcessComparisonTool_js_1 = require("./registerProcessComparisonTool.js");
var registerSessionRecordTools_js_1 = require("./registerSessionRecordTools.js");
var registerSessionStatusTool_js_1 = require("./registerSessionStatusTool.js");
var sessionAvailabilityPolicy_js_1 = require("./sessionAvailabilityPolicy.js");
var toolLogging_js_1 = require("./toolLogging.js");
var toolRegistrationOptions_js_1 = require("./toolRegistrationOptions.js");
var analysisAdmission_js_1 = require("./analysisAdmission.js");
var admittedToolOperation_js_1 = require("./admittedToolOperation.js");
var recordProcessResidualUnknowns = function (session, evidence, residuals) {
    for (var _i = 0, residuals_1 = residuals; _i < residuals_1.length; _i++) {
        var residual = residuals_1[_i];
        var unknown = session.recordUnknown({
            question: "Was ".concat(residual.scope, " behavior fully observed during capture?"),
            severity: "medium",
            domain: "process-".concat(residual.scope),
            supporting_evidence_ids: [evidence.evidence_id],
            contradicting_evidence_ids: [],
            required_authority: "controlled-replay",
            required_confidence: "observed",
            required_environment: evidence.environment,
            recommended_probes: [
                {
                    operation: "capture_process_scenario",
                    rationale: "Repeat with a scenario that observes the missing behavior.",
                },
            ],
            relationships: [],
        });
        if (!unknown.ok &&
            !(unknown.error instanceof unknownRegistryError_js_1.UnknownRegistryError &&
                unknown.error.reason === "already-exists"))
            return unknown;
    }
    return (0, result_js_1.ok)(null);
};
var registerProcessTools = function (_a) {
    var server = _a.server, session = _a.session, logger = _a.logger, captureContract = _a.captureContract, resourceScope = _a.resourceScope;
    var admission = (0, analysisAdmission_js_1.withAdmittedAnalysis)({ kind: "session", session: session });
    server.registerTool(captureContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(captureContract), function (input, context) { return __awaiter(void 0, void 0, void 0, function () {
        return __generator(this, function (_a) {
            return [2 /*return*/, (0, admittedToolOperation_js_1.runAdmittedToolOperation)(server, admission, captureContract.name, context.mcpReq.signal, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var progress, captured, evidence, recorded, unknowns;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                progress = (0, mcpProgress_js_1.mcpProgressReporter)(context);
                                return [4 /*yield*/, (0, toolLogging_js_1.logToolExecution)(logger, captureContract.name, function () {
                                        return (0, ProcessHarness_js_1.captureProcessScenario)(input, context.mcpReq.signal, process.platform, process.env, undefined, undefined, progress, resourceScope);
                                    })];
                            case 1:
                                captured = _a.sent();
                                if (!captured.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(captured, captureContract)];
                                evidence = (0, ProcessEvidence_js_1.createProcessCaptureEvidence)(input, captured.value);
                                recorded = session.recordEvidence(evidence);
                                if (!recorded.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(recorded, captureContract)];
                                unknowns = recordProcessResidualUnknowns(session, evidence, captured.value.residual_unknowns);
                                if (!unknowns.ok)
                                    return [2 /*return*/, server.delivery.toCallToolResult(unknowns, captureContract)];
                                return [2 /*return*/, server.delivery.toEvidenceToolResult(evidence, captureContract, recorded)];
                        }
                    });
                }); })];
        });
    }); });
};
var registerLifecycleTools = function (registration, artifactResources) {
    registerOpenLifecycleTool(registration, artifactResources);
    (0, registerCloseLifecycleTool_js_1.registerCloseLifecycleTool)(registration);
    (0, registerSessionStatusTool_js_1.registerSessionStatusTool)(__assign(__assign({}, registration), { contract: registration.statusContract }));
};
var registerOpenLifecycleTool = function (_a, artifactResources) {
    var server = _a.server, session = _a.session, logger = _a.logger, openContract = _a.openContract;
    server.registerTool(openContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(openContract), function (input, context) { return __awaiter(void 0, void 0, void 0, function () {
        var snapshotPath, opened;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    snapshotPath = input.snapshot_path;
                    return [4 /*yield*/, (0, toolLogging_js_1.logToolExecution)(logger, openContract.name, function () {
                            return session.open(input.path, __assign(__assign(__assign(__assign(__assign({ signal: context.mcpReq.signal }, (input.format === undefined ? {} : { formatHint: input.format })), (input.architecture === undefined
                                ? {}
                                : { architecture: input.architecture })), (input.entry_point === undefined
                                ? {}
                                : { entryPoint: input.entry_point })), (input.provider_id === undefined
                                ? {}
                                : { providerId: input.provider_id })), (snapshotPath === undefined
                                ? {}
                                : {
                                    // Read inside the open's turn: calls issued after it must not
                                    // overtake a file read that precedes its place in the order.
                                    loadSnapshot: function () {
                                        return (0, AnalysisSnapshotFiles_js_1.readAnalysisSnapshot)(snapshotPath, context.mcpReq.signal, artifactResources);
                                    },
                                })));
                        })];
                case 1:
                    opened = _a.sent();
                    return [2 /*return*/, opened.ok
                            ? server.delivery.toCallToolResult({
                                ok: true,
                                value: (0, BinaryTargetSummary_js_1.binaryTargetSummary)(opened.value),
                            }, openContract)
                            : server.delivery.toCallToolResult(opened, openContract)];
            }
        });
    }); });
};
var registerContextTools = function (server, session) {
    var navigationContract = (0, toolContracts_js_1.toolContract)("get_navigation_context");
    var addressContract = (0, toolContracts_js_1.toolContract)("inspect_address_context");
    server.registerTool(navigationContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(navigationContract), function (input, context) { return __awaiter(void 0, void 0, void 0, function () {
        var admitted;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, session.withAdmittedAnalysis(navigationContract.name, context.mcpReq.signal, function (analysis) { return __awaiter(void 0, void 0, void 0, function () {
                        var _a, _b;
                        return __generator(this, function (_c) {
                            switch (_c.label) {
                                case 0:
                                    _b = (_a = server.delivery).toCallToolResult;
                                    return [4 /*yield*/, (0, AnalysisContextQueries_js_1.getNavigationContext)(analysis, input, context.mcpReq.signal)];
                                case 1: return [2 /*return*/, _b.apply(_a, [_c.sent(), navigationContract])];
                            }
                        });
                    }); })];
                case 1:
                    admitted = _a.sent();
                    return [2 /*return*/, admitted.ok
                            ? admitted.value
                            : server.delivery.toCallToolResult(admitted, navigationContract)];
            }
        });
    }); });
    server.registerTool(addressContract.name, (0, toolRegistrationOptions_js_1.toolRegistrationOptions)(addressContract), function (input, context) { return __awaiter(void 0, void 0, void 0, function () {
        var admitted;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, session.withAdmittedAnalysis(addressContract.name, context.mcpReq.signal, function (analysis) { return __awaiter(void 0, void 0, void 0, function () {
                        var _a, _b;
                        return __generator(this, function (_c) {
                            switch (_c.label) {
                                case 0:
                                    _b = (_a = server.delivery).toCallToolResult;
                                    return [4 /*yield*/, (0, AnalysisContextQueries_js_1.inspectAddressContext)(analysis, input, context.mcpReq.signal)];
                                case 1: return [2 /*return*/, _b.apply(_a, [_c.sent(), addressContract])];
                            }
                        });
                    }); })];
                case 1:
                    admitted = _a.sent();
                    return [2 /*return*/, admitted.ok
                            ? admitted.value
                            : server.delivery.toCallToolResult(admitted, addressContract)];
            }
        });
    }); });
};
var registerSessionTools = function (server, session, logger, options) {
    var _a, _b;
    var openContract = (0, toolContracts_js_1.toolContract)("open_binary");
    var closeContract = (0, toolContracts_js_1.toolContract)("close_binary");
    var statusContract = (0, toolContracts_js_1.toolContract)("binary_session");
    var exportContract = (0, toolContracts_js_1.toolContract)("export_evidence_bundle");
    var importContract = (0, toolContracts_js_1.toolContract)("import_evidence_bundle");
    var captureContract = (0, toolContracts_js_1.toolContract)("capture_process_scenario");
    var compareContract = (0, toolContracts_js_1.toolContract)("compare_process_captures");
    var compareArtifactsContract = (0, toolContracts_js_1.toolContract)("compare_artifacts");
    var compareFunctionsContract = (0, toolContracts_js_1.toolContract)("compare_functions");
    var compareBundlesContract = (0, toolContracts_js_1.toolContract)("compare_bundles");
    var snapshotContract = (0, toolContracts_js_1.toolContract)("get_evidence_bundle");
    var processResources = new ProcessCaptureLifecycle_js_1.ProcessCaptureResourceScope();
    registerLifecycleTools(__assign(__assign({}, options), { server: server, session: session, logger: logger, openContract: openContract, closeContract: closeContract, statusContract: statusContract, startedAt: (_a = options.startedAt) !== null && _a !== void 0 ? _a : new Date().toISOString(), availabilityPolicy: (0, sessionAvailabilityPolicy_js_1.sessionAvailabilityPolicy)(options.availabilityPolicy, {}), androidAnalysisAvailability: (_b = options.androidAnalysisAvailability) !== null && _b !== void 0 ? _b : missingAndroidAvailability, closeProcessResources: function () { return __awaiter(void 0, void 0, void 0, function () {
            var cause_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, processResources.retryCleanup()];
                    case 1:
                        _a.sent();
                        return [2 /*return*/, (0, result_js_1.ok)(null)];
                    case 2:
                        cause_1 = _a.sent();
                        return [2 /*return*/, (0, result_js_1.err)(new ProcessCaptureError_js_1.ProcessCaptureError("process capture cleanup remains incomplete", {
                                cause: cause_1,
                                reason: "cleanup_incomplete",
                                cleanup: {
                                    reason: "process capture cleanup remains incomplete",
                                    resources: ["process_capture_resources"],
                                },
                                executionFailure: cause_1 instanceof Error
                                    ? cause_1.message || cause_1.name
                                    : String(cause_1),
                            }))];
                    case 3: return [2 /*return*/];
                }
            });
        }); } }), options.artifactResources);
    (0, registerSessionRecordTools_js_1.registerEvidenceTools)({
        server: server,
        session: session,
        resources: options.artifactResources,
        exportContract: exportContract,
        importContract: importContract,
        snapshotContract: snapshotContract,
    });
    registerProcessTools({
        server: server,
        session: session,
        logger: logger,
        captureContract: captureContract,
        resourceScope: processResources,
    });
    var closeServer = server.close.bind(server);
    server.close = function () { return __awaiter(void 0, void 0, void 0, function () {
        var results, failures;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, Promise.allSettled([
                        closeServer(),
                        processResources.close(),
                    ])];
                case 1:
                    results = _a.sent();
                    failures = results.flatMap(function (result) {
                        return result.status === "rejected" ? [result.reason] : [];
                    });
                    if (failures.length > 0)
                        throw new AggregateError(failures, "REA session cleanup failed");
                    return [2 /*return*/];
            }
        });
    }); };
    var previousOnclose = server.server.onclose;
    server.server.onclose = function () {
        try {
            previousOnclose === null || previousOnclose === void 0 ? void 0 : previousOnclose();
        }
        finally {
            void processResources.close().catch(function (cause) {
                logger.error({ error: cause instanceof Error ? cause.message : String(cause) }, "Process capture cleanup failed during server shutdown");
            });
        }
    };
    (0, registerProcessComparisonTool_js_1.registerProcessComparisonTool)(server, session, compareContract);
    (0, registerArtifactComparisonTool_js_1.registerArtifactComparisonTool)(server, session, compareArtifactsContract);
    (0, registerFunctionComparisonTool_js_1.registerFunctionComparisonTool)(server, session, compareFunctionsContract);
    (0, registerBundleComparisonTool_js_1.registerBundleComparisonTool)(server, session, compareBundlesContract, options.artifactResources);
    (0, registerInvestigationTools_js_1.registerInvestigationTools)(server, session);
    (0, registerSessionRecordTools_js_1.registerUnknownTools)({ server: server, session: session });
    registerContextTools(server, session);
};
exports.registerSessionTools = registerSessionTools;
var missingAndroidAvailability = function () { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        return [2 /*return*/, ({
                status: "unavailable",
                code: "not_configured",
                reason: "Set REA_JADX_MCP_JAR to a caller-supplied jadx-headless-mcp 0.7.1 JAR and provide a full JDK on Linux, macOS, or Windows x64 with its matching bundled native controls.",
                diagnostics: { configured: false },
            })];
    });
}); };
