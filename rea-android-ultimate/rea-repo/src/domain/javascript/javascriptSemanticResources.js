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
exports.collectJavaScriptSemanticResources = void 0;
var t = require("@babel/types");
var javascriptBuiltinResourceMethods_js_1 = require("./javascriptBuiltinResourceMethods.js");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptSemanticAmbientWrites_js_1 = require("./javascriptSemanticAmbientWrites.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
var javascriptSemanticDataEffectHelpers_js_1 = require("./javascriptSemanticDataEffectHelpers.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
var RELEASE_METHODS = ["close", "destroy", "end"];
/** Recover built-in filesystem/network acquisition and local release handles. */
var collectJavaScriptSemanticResources = function (program, state, callables) {
    var context = {
        state: state,
        callableIds: new Set(callables.map(function (_a) {
            var callableId = _a.callableId;
            return callableId;
        })),
        callableStack: [],
        ancestors: [],
    };
    var acquisitions = collectAcquisitions(program, context);
    return __spreadArray(__spreadArray([], acquisitions.map(immutableAcquisition), true), collectReleases(program, context, acquisitions), true);
};
exports.collectJavaScriptSemanticResources = collectJavaScriptSemanticResources;
var collectAcquisitions = function (program, context) {
    var output = [];
    (0, javascriptSemanticDataEffectHelpers_js_1.traverseDataEffects)(program, context, function (node) {
        var _a;
        if (!t.isCallExpression(node) && !t.isOptionalCallExpression(node))
            return;
        var method = acquisitionMethod(node.callee, context.state);
        if (method === null)
            return;
        output.push({
            node: node,
            method: method,
            ownerCallableId: (_a = context.callableStack.at(-1)) !== null && _a !== void 0 ? _a : null,
            resultBindingId: (0, javascriptSemanticDataEffectHelpers_js_1.outerDataEffectBinding)(node, context),
        });
    });
    return output;
};
var collectReleases = function (program, context, acquisitions) {
    var _a;
    var byBinding = new Map();
    for (var _i = 0, acquisitions_1 = acquisitions; _i < acquisitions_1.length; _i++) {
        var acquisition = acquisitions_1[_i];
        if (acquisition.resultBindingId === null)
            continue;
        var existing = (_a = byBinding.get(acquisition.resultBindingId)) !== null && _a !== void 0 ? _a : [];
        existing.push(acquisition);
        byBinding.set(acquisition.resultBindingId, existing);
    }
    var output = [];
    (0, javascriptSemanticDataEffectHelpers_js_1.traverseDataEffects)(program, context, function (node) {
        var _a, _b, _c, _d;
        if (!t.isCallExpression(node) && !t.isOptionalCallExpression(node))
            return;
        var member = (0, javascriptSemanticDataEffectHelpers_js_1.dataEffectMemberCallee)(node);
        if (member === null || !t.isIdentifier(member.object))
            return;
        var method = RELEASE_METHODS.find(function (candidate) {
            return candidate ===
                (0, javascriptAstValues_js_1.semanticStaticPropertyName)(member.property, member.computed);
        });
        if (method === undefined)
            return;
        var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(context.state, member.object, member.object.name);
        var linked = binding === undefined ? [] : ((_a = byBinding.get(binding.bindingId)) !== null && _a !== void 0 ? _a : []);
        if (binding === undefined || linked.length === 0)
            return;
        output.push({
            resourceId: "resource:release:".concat(String((_b = node.start) !== null && _b !== void 0 ? _b : -1), ":").concat(String((_c = node.end) !== null && _c !== void 0 ? _c : -1)),
            kind: "release",
            method: method,
            location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
            ownerCallableId: (_d = context.callableStack.at(-1)) !== null && _d !== void 0 ? _d : null,
            resultBindingId: binding.bindingId,
            linkedResourceIds: linked.map(resourceCandidateId).sort(),
            resolution: linked.length === 1 &&
                holdsOnlyAcquisitions(binding, linked, context.state)
                ? "complete"
                : "partial",
        });
    });
    return output;
};
/**
 * A lexical handle identifies its acquisition only while every value written
 * to the binding is that acquisition itself. Any replacement, even a
 * conditional or later one, leaves the released resource a candidate. A
 * nullish placeholder, as in `let h = null; try { h = open() } finally {
 * h?.close() }`, releases nothing else: the call is skipped or throws.
 */
var holdsOnlyAcquisitions = function (binding, linked, state) {
    return __spreadArray(__spreadArray([], binding.initializers, true), binding.referenceInitializers, true).every(function (_a) {
        var node = _a.node, projection = _a.projection;
        if (projection.length > 0)
            return false;
        var value = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
        if (t.isAwaitExpression(value))
            value = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(value.argument).node;
        return (isNullishPlaceholder(value, state) ||
            linked.some(function (acquisition) { return acquisition.node === value; }));
    });
};
var isNullishPlaceholder = function (value, state) {
    return t.isNullLiteral(value) ||
        t.isUnaryExpression(value, { operator: "void" }) ||
        (0, javascriptSemanticAmbientWrites_js_1.isUnmodifiedGlobalReference)(value, state, "undefined");
};
var immutableAcquisition = function (candidate) { return ({
    resourceId: resourceCandidateId(candidate),
    kind: "acquire",
    method: candidate.method,
    location: (0, javascriptStaticAnalysisHelpers_js_1.range)(candidate.node),
    ownerCallableId: candidate.ownerCallableId,
    resultBindingId: candidate.resultBindingId,
    linkedResourceIds: [],
    resolution: "complete",
}); };
var acquisitionMethod = function (callee, state) {
    for (var _i = 0, BUILTIN_RESOURCE_SPECIFIERS_1 = javascriptBuiltinResourceMethods_js_1.BUILTIN_RESOURCE_SPECIFIERS; _i < BUILTIN_RESOURCE_SPECIFIERS_1.length; _i++) {
        var specifier = BUILTIN_RESOURCE_SPECIFIERS_1[_i];
        var method = (0, javascriptSemanticDataEffectHelpers_js_1.builtinDataEffectMethod)(callee, state, [specifier]);
        if (method !== null &&
            javascriptBuiltinResourceMethods_js_1.BUILTIN_RESOURCE_METHODS[specifier].includes(method))
            return method;
    }
    return null;
};
var resourceCandidateId = function (candidate) { var _a, _b; return "resource:acquire:".concat(String((_a = candidate.node.start) !== null && _a !== void 0 ? _a : -1), ":").concat(String((_b = candidate.node.end) !== null && _b !== void 0 ? _b : -1)); };
