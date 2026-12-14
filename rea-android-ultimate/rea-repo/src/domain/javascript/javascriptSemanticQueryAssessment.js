"use strict";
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
exports.assessJavaScriptSemanticQuery = void 0;
var canonicalOrdering_js_1 = require("../canonicalOrdering.js");
/** Classify a complete semantic traversal without promoting unknowns to absence. */
var assessJavaScriptSemanticQuery = function (input) { return ({
    status: queryStatus(input),
    coverage: queryCoverage(input),
    limitations: queryLimitations(input),
}); };
exports.assessJavaScriptSemanticQuery = assessJavaScriptSemanticQuery;
var queryCoverage = function (input) { return ({
    status: input.graph.coverage.status === "unavailable"
        ? "unavailable"
        : input.unknowns.length > 0 ||
            input.candidateRelations > 0 ||
            input.graph.coverage.status !== "complete" ||
            input.graph.coverage.truncated
            ? "partial"
            : "complete",
}); };
var queryStatus = function (input) {
    if (input.graph.coverage.status === "unavailable")
        return "unsupported";
    if (input.candidateRelations > 0)
        return "ambiguous";
    if (input.totalSeeds === 0 ||
        (input.hasExpectation && input.expectedMatches === 0))
        return input.unknowns.length > 0 ||
            input.graph.coverage.status !== "complete" ||
            input.graph.coverage.truncated
            ? "partial"
            : "no-match";
    return input.totalSeeds > 1 ? "ambiguous" : "found";
};
var queryLimitations = function (input) {
    return (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray(__spreadArray([
        "Semantic graph reachability is a static inference and does not prove runtime execution."
    ], input.graph.limitations, true), (input.unknowns.length === 0
        ? []
        : [
            "Relevant dynamic, unsupported, incomplete, or ambiguous semantics remain unknown.",
        ]), true), (input.candidateRelations === 0
        ? []
        : [
            "Candidate relations remain ambiguous and do not establish a resolved semantic path.",
        ]), true));
};
