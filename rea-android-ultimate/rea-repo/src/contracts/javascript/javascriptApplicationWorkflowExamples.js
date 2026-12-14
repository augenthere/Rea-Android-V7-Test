"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SOURCE_TO_BUNDLE_COMPARISON_EXAMPLE = exports.JAVASCRIPT_APPLICATION_VERSION_COMPARISON_EXAMPLE = exports.JAVASCRIPT_FEATURE_TRACE_EXAMPLE = void 0;
var evidence_js_1 = require("../../domain/evidence.js");
var javascriptRuntimeReconciliation_js_1 = require("../../domain/javascript/javascriptRuntimeReconciliation.js");
var javascriptRuntimeReconciliationExample_js_1 = require("./javascriptRuntimeReconciliationExample.js");
var referenceSourceGraph_js_1 = require("../../domain/referenceSourceGraph.js");
var javascriptRuntimeReconciliationSchemas_js_1 = require("../../domain/javascript/javascriptRuntimeReconciliationSchemas.js");
var reconciliation = (0, javascriptRuntimeReconciliation_js_1.reconcileJavaScriptRuntime)((0, javascriptRuntimeReconciliation_js_1.parseRuntimeReconciliationInput)(javascriptRuntimeReconciliationSchemas_js_1.reconcileJavaScriptRuntimeInputSchema.parse(javascriptRuntimeReconciliationExample_js_1.JAVASCRIPT_RUNTIME_RECONCILIATION_EXAMPLE)));
var reconciliationEvidence = (0, evidence_js_1.createEvidence)(undefined, {
    id: "rea-javascript-runtime-reconciliation",
    name: "REA JavaScript runtime reconciliation",
    version: "1",
}, {
    predicateType: "rea.javascript-runtime-reconciliation",
    operation: "reconcile_javascript_runtime",
    parameters: {
        static_layers: javascriptRuntimeReconciliationExample_js_1.JAVASCRIPT_RUNTIME_RECONCILIATION_EXAMPLE.static_layers.map(function (_a) {
            var analysis = _a.analysis;
            return ({
                role: "application",
                evidence_id: analysis.evidence_id,
                runtime_mappings: [],
            });
        }),
        runtime_evidence_ids: javascriptRuntimeReconciliationExample_js_1.JAVASCRIPT_RUNTIME_RECONCILIATION_EXAMPLE.runtime_observations.map(function (_a) {
            var id = _a.evidence_id;
            return id;
        }),
    },
    result: reconciliation,
    confidence: "inferred",
    authority: "analyst-inference",
    limitations: reconciliation.limitations,
    evidenceLinks: reconciliation.evidence_links,
});
var TRACE_SEED = {
    kind: "module",
    value: "renderer.js",
    match: "exact",
    case_sensitive: false,
};
/** Natural trace request with the producer's complete Evidence inline. */
exports.JAVASCRIPT_FEATURE_TRACE_EXAMPLE = {
    application: javascriptRuntimeReconciliationExample_js_1.JAVASCRIPT_APPLICATION_EVIDENCE_EXAMPLE,
    seed: TRACE_SEED,
    direction: "both",
};
/** Natural version comparison with both Evidence records inline. */
exports.JAVASCRIPT_APPLICATION_VERSION_COMPARISON_EXAMPLE = {
    left: javascriptRuntimeReconciliationExample_js_1.JAVASCRIPT_APPLICATION_EVIDENCE_EXAMPLE,
    right: reconciliationEvidence,
};
/** Historical source inventory compared with inline application Evidence. */
exports.SOURCE_TO_BUNDLE_COMPARISON_EXAMPLE = {
    reference: (0, referenceSourceGraph_js_1.createHistoricalSourceGraph)({
        schema: "HistoricalSourceGraph",
        authority: "historical-reference",
        root_alias: "$REFERENCE_ROOT",
        inventory_state: "complete",
        entries: [
            {
                path: "src",
                kind: "directory",
                classifications: ["source"],
                tree_state: "enumerated",
                limitations: [],
            },
            {
                path: "src/main.ts",
                kind: "file",
                sha256: "2".repeat(64),
                size: 128,
                language: "TypeScript",
                classifications: ["source"],
                content_state: "hashed",
                limitations: [],
            },
        ],
        relationships: [],
        parse_failures: [],
        exclusions: [],
        languages: ["TypeScript"],
        manifests: [],
        vcs: { kind: "none", head: null, dirty: null },
        provenance: {
            importer: "rea",
            importer_version: "1",
            caller: "contract-example",
        },
        limitations: [],
    }),
    application: javascriptRuntimeReconciliationExample_js_1.JAVASCRIPT_APPLICATION_EVIDENCE_EXAMPLE,
};
