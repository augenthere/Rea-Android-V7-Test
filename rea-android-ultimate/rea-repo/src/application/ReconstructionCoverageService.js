"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.evaluateReconstructionCoverage = void 0;
var zod_1 = require("zod");
var reconstructionCoverageInput_js_1 = require("../domain/reconstructionCoverageInput.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var reconstructionCoverage_js_1 = require("../domain/reconstructionCoverage.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var result_js_1 = require("../domain/result.js");
var workflowInputError_js_1 = require("./workflowInputError.js");
var OPERATION = "evaluate_reconstruction_coverage";
/** Evaluate inline reconstruction coverage against a named boundary. */
var evaluateReconstructionCoverage = function (rawInput, nowEpochMs) {
    if (nowEpochMs === void 0) { nowEpochMs = Date.now(); }
    var parsed = reconstructionCoverageInput_js_1.reconstructionCoverageEvaluationInputSchema.safeParse(rawInput);
    if (!parsed.success)
        return (0, result_js_1.err)((0, workflowInputError_js_1.requestInputError)(OPERATION, parsed.error, rawInput));
    try {
        return (0, result_js_1.ok)(jsonValue_js_1.jsonValueSchema.parse((0, reconstructionCoverage_js_1.evaluateReconstructionClosure)(parsed.data.coverage, parsed.data.boundary_id, nowEpochMs)));
    }
    catch (cause) {
        return (0, result_js_1.err)(cause instanceof TypeError || cause instanceof zod_1.z.ZodError
            ? (0, workflowInputError_js_1.workflowInputError)(OPERATION, cause)
            : new analysisErrorCore_js_1.AnalysisInputError(OPERATION, { cause: cause }));
    }
};
exports.evaluateReconstructionCoverage = evaluateReconstructionCoverage;
