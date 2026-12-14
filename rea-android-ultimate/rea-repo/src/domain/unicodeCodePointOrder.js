"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.compositeKey = exports.compareUnicodeCodePoints = void 0;
/** Compare strings lexicographically by Unicode code point, independent of locale. */
var compareUnicodeCodePoints = function (left, right) {
    var _a, _b;
    var leftIndex = 0;
    var rightIndex = 0;
    while (leftIndex < left.length && rightIndex < right.length) {
        var leftPoint = (_a = left.codePointAt(leftIndex)) !== null && _a !== void 0 ? _a : 0;
        var rightPoint = (_b = right.codePointAt(rightIndex)) !== null && _b !== void 0 ? _b : 0;
        var difference = leftPoint - rightPoint;
        if (difference !== 0)
            return difference;
        leftIndex += leftPoint > 0xffff ? 2 : 1;
        rightIndex += rightPoint > 0xffff ? 2 : 1;
    }
    if (leftIndex === left.length && rightIndex === right.length)
        return 0;
    return leftIndex === left.length ? -1 : 1;
};
exports.compareUnicodeCodePoints = compareUnicodeCodePoints;
/**
 * Collision-free composite key for deduplication/sorting. `\0`-joins
 * collide when any component contains NUL (valid in JS property names);
 * a JSON tuple escapes every component. Single owner for composite keys.
 */
var compositeKey = function (parts) {
    return JSON.stringify(parts);
};
exports.compositeKey = compositeKey;
