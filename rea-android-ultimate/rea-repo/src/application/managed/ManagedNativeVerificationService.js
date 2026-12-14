"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyManagedNativeBoundariesEvidence = void 0;
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var evidence_js_1 = require("../../domain/evidence.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var managedNativeVerificationSchemas_js_1 = require("../../domain/managed/managedNativeVerificationSchemas.js");
var result_js_1 = require("../../domain/result.js");
var InvestigationProviders_js_1 = require("../InvestigationProviders.js");
var workflowInputError_js_1 = require("../workflowInputError.js");
var managedNativeVerification_js_1 = require("../../domain/managed/managedNativeVerification.js");
var OPERATION = "verify_managed_native_boundaries";
/** Verify managed/native boundary declarations against native Evidence. */
var verifyManagedNativeBoundariesEvidence = function (rawInput) {
    var parsed = managedNativeVerificationSchemas_js_1.managedNativeVerificationInputSchema.safeParse(rawInput);
    if (!parsed.success)
        return (0, result_js_1.err)((0, workflowInputError_js_1.requestInputError)(OPERATION, parsed.error, rawInput));
    try {
        var result = (0, managedNativeVerification_js_1.verifyManagedNativeBoundaries)(parsed.data);
        return (0, result_js_1.ok)(createManagedNativeVerificationEvidence(parsed.data, result));
    }
    catch (cause) {
        return (0, result_js_1.err)(cause instanceof TypeError || cause instanceof zod_1.z.ZodError
            ? (0, workflowInputError_js_1.workflowInputError)(OPERATION, cause)
            : new analysisErrorCore_js_1.AnalysisProtocolError("Managed/native verification produced an invalid result", { cause: cause }));
    }
};
exports.verifyManagedNativeBoundariesEvidence = verifyManagedNativeBoundariesEvidence;
var createManagedNativeVerificationEvidence = function (input, result) {
    return (0, evidence_js_1.createEvidence)(undefined, InvestigationProviders_js_1.MANAGED_WORKFLOW_PROVIDER, {
        predicateType: "rea.managed-native-verification",
        operation: OPERATION,
        parameters: {
            managed_boundaries_evidence_id: input.managed_boundaries.evidence_id,
            native_evidence_ids: jsonValue_js_1.jsonValueSchema.parse(input.native_observations.map(function (_a) {
                var id = _a.evidence_id;
                return id;
            })),
        },
        result: jsonValue_js_1.jsonValueSchema.parse(result),
        rawResult: null,
        confidence: "inferred",
        authority: "analyst-inference",
        environment: null,
        limitations: result.limitations,
        evidenceLinks: result.evidence_links,
    });
};
