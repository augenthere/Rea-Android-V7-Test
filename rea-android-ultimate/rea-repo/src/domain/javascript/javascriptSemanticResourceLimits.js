"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.semanticResourceLimitReason = exports.semanticResourceLimitUnknown = exports.exceedsSemanticTemplateByteBudget = exports.exceedsSemanticPrimitiveAdditionByteBudget = exports.exceedsSemanticPrimitiveStringByteBudget = exports.SEMANTIC_PRIMITIVE_JSON_BYTES_LIMIT = exports.SEMANTIC_GETTER_EXPANSION_LIMIT = exports.SEMANTIC_EXPRESSION_DEPTH_LIMIT = exports.SEMANTIC_PRIMITIVE_CANDIDATE_LIMIT = void 0;
/** Maximum distinct alternatives retained in one normalized primitive value. */
exports.SEMANTIC_PRIMITIVE_CANDIDATE_LIMIT = 256;
/** Maximum active expression nesting during inert semantic evaluation. */
exports.SEMANTIC_EXPRESSION_DEPTH_LIMIT = 256;
/** Getter jobs and local result work retained in one precise query. */
exports.SEMANTIC_GETTER_EXPANSION_LIMIT = 512;
/** Bound normalized strings and transient keys independently of transport limits. */
exports.SEMANTIC_PRIMITIVE_JSON_BYTES_LIMIT = 1048576;
var RESOURCE_LIMIT_REASON = {
    "primitive-candidates": "Primitive candidate budget exceeded (maximum 256 alternatives).",
    "primitive-bytes": "Primitive string-byte budget exceeded (maximum 1048576 estimated JSON bytes).",
    "expression-depth": "Semantic expression depth budget exceeded (maximum 256 nested expressions).",
    "getter-expansion": "Getter expansion was conservatively bounded (maximum 512 scheduled states or a growing receiver cycle).",
};
/** Check UTF-16 length against worst-case JSON escaping without flattening. */
var jsonStringBytesFromLength = function (codeUnits) {
    return codeUnits * 6 + 2;
};
/** Bound string payload before JSON key serialization or candidate creation. */
var exceedsSemanticPrimitiveStringByteBudget = function (strings) {
    var total = 0;
    for (var _i = 0, strings_1 = strings; _i < strings_1.length; _i++) {
        var value = strings_1[_i];
        total += jsonStringBytesFromLength(value.length);
        if (total > exports.SEMANTIC_PRIMITIVE_JSON_BYTES_LIMIT)
            return true;
    }
    return false;
};
exports.exceedsSemanticPrimitiveStringByteBudget = exceedsSemanticPrimitiveStringByteBudget;
/** Bound all outputs of a primitive addition before concatenating any. */
var exceedsSemanticPrimitiveAdditionByteBudget = function (left, right) {
    var total = 0;
    for (var _i = 0, left_1 = left; _i < left_1.length; _i++) {
        var leftValue = left_1[_i];
        for (var _a = 0, right_1 = right; _a < right_1.length; _a++) {
            var rightValue = right_1[_a];
            if (typeof leftValue !== "string" && typeof rightValue !== "string")
                continue;
            var length_1 = String(leftValue).length + String(rightValue).length;
            total += jsonStringBytesFromLength(length_1);
            if (total > exports.SEMANTIC_PRIMITIVE_JSON_BYTES_LIMIT)
                return true;
        }
    }
    return false;
};
exports.exceedsSemanticPrimitiveAdditionByteBudget = exceedsSemanticPrimitiveAdditionByteBudget;
/** Bound template interpolation outputs before creating concatenated strings. */
var exceedsSemanticTemplateByteBudget = function (prefixes, suffixes) {
    var total = 0;
    for (var _i = 0, prefixes_1 = prefixes; _i < prefixes_1.length; _i++) {
        var prefix = prefixes_1[_i];
        for (var _a = 0, suffixes_1 = suffixes; _a < suffixes_1.length; _a++) {
            var suffix = suffixes_1[_a];
            total += jsonStringBytesFromLength(prefix.length + suffix.length);
            if (total > exports.SEMANTIC_PRIMITIVE_JSON_BYTES_LIMIT)
                return true;
        }
    }
    return false;
};
exports.exceedsSemanticTemplateByteBudget = exceedsSemanticTemplateByteBudget;
/** Make an explicit unknown value tagged with the semantic resource bound. */
var semanticResourceLimitUnknown = function (resourceLimit) { return ({
    status: "unknown",
    reason: RESOURCE_LIMIT_REASON[resourceLimit],
    resourceLimit: resourceLimit,
}); };
exports.semanticResourceLimitUnknown = semanticResourceLimitUnknown;
/** Display label for one stable resource classification. */
var semanticResourceLimitReason = function (resourceLimit) { return RESOURCE_LIMIT_REASON[resourceLimit]; };
exports.semanticResourceLimitReason = semanticResourceLimitReason;
