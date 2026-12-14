"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.compareJavaScriptExportShapesEvidenceValidated = exports.compareJavaScriptExportShapesEvidence = exports.compareSourceToBundleEvidenceValidated = exports.compareApplicationVersionsEvidenceValidated = exports.compareApplicationVersionsEvidence = exports.traceApplicationFeatureEvidenceValidated = exports.traceApplicationFeatureEvidence = void 0;
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var inputIssueProjection_js_1 = require("../../domain/inputIssueProjection.js");
var javascriptApplicationVersionComparison_js_1 = require("../../domain/javascript/javascriptApplicationVersionComparison.js");
var javascriptApplicationVersionComparisonSchemas_js_1 = require("../../domain/javascript/javascriptApplicationVersionComparisonSchemas.js");
var javascriptExportShapeComparison_js_1 = require("../../domain/javascript/javascriptExportShapeComparison.js");
var javascriptExportShapeComparisonSchemas_js_1 = require("../../domain/javascript/javascriptExportShapeComparisonSchemas.js");
var javascriptFeatureTrace_js_1 = require("../../domain/javascript/javascriptFeatureTrace.js");
var javascriptFeatureTraceSchemas_js_1 = require("../../domain/javascript/javascriptFeatureTraceSchemas.js");
var result_js_1 = require("../../domain/result.js");
var sourceToBundleComparison_js_1 = require("../../domain/javascript/sourceToBundleComparison.js");
var JavaScriptApplicationEvidenceGraph_js_1 = require("./JavaScriptApplicationEvidenceGraph.js");
var JavaScriptApplicationWorkflowEvidence_js_1 = require("./JavaScriptApplicationWorkflowEvidence.js");
/** Authenticate Evidence and derive one bounded cross-layer feature trace. */
var traceApplicationFeatureEvidence = function (rawInput) {
    var operation = "trace_application_feature";
    var parsed = javascriptFeatureTraceSchemas_js_1.traceApplicationFeatureInputSchema.safeParse(rawInput);
    if (!parsed.success)
        return (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(operation, parsed.error.issues, rawInput));
    return (0, exports.traceApplicationFeatureEvidenceValidated)(parsed.data);
};
exports.traceApplicationFeatureEvidence = traceApplicationFeatureEvidence;
/** Derive one feature trace from input parsed by a trusted adapter. */
var traceApplicationFeatureEvidenceValidated = function (input) {
    var operation = "trace_application_feature";
    var identities = javascriptFeatureTraceSchemas_js_1.applicationTraceIdentitiesSchema.safeParse(input);
    if (!identities.success)
        return (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(operation, identities.error.issues, input));
    var sourceResult = (0, JavaScriptApplicationEvidenceGraph_js_1.parseApplicationGraphEvidence)(input.application, [
        "application",
    ]);
    if (!sourceResult.ok)
        return (0, result_js_1.err)((0, JavaScriptApplicationEvidenceGraph_js_1.applicationGraphEvidenceInputError)(operation, sourceResult.error));
    var nativeResult = (0, JavaScriptApplicationEvidenceGraph_js_1.parseNativeApplicationEvidence)(input.native_observations, ["native_observations"]);
    if (!nativeResult.ok)
        return (0, result_js_1.err)((0, JavaScriptApplicationEvidenceGraph_js_1.applicationGraphEvidenceInputError)(operation, nativeResult.error));
    try {
        var source = sourceResult.value;
        var nativeEvidence = nativeResult.value;
        var result = (0, javascriptFeatureTrace_js_1.traceApplicationFeature)({
            sourceEvidenceId: source.evidence.evidence_id,
            graph: source.graph,
            nativeEvidence: nativeEvidence,
            seed: input.seed,
            direction: input.direction,
        });
        return (0, result_js_1.ok)((0, JavaScriptApplicationWorkflowEvidence_js_1.createApplicationFeatureTraceEvidence)({
            application_evidence_id: source.evidence.evidence_id,
            native_evidence_ids: nativeEvidence.map(function (_a) {
                var id = _a.evidence_id;
                return id;
            }),
            seed: input.seed,
            direction: input.direction,
        }, result));
    }
    catch (cause) {
        return workflowFailure(operation, cause);
    }
};
exports.traceApplicationFeatureEvidenceValidated = traceApplicationFeatureEvidenceValidated;
/** Authenticate both graphs and derive a tiered cross-version change graph. */
var compareApplicationVersionsEvidence = function (rawInput) {
    var operation = "compare_application_versions";
    var parsed = javascriptApplicationVersionComparisonSchemas_js_1.compareApplicationVersionsInputSchema.safeParse(rawInput);
    if (!parsed.success)
        return (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(operation, parsed.error.issues, rawInput));
    return (0, exports.compareApplicationVersionsEvidenceValidated)(parsed.data);
};
exports.compareApplicationVersionsEvidence = compareApplicationVersionsEvidence;
/** Compare versions from input parsed by a trusted adapter. */
var compareApplicationVersionsEvidenceValidated = function (input) {
    var operation = "compare_application_versions";
    var identities = javascriptApplicationVersionComparisonSchemas_js_1.applicationVersionIdentitiesSchema.safeParse(input);
    if (!identities.success)
        return (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(operation, identities.error.issues, input));
    var leftResult = (0, JavaScriptApplicationEvidenceGraph_js_1.parseApplicationGraphEvidence)(input.left, ["left"]);
    if (!leftResult.ok)
        return (0, result_js_1.err)((0, JavaScriptApplicationEvidenceGraph_js_1.applicationGraphEvidenceInputError)(operation, leftResult.error));
    var rightResult = (0, JavaScriptApplicationEvidenceGraph_js_1.parseApplicationGraphEvidence)(input.right, ["right"]);
    if (!rightResult.ok)
        return (0, result_js_1.err)((0, JavaScriptApplicationEvidenceGraph_js_1.applicationGraphEvidenceInputError)(operation, rightResult.error));
    var leftNativeResult = (0, JavaScriptApplicationEvidenceGraph_js_1.parseNativeApplicationEvidence)(input.left_native_observations, ["left_native_observations"]);
    if (!leftNativeResult.ok)
        return (0, result_js_1.err)((0, JavaScriptApplicationEvidenceGraph_js_1.applicationGraphEvidenceInputError)(operation, leftNativeResult.error));
    var rightNativeResult = (0, JavaScriptApplicationEvidenceGraph_js_1.parseNativeApplicationEvidence)(input.right_native_observations, ["right_native_observations"]);
    if (!rightNativeResult.ok)
        return (0, result_js_1.err)((0, JavaScriptApplicationEvidenceGraph_js_1.applicationGraphEvidenceInputError)(operation, rightNativeResult.error));
    try {
        var left = leftResult.value;
        var right = rightResult.value;
        var leftNative = leftNativeResult.value;
        var rightNative = rightNativeResult.value;
        var result = (0, javascriptApplicationVersionComparison_js_1.compareJavaScriptApplicationVersions)({
            left: {
                evidenceId: left.evidence.evidence_id,
                rootArtifactSha256: left.rootArtifactSha256,
                graph: left.graph,
            },
            right: {
                evidenceId: right.evidence.evidence_id,
                rootArtifactSha256: right.rootArtifactSha256,
                graph: right.graph,
            },
            leftNativeEvidence: leftNative,
            rightNativeEvidence: rightNative,
        });
        return (0, result_js_1.ok)((0, JavaScriptApplicationWorkflowEvidence_js_1.createApplicationVersionComparisonEvidence)({
            left_evidence_id: left.evidence.evidence_id,
            right_evidence_id: right.evidence.evidence_id,
            left_native_evidence_ids: leftNative.map(function (_a) {
                var id = _a.evidence_id;
                return id;
            }),
            right_native_evidence_ids: rightNative.map(function (_a) {
                var id = _a.evidence_id;
                return id;
            }),
        }, result));
    }
    catch (cause) {
        return workflowFailure(operation, cause);
    }
};
exports.compareApplicationVersionsEvidenceValidated = compareApplicationVersionsEvidenceValidated;
/** Compare source and bundle inputs already parsed by a trusted adapter. */
var compareSourceToBundleEvidenceValidated = function (input) {
    var operation = "compare_source_to_bundle";
    var applicationResult = (0, JavaScriptApplicationEvidenceGraph_js_1.parseApplicationGraphEvidence)(input.application, [
        "application",
    ]);
    if (!applicationResult.ok)
        return (0, result_js_1.err)((0, JavaScriptApplicationEvidenceGraph_js_1.applicationGraphEvidenceInputError)(operation, applicationResult.error));
    try {
        var application = applicationResult.value;
        var result = (0, sourceToBundleComparison_js_1.compareSourceToBundle)({
            reference: input.reference,
            application: {
                evidenceId: application.evidence.evidence_id,
                rootArtifactSha256: application.rootArtifactSha256,
                graph: application.graph,
            },
        });
        return (0, result_js_1.ok)((0, JavaScriptApplicationWorkflowEvidence_js_1.createSourceToBundleComparisonEvidence)({
            reference_root_sha256: input.reference.root_sha256,
            application_evidence_id: application.evidence.evidence_id,
        }, result));
    }
    catch (cause) {
        return workflowFailure(operation, cause);
    }
};
exports.compareSourceToBundleEvidenceValidated = compareSourceToBundleEvidenceValidated;
/**
 * Authenticate both graphs and compare one exact export return shape.
 * @public
 */
var compareJavaScriptExportShapesEvidence = function (rawInput) {
    var operation = "compare_javascript_export_shapes";
    var parsed = javascriptExportShapeComparisonSchemas_js_1.compareJavaScriptExportShapesInputSchema.safeParse(rawInput);
    if (!parsed.success)
        return (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(operation, parsed.error.issues, rawInput));
    return (0, exports.compareJavaScriptExportShapesEvidenceValidated)(parsed.data);
};
exports.compareJavaScriptExportShapesEvidence = compareJavaScriptExportShapesEvidence;
/** Compare exact export shapes from input parsed by a trusted adapter. */
var compareJavaScriptExportShapesEvidenceValidated = function (input) {
    var operation = "compare_javascript_export_shapes";
    var identities = javascriptExportShapeComparisonSchemas_js_1.javaScriptExportShapeIdentitiesSchema.safeParse(input);
    if (!identities.success)
        return (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(operation, identities.error.issues, input));
    var leftResult = (0, JavaScriptApplicationEvidenceGraph_js_1.parseApplicationGraphEvidence)(input.left, ["left"]);
    if (!leftResult.ok)
        return (0, result_js_1.err)((0, JavaScriptApplicationEvidenceGraph_js_1.applicationGraphEvidenceInputError)(operation, leftResult.error));
    var rightResult = (0, JavaScriptApplicationEvidenceGraph_js_1.parseApplicationGraphEvidence)(input.right, ["right"]);
    if (!rightResult.ok)
        return (0, result_js_1.err)((0, JavaScriptApplicationEvidenceGraph_js_1.applicationGraphEvidenceInputError)(operation, rightResult.error));
    try {
        var left = leftResult.value;
        var right = rightResult.value;
        var result = (0, javascriptExportShapeComparison_js_1.compareJavaScriptExportShapes)({
            left: {
                evidenceId: left.evidence.evidence_id,
                graph: left.graph,
                modulePath: input.left_module_path,
                exportName: input.left_export_name,
            },
            right: {
                evidenceId: right.evidence.evidence_id,
                graph: right.graph,
                modulePath: input.right_module_path,
                exportName: input.right_export_name,
            },
        });
        return (0, result_js_1.ok)((0, JavaScriptApplicationWorkflowEvidence_js_1.createJavaScriptExportShapeComparisonEvidence)({
            left_evidence_id: left.evidence.evidence_id,
            right_evidence_id: right.evidence.evidence_id,
            left_module_path: input.left_module_path,
            left_export_name: input.left_export_name,
            right_module_path: input.right_module_path,
            right_export_name: input.right_export_name,
        }, result));
    }
    catch (cause) {
        return workflowFailure(operation, cause);
    }
};
exports.compareJavaScriptExportShapesEvidenceValidated = compareJavaScriptExportShapesEvidenceValidated;
var workflowFailure = function (operation, cause) {
    return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisProtocolError("JavaScript application workflow failed while producing ".concat(operation), { cause: cause }));
};
