"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.importManagedReconstructionEvidenceValidated = exports.importManagedReconstructionEvidence = void 0;
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var evidence_js_1 = require("../../domain/evidence.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var managedReconstruction_js_1 = require("../../domain/managed/managedReconstruction.js");
var result_js_1 = require("../../domain/result.js");
var InvestigationProviders_js_1 = require("../InvestigationProviders.js");
var workflowInputError_js_1 = require("../workflowInputError.js");
var OPERATION = "import_managed_reconstruction";
/** Authenticate and import managed decompiler reconstruction as Evidence. */
var importManagedReconstructionEvidence = function (rawInput) {
    var parsed = managedReconstruction_js_1.managedReconstructionImportInputSchema.safeParse(rawInput);
    if (!parsed.success)
        return (0, result_js_1.err)((0, workflowInputError_js_1.requestInputError)(OPERATION, parsed.error, rawInput));
    return (0, exports.importManagedReconstructionEvidenceValidated)(parsed.data);
};
exports.importManagedReconstructionEvidence = importManagedReconstructionEvidence;
/** Import reconstruction from input parsed by a trusted adapter. */
var importManagedReconstructionEvidenceValidated = function (input) {
    try {
        var result = (0, managedReconstruction_js_1.importManagedReconstruction)(input);
        return (0, result_js_1.ok)(createManagedReconstructionEvidence(input, result));
    }
    catch (cause) {
        return (0, result_js_1.err)(cause instanceof TypeError || cause instanceof zod_1.z.ZodError
            ? (0, workflowInputError_js_1.workflowInputError)(OPERATION, cause)
            : new analysisErrorCore_js_1.AnalysisProtocolError("Managed reconstruction import produced an invalid result", { cause: cause }));
    }
};
exports.importManagedReconstructionEvidenceValidated = importManagedReconstructionEvidenceValidated;
var createManagedReconstructionEvidence = function (input, result) {
    return (0, evidence_js_1.createEvidence)({
        path: result.static_observation.artifact_path,
        sha256: result.static_observation.artifact_sha256,
        format: "pe",
    }, InvestigationProviders_js_1.MANAGED_WORKFLOW_PROVIDER, {
        predicateType: "rea.managed-reconstruction-import",
        operation: OPERATION,
        parameters: {
            static_members_evidence_id: input.static_members.evidence_id,
            decompiler: jsonValue_js_1.jsonValueSchema.parse(result.decompiler),
            method_locks: jsonValue_js_1.jsonValueSchema.parse(input.methods.map(function (_a) {
                var token = _a.token, signature_sha256 = _a.signature_sha256, normalized_il_sha256 = _a.normalized_il_sha256;
                return ({
                    token: token,
                    signature_sha256: signature_sha256,
                    normalized_il_sha256: normalized_il_sha256,
                });
            })),
            notes: jsonValue_js_1.jsonValueSchema.parse(input.notes),
        },
        result: jsonValue_js_1.jsonValueSchema.parse(result),
        rawResult: null,
        confidence: "inferred",
        authority: "analyst-inference",
        environment: null,
        limitations: result.limitations,
        locations: [
            {
                kind: "artifact-path",
                path: result.static_observation.artifact_path,
            },
        ],
        evidenceLinks: result.evidence_links,
    });
};
