"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.summarizeFactualCorrectness = exports.agentEvaluationPassed = void 0;
/** Require configured facts to pass while preserving workflow and execution gates. */
var agentEvaluationPassed = function (result) {
    return result.exitCode === 0 &&
        (result.expectedFirstTool === null
            ? !result.naturalUse
            : result.naturalUse) &&
        result.correctFirstTool &&
        result.repeatedCallCount === 0 &&
        result.inputValidationFailureCount === 0 &&
        result.requiredToolSubsequenceMet &&
        result.inputTokens > 0 &&
        (result.expectedFirstTool === null
            ? result.targetClarificationPassed === true
            : result.factualCorrectness === "passed" ||
                (result.factualCorrectness === "not_assessed" &&
                    result.answerHeuristicsMet &&
                    result.epistemicCuePresent));
};
exports.agentEvaluationPassed = agentEvaluationPassed;
/** Keep assessed fixture outcomes and scenarios without truth oracles distinct. */
var summarizeFactualCorrectness = function (results) {
    var passed = results.filter(function (_a) {
        var factualCorrectness = _a.factualCorrectness;
        return factualCorrectness === "passed";
    }).length;
    var failed = results.filter(function (_a) {
        var factualCorrectness = _a.factualCorrectness;
        return factualCorrectness === "failed";
    }).length;
    var status = failed > 0 ? "failed" : passed > 0 ? "passed" : "not_assessed";
    return {
        status: status,
        scope: "configured_fixture_claims",
        counts: {
            assessed: passed + failed,
            passed: passed,
            failed: failed,
            notAssessed: results.length - passed - failed,
        },
    };
};
exports.summarizeFactualCorrectness = summarizeFactualCorrectness;
