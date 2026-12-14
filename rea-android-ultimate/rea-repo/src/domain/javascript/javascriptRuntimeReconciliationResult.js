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
exports.createJavaScriptRuntimeReconciliationResult = void 0;
var canonicalDigest_js_1 = require("../canonicalDigest.js");
var canonicalOrdering_js_1 = require("../canonicalOrdering.js");
var javascriptRuntimeReconciliationSchemas_js_1 = require("./javascriptRuntimeReconciliationSchemas.js");
/** Build and verify the deterministic caller-visible reconciliation result. */
var createJavaScriptRuntimeReconciliationResult = function (input) {
    var completion = completionFlags(input);
    var semantic = {
        static_layers: staticLayerSummaries(input.layers),
        runtime_captures: captureSummaries(input.captures, input.runtime),
        graph: input.graph,
        summary: reconciliationSummary(input),
        reconciliations: input.matching.items,
        static_load_states: input.loadStates.states,
        source_map_authority: sourceMapAuthority(input),
        coverage: reconciliationCoverage(input, completion),
        evidence_links: (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray([], input.layers.map(function (_a) {
            var evidence = _a.evidence;
            return evidence.evidence_id;
        }), true), input.captures.map(function (_a) {
            var evidence = _a.evidence;
            return evidence.evidence_id;
        }), true)),
        limitations: reconciliationLimitations(completion),
    };
    return javascriptRuntimeReconciliationSchemas_js_1.javascriptRuntimeReconciliationResultSchema.parse(__assign({ reconciliation_id: "jrr_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(semantic, "Runtime reconciliation")) }, semantic));
};
exports.createJavaScriptRuntimeReconciliationResult = createJavaScriptRuntimeReconciliationResult;
var staticLayerSummaries = function (layers) {
    return layers.map(function (layer) { return ({
        layer_id: layer.layerId,
        role: layer.role,
        evidence_id: layer.evidence.evidence_id,
        graph_id: layer.graph.graph_id,
        root_artifact_sha256: layer.result.root_artifact_sha256,
        input_path: layer.result.input_path,
        format: layer.result.format,
        runtime_mappings: __spreadArray([], layer.runtimeMappings, true),
    }); });
};
var captureSummaries = function (captures, runtime) {
    return captures.map(function (capture) {
        var targetNode = runtime.targetNodeByEvidenceId.get(capture.evidence.evidence_id);
        if (targetNode === undefined)
            throw new TypeError("Runtime projection omitted a required target node");
        return {
            evidence_id: capture.evidence.evidence_id,
            capture_sha256: capture.captureSha256,
            kind: capture.kind,
            target_node_id: targetNode.node_id,
            target_key: capture.inspection.target.target_id,
            target_location: "unresolved_location" in capture.inspection.target
                ? capture.inspection.target.unresolved_location
                : "url" in capture.inspection.target
                    ? capture.inspection.target.url
                    : capture.inspection.target.file_path,
            frames: capture.inspection.frames.length,
            scripts: capture.inspection.scripts.items.length,
            workers: capture.inspection.workers.length,
            scripts_complete_within_scope: capture.scriptsCompleteWithinScope,
        };
    });
};
var reconciliationSummary = function (input) { return ({
    runtime_targets: countBy(input.runtime.entities, "kind", "target"),
    runtime_frames: countBy(input.runtime.entities, "kind", "frame"),
    runtime_scripts: countBy(input.runtime.entities, "kind", "script"),
    runtime_workers: countBy(input.runtime.entities, "kind", "worker"),
    matched: countBy(input.matching.items, "status", "matched"),
    ambiguous: countBy(input.matching.items, "status", "ambiguous"),
    unmatched: countBy(input.matching.items, "status", "unmatched"),
    unknown: countBy(input.matching.items, "status", "unknown"),
    static_loaded: countBy(input.loadStates.states, "status", "loaded"),
    static_resident: countBy(input.loadStates.states, "status", "resident-in-loaded-asset"),
    static_not_observed: countBy(input.loadStates.states, "status", "not-observed-in-capture"),
    static_unknown: countBy(input.loadStates.states, "status", "unknown"),
}); };
var sourceMapAuthority = function (input) { return ({
    used_for_primary_matching: false,
    static_layer_count: input.layers.length,
    runtime_script_declarations: input.captures.reduce(function (total, capture) {
        return total +
            (capture.kind === "browser"
                ? capture.inspection.scripts.items.filter(function (_a) {
                    var url = _a.source_map_url;
                    return url !== null;
                }).length
                : 0);
    }, 0),
    limitation: "Source-map declarations and original-source content retain separate static authority and are not used as primary runtime byte matches.",
}); };
var reconciliationCoverage = function (input, completion) { return ({
    status: completion.outputTruncated || completion.inputStatus === "truncated"
        ? "truncated"
        : completion.inputStatus === "partial"
            ? "partial"
            : "complete-within-inputs",
    truncated: completion.outputTruncated || completion.inputStatus === "truncated",
    omitted_runtime_entities: input.runtime.omittedEntities,
    omitted_reconciliation_items: input.matching.omittedItems,
    omitted_static_load_states: input.loadStates.omittedStates,
    omitted_graph_items: input.omittedGraphItems,
}); };
var completionFlags = function (input) {
    var inputTruncated = input.layers.some(function (_a) {
        var graph = _a.graph;
        return graph.coverage.truncated;
    }) ||
        input.captures.some(function (_a) {
            var inspection = _a.inspection;
            return inspection.completeness.conditions.includes("truncated");
        });
    var inputPartial = input.layers.some(function (_a) {
        var graph = _a.graph;
        return graph.coverage.status !== "complete";
    }) ||
        input.captures.some(function (_a) {
            var inspection = _a.inspection;
            return inspection.completeness.status !== "complete_within_window";
        });
    return {
        outputTruncated: input.runtime.omittedEntities > 0 ||
            input.matching.omittedItems > 0 ||
            input.loadStates.omittedStates > 0 ||
            input.omittedGraphItems > 0,
        inputStatus: inputTruncated
            ? "truncated"
            : inputPartial
                ? "partial"
                : "complete",
    };
};
var reconciliationLimitations = function (completion) {
    return (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray([
        "Only caller-supplied, semantically verified Evidence records were reconciled.",
        "Digest equality establishes byte identity but not code reachability, module initialization, or feature execution.",
        "A static module resident in an observed bundle is not reported as executed.",
        "Not-observed means absent from the bounded captures in scope, never globally unloaded.",
        "Caller-declared file and URL mappings are inference inputs and do not expand CDP origin or filesystem-root authority.",
        "Source-map authority remains separate from passive runtime authority."
    ], (completion.inputStatus !== "complete"
        ? ["One or more static graphs or passive captures were incomplete."]
        : []), true), (completion.outputTruncated
        ? [
            "Runtime reconciliation omitted entities or classifications during projection.",
        ]
        : []), true));
};
var countBy = function (items, key, value) { return items.filter(function (item) { return item[key] === value; }).length; };
