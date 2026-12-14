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
exports.redactExplicitText = void 0;
/** Replace caller-declared literal text values without guessing sensitivity from names. */
var redactExplicitText = function (value, sensitiveValues) {
    var _a;
    var literals = __spreadArray([], new Set(sensitiveValues), true).filter(function (literal) { return literal !== ""; });
    var replacement = (_a = ["[REDACTED]", "…", ""].find(function (candidate) {
        return literals.every(function (literal) { return !candidate.includes(literal); });
    })) !== null && _a !== void 0 ? _a : "";
    var result = value;
    for (var _i = 0, _b = literals.sort(function (left, right) { return right.length - left.length; }); _i < _b.length; _i++) {
        var literal = _b[_i];
        result = result.replaceAll(literal, replacement);
    }
    // Replacement boundaries can form another declaration; exclude that text.
    return literals.some(function (literal) { return result.includes(literal); }) ? "" : result;
};
exports.redactExplicitText = redactExplicitText;
