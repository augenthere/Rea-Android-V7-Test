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
exports.semanticMutableBuiltinOrigin = exports.semanticRequireExportsIdentity = exports.semanticRequireOrigin = exports.semanticMemberChain = exports.semanticGlobalProcessPathOrigin = exports.semanticGlobalProcessOrigin = exports.semanticOriginalGlobalProcessAt = exports.semanticFactoryLoaderMemberAt = exports.semanticFactoryRequireLoaderAt = exports.semanticRequireLoaderAt = void 0;
var t = require("@babel/types");
var javascriptSemanticTraversal_js_1 = require("./javascriptSemanticTraversal.js");
var javascriptBuiltinResourceMethods_js_1 = require("./javascriptBuiltinResourceMethods.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptSemanticPropertyPaths_js_1 = require("./javascriptSemanticPropertyPaths.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
var javascriptSemanticMutationInitializers_js_1 = require("./javascriptSemanticMutationInitializers.js");
var javascriptModuleInterop_js_1 = require("./javascriptModuleInterop.js");
/** Classify a bare `require(...)` using the shared lexical binding owner. */
var semanticRequireLoaderAt = function (node, state, factoryBindingIds) {
    var _a, _b, _c;
    var callee = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node.callee).node;
    var loader = t.isIdentifier(callee, { name: "require" })
        ? callee
        : (t.isMemberExpression(callee) || t.isOptionalMemberExpression(callee)) &&
            ["resolve", "main"].includes((_a = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(callee.property, callee.computed)) !== null && _a !== void 0 ? _a : "") &&
            t.isIdentifier(callee.object, { name: "require" })
            ? callee.object
            : undefined;
    if (loader === undefined)
        return "local";
    var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, loader, "require");
    if (binding === undefined) {
        if ((0, javascriptSemanticState_js_1.semanticResolutionBlocked)(state, loader, "require"))
            return "unknown";
        return ((_b = state.ambientBindingWrites.get("require")) !== null && _b !== void 0 ? _b : []).some(function (write) { return (0, javascriptSemanticMutationInitializers_js_1.semanticEffectTiming)(node, write, state) !== "after"; })
            ? "unknown"
            : "commonjs-loader";
    }
    if (factoryBindingIds.has(binding.bindingId))
        return binding.initializers.length === 0 ? "factory-loader" : "unknown";
    if (binding.hostOrigin === "commonjs-wrapper" &&
        __spreadArray([], binding.declarationKinds, true).every(function (kind) { return kind === "var"; })) {
        if (binding.definitions.some(function (_a) {
            var kind = _a.kind;
            return kind === "function";
        }))
            return "local";
        return commonJsWrapperBindingHasPriorWrite(node, binding, state)
            ? "unknown"
            : "commonjs-loader";
    }
    if (isWrapperRequireInitializerCall(binding, node, state))
        return "commonjs-loader";
    var wrapperBinding = (0, javascriptSemanticState_js_1.commonJsWrapperBindingDeclaration)(loader, "require", state);
    if (wrapperBinding !== undefined &&
        !commonJsWrapperBindingHasPriorWrite(node, wrapperBinding, state))
        return "commonjs-loader";
    if (isSemanticCreateRequireBinding(binding, state))
        return "create-require";
    var initializer = (_c = (0, javascriptSemanticState_js_1.semanticStableInitializer)(binding, state)) === null || _c === void 0 ? void 0 : _c.node;
    if ((binding.kind === "function" || binding.kind === "class") &&
        initializer !== undefined)
        return "local";
    if (binding.declarationKinds.size === 1 &&
        binding.declarationKinds.has("const") &&
        (t.isFunctionExpression(initializer) ||
            t.isArrowFunctionExpression(initializer)))
        return "local";
    return "unknown";
};
exports.semanticRequireLoaderAt = semanticRequireLoaderAt;
var commonJsWrapperBindingHasPriorWrite = function (site, binding, state) {
    var _a;
    var writes = (_a = state.bindingWrites.get(binding.bindingId)) !== null && _a !== void 0 ? _a : [];
    var declarationInitializers = binding.initializers
        .map(function (_a) {
        var node = _a.node;
        return node;
    })
        .filter(function (initializer) {
        return !writes.some(function (write) { return semanticNodeWithin(initializer, write, state); });
    });
    return (writes.some(function (write) { return (0, javascriptSemanticMutationInitializers_js_1.semanticEffectTiming)(site, write, state) !== "after"; }) ||
        declarationInitializers.some(function (initializer) {
            return (0, javascriptSemanticMutationInitializers_js_1.semanticEffectTiming)(site, initializer, state) !== "after";
        }));
};
var semanticNodeWithin = function (node, ancestor, state) {
    var current = node;
    while (current !== undefined) {
        if (current === ancestor)
            return true;
        current = state.parentsByNode.get(current);
    }
    return false;
};
/** Classify a call through an exact recovered factory-loader binding. */
var semanticFactoryRequireLoaderAt = function (node, state, bindingIds) {
    var callee = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node.callee).node;
    if (t.isIdentifier(callee))
        return (0, exports.semanticFactoryLoaderMemberAt)(node, state, bindingIds, null);
    if ((t.isMemberExpression(callee) || t.isOptionalMemberExpression(callee)) &&
        (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(callee.property, callee.computed) === "bind")
        return (0, exports.semanticFactoryLoaderMemberAt)(node, state, bindingIds, "bind");
    return undefined;
};
exports.semanticFactoryRequireLoaderAt = semanticFactoryRequireLoaderAt;
/** Classify an exact loader call by binding identity and expected member. */
var semanticFactoryLoaderMemberAt = function (node, state, bindingIds, member) {
    var callee = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node.callee).node;
    var loader;
    if (member === null) {
        if (t.isIdentifier(callee))
            loader = callee;
    }
    else if ((t.isMemberExpression(callee) || t.isOptionalMemberExpression(callee)) &&
        (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(callee.property, callee.computed) === member) {
        var root = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(callee.object).node;
        if (t.isIdentifier(root))
            loader = root;
    }
    if (loader === undefined)
        return undefined;
    var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, loader, loader.name);
    if (binding === undefined || !bindingIds.has(binding.bindingId))
        return undefined;
    return binding.initializers.length === 0 ? "factory-loader" : "unknown";
};
exports.semanticFactoryLoaderMemberAt = semanticFactoryLoaderMemberAt;
var isSemanticCreateRequireBinding = function (binding, state) {
    var _a, _b, _c;
    if (binding.initializers.length !== 1)
        return false;
    var initializer = (_a = (0, javascriptSemanticState_js_1.semanticStableInitializer)(binding, state)) === null || _a === void 0 ? void 0 : _a.node;
    if (!t.isCallExpression(initializer))
        return false;
    var callee = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(initializer.callee).node;
    if (t.isIdentifier(callee)) {
        var origins_1 = (_b = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, callee, callee.name)) === null || _b === void 0 ? void 0 : _b.directOrigins;
        if ((origins_1 === null || origins_1 === void 0 ? void 0 : origins_1.length) !== 1)
            return false;
        var origin_1 = origins_1[0];
        return ((origin_1 === null || origin_1 === void 0 ? void 0 : origin_1.importedPath.at(-1)) === "createRequire" &&
            ["module", "node:module"].includes(origin_1.specifier));
    }
    var chain = (0, exports.semanticMemberChain)(callee);
    if (chain === undefined || chain.members.at(-1) !== "createRequire")
        return false;
    if (!t.isNode(chain.root))
        return false;
    var root = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(chain.root).node;
    if (!t.isIdentifier(root))
        return false;
    var origins = (_c = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, root, root.name)) === null || _c === void 0 ? void 0 : _c.directOrigins;
    if ((origins === null || origins === void 0 ? void 0 : origins.length) !== 1)
        return false;
    var origin = origins[0];
    return ((origin === null || origin === void 0 ? void 0 : origin.importedPath.length) === 0 &&
        ["module", "node:module"].includes(origin.specifier));
};
/** The RHS call runs before its assignment replaces Node's wrapper loader. */
var isWrapperRequireInitializerCall = function (binding, node, state) {
    var _a;
    var scope = state.scopesById.get(binding.scopeId);
    if ((scope === null || scope === void 0 ? void 0 : scope.kind) !== "program" ||
        binding.kind !== "variable" ||
        binding.declarationKinds.size !== 1 ||
        !binding.declarationKinds.has("var") ||
        binding.initializers.length !== 1 ||
        ((_a = binding.initializers[0]) === null || _a === void 0 ? void 0 : _a.node) !== node)
        return false;
    var assignment = state.parentsByNode.get(node);
    if (!t.isAssignmentExpression(assignment) ||
        assignment.right !== node ||
        state.conditionallySkippedExpressions.has(node))
        return false;
    var statement = state.parentsByNode.get(assignment);
    if (!t.isExpressionStatement(statement))
        return false;
    if (state.parentsByNode.get(statement) !== state.program)
        return false;
    var target = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(assignment.left).node;
    return (t.isIdentifier(target, { name: "require" }) &&
        (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, target, target.name) === binding);
};
// Ambient indexing finishes before these derived facts are consumed. Keep only
// replacement sites, rather than rescanning unrelated global member writes.
var globalProcessReplacements = new WeakMap();
var moduleRequireWrites = new WeakMap();
var writesModuleRequire = function (state) {
    var cached = moduleRequireWrites.get(state);
    if (cached !== undefined)
        return cached;
    // Interop invocation resolution may ask for require provenance while this
    // index is being built. Publish a temporary empty result to break that cycle.
    moduleRequireWrites.set(state, []);
    var writes = [];
    var interop = (0, javascriptModuleInterop_js_1.createSemanticModuleInterop)(state);
    var isModuleObject = function (node, visited) {
        if (visited === void 0) { visited = new Set(); }
        var value = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
        if (!t.isIdentifier(value))
            return false;
        if (value.name === "module")
            return (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, value, "module") === undefined
                ? !(0, javascriptSemanticState_js_1.semanticResolutionBlocked)(state, value, "module")
                : (0, javascriptSemanticState_js_1.isUnmodifiedCommonJsWrapperBinding)(value, "module", state);
        var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, value, value.name);
        if (binding === undefined || visited.has(binding.bindingId))
            return false;
        var next = new Set(visited).add(binding.bindingId);
        return (binding.initializers.length > 0 &&
            binding.initializers.every(function (_a) {
                var init = _a.node;
                return isModuleObject(init, next);
            }));
    };
    (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(state.program, {
        enter: function (node) {
            var _a, _b, _c, _d;
            var target = t.isAssignmentExpression(node)
                ? node.left
                : t.isUpdateExpression(node) ||
                    t.isUnaryExpression(node, { operator: "delete" })
                    ? node.argument
                    : undefined;
            if (target !== undefined) {
                var members = [];
                var root = target;
                while (t.isMemberExpression(root) ||
                    t.isOptionalMemberExpression(root)) {
                    var key = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(root.property, root.computed);
                    if (key === null)
                        break;
                    members.unshift(key);
                    root = root.object;
                }
                if (members.length === 1 &&
                    members[0] === "require" &&
                    isModuleObject(root))
                    writes.push(node);
                else if (members.length === 0 &&
                    (t.isMemberExpression(target) ||
                        t.isOptionalMemberExpression(target)) &&
                    target.computed &&
                    (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(target.property, true) === null &&
                    isModuleObject(target.object))
                    // An unknown computed key may be "require"; retain uncertainty rather
                    // than treating this direct delegate write as a proven unrelated slot.
                    writes.push(node);
            }
            if (t.isCallExpression(node) || t.isOptionalCallExpression(node)) {
                var invocation = interop.intrinsicInvocation(node);
                var owner = ((_a = invocation === null || invocation === void 0 ? void 0 : invocation.path) === null || _a === void 0 ? void 0 : _a.length) === 3 ? invocation.path[1] : undefined;
                var method = (_b = invocation === null || invocation === void 0 ? void 0 : invocation.path) === null || _b === void 0 ? void 0 : _b.at(-1);
                var args = invocation === null || invocation === void 0 ? void 0 : invocation.arguments;
                if ((owner === "Object" || owner === "Reflect") &&
                    method === "defineProperty" &&
                    isModuleObject((_c = args === null || args === void 0 ? void 0 : args[0]) !== null && _c !== void 0 ? _c : t.nullLiteral())) {
                    var key = interop.staticString(args === null || args === void 0 ? void 0 : args[1]);
                    if (key === "require" || key === undefined)
                        writes.push(node);
                }
                else if (owner === "Object" &&
                    method === "defineProperties" &&
                    isModuleObject((_d = args === null || args === void 0 ? void 0 : args[0]) !== null && _d !== void 0 ? _d : t.nullLiteral())) {
                    var descriptors = args === null || args === void 0 ? void 0 : args[1];
                    if (!t.isObjectExpression(descriptors) ||
                        descriptors.properties.some(function (property) {
                            return t.isSpreadElement(property) ||
                                (t.isObjectProperty(property) &&
                                    (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed) ===
                                        "require");
                        }))
                        writes.push(node);
                }
                else if (owner === "Object" &&
                    method === "assign" &&
                    (args === null || args === void 0 ? void 0 : args.some(function (arg) { return isModuleObject(arg); }))) {
                    var target_1 = args === null || args === void 0 ? void 0 : args[0];
                    if (target_1 !== undefined && isModuleObject(target_1)) {
                        var sourceHasRequire = args === null || args === void 0 ? void 0 : args.slice(1).some(function (arg) {
                            return t.isObjectExpression(arg) &&
                                arg.properties.some(function (property) {
                                    return t.isObjectProperty(property) &&
                                        (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed) === "require";
                                });
                        });
                        if (sourceHasRequire ||
                            (args === null || args === void 0 ? void 0 : args.slice(1).some(function (arg) { return !t.isObjectExpression(arg); })))
                            writes.push(node);
                    }
                }
            }
        },
    });
    moduleRequireWrites.set(state, writes);
    return writes;
};
/** Whether the original global process object can still own effects at this source site. */
var semanticOriginalGlobalProcessAt = function (node, state) {
    var _a;
    var replacements = globalProcessReplacements.get(state);
    if (replacements === undefined) {
        replacements = __spreadArray(__spreadArray([], state.ambientWriteEffects
            .filter(function (_a) {
            var path = _a.path;
            return path.length <= 2 &&
                path.every(function (key, index) {
                    return (0, javascriptSemanticPropertyPaths_js_1.semanticPropertyPathKeyMatches)(key, ["global", "process"][index]);
                });
        })
            .map(function (_a) {
            var write = _a.node;
            return write;
        }), true), ((_a = state.ambientBindingWrites.get("process")) !== null && _a !== void 0 ? _a : []), true);
        globalProcessReplacements.set(state, replacements);
    }
    return !replacements.some(function (write) {
        return !(0, javascriptSemanticMutationInitializers_js_1.semanticTopLevelEffectFollowsCapture)(node, write, state.parentsByNode);
    });
};
exports.semanticOriginalGlobalProcessAt = semanticOriginalGlobalProcessAt;
/** Node's unbound process reference shares the cached process exports object. */
var semanticGlobalProcessOrigin = function (node, state) {
    return t.isIdentifier(node, { name: "process" }) &&
        (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node, "process") === undefined &&
        !(0, javascriptSemanticState_js_1.semanticResolutionBlocked)(state, node, "process") &&
        (0, exports.semanticOriginalGlobalProcessAt)(node, state)
        ? { specifier: "node:process", importedPath: [], resolutionMode: "require" }
        : undefined;
};
exports.semanticGlobalProcessOrigin = semanticGlobalProcessOrigin;
/** Resolve qualified global-object process references, preserving their selected path. */
var semanticGlobalProcessPathOrigin = function (node, state) {
    var members = [];
    var current = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
    while (t.isMemberExpression(current) ||
        t.isOptionalMemberExpression(current)) {
        var key = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(current.property, current.computed);
        if (key === null)
            return undefined;
        members.unshift(key);
        current = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(current.object).node;
    }
    if (!t.isIdentifier(current) ||
        !["globalThis", "global", "window", "self"].includes(current.name) ||
        (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, current, current.name) !== undefined ||
        (0, javascriptSemanticState_js_1.semanticResolutionBlocked)(state, current, current.name) ||
        members[0] !== "process" ||
        !(0, exports.semanticOriginalGlobalProcessAt)(node, state))
        return undefined;
    return {
        specifier: "node:process",
        importedPath: members.slice(1),
        resolutionMode: "require",
    };
};
exports.semanticGlobalProcessPathOrigin = semanticGlobalProcessPathOrigin;
/** Strip a static member chain, returning its root expression and member path. */
var semanticMemberChain = function (node) {
    var members = [];
    var current = node;
    while (current !== null && current !== undefined) {
        current = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(current).node;
        if (!t.isMemberExpression(current) &&
            !t.isOptionalMemberExpression(current))
            break;
        var member = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(current.property, current.computed);
        if (member === null || !t.isNode(current.object))
            return undefined;
        members.push(member);
        current = current.object;
    }
    return { root: current, members: members.reverse() };
};
exports.semanticMemberChain = semanticMemberChain;
/** Recover an unshadowed literal require origin and its exact member path. */
var semanticRequireOrigin = function (node, state) {
    var _a;
    var chain = (0, exports.semanticMemberChain)(node);
    var current = chain === null || chain === void 0 ? void 0 : chain.root;
    if (chain === undefined ||
        !t.isCallExpression(current) ||
        !t.isIdentifier(current.callee, { name: "require" }))
        return undefined;
    if (writesModuleRequire(state).some(function (write) {
        return !(0, javascriptSemanticMutationInitializers_js_1.semanticTopLevelEffectFollowsCapture)(current, write, state.parentsByNode);
    }))
        return undefined;
    var requireBinding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, current.callee, "require");
    if ((requireBinding !== undefined &&
        !(0, javascriptSemanticState_js_1.isUnmodifiedCommonJsWrapperBinding)(current.callee, "require", state) &&
        !isWrapperRequireInitializerCall(requireBinding, current, state)) ||
        (requireBinding === undefined &&
            (0, javascriptSemanticState_js_1.semanticResolutionBlocked)(state, current.callee, "require")) ||
        ((_a = state.ambientBindingWrites.get("require")) !== null && _a !== void 0 ? _a : []).some(function (write) {
            return !(0, javascriptSemanticMutationInitializers_js_1.semanticTopLevelEffectFollowsCapture)(current, write, state.parentsByNode);
        }))
        return undefined;
    var specifier = (0, javascriptStaticAnalysisHelpers_js_1.stringValue)(current.arguments[0]);
    return specifier === undefined
        ? undefined
        : {
            origin: {
                specifier: specifier,
                importedPath: chain.members,
                resolutionMode: "require",
            },
            call: current,
        };
};
exports.semanticRequireOrigin = semanticRequireOrigin;
/** Node's fs.promises export and fs/promises require share one object. */
var semanticRequireExportsIdentity = function (specifier, path) {
    var name = specifier.replace(/^node:/u, "");
    if (name === "fs/promises")
        return { specifier: name, path: path };
    return name === "fs" && path[0] === "promises" && path.length > 1
        ? { specifier: "fs/promises", path: path.slice(1) }
        : { specifier: name, path: path };
};
exports.semanticRequireExportsIdentity = semanticRequireExportsIdentity;
var MUTABLE_BUILTIN_DEFAULTS = new Set(__spreadArray(__spreadArray([], Object.keys(javascriptBuiltinResourceMethods_js_1.BUILTIN_RESOURCE_METHODS), true), [
    "http",
    "https",
    "child_process",
    "timers",
    "process",
], false));
/** Mutable default/object selections share CommonJS identity; namespace slots do not. */
var semanticMutableBuiltinOrigin = function (origin, selected) {
    if (selected === void 0) { selected = []; }
    var path = __spreadArray(__spreadArray([], origin.importedPath, true), selected, true);
    if (origin.resolutionMode === "require")
        return { specifier: origin.specifier, path: path };
    var specifier = origin.specifier.replace(/^node:/u, "");
    if (!MUTABLE_BUILTIN_DEFAULTS.has(specifier))
        return undefined;
    if (path[0] === "default")
        return { specifier: specifier, path: path.slice(1) };
    if (specifier === "process" && (path[0] === "env" || path[0] === "argv"))
        return { specifier: specifier, path: path };
    return specifier === "fs" && path[0] === "promises"
        ? { specifier: specifier, path: path }
        : undefined;
};
exports.semanticMutableBuiltinOrigin = semanticMutableBuiltinOrigin;
