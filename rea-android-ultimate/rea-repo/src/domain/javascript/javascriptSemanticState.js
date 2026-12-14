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
exports.commonJsWrapperBindingDeclaration = exports.isUnmodifiedCommonJsWrapperBinding = exports.isUnshadowedGlobal = exports.semanticVariableScope = exports.resolveSemanticBindingFromScope = exports.semanticBindingLookupAt = exports.semanticBindingLookupFromScope = exports.semanticResolutionBlocked = exports.resolveSemanticBindingState = exports.semanticBindingId = exports.semanticScopeId = exports.currentSemanticScope = exports.semanticStableInitializer = exports.recordSemanticValueLimit = void 0;
var t = require("@babel/types");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
/** Record one producer outcome without traversing or retaining its value graph. */
var recordSemanticValueLimit = function (state, value) {
    if (value.status === "unknown" && value.resourceLimit !== undefined)
        state.valueResourceLimits.add(value.resourceLimit);
};
exports.recordSemanticValueLimit = recordSemanticValueLimit;
/**
 * Return one unconditional source initializer for a declared lexical binding.
 * Repeated variable declarations without another initializer do not write it.
 * This establishes a stable source fact only; it does not prove immutability or
 * that the declaration has executed at a particular program point.
 */
var semanticStableInitializer = function (binding, state) {
    var _a, _b;
    var initializer = ((_a = binding === null || binding === void 0 ? void 0 : binding.initializers) !== null && _a !== void 0 ? _a : [])[0];
    var definition = ((_b = binding === null || binding === void 0 ? void 0 : binding.definitions) !== null && _b !== void 0 ? _b : [])[0];
    return binding !== undefined &&
        (((definition === null || definition === void 0 ? void 0 : definition.kind) === "variable" &&
            binding.definitions.every(function (_a) {
                var kind = _a.kind;
                return kind === "variable";
            })) ||
            (binding.definitions.length === 1 &&
                ((definition === null || definition === void 0 ? void 0 : definition.kind) === "function" || (definition === null || definition === void 0 ? void 0 : definition.kind) === "class"))) &&
        binding.initializers.length === 1 &&
        initializer !== undefined &&
        !state.conditionallySkippedExpressions.has(initializer.node)
        ? initializer
        : undefined;
};
exports.semanticStableInitializer = semanticStableInitializer;
/** Return the active scope from a non-empty construction stack. */
var currentSemanticScope = function (stack) {
    var scope = stack.at(-1);
    if (scope === undefined)
        throw new TypeError("Missing semantic scope");
    return scope;
};
exports.currentSemanticScope = currentSemanticScope;
/** Create a stable source-position identity for one lexical scope. */
var semanticScopeId = function (kind, node) { var _a, _b; return "scope:".concat(kind, ":").concat(String((_a = node.start) !== null && _a !== void 0 ? _a : -1), ":").concat(String((_b = node.end) !== null && _b !== void 0 ? _b : -1)); };
exports.semanticScopeId = semanticScopeId;
/** Create the canonical identity used by one binding in a lexical scope. */
var semanticBindingId = function (scopeId, name) {
    return "".concat(scopeId, ":binding:").concat(encodeURIComponent(name));
};
exports.semanticBindingId = semanticBindingId;
/** Resolve one lexical name from the scope containing a node. */
var resolveSemanticBindingState = function (state, node, name) {
    var lookup = (0, exports.semanticBindingLookupAt)(state, node, name);
    return lookup.kind === "binding" ? lookup.binding : undefined;
};
exports.resolveSemanticBindingState = resolveSemanticBindingState;
/** Report whether an omitted or dynamic binding blocks a trustworthy miss. */
var semanticResolutionBlocked = function (state, node, name) {
    var lookup = (0, exports.semanticBindingLookupAt)(state, node, name);
    return lookup.kind !== "binding" && lookup.kind !== "ambient";
};
exports.semanticResolutionBlocked = semanticResolutionBlocked;
var semanticScopeForNode = function (state, node) {
    var candidate = node;
    while (candidate !== undefined) {
        var scope = state.scopeByNode.get(candidate);
        if (scope !== undefined) {
            // Repeated references in a deep expression share this ancestry. Cache
            // the traversed path without eagerly indexing nodes never resolved.
            var descendant = node;
            while (descendant !== undefined && descendant !== candidate) {
                state.scopeByNode.set(descendant, scope);
                descendant = state.parentsByNode.get(descendant);
            }
            return scope;
        }
        candidate = state.parentsByNode.get(candidate);
    }
    return undefined;
};
/** Retain both a dynamic lookup's uncertainty and its possible outer write owner. */
var semanticBindingLookupFromScope = function (scope, name, state) {
    var uncertain = false;
    while (scope !== undefined) {
        var binding = scope.bindings.get(name);
        if (binding !== undefined)
            return { kind: uncertain ? "uncertain-binding" : "binding", binding: binding };
        if (!scope.bindingsComplete) {
            if (scope.dynamicWithStatement === undefined)
                return { kind: "unknown" };
            var lookup = semanticWithRequireLookup(state, scope.dynamicWithStatement, name);
            if (lookup === "captures")
                return { kind: "captured" };
            if (lookup === "unknown")
                uncertain = true;
        }
        scope =
            scope.parentScopeId === null
                ? undefined
                : state.scopesById.get(scope.parentScopeId);
    }
    return { kind: uncertain ? "uncertain-ambient" : "ambient" };
};
exports.semanticBindingLookupFromScope = semanticBindingLookupFromScope;
/** Return certain and possible binding ownership without discarding uncertainty. */
var semanticBindingLookupAt = function (state, node, name) {
    return (0, exports.semanticBindingLookupFromScope)(semanticScopeForNode(state, node), name, state);
};
exports.semanticBindingLookupAt = semanticBindingLookupAt;
/** Resolve a certain lexical binding from an explicitly selected scope. */
var resolveSemanticBindingFromScope = function (scope, name, state) {
    var lookup = (0, exports.semanticBindingLookupFromScope)(scope, name, state);
    return lookup.kind === "binding" ? lookup.binding : undefined;
};
exports.resolveSemanticBindingFromScope = resolveSemanticBindingFromScope;
var semanticUnscopablesKey = Symbol("semantic-unscopables-key");
/** Classify only source-visible own `require` entries in a literal with object. */
var semanticWithRequireLookup = function (state, statement, name) {
    if (name !== "require")
        return "unknown";
    var object = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(statement.object).node;
    if (!t.isObjectExpression(object))
        return "unknown";
    var ownRequire = false;
    var hasUnknownOwnProperties = false;
    var prototypeIsNull = false;
    var unknownPrototype = false;
    for (var _i = 0, _a = object.properties; _i < _a.length; _i++) {
        var property = _a[_i];
        if (t.isSpreadElement(property)) {
            hasUnknownOwnProperties = true;
            continue;
        }
        var key = semanticWithPropertyName(property.key, property.computed, state);
        if (key === "require")
            ownRequire = true;
        else if (key === "__proto__" &&
            t.isObjectProperty(property) &&
            !property.computed &&
            !property.shorthand) {
            var prototype = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(property.value).node;
            if (t.isNullLiteral(prototype))
                prototypeIsNull = true;
            else
                unknownPrototype = true;
        }
        else if (key === null && property.computed) {
            hasUnknownOwnProperties = true;
        }
    }
    if (ownRequire) {
        var unscopablesValue = finalSemanticWithSymbolProperty(object, state);
        if (unscopablesValue === "unknown")
            return "unknown";
        if (unscopablesValue === undefined)
            return prototypeIsNull ||
                (!unknownPrototype && state.prototypeRequireMutationObserved === false)
                ? "captures"
                : "unknown";
        var unscopables = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(unscopablesValue).node;
        if (!t.isObjectExpression(unscopables))
            return isSemanticWithPrimitive(unscopables) ? "captures" : "unknown";
        var entry = finalSemanticWithStringProperty(unscopables, "require");
        if (entry === "unknown")
            return "unknown";
        if (entry === undefined) {
            var prototype = semanticWithPrototypeKind(unscopables);
            return prototype === "null" ||
                (prototype === "ordinary" &&
                    state.prototypeRequireMutationObserved === false)
                ? "captures"
                : "unknown";
        }
        var truthiness = semanticWithStaticTruthiness(entry);
        return truthiness === true
            ? "skips"
            : truthiness === false
                ? "captures"
                : "unknown";
    }
    if (hasUnknownOwnProperties || unknownPrototype)
        return "unknown";
    if (prototypeIsNull)
        return "skips";
    return state.prototypeRequireMutationObserved === false ? "skips" : "unknown";
};
var semanticWithPropertyName = function (key, computed, state) {
    if (computed &&
        t.isMemberExpression(key) &&
        !key.computed &&
        t.isIdentifier(key.object, { name: "Symbol" }) &&
        (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(key.property, false) === "unscopables" &&
        (0, exports.resolveSemanticBindingState)(state, key.object, "Symbol") === undefined &&
        !(0, exports.semanticResolutionBlocked)(state, key.object, "Symbol"))
        return semanticUnscopablesKey;
    return (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(key, computed);
};
var finalSemanticWithSymbolProperty = function (object, state) {
    for (var index = object.properties.length - 1; index >= 0; index -= 1) {
        var property = object.properties[index];
        if (property === undefined || t.isSpreadElement(property))
            return "unknown";
        var name_1 = semanticWithPropertyName(property.key, property.computed, state);
        if (name_1 === semanticUnscopablesKey)
            return t.isObjectProperty(property) ? property.value : "unknown";
        if (name_1 === null && property.computed)
            return "unknown";
    }
    return undefined;
};
var semanticWithPrototypeKind = function (object) {
    for (var _i = 0, _a = object.properties; _i < _a.length; _i++) {
        var property = _a[_i];
        if (t.isObjectProperty(property) &&
            !property.computed &&
            !property.shorthand &&
            t.isIdentifier(property.key, { name: "__proto__" }))
            return t.isNullLiteral((0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(property.value).node)
                ? "null"
                : "other";
    }
    return "ordinary";
};
var finalSemanticWithStringProperty = function (object, sought) {
    for (var index = object.properties.length - 1; index >= 0; index -= 1) {
        var property = object.properties[index];
        if (property === undefined || t.isSpreadElement(property))
            return "unknown";
        var name_2 = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed);
        if (name_2 === sought)
            return t.isObjectProperty(property) ? property.value : "unknown";
        if (name_2 === null && property.computed)
            return "unknown";
    }
    return undefined;
};
var semanticWithStaticTruthiness = function (node) {
    var value = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
    if (t.isBooleanLiteral(value))
        return value.value;
    if (t.isNullLiteral(value))
        return false;
    if (t.isStringLiteral(value))
        return value.value.length > 0;
    if (t.isNumericLiteral(value))
        return value.value !== 0 && !Number.isNaN(value.value);
    if (t.isObjectExpression(value) ||
        t.isArrayExpression(value) ||
        t.isFunctionExpression(value) ||
        t.isArrowFunctionExpression(value))
        return true;
    return undefined;
};
var isSemanticWithPrimitive = function (node) {
    return t.isNullLiteral(node) ||
        t.isBooleanLiteral(node) ||
        t.isStringLiteral(node) ||
        t.isNumericLiteral(node) ||
        t.isBigIntLiteral(node) ||
        (t.isUnaryExpression(node, { operator: "-" }) &&
            (t.isNumericLiteral(node.argument) || t.isBigIntLiteral(node.argument)));
};
/** Select the function/program owner for a var declaration. */
var semanticVariableScope = function (scope, parent, state) {
    if (!(parent !== null && t.isVariableDeclaration(parent, { kind: "var" })))
        return scope;
    var candidate = scope;
    while (candidate.kind === "block" || candidate.kind === "catch") {
        var outer = candidate.parentScopeId === null
            ? undefined
            : state.scopesById.get(candidate.parentScopeId);
        if (outer === undefined)
            break;
        candidate = outer;
    }
    return candidate;
};
exports.semanticVariableScope = semanticVariableScope;
/** Identify a global name only when no lexical or dynamic environment shadows it. */
var isUnshadowedGlobal = function (node, state, name) {
    return t.isIdentifier(node, { name: name }) &&
        ((0, exports.resolveSemanticBindingState)(state, node, name) === undefined
            ? !(0, exports.semanticResolutionBlocked)(state, node, name)
            : (0, exports.isUnmodifiedCommonJsWrapperBinding)(node, name, state));
};
exports.isUnshadowedGlobal = isUnshadowedGlobal;
/** A program-level `var` redeclaration still denotes its untouched CJS wrapper parameter. */
var isUnmodifiedCommonJsWrapperBinding = function (node, name, state) {
    var binding = (0, exports.commonJsWrapperBindingDeclaration)(node, name, state);
    return binding !== undefined && binding.initializers.length === 0;
};
exports.isUnmodifiedCommonJsWrapperBinding = isUnmodifiedCommonJsWrapperBinding;
/** Program `var` redeclarations retain wrapper identity until a source write. */
var commonJsWrapperBindingDeclaration = function (node, name, state) {
    // Parser sourceType separates explicit modules from script/CommonJS source;
    // specifier resolution mode does not establish that distinction.
    if (state.program.sourceType !== "script" ||
        !["module", "exports", "require"].includes(name) ||
        !t.isIdentifier(node, { name: name }))
        return undefined;
    var binding = (0, exports.resolveSemanticBindingState)(state, node, name);
    if (binding === undefined)
        return undefined;
    var scope = state.scopesById.get(binding.scopeId);
    return (scope === null || scope === void 0 ? void 0 : scope.kind) === "program" &&
        binding.declarationKinds.size > 0 &&
        __spreadArray([], binding.declarationKinds, true).every(function (kind) { return kind === "var"; })
        ? binding
        : undefined;
};
exports.commonJsWrapperBindingDeclaration = commonJsWrapperBindingDeclaration;
