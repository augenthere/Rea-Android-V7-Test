"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.workflowInputError = exports.requestInputError = void 0;
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var inputIssueProjection_js_1 = require("../domain/inputIssueProjection.js");
/** Project schema issues of the raw request onto their request paths. */
var requestInputError = function (operation, cause, input) {
    return (0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(operation, cause.issues, input, { cause: cause });
};
exports.requestInputError = requestInputError;
/**
 * Keep the failed constraint when a parsed request is rejected later. Nested
 * values such as Evidence results are parsed on their own, so their issue
 * paths are relative to that value and are reported in the message, not as
 * request paths.
 */
var workflowInputError = function (operation, cause) {
    return new analysisErrorCore_js_1.AnalysisInputError(operation, { cause: cause }, cause instanceof zod_1.z.ZodError
        ? cause.issues.map(function (issue) { return ({
            path: [],
            reason: "invalid_value",
            message: "A nested value failed validation at ".concat(issue.path.length === 0 ? "its root" : issue.path.map(String).join("."), ": ").concat(issue.message),
        }); })
        : [{ path: [], reason: "invalid_value", message: cause.message }]);
};
exports.workflowInputError = workflowInputError;
