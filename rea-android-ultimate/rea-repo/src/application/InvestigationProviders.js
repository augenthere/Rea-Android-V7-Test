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
exports.RECONSTRUCTION_PROVIDER = exports.STATIC_RUNTIME_PROVIDER = exports.CALL_PATH_PROVIDER = exports.CHANGED_BEHAVIOR_PROVIDER = exports.BUNDLE_COMPARISON_PROVIDER = exports.FUNCTION_COMPARISON_PROVIDER = exports.ARTIFACT_COMPARISON_PROVIDER = exports.JAVASCRIPT_APPLICATION_WORKFLOW_PROVIDER = exports.ANALYSIS_VIEW_PROVIDER = exports.JAVASCRIPT_RUNTIME_RECONCILIATION_PROVIDER = exports.JAVASCRIPT_APPLICATION_PROVIDER = exports.WEB_SCRIPT_EXPORT_PROVIDER = exports.HARMONY_APPLICATION_PROVIDER = exports.ANDROID_APPLICATION_PROVIDER = exports.APPLE_APPLICATION_PROVIDER = exports.MANAGED_WORKFLOW_PROVIDER = exports.PE_RESOURCES_PROVIDER = exports.MANAGED_STATIC_PROVIDER = exports.ARTIFACT_GRAPH_PROVIDER = exports.workflowAnalysisProfile = exports.REA_WORKFLOW_PROVIDER = void 0;
var analysisProfile_js_1 = require("../domain/analysisProfile.js");
/** Provider identity for deterministic composed analysis workflows. */
exports.REA_WORKFLOW_PROVIDER = {
    id: "rea-workflow",
    name: "REA composed investigation workflow",
    version: "1",
};
/** Commit a workflow result to its upstream profile and applicable semantic revision. */
var workflowAnalysisProfile = function (upstream, operation) {
    return (0, analysisProfile_js_1.createAnalysisProfile)(exports.REA_WORKFLOW_PROVIDER, __assign({ upstream_analysis_profile: upstream, source_limitations: "provider-operation-caveats-v1" }, (operation === "binary_overview"
        ? { workflow_revision: 4 }
        : operation === "batch_decompile" ||
            operation === "get_call_graph" ||
            operation === "trace_feature"
            ? { workflow_revision: 3 }
            : { workflow_revision: 1 })));
};
exports.workflowAnalysisProfile = workflowAnalysisProfile;
/** Provider identity for deterministic artifact inventories. */
exports.ARTIFACT_GRAPH_PROVIDER = Object.freeze({
    id: "rea-artifact-graph",
    name: "REA safe artifact graph provider",
    version: "1",
});
/** Provider identity for execution-free managed PE/CLI analysis. */
exports.MANAGED_STATIC_PROVIDER = Object.freeze({
    id: "rea-dotnet-static",
    name: "REA managed static analysis provider",
    version: "1",
});
/** Provider identity for portable, execution-free PE resource decoding. */
exports.PE_RESOURCES_PROVIDER = Object.freeze({
    id: "rea-pe-resources",
    name: "REA PE resource parser",
    version: "1",
});
/** Provider identity for deterministic managed-code comparison workflows. */
exports.MANAGED_WORKFLOW_PROVIDER = {
    id: "rea-dotnet-workflows",
    name: "REA managed-code workflows",
    version: "1",
};
/** Provider identity for deterministic Apple application projections. */
exports.APPLE_APPLICATION_PROVIDER = {
    id: "rea-apple-application",
    name: "REA Apple application workflows",
    version: "1",
};
/** Provider identity for deterministic Android application projections. */
exports.ANDROID_APPLICATION_PROVIDER = {
    id: "rea-android-application",
    name: "REA Android application workflows",
    version: "1",
};
/** Provider identity for deterministic HarmonyOS application projections. */
exports.HARMONY_APPLICATION_PROVIDER = {
    id: "rea-harmony-application",
    name: "REA HarmonyOS application workflows",
    version: "1",
};
/** Provider identity for verified publication of retained website scripts. */
exports.WEB_SCRIPT_EXPORT_PROVIDER = {
    id: "rea-web-script-export",
    name: "REA captured script export",
    version: "1",
};
/** Provider identity for deterministic static JavaScript application analysis. */
exports.JAVASCRIPT_APPLICATION_PROVIDER = {
    id: "rea-javascript-application",
    name: "REA JavaScript application analyzer",
    version: "1",
};
/** Provider identity for static/passive-runtime JavaScript reconciliation. */
exports.JAVASCRIPT_RUNTIME_RECONCILIATION_PROVIDER = {
    id: "rea-javascript-runtime-reconciliation",
    name: "REA JavaScript runtime reconciliation",
    version: "1",
};
/** Provider identity for selected views of retained analysis Evidence. */
exports.ANALYSIS_VIEW_PROVIDER = {
    id: "rea-analysis-view",
    name: "REA analysis view projection",
    version: "1",
};
/** Provider identity for graph-native feature tracing and version comparison. */
exports.JAVASCRIPT_APPLICATION_WORKFLOW_PROVIDER = {
    id: "rea-javascript-application-workflows",
    name: "REA JavaScript application workflows",
    version: "1",
};
/** Provider identity for deterministic cross-artifact comparisons. */
exports.ARTIFACT_COMPARISON_PROVIDER = {
    id: "rea-artifact-comparison",
    name: "REA artifact comparison",
    version: "1",
};
/** Provider identity for deterministic cross-function comparisons. */
exports.FUNCTION_COMPARISON_PROVIDER = {
    id: "rea-function-comparison",
    name: "REA function comparison",
    version: "1",
};
/** Provider identity for deterministic Evidence bundle comparisons. */
exports.BUNDLE_COMPARISON_PROVIDER = {
    id: "rea-bundle-comparison",
    name: "REA Evidence bundle comparison",
    version: "1",
};
/** Provider identity for comparison-Evidence behavior aggregation. */
exports.CHANGED_BEHAVIOR_PROVIDER = {
    id: "rea-changed-behavior",
    name: "REA changed behavior investigation",
    version: "1",
};
/** Provider identity for Evidence-backed call-path reconstruction. */
exports.CALL_PATH_PROVIDER = {
    id: "rea-call-path",
    name: "REA call path reconstruction",
    version: "1",
};
/** Provider identity for explicit static/runtime hypothesis correlation. */
exports.STATIC_RUNTIME_PROVIDER = {
    id: "rea-static-runtime-correlation",
    name: "REA static/runtime correlation",
    version: "1",
};
/** Provider identity for finite reconstruction specification verification. */
exports.RECONSTRUCTION_PROVIDER = {
    id: "rea-reconstruction-verifier",
    name: "REA reconstruction verifier",
    version: "1",
};
