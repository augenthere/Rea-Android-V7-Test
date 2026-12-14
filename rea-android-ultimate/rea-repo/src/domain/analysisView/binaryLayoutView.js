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
exports.projectBinaryLayoutView = void 0;
var analysisErrorCore_js_1 = require("../analysisErrorCore.js");
var result_js_1 = require("../result.js");
var analysisViewCoverage_js_1 = require("./analysisViewCoverage.js");
var OPERATION = "inspect_analysis_view";
var inputError = function (issues) { return new analysisErrorCore_js_1.AnalysisInputError(OPERATION, undefined, issues); };
var layoutUnknowns = function (layout) {
    var unknowns = [
        "runtime_load_base is unknown",
        "entry_point.execution_status is unknown",
        "relocation_inventory_completeness is unknown",
        "linkage.convenience_maps_completeness is unknown",
        "linkage.runtime_library_paths are unknown",
    ];
    if (layout.mitigations.nx_indicator === null)
        unknowns.push("mitigations.nx_indicator is unknown");
    if (layout.mitigations.relro === null)
        unknowns.push("mitigations.relro is unknown");
    return unknowns;
};
var displayName = function (name) { return name.display; };
var namedMatches = function (rows, name) {
    return rows.flatMap(function (row, index) {
        return row.name.unknown_reason === null && displayName(row.name) === name
            ? [{ index: index, row: row }]
            : [];
    });
};
var selectNamed = function (collection, rows, name) {
    var matches = namedMatches(rows, name);
    if (matches.length === 1) {
        var selected = matches[0];
        if (selected !== undefined)
            return (0, result_js_1.ok)(selected.row);
    }
    if (matches.length === 0)
        return (0, result_js_1.err)(inputError([
            {
                path: ["view", "selector", "name"],
                reason: "invalid_value",
                message: "No ".concat(collection, " named ").concat(JSON.stringify(name), ". Collection has ").concat(String(rows.length), " entries; page it to inspect exact indexes and names."),
            },
        ]));
    return (0, result_js_1.err)(inputError([
        {
            path: ["view", "selector", "name"],
            reason: "invalid_value",
            message: "Multiple ".concat(collection, " named ").concat(JSON.stringify(name), "; select one by index."),
            expected: matches.map(function (_a) {
                var index = _a.index;
                return ({ index: index });
            }),
        },
    ]));
};
var selectIndexed = function (collection, rows, index) {
    var row = rows[index];
    if (row !== undefined)
        return (0, result_js_1.ok)(row);
    return (0, result_js_1.err)(inputError([
        {
            path: ["view", "selector", "index"],
            reason: "out_of_range",
            message: "".concat(collection, " index ").concat(String(index), " is outside 0..").concat(String(Math.max(0, rows.length - 1)), " (").concat(String(rows.length), " entries)."),
            minimum: 0,
            maximum: Math.max(0, rows.length - 1),
        },
    ]));
};
var pageRows = function (rows, offset, limit) { return rows.slice(offset, offset + limit); };
var layoutIncompatible = function (detail) {
    return inputError([
        {
            path: ["view"],
            reason: "invalid_value",
            message: detail,
        },
    ]);
};
var parentFields = function (parent, layout) { return ({
    parent_evidence_id: parent.evidenceId,
    parent_operation: "inspect_binary_layout",
    parent_digest: parent.evidenceId.slice(3),
    artifact: {
        path: layout.artifact.path,
        sha256: layout.artifact.sha256,
    },
    limitations: (0, analysisViewCoverage_js_1.boundedViewMessages)(__spreadArray(__spreadArray([], parent.limitations, true), layout.limitations, true), parent.evidenceId, "limitations"),
    unknowns: (0, analysisViewCoverage_js_1.boundedViewMessages)(layoutUnknowns(layout), parent.evidenceId, "unknowns"),
}); };
var layoutSummary = function (layout) { return ({
    bytes: layout.artifact.bytes,
    format: layout.format,
    architecture: layout.architecture,
    image_type: layout.image_type,
    entry: layout.entry_point,
    counts: {
        sections: layout.sections.length,
        segments: layout.segments.length,
        symbols: layout.symbols.length,
        relocations: layout.relocations.length,
    },
    limitation_count: layout.limitations.length,
}); };
/** Project one layout view without re-running the decoder. */
var projectBinaryLayoutView = function (parent, layout, view) {
    var shared = parentFields(parent, layout);
    if (view.kind === "native")
        return (0, result_js_1.err)(layoutIncompatible("Native views require analyze_function Evidence."));
    if (view.kind === "inventory")
        return (0, result_js_1.err)(layoutIncompatible("Inventory views require artifact Evidence."));
    if (view.kind === "wasm")
        return (0, result_js_1.err)(layoutIncompatible("WASM views require inspect_wasm_artifact Evidence."));
    if (view.kind === "evm")
        return (0, result_js_1.err)(layoutIncompatible("EVM views require inspect_evm_interface Evidence."));
    if (view.kind === "summary")
        return (0, result_js_1.ok)(__assign({ kind: "summary", view: view, summary: layoutSummary(layout), coverage: (0, analysisViewCoverage_js_1.completeWithinViewCoverage)(layout.sections.length +
                layout.segments.length +
                layout.symbols.length +
                layout.relocations.length, layout.sections.length +
                layout.segments.length +
                layout.symbols.length +
                layout.relocations.length) }, shared));
    if (view.kind === "facet")
        return (0, result_js_1.ok)(__assign({ kind: "facet", view: view, facet: view.facet === "mitigations" ? layout.mitigations : layout.linkage, coverage: (0, analysisViewCoverage_js_1.completeWithinViewCoverage)(1, 1) }, shared));
    if (view.kind === "item") {
        if (view.collection === "modules")
            return (0, result_js_1.err)(layoutIncompatible("modules collection applies to analyze_javascript_application Evidence."));
        var selected = view.collection === "sections"
            ? selectLayoutItem(view.collection, layout.sections, view.selector)
            : selectLayoutItem(view.collection, layout.symbols, view.selector);
        if (!selected.ok)
            return selected;
        return (0, result_js_1.ok)(__assign({ kind: "item", view: view, item: selected.value, coverage: (0, analysisViewCoverage_js_1.completeWithinViewCoverage)(1, view.collection === "sections"
                ? layout.sections.length
                : layout.symbols.length) }, shared));
    }
    if (view.kind !== "page")
        return (0, result_js_1.err)(layoutIncompatible("Layout views require summary, facet, item or page selections."));
    if (view.collection === "modules")
        return (0, result_js_1.err)(layoutIncompatible("modules collection applies to analyze_javascript_application Evidence."));
    var rows = view.collection === "sections" ? layout.sections : layout.symbols;
    var items = view.collection === "sections"
        ? pageRows(layout.sections, view.offset, view.limit)
        : pageRows(layout.symbols, view.offset, view.limit);
    return (0, result_js_1.ok)(__assign({ kind: "page", view: view, items: __spreadArray([], items, true), coverage: (0, analysisViewCoverage_js_1.pageViewCoverage)(view.offset, items.length, rows.length) }, shared));
};
exports.projectBinaryLayoutView = projectBinaryLayoutView;
var selectLayoutItem = function (collection, rows, selector) {
    if ("index" in selector)
        return selectIndexed(collection, rows, selector.index);
    if ("name" in selector)
        return selectNamed(collection, rows, selector.name);
    return (0, result_js_1.err)(layoutIncompatible("Section and symbol items are selected by index or exact name."));
};
