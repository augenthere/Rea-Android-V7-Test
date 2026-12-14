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
exports.summarizeRetainedAnalysis = exports.requireAnalysisViewRetention = exports.inspectAnalysisViewValidated = exports.inspectAnalysisView = void 0;
var analysisViewErrors_js_1 = require("../../domain/analysisView/analysisViewErrors.js");
var zod_1 = require("zod");
var InvestigationProviders_js_1 = require("../InvestigationProviders.js");
var EvidenceInputResolver_js_1 = require("../EvidenceInputResolver.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var inputIssueProjection_js_1 = require("../../domain/inputIssueProjection.js");
var evidenceErrors_js_1 = require("../../domain/evidenceErrors.js");
var evidence_js_1 = require("../../domain/evidence.js");
var analysisView_js_1 = require("../../domain/analysisView/analysisView.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var immutableJson_js_1 = require("../../domain/immutableJson.js");
var result_js_1 = require("../../domain/result.js");
var WebNetworkApiSurfaceAccumulator_js_1 = require("../../domain/analysisView/WebNetworkApiSurfaceAccumulator.js");
var analysisViewDataAdmission_js_1 = require("../../domain/analysisView/analysisViewDataAdmission.js");
/** Authenticate a selected-view request and project already completed Evidence. */
var inspectAnalysisView = function (rawInput, lookup) {
    var parsed = analysisView_js_1.inspectAnalysisViewInputSchema.safeParse(rawInput);
    if (!parsed.success)
        return (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(analysisViewErrors_js_1.INSPECT_ANALYSIS_VIEW_OPERATION, parsed.error.issues, rawInput, { cause: parsed.error }));
    return (0, exports.inspectAnalysisViewValidated)(parsed.data, lookup);
};
exports.inspectAnalysisView = inspectAnalysisView;
/** Authenticate borrowed inline Evidence after adapter envelope validation. */
var inspectAnalysisViewValidated = function (input, lookup) {
    var accumulator = input.view.kind === "api-surface"
        ? new WebNetworkApiSurfaceAccumulator_js_1.WebNetworkApiSurfaceAccumulator(undefined, input.view.include_query_parameter_names === true)
        : undefined;
    if (input.source.kind === "inline") {
        var admitted = accumulator === undefined
            ? (0, analysisViewDataAdmission_js_1.admitAnalysisViewData)(input.source.evidence, true)
            : accumulator.admitInlineEvidence(input.source.evidence);
        if (!admitted.ok)
            return admitted;
    }
    var resolved = resolveAnalysisViewSource(input.source, lookup);
    if (!resolved.ok)
        return resolved;
    var parent = resolved.value;
    var projected = (0, analysisView_js_1.projectAnalysisView)({
        evidenceId: parent.evidence_id,
        operation: parent.operation,
        normalizedResult: parent.normalized_result,
        // Sealing an Evidence root deep-freezes it; only the root is registered.
        sealedResult: (0, immutableJson_js_1.isImmutableJsonSnapshot)(parent),
        subject: parent.subject,
        limitations: parent.limitations,
        parameters: parent.parameters,
        artifact: parent.subject === null
            ? null
            : {
                path: parent.subject.local_path,
                sha256: parent.subject.digest.sha256,
            },
    }, input.view, accumulator);
    if (!projected.ok)
        return projected;
    if (parent.subject !== null &&
        parent.subject.digest.sha256 !== projected.value.artifact.sha256)
        return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError("Parent subject SHA-256 ".concat(parent.subject.digest.sha256, " differs from analysis artifact SHA-256 ").concat(projected.value.artifact.sha256, ".")));
    return (0, result_js_1.ok)(createAnalysisViewEvidence(input, parent, projected.value));
};
exports.inspectAnalysisViewValidated = inspectAnalysisViewValidated;
/** Fail before analysis when selected delivery cannot keep its complete source. */
var requireAnalysisViewRetention = function (operation, retention) {
    if (retention.recordEvidence === undefined ||
        retention.evidenceById === undefined)
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCapabilityUnavailableError(InvestigationProviders_js_1.ANALYSIS_VIEW_PROVIDER.id, operation, "summary detail requires a server session that retains Evidence for later views", {
            userMessage: "This server does not retain Evidence. Select detail complete to receive the complete analysis inline.",
        }));
    return (0, result_js_1.ok)({
        evidenceById: retention.evidenceById,
        recordEvidence: retention.recordEvidence,
    });
};
exports.requireAnalysisViewRetention = requireAnalysisViewRetention;
/**
 * Retain complete analysis Evidence in the session, then project its summary
 * view from the retained record. Callers page or select the rest through
 * inspect_analysis_view with the view's parent Evidence ID.
 */
var summarizeRetainedAnalysis = function (evidence, retention) {
    var ready = (0, exports.requireAnalysisViewRetention)(evidence.operation, retention);
    if (!ready.ok)
        return ready;
    var recorded = ready.value.recordEvidence(evidence);
    if (!recorded.ok)
        return recorded;
    return (0, exports.inspectAnalysisViewValidated)({
        source: { kind: "retained-evidence", evidence_id: evidence.evidence_id },
        view: { kind: "summary" },
    }, ready.value.evidenceById);
};
exports.summarizeRetainedAnalysis = summarizeRetainedAnalysis;
var resolveAnalysisViewSource = function (source, lookup) {
    if (source.kind === "retained-evidence")
        return (0, EvidenceInputResolver_js_1.resolveEvidenceInput)(source, lookup);
    try {
        return (0, result_js_1.ok)((0, evidence_js_1.parseEvidence)(source.evidence));
    }
    catch (cause) {
        if (cause instanceof zod_1.z.ZodError)
            return (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(analysisViewErrors_js_1.INSPECT_ANALYSIS_VIEW_OPERATION, cause.issues.map(function (issue) { return (__assign(__assign({}, issue), { path: __spreadArray(["source", "evidence"], issue.path, true) })); }), { source: source }, { cause: cause }));
        if (cause instanceof TypeError)
            return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceIntegrityError(cause.message, cause.message.length > 0 ? { userMessage: cause.message } : undefined));
        throw cause;
    }
};
var createAnalysisViewEvidence = function (input, parent, result) {
    var target = parent.subject === null
        ? undefined
        : __assign({ path: parent.subject.local_path, sha256: parent.subject.digest.sha256, format: parent.subject.format }, (parent.subject.architecture === null
            ? {}
            : { architecture: parent.subject.architecture }));
    return (0, evidence_js_1.createEvidence)(target, InvestigationProviders_js_1.ANALYSIS_VIEW_PROVIDER, __assign(__assign({ predicateType: "rea.analysis-view", operation: analysisViewErrors_js_1.INSPECT_ANALYSIS_VIEW_OPERATION, parameters: {
            parent_evidence_id: parent.evidence_id,
            view: jsonValue_js_1.jsonValueSchema.parse(input.view),
        }, result: jsonValue_js_1.jsonValueSchema.parse(result), rawResult: null, confidence: 
        // Paging follows the full grouping, so any templated group makes every page inferred.
        result.kind === "api-surface" && result.templated_groups > 0
            ? "inferred"
            : "derived", authority: parent.authority, limitations: result.limitations }, (result.kind === "native" && parent.relationship_coverage !== null
        ? { relationshipCoverage: parent.relationship_coverage }
        : {})), { locations: __spreadArray(__spreadArray([], (result.artifact.path.length > 0
            ? [{ kind: "artifact-path", path: result.artifact.path }]
            : []), true), (result.kind === "native" &&
            result.procedure_address !== null &&
            result.procedure_address.length > 0
            ? [{ kind: "address", address: result.procedure_address }]
            : []), true), evidenceLinks: [parent.evidence_id] }));
};
