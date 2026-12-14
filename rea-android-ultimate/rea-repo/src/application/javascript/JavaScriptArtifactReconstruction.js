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
exports.reconstructJavaScriptArtifact = void 0;
var node_fs_1 = require("node:fs");
var promises_1 = require("node:fs/promises");
var promises_2 = require("node:timers/promises");
var ArtifactReader_js_1 = require("../../artifacts/ArtifactReader.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var JavaScriptArtifactReader_js_1 = require("../../artifacts/javascript/JavaScriptArtifactReader.js");
var javascriptApplicationAnalysis_js_1 = require("../../domain/javascript/javascriptApplicationAnalysis.js");
var analysisErrorBase_js_1 = require("../../domain/analysisErrorBase.js");
var artifactOperationError_js_1 = require("../../domain/artifactOperationError.js");
var JavaScriptArtifactAnalysis_js_1 = require("./JavaScriptArtifactAnalysis.js");
var JavaScriptArtifactAnalysisTypes_js_1 = require("./JavaScriptArtifactAnalysisTypes.js");
var JavaScriptSourceAnalysis_js_1 = require("../../artifacts/javascript/JavaScriptSourceAnalysis.js");
var javascriptAnalysisResourceControls_js_1 = require("../../domain/javascript/javascriptAnalysisResourceControls.js");
var JavaScriptApplicationEvidence_js_1 = require("./JavaScriptApplicationEvidence.js");
var JavaScriptArtifactFiles_js_1 = require("../../artifacts/javascript/JavaScriptArtifactFiles.js");
var JavaScriptArtifactGraphBuilder_js_1 = require("./JavaScriptArtifactGraphBuilder.js");
var JavaScriptArtifactReconstructionInput_js_1 = require("./JavaScriptArtifactReconstructionInput.js");
var scanCanonical_js_1 = require("../../artifacts/inventory/scanCanonical.js");
var ElectronBoundaryAnalysis_js_1 = require("./ElectronBoundaryAnalysis.js");
var JavaScriptSemanticGraphBuilder_js_1 = require("./JavaScriptSemanticGraphBuilder.js");
var JavaScriptAnalysisControl_js_1 = require("./JavaScriptAnalysisControl.js");
/** Reconstruct one local ASAR or extracted directory without executing code. */
var reconstructJavaScriptArtifact = function (rawInput, scope, signal, progress) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        return [2 /*return*/, scope.run(function () { return __awaiter(void 0, void 0, void 0, function () {
                var reportPhase, input, path, format, snapshot, reader, readerOwner, readerOpen, reconstructionOutcome, files, earlyCleanup, semanticProjection, worker, outcome, cleanupFailure, cleanup, cause_1, analysis, interruption_1, checkpointCompletedAnalysis_1, reportCompletedPhase, applicationGraphSteps, graph, semanticGraphSteps, semanticGraph, completed, summary, application, partial, evidence, cause_2, cleanupAttempt, cleanup, partialObservation;
                var _a, _b, _c, _d;
                return __generator(this, function (_e) {
                    switch (_e.label) {
                        case 0:
                            reportPhase = function (phase, message) { return __awaiter(void 0, void 0, void 0, function () {
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0: return [4 /*yield*/, (progress === null || progress === void 0 ? void 0 : progress.report({
                                                phase: phase,
                                                completed: 0,
                                                total: 1,
                                                message: message,
                                            }))];
                                        case 1:
                                            _a.sent();
                                            return [4 /*yield*/, (0, JavaScriptAnalysisControl_js_1.checkpointJavaScriptAnalysis)(signal)];
                                        case 2:
                                            _a.sent();
                                            return [2 /*return*/];
                                    }
                                });
                            }); };
                            input = JavaScriptArtifactReconstructionInput_js_1.javascriptArtifactReconstructionInputSchema.parse(rawInput);
                            abortIfNeeded(signal);
                            return [4 /*yield*/, resolveSelectedInput(input.input_path)];
                        case 1:
                            path = _e.sent();
                            return [4 /*yield*/, resolveFormat(path, input)];
                        case 2:
                            format = _e.sent();
                            return [4 /*yield*/, (0, scanCanonical_js_1.scanCanonicalArtifactInventoryInScope)(path, {
                                    resourceScope: scope,
                                    signal: signal,
                                    integrity: { mode: input.integrity_policy },
                                })];
                        case 3:
                            snapshot = _e.sent();
                            if (snapshot.manifest.root_format !== format)
                                throw new ArtifactReader_js_1.ArtifactReaderFailure("format", "Artifact inventory classified ".concat(path, " as ").concat(snapshot.manifest.root_format, ", not ").concat(format));
                            reader = (0, JavaScriptArtifactReader_js_1.createJavaScriptArtifactReader)(path, format);
                            readerOwner = {
                                kind: "reader",
                                reader: reader,
                                resource: "JavaScript artifact reader for ".concat(path),
                            };
                            readerOpen = true;
                            _e.label = 4;
                        case 4:
                            _e.trys.push([4, 26, , 27]);
                            return [4 /*yield*/, reportPhase("read_javascript_artifacts", "Reading inventoried JavaScript application sources")];
                        case 5:
                            _e.sent();
                            return [4 /*yield*/, (0, JavaScriptArtifactFiles_js_1.readJavaScriptArtifactFiles)(reader, snapshot, scope, signal, input.source_paths)];
                        case 6:
                            files = _e.sent();
                            return [4 /*yield*/, scope.release(readerOwner)];
                        case 7:
                            earlyCleanup = _e.sent();
                            readerOpen = false;
                            if (earlyCleanup.kind === "failed")
                                throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(earlyCleanup.cause, ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(earlyCleanup.cause, readerOwner.resource), { kind: "artifact-inventory", inventory: snapshot });
                            return [4 /*yield*/, reportPhase("parse_javascript_sources", "Processing ".concat(String(files.files.length - ((_b = (_a = files.source_selection) === null || _a === void 0 ? void 0 : _a.unselected_files) !== null && _b !== void 0 ? _b : 0)), " selected application files"))];
                        case 8:
                            _e.sent();
                            semanticProjection = (0, JavaScriptSemanticGraphBuilder_js_1.createJavaScriptSemanticGraphProjection)(__assign(__assign({}, (input.max_semantic_nodes === undefined
                                ? {}
                                : { totalNodes: input.max_semantic_nodes })), (input.max_semantic_nodes_per_file === undefined
                                ? {}
                                : { fileNodes: input.max_semantic_nodes_per_file })));
                            worker = (0, JavaScriptSourceAnalysis_js_1.createJavaScriptSourceAnalysis)({
                                heapMb: (_c = input.max_heap_mb) !== null && _c !== void 0 ? _c : javascriptAnalysisResourceControls_js_1.JAVASCRIPT_ANALYSIS_RESOURCE_DEFAULTS.heapMb,
                                timeoutMs: (_d = input.analysis_timeout_ms) !== null && _d !== void 0 ? _d : javascriptAnalysisResourceControls_js_1.JAVASCRIPT_ANALYSIS_RESOURCE_DEFAULTS.timeoutMs,
                            }, files.files.filter(function (file) { return file.kind === "javascript" && file.text.included; }).length);
                            outcome = void 0;
                            cleanupFailure = void 0;
                            _e.label = 9;
                        case 9:
                            _e.trys.push([9, , 11, 15]);
                            return [4 /*yield*/, (0, JavaScriptArtifactAnalysis_js_1.analyzeAndAdoptJavaScriptArtifactFiles)(files, worker, semanticProjection, function (file, completed, total) { return __awaiter(void 0, void 0, void 0, function () {
                                    var ast;
                                    var _a;
                                    return __generator(this, function (_b) {
                                        switch (_b.label) {
                                            case 0:
                                                abortIfNeeded(signal);
                                                ast = ((_a = JavaScriptArtifactAnalysisTypes_js_1.javascriptArtifactAnalysisScopes[file.kind]) === null || _a === void 0 ? void 0 : _a.authority) ===
                                                    "ast-static-analysis";
                                                return [4 /*yield*/, (progress === null || progress === void 0 ? void 0 : progress.report({
                                                        phase: ast
                                                            ? "parse_javascript_source"
                                                            : "process_javascript_artifact_metadata",
                                                        completed: 0,
                                                        total: 1,
                                                        message: "".concat(ast ? "Parsing and projecting" : "Processing metadata for", " ").concat(file.path, " (").concat(String(completed + 1), "/").concat(String(total), ")"),
                                                    }))];
                                            case 1:
                                                _b.sent();
                                                abortIfNeeded(signal);
                                                return [2 /*return*/];
                                        }
                                    });
                                }); }, signal)];
                        case 10:
                            outcome = _e.sent();
                            return [3 /*break*/, 15];
                        case 11:
                            _e.trys.push([11, 13, , 14]);
                            return [4 /*yield*/, scope.release({
                                    kind: "javascript-source-analysis",
                                    analysis: worker,
                                    resource: "JavaScript source analyzer for ".concat(path),
                                })];
                        case 12:
                            cleanup = _e.sent();
                            if (cleanup.kind === "failed")
                                throw cleanup.cause;
                            return [3 /*break*/, 14];
                        case 13:
                            cause_1 = _e.sent();
                            if (!(cause_1 instanceof analysisErrorBase_js_1.AnalysisError))
                                throw cause_1;
                            cleanupFailure = cause_1;
                            return [3 /*break*/, 14];
                        case 14: return [7 /*endfinally*/];
                        case 15:
                            analysis = outcome.analysis;
                            interruption_1 = cleanupFailure !== null && cleanupFailure !== void 0 ? cleanupFailure : outcome.interruption;
                            checkpointCompletedAnalysis_1 = function () { return __awaiter(void 0, void 0, void 0, function () {
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0: return [4 /*yield*/, (0, promises_2.setImmediate)()];
                                        case 1:
                                            _a.sent();
                                            if (interruption_1 == null && (signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
                                                interruption_1 = new artifactOperationError_js_1.ArtifactOperationError(OPERATION, "cancelled");
                                            return [2 /*return*/];
                                    }
                                });
                            }); };
                            reportCompletedPhase = function (phase, message) { return __awaiter(void 0, void 0, void 0, function () {
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0: return [4 /*yield*/, checkpointCompletedAnalysis_1()];
                                        case 1:
                                            _a.sent();
                                            if (!(interruption_1 == null)) return [3 /*break*/, 3];
                                            return [4 /*yield*/, (progress === null || progress === void 0 ? void 0 : progress.report({ phase: phase, completed: 0, total: 1, message: message }))];
                                        case 2:
                                            _a.sent();
                                            _a.label = 3;
                                        case 3: return [4 /*yield*/, checkpointCompletedAnalysis_1()];
                                        case 4:
                                            _a.sent();
                                            return [2 /*return*/];
                                    }
                                });
                            }); };
                            return [4 /*yield*/, reportCompletedPhase("build_javascript_application_graph", "Constructing application and Electron boundary relationships")];
                        case 16:
                            _e.sent();
                            applicationGraphSteps = (0, JavaScriptArtifactGraphBuilder_js_1.buildImmutableJavaScriptArtifactGraphSteps)(snapshot, files, analysis);
                            return [4 /*yield*/, reportCompletedPhase("seal_javascript_application_graph", "Sealing the validated application graph")];
                        case 17:
                            _e.sent();
                            return [4 /*yield*/, (0, JavaScriptAnalysisControl_js_1.completeJavaScriptAnalysisSteps)(applicationGraphSteps)];
                        case 18:
                            graph = _e.sent();
                            return [4 /*yield*/, reportCompletedPhase("build_javascript_semantic_graph", "Binding and validating static semantic relationships")];
                        case 19:
                            _e.sent();
                            semanticGraphSteps = semanticProjection.finishImmutableSteps(snapshot.manifest.root_sha256, graph);
                            return [4 /*yield*/, reportCompletedPhase("seal_javascript_semantic_graph", "Validating and sealing the semantic graph")];
                        case 20:
                            _e.sent();
                            return [4 /*yield*/, (0, JavaScriptAnalysisControl_js_1.completeJavaScriptAnalysisSteps)(semanticGraphSteps)];
                        case 21:
                            semanticGraph = _e.sent();
                            return [4 /*yield*/, checkpointCompletedAnalysis_1()];
                        case 22:
                            _e.sent();
                            completed = __assign(__assign({ input_path: path, format: format, root_artifact_sha256: snapshot.manifest.root_sha256, inventory_manifest_id: snapshot.manifest.manifest_id, inventory_graph_sha256: snapshot.manifest.graph_sha256, integrity_contradictions: snapshot.integrity_contradictions }, (files.source_selection === undefined
                                ? {}
                                : { source_selection: files.source_selection })), { graph: graph, semantic_graph: semanticGraph, electron_summary: (0, ElectronBoundaryAnalysis_js_1.summarizeElectronBoundaries)(analysis, new Set(snapshot.occurrences
                                    .filter(function (_a) {
                                    var entry_kind = _a.entry_kind;
                                    return entry_kind === "directory";
                                })
                                    .map(function (_a) {
                                    var logical_path = _a.logical_path;
                                    return logical_path;
                                }))), statistics: {
                                    relevant_files: files.files.length + files.unavailable_relevant_files.length,
                                    nested_asar_containers: files.containers.length,
                                    text_bytes_read: files.text_bytes_read,
                                    invalid_utf8_files: files.invalid_utf8_files,
                                    parsed_javascript_files: analysis.files.filter(function (_a) {
                                        var javascript = _a.javascript;
                                        return javascript !== null;
                                    }).length,
                                    visited_ast_nodes: analysis.visited_ast_nodes,
                                    findings: analysis.findings,
                                    modules: analysis.modules,
                                    parse_failures: analysis.parse_failures,
                                }, limitations: analysis.limitations });
                            if (!(interruption_1 !== null && interruption_1 !== undefined)) return [3 /*break*/, 25];
                            summary = completed.electron_summary, application = __rest(completed, ["electron_summary"]);
                            return [4 /*yield*/, (0, JavaScriptAnalysisControl_js_1.completeJavaScriptAnalysisSteps)((0, javascriptApplicationAnalysis_js_1.parseOwnedJavaScriptApplicationAnalysisSteps)(__assign(__assign({}, application), { summary: summary, limitations: completed.graph.limitations })))];
                        case 23:
                            partial = _e.sent();
                            return [4 /*yield*/, (0, JavaScriptApplicationEvidence_js_1.createOwnedJavaScriptApplicationEvidenceCooperatively)(input, partial)];
                        case 24:
                            evidence = _e.sent();
                            throw interruption_1.retainPartialObservation(evidence);
                        case 25:
                            reconstructionOutcome = { kind: "completed", result: completed };
                            return [3 /*break*/, 27];
                        case 26:
                            cause_2 = _e.sent();
                            reconstructionOutcome = { kind: "failed", cause: cause_2 };
                            return [3 /*break*/, 27];
                        case 27:
                            if (!readerOpen) return [3 /*break*/, 29];
                            return [4 /*yield*/, scope.release(readerOwner)];
                        case 28:
                            cleanupAttempt = _e.sent();
                            if (cleanupAttempt.kind === "failed") {
                                cleanup = ArtifactReader_js_1.ArtifactReaderFailure.cleanupObservation(cleanupAttempt.cause, readerOwner.resource);
                                partialObservation = {
                                    kind: "artifact-inventory",
                                    inventory: snapshot,
                                };
                                throw ArtifactReader_js_1.ArtifactReaderFailure.withCleanup(reconstructionOutcome.kind === "failed"
                                    ? reconstructionOutcome.cause
                                    : cleanupAttempt.cause, cleanup, partialObservation);
                            }
                            _e.label = 29;
                        case 29:
                            if (reconstructionOutcome.kind === "failed")
                                throw reconstructionOutcome.cause;
                            return [2 /*return*/, reconstructionOutcome.result];
                    }
                });
            }); })];
    });
}); };
exports.reconstructJavaScriptArtifact = reconstructJavaScriptArtifact;
var OPERATION = "analyze_javascript_application";
/**
 * Resolve the caller-selected input. A missing or unreadable selection is a
 * caller or host-permission failure, not a damaged artifact.
 */
var resolveSelectedInput = function (inputPath) { return __awaiter(void 0, void 0, void 0, function () {
    var path, cause_3, code;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 3, , 4]);
                return [4 /*yield*/, (0, promises_1.realpath)(inputPath)];
            case 1:
                path = _a.sent();
                return [4 /*yield*/, (0, promises_1.access)(path, node_fs_1.constants.R_OK)];
            case 2:
                _a.sent();
                return [2 /*return*/, path];
            case 3:
                cause_3 = _a.sent();
                code = cause_3 instanceof Error && "code" in cause_3 ? String(cause_3.code) : "";
                if (code === "EACCES" || code === "EPERM")
                    throw new analysisErrorCore_js_1.AnalysisAccessDeniedError(OPERATION, inputPath, code, {
                        cause: cause_3,
                    });
                if (code === "ENOENT" || code === "ENOTDIR")
                    throw new analysisErrorCore_js_1.AnalysisInputError(OPERATION, { cause: cause_3 }, [
                        {
                            path: ["input_path"],
                            reason: "invalid_value",
                            message: "No file or directory exists at the selected input path (".concat(code, "): ").concat(inputPath),
                        },
                    ]);
                throw cause_3;
            case 4: return [2 /*return*/];
        }
    });
}); };
/** The selected input's kind, checked against the caller's requested format. */
var resolveFormat = function (path, input) { return __awaiter(void 0, void 0, void 0, function () {
    var metadata, observed;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, promises_1.lstat)(path)];
            case 1:
                metadata = _a.sent();
                observed = metadata.isDirectory()
                    ? "directory"
                    : metadata.isFile() && path.toLowerCase().endsWith(".asar")
                        ? "asar"
                        : undefined;
                if (observed === undefined)
                    throw new analysisErrorCore_js_1.AnalysisUnsupportedTargetError(OPERATION, input.input_path, "JavaScript application analysis accepts only a directory or an .asar file", {
                        remediationAction: "Select an extracted application directory, an app bundle, or an .asar file such as Contents/Resources/app.asar.",
                    });
                if (input.format !== "auto" && input.format !== observed)
                    throw new analysisErrorCore_js_1.AnalysisInputError(OPERATION, undefined, [
                        {
                            path: ["format"],
                            reason: "invalid_value",
                            message: "Requested ".concat(input.format, " input, but the selected input is ").concat(observed === "asar" ? "an .asar file" : "a directory", ": ").concat(input.input_path),
                            expected: ["auto", observed],
                        },
                    ]);
                return [2 /*return*/, observed];
        }
    });
}); };
var abortIfNeeded = function (signal) {
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true)
        throw new ArtifactReader_js_1.ArtifactReaderFailure("cancelled", "JavaScript artifact reconstruction cancelled");
};
