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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var _ClassReferenceWalk_instances, _ClassReferenceWalk_references, _ClassReferenceWalk_pending, _ClassReferenceWalk_seen, _ClassReferenceWalk_name, _ClassReferenceWalk_path, _ClassReferenceWalk_fields, _ClassReferenceWalk_instanceFields, _ClassReferenceWalk_getter, _ClassReferenceWalk_visit, _ObjectReferenceWalk_instances, _ObjectReferenceWalk_references, _ObjectReferenceWalk_overwritten, _ObjectReferenceWalk_data, _ObjectReferenceWalk_accessors, _ObjectReferenceWalk_getters, _ObjectReferenceWalk_setters, _ObjectReferenceWalk_key, _ObjectReferenceWalk_remaining, _ObjectReferenceWalk_spreadKey, _ObjectReferenceWalk_spread, _ObjectReferenceWalk_prototype, _ObjectReferenceWalk_read, _ObjectReferenceWalk_record, _ObjectReferenceWalk_visit;
Object.defineProperty(exports, "__esModule", { value: true });
exports.semanticObjectPropertyReferences = exports.semanticClassPropertyReferences = exports.semanticClassCandidates = void 0;
var t = require("@babel/types");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptSemanticPropertyPaths_js_1 = require("./javascriptSemanticPropertyPaths.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var javascriptSemanticGetterQueries_js_1 = require("./javascriptSemanticGetterQueries.js");
var javascriptSemanticGetterResults_js_1 = require("./javascriptSemanticGetterResults.js");
var semanticClassCandidates = function (root, state) {
    var pending = [root];
    var seenNodes = new Set();
    var seenBindings = new Set();
    var classes = [];
    for (var cursor = 0; cursor < pending.length; cursor++) {
        var node = pending[cursor];
        if (node === undefined)
            continue;
        var expression = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
        if (seenNodes.has(expression))
            continue;
        seenNodes.add(expression);
        if (t.isClass(expression)) {
            classes.push(expression);
        }
        else if (t.isIdentifier(expression)) {
            var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, expression, expression.name);
            if (binding === undefined || seenBindings.has(binding.bindingId))
                continue;
            seenBindings.add(binding.bindingId);
            for (var _i = 0, _a = binding.initializers; _i < _a.length; _i++) {
                var initializer = _a[_i];
                pending.push(initializer.node);
            }
        }
        else if (t.isConditionalExpression(expression) ||
            t.isLogicalExpression(expression)) {
            pending.push(t.isConditionalExpression(expression)
                ? expression.consequent
                : expression.left, t.isConditionalExpression(expression)
                ? expression.alternate
                : expression.right);
        }
        else if (t.isSequenceExpression(expression)) {
            var last = expression.expressions.at(-1);
            if (last !== undefined)
                pending.push(last);
        }
    }
    return classes;
};
exports.semanticClassCandidates = semanticClassCandidates;
var instanceFieldReferences = function (root, propertyName, path, state, initializedBefore) {
    var references = [];
    var pending = [{ klass: root, excluded: new Set() }];
    var selections = new Map();
    var definiteNames;
    var _loop_1 = function (cursor) {
        var current = pending[cursor];
        if (current === undefined)
            return "continue";
        var previous = selections.get(current.klass);
        // A shared base can be reached through different derived classes. Only
        // exclusions common to those paths can suppress a field in that base.
        var excluded = previous === undefined
            ? current.excluded
            : new Set(__spreadArray([], previous, true).filter(function (name) { return current.excluded.has(name); }));
        if (previous !== undefined && previous.size === excluded.size)
            return "continue";
        selections.set(current.klass, excluded);
        var shadowed = new Set(excluded);
        var before = initializedBefore === undefined
            ? -1
            : current.klass.body.body.indexOf(initializedBefore);
        var members = before < 0
            ? current.klass.body.body
            : current.klass.body.body.slice(0, before);
        for (var _i = 0, _a = __spreadArray([], members, true).reverse(); _i < _a.length; _i++) {
            var member = _a[_i];
            if (!t.isClassProperty(member) || member.static)
                continue;
            var key = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(member.key, member.computed);
            if (key !== null && shadowed.has(key))
                continue;
            if (key !== null)
                shadowed.add(key);
            if ((propertyName === null || key === null || key === propertyName) &&
                member.value != null)
                references.push({ node: member.value, path: path });
        }
        var bases = current.klass.superClass == null
            ? []
            : (0, exports.semanticClassCandidates)(current.klass.superClass, state);
        if (bases.length === 0)
            definiteNames =
                definiteNames === undefined
                    ? shadowed
                    : new Set(__spreadArray([], definiteNames, true).filter(function (name) { return shadowed.has(name); }));
        for (var _b = 0, bases_1 = bases; _b < bases_1.length; _b++) {
            var klass = bases_1[_b];
            pending.push({ klass: klass, excluded: shadowed });
        }
    };
    for (var cursor = 0; cursor < pending.length; cursor++) {
        _loop_1(cursor);
    }
    return { references: references, definiteNames: definiteNames !== null && definiteNames !== void 0 ? definiteNames : new Set() };
};
var classPropertyDescriptors = function (klass, propertyName, kind, initializedBefore) {
    var _a;
    var isStatic = kind === "static";
    var selectedGetters = [];
    var fields = [];
    var indexedMembers = [];
    var before = initializedBefore === undefined
        ? -1
        : klass.body.body.indexOf(initializedBefore);
    klass.body.body.forEach(function (member, index) {
        if (before >= 0 && index >= before && t.isClassProperty(member))
            return;
        if ((t.isClassMethod(member) ||
            (kind === "static" && t.isClassProperty(member))) &&
            member.static === isStatic)
            indexedMembers.push({
                member: member,
                index: index,
                key: (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(member.key, member.computed),
            });
    });
    var matchingMembers = propertyName === null
        ? []
        : indexedMembers.filter(function (_a) {
            var key = _a.key;
            return key === propertyName;
        });
    var uncertainGetters = indexedMembers.filter(function (entry) {
        var member = entry.member, key = entry.key;
        return (t.isClassMethod(member) &&
            member.kind === "get" &&
            (propertyName === null || (member.computed && key === null)));
    });
    var getters = matchingMembers.filter(function (entry) {
        return t.isClassMethod(entry.member) && entry.member.kind === "get";
    });
    var getter = getters.at(-1);
    var getterIndex = (_a = getter === null || getter === void 0 ? void 0 : getter.index) !== null && _a !== void 0 ? _a : -1;
    var laterDataMember = matchingMembers.some(function (_a) {
        var member = _a.member, index = _a.index;
        return t.isClassProperty(member) ||
            (t.isClassMethod(member) &&
                member.kind === "method" &&
                index > getterIndex);
    });
    var seenFields = new Set();
    for (var _i = 0, _b = __spreadArray([], indexedMembers, true).reverse(); _i < _b.length; _i++) {
        var _c = _b[_i], member = _c.member, key = _c.key;
        if (!t.isClassProperty(member))
            continue;
        if (key !== null && seenFields.has(key))
            continue;
        if (key !== null)
            seenFields.add(key);
        if (propertyName === null || key === null || key === propertyName)
            fields.push(member);
    }
    if (getters.length > 0 && !laterDataMember && getter !== undefined)
        selectedGetters.push(getter.member);
    var _loop_2 = function (member, index) {
        if (!matchingMembers.some(function (_a) {
            var matching = _a.member, matchingIndex = _a.index;
            return (t.isClassProperty(matching) ||
                (t.isClassMethod(matching) &&
                    (matching.kind === "method" || matching.kind === "get"))) &&
                matchingIndex > index;
        }))
            selectedGetters.push(member);
    };
    for (var _d = 0, uncertainGetters_1 = uncertainGetters; _d < uncertainGetters_1.length; _d++) {
        var _e = uncertainGetters_1[_d], member = _e.member, index = _e.index;
        _loop_2(member, index);
    }
    return {
        getters: selectedGetters,
        fields: fields,
        inherits: matchingMembers.length === 0,
    };
};
var semanticClassPropertyReferences = function (lookup, selection, state) {
    var query = new javascriptSemanticGetterQueries_js_1.SemanticGetterQuery(state);
    return query.run(function () { return classPropertyReferences(lookup, selection, state, { query: query }); }, function (job) { return expandGetterResult(job, query); });
};
exports.semanticClassPropertyReferences = semanticClassPropertyReferences;
var ClassReferenceWalk = /** @class */ (function () {
    function ClassReferenceWalk(lookup, selection, state, context) {
        _ClassReferenceWalk_instances.add(this);
        this.lookup = lookup;
        this.state = state;
        this.context = context;
        _ClassReferenceWalk_references.set(this, []);
        _ClassReferenceWalk_pending.set(this, void 0);
        _ClassReferenceWalk_seen.set(this, new Set());
        _ClassReferenceWalk_name.set(this, void 0);
        _ClassReferenceWalk_path.set(this, void 0);
        _ClassReferenceWalk_fields.set(this, new Set());
        var key = selection[0], path = selection.slice(1);
        __classPrivateFieldSet(this, _ClassReferenceWalk_name, key == null || typeof key === "object" ? null : String(key), "f");
        __classPrivateFieldSet(this, _ClassReferenceWalk_path, path, "f");
        __classPrivateFieldSet(this, _ClassReferenceWalk_pending, [lookup.owner], "f");
    }
    ClassReferenceWalk.prototype.run = function () {
        if (__classPrivateFieldGet(this, _ClassReferenceWalk_instances, "m", _ClassReferenceWalk_instanceFields).call(this))
            return __classPrivateFieldGet(this, _ClassReferenceWalk_references, "f");
        for (var cursor = 0; cursor < __classPrivateFieldGet(this, _ClassReferenceWalk_pending, "f").length; cursor++) {
            var klass = __classPrivateFieldGet(this, _ClassReferenceWalk_pending, "f")[cursor];
            if (klass === undefined || __classPrivateFieldGet(this, _ClassReferenceWalk_seen, "f").has(klass))
                continue;
            __classPrivateFieldGet(this, _ClassReferenceWalk_seen, "f").add(klass);
            __classPrivateFieldGet(this, _ClassReferenceWalk_instances, "m", _ClassReferenceWalk_visit).call(this, klass);
        }
        return __classPrivateFieldGet(this, _ClassReferenceWalk_references, "f");
    };
    return ClassReferenceWalk;
}());
_ClassReferenceWalk_references = new WeakMap(), _ClassReferenceWalk_pending = new WeakMap(), _ClassReferenceWalk_seen = new WeakMap(), _ClassReferenceWalk_name = new WeakMap(), _ClassReferenceWalk_path = new WeakMap(), _ClassReferenceWalk_fields = new WeakMap(), _ClassReferenceWalk_instances = new WeakSet(), _ClassReferenceWalk_instanceFields = function _ClassReferenceWalk_instanceFields() {
    if (this.lookup.kind !== "instance")
        return false;
    // Own fields, including inherited constructor fields, suppress prototype descriptors.
    var fields = instanceFieldReferences(this.lookup.owner, __classPrivateFieldGet(this, _ClassReferenceWalk_name, "f"), __classPrivateFieldGet(this, _ClassReferenceWalk_path, "f"), this.state, this.lookup.initializedBefore);
    for (var _i = 0, _a = fields.references; _i < _a.length; _i++) {
        var reference = _a[_i];
        __classPrivateFieldGet(this, _ClassReferenceWalk_references, "f").push(reference);
    }
    __classPrivateFieldSet(this, _ClassReferenceWalk_fields, fields.definiteNames, "f");
    return __classPrivateFieldGet(this, _ClassReferenceWalk_name, "f") !== null && __classPrivateFieldGet(this, _ClassReferenceWalk_fields, "f").has(__classPrivateFieldGet(this, _ClassReferenceWalk_name, "f"));
}, _ClassReferenceWalk_getter = function _ClassReferenceWalk_getter(klass, getter) {
    var _a;
    var key = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(getter.key, getter.computed);
    if (key !== null && __classPrivateFieldGet(this, _ClassReferenceWalk_fields, "f").has(key))
        return;
    this.context.query.schedule({
        getter: getter,
        owner: klass,
        receiver: (_a = this.lookup.receiver) !== null && _a !== void 0 ? _a : this.lookup.owner,
    }, __classPrivateFieldGet(this, _ClassReferenceWalk_path, "f"), this.context.escapes);
}, _ClassReferenceWalk_visit = function _ClassReferenceWalk_visit(klass) {
    var descriptors = classPropertyDescriptors(klass, __classPrivateFieldGet(this, _ClassReferenceWalk_name, "f"), this.lookup.kind, this.lookup.initializedBefore);
    for (var _i = 0, _a = descriptors.fields; _i < _a.length; _i++) {
        var field = _a[_i];
        if (field.value != null)
            __classPrivateFieldGet(this, _ClassReferenceWalk_references, "f").push({ node: field.value, path: __classPrivateFieldGet(this, _ClassReferenceWalk_path, "f") });
    }
    for (var _b = 0, _c = this.lookup.fieldsOnly ? [] : descriptors.getters; _b < _c.length; _b++) {
        var getter = _c[_b];
        __classPrivateFieldGet(this, _ClassReferenceWalk_instances, "m", _ClassReferenceWalk_getter).call(this, klass, getter);
    }
    // Only a definite own descriptor can suppress possible superclass results.
    if (descriptors.inherits && klass.superClass != null)
        for (var _d = 0, _e = (0, exports.semanticClassCandidates)(klass.superClass, this.state); _d < _e.length; _d++) {
            var base = _e[_d];
            __classPrivateFieldGet(this, _ClassReferenceWalk_pending, "f").push(base);
        }
};
var classPropertyReferences = function (lookup, selection, state, context) {
    return new ClassReferenceWalk(lookup, selection, state, context).run();
};
var objectReceiverReference = function (object, path, state) {
    // A literal's enclosing binding owns its slots. Returning the literal
    // itself would bypass invalidation of that binding's observed properties.
    var current = object;
    var projection = [];
    while (true) {
        var parent_1 = state.parentsByNode.get(current);
        if (t.isVariableDeclarator(parent_1) &&
            parent_1.init === current &&
            t.isIdentifier(parent_1.id))
            return [
                {
                    node: parent_1.id,
                    path: __spreadArray(__spreadArray([], projection, true), path, true),
                    ownerInitializer: current,
                },
            ];
        if (t.isAssignmentExpression(parent_1, { operator: "=" }) &&
            parent_1.right === current &&
            t.isIdentifier(parent_1.left))
            return [
                {
                    node: parent_1.left,
                    path: __spreadArray(__spreadArray([], projection, true), path, true),
                    ownerInitializer: current,
                },
            ];
        if (t.isArrayExpression(parent_1)) {
            var minimumIndex = 0;
            var uncertainIndex = false;
            for (var _i = 0, _a = parent_1.elements; _i < _a.length; _i++) {
                var element = _a[_i];
                if (element === current)
                    break;
                if (t.isSpreadElement(element))
                    uncertainIndex = true;
                else
                    minimumIndex++;
            }
            // A spread contributes an unknown number of slots. Retain the known
            // prefix without treating the element's syntax position as its index.
            projection.unshift(uncertainIndex
                ? { excludedKeys: [], startIndex: minimumIndex }
                : minimumIndex);
            current = parent_1;
            continue;
        }
        if (t.isObjectProperty(parent_1) && parent_1.value === current) {
            projection.unshift((0, javascriptAstValues_js_1.semanticStaticPropertyKey)(parent_1.key, parent_1.computed));
            var container = state.parentsByNode.get(parent_1);
            if (t.isObjectExpression(container)) {
                current = container;
                continue;
            }
        }
        break;
    }
    return [{ node: object, path: path }];
};
// Getter return expressions use the receiver of the property read. Keep that
// identity when translating `this`, private fields, and superclass reads into
// the same reference paths used by ordinary member mutations.
/** Follow only data fields whose initializers retain a class receiver. */
var privateReceiverProjection = function (receiver, owner, path, isStatic, state) {
    var _a;
    if (path.some(function (key) { return key === null || typeof key === "object"; }))
        return false;
    var pending = [
        {
            receiver: receiver,
            path: path.map(function (key) { return ({ key: String(key) }); }),
            visits: new Map(),
        },
    ];
    var seen = new Set();
    var declaringClass = function (field) {
        var body = state.parentsByNode.get(field);
        return body === undefined ? undefined : state.parentsByNode.get(body);
    };
    for (var cursor = 0; cursor < pending.length; cursor++) {
        var current = pending[cursor];
        if (current === undefined)
            break;
        var _b = current.path, selection = _b[0], remaining = _b.slice(1);
        if (selection === undefined) {
            if (!isStatic || current.receiver === owner)
                return true;
            continue;
        }
        var origin_1 = JSON.stringify([
            current.receiver.start,
            selection.key,
            (_a = selection.before) === null || _a === void 0 ? void 0 : _a.start,
        ]);
        var previous = current.visits.get(origin_1);
        // Repeated fields may consume a finite getter path. An initializer cycle
        // that preserves or grows it cannot establish another receiver identity.
        if (previous !== undefined && previous <= current.path.length)
            continue;
        var visits = new Map(current.visits).set(origin_1, current.path.length);
        var identity = JSON.stringify([
            current.receiver.start,
            current.path.map(function (_a) {
                var key = _a.key, before = _a.before;
                return [key, before === null || before === void 0 ? void 0 : before.start];
            }),
        ]);
        if (seen.has(identity))
            continue;
        seen.add(identity);
        var lookupOwner = selection.before === undefined
            ? current.receiver
            : declaringClass(selection.before);
        if (!t.isClass(lookupOwner))
            continue;
        for (var _i = 0, _c = (0, exports.semanticClassPropertyReferences)(__assign({ owner: lookupOwner, receiver: current.receiver, kind: isStatic ? "static" : "instance", fieldsOnly: true }, (selection.before === undefined
            ? {}
            : { initializedBefore: selection.before })), [selection.key], state); _i < _c.length; _i++) {
            var reference = _c[_i];
            var field = state.parentsByNode.get(reference.node);
            if (!t.isClassProperty(field))
                continue;
            var fieldOwner = declaringClass(field);
            if (!t.isClass(fieldOwner))
                continue;
            var projection = [];
            var value = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(reference.node).node;
            while (t.isMemberExpression(value) ||
                t.isOptionalMemberExpression(value)) {
                var key = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(value.property, value.computed);
                if (key === null || t.isPrivateName(value.property))
                    break;
                projection.unshift({ key: key, before: field });
                value = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(value.object).node;
            }
            if (!t.isThisExpression(value))
                continue;
            // Instance fields retain the actual instance. Static field `this` belongs
            // to its declaring class, even when a subclass inherits the field.
            pending.push({
                receiver: isStatic ? fieldOwner : current.receiver,
                path: __spreadArray(__spreadArray([], projection, true), remaining, true),
                visits: visits,
            });
        }
    }
    return false;
};
var expandGetterResult = function (job, query) {
    var state = query.state;
    (0, javascriptSemanticGetterResults_js_1.expandSemanticGetterResult)(job, query, {
        classReferences: function (lookup, path, escapes) {
            return classPropertyReferences(lookup, path, state, { query: query, escapes: escapes });
        },
        objectReferences: function (receiver, path) {
            return objectReceiverReference(receiver, path, state);
        },
        privateReceiver: function (receiver, owner, path, isStatic) {
            return privateReceiverProjection(receiver, owner, path, isStatic, state);
        },
        bases: function (node) { return (0, exports.semanticClassCandidates)(node, state); },
    });
};
// Mutation tracking resolves one key of the same literal per write, so the
// index removes the per-write scan of every property.
var propertyIndexes = new WeakMap();
var objectPropertyIndex = function (node) {
    var cached = propertyIndexes.get(node);
    if (cached !== undefined)
        return cached;
    var keyIndependent = [];
    var byName = new Map();
    node.properties.forEach(function (property, index) {
        var name = t.isSpreadElement(property)
            ? null
            : (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed);
        if (name === null ||
            (t.isObjectProperty(property) &&
                !property.computed &&
                !property.shorthand &&
                name === "__proto__")) {
            keyIndependent.push(index);
            return;
        }
        var positions = byName.get(name);
        if (positions === undefined)
            byName.set(name, [index]);
        else
            positions.push(index);
    });
    var index = { keyIndependent: keyIndependent, byName: byName };
    propertyIndexes.set(node, index);
    return index;
};
/**
 * Properties in reverse source order that can affect `key`. For an exact key,
 * another static name only updates bookkeeping for that other name, which
 * this key never reads, so only same-name and key-independent entries remain.
 */
var relevantPropertiesInReverse = function (node, key) {
    var _a, _b, _c;
    if (typeof key !== "string" && typeof key !== "number")
        return __spreadArray([], node.properties, true).reverse();
    var _d = objectPropertyIndex(node), keyIndependent = _d.keyIndependent, byName = _d.byName;
    var named = (_a = byName.get(String(key))) !== null && _a !== void 0 ? _a : [];
    var relevant = [];
    var left = keyIndependent.length - 1;
    var right = named.length - 1;
    while (left >= 0 || right >= 0) {
        var fromLeft = right < 0 ||
            (left >= 0 && ((_b = keyIndependent[left]) !== null && _b !== void 0 ? _b : -1) > ((_c = named[right]) !== null && _c !== void 0 ? _c : -1));
        var position = fromLeft ? keyIndependent[left--] : named[right--];
        var property = position === undefined ? undefined : node.properties[position];
        if (property !== undefined)
            relevant.push(property);
    }
    return relevant;
};
var semanticObjectPropertyReferences = function (node, path, state) {
    var query = new javascriptSemanticGetterQueries_js_1.SemanticGetterQuery(state);
    return query.run(function () { return objectPropertyReferences(node, path, query); }, function (job) { return expandGetterResult(job, query); });
};
exports.semanticObjectPropertyReferences = semanticObjectPropertyReferences;
var ObjectReferenceWalk = /** @class */ (function () {
    function ObjectReferenceWalk(node, path, query) {
        var _a, _b;
        _ObjectReferenceWalk_instances.add(this);
        this.node = node;
        this.query = query;
        _ObjectReferenceWalk_references.set(this, []);
        _ObjectReferenceWalk_overwritten.set(this, new Set());
        _ObjectReferenceWalk_data.set(this, new Set());
        _ObjectReferenceWalk_accessors.set(this, new Set());
        _ObjectReferenceWalk_getters.set(this, new Set());
        _ObjectReferenceWalk_setters.set(this, new Set());
        _ObjectReferenceWalk_key.set(this, void 0);
        _ObjectReferenceWalk_remaining.set(this, void 0);
        _a = this, _b = this, ({ set value(_c) { __classPrivateFieldSet(_a, _ObjectReferenceWalk_key, _c, "f"); } }).value = path[0], ({ set value(_c) { __classPrivateFieldSet(_b, _ObjectReferenceWalk_remaining, _c, "f"); } }).value = path.slice(1);
    }
    ObjectReferenceWalk.prototype.run = function () {
        for (var _i = 0, _a = relevantPropertiesInReverse(this.node, __classPrivateFieldGet(this, _ObjectReferenceWalk_key, "f")); _i < _a.length; _i++) {
            var property = _a[_i];
            __classPrivateFieldGet(this, _ObjectReferenceWalk_instances, "m", _ObjectReferenceWalk_visit).call(this, property);
        }
        return __classPrivateFieldGet(this, _ObjectReferenceWalk_references, "f");
    };
    return ObjectReferenceWalk;
}());
_ObjectReferenceWalk_references = new WeakMap(), _ObjectReferenceWalk_overwritten = new WeakMap(), _ObjectReferenceWalk_data = new WeakMap(), _ObjectReferenceWalk_accessors = new WeakMap(), _ObjectReferenceWalk_getters = new WeakMap(), _ObjectReferenceWalk_setters = new WeakMap(), _ObjectReferenceWalk_key = new WeakMap(), _ObjectReferenceWalk_remaining = new WeakMap(), _ObjectReferenceWalk_instances = new WeakSet(), _ObjectReferenceWalk_spreadKey = function _ObjectReferenceWalk_spreadKey() {
    var _a, _b;
    var selected = (_a = __classPrivateFieldGet(this, _ObjectReferenceWalk_key, "f")) !== null && _a !== void 0 ? _a : null;
    return typeof selected !== "object"
        ? selected
        : __assign(__assign({}, selected), { excludedKeys: __spreadArray([], new Set(__spreadArray(__spreadArray([], ((_b = selected === null || selected === void 0 ? void 0 : selected.excludedKeys) !== null && _b !== void 0 ? _b : []), true), __classPrivateFieldGet(this, _ObjectReferenceWalk_overwritten, "f"), true)), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints) });
}, _ObjectReferenceWalk_spread = function _ObjectReferenceWalk_spread(property) {
    var _a;
    var selected = (_a = __classPrivateFieldGet(this, _ObjectReferenceWalk_key, "f")) !== null && _a !== void 0 ? _a : null;
    if (typeof selected !== "object" && __classPrivateFieldGet(this, _ObjectReferenceWalk_overwritten, "f").has(String(selected)))
        return;
    __classPrivateFieldGet(this, _ObjectReferenceWalk_references, "f").push({
        node: property.argument,
        path: __spreadArray([__classPrivateFieldGet(this, _ObjectReferenceWalk_instances, "m", _ObjectReferenceWalk_spreadKey).call(this)], __classPrivateFieldGet(this, _ObjectReferenceWalk_remaining, "f"), true),
    });
    if (selected !== null &&
        typeof selected !== "object" &&
        t.isObjectExpression(property.argument) &&
        objectExpressionDefinesKey(property.argument, String(selected))) {
        __classPrivateFieldGet(this, _ObjectReferenceWalk_overwritten, "f").add(String(selected));
        __classPrivateFieldGet(this, _ObjectReferenceWalk_data, "f").add(String(selected));
    }
}, _ObjectReferenceWalk_prototype = function _ObjectReferenceWalk_prototype(property, name) {
    var _a;
    if (!t.isObjectProperty(property) ||
        property.computed ||
        property.shorthand ||
        name !== "__proto__")
        return false;
    var selected = (_a = __classPrivateFieldGet(this, _ObjectReferenceWalk_key, "f")) !== null && _a !== void 0 ? _a : null;
    if (t.isExpression(property.value) &&
        (selected === null ||
            typeof selected === "object" ||
            (typeof selected === "string" &&
                !objectExpressionDefinesKey(this.node, selected))))
        __classPrivateFieldGet(this, _ObjectReferenceWalk_references, "f").push({
            node: property.value,
            path: __spreadArray([selected], __classPrivateFieldGet(this, _ObjectReferenceWalk_remaining, "f"), true),
        });
    return true;
}, _ObjectReferenceWalk_read = function _ObjectReferenceWalk_read(property, name) {
    var _a;
    if (name !== null &&
        !(0, javascriptSemanticPropertyPaths_js_1.semanticPropertyPathKeyMatches)((_a = __classPrivateFieldGet(this, _ObjectReferenceWalk_key, "f")) !== null && _a !== void 0 ? _a : null, name))
        return;
    if (t.isObjectMethod(property)) {
        if (property.kind === "get")
            this.query.schedule({ getter: property, owner: this.node }, __classPrivateFieldGet(this, _ObjectReferenceWalk_remaining, "f"));
        // A paired getter remains readable even when its setter appears later.
        if (property.kind === "get" || property.kind === "set")
            return;
    }
    __classPrivateFieldGet(this, _ObjectReferenceWalk_references, "f").push({
        node: t.isObjectProperty(property) ? property.value : property,
        path: __classPrivateFieldGet(this, _ObjectReferenceWalk_remaining, "f"),
    });
}, _ObjectReferenceWalk_record = function _ObjectReferenceWalk_record(name, kind) {
    __classPrivateFieldGet(this, _ObjectReferenceWalk_overwritten, "f").add(name);
    if (kind === "data")
        __classPrivateFieldGet(this, _ObjectReferenceWalk_data, "f").add(name);
    else {
        __classPrivateFieldGet(this, _ObjectReferenceWalk_accessors, "f").add(name);
        (kind === "get" ? __classPrivateFieldGet(this, _ObjectReferenceWalk_getters, "f") : __classPrivateFieldGet(this, _ObjectReferenceWalk_setters, "f")).add(name);
    }
}, _ObjectReferenceWalk_visit = function _ObjectReferenceWalk_visit(property) {
    if (t.isSpreadElement(property)) {
        __classPrivateFieldGet(this, _ObjectReferenceWalk_instances, "m", _ObjectReferenceWalk_spread).call(this, property);
        return;
    }
    var name = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed);
    if (__classPrivateFieldGet(this, _ObjectReferenceWalk_instances, "m", _ObjectReferenceWalk_prototype).call(this, property, name))
        return;
    var kind = t.isObjectMethod(property) && property.kind !== "method"
        ? property.kind
        : "data";
    if (name !== null &&
        (kind === "data"
            ? __classPrivateFieldGet(this, _ObjectReferenceWalk_data, "f").has(name) || __classPrivateFieldGet(this, _ObjectReferenceWalk_accessors, "f").has(name)
            : __classPrivateFieldGet(this, _ObjectReferenceWalk_data, "f").has(name) ||
                (kind === "get" ? __classPrivateFieldGet(this, _ObjectReferenceWalk_getters, "f") : __classPrivateFieldGet(this, _ObjectReferenceWalk_setters, "f")).has(name)))
        return;
    __classPrivateFieldGet(this, _ObjectReferenceWalk_instances, "m", _ObjectReferenceWalk_read).call(this, property, name);
    if (name !== null)
        __classPrivateFieldGet(this, _ObjectReferenceWalk_instances, "m", _ObjectReferenceWalk_record).call(this, name, kind);
};
var objectPropertyReferences = function (node, path, query) {
    return new ObjectReferenceWalk(node, path, query).run();
};
var objectExpressionDefinesKey = function (root, key) {
    var pending = [root];
    var seen = new Set();
    for (var cursor = 0; cursor < pending.length; cursor++) {
        var object = pending[cursor];
        if (object === undefined || seen.has(object))
            continue;
        seen.add(object);
        for (var _i = 0, _a = object.properties; _i < _a.length; _i++) {
            var property = _a[_i];
            if (t.isSpreadElement(property)) {
                if (t.isObjectExpression(property.argument))
                    pending.push(property.argument);
                continue;
            }
            var name_1 = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed);
            if (name_1 === key &&
                !(t.isObjectProperty(property) &&
                    !property.computed &&
                    !property.shorthand &&
                    name_1 === "__proto__"))
                return true;
        }
    }
    return false;
};
