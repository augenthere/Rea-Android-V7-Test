"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createJavaScriptRuntimeReconciliationEvidence = void 0;
var evidence_js_1 = require("../../domain/evidence.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var InvestigationProviders_js_1 = require("../InvestigationProviders.js");
/** Create derived Evidence for one exact set of static/runtime inputs. */
var createJavaScriptRuntimeReconciliationEvidence = function (input, result) {
    return (0, evidence_js_1.createEvidence)(undefined, InvestigationProviders_js_1.JAVASCRIPT_RUNTIME_RECONCILIATION_PROVIDER, {
        predicateType: "rea.javascript-runtime-reconciliation",
        operation: "reconcile_javascript_runtime",
        parameters: parameters(input),
        result: jsonValue_js_1.jsonValueSchema.parse(result),
        rawResult: null,
        confidence: "inferred",
        authority: "analyst-inference",
        environment: null,
        limitations: result.limitations,
        evidenceLinks: result.evidence_links,
    });
};
exports.createJavaScriptRuntimeReconciliationEvidence = createJavaScriptRuntimeReconciliationEvidence;
var parameters = function (input) { return ({
    static_layers: input.static_layers.map(function (layer) { return ({
        role: layer.role,
        evidence_id: layer.analysis.evidence_id,
        runtime_mappings: layer.runtime_mappings,
    }); }),
    runtime_evidence_ids: input.runtime_observations.map(function (_a) {
        var id = _a.evidence_id;
        return id;
    }),
}); };
