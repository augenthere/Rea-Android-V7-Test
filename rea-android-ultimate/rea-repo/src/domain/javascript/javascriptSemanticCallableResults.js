"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.semanticCallableResultExpressions = void 0;
var t = require("@babel/types");
var javascriptSemanticTraversal_js_1 = require("./javascriptSemanticTraversal.js");
/** Collect direct result syntax without executing or evaluating a callable. */
var semanticCallableResultExpressions = function (callable) {
    var _a, _b;
    if (t.isArrowFunctionExpression(callable) &&
        !t.isBlockStatement(callable.body))
        return [
            {
                node: callable.body,
                site: callable.body,
                kind: "return",
                delegated: false,
            },
        ];
    if (!t.isFunction(callable))
        return [];
    var output = [];
    var pending = (0, javascriptSemanticTraversal_js_1.childNodes)(callable.body).reverse();
    while (pending.length > 0) {
        var node = pending.pop();
        if (node === undefined || t.isFunction(node) || t.isClass(node))
            continue;
        if (t.isReturnStatement(node)) {
            output.push({
                node: (_a = node.argument) !== null && _a !== void 0 ? _a : null,
                site: node,
                kind: "return",
                delegated: false,
            });
        }
        if (t.isYieldExpression(node))
            output.push({
                node: (_b = node.argument) !== null && _b !== void 0 ? _b : null,
                site: node,
                kind: "yield",
                delegated: node.delegate,
            });
        for (var _i = 0, _c = (0, javascriptSemanticTraversal_js_1.childNodes)(node).reverse(); _i < _c.length; _i++) {
            var child = _c[_i];
            pending.push(child);
        }
    }
    return output;
};
exports.semanticCallableResultExpressions = semanticCallableResultExpressions;
