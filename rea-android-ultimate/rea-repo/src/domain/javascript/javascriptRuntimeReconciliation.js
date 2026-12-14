"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reconcileJavaScriptRuntime = exports.parseRuntimeReconciliationInput = void 0;
var javascriptRuntimeLoadState_js_1 = require("./javascriptRuntimeLoadState.js");
var javascriptRuntimeReconciliationGraph_js_1 = require("./javascriptRuntimeReconciliationGraph.js");
var javascriptRuntimeReconciliationMatching_js_1 = require("./javascriptRuntimeReconciliationMatching.js");
var javascriptRuntimeReconciliationParsing_js_1 = require("./javascriptRuntimeReconciliationParsing.js");
var javascriptRuntimeReconciliationCaptureParsing_js_1 = require("./javascriptRuntimeReconciliationCaptureParsing.js");
var javascriptRuntimeReconciliationResult_js_1 = require("./javascriptRuntimeReconciliationResult.js");
var javascriptRuntimeReconciliationRuntime_js_1 = require("./javascriptRuntimeReconciliationRuntime.js");
var javascriptRuntimeStaticCandidates_js_1 = require("./javascriptRuntimeStaticCandidates.js");
/** Parse caller Evidence once into the owner consumed by reconciliation. */
var parseRuntimeReconciliationInput = function (input) { return ({
    input: input,
    layers: (0, javascriptRuntimeReconciliationParsing_js_1.parseStaticLayers)(input.static_layers, ["static_layers"]),
    captures: (0, javascriptRuntimeReconciliationCaptureParsing_js_1.parseRuntimeCaptures)(input.runtime_observations, [
        "runtime_observations",
    ]),
}); };
exports.parseRuntimeReconciliationInput = parseRuntimeReconciliationInput;
/** Reconcile static JAG layers with authorized passive CDP Evidence. */
var reconcileJavaScriptRuntime = function (parsed) {
    var layers = parsed.layers, captures = parsed.captures;
    var runtime = (0, javascriptRuntimeReconciliationRuntime_js_1.projectRuntimeCaptures)(captures);
    var candidates = (0, javascriptRuntimeStaticCandidates_js_1.collectStaticRuntimeCandidates)(layers);
    var matching = (0, javascriptRuntimeReconciliationMatching_js_1.reconcileRuntimeEntities)({
        entities: runtime.entities,
        candidates: candidates,
        layers: layers,
    });
    var loadStates = (0, javascriptRuntimeLoadState_js_1.classifyStaticLoadStates)(layers, runtime.entities, matching.items, {
        reconciliationComplete: runtime.omittedEntities === 0 && matching.omittedItems === 0,
    });
    var graph = (0, javascriptRuntimeReconciliationGraph_js_1.buildReconciledApplicationGraph)({
        layers: layers,
        captures: captures,
        runtime: runtime,
        reconciliationEdges: matching.edges,
        omittedReconciliationItems: matching.omittedItems,
    });
    return (0, javascriptRuntimeReconciliationResult_js_1.createJavaScriptRuntimeReconciliationResult)({
        layers: layers,
        captures: captures,
        runtime: runtime,
        matching: matching,
        loadStates: loadStates,
        graph: graph.graph,
        omittedGraphItems: graph.omittedGraphItems,
    });
};
exports.reconcileJavaScriptRuntime = reconcileJavaScriptRuntime;
