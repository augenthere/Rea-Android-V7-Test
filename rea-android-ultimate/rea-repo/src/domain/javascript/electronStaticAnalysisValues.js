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
exports.collectContextBridgeMembers = exports.objectProperty = exports.boundedExpression = exports.electronStaticValue = exports.electronCalleePath = void 0;
exports.handlerKind = handlerKind;
var t = require("@babel/types");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
/** Resolve a callee only when its root has a proven Electron module identity. */
var electronCalleePath = function (callee, context) {
    var _a, _b;
    var members = [];
    var root = callee;
    while (t.isMemberExpression(root) || t.isOptionalMemberExpression(root)) {
        var member = (0, javascriptAstValues_js_1.semanticStaticPropertyName)(root.property, root.computed);
        if (member === "" || !t.isNode(root.object))
            return undefined;
        members.push(member);
        root = root.object;
    }
    var exported = (_a = context.electronBindings) === null || _a === void 0 ? void 0 : _a.get((_b = root.start) !== null && _b !== void 0 ? _b : -1);
    return exported === undefined
        ? undefined
        : __spreadArray(__spreadArray([], exported, true), members.toReversed(), true);
};
exports.electronCalleePath = electronCalleePath;
/** Preserve one literal value or the exact inert expression. */
var electronStaticValue = function (source, node) {
    var literal = literalValue(node);
    return literal.found
        ? { status: "literal", value: literal.value, expression: null }
        : {
            status: "dynamic",
            value: null,
            expression: (0, exports.boundedExpression)(source, node),
        };
};
exports.electronStaticValue = electronStaticValue;
/** Return an actionable expression without evaluating it. */
var boundedExpression = function (source, node) {
    if (node === null || node === undefined)
        return "[missing-expression]";
    var expression = (0, javascriptStaticAnalysisHelpers_js_1.sourceSlice)(source, node).trim();
    return expression === "" ? "[".concat(node.type, "]") : expression;
};
exports.boundedExpression = boundedExpression;
/** Find the effective explicit property, preserving unresolved overrides. */
var objectProperty = function (object, name) {
    if (object === undefined)
        return { status: "missing" };
    if (!t.isObjectExpression(object))
        return { status: "dynamic" };
    for (var _i = 0, _a = object.properties.toReversed(); _i < _a.length; _i++) {
        var property = _a[_i];
        if (t.isSpreadElement(property))
            return { status: "dynamic" };
        var key = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed);
        if (key === null)
            return { status: "dynamic" };
        if (key !== name)
            continue;
        return t.isObjectProperty(property)
            ? { status: "explicit", property: property }
            : { status: "dynamic" };
    }
    return { status: "missing" };
};
exports.objectProperty = objectProperty;
function handlerKind(node) {
    if (node === null || node === undefined)
        return "missing";
    if (t.isArrowFunctionExpression(node) ||
        t.isFunctionExpression(node) ||
        t.isFunctionDeclaration(node))
        return "inline-function";
    if (t.isIdentifier(node))
        return "identifier";
    if (t.isMemberExpression(node) || t.isOptionalMemberExpression(node))
        return "member-expression";
    return "dynamic-expression";
}
/** Collect statically visible dotted keys from one literal contextBridge API object. */
var collectContextBridgeMembers = function (node) {
    if (node === null || node === undefined)
        return {
            status: "missing",
            members: [],
            unknown: 0,
        };
    if (!t.isObjectExpression(node))
        return {
            status: "dynamic",
            members: [],
            unknown: 1,
        };
    var state = {
        members: [],
        unknown: 0,
    };
    collectMembersAt(node, [], state);
    var members = __spreadArray([], new Set(state.members), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
    return {
        status: "object-literal",
        members: members,
        unknown: state.unknown,
    };
};
exports.collectContextBridgeMembers = collectContextBridgeMembers;
var collectMembersAt = function (object, prefix, state) {
    if (prefix.length >= 8) {
        state.unknown += 1;
        return;
    }
    for (var _i = 0, _a = object.properties; _i < _a.length; _i++) {
        var property = _a[_i];
        if (t.isSpreadElement(property)) {
            state.unknown += 1;
            continue;
        }
        var name_1 = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed);
        if (name_1 === null) {
            state.unknown += 1;
            continue;
        }
        if (t.isObjectProperty(property) &&
            !property.computed &&
            !property.shorthand &&
            name_1 === "__proto__")
            continue;
        var segments = __spreadArray(__spreadArray([], prefix, true), [name_1], false);
        var path = segments.join(".");
        state.members.push(path);
        if (t.isObjectProperty(property) && t.isObjectExpression(property.value))
            collectMembersAt(property.value, segments, state);
    }
};
var literalValue = function (node) {
    if (node === null || node === undefined)
        return { found: false };
    var literal = (0, javascriptAstValues_js_1.readExactJavaScriptLiteral)(node);
    if (literal.found)
        return literal;
    if (t.isUnaryExpression(node, { operator: "-" }) &&
        t.isNumericLiteral(node.argument)) {
        var value = -node.argument.value;
        return Number.isFinite(value) && !Object.is(value, -0)
            ? { found: true, value: value }
            : { found: false };
    }
    return { found: false };
};
