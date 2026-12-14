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
exports.resolveJavaScriptIntrinsicInvocation = exports.expandJavaScriptInvocationArguments = void 0;
var t = require("@babel/types");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
/** Expand only literal array spreads whose positional arguments are all known. */
var expandJavaScriptInvocationArguments = function (arguments_) {
    var expanded = [];
    var pending = __spreadArray([], arguments_, true).reverse();
    while (pending.length > 0) {
        var argument = pending.pop();
        if (argument === undefined)
            break;
        var array = t.isSpreadElement(argument)
            ? (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(argument.argument).node
            : undefined;
        if (t.isArrayExpression(array) &&
            array.elements.every(function (element) { return t.isExpression(element) || t.isSpreadElement(element); }))
            for (var index = array.elements.length - 1; index >= 0; index -= 1) {
                var element = array.elements[index];
                if (element !== null && element !== undefined)
                    pending.push(element);
            }
        else
            expanded.push(argument);
    }
    return expanded;
};
exports.expandJavaScriptInvocationArguments = expandJavaScriptInvocationArguments;
var arrayArguments = function (node) {
    var array = node === undefined ? undefined : (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
    if (!t.isArrayExpression(array) ||
        array.elements.some(function (element) { return element === null; }))
        return undefined;
    var expanded = (0, exports.expandJavaScriptInvocationArguments)(array.elements.filter(function (element) { return element !== null; }));
    return expanded.every(function (element) { return t.isExpression(element); })
        ? expanded.filter(function (element) {
            return t.isExpression(element);
        })
        : undefined;
};
var invocationArguments = function (method, arguments_) {
    return t.isSpreadElement(arguments_ === null || arguments_ === void 0 ? void 0 : arguments_[0])
        ? undefined
        : method === "apply"
            ? arrayArguments(arguments_ === null || arguments_ === void 0 ? void 0 : arguments_[1])
            : arguments_ === null || arguments_ === void 0 ? void 0 : arguments_.slice(1);
};
/**
 * Normalize known invocation syntax once, retaining bound argument prefixes.
 * Binding a function alone is not a write; only its eventual call is examined.
 */
var resolveJavaScriptIntrinsicInvocation = function (node, intrinsicPath, boundIntrinsic, intrinsicReadChanged) {
    var visited = new Set();
    var callee = node.callee;
    var arguments_ = (0, exports.expandJavaScriptInvocationArguments)(node.arguments);
    var receiver;
    var explicitReceiver = false;
    for (;;) {
        callee = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(callee).node;
        if (t.isSequenceExpression(callee)) {
            var finalExpression = callee.expressions.at(-1);
            if (finalExpression === undefined)
                return undefined;
            // The comma operator returns the final value without its member receiver.
            // Keep that lost receiver explicit so intrinsic call/apply stays unknown.
            explicitReceiver = true;
            callee = finalExpression;
            continue;
        }
        if (visited.has(callee))
            return undefined;
        visited.add(callee);
        var path = intrinsicPath(callee);
        if (path !== undefined && intrinsicReadChanged(callee, path))
            return { kind: "opaque", path: path, arguments: undefined };
        if (path === undefined) {
            if (t.isMemberExpression(callee) ||
                t.isOptionalMemberExpression(callee)) {
                var method_1 = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(callee.property, callee.computed);
                if (method_1 === "call" || method_1 === "apply") {
                    var bound_1 = boundIntrinsic(callee.object);
                    if (bound_1 !== undefined &&
                        intrinsicReadChanged(callee, __spreadArray(__spreadArray([], bound_1.path, true), [method_1], false)))
                        return { kind: "opaque", path: bound_1.path, arguments: undefined };
                    receiver = arguments_ === null || arguments_ === void 0 ? void 0 : arguments_[0];
                    explicitReceiver = true;
                    callee = callee.object;
                    arguments_ = invocationArguments(method_1, arguments_);
                    continue;
                }
            }
            var bound = boundIntrinsic(callee);
            if (bound === undefined)
                return undefined;
            if (bound.kind === "opaque")
                return bound;
            path = bound.path;
            receiver = bound.receiver;
            explicitReceiver = true;
            arguments_ =
                bound.arguments === undefined
                    ? undefined
                    : __spreadArray(__spreadArray([], bound.arguments, true), (arguments_ !== null && arguments_ !== void 0 ? arguments_ : []), true);
        }
        var method = path.length > 3 ? path.at(-1) : undefined;
        if (method === "call" || method === "apply") {
            // These properties hold generic function values. Their receiver selects
            // the callable; property-chain depth does not consume more arguments.
            var callable = explicitReceiver
                ? receiver
                : t.isMemberExpression(callee) || t.isOptionalMemberExpression(callee)
                    ? callee.object
                    : undefined;
            if (!t.isExpression(callable))
                return { kind: "opaque", path: path, arguments: undefined };
            callee = callable;
            receiver = arguments_ === null || arguments_ === void 0 ? void 0 : arguments_[0];
            explicitReceiver = true;
            arguments_ = invocationArguments(method, arguments_);
            continue;
        }
        if (path.join(".") === "intrinsic.Reflect.apply") {
            var callable = arguments_ === null || arguments_ === void 0 ? void 0 : arguments_[0];
            if (!t.isExpression(callable))
                return undefined;
            callee = callable;
            receiver = arguments_ === null || arguments_ === void 0 ? void 0 : arguments_[1];
            explicitReceiver = true;
            arguments_ = arrayArguments(arguments_ === null || arguments_ === void 0 ? void 0 : arguments_[2]);
            continue;
        }
        return __assign({ kind: "known", path: path, arguments: arguments_ }, (receiver === undefined ? {} : { receiver: receiver }));
    }
};
exports.resolveJavaScriptIntrinsicInvocation = resolveJavaScriptIntrinsicInvocation;
