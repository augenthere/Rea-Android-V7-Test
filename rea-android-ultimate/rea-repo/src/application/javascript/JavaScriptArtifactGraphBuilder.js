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
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildJavaScriptArtifactGraph = void 0;
exports.buildImmutableJavaScriptArtifactGraphSteps = buildImmutableJavaScriptArtifactGraphSteps;
var javascriptElectronMemberWrites_js_1 = require("../../domain/javascript/javascriptElectronMemberWrites.js");
var javascriptApplicationGraph_js_1 = require("../../domain/javascript/javascriptApplicationGraph.js");
var JavaScriptArtifactGraphAccumulator_js_1 = require("./JavaScriptArtifactGraphAccumulator.js");
var JavaScriptArtifactGraphContext_js_1 = require("./JavaScriptArtifactGraphContext.js");
var JavaScriptArtifactGraphDocuments_js_1 = require("./JavaScriptArtifactGraphDocuments.js");
var JavaScriptArtifactGraphFindings_js_1 = require("./JavaScriptArtifactGraphFindings.js");
var JavaScriptModuleRelationships_js_1 = require("./JavaScriptModuleRelationships.js");
var javascriptApplicationEvidenceSchemas_js_1 = require("../../domain/javascript/javascriptApplicationEvidenceSchemas.js");
var javascriptSemanticCoverage_js_1 = require("../../domain/javascript/javascriptSemanticCoverage.js");
var javascriptSemanticResourceLimits_js_1 = require("../../domain/javascript/javascriptSemanticResourceLimits.js");
var JavaScriptArtifactGraphStructure_js_1 = require("./JavaScriptArtifactGraphStructure.js");
var JavaScriptArtifactGraphBundlers_js_1 = require("./JavaScriptArtifactGraphBundlers.js");
var ElectronBoundaryGraph_js_1 = require("./ElectronBoundaryGraph.js");
var ElectronBoundaryAnalysis_js_1 = require("./ElectronBoundaryAnalysis.js");
/** Project artifact and AST facts into JavaScript Application Graph. */
var buildJavaScriptArtifactGraph = function (snapshot, fileSet, analysis) {
    return (0, javascriptApplicationGraph_js_1.createJavaScriptApplicationGraph)(completeSynchronously(buildJavaScriptArtifactGraphInputSteps(snapshot, fileSet, analysis)));
};
exports.buildJavaScriptArtifactGraph = buildJavaScriptArtifactGraph;
/**
 * Build a validated application graph with cooperative immutable ownership.
 * Constructing the graph input also runs in steps: projecting every module
 * relationship and finding at once held the event loop for seconds.
 */
function buildImmutableJavaScriptArtifactGraphSteps(snapshot, fileSet, analysis) {
    var input;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [5 /*yield**/, __values(buildJavaScriptArtifactGraphInputSteps(snapshot, fileSet, analysis))];
            case 1:
                input = _a.sent();
                return [5 /*yield**/, __values((0, javascriptApplicationGraph_js_1.sealTransferredJavaScriptApplicationGraphSteps)(input))];
            case 2: 
            // The input was built here and is not retained, so it can be transferred.
            return [2 /*return*/, _a.sent()];
        }
    });
}
var completeSynchronously = function (steps) {
    for (;;) {
        var step = steps.next();
        if (step.done === true)
            return step.value;
    }
};
function buildJavaScriptArtifactGraphInputSteps(snapshot, fileSet, analysis) {
    var accumulator, root, context, projectionContext, packageRoots, bundlerLimitations, relationshipOmissions, findingLimitations, coverage;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                accumulator = new JavaScriptArtifactGraphAccumulator_js_1.JavaScriptArtifactGraphAccumulator();
                root = (0, JavaScriptArtifactGraphStructure_js_1.createJavaScriptArtifactRootNode)(accumulator, snapshot);
                context = {
                    accumulator: accumulator,
                    snapshot: snapshot,
                    fileSet: fileSet,
                    analysis: analysis,
                    directoryPaths: new Set(snapshot.occurrences
                        .filter(function (_a) {
                        var entry_kind = _a.entry_kind;
                        return entry_kind === "directory";
                    })
                        .map(function (_a) {
                        var logical_path = _a.logical_path;
                        return logical_path;
                    })),
                    root: root,
                    filesByPath: new Map(fileSet.files.map(function (file) { return [file.path, file]; })),
                    unanalyzedFiles: fileSet.unanalyzed_files,
                    fileNodes: new Map(),
                    assetNodes: new Map(),
                    sourceModuleNodes: new Map(),
                    chunkNodes: new Map(),
                    moduleNodes: new Map(),
                    containerNodes: new Map([[snapshot.manifest.root_sha256, root]]),
                };
                (0, JavaScriptArtifactGraphStructure_js_1.addJavaScriptArtifactContainers)(context);
                return [4 /*yield*/];
            case 1:
                _a.sent();
                (0, JavaScriptArtifactGraphStructure_js_1.addJavaScriptArtifactFiles)(context);
                return [4 /*yield*/];
            case 2:
                _a.sent();
                projectionContext = __assign(__assign({}, context), { analysis: __assign(__assign({}, analysis), { files: analysis.files.map(function (file) {
                            return file.application_projection_failure === undefined
                                ? file
                                : __assign(__assign({}, file), { javascript: null, semantic: null });
                        }) }) });
                packageRoots = (0, JavaScriptArtifactGraphStructure_js_1.addJavaScriptPackageNodes)(projectionContext);
                return [4 /*yield*/];
            case 3:
                _a.sent();
                (0, JavaScriptModuleRelationships_js_1.addJavaScriptSourceModules)(projectionContext);
                return [4 /*yield*/];
            case 4:
                _a.sent();
                bundlerLimitations = (0, JavaScriptArtifactGraphBundlers_js_1.addJavaScriptBundlerNodes)(projectionContext);
                return [5 /*yield**/, __values((0, JavaScriptModuleRelationships_js_1.addJavaScriptModuleRelationshipsSteps)(projectionContext))];
            case 5:
                relationshipOmissions = _a.sent();
                return [5 /*yield**/, __values((0, JavaScriptArtifactGraphFindings_js_1.addJavaScriptStaticFindingsSteps)(projectionContext))];
            case 6:
                findingLimitations = _a.sent();
                (0, ElectronBoundaryGraph_js_1.addElectronBoundaries)(projectionContext);
                return [4 /*yield*/];
            case 7:
                _a.sent();
                (0, JavaScriptArtifactGraphDocuments_js_1.addJavaScriptHtmlRoles)(projectionContext);
                return [4 /*yield*/];
            case 8:
                _a.sent();
                (0, JavaScriptArtifactGraphDocuments_js_1.addJavaScriptSourceMapOriginals)(projectionContext);
                return [4 /*yield*/];
            case 9:
                _a.sent();
                coverage = graphCoverage(context);
                return [2 /*return*/, {
                        schema: "JavaScriptApplicationGraph",
                        root_node_ids: packageRoots.length === 0
                            ? [root.node_id]
                            : packageRoots.map(function (_a) {
                                var id = _a.node_id;
                                return id;
                            }),
                        nodes: accumulator.nodes(),
                        edges: accumulator.edges(),
                        coverage: coverage,
                        limitations: __spreadArray(__spreadArray(__spreadArray([], bundlerLimitations, true), findingLimitations, true), graphLimitations(context, coverage.status, relationshipOmissions), true),
                    }];
        }
    });
}
var graphCoverage = function (context) {
    var _a, _b;
    var resourceLimits = semanticResourceLimits(context);
    var sourceMapPolicyGap = context.analysis.source_maps.some(function (_a) {
        var status = _a.status;
        return status === "invalid";
    });
    var malformedStructuredData = context.analysis.packages.some(function (_a) {
        var status = _a.status;
        return status !== "included";
    }) ||
        context.analysis.json_modules.some(function (_a) {
            var status = _a.status;
            return status !== "included";
        }) ||
        context.analysis.source_maps.some(function (_a) {
            var status = _a.status;
            return status === "invalid";
        });
    var partialJavaScript = context.analysis.files.some(function (_a) {
        var javascript = _a.javascript;
        return javascript !== null && javascript.parse_status === "partial";
    });
    var unknownGap = ((_b = (_a = context.fileSet.source_selection) === null || _a === void 0 ? void 0 : _a.unselected_files) !== null && _b !== void 0 ? _b : 0) > 0 ||
        context.fileSet.unavailable_relevant_files.length > 0 ||
        context.analysis.files.some(function (_a) {
            var analysis_failure = _a.analysis_failure, application_projection_failure = _a.application_projection_failure;
            return analysis_failure !== undefined ||
                application_projection_failure !== undefined;
        }) ||
        context.analysis.parse_failures > 0 ||
        context.fileSet.invalid_utf8_files > 0 ||
        context.analysis.html_inline_scripts.length > 0 ||
        sourceMapPolicyGap ||
        malformedStructuredData ||
        partialJavaScript;
    var executionLimits = context.analysis.files.flatMap(function (_a) {
        var analysis_failure = _a.analysis_failure, application_projection_failure = _a.application_projection_failure;
        return [analysis_failure, application_projection_failure].flatMap(function (failure) {
            return failure === undefined
                ? []
                : (0, javascriptAnalysisResourceControls_js_1.javaScriptAnalysisCoverageLimits)(failure.limits);
        });
    });
    // Capped inline script locations truncate the result. The total omission
    // stays unknown because the unanalyzed bodies hide an unknown fact count.
    var inlineScriptsTruncated = (0, JavaScriptArtifactGraphContext_js_1.omittedHtmlInlineScriptLocations)(context.analysis.html_inline_scripts) > 0;
    if (resourceLimits.length > 0 ||
        executionLimits.length > 0 ||
        inlineScriptsTruncated) {
        var limits = __spreadArray([], new Map(__spreadArray(__spreadArray(__spreadArray([], (0, javascriptSemanticCoverage_js_1.semanticResourceLimitCoverage)(resourceLimits), true), executionLimits, true), (inlineScriptsTruncated
            ? [JavaScriptArtifactGraphContext_js_1.HTML_INLINE_SCRIPT_LOCATION_COVERAGE_LIMIT]
            : []), true).map(function (limit) { return [JSON.stringify(limit), limit]; })).values(), true);
        return inlineScriptsTruncated
            ? (0, javascriptApplicationEvidenceSchemas_js_1.truncatedApplicationCoverage)(limits, null)
            : (0, javascriptApplicationEvidenceSchemas_js_1.partialApplicationCoverage)(limits, null);
    }
    if (unknownGap)
        return (0, javascriptApplicationEvidenceSchemas_js_1.partialApplicationCoverage)([], null);
    if (context.snapshot.integrity_contradictions.length > 0) {
        var nestedArchiveWasOpaque = context.snapshot.integrity_contradictions.some(function (_a) {
            var logical_path = _a.logical_path;
            return logical_path.toLowerCase().endsWith(".asar");
        });
        return (0, javascriptApplicationEvidenceSchemas_js_1.partialApplicationCoverage)([], nestedArchiveWasOpaque ? null : 0);
    }
    return (0, javascriptApplicationEvidenceSchemas_js_1.completeApplicationCoverage)();
};
var semanticResourceLimits = function (context) {
    return __spreadArray([], new Set(context.analysis.files.flatMap(function (_a) {
        var semantic = _a.semantic;
        return semantic === null
            ? []
            : (0, javascriptSemanticCoverage_js_1.semanticCoverageResourceLimits)(semantic.ir.coverage);
    })), true).sort();
};
var graphLimitations = function (context, coverage, relationshipOmissions) {
    var ipc = (0, ElectronBoundaryAnalysis_js_1.collectElectronIpcRecords)(context.analysis);
    var pairings = (0, ElectronBoundaryAnalysis_js_1.classifyElectronIpcPairings)(ipc);
    var electronFindings = context.analysis.files.reduce(function (count, _a) {
        var javascript = _a.javascript;
        return count +
            (javascript === null
                ? 0
                : javascript.electron.browser_windows.length +
                    javascript.electron.context_bridge_apis.length +
                    javascript.electron.ipc.length +
                    javascript.electron.sender_validations.length +
                    javascript.electron.utility_processes.length +
                    javascript.electron.native_addon_bindings.length);
    }, 0);
    return __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], context.analysis.limitations, true), (context.fileSet.source_selection === undefined
        ? []
        : [
            "Caller-selected source analysis leaves ".concat(String(context.fileSet.source_selection.unselected_files), " inventoried files outside analysis scope. Inventory identity covers the complete artifact; relationships through unselected sources remain unknown."),
        ]), true), context.snapshot.integrity_contradictions.map(function (_a) {
        var path = _a.logical_path;
        return "Artifact integrity metadata contradicts observed bytes at ".concat(path, "; the observed bytes are untrusted.");
    }), true), (0, JavaScriptArtifactGraphContext_js_1.selfReferenceOmissions)(relationshipOmissions.selfImports, ["import specifier", "import specifiers"], "the importing module"), true), [
        "CommonJS and ESM binding relationships were recovered from inert syntax and resolved only within the inventoried artifact container.",
        "Webpack/Rspack factories were recovered from AST literals; REA did not invoke push handlers or bundle bootstrap code.",
        "Static imports, entrypoints, workers, endpoints, and storage relationships do not prove runtime execution."
    ], false), (context.analysis.files.some(function (_a) {
        var javascript = _a.javascript;
        return javascript === null || javascript === void 0 ? void 0 : javascript.limitations.includes(javascriptElectronMemberWrites_js_1.ELECTRON_IDENTITY_LIMITATION);
    })
        ? [javascriptElectronMemberWrites_js_1.ELECTRON_IDENTITY_LIMITATION]
        : []), true), (electronFindings === 0
        ? []
        : [
            "Electron relationships are derived from inert syntax; runtime registration, reachability, defaults, and enforcement remain unproven.",
        ]), true), (ipc.some(function (_a) {
        var finding = _a.finding;
        return finding.channel === null;
    })
        ? [
            "Dynamic IPC channel expressions remain unresolved and are never paired by textual similarity.",
        ]
        : []), true), (pairings.some(function (_a) {
        var status = _a.status;
        return status === "ambiguous";
    })
        ? [
            "Some literal IPC channels have multiple compatible main handlers; ambiguous calls are not paired to any handler.",
        ]
        : []), true), (context.analysis.files.some(function (_a) {
        var _b;
        var javascript = _a.javascript;
        return ((_b = javascript === null || javascript === void 0 ? void 0 : javascript.electron.sender_validations.length) !== null && _b !== void 0 ? _b : 0) > 0;
    })
        ? [
            "Sender, frame, URL, and origin checks are observations only; REA does not claim that they enforce a complete authorization policy.",
        ]
        : []), true), semanticResourceLimits(context).map(javascriptSemanticResourceLimits_js_1.semanticResourceLimitReason), true), (context.analysis.files.some(function (_a) {
        var _b;
        var javascript = _a.javascript;
        return ((_b = javascript === null || javascript === void 0 ? void 0 : javascript.electron.native_addon_bindings.length) !== null && _b !== void 0 ? _b : 0) > 0;
    })
        ? [
            "Native member names are requested by JavaScript syntax and are not verified binary exports in this workflow.",
        ]
        : []), true), (coverage === "complete"
        ? []
        : [
            "Graph coverage is incomplete; unavailable facts remain explicit and must not be read as absence.",
        ]), true);
};
var javascriptAnalysisResourceControls_js_1 = require("../../domain/javascript/javascriptAnalysisResourceControls.js");
