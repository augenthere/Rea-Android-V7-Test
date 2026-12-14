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
exports.createSemanticReturnedReferences = void 0;
var t = require("@babel/types");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptSemanticCallableResults_js_1 = require("./javascriptSemanticCallableResults.js");
var javascriptSemanticMutationInitializers_js_1 = require("./javascriptSemanticMutationInitializers.js");
var javascriptSemanticPropertyPaths_js_1 = require("./javascriptSemanticPropertyPaths.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
var contextContains = function (context, required) {
    for (var _i = 0, required_1 = required; _i < required_1.length; _i++) {
        var initializer = required_1[_i];
        if (!context.has(initializer))
            return false;
    }
    return true;
};
var propagateBlockers = function (blockers, parent) {
    if (parent === null)
        return;
    for (var _i = 0, blockers_1 = blockers; _i < blockers_1.length; _i++) {
        var initializer = blockers_1[_i];
        if (parent.item.initializers.has(initializer))
            parent.blockers.add(initializer);
    }
};
var completeExpansion = function (frame, expanded) {
    var _a, _b;
    var paths = (_a = expanded.get(frame.node)) !== null && _a !== void 0 ? _a : new Map();
    var contexts = (_b = paths.get(frame.pathKey)) !== null && _b !== void 0 ? _b : [];
    var covered = contexts.find(function (context) {
        return contextContains(frame.blockers, context);
    });
    if (covered === undefined) {
        paths.set(frame.pathKey, __spreadArray(__spreadArray([], contexts.filter(function (context) { return !contextContains(context, frame.blockers); }), true), [
            frame.blockers,
        ], false));
        expanded.set(frame.node, paths);
    }
    propagateBlockers(covered !== null && covered !== void 0 ? covered : frame.blockers, frame.parent);
};
/** Resolve local result references conservatively, without claiming call execution. */
var createSemanticReturnedReferences = function (state) {
    var results = new WeakMap();
    var objectTargets = new WeakMap();
    return function (callee) {
        var _a, _b;
        var existing = results.get(callee);
        if (existing !== undefined)
            return existing;
        var functions = new Set();
        var work = [
            {
                kind: "visit",
                item: { node: callee, path: [], initializers: new Set() },
                parent: null,
            },
        ];
        // Finish descendants before memoizing an expansion. Only actual external
        // cycle blockers affect reuse; branch history is not a dependency. An
        // acyclic expression/path is consequently expanded once across a diamond.
        var expanded = new WeakMap();
        var _loop_1 = function () {
            var task = work.pop();
            if (task === undefined)
                return "break";
            if (task.kind === "complete") {
                completeExpansion(task.frame, expanded);
                return "continue";
            }
            var item = task.item, parent_1 = task.parent;
            var node = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(item.node).node;
            var pathKey = JSON.stringify(item.path);
            var covered = (_b = (_a = expanded
                .get(node)) === null || _a === void 0 ? void 0 : _a.get(pathKey)) === null || _b === void 0 ? void 0 : _b.find(function (context) { return contextContains(item.initializers, context); });
            if (covered !== undefined) {
                // Cached cycle dependencies must reach the caller's proof too.
                propagateBlockers(covered, parent_1);
                return "continue";
            }
            var frame = {
                item: item,
                node: node,
                pathKey: pathKey,
                parent: parent_1,
                blockers: new Set(),
            };
            work.push({ kind: "complete", frame: frame });
            var pending = [];
            if (t.isIdentifier(node)) {
                var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node, node.name);
                if (binding === undefined)
                    return "continue";
                var selected = (0, javascriptSemanticMutationInitializers_js_1.semanticBindingAtRead)(binding, node, state.parentsByNode).binding;
                for (var _i = 0, _c = __spreadArray(__spreadArray([], selected.initializers, true), selected.referenceInitializers, true); _i < _c.length; _i++) {
                    var initializer = _c[_i];
                    if (item.initializers.has(initializer)) {
                        frame.blockers.add(initializer);
                        continue;
                    }
                    pending.push({
                        node: initializer.node,
                        path: __spreadArray(__spreadArray([], initializer.projection, true), item.path, true),
                        initializers: new Set(__spreadArray(__spreadArray([], item.initializers, true), [initializer], false)),
                    });
                }
            }
            else if (t.isMemberExpression(node) ||
                t.isOptionalMemberExpression(node)) {
                var path = [];
                var receiver = node;
                while (t.isMemberExpression(receiver) ||
                    t.isOptionalMemberExpression(receiver)) {
                    path.push((0, javascriptAstValues_js_1.semanticStaticPropertyKey)(receiver.property, receiver.computed));
                    receiver = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(receiver.object).node;
                }
                pending.push(__assign(__assign({}, item), { node: receiver, path: __spreadArray(__spreadArray([], path.reverse(), true), item.path, true) }));
            }
            else if (t.isConditionalExpression(node) ||
                t.isLogicalExpression(node)) {
                pending.push(__assign(__assign({}, item), { node: t.isConditionalExpression(node) ? node.consequent : node.left }), __assign(__assign({}, item), { node: t.isConditionalExpression(node) ? node.alternate : node.right }));
            }
            else if (t.isSequenceExpression(node)) {
                var last = node.expressions.at(-1);
                if (last !== undefined)
                    pending.push(__assign(__assign({}, item), { node: last }));
            }
            else if (t.isFunction(node) && item.path.length === 0)
                functions.add(node);
            else if (t.isObjectExpression(node))
                selectObjectTargets(node, item, pending, objectTargets);
            else if (t.isArrayExpression(node)) {
                var _d = item.path, key = _d[0], path_1 = _d.slice(1);
                var index_1 = key === undefined || key === null ? null : (0, javascriptSemanticPropertyPaths_js_1.semanticArrayIndex)(key);
                var uncertainOffset_1 = false;
                node.elements.forEach(function (element, offset) {
                    if (element === null)
                        return;
                    if (t.isSpreadElement(element)) {
                        uncertainOffset_1 = true;
                        pending.push(__assign(__assign({}, item), { node: element.argument, path: __spreadArray([null], path_1, true) }));
                    }
                    else if (index_1 === null || uncertainOffset_1 || index_1 === offset)
                        pending.push(__assign(__assign({}, item), { node: element, path: path_1 }));
                });
            }
            else if (t.isNewExpression(node))
                pending.push(__assign(__assign({}, item), { node: node.callee }));
            else if (t.isClass(node)) {
                var _e = item.path, key = _e[0], path = _e.slice(1);
                for (var _f = 0, _g = node.body.body; _f < _g.length; _f++) {
                    var member = _g[_f];
                    if (t.isClassMethod(member)) {
                        if ((item.path.length === 0 && member.kind === "constructor") ||
                            (key !== undefined &&
                                (key === null ||
                                    (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(member.key, member.computed) ===
                                        String(key))))
                            pending.push(__assign(__assign({}, item), { node: member, path: path }));
                    }
                    else if (t.isClassProperty(member) &&
                        member.value !== null &&
                        member.value !== undefined &&
                        key !== undefined &&
                        (key === null ||
                            (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(member.key, member.computed) ===
                                String(key)))
                        pending.push(__assign(__assign({}, item), { node: member.value, path: path }));
                }
                if (node.superClass !== null && node.superClass !== undefined)
                    pending.push(__assign(__assign({}, item), { node: node.superClass }));
            }
            for (var index = pending.length - 1; index >= 0; index--) {
                var child = pending[index];
                if (child !== undefined)
                    work.push({ kind: "visit", item: child, parent: frame });
            }
        };
        while (work.length > 0) {
            var state_1 = _loop_1();
            if (state_1 === "break")
                break;
        }
        var output = __spreadArray([], functions, true).flatMap(function (node) {
            var callables = t.isClass(node)
                ? node.body.body.filter(function (member) {
                    return t.isClassMethod(member) && member.kind === "constructor";
                })
                : [node];
            return callables.flatMap(function (callable) {
                return (0, javascriptSemanticCallableResults_js_1.semanticCallableResultExpressions)(callable).flatMap(function (_a) {
                    var node = _a.node, delegated = _a.delegated;
                    return node === null
                        ? []
                        : [{ node: node, projection: delegated ? [null] : [] }];
                });
            });
        });
        results.set(callee, output);
        return output;
    };
};
exports.createSemanticReturnedReferences = createSemanticReturnedReferences;
var selectObjectTargets = function (node, item, pending, indexes) {
    var _a = item.path, key = _a[0], path = _a.slice(1);
    if (key !== null && key !== undefined) {
        var index = objectTargetIndex(node, indexes);
        var property = index.propertyByName.get(String(key));
        if (property !== undefined) {
            var unknowns = [];
            for (var unknown = index.trailingUnknownsByProperty.get(property); unknown !== undefined; unknown = unknown.previous)
                unknowns.push(unknown);
            for (var _i = 0, _b = unknowns.reverse(); _i < _b.length; _i++) {
                var unknown = _b[_i].node;
                pending.push(__assign(__assign(__assign({}, item), { node: t.isSpreadElement(unknown)
                        ? unknown.argument
                        : t.isObjectProperty(unknown)
                            ? unknown.value
                            : unknown }), (t.isSpreadElement(unknown) ? {} : { path: path })));
            }
            pending.push(__assign(__assign({}, item), { node: t.isObjectProperty(property) ? property.value : property, path: path }));
            return;
        }
    }
    var replaced = false;
    for (var _c = 0, _d = __spreadArray([], node.properties, true).reverse(); _c < _d.length; _c++) {
        var property = _d[_c];
        if (replaced)
            break;
        if (t.isSpreadElement(property)) {
            pending.push(__assign(__assign({}, item), { node: property.argument }));
            continue;
        }
        var name_1 = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed);
        if (key !== null &&
            key !== undefined &&
            name_1 !== null &&
            name_1 !== String(key))
            continue;
        if (t.isObjectProperty(property))
            pending.push(__assign(__assign({}, item), { node: property.value, path: path }));
        else
            pending.push(__assign(__assign({}, item), { node: property, path: path }));
        if (key !== null && key !== undefined && name_1 === String(key))
            replaced = true;
    }
};
var objectTargetIndex = function (node, indexes) {
    var existing = indexes.get(node);
    if (existing !== undefined)
        return existing;
    var propertyByName = new Map();
    var trailingUnknownsByProperty = new Map();
    var trailingUnknown;
    for (var _i = 0, _a = __spreadArray([], node.properties, true).reverse(); _i < _a.length; _i++) {
        var property = _a[_i];
        if (t.isSpreadElement(property)) {
            trailingUnknown = { node: property, previous: trailingUnknown };
            continue;
        }
        var name_2 = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed);
        if (name_2 === null) {
            trailingUnknown = { node: property, previous: trailingUnknown };
            continue;
        }
        if (propertyByName.has(name_2))
            continue;
        propertyByName.set(name_2, property);
        if (trailingUnknown !== undefined)
            trailingUnknownsByProperty.set(property, trailingUnknown);
    }
    var created = { propertyByName: propertyByName, trailingUnknownsByProperty: trailingUnknownsByProperty };
    indexes.set(node, created);
    return created;
};
