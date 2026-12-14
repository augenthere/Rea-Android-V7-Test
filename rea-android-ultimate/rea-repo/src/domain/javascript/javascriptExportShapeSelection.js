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
exports.retainJavaScriptExportShapes = exports.selectJavaScriptExport = void 0;
var javascriptExportShapeComparisonSchemas_js_1 = require("./javascriptExportShapeComparisonSchemas.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
/** Select one exact trusted export and its exact static return-shape observation. */
var selectJavaScriptExport = function (side) {
    var _a;
    var candidates = exportCandidates(side.graph);
    var exact = candidates.filter(function (_a) {
        var modulePath = _a.modulePath, exportName = _a.exportName;
        return modulePath === side.modulePath && exportName === side.exportName;
    });
    var matchingOneSelector = candidates.filter(function (_a) {
        var modulePath = _a.modulePath, exportName = _a.exportName;
        return modulePath === side.modulePath || exportName === side.exportName;
    });
    var diagnosticPool = exact.length > 0
        ? exact
        : matchingOneSelector.length > 0
            ? matchingOneSelector
            : candidates;
    var base = selectorBase(side, diagnosticPool);
    if (exact.length === 0)
        return unresolvedSelection(base, { status: "missing", selected_node_id: null }, [
            "No exact export binding matched ".concat(side.modulePath, ":").concat(side.exportName, "."),
        ]);
    if (exact.length > 1)
        return unresolvedSelection(base, { status: "ambiguous", selected_node_id: null }, [
            "Multiple exact export bindings matched ".concat(side.modulePath, ":").concat(side.exportName, "; none was selected."),
        ]);
    var selected = exact[0];
    if (selected === undefined || !selected.trusted)
        return unresolvedSelection(base, {
            status: "unavailable",
            selected_node_id: (_a = selected === null || selected === void 0 ? void 0 : selected.node.node_id) !== null && _a !== void 0 ? _a : null,
        }, [
            "The exact export binding lacks the expected static-analysis authority.",
        ]);
    var returnShape = returnShapeFor(selected.node, side);
    if (returnShape.projection === null)
        return unresolvedSelection(base, { status: "unavailable", selected_node_id: selected.node.node_id }, [returnShape.reason]);
    return {
        selection: __assign(__assign({}, base), { status: "selected", selected_node_id: selected.node.node_id }),
        projection: returnShape.projection,
        observationComplete: returnShape.observationComplete,
        limitations: [],
    };
};
exports.selectJavaScriptExport = selectJavaScriptExport;
/** Retain every authenticated variant with its explicit slot presence. */
var retainJavaScriptExportShapes = function (selection) {
    var _a, _b;
    return ({
        shapes: (_b = (_a = selection.projection) === null || _a === void 0 ? void 0 : _a.static_return_shapes) !== null && _b !== void 0 ? _b : [],
        omitted: 0,
    });
};
exports.retainJavaScriptExportShapes = retainJavaScriptExportShapes;
var selectorBase = function (side, candidates) { return ({
    evidence_id: side.evidenceId,
    graph_id: side.graph.graph_id,
    requested_module_path: side.modulePath,
    requested_export_name: side.exportName,
    candidates: candidates.map(function (candidate) { return ({
        node_id: candidate.node.node_id,
        module_path: candidate.modulePath,
        export_name: candidate.exportName,
        matches_requested_module: candidate.modulePath === side.modulePath,
        matches_requested_export: candidate.exportName === side.exportName,
    }); }),
    omitted_candidates: 0,
}); };
var unresolvedSelection = function (base, resolution, limitations) { return ({
    selection: __assign(__assign({}, base), resolution),
    projection: null,
    observationComplete: false,
    limitations: limitations,
}); };
var exportCandidates = function (graph) {
    var candidates = new Map();
    for (var _i = 0, _a = graph.nodes; _i < _a.length; _i++) {
        var node = _a[_i];
        for (var _b = 0, _c = node.observations; _b < _c.length; _b++) {
            var observation = _c[_b];
            var properties = observation.properties;
            if (properties.semantic_role !== "export-binding")
                continue;
            var modulePath = properties.module_path;
            var exportName = properties.exported_name;
            if (typeof modulePath !== "string" || typeof exportName !== "string")
                continue;
            var key = "".concat(node.node_id, "\0").concat(modulePath, "\0").concat(exportName);
            var trusted = observation.evidence.authority === "ast-static-analysis" &&
                observation.evidence.state === "observed" &&
                observation.evidence.extractor.operation === "recover-module-export";
            var existing = candidates.get(key);
            candidates.set(key, {
                node: node,
                modulePath: modulePath,
                exportName: exportName,
                trusted: trusted || (existing === null || existing === void 0 ? void 0 : existing.trusted) === true,
            });
        }
    }
    return __spreadArray([], candidates.values(), true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(candidateKey(left), candidateKey(right));
    });
};
var candidateKey = function (candidate) {
    return "".concat(candidate.modulePath, "\0").concat(candidate.exportName, "\0").concat(candidate.node.node_id);
};
var returnShapeFor = function (node, side) {
    var roleObservations = node.observations.filter(function (_a) {
        var properties = _a.properties;
        return properties.semantic_role === "export-return-shapes";
    });
    var parsed = roleObservations.map(function (observation) { return ({
        observation: observation,
        result: javascriptExportShapeComparisonSchemas_js_1.projectedExportReturnShapesSchema.safeParse(observation.properties),
    }); });
    if (parsed.some(function (_a) {
        var result = _a.result;
        return !result.success;
    }))
        return unavailableReturnShape("The export return-shape observation is malformed.");
    var matching = parsed.filter(function (_a) {
        var result = _a.result;
        return result.success &&
            result.data.module_path === side.modulePath &&
            result.data.exported_name === side.exportName;
    });
    if (matching.length !== 1)
        return unavailableReturnShape(matching.length === 0
            ? "No exact static return-shape observation is available for the selected export."
            : "Multiple static return-shape observations matched the selected export.");
    var selected = matching[0];
    if (selected === undefined || !selected.result.success)
        return unavailableReturnShape("The selected return-shape observation could not be parsed.");
    var observation = selected.observation;
    var trusted = observation.evidence.authority === "static-relationship-inference" &&
        observation.evidence.state === "inferred" &&
        observation.evidence.extractor.operation === "recover-export-return-shapes";
    if (!trusted)
        return unavailableReturnShape("The return-shape observation lacks the expected static-inference authority.");
    return {
        projection: selected.result.data,
        observationComplete: observation.evidence.coverage.status === "complete" &&
            !observation.evidence.coverage.truncated,
    };
};
var unavailableReturnShape = function (reason) { return ({
    projection: null,
    observationComplete: false,
    reason: reason,
}); };
