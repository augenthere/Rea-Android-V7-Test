"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.projectSemanticFunctionFingerprints = void 0;
var javascriptSemanticGraph_js_1 = require("../../domain/javascript/javascriptSemanticGraph.js");
var JavaScriptSemanticGraphEvidence_js_1 = require("./JavaScriptSemanticGraphEvidence.js");
/** Bind domain fingerprint components to exact semantic function nodes. */
var projectSemanticFunctionFingerprints = function (file, ir, callableNodes, evidenceContexts) {
    return ir.functionFingerprints.flatMap(function (fingerprint) {
        var callable = callableNodes.get(fingerprint.callableId);
        if (callable === undefined)
            return [];
        return [
            (0, javascriptSemanticGraph_js_1.createJavaScriptSemanticFingerprint)({
                function_node_id: callable.node_id,
                algorithm: "rea.javascript-semantic-function",
                status: fingerprint.status,
                components: {
                    parameter_arity: fingerprint.components.parameterArity,
                    normalized_ast_sha256: fingerprint.components.normalizedAstSha256,
                    control_flow_sha256: fingerprint.components.controlFlowSha256,
                    relation_shape_sha256: fingerprint.components.relationShapeSha256,
                    literal_set_sha256: fingerprint.components.literalSetSha256,
                    effects: fingerprint.components.effects,
                },
                limitations: fingerprint.limitations,
                evidence: (0, JavaScriptSemanticGraphEvidence_js_1.observedSemanticEvidence)(file, callable.identity.source_range),
            }, evidenceContexts),
        ];
    });
};
exports.projectSemanticFunctionFingerprints = projectSemanticFunctionFingerprints;
