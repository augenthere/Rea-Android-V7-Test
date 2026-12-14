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
exports.flattenSemanticReturnValue = exports.resolveSemanticModuleCallables = exports.collectSemanticReturns = void 0;
var t = require("@babel/types");
var javascriptSemanticSlots_js_1 = require("./javascriptSemanticSlots.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var javascriptSemanticProjection_js_1 = require("./javascriptSemanticProjection.js");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
var javascriptSemanticValues_js_1 = require("./javascriptSemanticValues.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
var javascriptSemanticCoverage_js_1 = require("./javascriptSemanticCoverage.js");
var javascriptSemanticCallableResults_js_1 = require("./javascriptSemanticCallableResults.js");
var javascriptSemanticMutationInitializers_js_1 = require("./javascriptSemanticMutationInitializers.js");
/** Evaluate direct returns while excluding every nested callable. */
var collectSemanticReturns = function (state, parserPartial) {
    return state.callables.map(function (callable) {
        var node = state.callableNodesById.get(callable.callableId);
        if (node === undefined)
            return __assign(__assign({}, callable), { returnCoverage: {
                    status: "partial",
                    retainedCount: 0,
                    omittedCount: null,
                } });
        var expressions = directReturnExpressions(node);
        var sites = [];
        for (var _i = 0, expressions_1 = expressions; _i < expressions_1.length; _i++) {
            var expression = expressions_1[_i];
            sites.push({
                returnSiteId: semanticReturnSiteId(callable.callableId, expression.location),
                location: expression.location,
                identityReferenceLocation: expression.node !== null && t.isIdentifier(expression.node)
                    ? (0, javascriptStaticAnalysisHelpers_js_1.range)(expression.node)
                    : null,
                value: expression.node === null
                    ? { status: "unknown", reason: "Return has no value." }
                    : (0, javascriptSemanticValues_js_1.evaluateSemanticExpression)(expression.node, state),
            });
        }
        return __assign(__assign({}, callable), { returnSites: sites, returnCoverage: (0, javascriptSemanticCoverage_js_1.semanticReturnCoverage)(sites.length, parserPartial) });
    });
};
exports.collectSemanticReturns = collectSemanticReturns;
var semanticReturnSiteId = function (callableId, location) {
    return [
        callableId,
        "return",
        String(location.start.line),
        String(location.start.column),
        String(location.end.line),
        String(location.end.column),
    ].join(":");
};
/** Finalize exported bindings only when lexical resolution is unique and exact. */
var resolveSemanticModuleCallables = function (state, callables, bindings) {
    var callableIds = new Set(callables.map(function (_a) {
        var callableId = _a.callableId;
        return callableId;
    }));
    var provenanceByBinding = new Map(bindings.map(function (_a) {
        var bindingId = _a.bindingId, provenance = _a.provenance;
        return [bindingId, provenance];
    }));
    return state.moduleLinks.map(function (link) {
        var _a;
        if (link.kind === "type-import")
            return __assign(__assign({}, link), { callableId: null });
        // Named exports follow their lexical binding, including every assignment.
        // A declaration's ID or a callable's display name cannot prove that link.
        var captured = state.defaultExportExpressions.get(link);
        if (link.localName === null && captured === undefined)
            return link.callableId !== null && callableIds.has(link.callableId)
                ? link
                : __assign(__assign({}, link), { callableId: null });
        var binding = state.moduleLinkBindings.get(link);
        var resolved = captured !== undefined
            ? callableIdsForNode(captured, state, callableIds, new Set(), true)
            : binding === undefined
                ? []
                : callableIdsForBinding(binding, state, callableIds, new Set());
        var provenance = binding === undefined || link.specifier !== null
            ? undefined
            : provenanceByBinding.get(binding.bindingId);
        var resolutionMode = (provenance === null || provenance === void 0 ? void 0 : provenance.status) === "module"
            ? provenance.origins[0].resolutionMode
            : undefined;
        return __assign(__assign(__assign({}, link), (resolutionMode !== undefined ? { resolutionMode: resolutionMode } : {})), { callableId: resolved.length === 1 ? ((_a = resolved[0]) !== null && _a !== void 0 ? _a : null) : null });
    });
};
exports.resolveSemanticModuleCallables = resolveSemanticModuleCallables;
var directReturnExpressions = function (callable) {
    return (0, javascriptSemanticCallableResults_js_1.semanticCallableResultExpressions)(callable)
        .filter(function (_a) {
        var kind = _a.kind;
        return kind === "return";
    })
        .map(function (_a) {
        var node = _a.node, site = _a.site;
        return ({ node: node, location: (0, javascriptStaticAnalysisHelpers_js_1.range)(site) });
    });
};
var callableIdsForBinding = function (binding, state, admitted, seen, read) {
    // A single initializer does not prove an assignment executes or replace
    // the unknown incoming value of a parameter/catch binding.
    if (seen.has(binding.bindingId) ||
        (read === undefined && binding.initializers.length !== 1) ||
        binding.definitions.some(function (_a) {
            var kind = _a.kind;
            return (read === undefined && kind === "assignment") ||
                kind === "parameter" ||
                kind === "catch";
        }))
        return [];
    var selected = read === undefined
        ? binding
        : (0, javascriptSemanticMutationInitializers_js_1.semanticBindingAtRead)(binding, read, state.parentsByNode).binding;
    var initializer = selected.initializers[0];
    if (initializer === undefined ||
        selected.initializers.length !== 1 ||
        initializer.projection.length > 0 ||
        state.conditionallySkippedExpressions.has(initializer.node))
        return [];
    return callableIdsForNode(initializer.node, state, admitted, new Set(__spreadArray(__spreadArray([], seen, true), [binding.bindingId], false)), read !== undefined);
};
var callableIdsForNode = function (node, state, admitted, seen, snapshot) {
    if (snapshot === void 0) { snapshot = false; }
    var unwrapped = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
    if (unwrapped !== node)
        return callableIdsForNode(unwrapped, state, admitted, seen, snapshot);
    var direct = (0, javascriptSemanticProjection_js_1.semanticCallableIdForNode)(node);
    if (direct !== null && admitted.has(direct))
        return [direct];
    if (t.isIdentifier(node)) {
        var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node, node.name);
        return binding === undefined
            ? []
            : callableIdsForBinding(binding, state, admitted, seen, snapshot ? node : undefined);
    }
    return [];
};
/** Flatten a semantic value to bounded JSON-pointer leaves for graph projection. */
var flattenSemanticReturnValue = function (value) {
    var fields = [];
    var propertyCoverage = [];
    flattenValue(value, "", fields, propertyCoverage);
    fields.sort(function (left, right) { return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.path, right.path); });
    propertyCoverage.sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.path, right.path);
    });
    return { fields: fields, propertyCoverage: propertyCoverage };
};
exports.flattenSemanticReturnValue = flattenSemanticReturnValue;
var flattenValue = function (value, path, fields, coverage, presence) {
    if (presence === void 0) { presence = "present"; }
    if (presence !== "present") {
        fields.push({
            path: path,
            presence: presence,
            state: "unknown",
            value: null,
            reason: "reason" in value ? value.reason : "Property presence is uncertain.",
        });
        return;
    }
    if (value.status === "literal") {
        fields.push({
            path: path,
            presence: presence,
            state: "literal",
            value: value.value,
            reason: null,
        });
        return;
    }
    if (value.status === "union") {
        fields.push({
            path: path,
            presence: presence,
            state: "union",
            value: __spreadArray([], value.values, true),
            reason: null,
        });
        return;
    }
    if ("reason" in value) {
        fields.push({
            path: path,
            presence: presence,
            state: "unknown",
            value: null,
            reason: value.reason,
        });
        return;
    }
    var container = (0, javascriptSemanticSlots_js_1.semanticContainer)(value);
    coverage.push(__assign({ path: path }, container.coverage));
    for (var _i = 0, _a = container.slots; _i < _a.length; _i++) {
        var slot = _a[_i];
        flattenValue(slot.value, "".concat(path).concat((0, javascriptSemanticSlots_js_1.semanticPropertyPointer)([slot.name])), fields, coverage, slot.presence);
    }
};
