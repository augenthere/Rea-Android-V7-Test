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
exports.WASM_TOOL_CONTRACTS = exports.INSPECT_WASM_ARTIFACT_CONTRACT = exports.wasmArtifactInspectionInputSchema = void 0;
var wasmComparisonContracts_js_1 = require("./wasmComparisonContracts.js");
var wasmArtifact_js_1 = require("../../domain/wasm/wasmArtifact.js");
var toolEffects_js_1 = require("../toolEffects.js");
var analysisDetail_js_1 = require("../analysisDetail.js");
var analysisView_js_1 = require("../../domain/analysisView/analysisView.js");
/** Delivery selection does not change the provider input or original Evidence. */
exports.wasmArtifactInspectionInputSchema = wasmArtifact_js_1.inspectWasmArtifactInputSchema.extend({
    detail: analysisDetail_js_1.analysisDetailSchema.unwrap().optional(),
});
/** Optional caller-supplied WABT capability with target-free CLI/MCP parity. */
exports.INSPECT_WASM_ARTIFACT_CONTRACT = __assign(__assign({ name: "inspect_wasm_artifact" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_wasm_artifact")), { kind: "artifact-provider", description: 'Validate an explicit local WASM artifact with caller-supplied WABT 1.0.42. Omitted or complete detail returns exact byte SHA-256, sections, upstream import/export WAT forms and decoded WAT inline as Evidence. For counts, validation and WAT identity without WAT text, pass detail: "summary" on this first call; it retains the complete original Evidence and returns the same typed summary as inspect_analysis_view, avoiding oversized complete delivery. Read exact imports/exports or WAT pages with inspect_analysis_view using normalized_result.parent_evidence_id. Delivery selection does not change analysis, provider inputs or source identity. Optionally associate selected JavaScript glue literals with explicit local candidates while preserving ambiguous URL/basename matches. Configure absolute REA_WABT_BIN_DIRECTORY. No installation, implicit fetch, WASM execution or original-source claim.', inputSchema: exports.wasmArtifactInspectionInputSchema, outputSchema: (0, analysisDetail_js_1.analysisDetailOutputSchemaOf)(wasmArtifact_js_1.wasmArtifactSchema, analysisView_js_1.wasmArtifactSummaryViewResultSchema), examples: [
        {
            title: "Inspect a selected local WASM module",
            input: {
                path: "/artifacts/module.wasm",
                glue_paths: [],
                candidate_paths: [],
            },
        },
    ] });
/** Keep the public catalog in its existing order, using its named contract. */
exports.WASM_TOOL_CONTRACTS = [
    exports.INSPECT_WASM_ARTIFACT_CONTRACT,
    wasmComparisonContracts_js_1.COMPARE_WASM_INTERFACES_CONTRACT,
];
