"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JAVASCRIPT_RUNTIME_RECONCILIATION_EXAMPLE = exports.JAVASCRIPT_APPLICATION_EVIDENCE_EXAMPLE = void 0;
var evidence_js_1 = require("../../domain/evidence.js");
var javascriptApplicationGraph_js_1 = require("../../domain/javascript/javascriptApplicationGraph.js");
var webContentArtifact_js_1 = require("../../domain/webContentArtifact.js");
var javascriptSemanticGraph_js_1 = require("../../domain/javascript/javascriptSemanticGraph.js");
var javascriptSemanticGraphSchemas_js_1 = require("../../domain/javascript/javascriptSemanticGraphSchemas.js");
var applicationSha256 = "1".repeat(64);
var script = (0, webContentArtifact_js_1.createWebTextArtifact)("export const example = true;\n", "text/javascript");
var inputPath = "/Applications/Example.app/Contents/Resources/app";
var scriptPath = "".concat(inputPath, "/renderer.js");
var completeCoverage = {
    status: "complete",
    truncated: false,
    omitted_count: 0,
    limits: [],
};
var graphEvidence = {
    authority: "artifact-bytes",
    state: "observed",
    confidence: "exact",
    artifact: {
        available: true,
        artifact_id: "art_".concat(script.sha256),
        sha256: script.sha256,
    },
    location: {
        available: true,
        value: { kind: "artifact-path", path: "renderer.js" },
    },
    extractor: {
        name: "rea-javascript-application",
        version: "1",
        operation: "inventory-relevant-file",
        executable_sha256: null,
    },
    coverage: completeCoverage,
    limitations: [],
    evidence_ids: [],
};
var asset = (0, javascriptApplicationGraph_js_1.createJavaScriptApplicationNode)({
    kind: "javascript-asset",
    identity: {
        strategy: "content-digest",
        stability: "global-exact",
        sha256: script.sha256,
    },
    observations: [
        {
            label: "renderer.js",
            properties: { path: "renderer.js", bytes: script.bytes },
            evidence: graphEvidence,
        },
    ],
});
var graph = (0, javascriptApplicationGraph_js_1.createJavaScriptApplicationGraph)({
    schema: "JavaScriptApplicationGraph",
    root_node_ids: [asset.node_id],
    nodes: [asset],
    edges: [],
    coverage: completeCoverage,
    limitations: [],
});
var evidenceContexts = new javascriptSemanticGraph_js_1.JavaScriptSemanticEvidenceContextRegistry();
var semanticNode = (0, javascriptSemanticGraph_js_1.createJavaScriptSemanticGraphNode)({
    kind: "module",
    identity: {
        artifact_sha256: applicationSha256,
        module_path: "renderer.js",
        source_range: null,
        role_key: "example-module",
    },
    function_node_id: null,
    application_node_ids: [asset.node_id],
    label: "renderer.js",
    properties: {},
    evidence: graphEvidence,
}, evidenceContexts);
var semanticGraph = (0, javascriptSemanticGraph_js_1.createJavaScriptSemanticGraph)({
    schema: "JavaScriptSemanticRelationGraph",
    root_artifact_sha256: applicationSha256,
    application_graph_id: graph.graph_id,
    root_node_ids: [semanticNode.node_id],
    evidence_contexts: evidenceContexts.contexts,
    nodes: [semanticNode],
    relations: [],
    fingerprints: [],
    unknowns: [],
    coverage: {
        status: "unknown",
        truncated: false,
        omitted_nodes: 0,
        omitted_relations: 0,
        limits: [],
        families: javascriptSemanticGraphSchemas_js_1.JAVASCRIPT_SEMANTIC_RELATION_FAMILIES.map(function (family) { return ({
            family: family,
            status: "unknown",
            retained_relations: 0,
            omitted_relations: 0,
            unknown_ids: [],
        }); }),
    },
    limitations: ["Semantic relations are unavailable in this minimal example."],
});
/** Minimal valid static application Evidence for graph workflow examples. */
exports.JAVASCRIPT_APPLICATION_EVIDENCE_EXAMPLE = (0, evidence_js_1.createEvidence)({ path: inputPath, sha256: applicationSha256, format: "directory" }, {
    id: "rea-javascript-application",
    name: "REA JavaScript application analyzer",
    version: "1",
}, {
    predicateType: "rea.javascript-application-analysis",
    operation: "analyze_javascript_application",
    parameters: {},
    result: {
        input_path: inputPath,
        format: "directory",
        root_artifact_sha256: applicationSha256,
        inventory_manifest_id: "agm_".concat("2".repeat(64)),
        inventory_graph_sha256: "3".repeat(64),
        integrity_contradictions: [],
        graph: graph,
        semantic_graph: semanticGraph,
        summary: {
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
        },
        statistics: {
            relevant_files: 1,
            nested_asar_containers: 0,
            text_bytes_read: script.bytes,
            invalid_utf8_files: 0,
            parsed_javascript_files: 1,
            visited_ast_nodes: 1,
            findings: 0,
            modules: 0,
            parse_failures: 0,
        },
        limitations: [],
    },
    confidence: "derived",
    authority: "shipped-artifact",
});
var runtimeEvidence = (0, evidence_js_1.createEvidence)(undefined, {
    id: "rea-cdp-electron",
    name: "REA Electron file-page CDP observation provider",
    version: "1",
}, {
    predicateType: "rea.electron-page-inspection",
    operation: "inspect_electron_page",
    parameters: {
        cdp_endpoint: "http://127.0.0.1:9223",
        target_id: "example-target",
        include_script_sources: true,
    },
    result: {
        browser: {
            product: "Electron/example",
            protocol_version: "1.3",
            revision: "example",
            user_agent: "Electron example",
            js_version: "1",
        },
        target: {
            target_id: "example-target",
            type: "page",
            title: "Example",
            file_path: "".concat(inputPath, "/index.html"),
            attached: false,
        },
        capture_window: {
            started_at: "2026-07-15T00:00:00.000Z",
            ended_at: "2026-07-15T00:00:00.100Z",
            observation_ms: 100,
        },
        completeness: browserCompleteness(),
        frames: [],
        dom: { total_nodes: 0, nodes: [] },
        scripts: {
            total: 1,
            items: [
                {
                    script_key: "electron_script_".concat("4".repeat(64)),
                    frame_id: null,
                    file_path: scriptPath,
                    cdp_hash: "example",
                    length: script.bytes,
                    is_module: true,
                    language: "JavaScript",
                    source: { included: true, artifact: script },
                },
            ],
        },
        resources: [],
        workers: [],
        limitations: ["Example passive capture."],
    },
    confidence: "observed",
    authority: "external-service",
});
/** Compact valid Evidence pair used by the public reconciliation contract. */
exports.JAVASCRIPT_RUNTIME_RECONCILIATION_EXAMPLE = {
    static_layers: [{ analysis: exports.JAVASCRIPT_APPLICATION_EVIDENCE_EXAMPLE }],
    runtime_observations: [runtimeEvidence],
};
function browserCompleteness() {
    return {
        status: "complete_within_window",
        conditions: ["complete_within_window"],
        policy_filtered_sections: [],
        attach_limited_sections: [],
        truncated_sections: [],
        unavailable_sections: [],
        excluded: [],
        dropped_events: {
            scripts: 0,
            network_requests: 0,
            console_events: 0,
            websocket_connections: 0,
            websocket_frames: 0,
            webmcp_tools: 0,
            timeline_events: 0,
            total: 0,
        },
    };
}
