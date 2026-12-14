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
exports.projectInterfaceBuilderView = exports.interfaceBuilderSummarySchema = exports.interfaceBuilderViewContextSchema = exports.interfaceBuilderViewItemsSchema = exports.interfaceBuilderViewRequestSchema = void 0;
var zod_1 = require("zod");
var analysisViewErrors_js_1 = require("./analysisViewErrors.js");
var canonicalOrdering_js_1 = require("../canonicalOrdering.js");
var interfaceBuilderGraph_js_1 = require("../apple/interfaceBuilderGraph.js");
var nativeInvestigationGraph_js_1 = require("../native/nativeInvestigationGraph.js");
var result_js_1 = require("../result.js");
var analysisViewParent_js_1 = require("./analysisViewParent.js");
var analysisViewCoverage_js_1 = require("./analysisViewCoverage.js");
var page = {
    kind: zod_1.z.literal("interface-builder"),
    offset: zod_1.z.number().int().nonnegative().default(0),
    limit: zod_1.z.number().int().positive().default(64),
};
/** Original decoded rows; graph rows can be narrowed to one decoded document. */
exports.interfaceBuilderViewRequestSchema = zod_1.z.discriminatedUnion("collection", [
    zod_1.z.strictObject(__assign(__assign({}, page), { collection: zod_1.z.enum(["nodes", "edges"]), document: zod_1.z
            .string()
            .min(1)
            .optional()
            .describe("Exact documents[].relative_path; selects rows whose evidence names that archive.") })),
    zod_1.z.strictObject(__assign(__assign({}, page), { collection: zod_1.z.enum(["documents", "coverage"]) })),
]);
exports.interfaceBuilderViewItemsSchema = zod_1.z.union([
    zod_1.z.array(interfaceBuilderGraph_js_1.interfaceBuilderDocumentSchema),
    zod_1.z.array(nativeInvestigationGraph_js_1.nativeInvestigationNodeSchema),
    zod_1.z.array(nativeInvestigationGraph_js_1.nativeInvestigationEdgeSchema),
    zod_1.z.array(nativeInvestigationGraph_js_1.nativeInvestigationCoverageSchema),
]);
/** The decoder's own truncation, independent of page exhaustion. */
exports.interfaceBuilderViewContextSchema = zod_1.z.strictObject({
    source_truncated: zod_1.z.boolean(),
});
var countsSchema = zod_1.z.record(zod_1.z.string(), zod_1.z.number().int().positive());
/** Every decoded document with graph counts; rows and evidence stay retained. */
exports.interfaceBuilderSummarySchema = zod_1.z.strictObject({
    target_sha256: interfaceBuilderGraph_js_1.interfaceBuilderAnalysisSchema.shape.target_sha256,
    provider: interfaceBuilderGraph_js_1.interfaceBuilderAnalysisSchema.shape.graph.shape.provider,
    documents: interfaceBuilderGraph_js_1.interfaceBuilderAnalysisSchema.shape.documents,
    available_counts: zod_1.z.strictObject({
        nodes: zod_1.z.number().int().nonnegative(),
        edges: zod_1.z.number().int().nonnegative(),
        coverage: zod_1.z.number().int().nonnegative(),
    }),
    node_kinds: countsSchema,
    edge_relations: countsSchema,
    coverage_statuses: countsSchema,
    truncated: zod_1.z.boolean(),
    limitation_count: zod_1.z.number().int().nonnegative(),
});
var tally = function (values) {
    var _a;
    var counts = new Map();
    for (var _i = 0, values_1 = values; _i < values_1.length; _i++) {
        var value = values_1[_i];
        counts.set(value, ((_a = counts.get(value)) !== null && _a !== void 0 ? _a : 0) + 1);
    }
    return Object.fromEntries(__spreadArray([], counts, true).sort(function (_a, _b) {
        var left = _a[0];
        var right = _b[0];
        return (left < right ? -1 : 1);
    }));
};
/** Admit a well-formed report bound to its recorded target, if one exists. */
var parseInterfaceBuilderReport = function (parent) {
    var parsed = (0, analysisViewParent_js_1.parseAnalysisViewResult)(interfaceBuilderGraph_js_1.interfaceBuilderAnalysisSchema, parent);
    if (!parsed.ok)
        return parsed;
    var report = parsed.value;
    if (report.graph.target_sha256 !== report.target_sha256 ||
        (parent.subject != null &&
            parent.subject.digest.sha256 !== report.target_sha256))
        return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
            {
                path: ["source", "subject"],
                reason: "invalid_value",
                message: "Interface Builder parent Evidence subject and graph must identify the report's target SHA-256.",
            },
        ]));
    return (0, result_js_1.ok)(report);
};
/** Every decoded document with graph tallies; rows stay in the retained parent. */
var summarizeInterfaceBuilder = function (report, limitationCount) {
    var graph = report.graph;
    var total = report.documents.length +
        graph.nodes.length +
        graph.edges.length +
        graph.coverage.length;
    return {
        summary: {
            target_sha256: report.target_sha256,
            provider: graph.provider,
            documents: report.documents,
            available_counts: {
                nodes: graph.nodes.length,
                edges: graph.edges.length,
                coverage: graph.coverage.length,
            },
            node_kinds: tally(graph.nodes.map(function (node) { return node.kind; })),
            edge_relations: tally(graph.edges.map(function (edge) { return edge.relation; })),
            coverage_statuses: tally(graph.coverage.map(function (row) { return row.status; })),
            truncated: graph.truncated,
            limitation_count: limitationCount,
        },
        coverage: (0, analysisViewCoverage_js_1.completeWithinViewCoverage)(total, total),
    };
};
/** Project retained decode_interface_builder Evidence without reopening archives. */
var projectInterfaceBuilderView = function (parent, view) {
    var _a, _b;
    if (view.kind !== "summary" && view.kind !== "interface-builder")
        return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
            {
                path: ["view"],
                reason: "invalid_value",
                message: "Interface Builder decoding supports summary and interface-builder views.",
            },
        ]));
    var parsed = parseInterfaceBuilderReport(parent);
    if (!parsed.ok)
        return parsed;
    var report = parsed.value;
    var graph = report.graph;
    var limitations = (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray([], parent.limitations, true), report.limitations, true));
    var shared = {
        parent_evidence_id: parent.evidenceId,
        parent_operation: "decode_interface_builder",
        parent_digest: parent.evidenceId.slice(3),
        artifact: {
            path: (_b = (_a = parent.subject) === null || _a === void 0 ? void 0 : _a.local_path) !== null && _b !== void 0 ? _b : "",
            sha256: report.target_sha256,
        },
        limitations: limitations,
        unknowns: __spreadArray([
            "Rows describe recognized archive objects and connections only; unrecognized classes, fields and runtime-created UI remain unknown."
        ], (graph.truncated
            ? [
                "The decoded graph is incomplete (see coverage and limitations for the cause); page exhaustion does not establish absence of undecoded objects or connections.",
            ]
            : []), true),
    };
    if (view.kind === "summary")
        return (0, result_js_1.ok)(__assign(__assign({ kind: "summary", view: view }, shared), summarizeInterfaceBuilder(report, limitations.length)));
    var document = view.collection === "nodes" || view.collection === "edges"
        ? view.document
        : undefined;
    if (document !== undefined &&
        !report.documents.some(function (row) { return row.relative_path === document; }))
        return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
            {
                path: ["view", "document"],
                reason: "invalid_value",
                message: "Select an exact documents[].relative_path from this decoded report.",
            },
        ]));
    var inDocument = function (candidates) {
        return document === undefined
            ? candidates
            : candidates.filter(function (row) {
                return row.evidence.some(function (evidence) { return evidence.artifact_path === document; });
            });
    };
    var rows = view.collection === "documents"
        ? report.documents
        : view.collection === "coverage"
            ? graph.coverage
            : view.collection === "nodes"
                ? inDocument(graph.nodes)
                : inDocument(graph.edges);
    var items = rows.slice(view.offset, view.offset + view.limit);
    return (0, result_js_1.ok)(__assign(__assign({ kind: "interface-builder", view: view, items: items }, shared), { source_truncated: graph.truncated, coverage: (0, analysisViewCoverage_js_1.pageViewCoverage)(view.offset, items.length, rows.length) }));
};
exports.projectInterfaceBuilderView = projectInterfaceBuilderView;
