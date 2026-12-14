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
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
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
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.collectSemanticMemberMutationsSteps = collectSemanticMemberMutationsSteps;
var t = require("@babel/types");
var javascriptSemanticRequireOrigin_js_1 = require("./javascriptSemanticRequireOrigin.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
var javascriptSemanticValues_js_1 = require("./javascriptSemanticValues.js");
var javascriptSemanticSlots_js_1 = require("./javascriptSemanticSlots.js");
var javascriptSemanticObjectReferences_js_1 = require("./javascriptSemanticObjectReferences.js");
var javascriptSemanticIterationSources_js_1 = require("./javascriptSemanticIterationSources.js");
var javascriptSemanticCallableResults_js_1 = require("./javascriptSemanticCallableResults.js");
var javascriptSemanticReturnedReferences_js_1 = require("./javascriptSemanticReturnedReferences.js");
var javascriptSemanticMutationInitializers_js_1 = require("./javascriptSemanticMutationInitializers.js");
var javascriptSemanticReferenceSources_js_1 = require("./javascriptSemanticReferenceSources.js");
var javascriptSemanticPropertyPaths_js_1 = require("./javascriptSemanticPropertyPaths.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var javascriptSemanticTraversal_js_1 = require("./javascriptSemanticTraversal.js");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
// Writes to one literal repeat; scan its properties once, including the
// common result that it defines no setter.
var setterKeysByObject = new WeakMap();
var setterKeys = function (object) {
    var cached = setterKeysByObject.get(object);
    if (cached !== undefined)
        return cached;
    var names = new Set();
    var computed = false;
    // Follow definition order: a later data property or method with the same
    // static name replaces the accessor, so its setter no longer runs. Spreads
    // and unknown computed keys may or may not replace it and keep it.
    for (var _i = 0, _a = object.properties; _i < _a.length; _i++) {
        var property = _a[_i];
        if (t.isSpreadElement(property))
            continue;
        var name_1 = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed);
        if (t.isObjectMethod(property) && property.kind === "set") {
            if (name_1 === null)
                computed = true;
            else
                names.add(name_1);
        }
        else if (name_1 !== null &&
            !(t.isObjectMethod(property) && property.kind === "get"))
            names.delete(name_1);
    }
    var keys = names.size === 0 && !computed ? null : { names: names, computed: computed };
    setterKeysByObject.set(object, keys);
    return keys;
};
/**
 * The receiver path whose own object-literal setter an assignment to `path`
 * runs, following nested literal members from the binding's initializer.
 */
var localSetterReceiver = function (initializers, path) {
    var key = path.at(-1);
    if (typeof key !== "string")
        return undefined;
    var receiver = path.slice(0, -1);
    if (!receiver.every(function (segment) { return typeof segment === "string"; }))
        return undefined;
    for (var _i = 0, initializers_1 = initializers; _i < initializers_1.length; _i++) {
        var _a = initializers_1[_i], node = _a.node, projection = _a.projection;
        if (projection.length !== 0)
            continue;
        var object = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
        var _loop_1 = function (segment) {
            if (!t.isObjectExpression(object))
                return "break";
            var member = object.properties.findLast(function (property) {
                return t.isObjectProperty(property) &&
                    (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed) ===
                        segment;
            });
            object = t.isObjectProperty(member)
                ? (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(member.value).node
                : undefined;
        };
        for (var _b = 0, receiver_1 = receiver; _b < receiver_1.length; _b++) {
            var segment = receiver_1[_b];
            var state_1 = _loop_1(segment);
            if (state_1 === "break")
                break;
        }
        if (!t.isObjectExpression(object))
            continue;
        var keys = setterKeys(object);
        if (keys !== null && (keys.computed || keys.names.has(key)))
            return receiver;
    }
    return undefined;
};
function collectSemanticMemberMutationsSteps(program, state) {
    function expandedValues(expression, path, effect, widenedGetterResult) {
        if (widenedGetterResult === void 0) { widenedGetterResult = false; }
        if (t.isArrayExpression(expression) &&
            ((path[0] === "__proto__" && (effect === "escape" || path.length > 1)) ||
                (path[0] === "constructor" && path[1] === "prototype")))
            arrayIterationUnknown = true;
        var references = referencedValues(expression, path, effect, state, widenedGetterResult);
        return widenedGetterResult
            ? references.map(function (reference) { return (__assign(__assign({}, reference), { escapes: true, widenedGetterResult: true })); })
            : references;
    }
    function escapedReferenceLeaves(root, rootPath, widenedGetterResult) {
        var _a, _b;
        // Parser recovery can leave an argument hole, which expands to nothing.
        if (!t.isNode(root))
            return [];
        var rootKey = JSON.stringify([rootPath, widenedGetterResult]);
        var cached = (_a = escapedLeaves.get(root)) === null || _a === void 0 ? void 0 : _a.get(rootKey);
        if (cached !== undefined)
            return cached;
        var leaves = collectEscapedLeaves(__spreadArray([], expandedValues(root, rootPath, "escape", widenedGetterResult), true));
        var byPath = (_b = escapedLeaves.get(root)) !== null && _b !== void 0 ? _b : new Map();
        byPath.set(rootKey, leaves);
        escapedLeaves.set(root, byPath);
        return leaves;
    }
    function retainEscapedLeaf(value, node, leaves, identities) {
        var _a, _b;
        if (value.iterableFallbackPath !== undefined ||
            t.isMemberExpression(node) ||
            t.isOptionalMemberExpression(node)) {
            leaves.push(value);
            return true;
        }
        if (!t.isIdentifier(node))
            return false;
        var binding = resolveBinding(node, node.name);
        var identity = JSON.stringify([
            binding === undefined ? null : binding.bindingId,
            binding === undefined ? node.name : null,
            value.path,
            value.widenedGetterResult === true,
            (_a = value.ownerInitializer) === null || _a === void 0 ? void 0 : _a.start,
            (_b = value.ownerInitializer) === null || _b === void 0 ? void 0 : _b.end,
        ]);
        if (!identities.has(identity)) {
            identities.add(identity);
            leaves.push(value);
        }
        return true;
    }
    function collectEscapedLeaves(pending) {
        var _a;
        var leaves = [];
        var identities = new Set();
        var expanded = new WeakMap();
        for (var cursor = 0; cursor < pending.length; cursor++) {
            var value = pending[cursor];
            if (value === undefined)
                break;
            var node = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(value.node).node;
            if (!t.isNode(node) || retainEscapedLeaf(value, node, leaves, identities))
                continue;
            var key = JSON.stringify([
                value.path,
                value.widenedGetterResult === true,
            ]);
            var paths = (_a = expanded.get(node)) !== null && _a !== void 0 ? _a : new Set();
            if (paths.has(key))
                continue;
            paths.add(key);
            expanded.set(node, paths);
            for (var _i = 0, _b = expandedValues(node, value.path, "escape", value.widenedGetterResult === true); _i < _b.length; _i++) {
                var reference = _b[_i];
                pending.push(reference);
            }
        }
        return leaves;
    }
    var parents, observablePaths, returnedReferences, recordedRequiredEffects, recordedEffectCount, recordRequiredEffect, _i, _a, _b, path, node, selections, coveringPaths, arrayIterationUnknown, resolvedBindings, resolveBinding, captureKeys, captureKeyOf, lifetimeKey, pendingReferences, iterableReferences, iterableReferenceKeys, deferIterable, markValue, markEscaped, escapedLeaves, markReceiver, markTarget, effectsBefore, iterablesBefore, iterationBefore, _c, _d, _e, index, reference, initializer, offset, projection, _f, _g, _h, index, reference, expanded, _j, expanded_1, selected, slot, knownArray;
    return __generator(this, function (_k) {
        switch (_k.label) {
            case 0:
                parents = state.parentsByNode;
                observablePaths = observableMutationPaths(state);
                returnedReferences = (0, javascriptSemanticReturnedReferences_js_1.createSemanticReturnedReferences)(state);
                recordedRequiredEffects = new Set();
                recordedEffectCount = 0;
                recordRequiredEffect = function (specifier, path, effect, node) {
                    var _a;
                    var identity = (0, javascriptSemanticRequireOrigin_js_1.semanticRequireExportsIdentity)(specifier, path);
                    var effectPath = identity.path;
                    // Only known value slots are primitive. Unknown or inherited selections
                    // can expose the container prototype and affect any subsequently read slot.
                    if (effect === "escape" &&
                        identity.specifier === "process" &&
                        effectPath.length === 2 &&
                        (effectPath[0] === "env" || effectPath[0] === "argv")) {
                        var selected = effectPath[1];
                        if ((typeof selected === "string" || typeof selected === "number") &&
                            (effectPath[0] === "env"
                                ? !Object.hasOwn(Object.prototype, selected)
                                : selected === "length" || (0, javascriptSemanticPropertyPaths_js_1.semanticArrayIndex)(selected) !== null))
                            return;
                        effectPath = [effectPath[0], null];
                    }
                    var key = JSON.stringify([
                        "required",
                        identity.specifier,
                        effect,
                        effectPath,
                        node === null || node === void 0 ? void 0 : node.start,
                        node === null || node === void 0 ? void 0 : node.end,
                    ]);
                    if (recordedRequiredEffects.has(key))
                        return;
                    recordedRequiredEffects.add(key);
                    recordedEffectCount += 1;
                    var effects = (_a = state.requiredModuleEffects.get(identity.specifier)) !== null && _a !== void 0 ? _a : [];
                    effects.push({ path: effectPath, node: node, kind: effect });
                    state.requiredModuleEffects.set(identity.specifier, effects);
                };
                // Ambient indexing owns aliases of global objects. Consume its canonical
                // writes instead of reparsing qualified or aliased process assignments.
                for (_i = 0, _a = state.ambientWriteEffects; _i < _a.length; _i++) {
                    _b = _a[_i], path = _b.path, node = _b.node;
                    if (path[0] === "global" &&
                        path[1] === "process" &&
                        path.length > 2 &&
                        node !== undefined &&
                        (0, javascriptSemanticRequireOrigin_js_1.semanticOriginalGlobalProcessAt)(node, state))
                        recordRequiredEffect("node:process", path.slice(2), "write", node);
                }
                selections = new Map();
                coveringPaths = new Map();
                arrayIterationUnknown = false;
                resolvedBindings = new WeakMap();
                resolveBinding = function (node, name) {
                    var cached = resolvedBindings.get(node);
                    if (cached !== undefined)
                        return cached !== null && cached !== void 0 ? cached : undefined;
                    var resolved = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node, name);
                    resolvedBindings.set(node, resolved !== null && resolved !== void 0 ? resolved : null);
                    return resolved;
                };
                captureKeys = new WeakMap();
                captureKeyOf = function (binding, originAt, ownerInitializer) {
                    var _a, _b, _c, _d;
                    var byPosition = captureKeys.get(binding);
                    if (byPosition === undefined) {
                        byPosition = new Map();
                        captureKeys.set(binding, byPosition);
                    }
                    var positionKey = "".concat((_a = originAt === null || originAt === void 0 ? void 0 : originAt.start) !== null && _a !== void 0 ? _a : "u", ":").concat((_b = originAt === null || originAt === void 0 ? void 0 : originAt.end) !== null && _b !== void 0 ? _b : "u", ":").concat((_c = ownerInitializer === null || ownerInitializer === void 0 ? void 0 : ownerInitializer.start) !== null && _c !== void 0 ? _c : "u", ":").concat((_d = ownerInitializer === null || ownerInitializer === void 0 ? void 0 : ownerInitializer.end) !== null && _d !== void 0 ? _d : "u");
                    var cached = byPosition.get(positionKey);
                    if (cached !== undefined)
                        return cached;
                    var created = JSON.stringify([
                        binding.bindingId,
                        originAt === null || originAt === void 0 ? void 0 : originAt.start,
                        originAt === null || originAt === void 0 ? void 0 : originAt.end,
                        ownerInitializer === null || ownerInitializer === void 0 ? void 0 : ownerInitializer.start,
                        ownerInitializer === null || ownerInitializer === void 0 ? void 0 : ownerInitializer.end,
                    ]);
                    byPosition.set(positionKey, created);
                    return created;
                };
                lifetimeKey = function (captureKey, path) {
                    return "".concat(captureKey.slice(0, -1), ",").concat(JSON.stringify(path), "]");
                };
                pendingReferences = [];
                iterableReferences = [];
                iterableReferenceKeys = new WeakMap();
                deferIterable = function (reference) {
                    var _a, _b, _c, _d, _e, _f, _g;
                    var keys = (_a = iterableReferenceKeys.get(reference.node)) !== null && _a !== void 0 ? _a : new Set();
                    var key = JSON.stringify([
                        reference.projection,
                        reference.path,
                        reference.fallbackPath,
                        reference.effect,
                        (_b = reference.mutation) === null || _b === void 0 ? void 0 : _b.start,
                        (_c = reference.mutation) === null || _c === void 0 ? void 0 : _c.end,
                        (_d = reference.originAt) === null || _d === void 0 ? void 0 : _d.start,
                        (_e = reference.originAt) === null || _e === void 0 ? void 0 : _e.end,
                        reference.iterationOnly,
                        reference.widenedGetterResult === true,
                        (_f = reference.requiredSources) === null || _f === void 0 ? void 0 : _f.map(function (source) { return [
                            source.node.start,
                            source.node.end,
                            source.projection,
                        ]; }),
                        (_g = reference.fallbackSources) === null || _g === void 0 ? void 0 : _g.map(function (source) { return [
                            source.node.start,
                            source.node.end,
                            source.projection,
                        ]; }),
                        __spreadArray([], reference.bindings, true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints),
                    ]);
                    if (keys.has(key))
                        return;
                    keys.add(key);
                    iterableReferenceKeys.set(reference.node, keys);
                    iterableReferences.push(reference);
                };
                markValue = function (node, path, bindings, effect, mutation, originAt, ownerInitializer, widenedGetterResult) {
                    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
                    if (effect === void 0) { effect = "write"; }
                    if (originAt === void 0) { originAt = mutation; }
                    if (widenedGetterResult === void 0) { widenedGetterResult = false; }
                    var pending = [
                        __assign({ node: node, path: path, bindings: bindings, originAt: originAt }, (ownerInitializer === undefined ? {} : { ownerInitializer: ownerInitializer })),
                    ];
                    var _loop_2 = function (cursor) {
                        var current = pending[cursor];
                        if (current === undefined)
                            return "break";
                        var expression = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(current.node).node;
                        var required = (0, javascriptSemanticRequireOrigin_js_1.semanticRequireOrigin)(expression, state);
                        if (required !== undefined) {
                            recordRequiredEffect(required.origin.specifier, __spreadArray(__spreadArray([], required.origin.importedPath, true), current.path, true), effect, mutation);
                            return "continue";
                        }
                        var globalProcess = (0, javascriptSemanticRequireOrigin_js_1.semanticGlobalProcessPathOrigin)(expression, state);
                        if (globalProcess !== undefined) {
                            recordRequiredEffect(globalProcess.specifier, __spreadArray(__spreadArray([], globalProcess.importedPath, true), current.path, true), effect, mutation);
                            return "continue";
                        }
                        if (t.isIdentifier(expression)) {
                            var binding = resolveBinding(expression, expression.name);
                            if (binding === undefined) {
                                var processOrigin = (0, javascriptSemanticRequireOrigin_js_1.semanticGlobalProcessOrigin)(expression, state);
                                if (processOrigin !== undefined)
                                    recordRequiredEffect(processOrigin.specifier, current.path, effect, mutation);
                                if ((expression.name === "Array" &&
                                    (current.path[0] === "prototype" || current.path[0] === null)) ||
                                    (["globalThis", "global", "window", "self"].includes(expression.name) &&
                                        (current.path[0] === "Array" || current.path[0] === null) &&
                                        (current.path[1] === "prototype" || current.path[1] === null)))
                                    arrayIterationUnknown = true;
                                return "continue";
                            }
                            // An alias restored from a saved reference can revisit the same binding
                            // at an earlier capture or a shorter getter-receiver path. Only a
                            // repeated capture and path closes a cycle.
                            var captureKey = captureKeyOf(binding, current.originAt, current.ownerInitializer);
                            var lifetime = lifetimeKey(captureKey, current.path);
                            if (current.bindings.has(lifetime))
                                return "continue";
                            // A self alias such as `node = node[key]` revisits its capture with the
                            // same prefix added on every cycle, so exact paths never repeat. When
                            // that prefix can never be pruned, escaping it once covers every longer
                            // effect, including writes below shared children.
                            // Only a capture already on this alias chain can repeat a prefix.
                            var revisited = current.bindings.has(captureKey);
                            var repeatedPrefix = void 0;
                            for (var start = 1; revisited && start <= current.path.length; start++) {
                                var suffix = current.path.slice(start);
                                if (!current.bindings.has(lifetimeKey(captureKey, suffix)))
                                    continue;
                                repeatedPrefix = current.path.slice(0, start);
                                break;
                            }
                            if (repeatedPrefix !== undefined &&
                                observablePaths.repeatsUnpruned(binding.bindingId, repeatedPrefix)) {
                                markValue(current.node, repeatedPrefix, new Set(), "escape", mutation, current.originAt, current.ownerInitializer, widenedGetterResult);
                                return "continue";
                            }
                            // Union compatible copied-slot selections at each binding. Carrying every
                            // combination of exclusions through branch diamonds is exponential.
                            // Preserve paths that can change observed slots or Array prototype
                            // effects; canonicalize suffixes that cannot distinguish lattice facts.
                            var path_1 = observablePaths.normalize(binding.bindingId, current.path, effect);
                            if (path_1 === null)
                                return "continue";
                            var selectorIndex_1 = path_1.findIndex(function (key) { return key !== null && typeof key === "object"; });
                            var selector_1 = path_1[selectorIndex_1];
                            if (selector_1 !== null && typeof selector_1 === "object") {
                                var selectionIdentity = JSON.stringify([
                                    binding.bindingId,
                                    effect,
                                    path_1.map(function (key, index) {
                                        return index === selectorIndex_1
                                            ? { startIndex: selector_1.startIndex }
                                            : key;
                                    }),
                                    mutation === null || mutation === void 0 ? void 0 : mutation.start,
                                    mutation === null || mutation === void 0 ? void 0 : mutation.end,
                                    (_a = current.originAt) === null || _a === void 0 ? void 0 : _a.start,
                                    (_b = current.originAt) === null || _b === void 0 ? void 0 : _b.end,
                                    (_c = current.ownerInitializer) === null || _c === void 0 ? void 0 : _c.start,
                                    (_d = current.ownerInitializer) === null || _d === void 0 ? void 0 : _d.end,
                                ]);
                                var previous = selections.get(selectionIdentity);
                                var excludedKeys_1 = previous === undefined
                                    ? selector_1.excludedKeys
                                    : previous.filter(function (key) { return selector_1.excludedKeys.includes(key); });
                                if (previous !== undefined && excludedKeys_1.length === previous.length)
                                    return "continue";
                                selections.set(selectionIdentity, excludedKeys_1);
                                path_1 = path_1.map(function (key, index) {
                                    return index === selectorIndex_1 ? __assign(__assign({}, selector_1), { excludedKeys: excludedKeys_1 }) : key;
                                });
                            }
                            var origins = current.ownerInitializer !== undefined
                                ? {
                                    initializers: binding.initializers.filter(function (_a) {
                                        var node = _a.node;
                                        return node === current.ownerInitializer;
                                    }),
                                    referenceInitializers: [],
                                    directOrigins: [],
                                }
                                : current.originAt === undefined
                                    ? binding
                                    : (0, javascriptSemanticMutationInitializers_js_1.semanticMutationInitializers)(binding, current.originAt, parents);
                            // A setter on the binding's own literal runs on assignment and may
                            // replace any member of its receiver, so the written key is unknown.
                            // Deleting the accessor never calls it.
                            if (effect === "write" &&
                                !t.isUnaryExpression(mutation, { operator: "delete" })) {
                                var receiver = localSetterReceiver(origins.initializers, path_1);
                                if (receiver !== undefined)
                                    path_1 = __spreadArray(__spreadArray([], receiver, true), [null], false);
                            }
                            // Keep an antichain of exact paths. Widening distinct member keys would
                            // also invalidate unrelated siblings that never reach this effect.
                            // This map is local to the file scan. Escaping the binding id keeps a
                            // field separator injective while avoiding a fresh JSON array encode.
                            var pathState = "".concat(JSON.stringify(binding.bindingId), "\u0001").concat(effect, "\u0001").concat(
                            // Short writes stop at owned literal slots, whereas longer writes
                            // reach shared children. Only equal-depth writes cover one another.
                            effect === "write" ? path_1.length : -1, "\u0001").concat((_e = mutation === null || mutation === void 0 ? void 0 : mutation.start) !== null && _e !== void 0 ? _e : -1, "\u0001").concat((_f = mutation === null || mutation === void 0 ? void 0 : mutation.end) !== null && _f !== void 0 ? _f : -1, "\u0001").concat((_h = (_g = current.originAt) === null || _g === void 0 ? void 0 : _g.start) !== null && _h !== void 0 ? _h : -1, "\u0001").concat((_k = (_j = current.originAt) === null || _j === void 0 ? void 0 : _j.end) !== null && _k !== void 0 ? _k : -1, "\u0001").concat((_m = (_l = current.ownerInitializer) === null || _l === void 0 ? void 0 : _l.start) !== null && _m !== void 0 ? _m : -1, "\u0001").concat((_p = (_o = current.ownerInitializer) === null || _o === void 0 ? void 0 : _o.end) !== null && _p !== void 0 ? _p : -1, "\u0001").concat(widenedGetterResult);
                            var covering = coveringPaths.get(pathState);
                            if (covering === undefined) {
                                covering = new javascriptSemanticPropertyPaths_js_1.SemanticPropertyPathCoverage();
                                coveringPaths.set(pathState, covering);
                            }
                            if (!covering.retain(path_1))
                                return "continue";
                            // A recorded write invalidates the binding to a non-primitive value, so
                            // only its first write can target a primitive. Re-evaluating it would
                            // replay every earlier write and make repeated writes superlinear.
                            var value = effect === "write" && binding.memberWrites.length === 0
                                ? (0, javascriptSemanticValues_js_1.evaluateSemanticBinding)(binding, state)
                                : undefined;
                            var primitiveWrite = (value === null || value === void 0 ? void 0 : value.status) === "literal" || (value === null || value === void 0 ? void 0 : value.status) === "union";
                            // The coverage index already owns binding-effect deduplication.
                            recordedEffectCount += 1;
                            var nested = new Set(current.bindings);
                            nested.add(lifetime);
                            nested.add(captureKey);
                            // Returning a literal's receiver reaches that allocation, not the
                            // binding's older values read while evaluating its initializer.
                            if (!primitiveWrite) {
                                for (var _i = 0, _q = origins.directOrigins; _i < _q.length; _i++) {
                                    var origin_1 = _q[_i];
                                    var shared = (0, javascriptSemanticRequireOrigin_js_1.semanticMutableBuiltinOrigin)(origin_1, path_1);
                                    if (shared !== undefined)
                                        recordRequiredEffect(shared.specifier, shared.path, effect, mutation);
                                }
                                if (effect === "escape")
                                    binding.escapedPaths.push({ path: path_1, node: mutation });
                                else
                                    binding.memberWrites.push({ path: path_1, node: mutation });
                                (0, javascriptSemanticValues_js_1.clearSemanticValueCaches)(state);
                                for (var _r = 0, _s = origins.initializers; _r < _s.length; _r++) {
                                    var initializer = _s[_r];
                                    pending.push({
                                        node: initializer.node,
                                        path: __spreadArray(__spreadArray([], initializer.projection, true), path_1, true),
                                        bindings: nested,
                                        originAt: initializer.node,
                                    });
                                }
                            }
                            for (var _t = 0, _u = origins.referenceInitializers; _t < _u.length; _t++) {
                                var initializer = _u[_t];
                                var copiedPath = copiedReferencePath(initializer, path_1, effect);
                                if (copiedPath === null)
                                    continue;
                                pendingReferences.push(__assign(__assign(__assign({ initializer: initializer, path: copiedPath, bindings: nested, effect: effect }, (widenedGetterResult ? { widenedGetterResult: true } : {})), { originAt: initializer.node }), (mutation === undefined ? {} : { mutation: mutation })));
                            }
                        }
                        else if (t.isMemberExpression(expression) ||
                            t.isOptionalMemberExpression(expression)) {
                            pending.push({
                                node: expression.object,
                                path: __spreadArray([
                                    (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(expression.property, expression.computed)
                                ], current.path, true),
                                bindings: current.bindings,
                                originAt: current.originAt,
                            });
                        }
                        else {
                            for (var _v = 0, _w = effect === "escape"
                                ? escapedReferenceLeaves(expression, current.path, widenedGetterResult)
                                : expandedValues(expression, current.path, effect); _v < _w.length; _v++) {
                                var value = _w[_v];
                                if (value.escapes &&
                                    (effect !== "escape" ||
                                        (value.widenedGetterResult && !widenedGetterResult)))
                                    markValue(value.node, value.path, new Set(), "escape", mutation, current.originAt, value.ownerInitializer, widenedGetterResult || value.widenedGetterResult === true);
                                else if (value.iterableFallbackPath !== undefined)
                                    deferIterable(__assign(__assign({ node: value.node, projection: [], path: value.path, fallbackPath: value.iterableFallbackPath, bindings: current.bindings, effect: effect, originAt: current.originAt }, (widenedGetterResult ? { widenedGetterResult: true } : {})), (mutation === undefined ? {} : { mutation: mutation })));
                                else
                                    pending.push(__assign(__assign({}, value), { bindings: current.bindings, originAt: current.originAt }));
                            }
                        }
                    };
                    // Visit shallower alias traversals first so their exact prefixes suppress
                    // longer loop paths before those paths enumerate every assignment order.
                    for (var cursor = 0; cursor < pending.length; cursor++) {
                        var state_2 = _loop_2(cursor);
                        if (state_2 === "break")
                            break;
                    }
                };
                markEscaped = function (node, mutation, path) {
                    if (path === void 0) { path = []; }
                    return markValue(node, path, new Set(), "escape", mutation);
                };
                escapedLeaves = new WeakMap();
                markReceiver = function (callee, mutation) {
                    var expression = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(callee).node;
                    if (t.isMemberExpression(expression) ||
                        t.isOptionalMemberExpression(expression))
                        markEscaped(expression.object, mutation);
                };
                markTarget = function (node, mutation) {
                    for (var _i = 0, _a = (0, javascriptAstValues_js_1.semanticWriteTargets)(node); _i < _a.length; _i++) {
                        var target = _a[_i];
                        if (!t.isIdentifier(target))
                            markValue(target.object, [(0, javascriptAstValues_js_1.semanticStaticPropertyKey)(target.property, target.computed)], new Set(), "write", mutation);
                    }
                };
                return [5 /*yield**/, __values((0, javascriptSemanticTraversal_js_1.traverseJavaScriptAstSteps)(program, {
                        enter: function (node, parent) {
                            for (var _i = 0, _a = (0, javascriptSemanticIterationSources_js_1.semanticIterationSources)(node, parent); _i < _a.length; _i++) {
                                var source = _a[_i];
                                deferIterable(__assign(__assign({}, source), { path: source.projection, fallbackPath: source.projection, bindings: new Set(), effect: "escape", originAt: source.mutation, iterationOnly: source.kind === "iteration" }));
                            }
                            var writeTarget = (0, javascriptAstValues_js_1.semanticWriteSiteTarget)(node);
                            if (writeTarget !== null)
                                markTarget(writeTarget, node);
                            else if (t.isCallExpression(node) ||
                                t.isOptionalCallExpression(node) ||
                                t.isNewExpression(node)) {
                                for (var _b = 0, _c = returnedReferences(node.callee); _b < _c.length; _b++) {
                                    var source = _c[_b];
                                    markEscaped(source.node, node, source.projection);
                                }
                                for (var _d = 0, _e = node.arguments; _d < _e.length; _d++) {
                                    var argument = _e[_d];
                                    if (t.isSpreadElement(argument))
                                        deferIterable({
                                            node: argument.argument,
                                            projection: [],
                                            path: [null],
                                            fallbackPath: [],
                                            bindings: new Set(),
                                            effect: "escape",
                                            mutation: node,
                                            originAt: node,
                                        });
                                    else
                                        markEscaped(argument, node);
                                }
                                // Constructing a member does not pass its container as `this`.
                                if (!t.isNewExpression(node))
                                    markReceiver(node.callee, node);
                            }
                            else if (t.isTaggedTemplateExpression(node)) {
                                markReceiver(node.tag, node);
                                for (var _f = 0, _g = node.quasi.expressions; _f < _g.length; _f++) {
                                    var expression = _g[_f];
                                    markEscaped(expression, node);
                                }
                            }
                        },
                    }))];
            case 1:
                _k.sent();
                _k.label = 2;
            case 2:
                if (!(pendingReferences.length > 0 || iterableReferences.length > 0)) return [3 /*break*/, 13];
                effectsBefore = recordedEffectCount;
                iterablesBefore = iterableReferences.length;
                iterationBefore = arrayIterationUnknown;
                _c = 0, _d = pendingReferences.splice(0).entries();
                _k.label = 3;
            case 3:
                if (!(_c < _d.length)) return [3 /*break*/, 7];
                _e = _d[_c], index = _e[0], reference = _e[1];
                if (!(index % 64 === 0)) return [3 /*break*/, 5];
                return [4 /*yield*/];
            case 4:
                _k.sent();
                _k.label = 5;
            case 5:
                initializer = reference.initializer;
                if ((0, javascriptSemanticReferenceSources_js_1.semanticReferenceSourcesInactive)(initializer, state))
                    pendingReferences.push(reference);
                else if (t.isForOfStatement(initializer.node))
                    deferIterable(__assign(__assign(__assign({ node: initializer.node.right, projection: [], path: __spreadArray([null], reference.path, true), fallbackPath: [], bindings: reference.bindings, effect: reference.effect }, (reference.widenedGetterResult
                        ? { widenedGetterResult: true }
                        : {})), { originAt: initializer.node }), (reference.mutation === undefined
                        ? {}
                        : { mutation: reference.mutation })));
                else if (initializer.copyKind === "array-rest" &&
                    initializer.copyProjectionOffset !== undefined) {
                    offset = initializer.copyProjectionOffset;
                    projection = initializer.projection.slice(0, offset);
                    deferIterable(__assign(__assign(__assign({ node: initializer.node, projection: projection, path: reference.path, fallbackPath: projection, bindings: reference.bindings, effect: reference.effect }, (reference.widenedGetterResult
                        ? { widenedGetterResult: true }
                        : {})), { originAt: reference.originAt }), (reference.mutation === undefined
                        ? {}
                        : { mutation: reference.mutation })));
                }
                else
                    markValue(initializer.node, reference.path, reference.bindings, reference.effect, reference.mutation, reference.originAt, undefined, reference.widenedGetterResult === true);
                _k.label = 6;
            case 6:
                _c++;
                return [3 /*break*/, 3];
            case 7:
                _f = 0, _g = __spreadArray([], iterableReferences, true).entries();
                _k.label = 8;
            case 8:
                if (!(_f < _g.length)) return [3 /*break*/, 12];
                _h = _g[_f], index = _h[0], reference = _h[1];
                if (!(index % 64 === 0)) return [3 /*break*/, 10];
                return [4 /*yield*/];
            case 9:
                _k.sent();
                _k.label = 10;
            case 10:
                if ((0, javascriptSemanticReferenceSources_js_1.semanticReferenceSourcesInactive)(reference, state))
                    return [3 /*break*/, 11];
                if (reference.iterationOnly) {
                    expanded = expandedIterationReferences(reference, state);
                    if (expanded !== null) {
                        for (_j = 0, expanded_1 = expanded; _j < expanded_1.length; _j++) {
                            selected = expanded_1[_j];
                            deferIterable(selected);
                        }
                        return [3 /*break*/, 11];
                    }
                }
                slot = (0, javascriptSemanticReferenceSources_js_1.semanticSelectedReferenceSlot)(reference, state);
                knownArray = !arrayIterationUnknown &&
                    (slot === null || slot === void 0 ? void 0 : slot.value.status) === "array" &&
                    slot.value.items.every(function (item) { return (0, javascriptSemanticPropertyPaths_js_1.semanticArrayIndex)(item.name) !== null; });
                if (knownArray && reference.iterationOnly)
                    return [3 /*break*/, 11];
                markValue(reference.node, knownArray ? reference.path : reference.fallbackPath, reference.bindings, knownArray ? reference.effect : "escape", reference.mutation, reference.originAt, undefined, reference.widenedGetterResult === true);
                _k.label = 11;
            case 11:
                _f++;
                return [3 /*break*/, 8];
            case 12:
                if (recordedEffectCount === effectsBefore &&
                    iterableReferences.length === iterablesBefore &&
                    arrayIterationUnknown === iterationBefore)
                    return [3 /*break*/, 13];
                return [3 /*break*/, 2];
            case 13:
                // Gathering effects can evaluate a primitive projection before its object
                // escapes. Final values must use the completed mutation state.
                (0, javascriptSemanticValues_js_1.clearSemanticValueCaches)(state);
                return [2 /*return*/];
        }
    });
}
var expandedIterationReferences = function (reference, state) {
    var _a, _b;
    if (!t.isForOfStatement(reference.mutation))
        return null;
    var iterable = reference.mutation.right;
    // Expand only the loop's yielded-item selector. Enumerating dynamic property
    // selections would multiply paths through shared object aliases.
    var source = __spreadArray(__spreadArray([
        reference
    ], ((_a = reference.requiredSources) !== null && _a !== void 0 ? _a : []), true), ((_b = reference.fallbackSources) !== null && _b !== void 0 ? _b : []), true).find(function (source) { return source.node === iterable && source.projection[0] === null; });
    if (source === undefined)
        return null;
    var slot = (0, javascriptSemanticReferenceSources_js_1.semanticSelectedReferenceSlot)({ node: iterable, projection: [] }, state);
    var container = slot === undefined ? null : (0, javascriptSemanticSlots_js_1.semanticContainer)(slot.value);
    if ((container === null || container === void 0 ? void 0 : container.coverage.status) !== "complete")
        return null;
    var select = function (candidate, name) { return (__assign(__assign({}, candidate), { projection: candidate.node === iterable && candidate.projection[0] === null
            ? __spreadArray([name], candidate.projection.slice(1), true) : candidate.projection })); };
    return container.slots.map(function (slot) {
        var projection = select(reference, slot.name).projection;
        return __assign(__assign(__assign(__assign({}, reference), { projection: projection, path: projection, fallbackPath: projection }), (reference.requiredSources === undefined
            ? {}
            : {
                requiredSources: reference.requiredSources.map(function (source) {
                    return select(source, slot.name);
                }),
            })), (reference.fallbackSources === undefined
            ? {}
            : {
                fallbackSources: reference.fallbackSources.map(function (source) {
                    return select(source, slot.name);
                }),
            }));
    });
};
var referencedValues = function (node, path, effect, state, widenedGetterResult) {
    if (widenedGetterResult === void 0) { widenedGetterResult = false; }
    if (effect === "escape" && t.isFunction(node))
        return (0, javascriptSemanticCallableResults_js_1.semanticCallableResultExpressions)(node).flatMap(function (_a) {
            var node = _a.node, delegated = _a.delegated;
            return node === null ? [] : [{ node: node, path: delegated ? [null] : [] }];
        });
    // An initializer owns its slots; only deeper writes can affect shared children.
    if (t.isObjectExpression(node) || t.isArrayExpression(node)) {
        if (effect === "write" && path.length < 2)
            return [];
        return t.isObjectExpression(node)
            ? (0, javascriptSemanticObjectReferences_js_1.semanticObjectPropertyReferences)(node, path, state)
            : arrayReferencedValues(node, path);
    }
    if (t.isClass(node) || t.isNewExpression(node))
        return constructedReferenceValues(node, path, effect, state, widenedGetterResult);
    return branchReferenceValues(node, path);
};
var constructedReferenceValues = function (node, path, effect, state, widenedGetterResult) {
    // Only retry results lost a suffix that could reach any constructed field.
    // Preserve that reachability through aliases and nested allocations, without
    // broadening ordinary whole-receiver escapes.
    var _a = path[0], key = _a === void 0 ? widenedGetterResult ? null : undefined : _a, remaining = path.slice(1);
    // Replacing a receiver property does not mutate the object it previously held.
    if (key === undefined || (effect === "write" && remaining.length === 0))
        return [];
    var classes = t.isClass(node)
        ? [node]
        : (0, javascriptSemanticObjectReferences_js_1.semanticClassCandidates)(node.callee, state);
    return classes.flatMap(function (owner) {
        return (0, javascriptSemanticObjectReferences_js_1.semanticClassPropertyReferences)({ owner: owner, kind: t.isClass(node) ? "static" : "instance" }, __spreadArray([key], remaining, true), state);
    });
};
var branchReferenceValues = function (node, path) {
    if (t.isAssignmentExpression(node))
        return node.operator === "||=" || node.operator === "??="
            ? [
                { node: node.left, path: path },
                { node: node.right, path: path },
            ]
            : [{ node: node.right, path: path }];
    if (t.isAwaitExpression(node))
        return [{ node: node.argument, path: path }];
    if (t.isSequenceExpression(node)) {
        var last = node.expressions.at(-1);
        return last === undefined ? [] : [{ node: last, path: path }];
    }
    if (t.isConditionalExpression(node))
        return [
            { node: node.consequent, path: path },
            { node: node.alternate, path: path },
        ];
    if (t.isLogicalExpression(node))
        return [
            { node: node.left, path: path },
            { node: node.right, path: path },
        ];
    return [];
};
var observableMutationPaths = function (state) {
    var _a, _b, _c, _d;
    var bindingNodes = new Map();
    var expressions = new WeakMap();
    var pendingExpressions = [];
    var pending = [];
    var queued = new Set();
    var schedule = function (node) {
        if (queued.has(node))
            return;
        queued.add(node);
        pending.push(node);
    };
    var create = function (read) {
        // Most bindings have no object origin or property projection. Materialize
        // each collection only when it contains a fact or relationship.
        return read === undefined ? {} : { read: read };
    };
    var link = function (source, target) {
        var _a, _b, _c;
        if (((_a = target.sources) === null || _a === void 0 ? void 0 : _a.has(source)) === true)
            return;
        ((_b = target.sources) !== null && _b !== void 0 ? _b : (target.sources = new Set())).add(source);
        ((_c = source.dependents) !== null && _c !== void 0 ? _c : (source.dependents = new Set())).add(target);
        schedule(target);
    };
    var expressionNode = function (node) {
        var expression = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
        var existing = expressions.get(expression);
        if (existing !== undefined)
            return existing;
        var observer = create();
        expressions.set(expression, observer);
        pendingExpressions.push({ expression: expression, observer: observer });
        return observer;
    };
    var project = function (source, path) {
        var _a, _b, _c;
        var observer = source;
        for (var _i = 0, path_2 = path; _i < path_2.length; _i++) {
            var key = path_2[_i];
            var identity = JSON.stringify(key === null || typeof key === "object" ? key : String(key));
            var selected = (_a = observer.projections) === null || _a === void 0 ? void 0 : _a.get(identity);
            if (selected === undefined) {
                selected = create({ source: observer, key: key });
                ((_b = observer.projections) !== null && _b !== void 0 ? _b : (observer.projections = new Map())).set(identity, selected);
                ((_c = observer.dependents) !== null && _c !== void 0 ? _c : (observer.dependents = new Set())).add(selected);
                schedule(selected);
            }
            observer = selected;
        }
        return observer;
    };
    for (var _i = 0, _e = state.bindingsById.values(); _i < _e.length; _i++) {
        var binding = _e[_i];
        bindingNodes.set(binding.bindingId, create());
    }
    for (var _f = 0, _g = state.bindingsById.values(); _f < _g.length; _f++) {
        var binding = _g[_f];
        var observer = bindingNodes.get(binding.bindingId);
        if (observer === undefined)
            continue;
        // Imported values are external objects with observable member slots even
        // when their syntax has no local object-allocation node (for example a
        // CommonJS namespace from `require("node:fs")`). Keep those writes at their
        // exact member paths instead of widening the first path to a wildcard.
        var hasParsedRequireOrigin = binding.initializers.some(function (_a) {
            var node = _a.node;
            return (0, javascriptSemanticRequireOrigin_js_1.semanticRequireOrigin)(node, state) !== undefined;
        });
        if (binding.directOrigins.length > 0 ||
            hasParsedRequireOrigin ||
            binding.hostOrigin !== undefined)
            ((_a = observer.origins) !== null && _a !== void 0 ? _a : (observer.origins = new Set())).add("opaque");
        for (var _h = 0, _j = binding.initializers; _h < _j.length; _h++) {
            var initializer = _j[_h];
            link(project(expressionNode(initializer.node), initializer.projection), observer);
        }
        // Preserve exact paths where copies, defaults or iteration need their
        // reference-specific projections; an opaque origin prevents pruning.
        if (binding.referenceInitializers.length > 0)
            ((_b = observer.origins) !== null && _b !== void 0 ? _b : (observer.origins = new Set())).add("opaque");
        for (var _k = 0, _l = binding.referenceInitializers; _k < _l.length; _k++) {
            var initializer = _l[_k];
            for (var _m = 0, _o = __spreadArray(__spreadArray([
                initializer
            ], ((_c = initializer.requiredSources) !== null && _c !== void 0 ? _c : []), true), ((_d = initializer.fallbackSources) !== null && _d !== void 0 ? _d : []), true); _m < _o.length; _m++) {
                var source = _o[_m];
                link(expressionNode(source.node), observer);
            }
        }
    }
    var settle = function () {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
        var _loop_3 = function () {
            while (pendingExpressions.length > 0) {
                var selected = pendingExpressions.pop();
                if (selected === undefined)
                    break;
                var expression = selected.expression, observer_1 = selected.observer;
                // Keep class/getter projections distinct so cycle pruning does not
                // discard observable escapes through a shared getter result.
                if (t.isNewExpression(expression) &&
                    (0, javascriptSemanticObjectReferences_js_1.semanticClassCandidates)(expression.callee, state).length === 0)
                    ((_a = observer_1.origins) !== null && _a !== void 0 ? _a : (observer_1.origins = new Set())).add("opaque");
                else if (t.isObjectExpression(expression) ||
                    t.isArrayExpression(expression) ||
                    t.isClass(expression) ||
                    t.isNewExpression(expression))
                    ((_b = observer_1.origins) !== null && _b !== void 0 ? _b : (observer_1.origins = new Set())).add(expression);
                else if (t.isIdentifier(expression)) {
                    var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, expression, expression.name);
                    if (binding !== undefined) {
                        var origin_2 = bindingNodes.get(binding.bindingId);
                        if (origin_2 !== undefined)
                            link(origin_2, observer_1);
                    }
                    else if (expression.name === "Array")
                        ((_c = observer_1.origins) !== null && _c !== void 0 ? _c : (observer_1.origins = new Set())).add("array");
                    else if (["globalThis", "global", "window", "self"].includes(expression.name))
                        ((_d = observer_1.origins) !== null && _d !== void 0 ? _d : (observer_1.origins = new Set())).add("ambient");
                }
                else if (t.isMemberExpression(expression) ||
                    t.isOptionalMemberExpression(expression))
                    link(project(expressionNode(expression.object), [
                        (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(expression.property, expression.computed),
                    ]), observer_1);
                else
                    for (var _i = 0, _l = referencedValues(expression, [], "escape", state); _i < _l.length; _i++) {
                        var reference = _l[_i];
                        link(project(expressionNode(reference.node), reference.path), observer_1);
                    }
                schedule(observer_1);
            }
            var observer = pending.pop();
            if (observer === undefined)
                return "continue";
            queued.delete(observer);
            var changed = false;
            var add = function (origin) {
                var _a, _b;
                if (((_a = observer.origins) === null || _a === void 0 ? void 0 : _a.has(origin)) === true)
                    return;
                ((_b = observer.origins) !== null && _b !== void 0 ? _b : (observer.origins = new Set())).add(origin);
                changed = true;
            };
            for (var _m = 0, _o = (_e = observer.sources) !== null && _e !== void 0 ? _e : []; _m < _o.length; _m++) {
                var source = _o[_m];
                for (var _p = 0, _q = (_f = source.origins) !== null && _f !== void 0 ? _f : []; _p < _q.length; _p++) {
                    var origin_3 = _q[_p];
                    add(origin_3);
                }
            }
            if (observer.read !== undefined) {
                var _r = observer.read, source = _r.source, key = _r.key;
                if (key === null || typeof key === "object") {
                    // Dynamic keys and copied-slot masks retain their original paths.
                    // Enumerating their exclusion combinations would recreate the growth
                    // that the mutation collector's selection union already prevents.
                    if (((_h = (_g = source.origins) === null || _g === void 0 ? void 0 : _g.size) !== null && _h !== void 0 ? _h : 0) > 0)
                        add("opaque");
                }
                else
                    for (var _s = 0, _t = (_j = source.origins) !== null && _j !== void 0 ? _j : []; _s < _t.length; _s++) {
                        var origin_4 = _t[_s];
                        if (typeof origin_4 === "string") {
                            if (origin_4 === "array-prototype" || origin_4 === "opaque")
                                add(origin_4);
                            else if (origin_4 === "ambient" &&
                                (0, javascriptSemanticPropertyPaths_js_1.semanticPropertyPathKeyMatches)(key, "Array"))
                                add("array");
                            else if (origin_4 === "array" &&
                                (0, javascriptSemanticPropertyPaths_js_1.semanticPropertyPathKeyMatches)(key, "prototype"))
                                add("array-prototype");
                        }
                        else {
                            for (var _u = 0, _v = referencedValues(origin_4, [key], "escape", state); _u < _v.length; _u++) {
                                var reference = _v[_u];
                                link(project(expressionNode(reference.node), reference.path), observer);
                                if (reference.iterableFallbackPath !== undefined)
                                    link(project(expressionNode(reference.node), reference.iterableFallbackPath), observer);
                            }
                        }
                    }
            }
            if (changed)
                for (var _w = 0, _x = (_k = observer.dependents) !== null && _k !== void 0 ? _k : []; _w < _x.length; _w++) {
                    var dependent = _x[_w];
                    schedule(dependent);
                }
        };
        while (pendingExpressions.length > 0 || pending.length > 0) {
            _loop_3();
        }
    };
    settle();
    var normalize = function (bindingId, path, effect) {
        var _a, _b, _c, _d, _e, _f;
        var observer = bindingNodes.get(bindingId);
        if (observer === undefined)
            return path;
        if (path.some(function (key) { return key !== null && typeof key === "object"; }))
            return path;
        if (effect === "escape") {
            observer = project(observer, path);
            settle();
            return ((_b = (_a = observer.origins) === null || _a === void 0 ? void 0 : _a.size) !== null && _b !== void 0 ? _b : 0) === 0 ? null : path;
        }
        if (((_d = (_c = observer.origins) === null || _c === void 0 ? void 0 : _c.size) !== null && _d !== void 0 ? _d : 0) === 0)
            return path.length === 0 ? path : [null];
        for (var offset = 0; offset < path.length; offset++) {
            var key = path[offset];
            if (key === undefined)
                break;
            observer = project(observer, [key]);
            settle();
            if (((_f = (_e = observer.origins) === null || _e === void 0 ? void 0 : _e.size) !== null && _f !== void 0 ? _f : 0) === 0 && offset + 1 < path.length)
                return __spreadArray(__spreadArray([], path.slice(0, offset + 1), true), [null], false);
        }
        return path;
    };
    // A projection's origins depend only on its source origins and key. Once
    // repeating a prefix revisits an origin set, every longer repetition stays
    // observable and normalization can never prune it. The answer depends only
    // on the binding and prefix, so every revisit of a long chain shares it.
    var repeated = new Map();
    var repeatsUnpruned = function (bindingId, prefix) {
        var _a, _b, _c;
        var key = JSON.stringify([bindingId, prefix]);
        var cached = repeated.get(key);
        if (cached !== undefined)
            return cached;
        var observer = bindingNodes.get(bindingId);
        var signatures = new Set();
        var result = false;
        while (observer !== undefined && prefix.length > 0) {
            observer = project(observer, prefix);
            settle();
            if (((_b = (_a = observer.origins) === null || _a === void 0 ? void 0 : _a.size) !== null && _b !== void 0 ? _b : 0) === 0)
                break;
            var signature = JSON.stringify(__spreadArray([], ((_c = observer.origins) !== null && _c !== void 0 ? _c : []), true).map(function (origin) {
                return typeof origin === "string"
                    ? origin
                    : "".concat(String(origin.start), ":").concat(String(origin.end));
            })
                .sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints));
            if (signatures.has(signature)) {
                result = true;
                break;
            }
            signatures.add(signature);
        }
        repeated.set(key, result);
        return result;
    };
    return { normalize: normalize, repeatsUnpruned: repeatsUnpruned };
};
var arrayReferencedValues = function (node, path) {
    var _a;
    var key = path[0], remaining = path.slice(1);
    var selected = key !== null && key !== void 0 ? key : null;
    var selectedIndex = typeof selected === "object" ? null : (0, javascriptSemanticPropertyPaths_js_1.semanticArrayIndex)(selected);
    if (typeof selected !== "object" && selectedIndex === null)
        return [];
    var references = [];
    var minimumIndex = 0;
    var uncertainIndex = false;
    for (var _i = 0, _b = node.elements; _i < _b.length; _i++) {
        var element = _b[_i];
        if (t.isSpreadElement(element)) {
            if (selectedIndex === null || selectedIndex >= minimumIndex) {
                var sourceKey = null;
                if (!uncertainIndex) {
                    if (selectedIndex !== null)
                        sourceKey = selectedIndex - minimumIndex;
                    else if (selected !== null && typeof selected === "object")
                        sourceKey = {
                            excludedKeys: selected.excludedKeys.flatMap(function (name) {
                                var index = (0, javascriptSemanticPropertyPaths_js_1.semanticArrayIndex)(name);
                                return index === null || index < minimumIndex
                                    ? []
                                    : [String(index - minimumIndex)];
                            }),
                            startIndex: Math.max(0, ((_a = selected.startIndex) !== null && _a !== void 0 ? _a : 0) - minimumIndex),
                        };
                }
                references.push({
                    node: element.argument,
                    path: __spreadArray([sourceKey], remaining, true),
                    iterableFallbackPath: [],
                });
            }
            uncertainIndex = true;
            continue;
        }
        if (element !== null &&
            (uncertainIndex
                ? selectedIndex === null || selectedIndex >= minimumIndex
                : (0, javascriptSemanticPropertyPaths_js_1.semanticPropertyPathKeyMatches)(selected, String(minimumIndex))))
            references.push({ node: element, path: remaining });
        minimumIndex++;
    }
    return references;
};
var copiedReferencePath = function (initializer, path, effect) {
    var _a, _b, _c;
    var offset = initializer.copyProjectionOffset;
    if (offset === undefined)
        return __spreadArray(__spreadArray([], initializer.projection, true), path, true);
    var copiedPath = __spreadArray(__spreadArray([], initializer.projection.slice(offset + 1), true), path, true);
    if (effect === "write" && copiedPath.length < 2)
        return null;
    var key = copiedPath[0], remaining = copiedPath.slice(1);
    if (initializer.copyKind === "array-rest") {
        var startIndex_1 = (_a = initializer.copyStartIndex) !== null && _a !== void 0 ? _a : 0;
        if (key === undefined || key === null)
            key = { excludedKeys: [], startIndex: startIndex_1 };
        else if (typeof key === "object")
            key = {
                excludedKeys: key.excludedKeys.flatMap(function (name) {
                    var index = (0, javascriptSemanticPropertyPaths_js_1.semanticArrayIndex)(name);
                    return index === null ? [] : [String(index + startIndex_1)];
                }),
                startIndex: ((_b = key.startIndex) !== null && _b !== void 0 ? _b : 0) + startIndex_1,
            };
        else {
            var index = (0, javascriptSemanticPropertyPaths_js_1.semanticArrayIndex)(key);
            if (index === null)
                return null;
            key = index + startIndex_1;
        }
    }
    else {
        var excludedKeys = (_c = initializer.copyExcludedKeys) !== null && _c !== void 0 ? _c : [];
        if (key === undefined || key === null)
            key = { excludedKeys: excludedKeys };
        else if (typeof key === "object")
            key = __assign(__assign({}, key), { excludedKeys: __spreadArray([], new Set(__spreadArray(__spreadArray([], key.excludedKeys, true), excludedKeys, true)), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints) });
        else if (excludedKeys.includes(String(key)))
            return null;
    }
    return __spreadArray(__spreadArray(__spreadArray([], initializer.projection.slice(0, offset), true), [key], false), remaining, true);
};
