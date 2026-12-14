"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.symbolicDefiniteExit = exports.symbolicLogicalRight = void 0;
var t = require("@babel/types");
var javascriptSymbolicValues_js_1 = require("./javascriptSymbolicValues.js");
/** Whether short-circuit evaluation reaches the right operand; unknown stays unknown. */
var symbolicLogicalRight = function (operator, left) {
    if (left.kind === "namespace" && left.runtimeValueUnknown)
        return undefined;
    if (left.kind === "union") {
        var choices_1 = left.values.map(function (value) {
            return (0, exports.symbolicLogicalRight)(operator, value);
        });
        return choices_1.length > 0 &&
            choices_1.every(function (choice) { return choice === choices_1[0]; })
            ? choices_1[0]
            : undefined;
    }
    if (operator === "??") {
        if (left.kind === "literal")
            return left.value === null || left.value === undefined;
        return [
            "function",
            "object",
            "namespace",
            "array",
            "record",
            "loader",
            "promise",
            "iterator",
        ].includes(left.kind)
            ? false
            : undefined;
    }
    var truth = (0, javascriptSymbolicValues_js_1.symbolicTruth)(left);
    return truth === undefined ? undefined : operator === "&&" ? truth : !truth;
};
exports.symbolicLogicalRight = symbolicLogicalRight;
/** Only definite synchronous exits; unsupported control flow stays unknown. */
var symbolicDefiniteExit = function (node, depth) {
    if (depth === void 0) { depth = 0; }
    if (!node || depth >= 128)
        return false;
    if (t.isReturnStatement(node) || t.isThrowStatement(node))
        return true;
    if (t.isBlockStatement(node))
        return node.body.some(function (child) { return (0, exports.symbolicDefiniteExit)(child, depth + 1); });
    return (t.isIfStatement(node) &&
        (0, exports.symbolicDefiniteExit)(node.consequent, depth + 1) &&
        (0, exports.symbolicDefiniteExit)(node.alternate, depth + 1));
};
exports.symbolicDefiniteExit = symbolicDefiniteExit;
