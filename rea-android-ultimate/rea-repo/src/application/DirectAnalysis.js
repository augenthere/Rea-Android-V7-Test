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
exports.runManagedProviderExecution = exports.runProviderAnalysis = exports.runDirectAnalysis = void 0;
var logger_js_1 = require("../logger.js");
var evidence_js_1 = require("../domain/evidence.js");
var artifactToolContracts_js_1 = require("../contracts/artifactToolContracts.js");
var managedToolContracts_js_1 = require("../contracts/managed/managedToolContracts.js");
var evidenceErrors_js_1 = require("../domain/evidenceErrors.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var promises_1 = require("node:fs/promises");
var AnalysisSnapshotFiles_js_1 = require("./binary/AnalysisSnapshotFiles.js");
var AnalysisSnapshotCache_js_1 = require("./binary/AnalysisSnapshotCache.js");
var BinaryTargetResolver_js_1 = require("./BinaryTargetResolver.js");
var analysisSnapshot_js_1 = require("../domain/analysisSnapshot.js");
var result_js_1 = require("../domain/result.js");
var InvestigationProviders_js_1 = require("./InvestigationProviders.js");
var WorkflowEvidence_js_1 = require("./WorkflowEvidence.js");
var artifactInspection_js_1 = require("../domain/artifactInspection.js");
var XrefsAddressResolution_js_1 = require("./XrefsAddressResolution.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var DirectAnalysisCleanup_js_1 = require("./DirectAnalysisCleanup.js");
// These one-shot CLI questions require native utilities, not a deep engine.
// Runtime observation retains the ordinary session and authority checks.
var NATIVE_INSPECTION_OPERATIONS = new Set([
    "inspect_macho",
    "inspect_signature",
    "list_architectures",
    "inspect_plist",
    "demangle_swift",
]);
var ARTIFACT_ANALYSIS_OPERATION_SET = new Set(artifactToolContracts_js_1.ARTIFACT_ANALYSIS_OPERATIONS);
/**
 * Open one binary, execute one tool, and always release provider resources.
 * Unlike MCP mode, every CLI invocation is intentionally isolated and does not
 * retain a target or provider client for a subsequent command.
 */
var runDirectAnalysis = function (dependencies_1, path_1, tool_1, arguments_1) {
    var args_1 = [];
    for (var _i = 4; _i < arguments.length; _i++) {
        args_1[_i - 4] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([dependencies_1, path_1, tool_1, arguments_1], args_1, true), void 0, function (dependencies, path, tool, arguments_, options) {
        if (options === void 0) { options = {}; }
        return __generator(this, function (_a) {
            return [2 /*return*/, withProcessCancellation(options.signal, function (signal) {
                    var _a;
                    return runAnalysis(dependencies, path, tool, arguments_, __assign(__assign(__assign(__assign({ logger: (_a = options.logger) !== null && _a !== void 0 ? _a : logger_js_1.silentLogger, snapshotPath: options.snapshotPath, signal: signal }, (options.formatHint === undefined
                        ? {}
                        : { formatHint: options.formatHint })), (options.architecture === undefined
                        ? {}
                        : { architecture: options.architecture })), (options.entryPoint === undefined
                        ? {}
                        : { entryPoint: options.entryPoint })), (options.providerId === undefined
                        ? {}
                        : { providerId: options.providerId })));
                })];
        });
    });
};
exports.runDirectAnalysis = runDirectAnalysis;
/** Execute one provider-native semantic operation with atomic provenance. */
var runProviderAnalysis = function (dependencies_1) {
    var args_1 = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args_1[_i - 1] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([dependencies_1], args_1, true), void 0, function (dependencies) {
        var _a;
        var _b = [];
        for (_a = 1; _a < arguments.length; _a++) {
            _b[_a - 1] = arguments[_a];
        }
        var path = _b[0], tool = _b[1], arguments_ = _b[2], _c = _b[3], logger = _c === void 0 ? logger_js_1.silentLogger : _c, signal = _b[4];
        return __generator(this, function (_d) {
            if ((0, managedToolContracts_js_1.isManagedToolName)(tool))
                return [2 /*return*/, runManagedProviderAnalysis(dependencies, path, tool, arguments_, signal)];
            return [2 /*return*/, withProcessCancellation(signal, function (operationSignal) {
                    return runAnalysis(dependencies, path, tool, arguments_, __assign({ logger: logger, snapshotPath: undefined, signal: operationSignal }, (ARTIFACT_ANALYSIS_OPERATION_SET.has(tool)
                        ? { createSession: dependencies.createArtifactBinarySession }
                        : NATIVE_INSPECTION_OPERATIONS.has(tool)
                            ? { createSession: dependencies.createNativeBinarySession }
                            : {})));
                })];
        });
    });
};
exports.runProviderAnalysis = runProviderAnalysis;
/** Execute managed metadata inspection in an isolated managed-only session. */
var runManagedProviderExecution = function (dependencies_1, path_1, tool_1, signal_1) {
    var args_1 = [];
    for (var _i = 4; _i < arguments.length; _i++) {
        args_1[_i - 4] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([dependencies_1, path_1, tool_1, signal_1], args_1, true), void 0, function (dependencies, path, tool, signal, parameters) {
        if (parameters === void 0) { parameters = {}; }
        return __generator(this, function (_a) {
            return [2 /*return*/, withProcessCancellation(signal, function (operationSignal) { return __awaiter(void 0, void 0, void 0, function () {
                    var session;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, dependencies.createManagedBinarySession()];
                            case 1:
                                session = _a.sent();
                                return [2 /*return*/, (0, DirectAnalysisCleanup_js_1.withSessionCleanup)(session, function () { return __awaiter(void 0, void 0, void 0, function () {
                                        var opened;
                                        return __generator(this, function (_a) {
                                            switch (_a.label) {
                                                case 0: return [4 /*yield*/, session.open(path, { signal: operationSignal })];
                                                case 1:
                                                    opened = _a.sent();
                                                    if (!opened.ok)
                                                        return [2 /*return*/, opened];
                                                    return [4 /*yield*/, session.execute(tool, parameters, {
                                                            signal: operationSignal,
                                                        })];
                                                case 2: return [2 /*return*/, _a.sent()];
                                            }
                                        });
                                    }); }, DirectAnalysisCleanup_js_1.managedAnalysisCleanupFailure)];
                        }
                    });
                }); })];
        });
    });
};
exports.runManagedProviderExecution = runManagedProviderExecution;
var runManagedProviderAnalysis = function (dependencies, path, tool, arguments_, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var execution, value;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0: return [4 /*yield*/, (0, exports.runManagedProviderExecution)(dependencies, path, tool, signal, arguments_)];
            case 1:
                execution = _b.sent();
                if (!execution.ok)
                    return [2 /*return*/, cliError(execution.error)];
                value = execution.value;
                return [2 /*return*/, (0, evidence_js_1.createEvidence)((_a = value.subject) !== null && _a !== void 0 ? _a : undefined, value.provider, __assign(__assign({ operation: tool, parameters: arguments_, result: value.result, rawResult: value.rawResult, limitations: value.limitations }, (value.relationshipCoverage === undefined
                        ? {}
                        : { relationshipCoverage: value.relationshipCoverage })), { locations: value.locations }))];
        }
    });
}); };
var runAnalysis = function (dependencies, path, tool, arguments_, options) { return __awaiter(void 0, void 0, void 0, function () {
    var logger, signal, snapshotPath, session, config;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                logger = options.logger, signal = options.signal, snapshotPath = options.snapshotPath;
                if (!(options.createSession !== undefined)) return [3 /*break*/, 2];
                return [4 /*yield*/, options.createSession()];
            case 1:
                session = _a.sent();
                return [3 /*break*/, 4];
            case 2:
                config = dependencies.readConfiguration();
                if (!config.ok)
                    return [2 /*return*/, cliError(config.error)];
                return [4 /*yield*/, (tool === "inspect_native_dispatch_metadata" && snapshotPath === undefined
                        ? dependencies.createNativeDispatchBinarySession
                        : dependencies.createBinarySession)(config.value, logger)];
            case 3:
                session = _a.sent();
                _a.label = 4;
            case 4: return [2 /*return*/, (0, DirectAnalysisCleanup_js_1.withSessionCleanup)(session, function () { return __awaiter(void 0, void 0, void 0, function () {
                    var prepared, snapshot, resolvedTarget, preview, route, bindingProfile, evidenceProfile_1, cached, openOptions, opened, _a, evidenceProfile, _b, output, evidence, recorded, unknowns, workflowRecord, recorded, snapshot_1, written, recovered, _c;
                    var _d, _e;
                    return __generator(this, function (_f) {
                        switch (_f.label) {
                            case 0: return [4 /*yield*/, prepareSnapshot(__assign(__assign(__assign({ path: path, snapshotPath: snapshotPath, signal: signal }, (options.formatHint === undefined
                                    ? {}
                                    : { formatHint: options.formatHint })), (options.architecture === undefined
                                    ? {}
                                    : { architecture: options.architecture })), (options.entryPoint === undefined
                                    ? {}
                                    : { entryPoint: options.entryPoint })))];
                            case 1:
                                prepared = _f.sent();
                                if (!prepared.ok)
                                    return [2 /*return*/, cliError(prepared.error)];
                                snapshot = prepared.value.snapshot;
                                if (!(snapshot !== undefined && prepared.value.target !== undefined)) return [3 /*break*/, 3];
                                return [4 /*yield*/, session.previewTarget(prepared.value.target, __assign(__assign(__assign(__assign({ signal: signal, snapshot: snapshot }, (options.formatHint === undefined
                                        ? {}
                                        : { formatHint: options.formatHint })), (options.architecture === undefined
                                        ? {}
                                        : { architecture: options.architecture })), (options.entryPoint === undefined
                                        ? {}
                                        : { entryPoint: options.entryPoint })), (options.providerId === undefined
                                        ? {}
                                        : { providerId: options.providerId })))];
                            case 2:
                                preview = _f.sent();
                                if (!preview.ok)
                                    return [2 /*return*/, cliError(preview.error)];
                                resolvedTarget = preview.value;
                                route = preview.value.route;
                                bindingProfile = (_d = route.profile) !== null && _d !== void 0 ? _d : undefined;
                                evidenceProfile_1 = analysisProfileForRoute(route, tool);
                                // A parsed Windows path does not prove Ghidra's native snapshot owner
                                // admitted the selected source; CLI replay must wait for that client.
                                if (bindingProfile !== undefined &&
                                    evidenceProfile_1 !== undefined &&
                                    !(0, AnalysisSnapshotCache_js_1.requiresNativeSourceAdmissionBeforeReplay)((_e = route.binding) === null || _e === void 0 ? void 0 : _e.identity.id) &&
                                    allowsSnapshotReplay(route, tool)) {
                                    cached = (0, analysisSnapshot_js_1.snapshotEvidenceForQuery)(snapshot, {
                                        target: preview.value.target,
                                        bindingProfile: bindingProfile,
                                        operation: tool,
                                        parameters: arguments_,
                                        provider: isWorkflowEvidenceTool(tool)
                                            ? InvestigationProviders_js_1.REA_WORKFLOW_PROVIDER
                                            : providerIdentityForRoute(route, tool),
                                        evidenceProfile: evidenceProfile_1,
                                    });
                                    if (cached !== undefined)
                                        return [2 /*return*/, cached];
                                }
                                _f.label = 3;
                            case 3:
                                openOptions = __assign(__assign(__assign(__assign(__assign({ signal: signal }, (options.formatHint === undefined
                                    ? {}
                                    : { formatHint: options.formatHint })), (options.architecture === undefined
                                    ? {}
                                    : { architecture: options.architecture })), (options.entryPoint === undefined
                                    ? {}
                                    : { entryPoint: options.entryPoint })), (snapshot === undefined ? {} : { snapshot: snapshot })), (options.providerId === undefined
                                    ? {}
                                    : { providerId: options.providerId }));
                                if (!(resolvedTarget === undefined)) return [3 /*break*/, 5];
                                return [4 /*yield*/, session.open(path, openOptions)];
                            case 4:
                                _a = _f.sent();
                                return [3 /*break*/, 7];
                            case 5: return [4 /*yield*/, session.openResolvedTarget(resolvedTarget, openOptions)];
                            case 6:
                                _a = _f.sent();
                                _f.label = 7;
                            case 7:
                                opened = _a;
                                if (!opened.ok)
                                    return [2 /*return*/, cliError(opened.error)];
                                evidenceProfile = analysisProfileForEvidence(session, tool);
                                return [4 /*yield*/, executeAnalysisTool({
                                        session: session,
                                        openedTarget: opened.value,
                                        tool: tool,
                                        arguments: arguments_,
                                        signal: signal,
                                        evidenceProfile: evidenceProfile,
                                    })];
                            case 8:
                                _b = _f.sent(), output = _b.output, evidence = _b.evidence;
                                if (evidence !== undefined) {
                                    recorded = session.recordEvidence(evidence);
                                    if (!recorded.ok)
                                        return [2 /*return*/, cliError(recorded.error.retainPartialObservation(evidence))];
                                    if (isWorkflowEvidenceTool(tool)) {
                                        unknowns = (0, WorkflowEvidence_js_1.recordWorkflowUnknowns)({
                                            name: tool,
                                            result: evidence.normalized_result,
                                            evidenceId: evidence.evidence_id,
                                            recordUnknown: function (unknown) { return session.recordUnknown(unknown); },
                                        });
                                        if (!unknowns.ok)
                                            return [2 /*return*/, cliError(unknowns.error.retainPartialObservation(evidence))];
                                    }
                                }
                                if (isWorkflowEvidenceTool(tool) &&
                                    tool !== "trace_native_ui_action" &&
                                    snapshotPath !== undefined &&
                                    evidence !== undefined &&
                                    session.allowsSnapshotReplay(tool)) {
                                    workflowRecord = (0, WorkflowEvidence_js_1.workflowSnapshotRecord)(evidence, tool);
                                    if (workflowRecord !== undefined) {
                                        recorded = session.recordWorkflowSnapshot(workflowRecord);
                                        if (!recorded.ok)
                                            return [2 /*return*/, cliError(recorded.error.retainPartialObservation(evidence))];
                                    }
                                }
                                if (!(tool !== "trace_native_ui_action" &&
                                    snapshotPath !== undefined &&
                                    evidence !== undefined)) return [3 /*break*/, 12];
                                snapshot_1 = session.exportAnalysisSnapshot();
                                if (!snapshot_1.ok)
                                    return [2 /*return*/, cliError(snapshot_1.error.retainPartialObservation(evidence))];
                                return [4 /*yield*/, session.writeAnalysisSnapshot(snapshot_1.value, snapshotPath, true)];
                            case 9:
                                written = _f.sent();
                                if (!!written.ok) return [3 /*break*/, 12];
                                _c = written.error instanceof evidenceErrors_js_1.EvidenceFileError &&
                                    written.error.published !== undefined;
                                if (!_c) return [3 /*break*/, 11];
                                return [4 /*yield*/, session.closeWriteResources()];
                            case 10:
                                _c = (_f.sent()).ok;
                                _f.label = 11;
                            case 11:
                                recovered = _c;
                                if (!recovered)
                                    return [2 /*return*/, cliError(written.error.retainPartialObservation(evidence))];
                                _f.label = 12;
                            case 12: return [2 /*return*/, output];
                        }
                    });
                }); }, DirectAnalysisCleanup_js_1.directAnalysisCleanupFailure)];
        }
    });
}); };
var executeAnalysisTool = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var session, tool, signal, evidenceProfile, executeFunctionAnalysisEvidence, result_1, EnhancedTools_1, result_2, evidence_1, result, address, evidence;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                session = input.session, tool = input.tool, signal = input.signal, evidenceProfile = input.evidenceProfile;
                if (!(tool === "analyze_function")) return [3 /*break*/, 3];
                return [4 /*yield*/, Promise.resolve().then(function () { return require("./FunctionAnalysisEvidence.js"); })];
            case 1:
                executeFunctionAnalysisEvidence = (_b.sent()).executeFunctionAnalysisEvidence;
                return [4 /*yield*/, executeFunctionAnalysisEvidence(session, input.arguments, input.openedTarget, { signal: signal })];
            case 2:
                result_1 = _b.sent();
                return [2 /*return*/, result_1.ok
                        ? { output: result_1.value, evidence: result_1.value }
                        : { output: cliError(result_1.error) }];
            case 3:
                if (!(tool === "binary_overview" ||
                    tool === "inspect_native_api" ||
                    tool === "inspect_native_dispatch_metadata" ||
                    tool === "trace_feature" ||
                    tool === "trace_native_values" ||
                    tool === "trace_native_ui_action")) return [3 /*break*/, 6];
                return [4 /*yield*/, Promise.resolve().then(function () { return require("./EnhancedTools.js"); })];
            case 4:
                EnhancedTools_1 = (_b.sent()).EnhancedTools;
                return [4 /*yield*/, (0, WorkflowEvidence_js_1.executeComposedWorkflow)(session, function (observed) {
                        return new EnhancedTools_1(observed).execute(tool, input.arguments, signal);
                    })];
            case 5:
                result_2 = _b.sent();
                if (!result_2.ok)
                    return [2 /*return*/, { output: cliError(result_2.error) }];
                evidence_1 = (0, WorkflowEvidence_js_1.createWorkflowEvidence)({
                    target: input.openedTarget,
                    operation: tool,
                    parameters: input.arguments,
                    result: result_2.value.result,
                    upstreamProfile: evidenceProfile,
                    upstreamLimitations: result_2.value.limitations,
                });
                return [2 /*return*/, { output: evidence_1, evidence: evidence_1 }];
            case 6: return [4 /*yield*/, session.execute(tool, input.arguments, { signal: signal })];
            case 7:
                result = _b.sent();
                if (!(tool === "xrefs" &&
                    typeof input.arguments.address === "string" &&
                    !result.ok &&
                    result.error instanceof analysisErrorCore_js_1.AnalysisInputError &&
                    !result.error.cleanupIncomplete &&
                    result.error.issues.length > 0 &&
                    result.error.issues.every(function (_a) {
                        var path = _a.path, reason = _a.reason;
                        return path.length === 1 &&
                            path[0] === "address" &&
                            reason === "invalid_format";
                    }))) return [3 /*break*/, 10];
                return [4 /*yield*/, (0, XrefsAddressResolution_js_1.resolveXrefsAddress)(session, input.arguments.address, signal)];
            case 8:
                address = _b.sent();
                if (!address.ok)
                    return [2 /*return*/, { output: cliError(address.error) }];
                if (!(address.value !== input.arguments.address)) return [3 /*break*/, 10];
                return [4 /*yield*/, session.execute(tool, __assign(__assign({}, input.arguments), { address: address.value }), { signal: signal })];
            case 9:
                result = _b.sent();
                _b.label = 10;
            case 10:
                if (!result.ok)
                    return [2 /*return*/, { output: cliError(result.error) }];
                evidence = (0, evidence_js_1.createEvidence)((_a = result.value.subject) !== null && _a !== void 0 ? _a : input.openedTarget, result.value.provider, __assign(__assign(__assign(__assign({ operation: tool, parameters: input.arguments, result: result.value.result }, (result.value.analysisProfile === undefined
                    ? {}
                    : { analysisProfile: result.value.analysisProfile })), { rawResult: result.value.rawResult, limitations: result.value.limitations }), (result.value.relationshipCoverage === undefined
                    ? {}
                    : { relationshipCoverage: result.value.relationshipCoverage })), { locations: result.value.locations, evidenceLinks: tool === "inspect_artifact"
                        ? artifactInspection_js_1.artifactInspectionResultSchema.parse(result.value.result)
                            .evidence_links
                        : [] }));
                return [2 /*return*/, { output: evidence, evidence: evidence }];
        }
    });
}); };
var withProcessCancellation = function (suppliedSignal, operation) { return __awaiter(void 0, void 0, void 0, function () {
    var controller, cancel;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (suppliedSignal !== undefined)
                    return [2 /*return*/, operation(suppliedSignal)];
                controller = new AbortController();
                cancel = function () { return controller.abort(); };
                // Package runners can forward a terminal interrupt after REA already received
                // it directly. Keep both guards installed until provider cleanup has settled.
                process.on("SIGINT", cancel);
                process.on("SIGTERM", cancel);
                _a.label = 1;
            case 1:
                _a.trys.push([1, , 3, 4]);
                return [4 /*yield*/, operation(controller.signal)];
            case 2: return [2 /*return*/, _a.sent()];
            case 3:
                process.off("SIGINT", cancel);
                process.off("SIGTERM", cancel);
                return [7 /*endfinally*/];
            case 4: return [2 /*return*/];
        }
    });
}); };
var prepareSnapshot = function (options) { return __awaiter(void 0, void 0, void 0, function () {
    var path, snapshotPath, _a, loaded, target;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                path = options.path, snapshotPath = options.snapshotPath;
                _a = snapshotPath === undefined;
                if (_a) return [3 /*break*/, 2];
                return [4 /*yield*/, fileExists(snapshotPath)];
            case 1:
                _a = !(_b.sent());
                _b.label = 2;
            case 2:
                if (_a)
                    return [2 /*return*/, (0, result_js_1.ok)({})];
                return [4 /*yield*/, (0, AnalysisSnapshotFiles_js_1.readAnalysisSnapshot)(snapshotPath, options.signal)];
            case 3:
                loaded = _b.sent();
                if (!loaded.ok)
                    return [2 /*return*/, loaded];
                return [4 /*yield*/, (0, BinaryTargetResolver_js_1.parseBinaryTarget)(path, __assign(__assign(__assign({ signal: options.signal }, (options.formatHint === undefined
                        ? {}
                        : { formatHint: options.formatHint })), (options.architecture === undefined
                        ? {}
                        : { architecture: options.architecture })), (options.entryPoint === undefined
                        ? {}
                        : { entryPoint: options.entryPoint })))];
            case 4:
                target = _b.sent();
                if (!target.ok)
                    return [2 /*return*/, target];
                if (!(0, analysisSnapshot_js_1.snapshotMatchesTarget)(loaded.value.target, target.value))
                    return [2 /*return*/, (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Analysis snapshot target does not match the requested binary"))];
                return [2 /*return*/, (0, result_js_1.ok)({ snapshot: loaded.value, target: target.value })];
        }
    });
}); };
var allowsSnapshotReplay = function (route, tool) {
    var _a, _b, _c;
    if (tool === "trace_native_ui_action")
        return false;
    var descriptor = (_a = route.capabilities) === null || _a === void 0 ? void 0 : _a.get(tool);
    return descriptor === undefined
        ? !__spreadArray([], ((_c = (_b = route.capabilities) === null || _b === void 0 ? void 0 : _b.values()) !== null && _c !== void 0 ? _c : []), true).some(function (_a) {
            var cachePolicy = _a.cachePolicy;
            return cachePolicy === "live";
        })
        : descriptor.cachePolicy !== "live";
};
var analysisProfileForRoute = function (route, tool) {
    var profile = route.profile;
    if (profile === null || profile === undefined)
        return undefined;
    if (isWorkflowEvidenceTool(tool))
        return (0, InvestigationProviders_js_1.workflowAnalysisProfile)(profile, tool);
    var provider = providerIdentityForRoute(route, tool);
    return provider.id === profile.provider.id ? profile : undefined;
};
/** Mirror BinarySession.providerIdentity for a route not opened yet. */
var providerIdentityForRoute = function (route, operation) { var _a, _b, _c; return (_c = (_b = (_a = route.capabilities) === null || _a === void 0 ? void 0 : _a.get(operation)) === null || _b === void 0 ? void 0 : _b.provider) !== null && _c !== void 0 ? _c : route.identity; };
var analysisProfileForEvidence = function (session, tool) {
    if (!isWorkflowEvidenceTool(tool))
        return session.analysisProfile(tool);
    return session.analysisProfile();
};
var isWorkflowEvidenceTool = function (tool) {
    return tool === "binary_overview" ||
        tool === "inspect_native_api" ||
        tool === "inspect_native_dispatch_metadata" ||
        tool === "trace_feature" ||
        tool === "trace_native_values" ||
        tool === "trace_native_ui_action";
};
var fileExists = function (path) { return __awaiter(void 0, void 0, void 0, function () {
    var cause_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, (0, promises_1.access)(path)];
            case 1:
                _a.sent();
                return [2 /*return*/, true];
            case 2:
                cause_1 = _a.sent();
                if (typeof cause_1 === "object" &&
                    cause_1 !== null &&
                    "code" in cause_1 &&
                    cause_1.code === "ENOENT")
                    return [2 /*return*/, false];
                throw cause_1;
            case 3: return [2 /*return*/];
        }
    });
}); };
var cliError = function (error) { return (__assign({ error: "Analysis failed" }, (0, analysisErrorProjection_js_1.projectAnalysisError)(error))); };
