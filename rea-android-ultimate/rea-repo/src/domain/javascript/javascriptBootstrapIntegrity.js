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
exports.proveJavaScriptBootstrapIntegrity = void 0;
var t = require("@babel/types");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
var javascriptSemanticTraversal_js_1 = require("./javascriptSemanticTraversal.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
/**
 * Prove that `loader(key)` returns the exports of the factory declared at
 * `table[key]`: the loader returns only the dispatched module's exports or a
 * cache entry it created for that module, the table has only literal keys,
 * and the table and cache are referenced only by the loader or through the
 * runtime's `loader.m`/`loader.c` exposure. Literal-key writes through that
 * exposure replace their slot. Returns undefined when any of this is unproven.
 */
var proveJavaScriptBootstrapIntegrity = function (call, bootstrap, loaderIds, state) {
    if (bootstrap.table.properties.some(function (property) {
        return t.isSpreadElement(property)
            ? true
            : (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed) === null;
    }))
        return undefined;
    var loader = bootstrap.body.body.find(function (statement) {
        return t.isFunctionDeclaration(statement) &&
            statement.id !== null &&
            statement.id !== undefined &&
            bindingOf(state, statement.id) === bootstrap.loaderBindingId;
    });
    var shape = loader === undefined
        ? undefined
        : loaderShape(loader, bootstrap.tableBindingId, state);
    if (shape === undefined)
        return undefined;
    return referencesAreContained(call, { bootstrap: bootstrap, shape: shape, loaderIds: loaderIds }, state);
};
exports.proveJavaScriptBootstrapIntegrity = proveJavaScriptBootstrapIntegrity;
var loaderShape = function (loader, tableId, state) {
    var _a;
    var parameter = loader.params[0];
    var parameterId = t.isIdentifier(parameter)
        ? bindingOf(state, parameter)
        : undefined;
    // A rewritten key would dispatch a different slot than the caller named.
    if (parameterId === undefined ||
        ((_a = state.bindingsById.get(parameterId)) === null || _a === void 0 ? void 0 : _a.definitions.length) !== 1 ||
        loader.async ||
        loader.generator)
        return undefined;
    var dispatches = new Set();
    var calls = [];
    var modules = new Set();
    var returns = [];
    (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(loader.body, {
        skip: function (node) { return t.isFunction(node); },
        enter: function (node) {
            if (t.isReturnStatement(node))
                returns.push(node.argument);
            if (!t.isCallExpression(node))
                return;
            var dispatch = tableDispatch(node, tableId, parameterId, state);
            if (dispatch === undefined)
                return;
            dispatches.add(dispatch.table);
            calls.push(node);
            if (dispatch.moduleId !== undefined)
                modules.add(dispatch.moduleId);
        },
    });
    var moduleId = modules[0];
    var dispatch = calls[0];
    if (calls.length !== 1 ||
        dispatch === undefined ||
        modules.size !== 1 ||
        moduleId === undefined ||
        !runsUnconditionally(dispatch, loader, state))
        return undefined;
    var cache = moduleCache(moduleId, parameterId, state);
    if (cache === null ||
        !moduleObjectContained(loader, moduleId, dispatch, state))
        return undefined;
    var shape = {
        parameterId: parameterId,
        dispatch: dispatch,
        dispatches: dispatches,
        moduleId: moduleId,
        cacheId: cache === null || cache === void 0 ? void 0 : cache.cacheId,
        cacheSites: new Set(cache === undefined ? [] : [cache.site]),
    };
    return returns.every(function (argument) {
        return returnsModuleExports(argument, shape, state);
    })
        ? withCacheReads(loader, shape, state)
        : undefined;
};
/** `table[key](module, ...)` or `table[key].call(thisArg, module, ...)`. */
var tableDispatch = function (call, tableId, parameterId, state) {
    var viaCall = t.isMemberExpression(call.callee) &&
        (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(call.callee.property, call.callee.computed) ===
            "call";
    var slot = viaCall && t.isMemberExpression(call.callee)
        ? call.callee.object
        : call.callee;
    if (!t.isMemberExpression(slot) ||
        !slot.computed ||
        !t.isIdentifier(slot.object) ||
        !t.isIdentifier(slot.property) ||
        bindingOf(state, slot.object) !== tableId ||
        bindingOf(state, slot.property) !== parameterId)
        return undefined;
    var module = call.arguments[viaCall ? 1 : 0];
    var moduleId = t.isIdentifier(module)
        ? bindingOf(state, module)
        : undefined;
    return moduleId === undefined
        ? { table: slot.object }
        : { table: slot.object, moduleId: moduleId };
};
/**
 * The module object is a fresh literal, optionally stored as `cache[key]`.
 * Undefined means no cache; null means the module binding is not proven.
 */
var moduleCache = function (moduleId, parameterId, state) {
    var binding = state.bindingsById.get(moduleId);
    var initializer = (0, javascriptSemanticState_js_1.semanticStableInitializer)(binding, state);
    if ((binding === null || binding === void 0 ? void 0 : binding.definitions.length) !== 1 ||
        initializer === undefined ||
        initializer.projection.length !== 0)
        return null;
    var value = initializer.node;
    if (isPlainObject(value))
        return undefined;
    if (!t.isAssignmentExpression(value, { operator: "=" }) ||
        !isPlainObject(value.right))
        return null;
    var cacheId = keyedSlot(value.left, parameterId, state);
    return cacheId !== undefined && startsEmpty(cacheId, state)
        ? { cacheId: cacheId, site: value.left }
        : null;
};
/** A pre-populated cache could answer the early return without a dispatch. */
var startsEmpty = function (cacheId, state) {
    var binding = state.bindingsById.get(cacheId);
    var initializer = (0, javascriptSemanticState_js_1.semanticStableInitializer)(binding, state);
    return ((binding === null || binding === void 0 ? void 0 : binding.definitions.length) === 1 &&
        (initializer === null || initializer === void 0 ? void 0 : initializer.projection.length) === 0 &&
        t.isObjectExpression(initializer.node) &&
        initializer.node.properties.length === 0);
};
/** An object literal of ordinary data properties, so `exports` stores plainly. */
var isPlainObject = function (node) {
    return t.isObjectExpression(node) &&
        node.properties.every(function (property) {
            return t.isObjectProperty(property) &&
                !property.computed &&
                (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, false) !== "__proto__";
        });
};
/** Every ancestor up to the loader body executes whenever the loader runs. */
var runsUnconditionally = function (dispatch, loader, state) {
    var child = dispatch;
    var parent = state.parentsByNode.get(child);
    while (parent !== undefined && child !== loader.body) {
        var ordered = t.isSequenceExpression(parent) ||
            t.isExpressionStatement(parent) ||
            t.isReturnStatement(parent) ||
            t.isBlockStatement(parent) ||
            (t.isMemberExpression(parent) && parent.object === child) ||
            (t.isCallExpression(parent) && parent.callee === child) ||
            (t.isTryStatement(parent) && parent.block === child);
        if (!ordered)
            return false;
        child = parent;
        parent = state.parentsByNode.get(parent);
    }
    return child === loader.body;
};
/**
 * The module object reaches only the dispatch, `.exports` reads after it, and
 * writes to members other than `exports`, so nothing swaps its exports.
 */
var moduleObjectContained = function (loader, moduleId, dispatch, state) {
    var contained = true;
    (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(loader.body, {
        enter: function (node, parent, readAncestors) {
            if (!contained || !t.isIdentifier(node) || parent === null)
                return;
            var ancestors = readAncestors();
            if (!t.isReferenced(node, parent, ancestors.at(-2)))
                return;
            if (bindingOf(state, node) !== moduleId)
                return;
            contained =
                !ancestors.some(function (ancestor) { return t.isFunction(ancestor); }) &&
                    moduleUse(node, [parent, ancestors.at(-2)], dispatch);
        },
    });
    return contained;
};
var moduleUse = function (node, _a, dispatch) {
    var _b, _c;
    var parent = _a[0], grandparent = _a[1];
    if (parent === dispatch)
        return dispatch.arguments.includes(node);
    if (!t.isMemberExpression(parent) || parent.object !== node)
        return false;
    var key = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(parent.property, parent.computed);
    var written = (t.isAssignmentExpression(grandparent) && grandparent.left === parent) ||
        t.isUpdateExpression(grandparent) ||
        t.isUnaryExpression(grandparent, { operator: "delete" });
    if (written)
        return key !== null && key !== "exports";
    if (key !== "exports")
        return false;
    // `module.exports` passed to the factory, or read after the dispatch ran.
    return (grandparent === dispatch ||
        ((_b = parent.start) !== null && _b !== void 0 ? _b : -1) > ((_c = dispatch.end) !== null && _c !== void 0 ? _c : Number.POSITIVE_INFINITY));
};
/** Record `cache[key]` reads that initialize the loader's early-return binding. */
var withCacheReads = function (loader, shape, state) {
    if (shape.cacheId === undefined)
        return shape;
    var sites = new Set(shape.cacheSites);
    var contained = true;
    (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(loader.body, {
        skip: function (node) { return t.isFunction(node); },
        enter: function (node, parent) {
            if (!t.isMemberExpression(node) ||
                keyedSlot(node, shape.parameterId, state) !== shape.cacheId)
                return;
            var read = t.isVariableDeclarator(parent) && parent.init === node;
            var deleted = t.isUnaryExpression(parent, { operator: "delete" });
            if (read || deleted || sites.has(node))
                sites.add(node);
            else
                contained = false;
        },
    });
    return contained ? __assign(__assign({}, shape), { cacheSites: sites }) : undefined;
};
/** Accept `module.exports` or `cache[key].exports` read through a stable binding. */
var returnsModuleExports = function (argument, shape, state) {
    var value = t.isSequenceExpression(argument)
        ? argument.expressions.at(-1)
        : argument;
    var before = t.isSequenceExpression(argument)
        ? argument.expressions.slice(0, -1)
        : [];
    if (!before.every(function (expression) {
        return sideEffectBeforeReturn(expression, shape, state);
    }))
        return false;
    if (!t.isMemberExpression(value) ||
        !t.isIdentifier(value.object) ||
        (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(value.property, value.computed) !== "exports")
        return false;
    var id = bindingOf(state, value.object);
    if (id === shape.moduleId)
        return true;
    if (id === undefined || shape.cacheId === undefined)
        return false;
    var binding = state.bindingsById.get(id);
    var initializer = (0, javascriptSemanticState_js_1.semanticStableInitializer)(binding, state);
    return ((binding === null || binding === void 0 ? void 0 : binding.definitions.length) === 1 &&
        (initializer === null || initializer === void 0 ? void 0 : initializer.projection.length) === 0 &&
        keyedSlot(initializer.node, shape.parameterId, state) === shape.cacheId);
};
/** The dispatch itself, or a write to a module member other than `exports`. */
var sideEffectBeforeReturn = function (expression, shape, state) {
    if (expression === shape.dispatch)
        return true;
    if (!t.isAssignmentExpression(expression) ||
        !t.isMemberExpression(expression.left) ||
        !t.isIdentifier(expression.left.object) ||
        bindingOf(state, expression.left.object) !== shape.moduleId)
        return false;
    var key = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(expression.left.property, expression.left.computed);
    return key !== null && key !== "exports";
};
/** The binding of `owner` in `owner[key]` when `key` is the loader parameter. */
var keyedSlot = function (node, parameterId, state) {
    return t.isMemberExpression(node) &&
        node.computed &&
        t.isIdentifier(node.object) &&
        t.isIdentifier(node.property) &&
        bindingOf(state, node.property) === parameterId
        ? bindingOf(state, node.object)
        : undefined;
};
var referencesAreContained = function (call, _a, state) {
    var bootstrap = _a.bootstrap, shape = _a.shape, loaderIds = _a.loaderIds;
    var tracked = new Map(__spreadArray(__spreadArray([
        [bootstrap.tableBindingId, "table"]
    ], (shape.cacheId === undefined ? [] : [[shape.cacheId, "cache"]]), true), __spreadArray([], loaderIds, true).map(function (id) { return [id, "loader"]; }), true));
    var names = new Set(__spreadArray([], tracked.keys(), true).flatMap(function (id) { var _a, _b; return (_b = (_a = state.bindingsById.get(id)) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : []; }));
    var replacedKeys = new Set();
    var contained = true;
    (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(call, {
        skip: function () { return !contained; },
        enter: function (node, parent, readAncestors) {
            if (!t.isIdentifier(node) || !names.has(node.name) || parent === null)
                return;
            var ancestors = readAncestors();
            if (!t.isReferenced(node, parent, ancestors.at(-2)))
                return;
            var id = bindingOf(state, node);
            var role = id === undefined ? undefined : tracked.get(id);
            if (role === undefined)
                return;
            var use = { node: node, parent: parent, ancestors: ancestors, shape: shape, loaderIds: loaderIds, state: state };
            if (role !== "loader")
                contained = containedUse(role, use);
            else if (exposedTableUse(use) === "escaped")
                contained = false;
            else
                exposedSlotWrite(use, replacedKeys);
        },
    });
    return contained ? { replacedKeys: replacedKeys } : undefined;
};
/** The table is read only by the dispatch; the cache only by the loader's own slot operations. */
var containedUse = function (role, use) {
    if (role === "table" && use.shape.dispatches.has(use.node))
        return true;
    if (role === "cache" && use.shape.cacheSites.has(use.parent))
        return true;
    return isRuntimeExposure(use, role === "table" ? "m" : "c");
};
/** `loader.m = table` or `loader.c = cache`, the runtime's own exposure. */
var isRuntimeExposure = function (use, key) {
    var _a;
    var parent = use.parent, node = use.node, loaderIds = use.loaderIds, state = use.state;
    return (t.isAssignmentExpression(parent, { operator: "=" }) &&
        parent.right === node &&
        t.isMemberExpression(parent.left) &&
        t.isIdentifier(parent.left.object) &&
        (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(parent.left.property, parent.left.computed) ===
            key &&
        loaderIds.has((_a = bindingOf(state, parent.left.object)) !== null && _a !== void 0 ? _a : ""));
};
/**
 * `loader.m`/`loader.c` may only be assigned (the exposure) or indexed
 * directly; any other use, such as `const a = loader.m`, lets later writes
 * escape this proof. Writing a member of an indexed entry, such as
 * `loader.c[id].exports = value`, can replace what the loader returns.
 */
var exposedTableUse = function (use) {
    var _a;
    var parent = use.parent, ancestors = use.ancestors;
    if (!t.isMemberExpression(parent) ||
        parent.object !== use.node ||
        !["m", "c"].includes((_a = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(parent.property, parent.computed)) !== null && _a !== void 0 ? _a : ""))
        return "other";
    var outer = ancestors.at(-2);
    var assigned = t.isAssignmentExpression(outer, { operator: "=" }) && outer.left === parent;
    var indexed = t.isMemberExpression(outer) && outer.object === parent && outer.computed;
    if (assigned)
        return "contained";
    if (!indexed)
        return "escaped";
    var member = ancestors.at(-3);
    var target = ancestors.at(-4);
    var entryWritten = t.isMemberExpression(member) &&
        member.object === outer &&
        ((t.isAssignmentExpression(target) && target.left === member) ||
            t.isUpdateExpression(target) ||
            t.isUnaryExpression(target, { operator: "delete" }));
    return entryWritten ? "escaped" : "contained";
};
/**
 * `loader.m[key] = factory` or `delete loader.c[key]` replaces a literal slot.
 * Writes with runtime keys are chunk installation, which adds modules under
 * their own ids; they are not treated as replacing a declared slot.
 */
var exposedSlotWrite = function (use, replacedKeys) {
    var _a;
    var parent = use.parent, ancestors = use.ancestors;
    var slot = ancestors.at(-2);
    var write = ancestors.at(-3);
    if (!t.isMemberExpression(parent) ||
        parent.object !== use.node ||
        !["m", "c"].includes((_a = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(parent.property, parent.computed)) !== null && _a !== void 0 ? _a : "") ||
        !t.isMemberExpression(slot) ||
        slot.object !== parent ||
        !((t.isAssignmentExpression(write) && write.left === slot) ||
            t.isUnaryExpression(write, { operator: "delete" }) ||
            t.isUpdateExpression(write)))
        return;
    var key = slot.computed
        ? (0, javascriptStaticAnalysisHelpers_js_1.argumentValue)(slot.property)
        : (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(slot.property, false);
    if (key !== undefined && key !== null)
        replacedKeys.add(key);
};
var bindingOf = function (state, identifier) { var _a; return (_a = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, identifier, identifier.name)) === null || _a === void 0 ? void 0 : _a.bindingId; };
