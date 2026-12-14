"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildReconstructionObligationLedgerEvidenceValidated = exports.resolveReconstructionObligationLedgerRequest = void 0;
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var evidenceBundle_js_1 = require("../domain/evidenceBundle.js");
var evidence_js_1 = require("../domain/evidence.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var reconstructionObligationLedgerSchemas_js_1 = require("../domain/reconstructionObligationLedgerSchemas.js");
var result_js_1 = require("../domain/result.js");
var workflowInputError_js_1 = require("./workflowInputError.js");
var InvestigationProviders_js_1 = require("./InvestigationProviders.js");
var ReconstructionObligationCandidates_js_1 = require("./ReconstructionObligationCandidates.js");
var ReconstructionObligationLedgerEvaluation_js_1 = require("./ReconstructionObligationLedgerEvaluation.js");
var OPERATION = "build_reconstruction_obligation_ledger";
/** Parse one portable ledger request for both CLI and MCP adapters. */
var resolveReconstructionObligationLedgerRequest = function (input) {
    var parsed = reconstructionObligationLedgerSchemas_js_1.reconstructionObligationLedgerInputSchema.safeParse(input);
    return parsed.success
        ? (0, result_js_1.ok)(parsed.data)
        : (0, result_js_1.err)((0, workflowInputError_js_1.requestInputError)(OPERATION, parsed.error, input));
};
exports.resolveReconstructionObligationLedgerRequest = resolveReconstructionObligationLedgerRequest;
/** Build the complete deterministic ledger and wrap it in portable Evidence. */
var buildReconstructionObligationLedgerEvidenceValidated = function (input) {
    try {
        var generated = (0, ReconstructionObligationCandidates_js_1.deriveReconstructionObligationCandidates)(input.evidence_bundle, input.reviewed_obligations);
        var ledger = (0, ReconstructionObligationLedgerEvaluation_js_1.evaluateReconstructionObligationLedger)({
            candidates: generated.candidates,
            bundle: input.evidence_bundle,
            manifest: input.manifest,
            generationLimitations: generated.limitations,
        });
        return (0, result_js_1.ok)(createLedgerEvidence(input, ledger));
    }
    catch (cause) {
        if (cause instanceof evidenceBundle_js_1.NonCanonicalEvidenceBundleError ||
            cause instanceof evidenceBundle_js_1.DuplicateEvidenceRecordError ||
            cause instanceof ReconstructionObligationCandidates_js_1.MissingReviewEvidenceError)
            return (0, result_js_1.err)((0, workflowInputError_js_1.workflowInputError)(OPERATION, cause));
        if (cause instanceof zod_1.z.ZodError)
            return (0, result_js_1.err)((0, workflowInputError_js_1.workflowInputError)(OPERATION, cause));
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisProtocolError("Reconstruction obligation ledger generation failed", { cause: cause }));
    }
};
exports.buildReconstructionObligationLedgerEvidenceValidated = buildReconstructionObligationLedgerEvidenceValidated;
var createLedgerEvidence = function (input, ledger) {
    var completeLedger = reconstructionObligationLedgerSchemas_js_1.reconstructionObligationLedgerSchema.parse(ledger);
    return (0, evidence_js_1.createEvidence)(undefined, InvestigationProviders_js_1.JAVASCRIPT_APPLICATION_WORKFLOW_PROVIDER, {
        predicateType: "rea.reconstruction-obligation-ledger",
        operation: OPERATION,
        parameters: jsonValue_js_1.jsonObjectSchema.parse({
            ledger_id: completeLedger.ledger_id,
            closure_digest: completeLedger.closure_digest,
        }),
        result: jsonValue_js_1.jsonValueSchema.parse(completeLedger),
        rawResult: null,
        confidence: "inferred",
        authority: "analyst-inference",
        environment: null,
        limitations: completeLedger.limitations,
        evidenceLinks: completeLedger.evidence_links,
    });
};
