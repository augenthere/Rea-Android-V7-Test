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
exports.compareJavaScriptApplicationVersions = void 0;
var canonicalDigest_js_1 = require("../canonicalDigest.js");
var canonicalOrdering_js_1 = require("../canonicalOrdering.js");
var javascriptApplicationChangeGraph_js_1 = require("./javascriptApplicationChangeGraph.js");
var javascriptApplicationVersionComparisonSchemas_js_1 = require("./javascriptApplicationVersionComparisonSchemas.js");
var javascriptApplicationVersionItems_js_1 = require("./javascriptApplicationVersionItems.js");
var javascriptApplicationVersionKeys_js_1 = require("./javascriptApplicationVersionKeys.js");
/** Compare application entities with ordered unique-only identity tiers. */
var compareJavaScriptApplicationVersions = function (input) {
    var matching = (0, javascriptApplicationVersionKeys_js_1.matchJavaScriptApplicationVersions)(input.left.graph.nodes, input.right.graph.nodes);
    var projection = (0, javascriptApplicationVersionItems_js_1.classifyJavaScriptApplicationVersions)(matching, {
        leftGraph: input.left.graph,
        rightGraph: input.right.graph,
        leftEvidenceId: input.left.evidenceId,
        rightEvidenceId: input.right.evidenceId,
        leftNativeEvidence: input.leftNativeEvidence,
        rightNativeEvidence: input.rightNativeEvidence,
    });
    var changeGraph = (0, javascriptApplicationChangeGraph_js_1.buildJavaScriptApplicationChangeGraph)({
        left: input.left.graph,
        right: input.right.graph,
        leftEvidenceId: input.left.evidenceId,
        rightEvidenceId: input.right.evidenceId,
        items: projection.items,
    });
    var evidenceLinks = (0, canonicalOrdering_js_1.uniqueSorted)(projection.items.flatMap(function (_a) {
        var links = _a.evidence_links;
        return links;
    }));
    var omissions = {
        left_graph_omitted_count: input.left.graph.coverage.omitted_count,
        right_graph_omitted_count: input.right.graph.coverage.omitted_count,
    };
    var coverage = comparisonCoverage(input, omissions);
    var semantic = {
        left: {
            evidence_id: input.left.evidenceId,
            graph_id: input.left.graph.graph_id,
            root_artifact_sha256: input.left.rootArtifactSha256,
        },
        right: {
            evidence_id: input.right.evidenceId,
            graph_id: input.right.graph.graph_id,
            root_artifact_sha256: input.right.rootArtifactSha256,
        },
        summary: summary(projection.items),
        matching: matchingSummary(projection.items),
        items: projection.items,
        graph: changeGraph.graph,
        coverage: coverage,
        evidence_links: evidenceLinks,
        limitations: comparisonLimitations(input),
    };
    return javascriptApplicationVersionComparisonSchemas_js_1.ownedApplicationVersionComparisonResultSchema.parse(__assign(__assign({}, semantic), { comparison_id: "javc_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(semantic, "Application version comparison")) }));
};
exports.compareJavaScriptApplicationVersions = compareJavaScriptApplicationVersions;
var summary = function (items) { return ({
    unchanged: countStatus(items, "unchanged"),
    added: countStatus(items, "added"),
    removed: countStatus(items, "removed"),
    changed: countStatus(items, "changed"),
    unknown: countStatus(items, "unknown"),
}); };
var countStatus = function (items, status) { return items.filter(function (item) { return item.status === status; }).length; };
var matchingSummary = function (items) { return ({
    exact_node_identity: countBasis(items, "exact-node-identity"),
    exact_content_digest: countBasis(items, "exact-content-digest"),
    exact_module_source_digest: countBasis(items, "exact-module-source-digest"),
    source_map_identity: countBasis(items, "source-map-identity"),
    structural_fingerprint: countBasis(items, "structural-fingerprint"),
    semantic_key: countBasis(items, "semantic-key"),
    ambiguous: items.filter(function (_a) {
        var match = _a.match;
        return match.status === "ambiguous";
    }).length,
    unmatched: items.filter(function (_a) {
        var match = _a.match;
        return match.status === "unmatched";
    }).length,
}); };
var countBasis = function (items, basis) { return items.filter(function (_a) {
    var match = _a.match;
    return match.basis === basis;
}).length; };
var comparisonCoverage = function (input, omissions) {
    var context = {
        left_graph_status: input.left.graph.coverage.status,
        right_graph_status: input.right.graph.coverage.status,
    };
    var sourceGraphsComplete = input.left.graph.coverage.status === "complete" &&
        input.right.graph.coverage.status === "complete";
    var sourceGraphsTruncated = input.left.graph.coverage.truncated || input.right.graph.coverage.truncated;
    return __assign(__assign(__assign({}, context), omissions), { status: sourceGraphsComplete
            ? "complete-within-inputs"
            : sourceGraphsTruncated
                ? "truncated"
                : "partial" });
};
var comparisonLimitations = function (input) {
    return (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray([
        "Application comparison never uses bundler module ordinals as persistent identity and performs no fuzzy pairing.",
        "Exact digest equality proves byte identity only; source-map, structural-fingerprint, and semantic-key matches retain inferred confidence.",
        "Minified names and chunk locations are not assumed stable across versions.",
        "The comparison reads retained graphs and Evidence only; it does not execute either application.",
        "Native Evidence is linked only by exact subject digest; provider snapshot reuse remains target/provider/profile exact."
    ], (input.left.graph.coverage.status === "complete" &&
        input.right.graph.coverage.status === "complete"
        ? []
        : [
            "At least one source graph is incomplete; unmatched entities on the opposite side remain unknown rather than added or removed.",
        ]), true));
};
