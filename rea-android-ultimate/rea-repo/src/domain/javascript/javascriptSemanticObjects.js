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
exports.collectJavaScriptSemanticObjects = void 0;
var t = require("@babel/types");
var javascriptSemanticCallableStack_js_1 = require("./javascriptSemanticCallableStack.js");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
var javascriptSemanticTraversal_js_1 = require("./javascriptSemanticTraversal.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
/** Recover bounded static property reads, writes, spreads, and destructuring. */
var collectJavaScriptSemanticObjects = function (program, state, callables) {
    var output = [];
    var callableIds = new Set(callables.map(function (_a) {
        var callableId = _a.callableId;
        return callableId;
    }));
    var callableStack = (0, javascriptSemanticCallableStack_js_1.createSemanticCallableIdStack)(callableIds);
    var context = {
        state: state,
        output: output,
        writeTargets: new Map(),
    };
    (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(program, {
        enter: function (node, parent) {
            var _a;
            callableStack.enter(node, parent);
            var ownerCallableId = (_a = callableStack.callables.at(-1)) !== null && _a !== void 0 ? _a : null;
            var writeTarget = (0, javascriptAstValues_js_1.semanticWriteSiteTarget)(node);
            if (writeTarget !== null)
                for (var _i = 0, _b = (0, javascriptAstValues_js_1.semanticWriteTargets)(writeTarget); _i < _b.length; _i++) {
                    var leaf = _b[_i];
                    if (!t.isIdentifier(leaf))
                        context.writeTargets.set(leaf, node);
                }
            if (t.isMemberExpression(node) || t.isOptionalMemberExpression(node))
                collectMember(node, parent, ownerCallableId, context);
            else if (t.isSpreadElement(node) &&
                parent !== null &&
                t.isObjectExpression(parent)) {
                var identity = expressionObjectIdentity(node.argument, state);
                addObjectOperation({
                    node: node,
                    kind: "spread",
                    ownerCallableId: ownerCallableId,
                    objectBindingId: identity.bindingId,
                    targetBindingId: null,
                    propertyPath: identity.path,
                }, state, output);
            }
            else if (t.isVariableDeclarator(node) &&
                (t.isObjectPattern(node.id) || t.isArrayPattern(node.id)))
                collectDestructuring(node.id, node.init, ownerCallableId, state, output);
            else if (t.isAssignmentExpression(node, { operator: "=" }) &&
                (t.isObjectPattern(node.left) || t.isArrayPattern(node.left)))
                collectDestructuring(node.left, node.right, ownerCallableId, state, output);
        },
        exit: function (node) { return callableStack.exit(node); },
    });
    return output;
};
exports.collectJavaScriptSemanticObjects = collectJavaScriptSemanticObjects;
var collectMember = function (node, parent, ownerCallableId, context) {
    var state = context.state, output = context.output;
    // A chain is one property access; retaining every prefix duplicates work and
    // would make full paths quadratic in deeply nested producer expressions.
    if ((t.isMemberExpression(parent) || t.isOptionalMemberExpression(parent)) &&
        parent.object === node)
        return;
    var identity = expressionObjectIdentity(node, state);
    var writeSite = context.writeTargets.get(node);
    context.writeTargets.delete(node);
    var write = writeSite !== undefined;
    var readsBeforeWrite = writeSite !== undefined && (0, javascriptAstValues_js_1.semanticWriteSiteReadsFirst)(writeSite);
    if (readsBeforeWrite)
        addObjectOperation({
            node: node,
            kind: "read",
            ownerCallableId: ownerCallableId,
            objectBindingId: identity.bindingId,
            targetBindingId: null,
            propertyPath: identity.path,
        }, state, output);
    addObjectOperation({
        node: node,
        kind: write ? "write" : "read",
        ownerCallableId: ownerCallableId,
        objectBindingId: identity.bindingId,
        targetBindingId: null,
        propertyPath: identity.path,
    }, state, output);
};
var collectDestructuring = function (root, initializer, ownerCallableId, state, output) {
    var _a, _b;
    var source = expressionObjectIdentity(initializer, state);
    var pending = [{ pattern: root, path: [] }];
    while (pending.length > 0) {
        var next = pending.pop();
        if (next === undefined)
            break;
        var path = next.path;
        var occurrence = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(next.pattern).node;
        var pattern = t.isAssignmentPattern(occurrence)
            ? (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(occurrence.left).node
            : occurrence;
        if (t.isObjectPattern(pattern)) {
            for (var _i = 0, _c = pattern.properties.toReversed(); _i < _c.length; _i++) {
                var property = _c[_i];
                if (!t.isObjectProperty(property))
                    continue;
                var name_1 = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed);
                if (name_1 !== null)
                    pending.push({ pattern: property.value, path: __spreadArray(__spreadArray([], path, true), [name_1], false) });
            }
            continue;
        }
        if (t.isArrayPattern(pattern)) {
            for (var index = pattern.elements.length - 1; index >= 0; index -= 1) {
                var element = pattern.elements[index];
                if (element !== null &&
                    element !== undefined &&
                    !t.isRestElement(element))
                    pending.push({ pattern: element, path: __spreadArray(__spreadArray([], path, true), [String(index)], false) });
            }
            continue;
        }
        if (!t.isIdentifier(pattern))
            continue;
        addObjectOperation({
            node: occurrence,
            kind: "destructure",
            ownerCallableId: ownerCallableId,
            objectBindingId: source.bindingId,
            targetBindingId: (_b = (_a = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, pattern, pattern.name)) === null || _a === void 0 ? void 0 : _a.bindingId) !== null && _b !== void 0 ? _b : null,
            propertyPath: source.path === null ? null : __spreadArray(__spreadArray([], source.path, true), path, true),
        }, state, output);
    }
};
var addObjectOperation = function (input, state, output) {
    var _a, _b;
    output.push({
        // These high-volume IDs must not retain intermediate concatenations.
        objectOperationId: [
            "object",
            input.kind,
            String((_a = input.node.start) !== null && _a !== void 0 ? _a : -1),
            String((_b = input.node.end) !== null && _b !== void 0 ? _b : -1),
        ].join(":"),
        kind: input.kind,
        location: (0, javascriptStaticAnalysisHelpers_js_1.range)(input.node),
        ownerCallableId: input.ownerCallableId,
        objectBindingId: input.objectBindingId,
        targetBindingId: input.targetBindingId,
        propertyPath: input.propertyPath,
        resolution: input.objectBindingId === null ||
            input.propertyPath === null ||
            (input.kind === "destructure" && input.targetBindingId === null)
            ? "partial"
            : "complete",
    });
};
var expressionObjectIdentity = function (node, state) {
    var _a, _b;
    var path = [];
    var current = node;
    var staticPath = true;
    while (current !== null && current !== undefined) {
        current = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(current).node;
        if (t.isMemberExpression(current) ||
            t.isOptionalMemberExpression(current)) {
            var name_2 = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(current.property, current.computed);
            if (name_2 === null)
                staticPath = false;
            else
                path.push(name_2);
            current = current.object;
        }
        else
            break;
    }
    return {
        bindingId: t.isIdentifier(current)
            ? ((_b = (_a = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, current, current.name)) === null || _a === void 0 ? void 0 : _a.bindingId) !== null && _b !== void 0 ? _b : null)
            : null,
        path: staticPath ? path.reverse() : null,
    };
};
