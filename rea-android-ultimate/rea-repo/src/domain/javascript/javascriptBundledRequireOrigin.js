"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.semanticBundledRequireOrigin = void 0;
var t = require("@babel/types");
var javascriptBootstrap_js_1 = require("./javascriptBootstrap.js");
var javascriptBootstrapIntegrity_js_1 = require("./javascriptBootstrapIntegrity.js");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptElectronMemberWrites_js_1 = require("./javascriptElectronMemberWrites.js");
var javascriptModuleInterop_js_1 = require("./javascriptModuleInterop.js");
var javascriptSemanticRequireOrigin_js_1 = require("./javascriptSemanticRequireOrigin.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
var javascriptSemanticTraversal_js_1 = require("./javascriptSemanticTraversal.js");
var proofs = new WeakMap();
/**
 * Recover a literal require reached through a proven Webpack bootstrap.
 *
 * Webpack emits externals as `{45840: e => { e.exports = require("electron") }}`
 * and consumers call the runtime loader, `n(45840)`, instead of `require`. The
 * origin is accepted only when the loader binding is the bootstrap's own loader
 * or a factory parameter that the bootstrap proves it passes the loader as, and
 * the keyed factory consists solely of that re-export.
 */
var semanticBundledRequireOrigin = function (node, state) {
    var _a, _b;
    var chain = (0, javascriptSemanticRequireOrigin_js_1.semanticMemberChain)(node);
    var current = chain === null || chain === void 0 ? void 0 : chain.root;
    if ((chain === null || chain === void 0 ? void 0 : chain.members.length) === 0 &&
        t.isCallExpression(current) &&
        t.isMemberExpression(current.callee) &&
        (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(current.callee.property, current.callee.computed) === "n" &&
        t.isIdentifier(current.callee.object) &&
        current.arguments.length === 1) {
        // Webpack's `n.n(module)` returns its default-export getter. For a
        // CommonJS external, invoking that getter yields the exact exports object;
        // bind its identity to the proven registry result while retaining the
        // nested loader call as the source of provenance.
        var nested = (0, exports.semanticBundledRequireOrigin)(current.arguments[0], state);
        var loaderBinding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, current.callee.object, current.callee.object.name);
        var proof = nested === undefined || loaderBinding === undefined
            ? undefined
            : bootstrapProofForLoaderCall(nested.call, loaderBinding.bindingId, state);
        var nestedCallee = nested === null || nested === void 0 ? void 0 : nested.call.callee;
        var loaderBindingId = loaderBinding === null || loaderBinding === void 0 ? void 0 : loaderBinding.bindingId;
        if (nested !== undefined &&
            nested.origin.importedPath.length === 0 &&
            t.isIdentifier(nestedCallee) &&
            loaderBindingId !== undefined &&
            loaderBindingId ===
                ((_a = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, nestedCallee, nestedCallee.name)) === null || _a === void 0 ? void 0 : _a.bindingId) &&
            (proof === null || proof === void 0 ? void 0 : proof.loaderBindingIds.has(loaderBindingId)) === true &&
            proof.interopGetterBindingIds.has(loaderBindingId))
            return nested;
    }
    if (chain === undefined ||
        !t.isCallExpression(current) ||
        !t.isIdentifier(current.callee) ||
        current.arguments.length !== 1)
        return undefined;
    var key = (0, javascriptStaticAnalysisHelpers_js_1.argumentValue)(current.arguments[0]);
    if (key === undefined)
        return undefined;
    var loader = current.callee;
    if ((0, javascriptSemanticState_js_1.semanticResolutionBlocked)(state, loader, loader.name))
        return undefined;
    var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, loader, loader.name);
    if (binding === undefined ||
        binding.definitions.length !== 1 ||
        ((_b = binding.definitions[0]) === null || _b === void 0 ? void 0 : _b.kind) === "assignment")
        return undefined;
    for (var ancestor = state.parentsByNode.get(current); ancestor !== undefined; ancestor = state.parentsByNode.get(ancestor)) {
        if (!t.isCallExpression(ancestor))
            continue;
        var proof = bootstrapExternals(ancestor, state);
        if (proof === null || !proof.loaderBindingIds.has(binding.bindingId))
            continue;
        var specifier = proof.externals.get(key);
        return typeof specifier === "string"
            ? {
                origin: {
                    specifier: specifier,
                    importedPath: chain.members,
                    resolutionMode: "require",
                },
                call: current,
            }
            : undefined;
    }
    return undefined;
};
exports.semanticBundledRequireOrigin = semanticBundledRequireOrigin;
/** Prove the source-local n.n getter and reject visible replacements. */
var canonicalWebpackInteropBindings = function (loaderBindingIds, bootstrapBody, state) {
    // The shared identity-write owner covers assignment, delete, destructuring,
    // and Object/Reflect mutators; any write that may select `n` counts.
    var writes = new Set();
    var interop = (0, javascriptModuleInterop_js_1.createSemanticModuleInterop)(state);
    (0, javascriptSemanticTraversal_js_1.completeSemanticSteps)((0, javascriptElectronMemberWrites_js_1.collectJavaScriptIdentityWritesSteps)(state.program, function (root, kind) {
        var _a, _b;
        var node = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(root).node;
        return kind === "member" &&
            t.isIdentifier(node) &&
            loaderBindingIds.has((_b = (_a = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node, node.name)) === null || _a === void 0 ? void 0 : _a.bindingId) !== null && _b !== void 0 ? _b : "")
            ? [["loader"]]
            : [];
    }, interop.intrinsicInvocation, interop.staticString, interop.isFreshObject, function (node, path) {
        if (path.length < 2 || path[1] === "n" || path[1] === null)
            writes.add(node);
    }));
    var proven = new Set();
    var write = writes[0];
    if (writes.size === 1 &&
        t.isAssignmentExpression(write) &&
        isInstalledBeforeEntryDispatch(write, bootstrapBody, loaderBindingIds, state) &&
        isCanonicalGetter(write, state))
        for (var _i = 0, loaderBindingIds_1 = loaderBindingIds; _i < loaderBindingIds_1.length; _i++) {
            var bindingId = loaderBindingIds_1[_i];
            proven.add(bindingId);
        }
    return proven;
};
var isCanonicalGetter = function (write, state) {
    if (!t.isArrowFunctionExpression(write.right) ||
        write.right.params.length !== 1 ||
        !t.isIdentifier(write.right.params[0]))
        return false;
    var parameter = write.right.params[0];
    var parameterBinding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, parameter, parameter.name);
    var body = write.right.body;
    return (parameterBinding !== undefined &&
        t.isConditionalExpression(body) &&
        t.isLogicalExpression(body.test, { operator: "&&" }) &&
        sameBinding(body.test.left, parameterBinding.bindingId, state) &&
        t.isMemberExpression(body.test.right) &&
        (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(body.test.right.property, body.test.right.computed) === "__esModule" &&
        sameBinding(body.test.right.object, parameterBinding.bindingId, state) &&
        getterReturnsDefault(body.consequent, parameterBinding.bindingId, state) &&
        getterReturnsModule(body.alternate, parameterBinding.bindingId, state));
};
var isInstalledBeforeEntryDispatch = function (write, body, loaderBindingIds, state) {
    var statement = state.parentsByNode.get(write);
    if (!t.isExpressionStatement(statement))
        return false;
    var writeIndex = body.body.indexOf(statement);
    if (writeIndex < 0)
        return false;
    var entryIndex = -1;
    var _loop_1 = function (index) {
        var topLevel = body.body[index];
        if (topLevel === undefined)
            return "continue";
        (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(topLevel, {
            enter: function (node, _parent, ancestors) {
                var _a, _b;
                if (entryIndex < 0 &&
                    t.isCallExpression(node) &&
                    t.isIdentifier(node.callee) &&
                    ancestors().every(function (ancestor) { return !t.isFunction(ancestor); }) &&
                    loaderBindingIds.has((_b = (_a = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node.callee, node.callee.name)) === null || _a === void 0 ? void 0 : _a.bindingId) !== null && _b !== void 0 ? _b : ""))
                    entryIndex = index;
            },
        });
        if (entryIndex >= 0)
            return "break";
    };
    for (var index = 0; index < body.body.length; index += 1) {
        var state_1 = _loop_1(index);
        if (state_1 === "break")
            break;
    }
    return entryIndex > writeIndex;
};
var bootstrapProofForLoaderCall = function (call, loaderBindingId, state) {
    for (var ancestor = state.parentsByNode.get(call); ancestor !== undefined; ancestor = state.parentsByNode.get(ancestor)) {
        if (!t.isCallExpression(ancestor))
            continue;
        var proof = bootstrapExternals(ancestor, state);
        if (proof === null || proof === void 0 ? void 0 : proof.loaderBindingIds.has(loaderBindingId))
            return proof;
    }
    return undefined;
};
var sameBinding = function (node, bindingId, state) {
    var _a;
    return t.isIdentifier(node) &&
        ((_a = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node, node.name)) === null || _a === void 0 ? void 0 : _a.bindingId) === bindingId;
};
var getterReturnsDefault = function (node, bindingId, state) {
    return t.isArrowFunctionExpression(node) &&
        node.params.length === 0 &&
        t.isMemberExpression(node.body) &&
        (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(node.body.property, node.body.computed) ===
            "default" &&
        sameBinding(node.body.object, bindingId, state);
};
var getterReturnsModule = function (node, bindingId, state) {
    return t.isArrowFunctionExpression(node) &&
        node.params.length === 0 &&
        sameBinding(node.body, bindingId, state);
};
var bootstrapExternals = function (call, state) {
    var byCall = proofs.get(state);
    if (byCall === undefined) {
        byCall = new WeakMap();
        proofs.set(state, byCall);
    }
    var cached = byCall.get(call);
    if (cached !== undefined)
        return cached;
    var proof = proveBootstrapExternals(call, state);
    byCall.set(call, proof);
    return proof;
};
var proveBootstrapExternals = function (call, state) {
    var _a;
    var bootstrap = (0, javascriptBootstrap_js_1.javascriptBootstrapAt)(call, state);
    // A replaced loader no longer dispatches the declared table.
    if (bootstrap === undefined ||
        !singleDefinition(state, bootstrap.loaderBindingId, "function"))
        return null;
    var loaderBindingIds = new Set([bootstrap.loaderBindingId]);
    var factories = bootstrap.table.properties.flatMap(function (property) {
        var factory = (0, javascriptStaticAnalysisHelpers_js_1.moduleFactory)(property);
        return factory === undefined ? [] : [{ property: property, factory: factory }];
    });
    for (var _i = 0, factories_1 = factories; _i < factories_1.length; _i++) {
        var factory = factories_1[_i].factory;
        // The bootstrap proves `table[key](module, module.exports, loader)`.
        var loaderParameter = factory.params[2];
        var bindingId = t.isIdentifier(loaderParameter)
            ? (_a = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, loaderParameter, loaderParameter.name)) === null || _a === void 0 ? void 0 : _a.bindingId
            : undefined;
        if (bindingId !== undefined &&
            singleDefinition(state, bindingId, "parameter"))
            loaderBindingIds.add(bindingId);
    }
    var integrity = (0, javascriptBootstrapIntegrity_js_1.proveJavaScriptBootstrapIntegrity)(call, bootstrap, loaderBindingIds, state);
    if (integrity === undefined)
        return null;
    var externals = new Map();
    for (var _b = 0, factories_2 = factories; _b < factories_2.length; _b++) {
        var _c = factories_2[_b], property = _c.property, factory = _c.factory;
        var key = (0, javascriptStaticAnalysisHelpers_js_1.modulePropertyName)(property);
        var specifier = integrity.replacedKeys.has(key)
            ? undefined
            : externalSpecifier(factory, state);
        if (externals.has(key))
            externals.set(key, null);
        else
            externals.set(key, specifier !== null && specifier !== void 0 ? specifier : null);
    }
    return {
        loaderBindingIds: loaderBindingIds,
        interopGetterBindingIds: canonicalWebpackInteropBindings(loaderBindingIds, bootstrap.body, state),
        externals: externals,
    };
};
/**
 * Accept only `module.exports = require("specifier")` as the whole body of an
 * ordinary factory; generator, async and accessor factories do not run it.
 */
var externalSpecifier = function (factory, state) {
    var _a;
    var moduleParameter = factory.params[0];
    var names = factory.params.map(function (parameter) {
        return t.isIdentifier(parameter) ? parameter.name : null;
    });
    if (!t.isIdentifier(moduleParameter) ||
        // A duplicated name binds the later argument, not the module object.
        new Set(names).size !== names.length ||
        factory.generator ||
        factory.async ||
        (t.isObjectMethod(factory) && factory.kind !== "method"))
        return undefined;
    var expression;
    if (t.isBlockStatement(factory.body)) {
        var statement = factory.body.body[0];
        if (factory.body.body.length !== 1 || !t.isExpressionStatement(statement))
            return undefined;
        expression = statement.expression;
    }
    else
        expression = factory.body;
    if (!t.isAssignmentExpression(expression, { operator: "=" }) ||
        !t.isMemberExpression(expression.left) ||
        !t.isIdentifier(expression.left.object) ||
        (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(expression.left.property, expression.left.computed) !== "exports")
        return undefined;
    var moduleBinding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, moduleParameter, moduleParameter.name);
    var target = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, expression.left.object, expression.left.object.name);
    if (moduleBinding === undefined ||
        (target === null || target === void 0 ? void 0 : target.bindingId) !== moduleBinding.bindingId)
        return undefined;
    var required = (_a = (0, javascriptSemanticRequireOrigin_js_1.semanticRequireOrigin)(expression.right, state)) === null || _a === void 0 ? void 0 : _a.origin;
    return required !== undefined && required.importedPath.length === 0
        ? required.specifier
        : undefined;
};
var singleDefinition = function (state, bindingId, kind) {
    var _a, _b;
    var definitions = (_a = state.bindingsById.get(bindingId)) === null || _a === void 0 ? void 0 : _a.definitions;
    return (definitions === null || definitions === void 0 ? void 0 : definitions.length) === 1 && ((_b = definitions[0]) === null || _b === void 0 ? void 0 : _b.kind) === kind;
};
