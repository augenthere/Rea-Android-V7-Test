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
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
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
var _GetterResultWalker_instances, _GetterResultWalker_pending, _GetterResultWalker_aliases, _GetterResultWalker_scope, _GetterResultWalker_enqueue, _GetterResultWalker_retain, _GetterResultWalker_privateRead, _GetterResultWalker_localBinding, _GetterResultWalker_cycle, _GetterResultWalker_alias, _GetterResultWalker_aliasOrigins, _GetterResultWalker_ownsThis, _GetterResultWalker_privateValue, _GetterResultWalker_thisValue, _GetterResultWalker_superValue, _GetterResultWalker_member, _GetterResultWalker_visit;
Object.defineProperty(exports, "__esModule", { value: true });
exports.expandSemanticGetterResult = void 0;
var t = require("@babel/types");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptSemanticCallableResults_js_1 = require("./javascriptSemanticCallableResults.js");
var javascriptSemanticMutationInitializers_js_1 = require("./javascriptSemanticMutationInitializers.js");
var javascriptSemanticReferenceSources_js_1 = require("./javascriptSemanticReferenceSources.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
/** Branch syntax contributes alternatives without evaluating application code. */
var resultBranches = function (node) {
    if (t.isConditionalExpression(node))
        return [node.consequent, node.alternate];
    if (t.isLogicalExpression(node))
        return [node.left, node.right];
    if (t.isSequenceExpression(node)) {
        var last = node.expressions.at(-1);
        return last === undefined ? [] : [last];
    }
    if (t.isAssignmentExpression(node)) {
        if (node.operator === "=")
            return [node.right];
        if (["&&=", "||=", "??="].includes(node.operator))
            return [node.left, node.right];
    }
    return undefined;
};
/** Each walk owns local aliases; getter-to-getter traversal belongs to the query worklist. */
var GetterResultWalker = /** @class */ (function () {
    function GetterResultWalker(job, query, resolvers) {
        var _a;
        _GetterResultWalker_instances.add(this);
        this.job = job;
        this.query = query;
        this.resolvers = resolvers;
        _GetterResultWalker_pending.set(this, []);
        _GetterResultWalker_aliases.set(this, new Map());
        _GetterResultWalker_scope.set(this, void 0);
        var _loop_1 = function (node) {
            if (node !== null)
                __classPrivateFieldGet(this_1, _GetterResultWalker_instances, "m", _GetterResultWalker_enqueue).call(this_1, function () { return ({ node: node, path: job.path }); });
        };
        var this_1 = this;
        for (var _i = 0, _b = (0, javascriptSemanticCallableResults_js_1.semanticCallableResultExpressions)(job.invocation.getter); _i < _b.length; _i++) {
            var node = _b[_i].node;
            _loop_1(node);
        }
        __classPrivateFieldSet(this, _GetterResultWalker_scope, (_a = query.state.scopeByNode.get(job.invocation.getter)) === null || _a === void 0 ? void 0 : _a.scopeId, "f");
    }
    GetterResultWalker.prototype.run = function () {
        for (var cursor = 0; cursor < __classPrivateFieldGet(this, _GetterResultWalker_pending, "f").length; cursor++) {
            var current = __classPrivateFieldGet(this, _GetterResultWalker_pending, "f")[cursor];
            if (current !== undefined)
                __classPrivateFieldGet(this, _GetterResultWalker_instances, "m", _GetterResultWalker_visit).call(this, current);
        }
    };
    return GetterResultWalker;
}());
_GetterResultWalker_pending = new WeakMap(), _GetterResultWalker_aliases = new WeakMap(), _GetterResultWalker_scope = new WeakMap(), _GetterResultWalker_instances = new WeakSet(), _GetterResultWalker_enqueue = function _GetterResultWalker_enqueue(create) {
    if (!this.query.reserveResult())
        return;
    var work = create();
    // The fallback escapes receiver roots. Keeping local suffix permutations
    // here would repeat the precise expansion inside a single getter.
    __classPrivateFieldGet(this, _GetterResultWalker_pending, "f").push(this.query.widening
        ? __assign(__assign(__assign({}, work), { path: [], escapes: true }), (work.privateRead === undefined
            ? {}
            : { privateRead: __assign(__assign({}, work.privateRead), { path: [] }) })) : work);
}, _GetterResultWalker_retain = function _GetterResultWalker_retain(current, reference) {
    this.query.retain(reference, current.escapes || this.job.escapes);
}, _GetterResultWalker_privateRead = function _GetterResultWalker_privateRead(current) {
    if (current.privateRead !== undefined)
        __classPrivateFieldGet(this, _GetterResultWalker_instances, "m", _GetterResultWalker_retain).call(this, current, {
            node: current.privateRead.node,
            path: current.escapes ? [] : current.privateRead.path,
        });
}, _GetterResultWalker_localBinding = function _GetterResultWalker_localBinding(expression) {
    var state = this.query.state;
    var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, expression, expression.name);
    var scope = binding === undefined ? undefined : state.scopesById.get(binding.scopeId);
    while (scope !== undefined && scope.scopeId !== __classPrivateFieldGet(this, _GetterResultWalker_scope, "f")) {
        if (scope.kind === "function" || scope.parentScopeId === null)
            return undefined;
        scope = state.scopesById.get(scope.parentScopeId);
    }
    return scope !== undefined &&
        (binding === null || binding === void 0 ? void 0 : binding.referenceInitializers.every(function (initializer) { return initializer.copyKind === undefined; }))
        ? binding
        : undefined;
}, _GetterResultWalker_cycle = function _GetterResultWalker_cycle(current, identity) {
    for (var visit = current.aliases; visit !== undefined; visit = visit.parent)
        if (visit.identity === identity)
            return visit;
    return undefined;
}, _GetterResultWalker_alias = function _GetterResultWalker_alias(current, expression) {
    var _a, _b, _c;
    var binding = __classPrivateFieldGet(this, _GetterResultWalker_instances, "m", _GetterResultWalker_localBinding).call(this, expression);
    if (binding === undefined)
        return false;
    var identity = JSON.stringify([
        binding.bindingId,
        expression.start,
        expression.end,
    ]);
    var previous = __classPrivateFieldGet(this, _GetterResultWalker_instances, "m", _GetterResultWalker_cycle).call(this, current, identity);
    if (previous !== undefined) {
        // Growing aliases can reach arbitrarily deep children of the same roots.
        if (current.path.length > previous.pathLength && !current.escapes)
            __classPrivateFieldGet(this, _GetterResultWalker_instances, "m", _GetterResultWalker_enqueue).call(this, function () { return (__assign(__assign({}, current), { path: [], aliases: undefined, escapes: true })); });
        return true;
    }
    var key = JSON.stringify([
        current.path,
        (_a = current.privateRead) === null || _a === void 0 ? void 0 : _a.name,
        (_b = current.privateRead) === null || _b === void 0 ? void 0 : _b.path,
        current.escapes,
    ]);
    var known = (_c = __classPrivateFieldGet(this, _GetterResultWalker_aliases, "f").get(identity)) !== null && _c !== void 0 ? _c : new Set();
    if (!known.has(key)) {
        known.add(key);
        __classPrivateFieldGet(this, _GetterResultWalker_aliases, "f").set(identity, known);
        __classPrivateFieldGet(this, _GetterResultWalker_instances, "m", _GetterResultWalker_aliasOrigins).call(this, current, expression, binding, identity);
    }
    return true;
}, _GetterResultWalker_aliasOrigins = function _GetterResultWalker_aliasOrigins(current, expression, binding, identity) {
    var state = this.query.state;
    var origins = (0, javascriptSemanticMutationInitializers_js_1.semanticBindingAtRead)(binding, expression, state.parentsByNode).binding;
    var aliases = __assign({ identity: identity, pathLength: current.path.length }, (current.aliases === undefined ? {} : { parent: current.aliases }));
    var _loop_2 = function (initializer) {
        __classPrivateFieldGet(this_2, _GetterResultWalker_instances, "m", _GetterResultWalker_enqueue).call(this_2, function () { return (__assign(__assign({}, current), { node: initializer.node, path: __spreadArray(__spreadArray([], initializer.projection, true), current.path, true), aliases: aliases })); });
    };
    var this_2 = this;
    for (var _i = 0, _a = __spreadArray(__spreadArray([], origins.initializers, true), origins.referenceInitializers.filter(function (origin) { return !(0, javascriptSemanticReferenceSources_js_1.semanticReferenceSourcesInactive)(origin, state); }), true); _i < _a.length; _i++) {
        var initializer = _a[_i];
        _loop_2(initializer);
    }
}, _GetterResultWalker_ownsThis = function _GetterResultWalker_ownsThis(expression) {
    var owner = this.query.state.parentsByNode.get(expression);
    while (owner !== undefined &&
        !t.isClass(owner) &&
        !(t.isFunction(owner) && !t.isArrowFunctionExpression(owner)))
        owner = this.query.state.parentsByNode.get(owner);
    return owner === this.job.invocation.getter;
}, _GetterResultWalker_privateValue = function _GetterResultWalker_privateValue(current, owner) {
    var read = current.privateRead;
    if (read === undefined)
        return;
    var _a = this.job.invocation, getter = _a.getter, _b = _a.receiver, receiver = _b === void 0 ? owner : _b;
    var isStatic = t.isClassMethod(getter) && getter.static;
    if (!t.isClass(receiver) ||
        !this.resolvers.privateReceiver(receiver, owner, current.path, isStatic)) {
        __classPrivateFieldGet(this, _GetterResultWalker_instances, "m", _GetterResultWalker_privateRead).call(this, current);
        return;
    }
    for (var _i = 0, _c = owner.body.body; _i < _c.length; _i++) {
        var member = _c[_i];
        if (t.isClassPrivateProperty(member) &&
            member.static === isStatic &&
            member.key.id.name === read.name &&
            member.value != null)
            __classPrivateFieldGet(this, _GetterResultWalker_instances, "m", _GetterResultWalker_retain).call(this, current, {
                node: member.value,
                path: current.escapes ? [] : read.path,
            });
    }
}, _GetterResultWalker_thisValue = function _GetterResultWalker_thisValue(current, expression) {
    if (!__classPrivateFieldGet(this, _GetterResultWalker_instances, "m", _GetterResultWalker_ownsThis).call(this, expression))
        return;
    var _a = this.job.invocation, getter = _a.getter, owner = _a.owner, _b = _a.receiver, receiver = _b === void 0 ? owner : _b;
    if (current.privateRead !== undefined && t.isClass(owner)) {
        __classPrivateFieldGet(this, _GetterResultWalker_instances, "m", _GetterResultWalker_privateValue).call(this, current, owner);
        return;
    }
    var references = t.isClass(receiver)
        ? this.resolvers.classReferences({
            owner: receiver,
            kind: t.isClassMethod(getter) && getter.static ? "static" : "instance",
        }, current.path, current.escapes || this.job.escapes)
        : this.resolvers.objectReferences(receiver, current.path);
    for (var _i = 0, references_1 = references; _i < references_1.length; _i++) {
        var reference = references_1[_i];
        __classPrivateFieldGet(this, _GetterResultWalker_instances, "m", _GetterResultWalker_retain).call(this, current, reference);
    }
}, _GetterResultWalker_superValue = function _GetterResultWalker_superValue(current, expression) {
    var _a = this.job.invocation, getter = _a.getter, owner = _a.owner, _b = _a.receiver, receiver = _b === void 0 ? owner : _b;
    if (!t.isSuper(expression.object) ||
        !t.isClass(owner) ||
        owner.superClass == null)
        return false;
    var key = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(expression.property, expression.computed);
    for (var _i = 0, _c = this.resolvers.bases(owner.superClass); _i < _c.length; _i++) {
        var base = _c[_i];
        for (var _d = 0, _e = this.resolvers.classReferences({
            owner: base,
            receiver: t.isClass(receiver) ? receiver : owner,
            kind: t.isClassMethod(getter) && getter.static ? "static" : "prototype",
        }, __spreadArray([key], current.path, true), current.escapes || this.job.escapes); _d < _e.length; _d++) {
            var reference = _e[_d];
            __classPrivateFieldGet(this, _GetterResultWalker_instances, "m", _GetterResultWalker_retain).call(this, current, reference);
        }
    }
    return true;
}, _GetterResultWalker_member = function _GetterResultWalker_member(current, expression) {
    if (current.privateRead !== undefined &&
        t.isPrivateName(expression.property)) {
        __classPrivateFieldGet(this, _GetterResultWalker_instances, "m", _GetterResultWalker_privateRead).call(this, current);
        return;
    }
    if (t.isPrivateName(expression.property) &&
        t.isClass(this.job.invocation.owner)) {
        var name_1 = expression.property.id.name;
        __classPrivateFieldGet(this, _GetterResultWalker_instances, "m", _GetterResultWalker_enqueue).call(this, function () { return (__assign(__assign({}, current), { node: expression.object, path: [], privateRead: {
                node: expression,
                name: name_1,
                path: current.path,
            } })); });
        return;
    }
    if (!__classPrivateFieldGet(this, _GetterResultWalker_instances, "m", _GetterResultWalker_superValue).call(this, current, expression))
        __classPrivateFieldGet(this, _GetterResultWalker_instances, "m", _GetterResultWalker_enqueue).call(this, function () { return (__assign(__assign({}, current), { node: expression.object, path: __spreadArray([
                (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(expression.property, expression.computed)
            ], current.path, true) })); });
}, _GetterResultWalker_visit = function _GetterResultWalker_visit(current) {
    var expression = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(current.node).node;
    if (t.isIdentifier(expression) && __classPrivateFieldGet(this, _GetterResultWalker_instances, "m", _GetterResultWalker_alias).call(this, current, expression))
        return;
    if (t.isThisExpression(expression))
        __classPrivateFieldGet(this, _GetterResultWalker_instances, "m", _GetterResultWalker_thisValue).call(this, current, expression);
    else if (t.isMemberExpression(expression) ||
        t.isOptionalMemberExpression(expression))
        __classPrivateFieldGet(this, _GetterResultWalker_instances, "m", _GetterResultWalker_member).call(this, current, expression);
    else {
        var branches = resultBranches(expression);
        if (branches !== undefined) {
            var _loop_3 = function (node) {
                __classPrivateFieldGet(this_3, _GetterResultWalker_instances, "m", _GetterResultWalker_enqueue).call(this_3, function () { return (__assign(__assign({}, current), { node: node })); });
            };
            var this_3 = this;
            for (var _i = 0, branches_1 = branches; _i < branches_1.length; _i++) {
                var node = branches_1[_i];
                _loop_3(node);
            }
        }
        else if (current.privateRead !== undefined)
            __classPrivateFieldGet(this, _GetterResultWalker_instances, "m", _GetterResultWalker_privateRead).call(this, current);
        else
            __classPrivateFieldGet(this, _GetterResultWalker_instances, "m", _GetterResultWalker_retain).call(this, current, { node: expression, path: current.path });
    }
};
var expandSemanticGetterResult = function (job, query, resolvers) { return new GetterResultWalker(job, query, resolvers).run(); };
exports.expandSemanticGetterResult = expandSemanticGetterResult;
