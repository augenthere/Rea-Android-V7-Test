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
exports.symbolicConditionsUnresolved = exports.symbolicCondition = exports.symbolicTruth = exports.symbolicUnion = exports.symbolicVariants = exports.symbolicUnknown = void 0;
var symbolicUnknown = function (reason) { return ({
    kind: "unknown",
    reason: reason,
}); };
exports.symbolicUnknown = symbolicUnknown;
var symbolicVariants = function (value) {
    return value.kind === "union" ? value.values : [value];
};
exports.symbolicVariants = symbolicVariants;
var symbolicUnion = function (values) {
    var unique = __spreadArray([], new Set(values.flatMap(exports.symbolicVariants)), true);
    return unique.length === 1 ? unique[0] : { kind: "union", values: unique };
};
exports.symbolicUnion = symbolicUnion;
var symbolicTruth = function (value) {
    if (value.kind === "namespace" && value.runtimeValueUnknown)
        return undefined;
    if (value.kind === "union") {
        var choices_1 = value.values.map(exports.symbolicTruth);
        return choices_1.length > 0 &&
            choices_1.every(function (choice) { return choice === choices_1[0]; })
            ? choices_1[0]
            : undefined;
    }
    return value.kind === "literal"
        ? Boolean(value.value)
        : [
            "function",
            "object",
            "namespace",
            "array",
            "record",
            "loader",
            "promise",
            "iterator",
        ].includes(value.kind)
            ? true
            : undefined;
};
exports.symbolicTruth = symbolicTruth;
/** Attach selection predicates to values while preserving their representation. */
var symbolicCondition = function (value, condition) {
    var _a;
    if (value.kind === "union")
        return (0, exports.symbolicUnion)(value.values.map(function (variant) { return (0, exports.symbolicCondition)(variant, condition); }));
    return __assign(__assign({}, value), { conditions: __spreadArray(__spreadArray([], ((_a = value.conditions) !== null && _a !== void 0 ? _a : []), true), [condition], false) });
};
exports.symbolicCondition = symbolicCondition;
var symbolicConditionsUnresolved = function (value) {
    if (value.kind === "union")
        return (0, exports.symbolicUnion)(value.values.map(exports.symbolicConditionsUnresolved));
    return __assign(__assign({}, value), { conditionUnresolved: true });
};
exports.symbolicConditionsUnresolved = symbolicConditionsUnresolved;
