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
exports.reconcileJavaScriptRuntimeEvidenceValidated = exports.reconcileJavaScriptRuntimeEvidence = void 0;
var node_path_1 = require("node:path");
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var inputIssueProjection_js_1 = require("../../domain/inputIssueProjection.js");
var javascriptRuntimeReconciliation_js_1 = require("../../domain/javascript/javascriptRuntimeReconciliation.js");
var javascriptRuntimeReconciliationSchemas_js_1 = require("../../domain/javascript/javascriptRuntimeReconciliationSchemas.js");
var result_js_1 = require("../../domain/result.js");
var JavaScriptRuntimeReconciliationEvidence_js_1 = require("./JavaScriptRuntimeReconciliationEvidence.js");
var OPERATION = "reconcile_javascript_runtime";
/** Derive a combined JAG from verified static and passive-runtime Evidence. */
var reconcileJavaScriptRuntimeEvidence = function (rawInput) {
    var parsed = javascriptRuntimeReconciliationSchemas_js_1.reconcileJavaScriptRuntimeInputSchema.safeParse(rawInput);
    if (!parsed.success)
        return (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(OPERATION, parsed.error.issues, rawInput));
    return (0, exports.reconcileJavaScriptRuntimeEvidenceValidated)(parsed.data);
};
exports.reconcileJavaScriptRuntimeEvidence = reconcileJavaScriptRuntimeEvidence;
/** Reconcile input already parsed by a trusted adapter boundary. */
var reconcileJavaScriptRuntimeEvidenceValidated = function (parsedInput) {
    var parsed;
    try {
        parsed = (0, javascriptRuntimeReconciliation_js_1.parseRuntimeReconciliationInput)(normalizeRuntimeMappingRoots(parsedInput));
    }
    catch (cause) {
        if (cause instanceof zod_1.z.ZodError)
            return (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(OPERATION, cause.issues, parsedInput));
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisProtocolError("JavaScript runtime reconciliation input parsing failed", { cause: cause }));
    }
    try {
        var result = (0, javascriptRuntimeReconciliation_js_1.reconcileJavaScriptRuntime)(parsed);
        return (0, result_js_1.ok)((0, JavaScriptRuntimeReconciliationEvidence_js_1.createJavaScriptRuntimeReconciliationEvidence)(parsed.input, result));
    }
    catch (cause) {
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisProtocolError("JavaScript runtime reconciliation produced an invalid result", { cause: cause }));
    }
};
exports.reconcileJavaScriptRuntimeEvidenceValidated = reconcileJavaScriptRuntimeEvidenceValidated;
var normalizeRuntimeMappingRoots = function (input) { return (__assign(__assign({}, input), { static_layers: input.static_layers.map(function (layer) { return (__assign(__assign({}, layer), { runtime_mappings: layer.runtime_mappings.map(function (mapping) {
            return mapping.kind === "file-root"
                ? __assign(__assign({}, mapping), { root: isPortableAbsolutePath(mapping.root)
                        ? mapping.root
                        : (0, node_path_1.resolve)(mapping.root) }) : mapping;
        }) })); }) })); };
var isPortableAbsolutePath = function (path) {
    return path.startsWith("/") ||
        /^[a-z]:[\\/]/iu.test(path) ||
        /^(?:\\\\|\/\/)[^\\/]+[\\/][^\\/]+(?:[\\/]|$)/u.test(path);
};
