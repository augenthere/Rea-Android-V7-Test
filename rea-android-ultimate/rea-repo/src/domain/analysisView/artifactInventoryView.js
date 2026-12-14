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
exports.projectArtifactInventoryView = void 0;
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../analysisErrorCore.js");
var canonicalOrdering_js_1 = require("../canonicalOrdering.js");
var result_js_1 = require("../result.js");
var artifactInventoryEvidence_js_1 = require("../artifactInventoryEvidence.js");
var analysisViewCoverage_js_1 = require("./analysisViewCoverage.js");
var inputError = function (message) {
    return new analysisErrorCore_js_1.AnalysisInputError("inspect_analysis_view", undefined, [
        {
            path: ["source"],
            reason: "invalid_value",
            message: message,
        },
    ]);
};
/** Reuse the owning inventory integrity/completeness parser for both carriers. */
var parseSource = function (parent) {
    var _a, _b;
    try {
        if (parent.operation === "inventory_artifact")
            return (0, result_js_1.ok)({
                inventory: (0, artifactInventoryEvidence_js_1.parseArtifactInventoryResult)(parent.normalizedResult, (_a = parent.subject) !== null && _a !== void 0 ? _a : null),
                evidenceIds: [parent.evidenceId],
                inspection: null,
            });
        var parsed = (0, artifactInventoryEvidence_js_1.parseArtifactInspectionInventoryResult)(parent.normalizedResult, (_b = parent.subject) !== null && _b !== void 0 ? _b : null);
        return (0, result_js_1.ok)({
            inventory: parsed.inventory,
            evidenceIds: parsed.evidenceIds,
            inspection: parsed.inspection,
        });
    }
    catch (cause) {
        if (!(cause instanceof TypeError) && !(cause instanceof zod_1.z.ZodError))
            throw cause;
        return (0, result_js_1.err)(inputError(cause.message));
    }
};
/** Project exact source records; exhausted pages cover available records, not runtime behavior. */
var projectArtifactInventoryView = function (parent, view) {
    var _a, _b, _c;
    var operation = parent.operation;
    if (operation !== "inventory_artifact" && operation !== "inspect_artifact")
        return (0, result_js_1.err)(inputError("Inventory views require inventory_artifact or inspect_artifact Evidence."));
    if (view.kind !== "summary" && view.kind !== "inventory")
        return (0, result_js_1.err)(inputError("Artifact Evidence supports summary and inventory views."));
    var parsed = parseSource(parent);
    if (!parsed.ok)
        return parsed;
    var _d = parsed.value, inventory = _d.inventory, evidenceIds = _d.evidenceIds, inspection = _d.inspection;
    var limitations = (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray(__spreadArray([], parent.limitations, true), inventory.limitations, true), ((_a = inspection === null || inspection === void 0 ? void 0 : inspection.limitations) !== null && _a !== void 0 ? _a : []), true));
    var shared = {
        parent_evidence_id: parent.evidenceId,
        parent_operation: operation,
        parent_digest: parent.evidenceId.slice(3),
        artifact: {
            path: (_c = (_b = parent.artifact) === null || _b === void 0 ? void 0 : _b.path) !== null && _c !== void 0 ? _c : "",
            sha256: inventory.manifest.root_sha256,
        },
        limitations: limitations,
        unknowns: __spreadArray([
            "Inventory does not establish application runtime behavior or complete format-specific analysis."
        ], (inventory.complete
            ? []
            : [
                "Parent inventory is partial; counts and exhausted pages cover only available records. Missing matches do not establish absence.",
            ]), true),
    };
    if (view.kind === "summary") {
        var counts = { file: 0, directory: 0, symlink: 0, slice: 0 };
        for (var _i = 0, _e = inventory.occurrences; _i < _e.length; _i++) {
            var occurrence = _e[_i];
            counts[occurrence.entry_kind]++;
        }
        var examined = inventory.nodes.length +
            inventory.occurrences.length +
            inventory.edges.length;
        return (0, result_js_1.ok)(__assign({ kind: "summary", view: view, summary: {
                manifest: inventory.manifest,
                available_counts: {
                    nodes: inventory.nodes.length,
                    occurrences: inventory.occurrences.length,
                    edges: inventory.edges.length,
                    integrity_contradictions: inventory.integrityContradictions.length,
                },
                observed_entry_kind_counts: counts,
                source_complete: inventory.complete,
                inventory_evidence_ids: __spreadArray([], evidenceIds, true),
                inspection: inspection === null
                    ? null
                    : {
                        coverage: inspection.coverage,
                        unexplored_branches: inspection.unexplored_branches,
                    },
                limitation_count: limitations.length,
            }, coverage: (0, analysisViewCoverage_js_1.completeWithinViewCoverage)(examined, examined) }, shared));
    }
    var paths = view.collection === "occurrences" && view.logical_paths !== undefined
        ? new Set(view.logical_paths)
        : undefined;
    var rows = view.collection === "occurrences" && paths !== undefined
        ? inventory.occurrences.filter(function (row) { return paths.has(row.logical_path); })
        : view.collection === "occurrences"
            ? inventory.occurrences
            : view.collection === "nodes"
                ? inventory.nodes
                : view.collection === "edges"
                    ? inventory.edges
                    : inventory.integrityContradictions;
    var items = rows.slice(view.offset, view.offset + view.limit);
    return (0, result_js_1.ok)(__assign({ kind: "inventory", view: view, manifest: inventory.manifest, inventory_evidence_ids: __spreadArray([], evidenceIds, true), source_complete: inventory.complete, items: items, coverage: (0, analysisViewCoverage_js_1.pageViewCoverage)(view.offset, items.length, rows.length) }, shared));
};
exports.projectArtifactInventoryView = projectArtifactInventoryView;
