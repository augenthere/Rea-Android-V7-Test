"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.collectJavaScriptSemanticCalls = void 0;
var t = require("@babel/types");
var javascriptSemanticProjection_js_1 = require("./javascriptSemanticProjection.js");
var javascriptSemanticCallableStack_js_1 = require("./javascriptSemanticCallableStack.js");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
var javascriptSemanticCallResolution_js_1 = require("./javascriptSemanticCallResolution.js");
var javascriptSemanticTraversal_js_1 = require("./javascriptSemanticTraversal.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
var javascriptSemanticDataEffectHelpers_js_1 = require("./javascriptSemanticDataEffectHelpers.js");
/** Recover direct-call and lexical-capture candidates from inert syntax. */
var collectJavaScriptSemanticCalls = function (program, state, callables) {
    var output = {
        callSites: [],
        argumentFlows: [],
        callReturnFlows: [],
        callResultFlows: [],
        closureCaptures: [],
        frontiers: [],
    };
    var callableById = new Map(callables.map(function (callable) { return [callable.callableId, callable]; }));
    var context = {
        state: state,
        callableById: callableById,
        output: output,
        bindingResolutionCache: new WeakMap(),
        parameterBindingCache: new Map(),
        ancestors: [],
    };
    var callableStack = (0, javascriptSemanticCallableStack_js_1.createSemanticCallableStack)(function (callableId) {
        return callableById.get(callableId);
    });
    (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(program, {
        enter: function (node, parent) {
            callableStack.enter(node, parent);
            var owner = enclosingFunction(callableStack.callables);
            collectCapture(node, parent, owner, context);
            collectDynamicProperty(node, owner, state, output);
            collectDynamicScope(node, owner, state, output);
            if (t.isCallExpression(node) ||
                t.isOptionalCallExpression(node) ||
                t.isNewExpression(node))
                collectCallSite(node, parent, owner, context);
            context.ancestors.push(node);
        },
        exit: function (node) {
            context.ancestors.pop();
            callableStack.exit(node);
        },
    });
    return {
        callSites: output.callSites,
        argumentFlows: output.argumentFlows,
        callReturnFlows: output.callReturnFlows,
        callResultFlows: output.callResultFlows,
        closureCaptures: output.closureCaptures,
        frontiers: output.frontiers,
    };
};
exports.collectJavaScriptSemanticCalls = collectJavaScriptSemanticCalls;
var collectCallSite = function (node, parent, owner, context) {
    var _a, _b;
    var state = context.state, callableById = context.callableById, output = context.output;
    var resolution = (0, javascriptSemanticCallResolution_js_1.resolveLocalCallables)({
        node: node.callee,
        state: state,
        callableById: callableById,
        seenInitializers: new Set(),
        bindingCache: context.bindingResolutionCache,
    });
    var callSiteId = semanticCallSiteId(node);
    var argumentsValue = retainedArguments(node.arguments);
    var site = {
        callSiteId: callSiteId,
        kind: t.isNewExpression(node) ? "construct" : "call",
        callerCallableId: (_a = owner === null || owner === void 0 ? void 0 : owner.callableId) !== null && _a !== void 0 ? _a : null,
        location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
        calleeLocation: (0, javascriptStaticAnalysisHelpers_js_1.range)(node.callee),
        resolution: resolution.callableIds.length === 1 && resolution.complete
            ? "exact"
            : resolution.callableIds.length > 0
                ? "ambiguous"
                : "unresolved",
        calleeCallableIds: resolution.callableIds,
        arguments: argumentsValue,
    };
    output.callSites.push(site);
    collectCallResultFlow(site, node, context);
    if (site.resolution !== "exact")
        addFrontier({
            kind: "dynamic-call",
            callableId: (_b = owner === null || owner === void 0 ? void 0 : owner.callableId) !== null && _b !== void 0 ? _b : null,
            location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node.callee),
            reason: resolution.reason,
        }, state, output);
    collectArgumentFlows(site, node, context);
    if (site.kind === "call")
        collectReturnFlows(site, callableById, state, output);
};
var collectCallResultFlow = function (site, node, context) {
    var _loop_1 = function (assigned) {
        var binding = context.state.bindingsById.get(assigned.bindingId);
        if (binding === undefined)
            return "continue";
        var identifierRange = (0, javascriptStaticAnalysisHelpers_js_1.range)(assigned.identifier);
        var definition = binding.definitions.find(function (_a) {
            var location = _a.location;
            return location.start.line === identifierRange.start.line &&
                location.start.column === identifierRange.start.column &&
                location.end.line === identifierRange.end.line &&
                location.end.column === identifierRange.end.column;
        });
        if (definition === undefined)
            return "continue";
        context.output.callResultFlows.push({
            callSiteId: site.callSiteId,
            bindingId: binding.bindingId,
            definitionLocation: definition.location,
        });
    };
    for (var _i = 0, _a = (0, javascriptSemanticDataEffectHelpers_js_1.assignedSemanticResultBindings)(node, context.ancestors, context.state).filter(function (_a) {
        var projectionPath = _a.projectionPath;
        return projectionPath.length === 0;
    }); _i < _a.length; _i++) {
        var assigned = _a[_i];
        _loop_1(assigned);
    }
};
var retainedArguments = function (nodes) {
    var retained = [];
    for (var _i = 0, _a = nodes.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], index = _b[0], node = _b[1];
        // Babel recovery can leave null slots; retain the other argument positions.
        if (node === null)
            continue;
        retained.push({
            index: index,
            location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
            spread: t.isSpreadElement(node),
        });
    }
    return retained;
};
var collectArgumentFlows = function (site, node, context) {
    var callableById = context.callableById, output = context.output;
    var retainedIndexes = new Set(site.arguments.map(function (_a) {
        var index = _a.index;
        return index;
    }));
    var positionIsExact = true;
    for (var _i = 0, _a = node.arguments.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], index = _b[0], argument = _b[1];
        if (t.isSpreadElement(argument)) {
            positionIsExact = false;
            continue;
        }
        if (!positionIsExact ||
            !retainedIndexes.has(index) ||
            !t.isExpression(argument))
            continue;
        for (var _c = 0, _d = site.calleeCallableIds; _c < _d.length; _c++) {
            var callableId = _d[_c];
            var callable = callableById.get(callableId);
            if (callable === undefined)
                continue;
            for (var _e = 0, _f = cachedParameterBindings(callable, index, context); _e < _f.length; _e++) {
                var parameter = _f[_e];
                var definition = parameter.definitions.find(function (_a) {
                    var kind = _a.kind;
                    return kind === "parameter";
                });
                if (definition === undefined)
                    continue;
                output.argumentFlows.push({
                    callSiteId: site.callSiteId,
                    argumentIndex: index,
                    argumentLocation: (0, javascriptStaticAnalysisHelpers_js_1.range)(argument),
                    callableId: callableId,
                    parameterBindingId: parameter.bindingId,
                    parameterLocation: definition.location,
                });
            }
        }
    }
};
var cachedParameterBindings = function (callable, index, context) {
    var key = "".concat(callable.callableId, ":").concat(String(index));
    var cached = context.parameterBindingCache.get(key);
    if (cached !== undefined)
        return cached;
    var bindings = (0, javascriptSemanticCallResolution_js_1.parameterBindings)(callable, index, context.state);
    context.parameterBindingCache.set(key, bindings);
    return bindings;
};
var collectReturnFlows = function (site, callableById, state, output) {
    for (var _i = 0, _a = site.calleeCallableIds; _i < _a.length; _i++) {
        var callableId = _a[_i];
        var callable = callableById.get(callableId);
        if (callable === undefined)
            continue;
        for (var _b = 0, _c = callable.returnSites; _b < _c.length; _b++) {
            var returnSite = _c[_b];
            output.callReturnFlows.push({
                callSiteId: site.callSiteId,
                callableId: callableId,
                returnSiteId: returnSite.returnSiteId,
                returnLocation: returnSite.location,
            });
        }
    }
};
var collectCapture = function (node, parent, owner, context) {
    var state = context.state, output = context.output;
    if (!t.isIdentifier(node) ||
        parent === null ||
        owner === undefined ||
        owner.bodyScopeId === null)
        return;
    if ((0, javascriptSemanticProjection_js_1.semanticReferenceRole)(node, parent) === null)
        return;
    var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node, node.name);
    if (binding === undefined ||
        bindingIsWithinCallable(binding, owner.bodyScopeId, state))
        return;
    output.closureCaptures.push({
        callableId: owner.callableId,
        bindingId: binding.bindingId,
        referenceLocation: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
    });
};
var collectDynamicProperty = function (node, owner, state, output) {
    var _a, _b;
    if ((t.isMemberExpression(node) || t.isOptionalMemberExpression(node)) &&
        (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(node.property, node.computed) === null)
        addFrontier({
            kind: "dynamic-property",
            callableId: (_a = owner === null || owner === void 0 ? void 0 : owner.callableId) !== null && _a !== void 0 ? _a : null,
            location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node.property),
            reason: "Computed member property is not a static string or number.",
        }, state, output);
    else if ((t.isObjectProperty(node) || t.isObjectMethod(node)) &&
        node.computed &&
        (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(node.key, true) === null)
        addFrontier({
            kind: "dynamic-property",
            callableId: (_b = owner === null || owner === void 0 ? void 0 : owner.callableId) !== null && _b !== void 0 ? _b : null,
            location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node.key),
            reason: "Computed object property is not a static string or number.",
        }, state, output);
};
/**
 * `with (o) { … }` and `eval("…")` decide at runtime which bindings exist, so
 * every name inside them is unresolvable statically. Recording the frontier
 * is what keeps the analyzer from presenting an empty or partial resolution as
 * an observed fact — silence here would read as "nothing to resolve".
 */
var collectDynamicScope = function (node, owner, state, output) {
    var _a;
    var reason = t.isWithStatement(node)
        ? "`with` introduces a runtime binding environment; names inside are not statically resolvable."
        : t.isCallExpression(node) && (0, javascriptSemanticState_js_1.isUnshadowedGlobal)(node.callee, state, "eval")
            ? "`eval` can declare bindings at runtime; names inside the evaluated source are not statically resolvable."
            : null;
    if (reason === null)
        return;
    addFrontier({
        kind: "dynamic-scope",
        callableId: (_a = owner === null || owner === void 0 ? void 0 : owner.callableId) !== null && _a !== void 0 ? _a : null,
        location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
        reason: reason,
    }, state, output);
};
var addFrontier = function (frontier, state, output) {
    output.frontiers.push(frontier);
};
var bindingIsWithinCallable = function (binding, bodyScopeId, state) {
    var scope = state.scopesById.get(binding.scopeId);
    while (scope !== undefined) {
        if (scope.scopeId === bodyScopeId)
            return true;
        scope =
            scope.parentScopeId === null
                ? undefined
                : state.scopesById.get(scope.parentScopeId);
    }
    return false;
};
var enclosingFunction = function (stack) {
    return stack.findLast(function (_a) {
        var kind = _a.kind;
        return kind !== "class";
    });
};
var semanticCallSiteId = function (node) {
    var _a, _b;
    // Join once so retained IDs do not keep a chain of intermediate strings.
    return [
        "call",
        t.isNewExpression(node) ? "construct" : "call",
        String((_a = node.start) !== null && _a !== void 0 ? _a : -1),
        String((_b = node.end) !== null && _b !== void 0 ? _b : -1),
    ].join(":");
};
