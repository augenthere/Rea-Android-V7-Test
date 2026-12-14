"use strict";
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
exports.semanticPrimitiveCandidates = exports.semanticPrimitiveSet = void 0;
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var javascriptSemanticProvenance_js_1 = require("./javascriptSemanticProvenance.js");
var javascriptSemanticResourceLimits_js_1 = require("./javascriptSemanticResourceLimits.js");
/** Normalize one bounded collection of possible primitive values. */
var semanticPrimitiveSet = function (values) {
    var uniqueValues;
    for (var _i = 0, values_1 = values; _i < values_1.length; _i++) {
        var value = values_1[_i];
        if (typeof value === "number" && !Number.isFinite(value))
            return {
                status: "unknown",
                reason: "Nonfinite numbers are outside the JSON primitive lattice.",
            };
        if (typeof value === "number" && Object.is(value, -0))
            return {
                status: "unknown",
                reason: "Negative zero cannot be preserved by JSON primitive evidence.",
            };
        // The common literal path needs validation, but no deduplication, sorting
        // or canonical-key allocation. Check strings before retaining the value.
        if (values.length === 1)
            return typeof value === "string" &&
                (0, javascriptSemanticResourceLimits_js_1.exceedsSemanticPrimitiveStringByteBudget)([value])
                ? (0, javascriptSemanticResourceLimits_js_1.semanticResourceLimitUnknown)("primitive-bytes")
                : { status: "literal", value: value };
        uniqueValues !== null && uniqueValues !== void 0 ? uniqueValues : (uniqueValues = new Set());
        uniqueValues.add(value);
        if (uniqueValues.size > javascriptSemanticResourceLimits_js_1.SEMANTIC_PRIMITIVE_CANDIDATE_LIMIT)
            return (0, javascriptSemanticResourceLimits_js_1.semanticResourceLimitUnknown)("primitive-candidates");
    }
    if (uniqueValues === undefined)
        return { status: "union", values: [] };
    if ((0, javascriptSemanticResourceLimits_js_1.exceedsSemanticPrimitiveStringByteBudget)(__spreadArray([], uniqueValues, true).flatMap(function (value) {
        return typeof value === "string" ? [value] : [];
    })))
        return (0, javascriptSemanticResourceLimits_js_1.semanticResourceLimitUnknown)("primitive-bytes");
    var unique = __spreadArray([], uniqueValues, true).map(function (value) { return ({ key: (0, javascriptSemanticProvenance_js_1.semanticPrimitiveKey)(value), value: value }); })
        .sort(function (left, right) { return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.key, right.key); })
        .map(function (_a) {
        var value = _a.value;
        return value;
    });
    var only = unique[0];
    return unique.length === 1 && only !== undefined
        ? { status: "literal", value: only }
        : { status: "union", values: unique };
};
exports.semanticPrimitiveSet = semanticPrimitiveSet;
/** Read the primitive candidates retained in one lattice value. */
var semanticPrimitiveCandidates = function (value) {
    return value.status === "literal"
        ? [value.value]
        : value.status === "union"
            ? value.values
            : null;
};
exports.semanticPrimitiveCandidates = semanticPrimitiveCandidates;
