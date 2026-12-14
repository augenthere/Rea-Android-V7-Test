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
exports.collectJavaScriptSemanticPromises = void 0;
var t = require("@babel/types");
var javascriptSemanticProjection_js_1 = require("./javascriptSemanticProjection.js");
var javascriptSemanticCallableStack_js_1 = require("./javascriptSemanticCallableStack.js");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var javascriptSemanticTraversal_js_1 = require("./javascriptSemanticTraversal.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
var javascriptSemanticDataEffectHelpers_js_1 = require("./javascriptSemanticDataEffectHelpers.js");
/** Recover explicit Promise construction, chaining, aggregation, and ownership. */
var collectJavaScriptSemanticPromises = function (program, state, callables) {
    var candidates = collectCandidates(program, state, callables);
    var returnSiteIdFor = createReturnSiteLookup(callables);
    var candidateByNode = new WeakMap();
    for (var _i = 0, candidates_1 = candidates; _i < candidates_1.length; _i++) {
        var candidate = candidates_1[_i];
        candidateByNode.set(candidate.node, candidate);
    }
    return candidates.map(function (candidate) {
        var ownership = promiseOwnership(candidate, candidateByNode, state, returnSiteIdFor);
        var sources = promiseSources(candidate, candidateByNode, state);
        return __assign(__assign({ promiseId: candidate.promiseId, kind: candidate.kind, method: candidate.method, location: (0, javascriptStaticAnalysisHelpers_js_1.range)(candidate.node), ownerCallableId: candidate.ownerCallableId }, ownership), { sourcePromiseIds: __spreadArray([], new Set(sources.promiseIds), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints), sourceResolution: sources.status });
    });
};
exports.collectJavaScriptSemanticPromises = collectJavaScriptSemanticPromises;
var collectCandidates = function (program, state, callables) {
    var output = [];
    var admittedCallables = new Set(callables.map(function (_a) {
        var callableId = _a.callableId;
        return callableId;
    }));
    var callableStack = (0, javascriptSemanticCallableStack_js_1.createSemanticCallableIdStack)(admittedCallables);
    var ancestors = [];
    (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(program, {
        enter: function (node, parent) {
            var _a;
            callableStack.enter(node, parent);
            var details = promiseCandidateDetails(node, state);
            if (details !== null) {
                output.push(__assign(__assign({ node: node }, details), { promiseId: semanticPromiseId(details.kind, node), ownerCallableId: (_a = callableStack.callables.at(-1)) !== null && _a !== void 0 ? _a : null, ancestors: __spreadArray([], ancestors, true) }));
            }
            ancestors.push(node);
        },
        exit: function (node) {
            ancestors.pop();
            callableStack.exit(node);
        },
    });
    return output;
};
var promiseCandidateDetails = function (node, state) {
    if (t.isNewExpression(node) &&
        t.isIdentifier(node.callee, { name: "Promise" }) &&
        isUnshadowedGlobalPromise(node.callee, state))
        return { kind: "constructor", method: "new" };
    if (t.isCallExpression(node) || t.isOptionalCallExpression(node)) {
        var member = (0, javascriptSemanticDataEffectHelpers_js_1.dataEffectMemberCallee)(node);
        if (member === null)
            return null;
        var method = (0, javascriptAstValues_js_1.semanticStaticPropertyName)(member.property, member.computed);
        if (t.isIdentifier(member.object, { name: "Promise" }) &&
            isUnshadowedGlobalPromise(member.object, state)) {
            if (method === "all" || method === "allSettled")
                return { kind: "aggregate", method: method };
            if (method === "resolve" || method === "reject")
                return { kind: "static", method: method };
        }
        if (method === "then" || method === "catch" || method === "finally")
            return { kind: "chain", method: method };
    }
    if (t.isAwaitExpression(node) && !isPromiseProducer(node.argument, state))
        return { kind: "awaited-expression", method: "await" };
    return null;
};
var isUnshadowedGlobalPromise = function (node, state) {
    return (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node, "Promise") === undefined &&
        !(0, javascriptSemanticState_js_1.semanticResolutionBlocked)(state, node, "Promise");
};
var isPromiseProducer = function (node, state) {
    return promiseCandidateDetails((0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node, state) !==
        null;
};
var semanticPromiseId = function (kind, node) { var _a, _b; return "promise:".concat(kind, ":").concat(String((_a = node.start) !== null && _a !== void 0 ? _a : -1), ":").concat(String((_b = node.end) !== null && _b !== void 0 ? _b : -1)); };
var promiseOwnership = function (candidate, candidateByNode, state, returnSiteIdFor) {
    if (candidate.kind === "awaited-expression")
        return emptyOwnership("awaited");
    var context = {
        candidate: candidate,
        candidateByNode: candidateByNode,
        state: state,
        returnSiteIdFor: returnSiteIdFor,
    };
    for (var index = candidate.ancestors.length - 1; index >= 0; index -= 1) {
        var ancestor = candidate.ancestors[index];
        if (ancestor === undefined)
            continue;
        var ownership = ownershipAtAncestor(ancestor, context);
        if (ownership === "boundary")
            break;
        if (ownership !== null)
            return ownership;
    }
    return emptyOwnership("unknown");
};
var ownershipAtAncestor = function (ancestor, context) {
    var candidate = context.candidate, candidateByNode = context.candidateByNode, state = context.state, returnSiteIdFor = context.returnSiteIdFor;
    if (t.isAwaitExpression(ancestor))
        return (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(ancestor.argument).node === candidate.node
            ? emptyOwnership("awaited")
            : "boundary";
    var outer = candidateByNode.get(ancestor);
    if (outer !== undefined &&
        outer.ownerCallableId === candidate.ownerCallableId &&
        outerConsumesCandidate(outer, candidate))
        return outer.kind === "chain"
            ? emptyOwnership("chained")
            : emptyOwnership("aggregated");
    if (isUnmodeledCall(ancestor, outer))
        return "boundary";
    var assigned = assignedPromiseBinding(ancestor, candidate.node, state);
    if (assigned !== undefined)
        return {
            ownership: "assigned",
            ownerBindingId: assigned,
            returnSiteId: null,
        };
    if (t.isReturnStatement(ancestor)) {
        if (ancestor.argument == null ||
            (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(ancestor.argument).node !== candidate.node)
            return "boundary";
        return returnedPromiseOwnership(candidate.ownerCallableId, (0, javascriptStaticAnalysisHelpers_js_1.range)(ancestor), returnSiteIdFor);
    }
    if (t.isExpressionStatement(ancestor))
        return (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(ancestor.expression).node ===
            candidate.node
            ? emptyOwnership("detached")
            : "boundary";
    var callableId = (0, javascriptSemanticProjection_js_1.semanticCallableIdForNode)(ancestor);
    if (callableId === null || callableId !== candidate.ownerCallableId)
        return null;
    return t.isArrowFunctionExpression(ancestor) &&
        (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(ancestor.body).node === candidate.node
        ? returnedPromiseOwnership(candidate.ownerCallableId, (0, javascriptStaticAnalysisHelpers_js_1.range)(ancestor.body), returnSiteIdFor)
        : "boundary";
};
var isUnmodeledCall = function (node, candidate) {
    return candidate === undefined &&
        (t.isCallExpression(node) ||
            t.isOptionalCallExpression(node) ||
            t.isNewExpression(node));
};
var assignedPromiseBinding = function (ancestor, candidate, state) {
    if (!t.isVariableDeclarator(ancestor) && !t.isAssignmentExpression(ancestor))
        return undefined;
    var source = t.isVariableDeclarator(ancestor)
        ? ancestor.init
        : ancestor.right;
    if (source == null)
        return undefined;
    if ((0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(source).node !== candidate)
        return undefined;
    return (0, javascriptSemanticDataEffectHelpers_js_1.scalarAssignedResultBinding)((0, javascriptSemanticDataEffectHelpers_js_1.assignedSemanticResultBindings)(source, [ancestor], state));
};
var returnedPromiseOwnership = function (callableId, location, returnSiteIdFor) { return ({
    ownership: "returned",
    ownerBindingId: null,
    returnSiteId: returnSiteIdFor(callableId, location),
}); };
var outerConsumesCandidate = function (outer, candidate) {
    if (outer.kind === "chain" &&
        (t.isCallExpression(outer.node) || t.isOptionalCallExpression(outer.node))) {
        var member = (0, javascriptSemanticDataEffectHelpers_js_1.dataEffectMemberCallee)(outer.node);
        return (member !== null &&
            (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(member.object).node === candidate.node);
    }
    if (outer.kind === "aggregate" &&
        (t.isCallExpression(outer.node) || t.isOptionalCallExpression(outer.node))) {
        var input = outer.node.arguments[0];
        return (t.isArrayExpression(input) &&
            input.elements.some(function (element) {
                return element !== null &&
                    !t.isSpreadElement(element) &&
                    (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(element).node === candidate.node;
            }));
    }
    return false;
};
var emptyOwnership = function (ownership) { return ({
    ownership: ownership,
    ownerBindingId: null,
    returnSiteId: null,
}); };
var indexReturnSites = function (callable) {
    var output = new Map();
    for (var _i = 0, _a = callable.returnSites; _i < _a.length; _i++) {
        var site = _a[_i];
        var key = returnSiteKey(site.location);
        if (!output.has(key))
            output.set(key, site.returnSiteId);
    }
    return output;
};
var createReturnSiteLookup = function (callables) {
    var callablesById;
    var returnSiteIdsByCallable;
    return function (callableId, location) {
        var _a;
        if (callableId === null)
            return null;
        callablesById !== null && callablesById !== void 0 ? callablesById : (callablesById = indexCallablesById(callables));
        var callable = callablesById.get(callableId);
        if (callable === undefined)
            return null;
        returnSiteIdsByCallable !== null && returnSiteIdsByCallable !== void 0 ? returnSiteIdsByCallable : (returnSiteIdsByCallable = new Map());
        var returnSiteIds = returnSiteIdsByCallable.get(callableId);
        if (returnSiteIds === undefined) {
            returnSiteIds = indexReturnSites(callable);
            returnSiteIdsByCallable.set(callableId, returnSiteIds);
        }
        return (_a = returnSiteIds.get(returnSiteKey(location))) !== null && _a !== void 0 ? _a : null;
    };
};
var indexCallablesById = function (callables) {
    var output = new Map();
    for (var _i = 0, callables_1 = callables; _i < callables_1.length; _i++) {
        var callable = callables_1[_i];
        if (output.has(callable.callableId))
            continue;
        output.set(callable.callableId, callable);
    }
    return output;
};
var returnSiteKey = function (location) {
    return "".concat(location.start.line, ":").concat(location.start.column, ":").concat(location.end.line, ":").concat(location.end.column);
};
var promiseSources = function (candidate, candidateByNode, state) {
    if (candidate.kind === "chain") {
        var member = t.isCallExpression(candidate.node) ||
            t.isOptionalCallExpression(candidate.node)
            ? (0, javascriptSemanticDataEffectHelpers_js_1.dataEffectMemberCallee)(candidate.node)
            : null;
        return member === null
            ? unresolvedPromise()
            : resolvePromiseExpression(member.object, promiseResolutionContext(candidate, candidateByNode, state));
    }
    if (candidate.kind === "aggregate")
        return aggregateSources(candidate, candidateByNode, state);
    if (candidate.kind === "awaited-expression")
        return t.isAwaitExpression(candidate.node)
            ? resolvePromiseExpression(candidate.node.argument, promiseResolutionContext(candidate, candidateByNode, state))
            : unresolvedPromise();
    return { promiseIds: [], status: "complete" };
};
var aggregateSources = function (candidate, candidateByNode, state) {
    if (!t.isCallExpression(candidate.node) &&
        !t.isOptionalCallExpression(candidate.node))
        return unresolvedPromise();
    var input = candidate.node.arguments[0];
    if (!t.isArrayExpression(input))
        return unresolvedPromise();
    var resolutions = input.elements.map(function (element) {
        if (element === null)
            return completePromise();
        if (t.isSpreadElement(element))
            return unresolvedPromise();
        if (isObviouslyNonPromise(element))
            return completePromise();
        return resolvePromiseExpression(element, promiseResolutionContext(candidate, candidateByNode, state));
    });
    return combinePromiseResolutions(resolutions);
};
var resolvePromiseExpression = function (rawNode, context) {
    var current = context.current, candidateByNode = context.candidateByNode, state = context.state, seenBindings = context.seenBindings;
    var node = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(rawNode).node;
    var direct = candidateByNode.get(node);
    if (direct !== undefined && direct.promiseId !== current.promiseId)
        return { promiseIds: [direct.promiseId], status: "complete" };
    if (!t.isIdentifier(node))
        return unresolvedPromise();
    var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node, node.name);
    if (binding === undefined ||
        binding.mutable ||
        binding.initializers.length !== 1 ||
        seenBindings.has(binding.bindingId))
        return unresolvedPromise();
    var initializer = binding.initializers[0];
    if (initializer === undefined || initializer.projection.length > 0)
        return unresolvedPromise();
    var nestedSeen = new Set(seenBindings);
    nestedSeen.add(binding.bindingId);
    return resolvePromiseExpression(initializer.node, __assign(__assign({}, context), { seenBindings: nestedSeen }));
};
var promiseResolutionContext = function (current, candidateByNode, state) { return ({
    current: current,
    candidateByNode: candidateByNode,
    state: state,
    seenBindings: new Set(),
}); };
var combinePromiseResolutions = function (resolutions) { return ({
    promiseIds: resolutions.flatMap(function (_a) {
        var promiseIds = _a.promiseIds;
        return promiseIds;
    }),
    status: resolutions.some(function (_a) {
        var status = _a.status;
        return status === "unresolved";
    })
        ? resolutions.some(function (_a) {
            var status = _a.status;
            return status === "complete";
        })
            ? "partial"
            : "unresolved"
        : resolutions.some(function (_a) {
            var status = _a.status;
            return status === "partial";
        })
            ? "partial"
            : "complete",
}); };
var completePromise = function () { return ({
    promiseIds: [],
    status: "complete",
}); };
var unresolvedPromise = function () { return ({
    promiseIds: [],
    status: "unresolved",
}); };
var isObviouslyNonPromise = function (node) {
    return t.isLiteral(node) ||
        t.isObjectExpression(node) ||
        t.isFunction(node) ||
        t.isClassExpression(node);
};
