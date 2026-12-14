"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createJavaScriptExportShapeComparisonEvidence = exports.createSourceToBundleComparisonEvidence = exports.createApplicationVersionComparisonEvidence = exports.createJavaScriptSemanticTraceEvidence = exports.createApplicationFeatureTraceEvidence = void 0;
var evidence_js_1 = require("../../domain/evidence.js");
var InvestigationProviders_js_1 = require("../InvestigationProviders.js");
/** Create derived Evidence for one bounded application-graph feature trace. */
var createApplicationFeatureTraceEvidence = function (parameters, result) {
    return (0, evidence_js_1.createEvidence)(undefined, InvestigationProviders_js_1.JAVASCRIPT_APPLICATION_WORKFLOW_PROVIDER, {
        predicateType: "rea.application-feature-trace",
        operation: "trace_application_feature",
        parameters: parameters,
        result: result,
        rawResult: null,
        confidence: "inferred",
        authority: "analyst-inference",
        environment: null,
        limitations: result.limitations,
        evidenceLinks: result.evidence_links,
    });
};
exports.createApplicationFeatureTraceEvidence = createApplicationFeatureTraceEvidence;
/** Create derived Evidence for one bounded JavaScript semantic trace. */
var createJavaScriptSemanticTraceEvidence = function (parameters, result) {
    return (0, evidence_js_1.createEvidence)(undefined, InvestigationProviders_js_1.JAVASCRIPT_APPLICATION_WORKFLOW_PROVIDER, {
        predicateType: "rea.javascript-semantic-trace",
        operation: "trace_javascript_semantics",
        parameters: parameters,
        result: result,
        rawResult: null,
        confidence: "inferred",
        authority: "analyst-inference",
        environment: null,
        limitations: result.limitations,
        evidenceLinks: result.evidence_links,
    });
};
exports.createJavaScriptSemanticTraceEvidence = createJavaScriptSemanticTraceEvidence;
/** Create derived Evidence for one tiered application version comparison. */
var createApplicationVersionComparisonEvidence = function (parameters, result) {
    return (0, evidence_js_1.createEvidence)(undefined, InvestigationProviders_js_1.JAVASCRIPT_APPLICATION_WORKFLOW_PROVIDER, {
        predicateType: "rea.application-version-comparison",
        operation: "compare_application_versions",
        parameters: parameters,
        result: result,
        rawResult: null,
        confidence: "inferred",
        authority: "analyst-inference",
        environment: null,
        limitations: result.limitations,
        evidenceLinks: result.evidence_links,
    });
};
exports.createApplicationVersionComparisonEvidence = createApplicationVersionComparisonEvidence;
/** Create derived Evidence for one historical-source to bundle comparison. */
var createSourceToBundleComparisonEvidence = function (parameters, result) {
    return (0, evidence_js_1.createEvidence)(undefined, InvestigationProviders_js_1.JAVASCRIPT_APPLICATION_WORKFLOW_PROVIDER, {
        predicateType: "rea.source-to-bundle-comparison",
        operation: "compare_source_to_bundle",
        parameters: parameters,
        result: result,
        rawResult: null,
        confidence: "inferred",
        authority: "analyst-inference",
        environment: null,
        limitations: result.limitations,
        evidenceLinks: result.evidence_links,
    });
};
exports.createSourceToBundleComparisonEvidence = createSourceToBundleComparisonEvidence;
/** Create derived Evidence for one bounded static export-shape comparison. */
var createJavaScriptExportShapeComparisonEvidence = function (parameters, result) {
    return (0, evidence_js_1.createEvidence)(undefined, InvestigationProviders_js_1.JAVASCRIPT_APPLICATION_WORKFLOW_PROVIDER, {
        predicateType: "rea.javascript-export-shape-comparison",
        operation: "compare_javascript_export_shapes",
        parameters: parameters,
        result: result,
        rawResult: null,
        confidence: "inferred",
        authority: "analyst-inference",
        environment: null,
        limitations: result.limitations,
        evidenceLinks: result.evidence_links,
    });
};
exports.createJavaScriptExportShapeComparisonEvidence = createJavaScriptExportShapeComparisonEvidence;
