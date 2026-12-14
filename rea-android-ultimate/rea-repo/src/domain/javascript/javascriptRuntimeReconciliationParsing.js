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
exports.parseStaticLayers = void 0;
var canonicalDigest_js_1 = require("../canonicalDigest.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var evidence_js_1 = require("../evidence.js");
var javascriptApplicationAnalysis_js_1 = require("./javascriptApplicationAnalysis.js");
var javascriptRuntimeReconciliationInputValidation_js_1 = require("./javascriptRuntimeReconciliationInputValidation.js");
/** Parse and semantically bind every static analysis Evidence layer. */
var parseStaticLayers = function (layers, path) {
    if (path === void 0) { path = ["static_layers"]; }
    return layers
        .map(function (layer, index) {
        return parseStaticLayer(layer, __spreadArray(__spreadArray([], path, true), [index, "analysis"], false));
    })
        .sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.layerId, right.layerId);
    });
};
exports.parseStaticLayers = parseStaticLayers;
var parseStaticLayer = function (layer, evidencePath) {
    var evidence = (0, javascriptRuntimeReconciliationInputValidation_js_1.parseAtPath)(evidence_js_1.parseEvidence, layer.analysis, evidencePath);
    var result = (0, javascriptRuntimeReconciliationInputValidation_js_1.parseAtPath)(function (value) { return javascriptApplicationAnalysis_js_1.javascriptApplicationAnalysisResultSchema.parse(value); }, evidence.normalized_result, __spreadArray(__spreadArray([], evidencePath, true), ["normalized_result"], false));
    (0, javascriptRuntimeReconciliationInputValidation_js_1.assertEvidenceIdentity)(evidence, {
        operation: "analyze_javascript_application",
        predicate: "rea.javascript-application-analysis",
        providerId: "rea-javascript-application",
        providerName: "REA JavaScript application analyzer",
        providerVersion: "1",
        authority: "shipped-artifact",
        confidence: "derived",
    }, evidencePath);
    if (evidence.subject === null ||
        evidence.subject.digest.sha256 !== result.root_artifact_sha256 ||
        evidence.subject.format !== result.format ||
        evidence.subject.local_path !== result.input_path)
        throw (0, javascriptRuntimeReconciliationInputValidation_js_1.invalidInput)(__spreadArray(__spreadArray([], evidencePath, true), ["subject"], false), "JavaScript application Evidence subject disagrees with its result");
    return {
        layerId: "jrl_".concat((0, canonicalDigest_js_1.digestCanonicalValue)({
            role: layer.role,
            evidence_id: evidence.evidence_id,
            runtime_mappings: layer.runtime_mappings,
        }, "Runtime reconciliation")),
        role: layer.role,
        evidence: evidence,
        result: result,
        graph: result.graph,
        runtimeMappings: layer.runtime_mappings,
    };
};
