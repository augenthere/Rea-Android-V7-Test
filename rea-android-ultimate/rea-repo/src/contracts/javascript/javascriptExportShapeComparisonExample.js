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
Object.defineProperty(exports, "__esModule", { value: true });
exports.JAVASCRIPT_EXPORT_SHAPE_COMPARISON_EXAMPLE = void 0;
var evidence_js_1 = require("../../domain/evidence.js");
var webContentArtifact_js_1 = require("../../domain/webContentArtifact.js");
var javascriptSemanticAnalysis_js_1 = require("../../domain/javascript/javascriptSemanticAnalysis.js");
var javascriptExportReturnShapeProjection_js_1 = require("../../domain/javascript/javascriptExportReturnShapeProjection.js");
var javascriptApplicationEvidenceSchemas_js_1 = require("../../domain/javascript/javascriptApplicationEvidenceSchemas.js");
var javascriptApplicationGraph_js_1 = require("../../domain/javascript/javascriptApplicationGraph.js");
var javascriptSemanticGraph_js_1 = require("../../domain/javascript/javascriptSemanticGraph.js");
var javascriptSemanticGraphSchemas_js_1 = require("../../domain/javascript/javascriptSemanticGraphSchemas.js");
var javascriptApplicationAnalysis_js_1 = require("../../domain/javascript/javascriptApplicationAnalysis.js");
// Inventory identities/counters captured from real analysis of these two sources.
// The inline example retains only source-derived export facts, with explicit gaps.
var captures = {
    count: {
        input_path: "/examples/javascript-export-presence/left",
        root_artifact_sha256: "5005ebc2f35719a2fc014f19a81c669f3a1ab471b7245ef6985a111b6845a747",
        inventory_manifest_id: "agm_f30ded9a83d43a3980417bbe63dfad569e83386f243c4d6a01af0166372cb9e6",
        inventory_graph_sha256: "4b8aceaf67e43fd8317ec1f5fd1df5235f8fa402335accf011683e008c6bc62c",
        integrity_contradictions: [],
    },
    total: {
        input_path: "/examples/javascript-export-presence/right",
        root_artifact_sha256: "269ae72a601ad5ac02f1c2dda6ff9accffa2d2e4f4a9e406facee0d5a78a5377",
        inventory_manifest_id: "agm_d3ceaa1af38fb3474070ca25c0d4644282e5fb7d5824cee3e3a81391481e9fc1",
        inventory_graph_sha256: "3e9bc926951480c35385efe5650d9d781631bd74c37a523d543b5fbe06b01ce6",
        integrity_contradictions: [],
    },
};
var summary = {
    browser_windows: 0,
    explicit_web_preferences: 0,
    preload_entrypoints: 0,
    context_bridge_apis: 0,
    exposed_api_members: 0,
    ipc: {
        operations: 0,
        literal_channels: 0,
        dynamic_channel_operations: 0,
        renderer_transmissions: 0,
        renderer_listeners: 0,
        main_handlers: 0,
        paired_renderer_transmissions: 0,
        ambiguous_renderer_transmissions: 0,
        unpaired_literal_renderer_transmissions: 0,
    },
    sender_validation_observations: 0,
    utility_processes: 0,
    resolved_utility_entrypoints: 0,
    native_addon_bindings: 0,
    resolved_native_addon_bindings: 0,
};
var statistics = {
    relevant_files: 1,
    nested_asar_containers: 0,
    text_bytes_read: 60,
    invalid_utf8_files: 0,
    parsed_javascript_files: 1,
    visited_ast_nodes: 12,
    findings: 1,
    modules: 0,
    parse_failures: 0,
};
var modulePath = "parser.mjs";
var limitations = [
    "This example retains export and return-shape facts only; other application and semantic relationships are omitted.",
];
var exampleEvidence = function (property) {
    var metadata = captures[property];
    var source = "export default () => ({ kind: \"results\", ".concat(property, ": query() });\n");
    var artifact = (0, webContentArtifact_js_1.createWebTextArtifact)(source, "text/javascript");
    var ir = (0, javascriptSemanticAnalysis_js_1.analyzeJavaScriptSemantics)(source);
    var link = ir.moduleLinks.find(function (_a) {
        var exportedName = _a.exportedName;
        return exportedName === "default";
    });
    if (link === undefined)
        throw new Error("Example source must define a default export");
    var coverage = ir.coverage.status === "complete"
        ? (0, javascriptApplicationEvidenceSchemas_js_1.completeApplicationCoverage)()
        : (0, javascriptApplicationEvidenceSchemas_js_1.partialApplicationCoverage)([], ir.coverage.omittedCount);
    var projection = (0, javascriptExportReturnShapeProjection_js_1.projectJavaScriptExportReturnShapes)({
        ir: ir,
        link: link,
        modulePath: modulePath,
        baseCoverage: coverage,
    });
    if (projection === null)
        throw new Error("Example export must retain return shapes");
    var evidence = {
        artifact: {
            available: true,
            artifact_id: "art_".concat(artifact.sha256),
            sha256: artifact.sha256,
        },
        location: {
            available: true,
            value: __assign({ kind: "source-range", source: modulePath }, link.location),
        },
        extractor: {
            name: "rea-javascript-artifact-reconstruction",
            version: "1",
            operation: "recover-module-export",
            executable_sha256: null,
        },
        coverage: coverage,
        limitations: ir.limitations,
        evidence_ids: [],
    };
    var exported = (0, javascriptApplicationGraph_js_1.createJavaScriptApplicationNode)({
        kind: "javascript-module",
        identity: {
            strategy: "artifact-local-key",
            stability: "artifact-version",
            artifact_sha256: artifact.sha256,
            namespace: "module-export",
            key: "".concat(metadata.root_artifact_sha256, ":").concat(modulePath, ":default"),
        },
        observations: [
            {
                label: "".concat(modulePath, ":default"),
                properties: {
                    semantic_role: "export-binding",
                    module_path: modulePath,
                    relationship_kind: link.kind,
                    exported_name: link.exportedName,
                    local_name: link.localName,
                    imported_name: link.importedName,
                    declared_specifier: link.specifier,
                },
                evidence: __assign(__assign({}, evidence), { authority: "ast-static-analysis", state: "observed", confidence: "exact" }),
            },
            {
                label: "".concat(modulePath, ":default:return-shapes"),
                properties: projection.properties,
                evidence: __assign(__assign({}, evidence), { authority: "static-relationship-inference", state: "inferred", confidence: "high", location: {
                        available: true,
                        value: __assign({ kind: "source-range", source: modulePath }, projection.range),
                    }, extractor: __assign(__assign({}, evidence.extractor), { operation: "recover-export-return-shapes" }), coverage: projection.coverage, limitations: projection.limitations }),
            },
        ],
    });
    var graph = (0, javascriptApplicationGraph_js_1.createJavaScriptApplicationGraph)({
        schema: "JavaScriptApplicationGraph",
        root_node_ids: [exported.node_id],
        nodes: [exported],
        edges: [],
        coverage: (0, javascriptApplicationEvidenceSchemas_js_1.partialApplicationCoverage)([], null),
        limitations: limitations,
    });
    var evidenceContexts = new javascriptSemanticGraph_js_1.JavaScriptSemanticEvidenceContextRegistry();
    var module = (0, javascriptSemanticGraph_js_1.createJavaScriptSemanticGraphNode)({
        kind: "module",
        identity: {
            artifact_sha256: artifact.sha256,
            module_path: modulePath,
            source_range: null,
            role_key: "example-module",
        },
        function_node_id: null,
        application_node_ids: [exported.node_id],
        label: modulePath,
        properties: {},
        evidence: __assign(__assign({}, evidence), { authority: "ast-static-analysis", state: "observed", confidence: "exact" }),
    }, evidenceContexts);
    var semanticGraph = (0, javascriptSemanticGraph_js_1.createJavaScriptSemanticGraph)({
        schema: "JavaScriptSemanticRelationGraph",
        root_artifact_sha256: metadata.root_artifact_sha256,
        application_graph_id: graph.graph_id,
        root_node_ids: [module.node_id],
        evidence_contexts: evidenceContexts.contexts,
        nodes: [module],
        relations: [],
        fingerprints: [],
        unknowns: [],
        coverage: {
            status: "unknown",
            truncated: false,
            omitted_nodes: null,
            omitted_relations: null,
            limits: [],
            families: javascriptSemanticGraphSchemas_js_1.JAVASCRIPT_SEMANTIC_RELATION_FAMILIES.map(function (family) { return ({
                family: family,
                status: "unknown",
                retained_relations: 0,
                omitted_relations: null,
                unknown_ids: [],
            }); }),
        },
        limitations: limitations,
    });
    var result = javascriptApplicationAnalysis_js_1.javascriptApplicationAnalysisResultSchema.parse(__assign(__assign({}, metadata), { format: "directory", graph: graph, semantic_graph: semanticGraph, summary: summary, statistics: statistics, limitations: limitations }));
    return (0, evidence_js_1.createEvidence)({
        path: result.input_path,
        sha256: result.root_artifact_sha256,
        format: "directory",
    }, {
        id: "rea-javascript-application",
        name: "REA JavaScript application analyzer",
        version: "1",
    }, {
        predicateType: "rea.javascript-application-analysis",
        operation: "analyze_javascript_application",
        parameters: {},
        result: result,
        confidence: "derived",
        authority: "shipped-artifact",
        limitations: limitations,
    });
};
/** Source-derived tagged exports with known presence and unresolved values. */
exports.JAVASCRIPT_EXPORT_SHAPE_COMPARISON_EXAMPLE = {
    left: exampleEvidence("count"),
    right: exampleEvidence("total"),
    left_module_path: modulePath,
    left_export_name: "default",
    right_module_path: modulePath,
    right_export_name: "default",
};
