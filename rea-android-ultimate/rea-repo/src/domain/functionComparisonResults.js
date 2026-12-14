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
exports.summarize = exports.overallStatus = exports.unresolvedDimension = exports.dimensionResult = void 0;
var canonicalDigest_js_1 = require("./canonicalDigest.js");
var dimensionResult = function (input) {
    var context = {
        dimension: input.dimension,
        left_digest: digest(input.left),
        right_digest: digest(input.right),
        left_count: input.leftCount,
        right_count: input.rightCount,
        text_delta: input.textDelta,
        evidence_links: __spreadArray([], input.links, true),
        limitations: __spreadArray([], input.limitations, true),
    };
    if (input.status === "unchanged")
        return __assign(__assign({}, context), { status: "unchanged", conclusion_kind: "derived_relationship" });
    return __assign(__assign({}, context), { status: "changed", conclusion_kind: input.providersDiffer
            ? "contradiction"
            : "derived_relationship" });
};
exports.dimensionResult = dimensionResult;
var unresolvedDimension = function (input) { return ({
    dimension: input.dimension,
    status: "unknown",
    left_digest: null,
    right_digest: null,
    left_count: input.leftCount,
    right_count: input.rightCount,
    text_delta: null,
    conclusion_kind: "unresolved_branch",
    evidence_links: __spreadArray([], input.links, true),
    limitations: __spreadArray([], input.limitations, true),
}); };
exports.unresolvedDimension = unresolvedDimension;
var overallStatus = function (dimensions, match) {
    if (match === "mismatched")
        return "changed";
    if (match === "ambiguous")
        return "unknown";
    if (dimensions.some(function (_a) {
        var status = _a.status;
        return status === "changed";
    }))
        return "changed";
    if (dimensions.some(function (_a) {
        var status = _a.status;
        return status === "unknown";
    }))
        return "unknown";
    return "unchanged";
};
exports.overallStatus = overallStatus;
var summarize = function (dimensions) { return ({
    unchanged: dimensions.filter(function (_a) {
        var status = _a.status;
        return status === "unchanged";
    }).length,
    changed: dimensions.filter(function (_a) {
        var status = _a.status;
        return status === "changed";
    }).length,
    unknown: dimensions.filter(function (_a) {
        var status = _a.status;
        return status === "unknown";
    }).length,
}); };
exports.summarize = summarize;
var digest = function (value) {
    return (0, canonicalDigest_js_1.digestCanonicalValue)(value, "Function comparison");
};
