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
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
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
var _JavaScriptSymbolicBindings_instances, _JavaScriptSymbolicBindings_writes, _JavaScriptSymbolicBindings_environments, _JavaScriptSymbolicBindings_cache, _JavaScriptSymbolicBindings_active, _JavaScriptSymbolicBindings_activeFunctions, _JavaScriptSymbolicBindings_exportAliases, _JavaScriptSymbolicBindings_moduleBindings, _JavaScriptSymbolicBindings_completedModules, _JavaScriptSymbolicBindings_completionGroups, _JavaScriptSymbolicBindings_propertyActive, _JavaScriptSymbolicBindings_literalPropertyIndex, _JavaScriptSymbolicBindings_mutated, _JavaScriptSymbolicBindings_electronIdentity, _JavaScriptSymbolicBindings_namespaceOwners, _JavaScriptSymbolicBindings_unsafeExports, _JavaScriptSymbolicBindings_aliasesByBinding, _JavaScriptSymbolicBindings_bootstrapTables, _JavaScriptSymbolicBindings_remainingEvaluations, _JavaScriptSymbolicBindings_depth, _JavaScriptSymbolicBindings_withConditions, _JavaScriptSymbolicBindings_commonProperty, _JavaScriptSymbolicBindings_property, _JavaScriptSymbolicBindings_propertyValue, _JavaScriptSymbolicBindings_objectPropertyValue, _JavaScriptSymbolicBindings_evaluate, _JavaScriptSymbolicBindings_logicalValue, _JavaScriptSymbolicBindings_identifier, _JavaScriptSymbolicBindings_readBoundary, _JavaScriptSymbolicBindings_scopeContains, _JavaScriptSymbolicBindings_nodeWithin, _JavaScriptSymbolicBindings_completedEnvironment, _JavaScriptSymbolicBindings_awaited, _JavaScriptSymbolicBindings_completeReturnedValue, _JavaScriptSymbolicBindings_namespaceReadBoundary, _JavaScriptSymbolicBindings_hasActivation, _JavaScriptSymbolicBindings_namespaceCallerBoundary, _JavaScriptSymbolicBindings_owningFunction, _JavaScriptSymbolicBindings_namespaceWrites, _JavaScriptSymbolicBindings_completeNamespace, _JavaScriptSymbolicBindings_moduleExports, _JavaScriptSymbolicBindings_call, _JavaScriptSymbolicBindings_returns, _JavaScriptSymbolicBindings_returnFlow, _JavaScriptSymbolicBindings_indexBootstrap, _JavaScriptSymbolicBindings_indexBindingAliases, _JavaScriptSymbolicBindings_invalidateBootstrapTable, _JavaScriptSymbolicBindings_indexWriteSite, _JavaScriptSymbolicBindings_indexWrite, _JavaScriptSymbolicBindings_addWrite;
Object.defineProperty(exports, "__esModule", { value: true });
exports.JavaScriptSymbolicBindings = void 0;
var t = require("@babel/types");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptBootstrap_js_1 = require("./javascriptBootstrap.js");
var javascriptElectronMemberWrites_js_1 = require("./javascriptElectronMemberWrites.js");
var javascriptSemanticAnalysis_js_1 = require("./javascriptSemanticAnalysis.js");
var javascriptSemanticPropertyPaths_js_1 = require("./javascriptSemanticPropertyPaths.js");
var javascriptSymbolicControlFlow_js_1 = require("./javascriptSymbolicControlFlow.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
var javascriptSemanticTraversal_js_1 = require("./javascriptSemanticTraversal.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
var javascriptSymbolicValues_js_1 = require("./javascriptSymbolicValues.js");
var emptyEnvironment = { values: new Map() };
var isObjectPrototypeSetter = function (property, name) {
    return t.isObjectProperty(property) &&
        !property.computed &&
        !property.shorthand &&
        name === "__proto__";
};
var containsOwnedReturn = function (root) {
    var found = false;
    (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(root, {
        skip: function (node) { return found || t.isFunction(node) || t.isClass(node); },
        enter: function (node) {
            if (t.isReturnStatement(node))
                found = true;
        },
    });
    return found;
};
/** Demand-driven substitutions for local bindings, closures and literal module tables. */
var JavaScriptSymbolicBindings = /** @class */ (function () {
    function JavaScriptSymbolicBindings(state, program, electronIdentity) {
        if (electronIdentity === void 0) { electronIdentity = (0, javascriptSemanticTraversal_js_1.completeSemanticSteps)((0, javascriptSemanticAnalysis_js_1.indexJavaScriptElectronIdentitySteps)(program, state)); }
        var _this = this;
        _JavaScriptSymbolicBindings_instances.add(this);
        this.state = state;
        _JavaScriptSymbolicBindings_writes.set(this, new Map());
        _JavaScriptSymbolicBindings_environments.set(this, new WeakMap());
        _JavaScriptSymbolicBindings_cache.set(this, new WeakMap());
        _JavaScriptSymbolicBindings_active.set(this, new Set());
        _JavaScriptSymbolicBindings_activeFunctions.set(this, new Set());
        _JavaScriptSymbolicBindings_exportAliases.set(this, new Map());
        _JavaScriptSymbolicBindings_moduleBindings.set(this, new Set());
        _JavaScriptSymbolicBindings_completedModules.set(this, new WeakMap());
        _JavaScriptSymbolicBindings_completionGroups.set(this, new WeakMap());
        _JavaScriptSymbolicBindings_propertyActive.set(this, new WeakMap());
        _JavaScriptSymbolicBindings_literalPropertyIndex.set(this, new WeakMap());
        _JavaScriptSymbolicBindings_mutated.set(this, new Set());
        _JavaScriptSymbolicBindings_electronIdentity.set(this, void 0);
        _JavaScriptSymbolicBindings_namespaceOwners.set(this, new Map());
        _JavaScriptSymbolicBindings_unsafeExports.set(this, new Set());
        _JavaScriptSymbolicBindings_aliasesByBinding.set(this, new Map());
        _JavaScriptSymbolicBindings_bootstrapTables.set(this, []);
        _JavaScriptSymbolicBindings_remainingEvaluations.set(this, 1000000);
        _JavaScriptSymbolicBindings_depth.set(this, 0);
        this.truncated = false;
        this.unresolved = false;
        __classPrivateFieldSet(this, _JavaScriptSymbolicBindings_electronIdentity, electronIdentity, "f");
        __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_indexBindingAliases).call(this);
        (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(program, {
            enter: function (node) {
                if (t.isCallExpression(node))
                    __classPrivateFieldGet(_this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_indexBootstrap).call(_this, node);
            },
        });
        (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(program, {
            enter: function (node) {
                var target = (0, javascriptAstValues_js_1.semanticWriteSiteTarget)(node);
                if (target !== null)
                    __classPrivateFieldGet(_this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_indexWriteSite).call(_this, target, node);
                if (t.isCallExpression(node) &&
                    t.isMemberExpression(node.callee) &&
                    t.isIdentifier(node.callee.object, { name: "Object" }) &&
                    !(0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node.callee.object, "Object") &&
                    (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(node.callee.property, node.callee.computed) === "defineProperty") {
                    var _a = node.arguments, target_1 = _a[0], key = _a[1], descriptor = _a[2];
                    if (t.isIdentifier(target_1) &&
                        t.isStringLiteral(key) &&
                        t.isObjectExpression(descriptor)) {
                        var value = descriptor.properties.find(function (p) {
                            return t.isObjectProperty(p) &&
                                (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(p.key, p.computed) === "value";
                        });
                        if (t.isObjectProperty(value))
                            __classPrivateFieldGet(_this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_addWrite).call(_this, target_1, [key.value], value.value, node);
                    }
                }
            },
        });
        for (var _i = 0, _a = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_bootstrapTables, "f"); _i < _a.length; _i++) {
            var table = _a[_i];
            __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_invalidateBootstrapTable).call(this, table.tableAliases, table.modules);
        }
    }
    JavaScriptSymbolicBindings.prototype.environmentAt = function (node) {
        var current = node;
        while (current) {
            var found = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_environments, "f").get(current);
            if (found)
                return found;
            current = this.state.parentsByNode.get(current);
        }
        return emptyEnvironment;
    };
    JavaScriptSymbolicBindings.prototype.evaluate = function (input, environment) {
        var _a;
        var _b;
        if (!input)
            return { kind: "literal", value: undefined };
        if (__classPrivateFieldSet(this, _JavaScriptSymbolicBindings_remainingEvaluations, (_b = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_remainingEvaluations, "f"), --_b), "f") < 0 || __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_depth, "f") >= 128) {
            this.truncated = true;
            return (0, javascriptSymbolicValues_js_1.symbolicUnknown)("symbolic resource limit");
        }
        var node = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(input).node;
        var env = environment !== null && environment !== void 0 ? environment : this.environmentAt(node);
        var cache = (_a = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_cache, "f").get(env)) !== null && _a !== void 0 ? _a : new WeakMap();
        __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_cache, "f").set(env, cache);
        var cached = cache.get(node);
        if (cached)
            return cached;
        if (__classPrivateFieldGet(this, _JavaScriptSymbolicBindings_active, "f").has(node))
            return (0, javascriptSymbolicValues_js_1.symbolicUnknown)("cyclic binding");
        __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_active, "f").add(node);
        __classPrivateFieldSet(this, _JavaScriptSymbolicBindings_depth, __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_depth, "f") + 1, "f");
        try {
            var value = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_evaluate).call(this, node, env);
            cache.set(node, value);
            return value;
        }
        finally {
            __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_active, "f").delete(node);
            __classPrivateFieldSet(this, _JavaScriptSymbolicBindings_depth, __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_depth, "f") - 1, "f");
        }
    };
    JavaScriptSymbolicBindings.prototype.property = function (value, key, read) {
        var _this = this;
        var result;
        if (value.kind === "union")
            result = (0, javascriptSymbolicValues_js_1.symbolicUnion)(__spreadArray(__spreadArray([], __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_commonProperty).call(this, value.values, key, read), true), value.values.map(function (variant) { return _this.property(variant, key, read); }), true));
        else
            result = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_property).call(this, value, key, read);
        return __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_withConditions).call(this, result, value);
    };
    JavaScriptSymbolicBindings.prototype.members = function (value, active) {
        var _this = this;
        if (active === void 0) { active = new Set(); }
        if (active.has(value))
            return [];
        active.add(value);
        if (value.kind === "union")
            return __spreadArray([], new Set(value.values.flatMap(function (v) { return _this.members(v, active); })), true);
        if (value.kind === "record")
            return __spreadArray([], value.values.keys(), true);
        if (value.kind === "namespace") {
            var available = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_namespaceWrites).call(this, value);
            if (available === undefined)
                return [];
            var replacement = available.findLast(function (write) { return write.path.length === 0; });
            return replacement
                ? this.members(this.evaluate(replacement.value, value.environment), active)
                : __spreadArray([], new Set(available.flatMap(function (w) { return (w.path.length === 1 ? w.path : []); })), true);
        }
        if (value.kind !== "object")
            return [];
        return __spreadArray([], new Set(value.node.properties.flatMap(function (p) {
            return t.isSpreadElement(p)
                ? _this.members(_this.evaluate(p.argument, value.environment), active)
                : [(0, javascriptAstValues_js_1.semanticStaticPropertyKey)(p.key, p.computed)].filter(function (k) {
                    return k !== null && !isObjectPrototypeSetter(p, k);
                });
        })), true);
    };
    JavaScriptSymbolicBindings.prototype.unknownMembers = function (value, active) {
        var _this = this;
        if (active === void 0) { active = new Set(); }
        if (active.has(value))
            return 1;
        active.add(value);
        if (value.kind === "union")
            return value.values.reduce(function (sum, v) { return sum + _this.unknownMembers(v, active); }, 0);
        if (value.kind === "record")
            return 0;
        if (value.kind === "namespace") {
            if (__classPrivateFieldGet(this, _JavaScriptSymbolicBindings_mutated, "f").has(value.bindingId))
                return 1;
            var available = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_namespaceWrites).call(this, value);
            if (available === undefined)
                return 1;
            var replacement = available.findLast(function (write) { return write.path.length === 0; });
            return replacement
                ? this.unknownMembers(this.evaluate(replacement.value, value.environment), active)
                : 0;
        }
        if (value.kind !== "object")
            return 1;
        return value.node.properties.reduce(function (sum, p) {
            return sum +
                (t.isSpreadElement(p)
                    ? _this.unknownMembers(_this.evaluate(p.argument, value.environment), new Set(active))
                    : Number((0, javascriptAstValues_js_1.semanticStaticPropertyKey)(p.key, p.computed) === null));
        }, 0);
    };
    /** Calling a generator creates an iterator; advancing it is not modeled. */
    JavaScriptSymbolicBindings.prototype.callBody = function (fn) {
        return fn.node.generator ? undefined : fn.node.body;
    };
    JavaScriptSymbolicBindings.prototype.bind = function (fn, args, invocationNode, caller) {
        var _this = this;
        var _a, _b, _c;
        var values = new Map();
        (0, javascriptAstValues_js_1.runtimeFunctionParameters)(fn.node).forEach(function (param, index) {
            var _a;
            var target = t.isRestElement(param) ? param.argument : param;
            if (!t.isIdentifier(target))
                return;
            var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(_this.state, target, target.name);
            if (binding)
                values.set(binding.bindingId, t.isRestElement(param)
                    ? { kind: "array", values: args.slice(index) }
                    : ((_a = args[index]) !== null && _a !== void 0 ? _a : (0, javascriptSymbolicValues_js_1.symbolicUnknown)("runtime parameter")));
        });
        var scopeId = (_b = (_a = this.state.scopeByNode.get(fn.node)) === null || _a === void 0 ? void 0 : _a.scopeId) !== null && _b !== void 0 ? _b : (_c = this.state.scopeByNode.get(fn.node.body)) === null || _c === void 0 ? void 0 : _c.scopeId;
        return __assign(__assign(__assign({ values: values, activation: {}, parent: fn.environment }, (caller === undefined ? {} : { caller: caller })), { point: invocationNode !== null && invocationNode !== void 0 ? invocationNode : fn.node, scopeNode: fn.node }), (scopeId === undefined ? {} : { scopeId: scopeId }));
    };
    JavaScriptSymbolicBindings.prototype.arguments = function (node, env) {
        var _this = this;
        return node.arguments.flatMap(function (a) {
            if (!t.isSpreadElement(a))
                return [_this.evaluate(a, env)];
            var value = _this.evaluate(a.argument, env);
            return value.kind === "array"
                ? value.values
                : [(0, javascriptSymbolicValues_js_1.symbolicUnknown)("dynamic spread arguments")];
        });
    };
    return JavaScriptSymbolicBindings;
}());
exports.JavaScriptSymbolicBindings = JavaScriptSymbolicBindings;
_JavaScriptSymbolicBindings_writes = new WeakMap(), _JavaScriptSymbolicBindings_environments = new WeakMap(), _JavaScriptSymbolicBindings_cache = new WeakMap(), _JavaScriptSymbolicBindings_active = new WeakMap(), _JavaScriptSymbolicBindings_activeFunctions = new WeakMap(), _JavaScriptSymbolicBindings_exportAliases = new WeakMap(), _JavaScriptSymbolicBindings_moduleBindings = new WeakMap(), _JavaScriptSymbolicBindings_completedModules = new WeakMap(), _JavaScriptSymbolicBindings_completionGroups = new WeakMap(), _JavaScriptSymbolicBindings_propertyActive = new WeakMap(), _JavaScriptSymbolicBindings_literalPropertyIndex = new WeakMap(), _JavaScriptSymbolicBindings_mutated = new WeakMap(), _JavaScriptSymbolicBindings_electronIdentity = new WeakMap(), _JavaScriptSymbolicBindings_namespaceOwners = new WeakMap(), _JavaScriptSymbolicBindings_unsafeExports = new WeakMap(), _JavaScriptSymbolicBindings_aliasesByBinding = new WeakMap(), _JavaScriptSymbolicBindings_bootstrapTables = new WeakMap(), _JavaScriptSymbolicBindings_remainingEvaluations = new WeakMap(), _JavaScriptSymbolicBindings_depth = new WeakMap(), _JavaScriptSymbolicBindings_instances = new WeakSet(), _JavaScriptSymbolicBindings_withConditions = function _JavaScriptSymbolicBindings_withConditions(value, source) {
    var _a, _b, _c;
    var conditions = (_a = source.conditions) !== null && _a !== void 0 ? _a : [];
    if (conditions.length === 0 && !source.conditionUnresolved)
        return value;
    var variants = (0, javascriptSymbolicValues_js_1.symbolicVariants)(value);
    // Charge the representation expansion before allocating copies. A long
    // sequence of early exits otherwise builds unbounded predicate prefixes.
    for (var _i = 0, variants_1 = variants; _i < variants_1.length; _i++) {
        var variant = variants_1[_i];
        var cost = 1 +
            (conditions.length
                ? conditions.length + ((_c = (_b = variant.conditions) === null || _b === void 0 ? void 0 : _b.length) !== null && _c !== void 0 ? _c : 0)
                : 0);
        if (cost > __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_remainingEvaluations, "f")) {
            __classPrivateFieldSet(this, _JavaScriptSymbolicBindings_remainingEvaluations, 0, "f");
            this.truncated = true;
            return (0, javascriptSymbolicValues_js_1.symbolicUnknown)("symbolic condition resource limit");
        }
        __classPrivateFieldSet(this, _JavaScriptSymbolicBindings_remainingEvaluations, __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_remainingEvaluations, "f") - cost, "f");
    }
    return (0, javascriptSymbolicValues_js_1.symbolicUnion)(variants.map(function (variant) {
        var _a;
        return (__assign(__assign(__assign({}, variant), (conditions.length
            ? { conditions: __spreadArray(__spreadArray([], ((_a = variant.conditions) !== null && _a !== void 0 ? _a : []), true), conditions, true) }
            : {})), (source.conditionUnresolved
            ? { conditionUnresolved: true }
            : {})));
    }));
}, _JavaScriptSymbolicBindings_commonProperty = function _JavaScriptSymbolicBindings_commonProperty(values, key, read) {
    var first = values[0];
    var group = first === undefined ? undefined : __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_completionGroups, "f").get(first);
    if (group === undefined || group.members.size !== values.length)
        return [];
    if (values.length > __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_remainingEvaluations, "f")) {
        this.truncated = true;
        __classPrivateFieldSet(this, _JavaScriptSymbolicBindings_remainingEvaluations, 0, "f");
        return [];
    }
    __classPrivateFieldSet(this, _JavaScriptSymbolicBindings_remainingEvaluations, __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_remainingEvaluations, "f") - values.length, "f");
    // Only the complete, original partition proves an unconditional fact.
    // Added predicates or a subset of exits cannot borrow this proof.
    if (!values.every(function (value) { return group.members.has(value); }))
        return [];
    var common = this.property(group.common, key, read);
    return common.kind === "unknown" ? [] : [common];
}, _JavaScriptSymbolicBindings_property = function _JavaScriptSymbolicBindings_property(value, key, read) {
    var _a;
    var active = (_a = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_propertyActive, "f").get(value)) !== null && _a !== void 0 ? _a : new Set();
    if (active.has(key))
        return (0, javascriptSymbolicValues_js_1.symbolicUnknown)("cyclic property");
    active.add(key);
    __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_propertyActive, "f").set(value, active);
    try {
        return __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_propertyValue).call(this, value, key, read);
    }
    finally {
        active.delete(key);
    }
}, _JavaScriptSymbolicBindings_propertyValue = function _JavaScriptSymbolicBindings_propertyValue(value, key, read) {
    var _a, _b;
    if (value.kind === "external") {
        var path = __spreadArray(__spreadArray([], value.path, true), [key], false);
        if (javascriptElectronMemberWrites_js_1.ELECTRON_MODULE.test((_a = path[0]) !== null && _a !== void 0 ? _a : "") &&
            !__classPrivateFieldGet(this, _JavaScriptSymbolicBindings_electronIdentity, "f").intactExport(path)) {
            return (0, javascriptSymbolicValues_js_1.symbolicUnknown)("overwritten Electron API member");
        }
        return { kind: "external", path: path };
    }
    if (value.kind === "record") {
        var property = value.values.get(key);
        if (key === "exports" &&
            (property === null || property === void 0 ? void 0 : property.kind) === "namespace" &&
            __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_namespaceOwners, "f").has(property.bindingId)) {
            // Preserve namespace identity for members, not a known runtime value.
            return __assign(__assign({}, property), { runtimeValueUnknown: true });
        }
        return property !== null && property !== void 0 ? property : (0, javascriptSymbolicValues_js_1.symbolicUnknown)("missing property");
    }
    if (value.kind === "namespace") {
        if (__classPrivateFieldGet(this, _JavaScriptSymbolicBindings_mutated, "f").has(value.bindingId) ||
            __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_unsafeExports, "f").has("".concat(value.bindingId, ":").concat(key)))
            return (0, javascriptSymbolicValues_js_1.symbolicUnknown)("ambiguous export writes");
        var available = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_namespaceWrites).call(this, value, read, key);
        if (available === undefined) {
            this.unresolved = true;
            return (0, javascriptSymbolicValues_js_1.symbolicUnknown)("module export read boundary is unavailable");
        }
        var replacement = available.findLast(function (write) { return write.path.length === 0; });
        if (replacement)
            return this.property(this.evaluate(replacement.value, value.environment), key, read);
        var writes = available.filter(function (w) { return w.path.length === 1 && w.path[0] === key; });
        var write = writes.at(-1);
        return write
            ? this.evaluate(write.value, value.environment)
            : (0, javascriptSymbolicValues_js_1.symbolicUnknown)("unresolved module export");
    }
    if (value.kind === "object") {
        var index = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_literalPropertyIndex, "f").get(value.node);
        if (index === undefined) {
            var properties = new Map();
            index = properties;
            for (var _i = 0, _c = value.node.properties; _i < _c.length; _i++) {
                var property = _c[_i];
                var name_1 = t.isSpreadElement(property)
                    ? null
                    : (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed);
                if (name_1 === null || t.isSpreadElement(property)) {
                    index = null;
                    break;
                }
                if (isObjectPrototypeSetter(property, name_1))
                    continue;
                properties.set(name_1, property);
            }
            __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_literalPropertyIndex, "f").set(value.node, index);
        }
        if (index !== null) {
            var property = index.get(key);
            if (property !== undefined)
                return __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_objectPropertyValue).call(this, property, value.environment);
            if (key === "__proto__") {
                var prototypeSetter = __spreadArray([], value.node.properties, true).reverse()
                    .filter(function (candidate) {
                    return !t.isSpreadElement(candidate);
                })
                    .find(function (candidate) { return isObjectPrototypeSetter(candidate, key); });
                if (prototypeSetter !== undefined)
                    return __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_objectPropertyValue).call(this, prototypeSetter, value.environment);
            }
            return (0, javascriptSymbolicValues_js_1.symbolicUnknown)("missing property");
        }
        for (var _d = 0, _e = __spreadArray([], value.node.properties, true).reverse(); _d < _e.length; _d++) {
            var p = _e[_d];
            if (t.isSpreadElement(p)) {
                var spread = this.evaluate(p.argument, value.environment);
                var found = this.property(spread, key, {
                    node: p.argument,
                    environment: value.environment,
                });
                if (found.kind !== "unknown")
                    return found;
                if (this.unknownMembers(spread) > 0 ||
                    this.members(spread).includes(key))
                    return found;
            }
            else if ((0, javascriptAstValues_js_1.semanticStaticPropertyKey)(p.key, p.computed) === key) {
                return __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_objectPropertyValue).call(this, p, value.environment);
            }
            else if ((0, javascriptAstValues_js_1.semanticStaticPropertyKey)(p.key, p.computed) === null)
                return (0, javascriptSymbolicValues_js_1.symbolicUnknown)("dynamic property overwrite");
        }
    }
    if (value.kind === "array") {
        var index = (0, javascriptSemanticPropertyPaths_js_1.semanticArrayIndex)(key);
        if (index !== null)
            return (_b = value.values[index]) !== null && _b !== void 0 ? _b : (0, javascriptSymbolicValues_js_1.symbolicUnknown)("missing argument");
    }
    if (value.kind === "iterator" || value.kind === "promise") {
        this.unresolved = true;
        return (0, javascriptSymbolicValues_js_1.symbolicUnknown)("".concat(value.kind, " members are not modeled"));
    }
    return (0, javascriptSymbolicValues_js_1.symbolicUnknown)("unresolved property");
}, _JavaScriptSymbolicBindings_objectPropertyValue = function _JavaScriptSymbolicBindings_objectPropertyValue(property, environment) {
    return t.isObjectMethod(property) && property.kind !== "method"
        ? (0, javascriptSymbolicValues_js_1.symbolicUnknown)("accessor property")
        : this.evaluate(t.isObjectProperty(property) ? property.value : property, environment);
}, _JavaScriptSymbolicBindings_evaluate = function _JavaScriptSymbolicBindings_evaluate(node, env) {
    if (t.isStringLiteral(node) ||
        t.isNumericLiteral(node) ||
        t.isBooleanLiteral(node))
        return { kind: "literal", value: node.value };
    if (t.isNullLiteral(node))
        return { kind: "literal", value: null };
    if (t.isFunction(node))
        return { kind: "function", node: node, environment: env, origins: [] };
    if (t.isObjectExpression(node))
        return { kind: "object", node: node, environment: env };
    if (t.isIdentifier(node))
        return __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_identifier).call(this, node, env);
    if (t.isMemberExpression(node) || t.isOptionalMemberExpression(node)) {
        var key = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(node.property, node.computed);
        return key === null
            ? (0, javascriptSymbolicValues_js_1.symbolicUnknown)("dynamic member")
            : this.property(this.evaluate(node.object, env), key, {
                node: node,
                environment: env,
            });
    }
    if (t.isSequenceExpression(node))
        return this.evaluate(node.expressions.at(-1), env);
    if (t.isAssignmentExpression(node)) {
        if (node.operator === "=")
            return this.evaluate(node.right, env);
        if (node.operator === "&&=" ||
            node.operator === "||=" ||
            node.operator === "??=")
            return __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_logicalValue).call(this, node.operator === "&&="
                ? "&&"
                : node.operator === "||="
                    ? "||"
                    : "??", node.left, node.right, env, true);
        return (0, javascriptSymbolicValues_js_1.symbolicUnknown)("compound assignment result");
    }
    if (t.isAwaitExpression(node))
        return __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_awaited).call(this, this.evaluate(node.argument, env));
    if (t.isUnaryExpression(node)) {
        var value = this.evaluate(node.argument, env);
        if (node.operator === "void")
            return { kind: "literal", value: undefined };
        var truth = (0, javascriptSymbolicValues_js_1.symbolicTruth)(value);
        if (node.operator === "!" && truth !== undefined)
            return { kind: "literal", value: !truth };
    }
    if (t.isConditionalExpression(node)) {
        var truth = (0, javascriptSymbolicValues_js_1.symbolicTruth)(this.evaluate(node.test, env));
        return truth === undefined
            ? (0, javascriptSymbolicValues_js_1.symbolicUnion)([
                (0, javascriptSymbolicValues_js_1.symbolicCondition)(this.evaluate(node.consequent, env), {
                    node: node.test,
                    positive: true,
                }),
                (0, javascriptSymbolicValues_js_1.symbolicCondition)(this.evaluate(node.alternate, env), {
                    node: node.test,
                    positive: false,
                }),
            ])
            : this.evaluate(truth ? node.consequent : node.alternate, env);
    }
    if (t.isLogicalExpression(node))
        return __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_logicalValue).call(this, node.operator, node.left, node.right, env);
    if (t.isCallExpression(node) || t.isOptionalCallExpression(node))
        return __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_call).call(this, node, env);
    return (0, javascriptSymbolicValues_js_1.symbolicUnknown)("unsupported ".concat(node.type));
}, _JavaScriptSymbolicBindings_logicalValue = function _JavaScriptSymbolicBindings_logicalValue(operator, leftNode, rightNode, env, assignment) {
    var _this = this;
    if (assignment === void 0) { assignment = false; }
    var value = this.evaluate(leftNode, env);
    var left = value;
    if (assignment) {
        // A mutable namespace supplies member identity, not a callable root value.
        // Assignment results must not resolve their own write through that identity.
        var alternatives = (0, javascriptSymbolicValues_js_1.symbolicUnion)((0, javascriptSymbolicValues_js_1.symbolicVariants)(value).map(function (variant) {
            return variant.kind === "namespace" && variant.runtimeValueUnknown
                ? __classPrivateFieldGet(_this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_withConditions).call(_this, (0, javascriptSymbolicValues_js_1.symbolicUnknown)("mutable module exports value"), variant)
                : variant;
        }));
        left =
            value.kind === "union"
                ? __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_withConditions).call(this, alternatives, value)
                : alternatives;
    }
    var right = (0, javascriptSymbolicControlFlow_js_1.symbolicLogicalRight)(operator, left);
    if (right !== undefined)
        return right ? this.evaluate(rightNode, env) : left;
    var leftCondition = {
        node: leftNode,
        positive: operator === "&&" ? false : operator === "||" ? true : "not-nullish",
    };
    var rightCondition = {
        node: leftNode,
        positive: operator === "&&" ? true : operator === "||" ? false : "nullish",
    };
    return (0, javascriptSymbolicValues_js_1.symbolicUnion)([
        (0, javascriptSymbolicValues_js_1.symbolicCondition)(left, leftCondition),
        (0, javascriptSymbolicValues_js_1.symbolicCondition)(this.evaluate(rightNode, env), rightCondition),
    ]);
}, _JavaScriptSymbolicBindings_identifier = function _JavaScriptSymbolicBindings_identifier(node, env) {
    var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(this.state, node, node.name);
    if (!binding &&
        node.name === "undefined" &&
        !(0, javascriptSemanticState_js_1.semanticResolutionBlocked)(this.state, node, node.name))
        return { kind: "literal", value: undefined };
    if (!binding)
        return !(0, javascriptSemanticState_js_1.semanticResolutionBlocked)(this.state, node, node.name) &&
            ["require", "navigator", "String", "Boolean"].includes(node.name)
            ? { kind: "external", path: [node.name] }
            : (0, javascriptSymbolicValues_js_1.symbolicUnknown)("unbound identifier");
    if (binding.definitions.some(function (d) { return d.kind === "assignment"; }))
        return (0, javascriptSymbolicValues_js_1.symbolicUnknown)("reassigned binding");
    // Electron member identity is checked at the selected property. A write
    // to one method must not erase the module origin or unaffected siblings.
    var electronOrigin = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_electronIdentity, "f").exportPath(node);
    if (electronOrigin === undefined && __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_mutated, "f").has(binding.bindingId))
        return (0, javascriptSymbolicValues_js_1.symbolicUnknown)("dynamic member writes");
    for (var e = env; e; e = e.parent) {
        var value_1 = e.values.get(binding.bindingId);
        if (value_1)
            return value_1;
    }
    if (electronOrigin === undefined && __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_writes, "f").has(binding.bindingId))
        return (0, javascriptSymbolicValues_js_1.symbolicUnknown)("overwritten object members");
    var initializer = binding.initializers.length === 1 ? binding.initializers[0] : undefined;
    if (!initializer)
        return (0, javascriptSymbolicValues_js_1.symbolicUnknown)("missing or ambiguous initializer");
    var boundary = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_readBoundary).call(this, binding.scopeId, env, node);
    var point = boundary === undefined ? undefined : boundary.node[boundary.edge];
    if (!initializer.entryBody &&
        !binding.definitions.every(function (_a) {
            var kind = _a.kind;
            return kind === "function";
        }) &&
        (initializer.node.end == null ||
            point == null ||
            initializer.node.end > point)) {
        this.unresolved = true;
        return (0, javascriptSymbolicValues_js_1.symbolicUnknown)("initializer not available at this read");
    }
    if (this.state.conditionallySkippedExpressions.has(initializer.node))
        return (0, javascriptSymbolicValues_js_1.symbolicUnknown)("conditional initializer");
    var value = this.evaluate(initializer.node, env);
    for (var _i = 0, _a = initializer.projection; _i < _a.length; _i++) {
        var key = _a[_i];
        if (key === null)
            return (0, javascriptSymbolicValues_js_1.symbolicUnknown)("dynamic destructuring");
        value = this.property(value, String(key), {
            node: initializer.node,
            environment: env,
        });
    }
    return value;
}, _JavaScriptSymbolicBindings_readBoundary = function _JavaScriptSymbolicBindings_readBoundary(bindingScopeId, environment, readNode) {
    var _a, _b, _c;
    var current = environment;
    var child;
    while (current) {
        if (__classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_scopeContains).call(this, bindingScopeId, current.scopeId)) {
            var point_1 = (_a = child === null || child === void 0 ? void 0 : child.point) !== null && _a !== void 0 ? _a : readNode;
            if (current.completedAt !== undefined)
                return { node: current.completedAt, edge: "end" };
            if (current.scopeNode && !__classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_nodeWithin).call(this, point_1, current.scopeNode))
                return undefined;
            return { node: point_1, edge: "start" };
        }
        child = current;
        current = current.parent;
    }
    var outermost = environment;
    while (outermost.parent)
        outermost = outermost.parent;
    var point = (_c = (_b = outermost.point) !== null && _b !== void 0 ? _b : environment.point) !== null && _c !== void 0 ? _c : readNode;
    return { node: point, edge: "start" };
}, _JavaScriptSymbolicBindings_scopeContains = function _JavaScriptSymbolicBindings_scopeContains(bindingScopeId, environmentScopeId) {
    var _a, _b;
    var scopeId = bindingScopeId;
    while (scopeId !== null) {
        if (scopeId === environmentScopeId)
            return true;
        scopeId = (_b = (_a = this.state.scopesById.get(scopeId)) === null || _a === void 0 ? void 0 : _a.parentScopeId) !== null && _b !== void 0 ? _b : null;
    }
    return false;
}, _JavaScriptSymbolicBindings_nodeWithin = function _JavaScriptSymbolicBindings_nodeWithin(node, ancestor) {
    if (!ancestor)
        return false;
    var current = node;
    while (current) {
        if (current === ancestor)
            return true;
        current = this.state.parentsByNode.get(current);
    }
    return false;
}, _JavaScriptSymbolicBindings_completedEnvironment = function _JavaScriptSymbolicBindings_completedEnvironment(environment, activation, returnPoint) {
    if (environment === activation)
        return __assign(__assign({}, environment), { completedAt: returnPoint });
    if (environment.parent === undefined)
        return undefined;
    var parent = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_completedEnvironment).call(this, environment.parent, activation, returnPoint);
    return parent === undefined ? undefined : __assign(__assign({}, environment), { parent: parent });
}, _JavaScriptSymbolicBindings_awaited = function _JavaScriptSymbolicBindings_awaited(value) {
    var _this = this;
    return (0, javascriptSymbolicValues_js_1.symbolicUnion)((0, javascriptSymbolicValues_js_1.symbolicVariants)(value).map(function (variant) {
        return variant.kind === "promise"
            ? __classPrivateFieldGet(_this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_withConditions).call(_this, __classPrivateFieldGet(_this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_awaited).call(_this, variant.value), variant)
            : variant;
    }));
}, _JavaScriptSymbolicBindings_completeReturnedValue = function _JavaScriptSymbolicBindings_completeReturnedValue(value, activation, fallbackPoint, origins) {
    var _this = this;
    if (value.kind === "union")
        return (0, javascriptSymbolicValues_js_1.symbolicUnion)(value.values.map(function (variant) {
            return __classPrivateFieldGet(_this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_completeReturnedValue).call(_this, variant, activation, fallbackPoint, origins);
        }));
    if (value.kind !== "function" && value.kind !== "promise")
        return value;
    var returnPoint = value.returnPoint, returned = __rest(value, ["returnPoint"]);
    var point = returnPoint !== null && returnPoint !== void 0 ? returnPoint : fallbackPoint;
    if (returned.kind === "promise")
        return __assign(__assign({}, returned), { value: __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_completeReturnedValue).call(this, returned.value, activation, point, origins) });
    var environment = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_completedEnvironment).call(this, returned.environment, activation, point);
    return __assign(__assign({}, returned), { environment: environment !== null && environment !== void 0 ? environment : returned.environment, origins: __spreadArray(__spreadArray([], origins, true), returned.origins, true) });
}, _JavaScriptSymbolicBindings_namespaceReadBoundary = function _JavaScriptSymbolicBindings_namespaceReadBoundary(value, read) {
    var scopeId = value.environment.scopeId;
    var activation = value.environment.activation;
    if (scopeId === undefined || activation === undefined)
        return undefined;
    var captured = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_hasActivation).call(this, read.environment, activation);
    // Replaying a factory-owned initializer/spread reads at capture, even
    // when a later closure observes it after the activation completed.
    if (captured &&
        __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_owningFunction).call(this, read.node) === value.environment.scopeNode)
        return { node: read.node, edge: "start" };
    var caller = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_namespaceCallerBoundary).call(this, value, read.environment, activation);
    if (caller !== undefined)
        return caller;
    if (!captured)
        return undefined;
    var boundary = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_readBoundary).call(this, scopeId, read.environment, read.node);
    return boundary !== undefined &&
        __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_owningFunction).call(this, boundary.node) === value.environment.scopeNode
        ? boundary
        : undefined;
}, _JavaScriptSymbolicBindings_hasActivation = function _JavaScriptSymbolicBindings_hasActivation(environment, activation) {
    var _a;
    for (var current = environment; current; current = current.parent) {
        if (__classPrivateFieldSet(this, _JavaScriptSymbolicBindings_remainingEvaluations, (_a = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_remainingEvaluations, "f"), --_a), "f") < 0) {
            this.truncated = true;
            return false;
        }
        if (current.activation === activation)
            return true;
    }
    return false;
}, _JavaScriptSymbolicBindings_namespaceCallerBoundary = function _JavaScriptSymbolicBindings_namespaceCallerBoundary(value, environment, activation) {
    var _a;
    for (var current = environment; current.caller !== undefined; current = current.caller) {
        if (__classPrivateFieldSet(this, _JavaScriptSymbolicBindings_remainingEvaluations, (_a = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_remainingEvaluations, "f"), --_a), "f") < 0) {
            this.truncated = true;
            return undefined;
        }
        var point = current.point;
        if (point !== undefined &&
            __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_owningFunction).call(this, point) === value.environment.scopeNode &&
            __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_hasActivation).call(this, current.caller, activation))
            return { node: point, edge: "start" };
    }
    return undefined;
}, _JavaScriptSymbolicBindings_owningFunction = function _JavaScriptSymbolicBindings_owningFunction(node) {
    var current = node;
    while (current !== undefined && !t.isFunction(current))
        current = this.state.parentsByNode.get(current);
    return current;
}, _JavaScriptSymbolicBindings_namespaceWrites = function _JavaScriptSymbolicBindings_namespaceWrites(value, read, selectedKey) {
    var _a, _b, _c;
    var writes = (_a = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_writes, "f").get(value.bindingId)) !== null && _a !== void 0 ? _a : [];
    var completedAt = value.environment.completedAt;
    var boundary = read === undefined ? undefined : __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_namespaceReadBoundary).call(this, value, read);
    if (__classPrivateFieldGet(this, _JavaScriptSymbolicBindings_remainingEvaluations, "f") <= 0) {
        this.truncated = true;
        return undefined;
    }
    var sourcePoint = boundary === null || boundary === void 0 ? void 0 : boundary.node[boundary.edge];
    if (boundary !== undefined && sourcePoint == null)
        return undefined;
    if (completedAt !== undefined && completedAt.end == null)
        return undefined;
    if (sourcePoint == null && completedAt === undefined)
        return read === undefined ? writes : undefined;
    // An owned snapshot cannot read beyond either its capture or this exit.
    var point = Math.min(sourcePoint !== null && sourcePoint !== void 0 ? sourcePoint : Infinity, (_b = completedAt === null || completedAt === void 0 ? void 0 : completedAt.end) !== null && _b !== void 0 ? _b : Infinity);
    var commonThrough = (_c = value.environment.commonThrough) === null || _c === void 0 ? void 0 : _c.end;
    var changed = new Set();
    if (commonThrough != null) {
        if (writes.length > __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_remainingEvaluations, "f")) {
            __classPrivateFieldSet(this, _JavaScriptSymbolicBindings_remainingEvaluations, 0, "f");
            this.truncated = true;
            return undefined;
        }
        __classPrivateFieldSet(this, _JavaScriptSymbolicBindings_remainingEvaluations, __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_remainingEvaluations, "f") - writes.length, "f");
        for (var _i = 0, writes_1 = writes; _i < writes_1.length; _i++) {
            var write = writes_1[_i];
            if (write.site.end == null)
                return undefined;
            if (write.site.end > completedAt.end &&
                write.site.end <= commonThrough) {
                if (write.path.length === 0)
                    return [];
                changed.add(write.path[0]);
            }
        }
    }
    return writes.filter(function (write) {
        return write.site.end != null &&
            write.site.end <= point &&
            (changed.size === 0 ||
                (write.path.length > 0
                    ? !changed.has(write.path[0])
                    : selectedKey !== undefined && !changed.has(selectedKey)));
    });
}, _JavaScriptSymbolicBindings_completeNamespace = function _JavaScriptSymbolicBindings_completeNamespace(value, point, commonThrough) {
    var values = new Map(value.environment.values);
    var environment = __assign(__assign(__assign({}, value.environment), { values: values, completedAt: point }), (commonThrough === undefined ? {} : { commonThrough: commonThrough }));
    var completed = __assign(__assign({}, value), { environment: environment });
    // A completed activation owns coherent views of both parameter aliases.
    // Merely copying completedAt loses that proof when `exports` escapes.
    // This map has only the recognized factory's module/exports/loader slots.
    for (var _i = 0, _a = value.environment.values; _i < _a.length; _i++) {
        var _b = _a[_i], bindingId = _b[0], slot = _b[1];
        if (slot === value)
            values.set(bindingId, completed);
        else if (__classPrivateFieldGet(this, _JavaScriptSymbolicBindings_moduleBindings, "f").has(bindingId) &&
            __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_exportAliases, "f").get(bindingId) === value.bindingId &&
            slot.kind === "record" &&
            slot.values.get("exports") === value) {
            values.set(bindingId, __assign(__assign({}, slot), { values: new Map(slot.values).set("exports", completed) }));
        }
    }
    return completed;
}, _JavaScriptSymbolicBindings_moduleExports = function _JavaScriptSymbolicBindings_moduleExports(value) {
    var _this = this;
    var factory = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_namespaceOwners, "f").get(value.bindingId);
    if (factory === undefined)
        return value;
    var cached = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_completedModules, "f").get(value.environment);
    if (cached !== undefined)
        return cached;
    if (__classPrivateFieldGet(this, _JavaScriptSymbolicBindings_activeFunctions, "f").has(factory))
        return (0, javascriptSymbolicValues_js_1.symbolicUnknown)("recursive module completion");
    __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_activeFunctions, "f").add(factory);
    try {
        // Factory return values are ignored by the loader. Each reachable exit
        // still owns a distinct initialization boundary and branch predicates.
        var flow = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_returnFlow).call(this, t.isBlockStatement(factory.body) ? factory.body.body : [], value.environment, function (statement) { return __classPrivateFieldGet(_this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_completeNamespace).call(_this, value, statement); });
        var completed = (0, javascriptSymbolicValues_js_1.symbolicUnion)(__spreadArray(__spreadArray([], flow.values, true), (flow.fallsThrough
            ? [
                __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_withConditions).call(this, __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_completeNamespace).call(this, value, factory.body), flow),
            ]
            : []), true));
        var variants = (0, javascriptSymbolicValues_js_1.symbolicVariants)(completed);
        if (variants.length > 1 &&
            variants.every(function (variant) {
                var _a;
                return variant.kind === "namespace" &&
                    ((_a = variant.environment.completedAt) === null || _a === void 0 ? void 0 : _a.end) != null &&
                    !variant.conditionUnresolved;
            })) {
            if (variants.length > __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_remainingEvaluations, "f")) {
                __classPrivateFieldSet(this, _JavaScriptSymbolicBindings_remainingEvaluations, 0, "f");
                this.truncated = true;
            }
            else {
                __classPrivateFieldSet(this, _JavaScriptSymbolicBindings_remainingEvaluations, __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_remainingEvaluations, "f") - variants.length, "f");
                var exits = variants;
                var first = exits[0].environment.completedAt;
                var last = first;
                for (var _i = 0, exits_1 = exits; _i < exits_1.length; _i++) {
                    var exit = exits_1[_i];
                    var point = exit.environment.completedAt;
                    if (point.end < first.end)
                        first = point;
                    if (point.end > last.end)
                        last = point;
                }
                var common = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_completeNamespace).call(this, value, first, last);
                var group = { members: new Set(variants), common: common };
                for (var _a = 0, variants_2 = variants; _a < variants_2.length; _a++) {
                    var variant = variants_2[_a];
                    __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_completionGroups, "f").set(variant, group);
                }
            }
        }
        __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_completedModules, "f").set(value.environment, completed);
        return completed;
    }
    finally {
        __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_activeFunctions, "f").delete(factory);
    }
}, _JavaScriptSymbolicBindings_call = function _JavaScriptSymbolicBindings_call(node, env) {
    var _this = this;
    var callee = this.evaluate(node.callee, env);
    var args = this.arguments(node, env);
    return (0, javascriptSymbolicValues_js_1.symbolicUnion)((0, javascriptSymbolicValues_js_1.symbolicVariants)(callee).map(function (value) {
        var _a;
        var result;
        if (value.kind === "loader") {
            var key = args[0];
            var loaded = (key === null || key === void 0 ? void 0 : key.kind) === "literal"
                ? ((_a = value.modules.get(String(key.value))) !== null && _a !== void 0 ? _a : (0, javascriptSymbolicValues_js_1.symbolicUnknown)("missing module"))
                : (0, javascriptSymbolicValues_js_1.symbolicUnknown)("dynamic module");
            result =
                loaded.kind === "namespace" ? __classPrivateFieldGet(_this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_moduleExports).call(_this, loaded) : loaded;
        }
        else if (value.kind === "external" &&
            value.path.join(".") === "require") {
            var spec = args[0];
            result =
                (spec === null || spec === void 0 ? void 0 : spec.kind) === "literal" && typeof spec.value === "string"
                    ? { kind: "external", path: [spec.value] }
                    : (0, javascriptSymbolicValues_js_1.symbolicUnknown)("dynamic require");
        }
        else if (value.kind !== "function" ||
            __classPrivateFieldGet(_this, _JavaScriptSymbolicBindings_activeFunctions, "f").has(value.node)) {
            result = (0, javascriptSymbolicValues_js_1.symbolicUnknown)("unresolved or recursive call");
        }
        else if (_this.callBody(value) === undefined) {
            // Calling a generator creates an iterator without running its body.
            result = { kind: "iterator" };
        }
        else {
            __classPrivateFieldGet(_this, _JavaScriptSymbolicBindings_activeFunctions, "f").add(value.node);
            try {
                var bound = _this.bind(value, args, node, env);
                var returned = t.isBlockStatement(value.node.body)
                    ? __classPrivateFieldGet(_this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_returns).call(_this, value.node.body.body, bound)
                    : _this.evaluate(value.node.body, bound);
                var completed = __classPrivateFieldGet(_this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_completeReturnedValue).call(_this, returned, bound, value.node.body, __spreadArray(__spreadArray([], value.origins, true), [node], false));
                // Async calls return a truthy Promise; only await selects its value.
                result = value.node.async
                    ? { kind: "promise", value: __classPrivateFieldGet(_this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_awaited).call(_this, completed) }
                    : completed;
            }
            finally {
                __classPrivateFieldGet(_this, _JavaScriptSymbolicBindings_activeFunctions, "f").delete(value.node);
            }
        }
        return __classPrivateFieldGet(_this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_withConditions).call(_this, result, value);
    }));
}, _JavaScriptSymbolicBindings_returns = function _JavaScriptSymbolicBindings_returns(statements, env) {
    var _this = this;
    var flow = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_returnFlow).call(this, statements, env, function (statement) {
        var value = _this.evaluate(statement.argument, env);
        return (0, javascriptSymbolicValues_js_1.symbolicUnion)((0, javascriptSymbolicValues_js_1.symbolicVariants)(value).map(function (variant) {
            return variant.kind === "function" || variant.kind === "promise"
                ? __assign(__assign({}, variant), { returnPoint: statement }) : variant;
        }));
    });
    return (0, javascriptSymbolicValues_js_1.symbolicUnion)(__spreadArray(__spreadArray([], flow.values, true), (flow.fallsThrough
        ? [__classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_withConditions).call(this, { kind: "literal", value: undefined }, flow)]
        : []), true));
}, _JavaScriptSymbolicBindings_returnFlow = function _JavaScriptSymbolicBindings_returnFlow(statements, env, returnedValue, depth) {
    var _this = this;
    var _a, _b, _c, _d, _e;
    var _f;
    if (depth === void 0) { depth = 0; }
    var possible = [];
    var unresolvedFallthrough = false;
    var continuationConditions = [];
    var guardCurrentPath = function (value) {
        return __classPrivateFieldGet(_this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_withConditions).call(_this, value, __assign({ conditions: continuationConditions }, (unresolvedFallthrough ? { conditionUnresolved: true } : {})));
    };
    var _loop_1 = function (statement) {
        if (__classPrivateFieldSet(this_1, _JavaScriptSymbolicBindings_remainingEvaluations, (_f = __classPrivateFieldGet(this_1, _JavaScriptSymbolicBindings_remainingEvaluations, "f"), --_f), "f") < 0 || depth >= 128) {
            this_1.truncated = true;
            return { value: {
                    values: __spreadArray(__spreadArray([], possible, true), [(0, javascriptSymbolicValues_js_1.symbolicUnknown)("symbolic resource limit")], false),
                    fallsThrough: false,
                } };
        }
        if (t.isThrowStatement(statement))
            return { value: {
                    values: __spreadArray(__spreadArray([], possible, true), [(0, javascriptSymbolicValues_js_1.symbolicUnknown)("wrapper exits by throwing")], false),
                    fallsThrough: false,
                } };
        if (t.isReturnStatement(statement)) {
            return { value: {
                    values: __spreadArray(__spreadArray([], possible, true), [guardCurrentPath(returnedValue(statement))], false),
                    fallsThrough: false,
                } };
        }
        if (t.isBlockStatement(statement)) {
            var flow = __classPrivateFieldGet(this_1, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_returnFlow).call(this_1, statement.body, env, returnedValue, depth + 1);
            possible.push.apply(possible, flow.values.map(guardCurrentPath));
            if (!flow.fallsThrough)
                return { value: { values: possible, fallsThrough: false } };
            continuationConditions.push.apply(continuationConditions, ((_a = flow.conditions) !== null && _a !== void 0 ? _a : []));
            unresolvedFallthrough || (unresolvedFallthrough = flow.conditionUnresolved === true);
        }
        if (t.isIfStatement(statement)) {
            var truth_1 = (0, javascriptSymbolicValues_js_1.symbolicTruth)(this_1.evaluate(statement.test, env));
            var branches = truth_1 === undefined
                ? [statement.consequent, statement.alternate]
                : [truth_1 ? statement.consequent : statement.alternate];
            var flows = branches.map(function (branch) {
                return __classPrivateFieldGet(_this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_returnFlow).call(_this, branch ? [branch] : [], env, returnedValue, depth + 1);
            });
            possible.push.apply(possible, flows.flatMap(function (flow, index) {
                return flow.values.map(function (value) {
                    var guarded = guardCurrentPath(value);
                    return truth_1 === undefined
                        ? (0, javascriptSymbolicValues_js_1.symbolicCondition)(guarded, {
                            node: statement.test,
                            positive: index === 0,
                        })
                        : guarded;
                });
            }));
            if (flows.every(function (flow) { return !flow.fallsThrough; }))
                return { value: { values: possible, fallsThrough: false } };
            if (truth_1 !== undefined) {
                continuationConditions.push.apply(continuationConditions, ((_c = (_b = flows[0]) === null || _b === void 0 ? void 0 : _b.conditions) !== null && _c !== void 0 ? _c : []));
                unresolvedFallthrough || (unresolvedFallthrough = ((_d = flows[0]) === null || _d === void 0 ? void 0 : _d.conditionUnresolved) === true);
            }
            else {
                var fallthrough = flows.flatMap(function (flow, index) {
                    return flow.fallsThrough ? [{ flow: flow, index: index }] : [];
                });
                if (fallthrough.length === 1 &&
                    ((_e = fallthrough[0]) === null || _e === void 0 ? void 0 : _e.flow.values.length) === 0)
                    continuationConditions.push({
                        node: statement.test,
                        positive: fallthrough[0].index === 0,
                    });
                else if (fallthrough.length > 0 &&
                    (fallthrough.length < flows.length ||
                        fallthrough.some(function (_a) {
                            var flow = _a.flow;
                            return flow.values.length > 0;
                        })))
                    unresolvedFallthrough = true;
            }
        }
        if (t.isLoop(statement) ||
            t.isSwitchStatement(statement) ||
            t.isTryStatement(statement) ||
            t.isLabeledStatement(statement) ||
            t.isWithStatement(statement)) {
            if (containsOwnedReturn(statement)) {
                possible.push((0, javascriptSymbolicValues_js_1.symbolicUnknown)("unsupported return control flow: ".concat(statement.type)));
                unresolvedFallthrough = true;
            }
        }
    };
    var this_1 = this;
    for (var _i = 0, statements_1 = statements; _i < statements_1.length; _i++) {
        var statement = statements_1[_i];
        var state_1 = _loop_1(statement);
        if (typeof state_1 === "object")
            return state_1.value;
    }
    return __assign(__assign({ values: possible, fallsThrough: true }, (continuationConditions.length
        ? { conditions: continuationConditions }
        : {})), (unresolvedFallthrough ? { conditionUnresolved: true } : {}));
}, _JavaScriptSymbolicBindings_indexBootstrap = function _JavaScriptSymbolicBindings_indexBootstrap(call) {
    var _this = this;
    var _a, _b;
    var bootstrap = (0, javascriptBootstrap_js_1.javascriptBootstrapAt)(call, this.state);
    if (!bootstrap)
        return;
    var modules = new Map();
    var tableAliases = new Set([bootstrap.tableBindingId]);
    var pendingAliases = [bootstrap.tableBindingId];
    while (pendingAliases.length > 0) {
        var source = pendingAliases.pop();
        for (var _i = 0, _c = (_a = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_aliasesByBinding, "f").get(source)) !== null && _a !== void 0 ? _a : []; _i < _c.length; _i++) {
            var alias = _c[_i];
            if (!tableAliases.has(alias)) {
                tableAliases.add(alias);
                pendingAliases.push(alias);
            }
        }
    }
    for (var _d = 0, _e = bootstrap.table.properties; _d < _e.length; _d++) {
        var property = _e[_d];
        var factory = (0, javascriptStaticAnalysisHelpers_js_1.moduleFactory)(property);
        if (!factory)
            continue;
        var moduleKey = (0, javascriptStaticAnalysisHelpers_js_1.modulePropertyName)(property);
        var values = new Map();
        var environment = __assign({ values: values, activation: {}, point: factory.body, scopeNode: factory }, (((_b = this.state.scopeByNode.get(factory)) === null || _b === void 0 ? void 0 : _b.scopeId) === undefined
            ? {}
            : { scopeId: this.state.scopeByNode.get(factory).scopeId }));
        var _f = (0, javascriptAstValues_js_1.runtimeFunctionParameters)(factory), first = _f[0], second = _f[1], third = _f[2];
        var binding = function (n) {
            var _a;
            return t.isIdentifier(n)
                ? (_a = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(_this.state, n, n.name)) === null || _a === void 0 ? void 0 : _a.bindingId
                : undefined;
        };
        var moduleId = binding(first);
        var exportsId = binding(second);
        var loaderId = binding(third);
        var namespaceId = "".concat(String(factory.start), ":exports");
        __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_namespaceOwners, "f").set(namespaceId, factory);
        var namespace = {
            kind: "namespace",
            bindingId: namespaceId,
            environment: environment,
        };
        if (moduleId) {
            values.set(moduleId, {
                kind: "record",
                values: new Map([["exports", namespace]]),
            });
            __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_exportAliases, "f").set(moduleId, namespaceId);
            __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_moduleBindings, "f").add(moduleId);
        }
        if (exportsId) {
            values.set(exportsId, namespace);
            __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_exportAliases, "f").set(exportsId, namespaceId);
        }
        if (loaderId)
            values.set(loaderId, { kind: "loader", modules: modules });
        __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_environments, "f").set(factory, environment);
        modules.set(moduleKey, namespace);
    }
    __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_bootstrapTables, "f").push({ tableAliases: tableAliases, modules: modules });
}, _JavaScriptSymbolicBindings_indexBindingAliases = function _JavaScriptSymbolicBindings_indexBindingAliases() {
    var _a;
    for (var _i = 0, _b = this.state.bindingsById.values(); _i < _b.length; _i++) {
        var binding = _b[_i];
        var initializer = binding.initializers[0];
        if (!initializer ||
            initializer.entryBody !== undefined ||
            initializer.projection.length !== 0 ||
            !t.isIdentifier(initializer.node))
            continue;
        var source = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(this.state, initializer.node, initializer.node.name);
        if (!source)
            continue;
        var aliases = (_a = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_aliasesByBinding, "f").get(source.bindingId)) !== null && _a !== void 0 ? _a : [];
        aliases.push(binding.bindingId);
        __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_aliasesByBinding, "f").set(source.bindingId, aliases);
    }
}, _JavaScriptSymbolicBindings_invalidateBootstrapTable = function _JavaScriptSymbolicBindings_invalidateBootstrapTable(tableAliases, modules) {
    var _a, _b, _c;
    var invalidateAll = false;
    var invalidSlots = new Set();
    for (var _i = 0, tableAliases_1 = tableAliases; _i < tableAliases_1.length; _i++) {
        var bindingId = tableAliases_1[_i];
        if (__classPrivateFieldGet(this, _JavaScriptSymbolicBindings_mutated, "f").has(bindingId))
            invalidateAll = true;
        for (var _d = 0, _e = (_b = (_a = this.state.bindingsById.get(bindingId)) === null || _a === void 0 ? void 0 : _a.definitions) !== null && _b !== void 0 ? _b : []; _d < _e.length; _d++) {
            var definition = _e[_d];
            if (definition.kind === "assignment")
                invalidateAll = true;
        }
        for (var _f = 0, _g = (_c = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_writes, "f").get(bindingId)) !== null && _c !== void 0 ? _c : []; _f < _g.length; _f++) {
            var write = _g[_f];
            if (write.path.length === 0)
                invalidateAll = true;
            else
                invalidSlots.add(write.path[0]);
        }
    }
    if (invalidateAll)
        modules.clear();
    else
        for (var _h = 0, invalidSlots_1 = invalidSlots; _h < invalidSlots_1.length; _h++) {
            var key = invalidSlots_1[_h];
            modules.delete(key);
        }
}, _JavaScriptSymbolicBindings_indexWriteSite = function _JavaScriptSymbolicBindings_indexWriteSite(target, site) {
    var direct = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(target).node;
    if ((t.isIdentifier(direct) || t.isMemberExpression(direct)) &&
        !t.isForOfStatement(site) &&
        !t.isForInStatement(site)) {
        // Retain the operator so stored writes use the same result semantics as
        // inline assignments, rather than treating every write as its RHS.
        __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_indexWrite).call(this, direct, site, site);
        return;
    }
    for (var _i = 0, _a = (0, javascriptAstValues_js_1.semanticWriteTargets)(target); _i < _a.length; _i++) {
        var leaf = _a[_i];
        __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_indexWrite).call(this, leaf, site, site, false);
    }
}, _JavaScriptSymbolicBindings_indexWrite = function _JavaScriptSymbolicBindings_indexWrite(target, value, site, exact) {
    var _a;
    if (exact === void 0) { exact = true; }
    var path = [];
    var root = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(target).node;
    var dynamic = !exact;
    while (t.isMemberExpression(root)) {
        var key = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(root.property, root.computed);
        if (key === null)
            dynamic = true;
        else
            path.unshift(key);
        root = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(root.object).node;
    }
    if (dynamic && t.isIdentifier(root)) {
        var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(this.state, root, root.name);
        if (binding)
            __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_mutated, "f").add((_a = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_exportAliases, "f").get(binding.bindingId)) !== null && _a !== void 0 ? _a : binding.bindingId);
        return;
    }
    if (t.isIdentifier(root))
        __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_instances, "m", _JavaScriptSymbolicBindings_addWrite).call(this, root, path, value, site);
}, _JavaScriptSymbolicBindings_addWrite = function _JavaScriptSymbolicBindings_addWrite(root, path, value, site) {
    var _a, _b;
    var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(this.state, root, root.name);
    if (!binding)
        return;
    var alias = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_exportAliases, "f").get(binding.bindingId);
    if (__classPrivateFieldGet(this, _JavaScriptSymbolicBindings_moduleBindings, "f").has(binding.bindingId) && path[0] !== "exports")
        return;
    var key = alias !== null && alias !== void 0 ? alias : binding.bindingId;
    var selected = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_moduleBindings, "f").has(binding.bindingId)
        ? path.slice(1)
        : path;
    if (alias) {
        var owner = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_namespaceOwners, "f").get(alias);
        for (var parent_1 = this.state.parentsByNode.get(site); parent_1 && parent_1 !== owner; parent_1 = this.state.parentsByNode.get(parent_1)) {
            if (t.isFunction(parent_1) ||
                t.isIfStatement(parent_1) ||
                t.isConditionalExpression(parent_1) ||
                t.isLogicalExpression(parent_1) ||
                t.isLoop(parent_1) ||
                t.isSwitchCase(parent_1) ||
                t.isTryStatement(parent_1)) {
                if (selected.length === 0)
                    __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_mutated, "f").add(key);
                else
                    __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_unsafeExports, "f").add("".concat(key, ":").concat((_a = selected[0]) !== null && _a !== void 0 ? _a : ""));
                return;
            }
        }
    }
    var writes = (_b = __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_writes, "f").get(key)) !== null && _b !== void 0 ? _b : [];
    writes.push({ path: selected, value: value, site: site });
    __classPrivateFieldGet(this, _JavaScriptSymbolicBindings_writes, "f").set(key, writes);
};
