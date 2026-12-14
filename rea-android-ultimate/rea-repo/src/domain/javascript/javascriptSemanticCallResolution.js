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
exports.parameterBindings = exports.resolveLocalCallables = void 0;
var t = require("@babel/types");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var javascriptSemanticProjection_js_1 = require("./javascriptSemanticProjection.js");
var javascriptSemanticMutationInitializers_js_1 = require("./javascriptSemanticMutationInitializers.js");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
/** Resolve local callable candidates without following dynamic properties. */
var resolveLocalCallables = function (input) {
    return resolveCallables(input.node, {
        state: input.state,
        callableById: input.callableById,
        seenInitializers: input.seenInitializers,
        bindingCache: input.bindingCache,
    });
};
exports.resolveLocalCallables = resolveLocalCallables;
var resolveCallables = function (node, context) {
    // `unwrapJavaScriptExpression` strips all transparent layers iteratively,
    // so a single recursion step suffices (no per-layer stack growth).
    var unwrapped = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
    if (unwrapped !== node)
        return resolveCallables(unwrapped, context);
    var direct = (0, javascriptSemanticProjection_js_1.semanticCallableIdForNode)(node);
    if (direct !== null && context.callableById.has(direct))
        return {
            callableIds: [direct],
            complete: true,
            reason: "Direct local callable.",
        };
    if (t.isIdentifier(node))
        return resolveIdentifier(node, context);
    if (t.isConditionalExpression(node) || t.isLogicalExpression(node))
        return resolveAlternatives(t.isConditionalExpression(node) ? node.consequent : node.left, t.isConditionalExpression(node) ? node.alternate : node.right, context);
    return {
        callableIds: [],
        complete: false,
        reason: "Unsupported ".concat(node.type, " call target."),
    };
};
var resolveIdentifier = function (node, context) {
    var cached = context.bindingCache.get(node);
    if (cached !== undefined)
        return cached;
    var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(context.state, node, node.name);
    if (binding === undefined)
        return {
            callableIds: [],
            complete: false,
            reason: "Unresolved call target ".concat(node.name, "."),
        };
    var read = (0, javascriptSemanticMutationInitializers_js_1.semanticBindingAtRead)(binding, node, context.state.parentsByNode);
    var candidates = resolveBindingCallables(read.binding, context);
    // Knowing every local candidate does not prove that any write replaced the
    // incoming value, or that a write in another activation precedes this read.
    var covered = read.hasDefiniteInitializer ||
        (0, javascriptSemanticState_js_1.semanticStableInitializer)(binding, context.state) !== undefined;
    var resolution = candidates.complete && !covered
        ? __assign(__assign({}, candidates), { complete: false, reason: "Call target ".concat(binding.name, " may retain an incoming value or an unordered assignment.") }) : candidates;
    // Key by the immutable read, not binding identity: before/after snapshots
    // differ. Cache cycle-independent partial results too, keeping alias
    // diamonds linear even when their shared leaf has an unknown incoming value.
    if (!resolution.cycleDependent)
        context.bindingCache.set(node, resolution);
    return resolution;
};
var resolveAlternatives = function (left, right, context) {
    var candidates = [left, right].map(function (candidate) {
        return resolveCallables(candidate, context);
    });
    return __assign({ callableIds: uniqueCallableIds(candidates.flatMap(function (_a) {
            var callableIds = _a.callableIds;
            return callableIds;
        })), complete: candidates.every(function (_a) {
            var complete = _a.complete;
            return complete;
        }), reason: "Conditional or logical call target has multiple candidates." }, (candidates.some(function (candidate) { return candidate.cycleDependent; })
        ? { cycleDependent: true }
        : {}));
};
var resolveBindingCallables = function (binding, context) {
    if (binding.initializers.length === 0)
        return missingBindingInitializer(binding);
    var candidates = binding.initializers.map(function (initializer) {
        if (context.seenInitializers.has(initializer))
            return {
                callableIds: [],
                complete: false,
                cycleDependent: true,
                reason: "Call target initializer cycle at ".concat(binding.name, "."),
            };
        return initializer.projection.length === 0
            ? resolveCallables(initializer.node, __assign(__assign({}, context), { seenInitializers: new Set(__spreadArray(__spreadArray([], context.seenInitializers, true), [
                    initializer,
                ], false)) }))
            : {
                callableIds: [],
                complete: false,
                reason: "Projected call target ".concat(binding.name, " is unresolved."),
            };
    });
    var callableIds = uniqueCallableIds(candidates.flatMap(function (candidate) { return candidate.callableIds; }));
    var resolution = __assign({ callableIds: callableIds, complete: candidates.every(function (_a) {
            var complete = _a.complete;
            return complete;
        }), reason: callableIds.length === 1 && candidates.every(function (_a) {
            var complete = _a.complete;
            return complete;
        })
            ? "Unique local callable target."
            : "Call target ".concat(binding.name, " has ambiguous or unsupported assignments.") }, (candidates.some(function (candidate) { return candidate.cycleDependent; })
        ? { cycleDependent: true }
        : {}));
    return resolution;
};
var missingBindingInitializer = function (binding) { return ({
    callableIds: [],
    complete: false,
    reason: binding.kind === "import"
        ? "Call target ".concat(binding.name, " is imported from outside this source.")
        : "Call target ".concat(binding.name, " has no local initializer."),
}); };
/** Find all bindings introduced by one positional parameter pattern. */
var parameterBindings = function (callable, index, state) {
    if (callable.bodyScopeId === null)
        return [];
    var scope = state.scopesById.get(callable.bodyScopeId);
    if (scope === undefined)
        return [];
    return __spreadArray([], scope.bindings.values(), true).filter(function (binding) {
        return binding.kind === "parameter" &&
            binding.definitions.some(function (_a) {
                var kind = _a.kind, location = _a.location;
                return kind === "parameter" &&
                    parameterAcceptsArgument(callable, location, index, state);
            });
    })
        .sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.bindingId, right.bindingId);
    });
};
exports.parameterBindings = parameterBindings;
var parameterAcceptsArgument = function (callable, location, argumentIndex, state) {
    var node = state.callableNodesById.get(callable.callableId);
    if (!t.isFunction(node))
        return false;
    var parameters = (0, javascriptAstValues_js_1.runtimeFunctionParameters)(node);
    var parameterIndex = parameters.findIndex(function (parameter) {
        return rangeContains((0, javascriptStaticAnalysisHelpers_js_1.range)(parameter), location);
    });
    if (parameterIndex === argumentIndex)
        return true;
    return (parameterIndex >= 0 &&
        parameterIndex < argumentIndex &&
        t.isRestElement(parameters[parameterIndex]));
};
var rangeContains = function (outer, inner) {
    return (outer.start.line < inner.start.line ||
        (outer.start.line === inner.start.line &&
            outer.start.column <= inner.start.column)) &&
        (outer.end.line > inner.end.line ||
            (outer.end.line === inner.end.line &&
                outer.end.column >= inner.end.column));
};
var uniqueCallableIds = function (values) {
    return __spreadArray([], new Set(values), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
};
