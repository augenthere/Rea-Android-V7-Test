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
Object.defineProperty(exports, "__esModule", { value: true });
exports.dataEffectMemberCallee = exports.dataEffectLiteralString = exports.dataEffectArgumentBindingId = exports.traverseDataEffects = exports.outerDataEffectBinding = exports.isSemanticProcessObject = exports.builtinDataEffectMethod = exports.scalarAssignedResultBinding = exports.semanticProjectedBindingFacts = exports.assignedSemanticResultBindings = void 0;
var t = require("@babel/types");
var javascriptBuiltinResourceMethods_js_1 = require("./javascriptBuiltinResourceMethods.js");
var javascriptSemanticProvenance_js_1 = require("./javascriptSemanticProvenance.js");
var javascriptSemanticRequireOrigin_js_1 = require("./javascriptSemanticRequireOrigin.js");
var javascriptSemanticValues_js_1 = require("./javascriptSemanticValues.js");
var javascriptSemanticPropertyPaths_js_1 = require("./javascriptSemanticPropertyPaths.js");
var javascriptSemanticProjection_js_1 = require("./javascriptSemanticProjection.js");
var javascriptSemanticMutationInitializers_js_1 = require("./javascriptSemanticMutationInitializers.js");
var javascriptSemanticCallableStack_js_1 = require("./javascriptSemanticCallableStack.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
var javascriptSemanticTraversal_js_1 = require("./javascriptSemanticTraversal.js");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
/** Resolve bindings written by the nearest variable or assignment owner. */
var assignedSemanticResultBindings = function (node, ancestors, state) {
    var _a;
    for (var index = ancestors.length - 1; index >= 0; index -= 1) {
        var owner = ancestors[index];
        if (owner === undefined)
            continue;
        var pattern = void 0;
        var source = null;
        if (t.isVariableDeclarator(owner)) {
            pattern = owner.id;
            source = (_a = owner.init) !== null && _a !== void 0 ? _a : null;
        }
        else if (t.isAssignmentExpression(owner)) {
            pattern = owner.left;
            source = owner.right;
        }
        if (pattern !== undefined &&
            source !== null &&
            assignedSourceIs(node, source))
            return projectedPatternBindings(pattern, state);
        if ((0, javascriptSemanticProjection_js_1.semanticCallableIdForNode)(owner) !== null)
            return [];
    }
    return [];
};
exports.assignedSemanticResultBindings = assignedSemanticResultBindings;
var assignedSourceIs = function (node, source) {
    var value = source;
    while (true) {
        if (t.isAwaitExpression(value))
            value = value.argument;
        else {
            var unwrapped = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(value).node;
            if (unwrapped === value)
                break;
            value = unwrapped;
        }
    }
    return value === node;
};
var projectedPatternBindings = function (pattern, state) {
    var output = [];
    var visit = function (current, path, partial) {
        if (t.isIdentifier(current)) {
            var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, current, current.name);
            if (binding !== undefined)
                output.push({
                    bindingId: binding.bindingId,
                    identifier: current,
                    projectionPath: path,
                    resolution: partial ? "partial" : "complete",
                });
            return;
        }
        if (t.isAssignmentPattern(current))
            return visit(current.left, path, true);
        if (t.isRestElement(current))
            return visit(current.argument, __spreadArray(__spreadArray([], path, true), [null], false), true);
        if (t.isObjectPattern(current)) {
            for (var _i = 0, _a = current.properties; _i < _a.length; _i++) {
                var property = _a[_i];
                if (t.isRestElement(property))
                    visit(property.argument, __spreadArray(__spreadArray([], path, true), [null], false), true);
                else
                    visit(property.value, __spreadArray(__spreadArray([], path, true), [
                        (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed),
                    ], false), partial ||
                        (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed) ===
                            null);
            }
        }
        else if (t.isArrayPattern(current)) {
            current.elements.forEach(function (element, index) {
                if (element !== null)
                    visit(element, __spreadArray(__spreadArray([], path, true), [index], false), partial);
            });
        }
    };
    visit(pattern, [], false);
    return output;
};
var semanticProjectedBindingFacts = function (bindings) {
    return bindings.map(function (_a) {
        var _identifier = _a.identifier, fact = __rest(_a, ["identifier"]);
        return fact;
    });
};
exports.semanticProjectedBindingFacts = semanticProjectedBindingFacts;
/** Return a scalar owner only for an unprojected identifier result. */
var scalarAssignedResultBinding = function (bindings) {
    var _a, _b, _c;
    return bindings.length === 1 && ((_a = bindings[0]) === null || _a === void 0 ? void 0 : _a.projectionPath.length) === 0
        ? ((_c = (_b = bindings[0]) === null || _b === void 0 ? void 0 : _b.bindingId) !== null && _c !== void 0 ? _c : null)
        : null;
};
exports.scalarAssignedResultBinding = scalarAssignedResultBinding;
/** Resolve built-in methods from the shared, unambiguous binding provenance. */
var builtinDataEffectMethod = function (callee, state, specifiers) {
    var _a, _b, _c, _d;
    var expression = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(callee).node;
    if (expression !== callee)
        return (0, exports.builtinDataEffectMethod)(expression, state, specifiers);
    if (t.isSequenceExpression(expression)) {
        var final = expression.expressions.at(-1);
        return final === undefined
            ? null
            : (0, exports.builtinDataEffectMethod)(final, state, specifiers);
    }
    var required = (0, javascriptSemanticRequireOrigin_js_1.semanticRequireOrigin)(callee, state);
    if (required !== undefined) {
        var origin_1 = builtinNamespaceOrigin(required.origin);
        return origin_1.importedPath.length === 1 &&
            specifiers.some(function (specifier) { return specifier.replace(/^node:/u, "") === origin_1.specifier; }) &&
            !requiredModuleChanged(required.origin.specifier, required.origin.importedPath, callee, state, true)
            ? ((_a = origin_1.importedPath[0]) !== null && _a !== void 0 ? _a : null)
            : null;
    }
    if (t.isIdentifier(callee)) {
        var binding_1 = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, callee, callee.name);
        var path = builtinBindingPath(binding_1, state, specifiers, callee, [], true);
        return (path === null || path === void 0 ? void 0 : path.length) === 1 ? ((_b = path[0]) !== null && _b !== void 0 ? _b : null) : null;
    }
    if (!t.isMemberExpression(callee) && !t.isOptionalMemberExpression(callee))
        return null;
    if (!t.isIdentifier(callee.object)) {
        var method_1 = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(callee.property, callee.computed);
        var receiver = semanticBoundMemberPath(callee.object, state);
        if (method_1 !== null && receiver !== undefined) {
            var provenance_1 = (0, javascriptSemanticValues_js_1.evaluateSemanticProvenance)(receiver.binding, state);
            if (provenance_1.status === "module") {
                var origin_2 = builtinNamespaceOrigin(__assign(__assign({}, provenance_1.origins[0]), { importedPath: __spreadArray(__spreadArray([], provenance_1.origins[0].importedPath, true), receiver.path, true) }));
                if (specifiers.some(function (specifier) {
                    return specifier.replace(/^node:/u, "") === origin_2.specifier;
                }))
                    return ((_c = builtinBindingPath(receiver.binding, state, specifiers, callee, __spreadArray(__spreadArray([], receiver.path, true), [method_1], false), true)) === null || _c === void 0 ? void 0 : _c.length) === 0
                        ? method_1
                        : null;
            }
        }
        var source = semanticExpressionModuleOrigin(callee.object, state);
        if (method_1 === null || source === undefined)
            return null;
        var origin_3 = builtinNamespaceOrigin(source);
        return origin_3.importedPath.length === 0 &&
            specifiers.some(function (specifier) { return specifier.replace(/^node:/u, "") === origin_3.specifier; }) &&
            !requiredModuleChanged(origin_3.specifier, __spreadArray(__spreadArray([], origin_3.importedPath, true), [method_1], false), callee, state, true, callee.object)
            ? method_1
            : null;
    }
    var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, callee.object, callee.object.name);
    var method = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(callee.property, callee.computed);
    if (method === null)
        return null;
    var resolvedPath = builtinBindingPath(binding, state, specifiers, callee, [method], true);
    if ((resolvedPath === null || resolvedPath === void 0 ? void 0 : resolvedPath.length) === 0)
        return method;
    var initializer = binding === null || binding === void 0 ? void 0 : binding.initializers[0];
    if (initializer === undefined ||
        (binding === null || binding === void 0 ? void 0 : binding.initializers.length) !== 1 ||
        (!t.isMemberExpression(initializer.node) &&
            !t.isOptionalMemberExpression(initializer.node))) {
        return null;
    }
    var provenance = (0, javascriptSemanticValues_js_1.evaluateSemanticProvenance)(binding, state);
    if (provenance.status !== "module")
        return null;
    var origin = builtinNamespaceOrigin(provenance.origins[0]);
    var selected = __spreadArray(__spreadArray([], origin.importedPath, true), [method], false);
    return specifiers.some(function (specifier) { return specifier.replace(/^node:/u, "") === origin.specifier; }) &&
        ((_d = builtinBindingPath(binding, state, specifiers, initializer.node, [method], true)) === null || _d === void 0 ? void 0 : _d.length) === 0 &&
        !requiredModuleChanged(provenance.origins[0].specifier, selected, callee, state, true, initializer.node)
        ? method
        : null;
};
exports.builtinDataEffectMethod = builtinDataEffectMethod;
var semanticBoundMemberPath = function (node, state) {
    var path = [];
    var current = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
    while (t.isMemberExpression(current) ||
        t.isOptionalMemberExpression(current)) {
        var key = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(current.property, current.computed);
        if (key === null || !t.isNode(current.object))
            return undefined;
        path.unshift(key);
        current = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(current.object).node;
    }
    if (!t.isIdentifier(current))
        return undefined;
    var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, current, current.name);
    return binding === undefined ? undefined : { binding: binding, path: path };
};
var builtinBindingPath = function (binding, state, specifiers, capture, selectedPath, callableValue, visited, memo, provenanceCapture, savedObjectCapture) {
    var _a;
    if (selectedPath === void 0) { selectedPath = []; }
    if (callableValue === void 0) { callableValue = false; }
    if (visited === void 0) { visited = new Set(); }
    if (memo === void 0) { memo = new Map(); }
    if (binding === undefined)
        return null;
    var key = JSON.stringify([
        binding.bindingId,
        selectedPath,
        callableValue,
        provenanceCapture === null || provenanceCapture === void 0 ? void 0 : provenanceCapture.start,
        provenanceCapture === null || provenanceCapture === void 0 ? void 0 : provenanceCapture.end,
        savedObjectCapture === null || savedObjectCapture === void 0 ? void 0 : savedObjectCapture.start,
        savedObjectCapture === null || savedObjectCapture === void 0 ? void 0 : savedObjectCapture.end,
    ]);
    var captured = memo.get(capture);
    if (captured === null || captured === void 0 ? void 0 : captured.has(key))
        return (_a = captured.get(key)) !== null && _a !== void 0 ? _a : null;
    if (visited.has(binding.bindingId))
        return null;
    if (captured === undefined) {
        captured = new Map();
        memo.set(capture, captured);
    }
    var result = computeBuiltinBindingPath(binding, state, specifiers, capture, selectedPath, callableValue, visited, memo, provenanceCapture, savedObjectCapture);
    captured.set(key, result);
    return result;
};
var computeBuiltinBindingPath = function (binding, state, specifiers, capture, selectedPath, callableValue, visited, memo, provenanceCapture, savedObjectCapture) {
    if (selectedPath === void 0) { selectedPath = []; }
    if (callableValue === void 0) { callableValue = false; }
    if (binding === undefined || visited.has(binding.bindingId))
        return null;
    // Provenance identifies the module, independently of whether a selected slot
    // still refers to its original built-in after member mutation or escape.
    if (binding.memberWrites.some(function (_a) {
        var path = _a.path, node = _a.node;
        return affectsBuiltinPath(path, selectedPath) &&
            !((0, javascriptSemanticMutationInitializers_js_1.semanticTopLevelEffectFollowsCapture)(path.length === 0 && provenanceCapture !== undefined
                ? provenanceCapture
                : capture, node, state.parentsByNode) ||
                (savedObjectCapture !== undefined &&
                    path.length < selectedPath.length &&
                    (0, javascriptSemanticMutationInitializers_js_1.semanticTopLevelEffectFollowsCapture)(savedObjectCapture, node, state.parentsByNode)));
    }) ||
        builtinEscapes(binding, state).some(function (_a) {
            var path = _a.path, node = _a.node;
            return affectsBuiltinPath(path, selectedPath) &&
                // A function-value escape cannot replace its native [[Call]]. An
                // escaped containing object can still replace the selected method.
                (!callableValue || path.length < selectedPath.length) &&
                !(0, javascriptSemanticMutationInitializers_js_1.semanticTopLevelEffectFollowsCapture)(capture, node, state.parentsByNode);
        }))
        return null;
    var provenance = provenanceCapture === undefined
        ? (0, javascriptSemanticValues_js_1.evaluateSemanticProvenance)(binding, state)
        : (0, javascriptSemanticValues_js_1.evaluateSemanticProvenanceAtRead)(binding, provenanceCapture, state);
    if (provenance.status !== "module")
        return null;
    var importedPath = provenance.origins[0].importedPath;
    var namespace = builtinNamespaceOrigin(provenance.origins[0]);
    if (!specifiers.some(function (item) {
        var name = item.replace(/^node:/u, "");
        return (name === namespace.specifier ||
            (namespace.specifier === "fs" &&
                selectedPath[0] === "promises" &&
                name === "fs/promises"));
    }))
        return null;
    var resolvedPath = importedPath;
    for (var _i = 0, _a = binding.directOrigins; _i < _a.length; _i++) {
        var origin_4 = _a[_i];
        var shared = (0, javascriptSemanticRequireOrigin_js_1.semanticMutableBuiltinOrigin)(origin_4, selectedPath);
        if (shared !== undefined &&
            requiredModuleChanged(shared.specifier, shared.path, capture, state, callableValue))
            return null;
    }
    var ancestors = new Set(__spreadArray(__spreadArray([], visited, true), [binding.bindingId], false));
    for (var _b = 0, _c = binding.initializers; _b < _c.length; _b++) {
        var initializer = _c[_b];
        var pending = [
            {
                node: initializer.node,
                path: __spreadArray(__spreadArray([], initializer.projection.map(String), true), selectedPath, true),
                savedObjectCapture: selectedPath.length > 0 &&
                    (t.isMemberExpression(initializer.node) ||
                        t.isOptionalMemberExpression(initializer.node))
                    ? initializer.node
                    : savedObjectCapture,
                capture: callableValue &&
                    selectedPath.length === 0 &&
                    initializer.projection.length > 0
                    ? initializer.node
                    : capture,
            },
        ];
        while (pending.length > 0) {
            var current = pending.pop();
            var node = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(current.node).node;
            if (t.isIdentifier(node)) {
                var source = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node, node.name);
                var sourcePath = builtinBindingPath(source, state, specifiers, current.capture, current.path, callableValue, ancestors, memo, node, current.savedObjectCapture);
                if (sourcePath === null)
                    return null;
                // Normalize ESM default namespaces at their owner before projecting an alias.
                resolvedPath = __spreadArray(__spreadArray([], sourcePath, true), current.path, true).slice(0, sourcePath.length + current.path.length - selectedPath.length);
            }
            else if (t.isMemberExpression(node) ||
                t.isOptionalMemberExpression(node)) {
                var key = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(node.property, node.computed);
                if (key === null)
                    return null;
                pending.push({
                    node: node.object,
                    path: __spreadArray([key], current.path, true),
                    savedObjectCapture: current.savedObjectCapture,
                    // Freeze a selected function, not later member reads through a saved object.
                    capture: callableValue && selectedPath.length === 0 ? node : current.capture,
                });
            }
            else if (t.isSequenceExpression(node)) {
                var final = node.expressions.at(-1);
                if (final === undefined)
                    return null;
                pending.push(__assign(__assign({}, current), { node: final }));
            }
            else if (t.isAssignmentExpression(node) && node.operator === "=") {
                pending.push(__assign(__assign({}, current), { node: node.right }));
            }
            else if (t.isConditionalExpression(node)) {
                pending.push(__assign(__assign({}, current), { node: node.consequent }), __assign(__assign({}, current), { node: node.alternate }));
            }
            else if (t.isLogicalExpression(node)) {
                pending.push(__assign(__assign({}, current), { node: node.left }), __assign(__assign({}, current), { node: node.right }));
            }
            else {
                var required = (0, javascriptSemanticRequireOrigin_js_1.semanticRequireOrigin)(node, state);
                if (required !== undefined &&
                    requiredModuleChanged(required.origin.specifier, __spreadArray(__spreadArray([], required.origin.importedPath, true), current.path, true), current.capture, state, callableValue, current.savedObjectCapture))
                    return null;
            }
        }
    }
    // Only a direct ESM default import denotes the built-in namespace;
    // require("node:fs").default is a literal property, not interop syntax.
    return binding.directOrigins.length > 0 &&
        (0, javascriptSemanticProvenance_js_1.semanticBuiltinNamespacePath)(importedPath)
        ? []
        : builtinNamespaceOrigin(__assign(__assign({}, provenance.origins[0]), { importedPath: resolvedPath })).importedPath;
};
/** Interpret known Node namespace aliases without changing source provenance. */
var builtinNamespaceOrigin = function (origin) {
    var specifier = origin.specifier.replace(/^node:/u, "");
    var importedPath = origin.resolutionMode !== "require" && origin.importedPath[0] === "default"
        ? origin.importedPath.slice(1)
        : origin.importedPath;
    return specifier === "fs" && importedPath[0] === "promises"
        ? __assign(__assign({}, origin), { specifier: "fs/promises", importedPath: importedPath.slice(1) }) : __assign(__assign({}, origin), { specifier: specifier, importedPath: importedPath });
};
var affectsBuiltinPath = function (path, selected) {
    return path.length <= selected.length &&
        path.every(function (key, index) {
            return (0, javascriptSemanticPropertyPaths_js_1.semanticPropertyPathKeyMatches)(key, selected[index]);
        });
};
var BUILTIN_RECEIVER_METHODS = {
    fs: new Set(__spreadArray([
        "readFile",
        "readFileSync",
        "writeFile",
        "writeFileSync",
        "close",
        "closeSync",
        "existsSync"
    ], javascriptBuiltinResourceMethods_js_1.BUILTIN_RESOURCE_METHODS.fs, true)),
    "fs/promises": new Set(__spreadArray([
        "readFile",
        "writeFile"
    ], javascriptBuiltinResourceMethods_js_1.BUILTIN_RESOURCE_METHODS["fs/promises"], true)),
    net: new Set(javascriptBuiltinResourceMethods_js_1.BUILTIN_RESOURCE_METHODS.net),
    tls: new Set(javascriptBuiltinResourceMethods_js_1.BUILTIN_RESOURCE_METHODS.tls),
    http: new Set(["request", "get"]),
    https: new Set(["request", "get"]),
    child_process: new Set(["spawn", "exec", "execFile", "fork"]),
    process: new Set(["cwd", "uptime", "hrtime", "nextTick"]),
    timers: new Set([
        "setTimeout",
        "setInterval",
        "setImmediate",
        "clearTimeout",
        "clearInterval",
        "clearImmediate",
    ]),
};
// Derived passes run after mutation collection. These indexes share that state's
// lifetime and never cache facts while its mutation owner is still producing them.
var builtinEffectIndexes = new WeakMap();
var builtinEffectIndex = function (state) {
    var index = builtinEffectIndexes.get(state);
    if (index === undefined) {
        index = {
            writesByModule: new Map(__spreadArray([], state.requiredModuleEffects, true).map(function (_a) {
                var name = _a[0], effects = _a[1];
                return [
                    name,
                    effects.filter(function (_a) {
                        var kind = _a.kind;
                        return kind === "write";
                    }),
                ];
            })),
            moduleEffects: new Map(),
            bindingEscapes: new Map(),
            receivers: new WeakMap(),
        };
        builtinEffectIndexes.set(state, index);
    }
    return index;
};
var builtinEscapes = function (binding, state) {
    var cache = builtinEffectIndex(state).bindingEscapes;
    var effects = cache.get(binding.bindingId);
    if (effects === undefined) {
        effects = binding.escapedPaths.filter(function (_a) {
            var node = _a.node;
            return !originalBuiltinReceiver(node, state);
        });
        cache.set(binding.bindingId, effects);
    }
    return effects;
};
var builtinModuleEffects = function (specifier, state) {
    var _a, _b;
    var cache = builtinEffectIndex(state).moduleEffects;
    var effects = cache.get(specifier);
    if (effects === undefined) {
        effects = ((_a = state.requiredModuleEffects.get(specifier)) !== null && _a !== void 0 ? _a : []).filter(function (_a) {
            var kind = _a.kind, node = _a.node;
            return kind === "write" || !originalBuiltinReceiver(node, state);
        });
        if (specifier === "fs/promises") {
            var sharedFsEscapes = ((_b = state.requiredModuleEffects.get("fs")) !== null && _b !== void 0 ? _b : [])
                .filter(function (_a) {
                var kind = _a.kind, path = _a.path, node = _a.node;
                return kind === "escape" &&
                    (path.length === 0 || path[0] === "promises") &&
                    !originalBuiltinReceiver(node, state);
            })
                .map(function (effect) { return (__assign(__assign({}, effect), { path: effect.path[0] === "promises" ? effect.path.slice(1) : effect.path })); });
            effects = __spreadArray(__spreadArray([], effects, true), sharedFsEscapes, true);
        }
        cache.set(specifier, effects);
    }
    return effects;
};
/** Check shared exports at the use or method-capture point, not at every later call. */
var requiredModuleChanged = function (specifier, selected, capture, state, callableValue, savedObjectCapture) {
    if (callableValue === void 0) { callableValue = false; }
    var identity = (0, javascriptSemanticRequireOrigin_js_1.semanticRequireExportsIdentity)(specifier, selected);
    return builtinModuleEffects(identity.specifier, state).some(function (_a) {
        var path = _a.path, node = _a.node, kind = _a.kind;
        return !(savedObjectCapture !== undefined &&
            path.length < identity.path.length &&
            (0, javascriptSemanticMutationInitializers_js_1.semanticTopLevelEffectFollowsCapture)(savedObjectCapture, node, state.parentsByNode)) &&
            affectsBuiltinPath(path, identity.path) &&
            !(0, javascriptSemanticMutationInitializers_js_1.semanticTopLevelEffectFollowsCapture)(capture, node, state.parentsByNode) &&
            (kind === "write" ||
                !callableValue ||
                path.length < identity.path.length);
    });
};
/** Calling an unchanged built-in as a member is not an escape to unknown code. */
var originalBuiltinReceiver = function (node, state) {
    if (node === undefined)
        return false;
    var receivers = builtinEffectIndex(state).receivers;
    var previous = receivers.get(node);
    if (previous !== undefined)
        return previous;
    var result = computeOriginalBuiltinReceiver(node, state);
    receivers.set(node, result);
    return result;
};
var computeOriginalBuiltinReceiver = function (node, state) {
    var _a, _b, _c, _d, _e;
    if (!t.isCallExpression(node) && !t.isOptionalCallExpression(node))
        return false;
    var callee = node.callee;
    if (!t.isMemberExpression(callee) && !t.isOptionalMemberExpression(callee))
        return false;
    var receiver = t.isIdentifier(callee.object)
        ? (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, callee.object, callee.object.name)
        : undefined;
    var provenance = receiver === undefined
        ? undefined
        : (0, javascriptSemanticValues_js_1.evaluateSemanticProvenance)(receiver, state);
    var sourceOrigin = (provenance === null || provenance === void 0 ? void 0 : provenance.status) === "module"
        ? provenance.origins[0]
        : ((_c = (_a = semanticExpressionModuleOrigin(callee.object, state)) !== null && _a !== void 0 ? _a : (_b = (0, javascriptSemanticRequireOrigin_js_1.semanticRequireOrigin)(callee.object, state)) === null || _b === void 0 ? void 0 : _b.origin) !== null && _c !== void 0 ? _c : (0, javascriptSemanticRequireOrigin_js_1.semanticGlobalProcessOrigin)(callee.object, state));
    if (sourceOrigin === undefined)
        return false;
    var origin = builtinNamespaceOrigin(sourceOrigin);
    if (origin.importedPath.length !== 0)
        return false;
    var method = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(callee.property, callee.computed);
    var identity = (0, javascriptSemanticRequireOrigin_js_1.semanticRequireExportsIdentity)(origin.specifier, [
        method !== null && method !== void 0 ? method : "",
    ]);
    if (method === null ||
        !((_d = BUILTIN_RECEIVER_METHODS[origin.specifier]) === null || _d === void 0 ? void 0 : _d.has(method)) ||
        (receiver === null || receiver === void 0 ? void 0 : receiver.memberWrites.some(function (_a) {
            var path = _a.path, write = _a.node;
            return affectsBuiltinPath(path, [method]) &&
                !(0, javascriptSemanticMutationInitializers_js_1.semanticTopLevelEffectFollowsCapture)(node, write, state.parentsByNode);
        })) ||
        ((_e = builtinEffectIndex(state).writesByModule.get(identity.specifier)) !== null && _e !== void 0 ? _e : []).some(function (_a) {
            var path = _a.path, write = _a.node;
            return affectsBuiltinPath(path, identity.path) &&
                !(0, javascriptSemanticMutationInitializers_js_1.semanticTopLevelEffectFollowsCapture)(node, write, state.parentsByNode);
        }))
        return false;
    return !node.arguments.some(function (argument) {
        if (!t.isIdentifier(argument))
            return false;
        var passed = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, argument, argument.name);
        if (passed === undefined)
            return false;
        var passedOrigin = (0, javascriptSemanticValues_js_1.evaluateSemanticProvenance)(passed, state);
        return (passedOrigin.status === "module" &&
            builtinNamespaceOrigin(passedOrigin.origins[0]).specifier ===
                origin.specifier &&
            builtinNamespaceOrigin(passedOrigin.origins[0]).importedPath.length === 0);
    });
};
var semanticExpressionModuleOrigin = function (expression, state, visited) {
    if (visited === void 0) { visited = new Set(); }
    var node = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(expression).node;
    var required = (0, javascriptSemanticRequireOrigin_js_1.semanticRequireOrigin)(node, state);
    if (required !== undefined)
        return required.origin;
    if (t.isIdentifier(node)) {
        var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node, node.name);
        if (binding === undefined || visited.has(binding.bindingId))
            return undefined;
        var provenance = (0, javascriptSemanticValues_js_1.evaluateSemanticProvenance)(binding, state);
        return provenance.status === "module" ? provenance.origins[0] : undefined;
    }
    if (t.isMemberExpression(node) || t.isOptionalMemberExpression(node)) {
        var base = semanticExpressionModuleOrigin(node.object, state, visited);
        var key = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(node.property, node.computed);
        return base === undefined || key === null
            ? undefined
            : __assign(__assign({}, base), { importedPath: __spreadArray(__spreadArray([], base.importedPath, true), [key], false) });
    }
    return undefined;
};
/** Recognize global or node:process aliases without accepting shadowing. */
var isSemanticProcessObject = function (node, state, family, key) {
    var _a;
    if (!t.isIdentifier(node))
        return false;
    var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node, node.name);
    var selected = key === undefined || key === null ? [family] : [family, key];
    if (binding === undefined)
        return ((0, javascriptSemanticRequireOrigin_js_1.semanticGlobalProcessOrigin)(node, state) !== undefined &&
            !requiredModuleChanged("process", selected, node, state));
    return (((_a = builtinBindingPath(binding, state, ["process", "node:process"], node, selected)) === null || _a === void 0 ? void 0 : _a.length) === 0);
};
exports.isSemanticProcessObject = isSemanticProcessObject;
/** Resolve the nearest direct variable/assignment owner before a callable. */
var outerDataEffectBinding = function (node, context) {
    return (0, exports.scalarAssignedResultBinding)((0, exports.assignedSemanticResultBindings)(node, context.ancestors, context.state));
};
exports.outerDataEffectBinding = outerDataEffectBinding;
/** Traverse with exact callable and ancestor stacks. */
var traverseDataEffects = function (program, context, visit) {
    var callableStack = (0, javascriptSemanticCallableStack_js_1.createSemanticCallableIdStack)(context.callableIds, context.callableStack);
    context.ancestors.length = 0;
    (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(program, {
        enter: function (node, parent) {
            callableStack.enter(node, parent);
            visit(node, parent);
            context.ancestors.push(node);
        },
        exit: function (node) {
            context.ancestors.pop();
            callableStack.exit(node);
        },
    });
};
exports.traverseDataEffects = traverseDataEffects;
/** Resolve one direct identifier argument to a lexical binding. */
var dataEffectArgumentBindingId = function (node, state) {
    var _a, _b;
    return t.isIdentifier(node)
        ? ((_b = (_a = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node, node.name)) === null || _a === void 0 ? void 0 : _a.bindingId) !== null && _b !== void 0 ? _b : null)
        : null;
};
exports.dataEffectArgumentBindingId = dataEffectArgumentBindingId;
/**
 * Read one static string or expression-free template. A template recovered
 * with an invalid escape has no cooked value; its raw spelling is not a
 * JavaScript string, so it stays dynamic.
 */
var dataEffectLiteralString = function (node) {
    if (node === undefined)
        return null;
    var literal = (0, javascriptAstValues_js_1.readExactJavaScriptLiteral)(node);
    return literal.found && typeof literal.value === "string"
        ? literal.value
        : null;
};
exports.dataEffectLiteralString = dataEffectLiteralString;
/** Read a member callee from call or construction syntax. */
var dataEffectMemberCallee = function (node) {
    return t.isMemberExpression(node.callee) || t.isOptionalMemberExpression(node.callee)
        ? node.callee
        : null;
};
exports.dataEffectMemberCallee = dataEffectMemberCallee;
