"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.semanticBranchMayBeSkipped = exports.delayedInstanceFieldValue = exports.semanticIterationCardinality = void 0;
var t = require("@babel/types");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var preserveGrouping = { stopAtParentheses: true };
/** Exact source-only cardinality for literal loop heads. */
var semanticIterationCardinality = function (loop, prototypeMayAffectEnumeration) {
    var iterable = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(loop.right).node;
    var literal = (0, javascriptAstValues_js_1.readExactJavaScriptLiteral)(iterable);
    if (t.isForOfStatement(loop)) {
        if (prototypeMayAffectEnumeration !== false)
            return "unknown";
        if (t.isArrayExpression(iterable)) {
            if (iterable.elements.length === 0)
                return "empty";
            if (iterable.elements.some(function (element) { return element === null || !t.isSpreadElement(element); }))
                return "nonempty";
            return "unknown";
        }
        if (literal.found && typeof literal.value === "string")
            return literal.value.length === 0 ? "empty" : "nonempty";
        return "unknown";
    }
    if (t.isObjectExpression(iterable)) {
        var prototype = void 0;
        for (var _i = 0, _a = iterable.properties; _i < _a.length; _i++) {
            var property = _a[_i];
            if (t.isSpreadElement(property))
                return "unknown";
            var key = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed);
            if (t.isObjectProperty(property) &&
                !property.computed &&
                !property.shorthand &&
                key === "__proto__") {
                prototype = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(property.value).node;
                continue;
            }
            if (key === null)
                return "unknown";
            return "nonempty";
        }
        if (t.isNullLiteral(prototype))
            return "empty";
        if (prototype !== undefined && !(0, javascriptAstValues_js_1.readExactJavaScriptLiteral)(prototype).found)
            return "unknown";
        return prototypeMayAffectEnumeration === false ? "empty" : "unknown";
    }
    if (literal.found && literal.value === null)
        return "empty";
    if (literal.found &&
        typeof literal.value === "string" &&
        literal.value.length > 0)
        return "nonempty";
    if (literal.found)
        return prototypeMayAffectEnumeration === false ? "empty" : "unknown";
    return "unknown";
};
exports.semanticIterationCardinality = semanticIterationCardinality;
/** Instance values run on construction; their computed keys run at definition. */
var delayedInstanceFieldValue = function (parent, child) {
    return (t.isClassProperty(parent) ||
        t.isClassPrivateProperty(parent) ||
        t.isClassAccessorProperty(parent)) &&
        !parent.static &&
        parent.value === child;
};
exports.delayedInstanceFieldValue = delayedInstanceFieldValue;
/** Shared branch facts for binding writes and their possible execution positions. */
var semanticBranchMayBeSkipped = function (parent, child) {
    if ((0, exports.delayedInstanceFieldValue)(parent, child))
        return true;
    if (t.isIfStatement(parent))
        return child === parent.consequent || child === parent.alternate;
    if (t.isSwitchCase(parent))
        return true;
    if (t.isTryStatement(parent))
        return child === parent.block || child === parent.handler;
    if (t.isForStatement(parent))
        return child === parent.body || child === parent.update;
    if (t.isWhileStatement(parent))
        return child === parent.body;
    if (t.isDoWhileStatement(parent))
        return child === parent.test;
    if (t.isForInStatement(parent) || t.isForOfStatement(parent))
        return child === parent.left || child === parent.body;
    if (t.isLogicalExpression(parent))
        return child === parent.right;
    if (t.isAssignmentPattern(parent))
        return child === parent.right;
    if (t.isAssignmentExpression(parent))
        return (["&&=", "||=", "??="].includes(parent.operator) && child === parent.right);
    if (t.isConditionalExpression(parent))
        return child === parent.consequent || child === parent.alternate;
    if (t.isOptionalCallExpression(parent) || t.isCallExpression(parent))
        return (parent.arguments.includes(child) &&
            ((t.isOptionalCallExpression(parent) && parent.optional) ||
                optionalChainMayShortCircuit(parent.callee)));
    if (t.isOptionalMemberExpression(parent))
        return (parent.computed &&
            child === parent.property &&
            (parent.optional || optionalChainMayShortCircuit(parent.object)));
    return false;
};
exports.semanticBranchMayBeSkipped = semanticBranchMayBeSkipped;
var optionalChainMayShortCircuit = function (expression) {
    var _a;
    var current = expression;
    while (true) {
        // Parentheses terminate optional-chain short-circuiting. In particular,
        // `(foo?.bar)(arg)` evaluates arg before attempting the call.
        if (((_a = current.extra) === null || _a === void 0 ? void 0 : _a.parenthesized) === true)
            return false;
        var unwrapped = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(current, preserveGrouping).node;
        if (unwrapped !== current) {
            current = unwrapped;
            continue;
        }
        if (t.isOptionalMemberExpression(current)) {
            if (current.optional)
                return true;
            current = current.object;
        }
        else if (t.isMemberExpression(current))
            current = current.object;
        else if (t.isOptionalCallExpression(current)) {
            if (current.optional)
                return true;
            current = current.callee;
        }
        else if (t.isCallExpression(current))
            current = current.callee;
        else
            return false;
    }
};
