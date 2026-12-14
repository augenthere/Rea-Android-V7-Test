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
exports.traceJavaScriptSemanticsEvidenceValidated = void 0;
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var JavaScriptApplicationEvidenceGraph_js_1 = require("./JavaScriptApplicationEvidenceGraph.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var javascriptSemanticQuery_js_1 = require("../../domain/javascript/javascriptSemanticQuery.js");
var javascriptSemanticTraceSchemas_js_1 = require("../../domain/javascript/javascriptSemanticTraceSchemas.js");
var result_js_1 = require("../../domain/result.js");
var JavaScriptApplicationWorkflowEvidence_js_1 = require("./JavaScriptApplicationWorkflowEvidence.js");
var OPERATION = "trace_javascript_semantics";
/** Trace semantic relations from input already parsed by a trusted adapter. */
var traceJavaScriptSemanticsEvidenceValidated = function (input) {
    var sourceResult = (0, JavaScriptApplicationEvidenceGraph_js_1.parseApplicationGraphEvidence)(input.application, [
        "application",
    ]);
    if (!sourceResult.ok)
        return (0, result_js_1.err)((0, JavaScriptApplicationEvidenceGraph_js_1.applicationGraphEvidenceInputError)(OPERATION, sourceResult.error));
    var source = sourceResult.value;
    if (source.semanticGraph === null)
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisInputError(OPERATION, undefined, [
            {
                path: ["application"],
                reason: "invalid_value",
                expected: "inline Evidence from analyze_javascript_application with a semantic graph",
            },
        ]));
    try {
        var query = (0, javascriptSemanticQuery_js_1.queryJavaScriptSemanticGraph)(source.semanticGraph, input.query);
        var result = javascriptSemanticTraceSchemas_js_1.javaScriptSemanticTraceResultSchema.parse(__assign(__assign({}, query), { source_evidence_id: source.evidence.evidence_id, evidence_links: [source.evidence.evidence_id] }));
        return (0, result_js_1.ok)((0, JavaScriptApplicationWorkflowEvidence_js_1.createJavaScriptSemanticTraceEvidence)({
            application_evidence_id: source.evidence.evidence_id,
            query: jsonValue_js_1.jsonValueSchema.parse(input.query),
        }, result));
    }
    catch (cause) {
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisProtocolError("JavaScript semantic trace failed", { cause: cause }));
    }
};
exports.traceJavaScriptSemanticsEvidenceValidated = traceJavaScriptSemanticsEvidenceValidated;
