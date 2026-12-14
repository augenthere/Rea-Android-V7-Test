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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.javascriptApplicationSourceCoverage = exports.javascriptApplicationSourceCoverageSchema = void 0;
var zod_1 = require("zod");
var javascriptApplicationEvidenceSchemas_js_1 = require("../javascript/javascriptApplicationEvidenceSchemas.js");
var javascriptSemanticGraphSchemas_js_1 = require("../javascript/javascriptSemanticGraphSchemas.js");
var javascriptSourceSelection_js_1 = require("../javascript/javascriptSourceSelection.js");
/** Source completeness is independent of exhausting a selected fact page. */
exports.javascriptApplicationSourceCoverageSchema = zod_1.z.strictObject({
    source_selection: javascriptSourceSelection_js_1.javaScriptSourceSelectionSchema.exactOptional(),
    application: javascriptApplicationEvidenceSchemas_js_1.applicationCoverageSchema,
    semantic: javascriptSemanticGraphSchemas_js_1.javaScriptSemanticGraphInputSchema.shape.coverage.omit({
        families: true,
    }),
    application_unknown_count: zod_1.z.number().int().nonnegative(),
    semantic_unknown_count: zod_1.z.number().int().nonnegative(),
});
/** Reuse retained coverage and count its unknowns once for every view. */
var javascriptApplicationSourceCoverage = function (analysis) {
    var _a = analysis.semantic_graph.coverage, _families = _a.families, semantic = __rest(_a, ["families"]);
    return __assign(__assign({}, (analysis.source_selection === undefined
        ? {}
        : { source_selection: analysis.source_selection })), { application: analysis.graph.coverage, semantic: semantic, application_unknown_count: analysis.graph.nodes.reduce(function (count, node) { return count + Number(node.kind === "unknown"); }, 0), semantic_unknown_count: analysis.semantic_graph.unknowns.length });
};
exports.javascriptApplicationSourceCoverage = javascriptApplicationSourceCoverage;
