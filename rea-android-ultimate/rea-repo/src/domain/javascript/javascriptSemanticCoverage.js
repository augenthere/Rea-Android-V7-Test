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
Object.defineProperty(exports, "__esModule", { value: true });
exports.semanticReturnCoverage = exports.semanticResourceLimitCoverage = exports.semanticCoverageResourceLimits = exports.semanticCoverage = void 0;
var javascriptSemanticResourceLimits_js_1 = require("./javascriptSemanticResourceLimits.js");
/** Classify whole-file semantic coverage from parsing and value bounds. */
var semanticCoverage = function (parserPartial, resourceLimits) {
    if (resourceLimits === void 0) { resourceLimits = []; }
    return resourceLimits.length > 0
        ? { status: "partial", omittedCount: null, resourceLimits: resourceLimits }
        : { status: parserPartial ? "partial" : "complete", omittedCount: 0 };
};
exports.semanticCoverage = semanticCoverage;
/** Read typed resource-limit classifications from any coverage state. */
var semanticCoverageResourceLimits = function (coverage) { var _a; return (_a = coverage.resourceLimits) !== null && _a !== void 0 ? _a : []; };
exports.semanticCoverageResourceLimits = semanticCoverageResourceLimits;
var semanticResourceBounds = {
    "primitive-candidates": {
        value: javascriptSemanticResourceLimits_js_1.SEMANTIC_PRIMITIVE_CANDIDATE_LIMIT,
        unit: "items",
    },
    "primitive-bytes": {
        value: javascriptSemanticResourceLimits_js_1.SEMANTIC_PRIMITIVE_JSON_BYTES_LIMIT,
        unit: "bytes",
    },
    "expression-depth": {
        value: javascriptSemanticResourceLimits_js_1.SEMANTIC_EXPRESSION_DEPTH_LIMIT,
        unit: "depth",
    },
    "getter-expansion": {
        value: javascriptSemanticResourceLimits_js_1.SEMANTIC_GETTER_EXPANSION_LIMIT,
        unit: "items",
    },
};
/** Map semantic evaluator bounds to their caller-visible application coverage. */
var semanticResourceLimitCoverage = function (resourceLimits) {
    return resourceLimits.map(function (resourceLimit) { return (__assign({ name: "javascript_semantic_".concat(resourceLimit.replaceAll("-", "_")) }, semanticResourceBounds[resourceLimit])); });
};
exports.semanticResourceLimitCoverage = semanticResourceLimitCoverage;
/** Classify one callable's direct-return coverage. */
var semanticReturnCoverage = function (retainedCount, parserPartial) { return ({
    status: parserPartial ? "partial" : "complete",
    retainedCount: retainedCount,
    omittedCount: 0,
}); };
exports.semanticReturnCoverage = semanticReturnCoverage;
