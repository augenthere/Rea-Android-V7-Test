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
exports.collectJavaScriptExports = exports.fingerprintJavaScriptAst = void 0;
var node_crypto_1 = require("node:crypto");
var t = require("@babel/types");
var javascriptSemanticTraversal_js_1 = require("./javascriptSemanticTraversal.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
/** Derive a rename-resistant syntax fingerprint without code execution. */
var fingerprintJavaScriptAst = function (node) {
    var tokens = [];
    (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(node, {
        enter: function (current) {
            tokens.push.apply(tokens, semanticTokens(current));
            return undefined;
        },
    });
    return (0, node_crypto_1.createHash)("sha256").update(JSON.stringify(tokens)).digest("hex");
};
exports.fingerprintJavaScriptAst = fingerprintJavaScriptAst;
/** Collect statically declared CommonJS/bundler export names from one factory. */
var collectJavaScriptExports = function (node, bindings) {
    var _a;
    var exports = new Set();
    var parameter = t.isFunction(node)
        ? (0, javascriptAstValues_js_1.runtimeFunctionParameters)(node)[1]
        : undefined;
    var factoryExports = bindings !== undefined && t.isFunction(node) && t.isIdentifier(parameter)
        ? (_a = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(bindings, parameter, parameter.name)) === null || _a === void 0 ? void 0 : _a.bindingId
        : undefined;
    var isExportsAlias = function (reference) {
        var _a;
        if (!t.isIdentifier(reference))
            return false;
        if (factoryExports === undefined)
            return reference.name === "exports";
        return (bindings !== undefined &&
            ((_a = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(bindings, reference, reference.name)) === null || _a === void 0 ? void 0 : _a.bindingId) === factoryExports);
    };
    (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(node, {
        enter: function (current) {
            if (t.isAssignmentExpression(current))
                collectAssignmentExports(current.left, current.right, exports, isExportsAlias);
            if (t.isCallExpression(current))
                collectCallExports(current, exports, isExportsAlias);
            return undefined;
        },
    });
    return {
        values: __spreadArray([], exports, true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints),
    };
};
exports.collectJavaScriptExports = collectJavaScriptExports;
var semanticTokens = function (node) {
    var tokens = ["node:".concat(node.type)];
    if (t.isStringLiteral(node))
        tokens.push("string:".concat(node.value));
    else if (t.isBigIntLiteral(node))
        tokens.push("bigint:".concat(String(node.value)));
    else if (t.isDirectiveLiteral(node))
        tokens.push("directive:".concat(node.value));
    else if (t.isNumericLiteral(node))
        tokens.push("number:".concat(String(node.value)));
    else if (t.isBooleanLiteral(node))
        tokens.push("boolean:".concat(String(node.value)));
    else if (t.isRegExpLiteral(node))
        tokens.push("regexp:".concat(node.pattern, "/").concat(node.flags));
    else if (t.isTemplateElement(node))
        tokens.push("template:".concat(JSON.stringify(node.value)));
    else if (t.isBinaryExpression(node) ||
        t.isLogicalExpression(node) ||
        t.isUnaryExpression(node) ||
        t.isUpdateExpression(node) ||
        t.isAssignmentExpression(node))
        tokens.push("operator:".concat(node.operator));
    if (t.isUpdateExpression(node))
        tokens.push("prefix:".concat(String(node.prefix)));
    if (t.isVariableDeclaration(node))
        tokens.push("kind:".concat(node.kind));
    if (t.isFunction(node)) {
        tokens.push("async:".concat(String(node.async)));
        tokens.push("generator:".concat(String(node.generator)));
    }
    if (t.isObjectMethod(node))
        tokens.push("kind:".concat(node.kind));
    if (t.isClassMethod(node) || t.isClassPrivateMethod(node)) {
        tokens.push("kind:".concat(node.kind));
        tokens.push("static:".concat(String(node.static)));
    }
    if (t.isClassProperty(node) ||
        t.isClassPrivateProperty(node) ||
        t.isClassAccessorProperty(node))
        tokens.push("static:".concat(String(node.static)));
    if (t.isMemberExpression(node) || t.isOptionalMemberExpression(node)) {
        // A computed identifier names a local binding, not a fixed member.
        tokens.push("computed:".concat(String(node.computed)));
        if (!node.computed) {
            var property = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(node.property, false);
            if (property !== null)
                tokens.push("property:".concat(property));
        }
    }
    if (t.isObjectProperty(node) ||
        t.isObjectMethod(node) ||
        t.isClassMethod(node) ||
        t.isClassProperty(node) ||
        t.isClassAccessorProperty(node)) {
        tokens.push("computed:".concat(String(node.computed)));
        if (!node.computed) {
            var key = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(node.key, false);
            if (key !== null)
                tokens.push("key:".concat(key));
        }
    }
    return tokens;
};
var collectAssignmentExports = function (left, right, output, isExportsAlias) {
    var path = memberPath(left);
    if (path === null)
        return;
    var root = memberRoot(left);
    var exportsAlias = isExportsAlias(root);
    // Rebinding the CommonJS alias does not replace module.exports.
    if (path.length === 1 && exportsAlias)
        return;
    var exportOffset = exportsAlias
        ? 1
        : path[0] === "module" && path[1] === "exports"
            ? 2
            : null;
    if (exportOffset === null)
        return;
    if (path.length === exportOffset) {
        if (t.isObjectExpression(right))
            collectObjectKeys(right, output);
        else
            addExport(output, "default");
        return;
    }
    // A CommonJS export assignment exposes the first property below the
    // exports object. Deeper writes mutate that exported value, rather than
    // creating an export whose name is the dotted member path.
    addExport(output, path[exportOffset]);
};
var collectCallExports = function (call, output, isExportsAlias) {
    var callee = memberPath(call.callee);
    if (callee === null)
        return;
    var definePropertyCall = callee.length === 2 &&
        callee[0] === "Object" &&
        callee[1] === "defineProperty";
    var declarationCall = callee.length >= 2 && callee.at(-1) === "d";
    if (!definePropertyCall && !declarationCall)
        return;
    var targetNode = call.arguments[0];
    var target = memberPath(targetNode);
    var exportTarget = isExportsAlias(targetNode !== null && targetNode !== void 0 ? targetNode : null) ||
        (target !== null &&
            target.length === 2 &&
            target[0] === "module" &&
            target[1] === "exports");
    if (!exportTarget)
        return;
    if (definePropertyCall) {
        var name_1 = (0, javascriptStaticAnalysisHelpers_js_1.stringValue)(call.arguments[1]);
        if (name_1 !== undefined)
            addExport(output, name_1);
        return;
    }
    var declarations = call.arguments[1];
    if (t.isObjectExpression(declarations))
        collectObjectKeys(declarations, output);
};
var memberRoot = function (node) {
    var current = node;
    while (current !== null &&
        current !== undefined &&
        (t.isMemberExpression(current) || t.isOptionalMemberExpression(current)))
        current = current.object;
    return current !== null && current !== void 0 ? current : null;
};
var collectObjectKeys = function (object, output) {
    for (var _i = 0, _a = object.properties; _i < _a.length; _i++) {
        var property = _a[_i];
        if (!t.isObjectProperty(property) && !t.isObjectMethod(property))
            continue;
        var name_2 = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed);
        // In an object literal, a non-computed `__proto__: value` sets the
        // prototype instead of creating an own property. Shorthand, computed,
        // and method forms do create own properties.
        if (name_2 !== null &&
            !(t.isObjectProperty(property) &&
                !property.computed &&
                !property.shorthand &&
                name_2 === "__proto__"))
            addExport(output, name_2);
    }
};
var addExport = function (output, name) {
    output.add(name);
};
var memberPath = function (node) {
    var properties = [];
    var current = node;
    while (current !== undefined &&
        current !== null &&
        (t.isMemberExpression(current) || t.isOptionalMemberExpression(current))) {
        var property = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(current.property, current.computed);
        if (property === null)
            return null;
        properties.push(property);
        current = current.object;
    }
    if (current === undefined || current === null)
        return null;
    var root = t.isIdentifier(current)
        ? current.name
        : t.isThisExpression(current)
            ? "this"
            : null;
    return root === null ? null : __spreadArray([root], properties.reverse(), true);
};
