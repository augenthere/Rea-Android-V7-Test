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
exports.projectManagedApplicationGraphEvidence = void 0;
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var evidence_js_1 = require("../../domain/evidence.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var managedApplicationGraph_js_1 = require("../../domain/managed/managedApplicationGraph.js");
var result_js_1 = require("../../domain/result.js");
var InvestigationProviders_js_1 = require("../InvestigationProviders.js");
var workflowInputError_js_1 = require("../workflowInputError.js");
var OPERATION = "project_managed_application_graph";
/** Project authenticated managed Evidence into a provider-neutral graph. */
var projectManagedApplicationGraphEvidence = function (rawInput) {
    var parsed = managedApplicationGraph_js_1.projectManagedApplicationGraphInputSchema.safeParse(rawInput);
    if (!parsed.success)
        return (0, result_js_1.err)((0, workflowInputError_js_1.requestInputError)(OPERATION, parsed.error, rawInput));
    try {
        var result = (0, managedApplicationGraph_js_1.projectManagedApplicationGraph)(parsed.data);
        return (0, result_js_1.ok)(createManagedApplicationGraphEvidence(parsed.data, result));
    }
    catch (cause) {
        return (0, result_js_1.err)(cause instanceof TypeError || cause instanceof zod_1.z.ZodError
            ? (0, workflowInputError_js_1.workflowInputError)(OPERATION, cause)
            : new analysisErrorCore_js_1.AnalysisProtocolError("Managed application graph projection produced an invalid result", { cause: cause }));
    }
};
exports.projectManagedApplicationGraphEvidence = projectManagedApplicationGraphEvidence;
var createManagedApplicationGraphEvidence = function (input, result) {
    var _a, _b, _c, _d, _e, _f;
    return (0, evidence_js_1.createEvidence)(subjectTarget(input), InvestigationProviders_js_1.MANAGED_WORKFLOW_PROVIDER, {
        predicateType: "rea.managed-application-graph",
        operation: OPERATION,
        parameters: {
            managed_artifact_evidence_id: (_b = (_a = input.managed_artifact) === null || _a === void 0 ? void 0 : _a.evidence_id) !== null && _b !== void 0 ? _b : null,
            managed_members_evidence_id: (_d = (_c = input.managed_members) === null || _c === void 0 ? void 0 : _c.evidence_id) !== null && _d !== void 0 ? _d : null,
            managed_native_boundaries_evidence_id: (_f = (_e = input.managed_native_boundaries) === null || _e === void 0 ? void 0 : _e.evidence_id) !== null && _f !== void 0 ? _f : null,
        },
        result: jsonValue_js_1.jsonValueSchema.parse(managedApplicationGraph_js_1.managedApplicationGraphResultSchema.parse(result)),
        rawResult: null,
        confidence: "inferred",
        authority: "analyst-inference",
        environment: null,
        limitations: result.limitations,
        evidenceLinks: result.evidence_links,
    });
};
var subjectTarget = function (input) {
    var _a, _b, _c, _d, _e;
    var subject = (_d = (_b = (_a = input.managed_artifact) === null || _a === void 0 ? void 0 : _a.subject) !== null && _b !== void 0 ? _b : (_c = input.managed_members) === null || _c === void 0 ? void 0 : _c.subject) !== null && _d !== void 0 ? _d : (_e = input.managed_native_boundaries) === null || _e === void 0 ? void 0 : _e.subject;
    if (subject === undefined || subject === null || subject.format !== "pe")
        return undefined;
    return __assign({ path: subject.local_path, sha256: subject.digest.sha256, format: "pe" }, (subject.architecture === null
        ? {}
        : { architecture: subject.architecture }));
};
