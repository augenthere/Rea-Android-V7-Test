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
exports.semanticIterationSources = void 0;
var t = require("@babel/types");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptSemanticPropertyPaths_js_1 = require("./javascriptSemanticPropertyPaths.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var add = function (sources, source, mutation, guards, kind) {
    if (kind === void 0) { kind = "iteration"; }
    sources.push(__assign({ kind: kind, node: source.node, projection: source.projection, mutation: mutation }, guards));
};
var project = function (source, key) {
    if (source === undefined)
        return undefined;
    var index = key === null ? null : (0, javascriptSemanticPropertyPaths_js_1.semanticArrayIndex)(key);
    return {
        node: source.node,
        projection: __spreadArray(__spreadArray([], source.projection, true), [
            source.restStartIndex !== undefined && index !== null
                ? source.restStartIndex + index
                : key,
        ], false),
    };
};
var visit = function (context, pattern, source, guards) {
    var _a, _b;
    if (guards === void 0) { guards = {}; }
    var sources = context.sources, mutation = context.mutation;
    if (t.isMemberExpression(pattern)) {
        // Property stores have no lexical alias binding. Preserve the selected
        // reference's escape rather than claiming later writes cannot reach it.
        if (source !== undefined)
            add(sources, source.restStartIndex === undefined
                ? source
                : {
                    node: source.node,
                    projection: __spreadArray(__spreadArray([], source.projection, true), [
                        { excludedKeys: [], startIndex: source.restStartIndex },
                    ], false),
                }, mutation, guards, "reference-store");
        return;
    }
    if (t.isTSParameterProperty(pattern)) {
        visit(context, pattern.parameter, source, guards);
        return;
    }
    if (t.isAssignmentPattern(pattern)) {
        visit(context, pattern.left, source, __assign(__assign({}, guards), { requiredSources: __spreadArray(__spreadArray([], ((_a = guards.requiredSources) !== null && _a !== void 0 ? _a : []), true), (source === undefined ? [] : [source]), true) }));
        visit(context, pattern.left, { node: pattern.right, projection: [] }, __assign(__assign({}, guards), { fallbackSources: __spreadArray(__spreadArray([], ((_b = guards.fallbackSources) !== null && _b !== void 0 ? _b : []), true), (source === undefined ? [] : [source]), true) }));
        return;
    }
    if (t.isObjectPattern(pattern)) {
        for (var _i = 0, _c = pattern.properties; _i < _c.length; _i++) {
            var property = _c[_i];
            if (t.isRestElement(property)) {
                // A rest copy owns its scalar slots; only selected child references
                // escape when that fresh copy is stored through a member target.
                visit(context, property.argument, source === undefined
                    ? undefined
                    : {
                        node: source.node,
                        projection: __spreadArray(__spreadArray([], source.projection, true), [
                            {
                                excludedKeys: __spreadArray([], new Set((0, javascriptAstValues_js_1.semanticObjectPatternKeys)(pattern)), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints),
                            },
                        ], false),
                    }, guards);
                continue;
            }
            visit(context, property.value, project(source, (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed)), guards);
        }
        return;
    }
    if (t.isArrayPattern(pattern)) {
        if (source !== undefined && source.restStartIndex === undefined)
            add(sources, source, mutation, guards);
        pattern.elements.forEach(function (element, index) {
            var _a;
            if (element === null)
                return;
            if (t.isRestElement(element))
                visit(context, element.argument, source === undefined
                    ? undefined
                    : {
                        node: source.node,
                        projection: source.projection,
                        restStartIndex: ((_a = source.restStartIndex) !== null && _a !== void 0 ? _a : 0) + index,
                    }, guards);
            else
                visit(context, element, project(source, index), guards);
        });
        return;
    }
    if (t.isRestElement(pattern))
        visit(context, pattern.argument, undefined, guards);
};
/** Describe iterator receivers and property reference stores without evaluation. */
var semanticIterationSources = function (node, parent) {
    var sources = [];
    var context = { sources: sources, mutation: node };
    if (t.isVariableDeclarator(node) && node.init != null)
        visit(context, node.id, { node: node.init, projection: [] });
    else if (t.isAssignmentExpression(node) &&
        ["=", "||=", "&&=", "??="].includes(node.operator))
        visit(context, node.left, { node: node.right, projection: [] });
    else if (t.isForOfStatement(node)) {
        add(sources, { node: node.right, projection: [] }, node, {});
        var source = { node: node.right, projection: [null] };
        if (t.isVariableDeclaration(node.left)) {
            for (var _i = 0, _a = node.left.declarations; _i < _a.length; _i++) {
                var declaration = _a[_i];
                visit(context, declaration.id, source);
            }
        }
        else
            visit(context, node.left, source);
    }
    else if (t.isSpreadElement(node) && t.isArrayExpression(parent))
        add(sources, { node: node.argument, projection: [] }, node, {});
    else if (t.isYieldExpression(node) && node.delegate && node.argument != null)
        add(sources, { node: node.argument, projection: [] }, node, {});
    else if (t.isFunction(node))
        for (var _b = 0, _c = (0, javascriptAstValues_js_1.runtimeFunctionParameters)(node); _b < _c.length; _b++) {
            var parameter = _c[_b];
            visit(context, parameter, undefined);
        }
    return sources;
};
exports.semanticIterationSources = semanticIterationSources;
