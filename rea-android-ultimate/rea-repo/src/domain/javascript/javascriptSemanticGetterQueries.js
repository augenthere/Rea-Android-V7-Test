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
var _SemanticObjectReferenceSet_nodes, _SemanticObjectReferenceSet_owners, _SemanticObjectReferenceSet_ownerCount, _SemanticGetterQuery_instances, _SemanticGetterQuery_memo, _SemanticGetterQuery_references, _SemanticGetterQuery_pending, _SemanticGetterQuery_current, _SemanticGetterQuery_limited, _SemanticGetterQuery_visits, _SemanticGetterQuery_fallback, _SemanticGetterQuery_known, _SemanticGetterQuery_ancestor, _SemanticGetterQuery_grows, _SemanticGetterQuery_collect;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SemanticGetterQuery = exports.SemanticObjectReferenceSet = void 0;
var javascriptSemanticResourceLimits_js_1 = require("./javascriptSemanticResourceLimits.js");
/** References at different receiver allocations must not erase ownership. */
var SemanticObjectReferenceSet = /** @class */ (function () {
    function SemanticObjectReferenceSet() {
        _SemanticObjectReferenceSet_nodes.set(this, new Map());
        _SemanticObjectReferenceSet_owners.set(this, new WeakMap());
        _SemanticObjectReferenceSet_ownerCount.set(this, 0);
    }
    SemanticObjectReferenceSet.prototype.add = function (reference) {
        var _a;
        var _b;
        var owner = reference.ownerInitializer;
        if (owner !== undefined && !__classPrivateFieldGet(this, _SemanticObjectReferenceSet_owners, "f").has(owner))
            __classPrivateFieldGet(this, _SemanticObjectReferenceSet_owners, "f").set(owner, __classPrivateFieldSet(this, _SemanticObjectReferenceSet_ownerCount, (_b = __classPrivateFieldGet(this, _SemanticObjectReferenceSet_ownerCount, "f"), ++_b), "f"));
        // Escaping a primitive cannot cover a write to its slot; retain both effects.
        var key = JSON.stringify([
            reference.path,
            owner === undefined ? null : __classPrivateFieldGet(this, _SemanticObjectReferenceSet_owners, "f").get(owner),
            reference.escapes === true,
            reference.widenedGetterResult === true,
        ]);
        var paths = (_a = __classPrivateFieldGet(this, _SemanticObjectReferenceSet_nodes, "f").get(reference.node)) !== null && _a !== void 0 ? _a : new Map();
        paths.set(key, reference);
        __classPrivateFieldGet(this, _SemanticObjectReferenceSet_nodes, "f").set(reference.node, paths);
    };
    SemanticObjectReferenceSet.prototype.values = function () {
        return __spreadArray([], __classPrivateFieldGet(this, _SemanticObjectReferenceSet_nodes, "f").values(), true).flatMap(function (paths) { return __spreadArray([], paths.values(), true); });
    };
    return SemanticObjectReferenceSet;
}());
exports.SemanticObjectReferenceSet = SemanticObjectReferenceSet;
_SemanticObjectReferenceSet_nodes = new WeakMap(), _SemanticObjectReferenceSet_owners = new WeakMap(), _SemanticObjectReferenceSet_ownerCount = new WeakMap();
/** One syntax query owns its memo and worklist; no receiver evaluation is cached across mutations. */
var SemanticGetterQuery = /** @class */ (function () {
    function SemanticGetterQuery(state) {
        _SemanticGetterQuery_instances.add(this);
        this.state = state;
        _SemanticGetterQuery_memo.set(this, new WeakMap());
        _SemanticGetterQuery_references.set(this, new SemanticObjectReferenceSet());
        _SemanticGetterQuery_pending.set(this, []);
        _SemanticGetterQuery_current.set(this, void 0);
        _SemanticGetterQuery_limited.set(this, false);
        _SemanticGetterQuery_visits.set(this, 0);
        _SemanticGetterQuery_fallback.set(this, false);
    }
    Object.defineProperty(SemanticGetterQuery.prototype, "widening", {
        get: function () {
            return __classPrivateFieldGet(this, _SemanticGetterQuery_fallback, "f");
        },
        enumerable: false,
        configurable: true
    });
    /** Charge retained local work and getter jobs to the same precise query. */
    SemanticGetterQuery.prototype.reserveResult = function () {
        var _a;
        if (__classPrivateFieldGet(this, _SemanticGetterQuery_limited, "f"))
            return false;
        if (!__classPrivateFieldGet(this, _SemanticGetterQuery_fallback, "f") && __classPrivateFieldGet(this, _SemanticGetterQuery_visits, "f") >= javascriptSemanticResourceLimits_js_1.SEMANTIC_GETTER_EXPANSION_LIMIT) {
            __classPrivateFieldSet(this, _SemanticGetterQuery_limited, true, "f");
            return false;
        }
        __classPrivateFieldSet(this, _SemanticGetterQuery_visits, (_a = __classPrivateFieldGet(this, _SemanticGetterQuery_visits, "f"), _a++, _a), "f");
        return true;
    };
    SemanticGetterQuery.prototype.retain = function (reference, escapes) {
        if (escapes === void 0) { escapes = false; }
        // Direct fields keep their write suffix; only getter jobs widen omitted paths.
        __classPrivateFieldGet(this, _SemanticGetterQuery_references, "f").add(__assign(__assign(__assign({}, reference), (escapes ? { escapes: true } : {})), (__classPrivateFieldGet(this, _SemanticGetterQuery_fallback, "f") && __classPrivateFieldGet(this, _SemanticGetterQuery_current, "f") !== undefined
            ? { widenedGetterResult: true }
            : {})));
    };
    SemanticGetterQuery.prototype.schedule = function (invocation, path, escaped) {
        var _a, _b;
        if (escaped === void 0) { escaped = false; }
        if (__classPrivateFieldGet(this, _SemanticGetterQuery_limited, "f"))
            return;
        var escapes = escaped || __classPrivateFieldGet(this, _SemanticGetterQuery_fallback, "f") || ((_a = __classPrivateFieldGet(this, _SemanticGetterQuery_current, "f")) === null || _a === void 0 ? void 0 : _a.escapes) === true;
        var selection = __classPrivateFieldGet(this, _SemanticGetterQuery_fallback, "f") ? [] : path;
        if (__classPrivateFieldGet(this, _SemanticGetterQuery_instances, "m", _SemanticGetterQuery_grows).call(this, invocation, selection))
            return;
        if (__classPrivateFieldGet(this, _SemanticGetterQuery_instances, "m", _SemanticGetterQuery_known).call(this, invocation, selection, escapes))
            return;
        __classPrivateFieldGet(this, _SemanticGetterQuery_pending, "f").push({
            invocation: invocation,
            path: selection,
            escapes: escapes,
            ancestry: __assign({ getter: invocation.getter, receiver: (_b = invocation.receiver) !== null && _b !== void 0 ? _b : invocation.owner, length: selection.length }, (__classPrivateFieldGet(this, _SemanticGetterQuery_current, "f") === undefined
                ? {}
                : { parent: __classPrivateFieldGet(this, _SemanticGetterQuery_current, "f").ancestry })),
        });
    };
    SemanticGetterQuery.prototype.run = function (root, expand) {
        __classPrivateFieldGet(this, _SemanticGetterQuery_instances, "m", _SemanticGetterQuery_collect).call(this, root, expand);
        if (__classPrivateFieldGet(this, _SemanticGetterQuery_limited, "f")) {
            this.state.getterResourceLimits.add("getter-expansion");
            // Escaping each selected getter's result covers every omitted suffix.
            // Canonical empty suffixes make the retry finite in receiver/getter pairs.
            __classPrivateFieldSet(this, _SemanticGetterQuery_fallback, true, "f");
            __classPrivateFieldSet(this, _SemanticGetterQuery_limited, false, "f");
            __classPrivateFieldSet(this, _SemanticGetterQuery_memo, new WeakMap(), "f");
            __classPrivateFieldSet(this, _SemanticGetterQuery_references, new SemanticObjectReferenceSet(), "f");
            __classPrivateFieldSet(this, _SemanticGetterQuery_pending, [], "f");
            __classPrivateFieldGet(this, _SemanticGetterQuery_instances, "m", _SemanticGetterQuery_collect).call(this, root, expand);
        }
        return __classPrivateFieldGet(this, _SemanticGetterQuery_references, "f").values();
    };
    return SemanticGetterQuery;
}());
exports.SemanticGetterQuery = SemanticGetterQuery;
_SemanticGetterQuery_memo = new WeakMap(), _SemanticGetterQuery_references = new WeakMap(), _SemanticGetterQuery_pending = new WeakMap(), _SemanticGetterQuery_current = new WeakMap(), _SemanticGetterQuery_limited = new WeakMap(), _SemanticGetterQuery_visits = new WeakMap(), _SemanticGetterQuery_fallback = new WeakMap(), _SemanticGetterQuery_instances = new WeakSet(), _SemanticGetterQuery_known = function _SemanticGetterQuery_known(invocation, path, escapes) {
    var _a;
    var receiver = (_a = invocation.receiver) !== null && _a !== void 0 ? _a : invocation.owner;
    var receivers = __classPrivateFieldGet(this, _SemanticGetterQuery_memo, "f").get(invocation.getter);
    var paths = receivers === null || receivers === void 0 ? void 0 : receivers.get(receiver);
    var key = JSON.stringify([path, escapes]);
    if (paths === null || paths === void 0 ? void 0 : paths.has(key))
        return true;
    if (!this.reserveResult())
        return true;
    var selections = paths !== null && paths !== void 0 ? paths : new Set();
    var owners = receivers !== null && receivers !== void 0 ? receivers : new WeakMap();
    selections.add(key);
    owners.set(receiver, selections);
    __classPrivateFieldGet(this, _SemanticGetterQuery_memo, "f").set(invocation.getter, owners);
    return false;
}, _SemanticGetterQuery_ancestor = function _SemanticGetterQuery_ancestor(invocation) {
    var _a, _b;
    var receiver = (_a = invocation.receiver) !== null && _a !== void 0 ? _a : invocation.owner;
    for (var visit = (_b = __classPrivateFieldGet(this, _SemanticGetterQuery_current, "f")) === null || _b === void 0 ? void 0 : _b.ancestry; visit !== undefined; visit = visit.parent)
        if (visit.getter === invocation.getter && visit.receiver === receiver)
            return visit;
    return undefined;
}, _SemanticGetterQuery_grows = function _SemanticGetterQuery_grows(invocation, path) {
    if (__classPrivateFieldGet(this, _SemanticGetterQuery_fallback, "f"))
        return false;
    var previous = __classPrivateFieldGet(this, _SemanticGetterQuery_instances, "m", _SemanticGetterQuery_ancestor).call(this, invocation);
    if (previous === undefined || previous.length >= path.length)
        return false;
    // Pruning by ancestry would make memo results depend on the first caller.
    // Widen growing cycles; identical finite cycles are handled by the memo alone.
    __classPrivateFieldSet(this, _SemanticGetterQuery_limited, true, "f");
    return true;
}, _SemanticGetterQuery_collect = function _SemanticGetterQuery_collect(root, expand) {
    for (var _i = 0, _a = root(); _i < _a.length; _i++) {
        var reference = _a[_i];
        this.retain(reference);
    }
    for (var cursor = 0; cursor < __classPrivateFieldGet(this, _SemanticGetterQuery_pending, "f").length && !__classPrivateFieldGet(this, _SemanticGetterQuery_limited, "f"); cursor++) {
        var job = __classPrivateFieldGet(this, _SemanticGetterQuery_pending, "f")[cursor];
        if (job === undefined)
            break;
        __classPrivateFieldSet(this, _SemanticGetterQuery_current, job, "f");
        expand(job);
    }
    __classPrivateFieldSet(this, _SemanticGetterQuery_current, undefined, "f");
};
