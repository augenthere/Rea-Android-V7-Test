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
exports.compareJavaScriptExportShapes = void 0;
var canonicalOrdering_js_1 = require("../canonicalOrdering.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var javascriptExportShapeComparisonIdentity_js_1 = require("./javascriptExportShapeComparisonIdentity.js");
var javascriptExportShapeComparisonSchemas_js_1 = require("./javascriptExportShapeComparisonSchemas.js");
var javascriptExportShapeSelection_js_1 = require("./javascriptExportShapeSelection.js");
var javascriptExportShapeVariants_js_1 = require("./javascriptExportShapeVariants.js");
/** Compare exact selected export return shapes without executing JavaScript. */
var compareJavaScriptExportShapes = function (input) {
    var left = (0, javascriptExportShapeSelection_js_1.selectJavaScriptExport)(input.left);
    var right = (0, javascriptExportShapeSelection_js_1.selectJavaScriptExport)(input.right);
    var leftRetained = (0, javascriptExportShapeSelection_js_1.retainJavaScriptExportShapes)(left);
    var rightRetained = (0, javascriptExportShapeSelection_js_1.retainJavaScriptExportShapes)(right);
    var pairing = (0, javascriptExportShapeVariants_js_1.pairJavaScriptExportShapeVariants)(leftRetained.shapes, rightRetained.shapes);
    var evidenceLinks = evidencePair(input.left.evidenceId, input.right.evidenceId);
    var allChanges = sortChanges((0, javascriptExportShapeVariants_js_1.buildJavaScriptExportShapeChanges)({
        leftSelection: left,
        rightSelection: right,
        pairing: pairing,
        leftShapes: leftRetained.shapes,
        rightShapes: rightRetained.shapes,
        evidenceLinks: evidenceLinks,
    }));
    var changes = allChanges;
    var omittedChanges = 0;
    var propertyInventories = (0, javascriptExportShapeVariants_js_1.buildJavaScriptExportShapeInventories)({
        pairing: pairing,
        leftShapes: leftRetained.shapes,
        rightShapes: rightRetained.shapes,
    });
    var coverage = comparisonCoverage({
        input: input,
        left: left,
        right: right,
        leftRetained: leftRetained,
        rightRetained: rightRetained,
        pairing: pairing,
        allChanges: allChanges,
        omittedChanges: omittedChanges,
    });
    var limitations = comparisonLimitations(left, right, coverage.status);
    var semantic = {
        left: left.selection,
        right: right.selection,
        property_inventories: propertyInventories,
        summary: summarize(allChanges),
        changes: changes,
        coverage: coverage,
        evidence_links: evidenceLinks,
        limitations: limitations,
    };
    return javascriptExportShapeComparisonSchemas_js_1.javaScriptExportShapeComparisonResultSchema.parse(__assign(__assign({}, semantic), { comparison_id: "jesc_".concat((0, javascriptExportShapeComparisonIdentity_js_1.digestExportShapeValue)(semantic)) }));
};
exports.compareJavaScriptExportShapes = compareJavaScriptExportShapes;
var sortChanges = function (changes) {
    return changes
        .map(function (change, index) { return ({
        change: change,
        index: index,
        sortKey: (0, javascriptExportShapeComparisonIdentity_js_1.canonicalExportShapeValue)({
            discriminant: change.discriminant,
            path: change.path,
            status: change.status,
            left_source_range: change.left_source_range,
            right_source_range: change.right_source_range,
            change_id: change.change_id,
        }),
    }); })
        .sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.sortKey, right.sortKey) ||
            left.index - right.index;
    })
        .map(function (_a) {
        var change = _a.change;
        return change;
    });
};
var comparisonCoverage = function (context) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    var leftSource = (_a = context.left.projection) === null || _a === void 0 ? void 0 : _a.return_shape_coverage;
    var rightSource = (_b = context.right.projection) === null || _b === void 0 ? void 0 : _b.return_shape_coverage;
    var omittedCandidates = context.left.selection.omitted_candidates +
        context.right.selection.omitted_candidates;
    var truncated = comparisonTruncated(context, omittedCandidates);
    var partial = comparisonPartial(context);
    return {
        status: truncated
            ? "truncated"
            : partial
                ? "partial"
                : "complete-within-inputs",
        left_graph_status: context.input.left.graph.coverage.status,
        right_graph_status: context.input.right.graph.coverage.status,
        paired_variants: context.pairing.pairs.length,
        unpaired_left_variants: context.pairing.unpairedLeft.length,
        unpaired_right_variants: context.pairing.unpairedRight.length,
        omitted_left_variants: context.leftRetained.omitted,
        omitted_right_variants: context.rightRetained.omitted,
        left_source_omitted_variants: (_c = leftSource === null || leftSource === void 0 ? void 0 : leftSource.omitted_return_sites) !== null && _c !== void 0 ? _c : null,
        right_source_omitted_variants: (_d = rightSource === null || rightSource === void 0 ? void 0 : rightSource.omitted_return_sites) !== null && _d !== void 0 ? _d : null,
        left_omitted_fields: (_e = leftSource === null || leftSource === void 0 ? void 0 : leftSource.omitted_fields) !== null && _e !== void 0 ? _e : 0,
        right_omitted_fields: (_f = rightSource === null || rightSource === void 0 ? void 0 : rightSource.omitted_fields) !== null && _f !== void 0 ? _f : 0,
        left_omitted_property_coverage: (_g = leftSource === null || leftSource === void 0 ? void 0 : leftSource.omitted_property_coverage) !== null && _g !== void 0 ? _g : 0,
        right_omitted_property_coverage: (_h = rightSource === null || rightSource === void 0 ? void 0 : rightSource.omitted_property_coverage) !== null && _h !== void 0 ? _h : 0,
        omitted_candidates: omittedCandidates,
        omitted_changes: context.omittedChanges,
    };
};
var comparisonTruncated = function (context, omittedCandidates) {
    return context.leftRetained.omitted > 0 ||
        context.rightRetained.omitted > 0 ||
        omittedCandidates > 0 ||
        context.omittedChanges > 0 ||
        sourceProjectionTruncated(context.left) ||
        sourceProjectionTruncated(context.right);
};
var sourceProjectionTruncated = function (selection) {
    var _a;
    var coverage = (_a = selection.projection) === null || _a === void 0 ? void 0 : _a.return_shape_coverage;
    if (coverage === undefined)
        return false;
    return (coverage.status === "truncated" ||
        coverage.omitted_fields > 0 ||
        coverage.omitted_property_coverage > 0 ||
        coverage.projection_complete === false);
};
var comparisonPartial = function (context) {
    return selectionPartial(context.left) ||
        selectionPartial(context.right) ||
        context.input.left.graph.coverage.status !== "complete" ||
        context.input.right.graph.coverage.status !== "complete" ||
        (0, javascriptExportShapeVariants_js_1.hasPartialJavaScriptExportPropertyCoverage)(context.leftRetained.shapes) ||
        (0, javascriptExportShapeVariants_js_1.hasPartialJavaScriptExportPropertyCoverage)(context.rightRetained.shapes) ||
        context.pairing.unpairedLeft.length > 0 ||
        context.pairing.unpairedRight.length > 0 ||
        context.allChanges.some(function (_a) {
            var status = _a.status;
            return status === "unknown";
        });
};
var selectionPartial = function (selection) {
    var _a;
    var coverage = (_a = selection.projection) === null || _a === void 0 ? void 0 : _a.return_shape_coverage;
    return (selection.selection.status !== "selected" ||
        !selection.observationComplete ||
        (coverage === null || coverage === void 0 ? void 0 : coverage.status) !== "complete" ||
        coverage.projection_complete !== true);
};
var comparisonLimitations = function (left, right, status) {
    return (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray(__spreadArray(__spreadArray([
        "Return shapes are inferred from inert syntax and do not prove runtime behavior.",
        "Return variants are paired only by unique exact literal discriminants, never by source order.",
        "Dynamic values, incomplete object coverage, and ambiguous variants remain unknown.",
        "This static comparison cannot establish runtime semantics; run behavioral probes directly against the relevant application versions when that evidence is required."
    ], left.limitations, true), right.limitations, true), (status === "truncated"
        ? [
            "Comparison output or source return-shape recovery reached an explicit limit.",
        ]
        : []), true), (status === "partial"
        ? [
            "At least one selector, graph, return shape, or property boundary is incomplete.",
        ]
        : []), true));
};
var summarize = function (changes) { return ({
    added: countStatus(changes, "added"),
    removed: countStatus(changes, "removed"),
    changed: countStatus(changes, "changed"),
    unknown: countStatus(changes, "unknown"),
}); };
var countStatus = function (changes, status) { return changes.filter(function (change) { return change.status === status; }).length; };
var evidencePair = function (left, right) { return [
    left,
    right,
]; };
