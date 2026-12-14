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
exports.parseAnalysisViewResult = void 0;
var inputIssueProjection_js_1 = require("../inputIssueProjection.js");
var result_js_1 = require("../result.js");
/** Parse a parent's result with its owning schema; issues point into the view source. */
var parseAnalysisViewResult = function (schema, parent) {
    var parsed = schema.safeParse(parent.normalizedResult);
    if (parsed.success)
        return (0, result_js_1.ok)(parsed.data);
    return (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)("inspect_analysis_view", parsed.error.issues.map(function (issue) { return (__assign(__assign({}, issue), { path: __spreadArray(["source", "normalized_result"], issue.path, true) })); }), { source: { normalized_result: parent.normalizedResult } }, { cause: parsed.error }));
};
exports.parseAnalysisViewResult = parseAnalysisViewResult;
