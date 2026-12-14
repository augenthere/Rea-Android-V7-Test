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
exports.semanticReferenceRole = exports.semanticIdentifierRole = exports.semanticReadsBeforeWrite = exports.semanticCallableIdForNode = exports.immutableSemanticBindings = exports.immutableSemanticScopes = exports.collectSemanticReferences = exports.collectSemanticModuleLink = exports.collectSemanticCallable = void 0;
exports.collectSemanticReferencesSteps = collectSemanticReferencesSteps;
var t = require("@babel/types");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
var javascriptSemanticRequireOrigin_js_1 = require("./javascriptSemanticRequireOrigin.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var javascriptSemanticTraversal_js_1 = require("./javascriptSemanticTraversal.js");
var javascriptSemanticValues_js_1 = require("./javascriptSemanticValues.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptModuleDeclaration_js_1 = require("./javascriptModuleDeclaration.js");
var javascriptCommonJsExportReceivers_js_1 = require("./javascriptCommonJsExportReceivers.js");
/** Retain callable identity without polluting lexical bindings. */
var collectSemanticCallable = function (input) {
    var _a;
    var node = input.node, parent = input.parent, containerScope = input.containerScope, bodyScope = input.bodyScope, state = input.state;
    var kind = callableKind(node);
    if (kind === undefined)
        return;
    var callableId = (_a = (0, exports.semanticCallableIdForNode)(node)) !== null && _a !== void 0 ? _a : "callable:unknown:-1:-1";
    state.callables.push({
        callableId: callableId,
        kind: kind,
        name: callableName(node, parent),
        containerScopeId: containerScope.scopeId,
        bodyScopeId: bodyScope === undefined || !bodyScope.bindingsComplete
            ? null
            : bodyScope.scopeId,
        location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
        returnSites: [],
        returnCoverage: {
            status: "partial",
            retainedCount: 0,
            omittedCount: null,
        },
    });
    state.callableNodesById.set(callableId, node);
};
exports.collectSemanticCallable = collectSemanticCallable;
/** Collect one static import/export relationship for later composition. */
var collectSemanticModuleLink = function (node, state, commonJsReceivers) {
    if (t.isTSImportEqualsDeclaration(node))
        collectImportEquals(node, state);
    else if (t.isImportDeclaration(node))
        collectImports(node, state);
    else if (t.isExportAllDeclaration(node))
        addModuleLink(state, {
            kind: (0, javascriptModuleDeclaration_js_1.isTypeOnlyExportDeclaration)(node) ? "type-import" : "re-export",
            specifier: node.source.value,
            importedName: "*",
            localName: null,
            exportedName: "*",
            location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
        }, node);
    else if (t.isExportNamedDeclaration(node))
        collectNamedExports(node, state);
    else if (t.isExportDefaultDeclaration(node))
        addModuleLink(state, {
            kind: "export",
            specifier: null,
            importedName: null,
            localName: defaultExportLocalName(node.declaration),
            exportedName: "default",
            callableId: (0, exports.semanticCallableIdForNode)(node.declaration),
            location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
        }, node);
    else if (t.isVariableDeclarator(node))
        collectRequireLink(node, state);
    else if (t.isAssignmentExpression(node))
        collectCommonJsExport(node, state, commonJsReceivers.get(node));
    else if (t.isCallExpression(node))
        collectUnboundRequireLink(node, state);
};
exports.collectSemanticModuleLink = collectSemanticModuleLink;
var collectImportEquals = function (node, state) {
    var _a;
    var moduleReference = node.moduleReference;
    var specifier = (_a = (0, javascriptModuleDeclaration_js_1.semanticImportEqualsSpecifier)(node)) !== null && _a !== void 0 ? _a : (node.importKind === "type" &&
        t.isTSExternalModuleReference(moduleReference) &&
        t.isStringLiteral(moduleReference.expression)
        ? moduleReference.expression.value
        : null);
    if (specifier === null)
        return;
    addModuleLink(state, {
        kind: node.importKind === "type" ? "type-import" : "require",
        specifier: specifier,
        importedName: null,
        localName: node.id.name,
        exportedName: null,
        location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
    }, node);
};
/** Collect lexical references after definitions exist, optionally for one name. */
var collectSemanticReferences = function (program, state, name) {
    return (0, javascriptSemanticTraversal_js_1.completeSemanticSteps)(collectSemanticReferencesSteps(program, state, name));
};
exports.collectSemanticReferences = collectSemanticReferences;
/** Collect lexical references in steps while preserving resolution and visit order. */
function collectSemanticReferencesSteps(program, state, name) {
    var output, seen, patterns;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                output = [];
                seen = new Set();
                patterns = [];
                return [5 /*yield**/, __values((0, javascriptSemanticTraversal_js_1.traverseJavaScriptAstSteps)(program, {
                        enter: function (node, parent, readAncestors) {
                            var _a, _b;
                            if (isPatternNode(node))
                                patterns.push(node);
                            if (!t.isIdentifier(node) ||
                                parent === null ||
                                (name !== undefined && node.name !== name) ||
                                (isNonReferenceKey(node, parent) &&
                                    !patterns.some(function (pattern) { return bindsIdentifier(pattern, parent, node); })))
                                return;
                            var ancestors = readAncestors();
                            var role = (0, exports.semanticIdentifierRole)(node, parent, ancestors);
                            if (role === null)
                                return;
                            // A compound assignment or update reads before it writes; emit both so
                            // reference consumers see the read they actually execute.
                            var roles = role === "write" &&
                                (0, exports.semanticReadsBeforeWrite)(node, (_a = (0, javascriptAstValues_js_1.semanticWrappedWriteSite)(node, parent, ancestors)) !== null && _a !== void 0 ? _a : parent)
                                ? ["read", "write"]
                                : [role];
                            for (var _i = 0, roles_1 = roles; _i < roles_1.length; _i++) {
                                var resolvedRole = roles_1[_i];
                                var key = "".concat(String(node.start), ":").concat(resolvedRole, ":").concat(node.name);
                                if (seen.has(key))
                                    continue;
                                seen.add(key);
                                var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node, node.name);
                                var blocked = binding === undefined &&
                                    (0, javascriptSemanticState_js_1.semanticResolutionBlocked)(state, node, node.name);
                                output.push({
                                    name: node.name,
                                    role: resolvedRole,
                                    location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
                                    bindingId: (_b = binding === null || binding === void 0 ? void 0 : binding.bindingId) !== null && _b !== void 0 ? _b : null,
                                    resolution: binding !== undefined
                                        ? "resolved"
                                        : blocked
                                            ? "unknown"
                                            : "unbound",
                                });
                            }
                        },
                        exit: function (node) {
                            if (isPatternNode(node))
                                patterns.pop();
                        },
                    }))];
            case 1:
                _a.sent();
                return [2 /*return*/, output];
        }
    });
}
/** Freeze collected scopes into deterministic IR order. */
var immutableSemanticScopes = function (state) {
    return state.scopes.map(function (scope) { return ({
        scopeId: scope.scopeId,
        parentScopeId: scope.parentScopeId,
        kind: scope.kind,
        location: scope.location,
        bindingsComplete: scope.bindingsComplete,
        bindingIds: __spreadArray([], scope.bindings.values(), true).map(function (_a) {
            var bindingId = _a.bindingId;
            return bindingId;
        })
            .sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints),
    }); });
};
exports.immutableSemanticScopes = immutableSemanticScopes;
/** Evaluate and freeze bindings into deterministic IR order. */
var immutableSemanticBindings = function (state) {
    return __spreadArray([], state.bindingsById.values(), true).map(function (binding) { return ({
        bindingId: binding.bindingId,
        scopeId: binding.scopeId,
        name: binding.name,
        kind: binding.kind,
        mutable: binding.mutable,
        definitions: binding.definitions,
        value: (0, javascriptSemanticValues_js_1.evaluateSemanticBinding)(binding, state),
        provenance: (0, javascriptSemanticValues_js_1.evaluateSemanticProvenance)(binding, state),
    }); })
        .sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.bindingId, right.bindingId);
    });
};
exports.immutableSemanticBindings = immutableSemanticBindings;
var callableKind = function (node) {
    if (t.isClassMethod(node) ||
        t.isClassPrivateMethod(node) ||
        t.isObjectMethod(node))
        return "method";
    if (t.isFunction(node))
        return "function";
    if (t.isClass(node))
        return "class";
    return undefined;
};
var callableName = function (node, parent) {
    var _a, _b;
    if ((t.isFunctionDeclaration(node) ||
        t.isFunctionExpression(node) ||
        t.isClassDeclaration(node) ||
        t.isClassExpression(node)) &&
        t.isIdentifier(node.id))
        return node.id.name;
    if (t.isClassMethod(node) ||
        t.isClassPrivateMethod(node) ||
        t.isObjectMethod(node)) {
        if (t.isPrivateName(node.key))
            return "#".concat(node.key.id.name);
        // `{[key]() {}}` names nothing statically; reading `key` off the key node
        // would report the variable name as the method name. `{[""]() {}}` names
        // the exact empty key, which is retained rather than replaced.
        return ((_a = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(node.key, node.computed)) !== null && _a !== void 0 ? _a : "[computed@".concat(String((_b = node.start) !== null && _b !== void 0 ? _b : -1), "]"));
    }
    if (parent !== null &&
        t.isVariableDeclarator(parent) &&
        t.isIdentifier(parent.id))
        return parent.id.name;
    return null;
};
var collectImports = function (node, state) {
    if (node.specifiers.length === 0)
        addModuleLink(state, {
            kind: (0, javascriptModuleDeclaration_js_1.isTypeOnlyImportDeclaration)(node) ? "type-import" : "import",
            specifier: node.source.value,
            importedName: null,
            localName: null,
            exportedName: null,
            location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
        }, node);
    for (var _i = 0, _a = node.specifiers; _i < _a.length; _i++) {
        var specifier = _a[_i];
        addModuleLink(state, {
            kind: (0, javascriptModuleDeclaration_js_1.isTypeOnlyImportDeclaration)(node) ||
                (t.isImportSpecifier(specifier) &&
                    (0, javascriptModuleDeclaration_js_1.isTypeOnlyImportSpecifier)(specifier))
                ? "type-import"
                : "import",
            specifier: node.source.value,
            importedName: t.isImportDefaultSpecifier(specifier)
                ? "default"
                : t.isImportNamespaceSpecifier(specifier)
                    ? "*"
                    : (0, javascriptAstValues_js_1.propertyName)(specifier.imported),
            localName: specifier.local.name,
            exportedName: null,
            location: (0, javascriptStaticAnalysisHelpers_js_1.range)(specifier),
        }, node);
    }
};
var collectNamedExports = function (node, state) {
    var _a, _b;
    var declarationTypeOnly = (0, javascriptModuleDeclaration_js_1.isTypeOnlyExportDeclaration)(node);
    if (node.declaration !== null && node.declaration !== undefined)
        for (var _i = 0, _c = declarationNames(node.declaration); _i < _c.length; _i++) {
            var localName = _c[_i];
            addModuleLink(state, {
                kind: declarationTypeOnly ? "type-import" : "export",
                specifier: null,
                importedName: null,
                localName: localName,
                exportedName: localName,
                callableId: declarationCallableId(node.declaration, localName),
                location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node.declaration),
            }, node);
        }
    for (var _d = 0, _e = node.specifiers; _d < _e.length; _d++) {
        var specifier = _e[_d];
        if (t.isExportSpecifier(specifier) ||
            (t.isExportNamespaceSpecifier(specifier) && node.exportKind !== "type"))
            addModuleLink(state, {
                kind: declarationTypeOnly ||
                    (t.isExportSpecifier(specifier) &&
                        (0, javascriptModuleDeclaration_js_1.isTypeOnlyExportSpecifier)(specifier))
                    ? "type-import"
                    : node.source == null
                        ? "export"
                        : "re-export",
                specifier: (_b = (_a = node.source) === null || _a === void 0 ? void 0 : _a.value) !== null && _b !== void 0 ? _b : null,
                importedName: t.isExportNamespaceSpecifier(specifier)
                    ? "*"
                    : (0, javascriptAstValues_js_1.propertyName)(specifier.local),
                localName: node.source == null && t.isExportSpecifier(specifier)
                    ? (0, javascriptAstValues_js_1.propertyName)(specifier.local)
                    : null,
                exportedName: (0, javascriptAstValues_js_1.propertyName)(specifier.exported),
                location: (0, javascriptStaticAnalysisHelpers_js_1.range)(specifier),
            }, node);
    }
};
var collectRequireLink = function (node, state) {
    var required = (0, javascriptSemanticRequireOrigin_js_1.semanticRequireOrigin)(node.init, state);
    if (required === undefined)
        return;
    var origin = required.origin, call = required.call;
    var bindings = requirePatternBindings(node.id, origin.importedPath);
    for (var _i = 0, bindings_1 = bindings; _i < bindings_1.length; _i++) {
        var binding = bindings_1[_i];
        addModuleLink(state, {
            kind: "require",
            specifier: origin.specifier,
            importedName: binding.importedName,
            localName: binding.localName,
            exportedName: null,
            location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
        }, node);
    }
    if (bindings.length > 0)
        state.linkedRequireCalls.add(call);
};
var collectUnboundRequireLink = function (node, state) {
    if (state.linkedRequireCalls.has(node))
        return;
    var required = (0, javascriptSemanticRequireOrigin_js_1.semanticRequireOrigin)(node, state);
    if (required === undefined)
        return;
    addModuleLink(state, {
        kind: "require",
        specifier: required.origin.specifier,
        importedName: null,
        localName: null,
        exportedName: null,
        location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
    }, node);
    state.linkedRequireCalls.add(node);
};
var requirePatternBindings = function (pattern, path) {
    var _a;
    if (t.isTSParameterProperty(pattern))
        return requirePatternBindings(pattern.parameter, path);
    if (t.isIdentifier(pattern))
        return [{ importedName: (_a = path.at(-1)) !== null && _a !== void 0 ? _a : "*", localName: pattern.name }];
    if (t.isAssignmentPattern(pattern))
        return requirePatternBindings(pattern.left, path);
    if (t.isObjectPattern(pattern))
        return pattern.properties.flatMap(function (property) {
            if (t.isRestElement(property))
                return [];
            var name = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed);
            return name === null
                ? []
                : requirePatternBindings(property.value, __spreadArray(__spreadArray([], path, true), [name], false));
        });
    if (t.isArrayPattern(pattern))
        return pattern.elements.flatMap(function (element, index) {
            return element === null
                ? []
                : requirePatternBindings(element, __spreadArray(__spreadArray([], path, true), [String(index)], false));
        });
    return [];
};
var collectCommonJsExport = function (node, state, receiverEffect) {
    var _a, _b;
    var exportedName = (0, javascriptCommonJsExportReceivers_js_1.commonJsExportName)(node.left, state);
    if (exportedName === undefined)
        return;
    if (receiverEffect === "detached")
        return;
    // Simple assignment chains yield their rightmost assigned value. Compound
    // and logical writes also depend on the previous value, so remain unknown.
    var value = node.operator === "=" && receiverEffect !== "uncertain" ? node.right : null;
    while (t.isAssignmentExpression(value, { operator: "=" }))
        value = value.right;
    var required = value === null ? undefined : (0, javascriptSemanticRequireOrigin_js_1.semanticRequireOrigin)(value, state);
    var origin = required === null || required === void 0 ? void 0 : required.origin;
    addModuleLink(state, {
        kind: "commonjs-export",
        specifier: (_a = origin === null || origin === void 0 ? void 0 : origin.specifier) !== null && _a !== void 0 ? _a : null,
        importedName: (_b = origin === null || origin === void 0 ? void 0 : origin.importedPath.at(-1)) !== null && _b !== void 0 ? _b : null,
        localName: value !== null && t.isIdentifier(value) ? value.name : null,
        exportedName: exportedName,
        callableId: value === null ? null : (0, exports.semanticCallableIdForNode)(value),
        location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
    }, node);
    if (required !== undefined)
        state.linkedRequireCalls.add(required.call);
};
var addModuleLink = function (state, link, referenceNode) {
    var _a, _b;
    var resolutionMode = (_a = link.resolutionMode) !== null && _a !== void 0 ? _a : (link.kind === "import" ||
        link.kind === "re-export" ||
        link.kind === "type-import"
        ? state.staticImportResolutionMode
        : link.kind === "require"
            ? "require"
            : undefined);
    var collected = __assign(__assign(__assign({}, link), (resolutionMode === undefined ? {} : { resolutionMode: resolutionMode })), { callableId: (_b = link.callableId) !== null && _b !== void 0 ? _b : null });
    state.moduleLinks.push(collected);
    if (t.isExportDefaultDeclaration(referenceNode) &&
        t.isExpression(referenceNode.declaration))
        state.defaultExportExpressions.set(collected, referenceNode.declaration);
    if (link.localName !== null) {
        var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, referenceNode, link.localName);
        if (binding !== undefined)
            state.moduleLinkBindings.set(collected, binding);
    }
};
/** Deterministic callable identity shared by collection and return recovery. */
var semanticCallableIdForNode = function (node) {
    var _a, _b;
    var kind = callableKind(node);
    return kind === undefined
        ? null
        : "callable:".concat(kind, ":").concat(String((_a = node.start) !== null && _a !== void 0 ? _a : -1), ":").concat(String((_b = node.end) !== null && _b !== void 0 ? _b : -1));
};
exports.semanticCallableIdForNode = semanticCallableIdForNode;
var declarationCallableId = function (declaration, localName) {
    var _a;
    if ((t.isFunctionDeclaration(declaration) ||
        t.isClassDeclaration(declaration)) &&
        ((_a = declaration.id) === null || _a === void 0 ? void 0 : _a.name) === localName)
        return (0, exports.semanticCallableIdForNode)(declaration);
    if (!t.isVariableDeclaration(declaration))
        return null;
    var declarator = declaration.declarations.find(function (_a) {
        var id = _a.id;
        return t.isIdentifier(id, { name: localName });
    });
    return (declarator === null || declarator === void 0 ? void 0 : declarator.init) === null || (declarator === null || declarator === void 0 ? void 0 : declarator.init) === undefined
        ? null
        : (0, exports.semanticCallableIdForNode)(declarator.init);
};
/**
 * True when writing `node` also reads it first: a compound assignment
 * (`+=`, `||=`, …) or an update (`++`/`--`). A plain `=` writes only.
 *
 * One predicate serves both member operations and identifier references so the
 * two can never disagree about what counts as a read-modify-write.
 */
var semanticReadsBeforeWrite = function (node, site) {
    var target = (0, javascriptAstValues_js_1.semanticWriteSiteTarget)(site);
    return (target !== null &&
        (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(target).node === node &&
        (0, javascriptAstValues_js_1.semanticWriteSiteReadsFirst)(site));
};
exports.semanticReadsBeforeWrite = semanticReadsBeforeWrite;
/**
 * Role of one identifier occurrence, given the node's ancestry.
 *
 * A binding inside a destructuring pattern has an ObjectProperty/ArrayPattern
 * as its direct parent, so the immediate parent cannot tell a declaration
 * (`const {a} = o`, `catch ({message})`) from an assignment target
 * (`({a} = o)`, `for (a of list)`). Walking the ancestry to the nearest
 * pattern-owning construct is what makes the distinction possible.
 */
var semanticIdentifierRole = function (node, parent, ancestors) {
    var patternAncestor = enclosingPatternAncestor(node, parent, ancestors);
    if (patternAncestor !== null) {
        if (isPatternOwnerDeclaration(patternAncestor))
            return null;
        return "write";
    }
    var site = (0, javascriptAstValues_js_1.semanticWrappedWriteSite)(node, parent, ancestors);
    if (site !== null && site !== parent && !isDeleteSite(site))
        return "write";
    return (0, exports.semanticReferenceRole)(node, parent);
};
exports.semanticIdentifierRole = semanticIdentifierRole;
/**
 * The nearest ancestor that owns this identifier as a *bound* pattern slot, or
 * null when the identifier is not being bound. A binding inside a pattern has
 * an ObjectProperty/ArrayPattern parent, so the immediate parent cannot say
 * whether the identifier declares a binding or is assigned to.
 *
 * Only the bound side counts: `{a = compute()}` binds `a` but merely *reads*
 * `compute`, so the default-value side must not be mistaken for a binding.
 */
var enclosingPatternAncestor = function (node, parent, ancestors) {
    var chain = __spreadArray(__spreadArray([], ancestors, true), [parent], false);
    for (var index = chain.length - 1; index >= 0; index -= 1) {
        var ancestor = chain[index];
        if (ancestor === undefined || !isPatternNode(ancestor))
            continue;
        if (!bindsIdentifier(ancestor, parent, node))
            continue;
        // Found the binding slot; now find what owns the pattern.
        for (var owner = index - 1; owner >= 0; owner -= 1) {
            var candidate = chain[owner];
            if (candidate === undefined)
                continue;
            if (t.isAssignmentExpression(candidate) ||
                t.isForInStatement(candidate) ||
                t.isForOfStatement(candidate))
                return candidate;
            if (isPatternOwnerDeclaration(candidate))
                return candidate;
        }
        return null;
    }
    return null;
};
/** True when `parent` places `node` in the bound slot of `pattern`. */
var bindsIdentifier = function (pattern, parent, node) {
    // The identifier sits directly in the pattern: `[b]`, `({b})`, `{b = 1}`.
    if (parent === pattern)
        return patternContains(pattern, node);
    if (t.isObjectPattern(pattern))
        return (t.isObjectProperty(parent) &&
            (parent.value === node || (parent.shorthand && parent.key === node)));
    if (t.isArrayPattern(pattern))
        return pattern.elements.some(function (element) { return element === parent; });
    if (t.isAssignmentPattern(pattern))
        return pattern.left === parent;
    return t.isRestElement(pattern) && pattern.argument === parent;
};
var isPatternNode = function (node) {
    return t.isObjectPattern(node) ||
        t.isArrayPattern(node) ||
        t.isAssignmentPattern(node) ||
        t.isRestElement(node);
};
var isDeleteSite = function (site) {
    return t.isUnaryExpression(site, { operator: "delete" });
};
var isPatternOwnerDeclaration = function (node) {
    return t.isTSParameterProperty(node) ||
        (t.isVariableDeclarator(node) && t.isPattern(node.id)) ||
        (t.isFunction(node) &&
            node.params.some(function (value) { return t.isPattern(value); })) ||
        (t.isCatchClause(node) && node.param !== null && t.isPattern(node.param));
};
/** Classify one identifier occurrence consistently with semantic references. */
var semanticReferenceRole = function (node, parent) {
    if (isDeclarationIdentifier(node, parent) || isNonReferenceKey(node, parent))
        return null;
    if ((t.isAssignmentExpression(parent) && parent.left === node) ||
        t.isUpdateExpression(parent) ||
        ((t.isForInStatement(parent) || t.isForOfStatement(parent)) &&
            parent.left === node))
        return "write";
    if (t.isExportSpecifier(parent) && parent.local === node)
        return "export";
    return "read";
};
exports.semanticReferenceRole = semanticReferenceRole;
var isDeclarationIdentifier = function (node, parent) {
    if (t.isTSImportEqualsDeclaration(parent))
        return parent.id === node;
    return ((t.isTSParameterProperty(parent) &&
        patternContains(parent.parameter, node)) ||
        (t.isVariableDeclarator(parent) && patternContains(parent.id, node)) ||
        ((t.isFunctionDeclaration(parent) || t.isFunctionExpression(parent)) &&
            parent.id === node) ||
        (t.isFunction(parent) &&
            parent.params.some(function (value) { return patternContains(value, node); })) ||
        ((t.isClassDeclaration(parent) || t.isClassExpression(parent)) &&
            parent.id === node) ||
        (t.isImportSpecifier(parent) &&
            (parent.local === node || parent.imported === node)) ||
        (t.isImportDefaultSpecifier(parent) && parent.local === node) ||
        (t.isImportNamespaceSpecifier(parent) && parent.local === node) ||
        (t.isCatchClause(parent) && parent.param === node));
};
var isNonReferenceKey = function (node, parent) {
    return ((t.isMemberExpression(parent) || t.isOptionalMemberExpression(parent)) &&
        parent.property === node &&
        !parent.computed) ||
        ((t.isObjectProperty(parent) || t.isObjectMethod(parent)) &&
            parent.key === node &&
            !parent.computed &&
            !(t.isObjectProperty(parent) && parent.shorthand)) ||
        (t.isExportSpecifier(parent) && parent.exported === node) ||
        t.isLabeledStatement(parent) ||
        t.isBreakStatement(parent) ||
        t.isContinueStatement(parent);
};
var patternNames = function (pattern) {
    if (t.isTSParameterProperty(pattern))
        return patternNames(pattern.parameter);
    if (t.isIdentifier(pattern))
        return [pattern.name];
    if (t.isAssignmentPattern(pattern))
        return patternNames(pattern.left);
    if (t.isRestElement(pattern))
        return patternNames(pattern.argument);
    if (t.isObjectPattern(pattern))
        return pattern.properties.flatMap(function (property) {
            return t.isRestElement(property)
                ? patternNames(property.argument)
                : patternNames(property.value);
        });
    if (t.isArrayPattern(pattern))
        return pattern.elements.flatMap(function (element) {
            return element === null ? [] : patternNames(element);
        });
    return [];
};
var patternContains = function (pattern, target) {
    return pattern === target ||
        (t.isTSParameterProperty(pattern) &&
            patternContains(pattern.parameter, target)) ||
        (t.isAssignmentPattern(pattern) && patternContains(pattern.left, target)) ||
        (t.isRestElement(pattern) && patternContains(pattern.argument, target)) ||
        (t.isObjectPattern(pattern) &&
            pattern.properties.some(function (property) {
                return t.isRestElement(property)
                    ? patternContains(property.argument, target)
                    : patternContains(property.value, target);
            })) ||
        (t.isArrayPattern(pattern) &&
            pattern.elements.some(function (element) { return element !== null && patternContains(element, target); }));
};
var declarationNames = function (declaration) {
    if (t.isVariableDeclaration(declaration))
        return declaration.declarations.flatMap(function (_a) {
            var id = _a.id;
            return patternNames(id);
        });
    if ((t.isFunctionDeclaration(declaration) ||
        t.isClassDeclaration(declaration)) &&
        t.isIdentifier(declaration.id))
        return [declaration.id.name];
    if ((t.isTSInterfaceDeclaration(declaration) ||
        t.isTSTypeAliasDeclaration(declaration) ||
        t.isTSDeclareFunction(declaration)) &&
        t.isIdentifier(declaration.id))
        return [declaration.id.name];
    if (t.isTSImportEqualsDeclaration(declaration) &&
        (0, javascriptModuleDeclaration_js_1.semanticImportEqualsSpecifier)(declaration) !== null)
        return [declaration.id.name];
    return [];
};
var defaultExportLocalName = function (declaration) {
    var value = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(declaration).node;
    if (t.isIdentifier(value))
        return value.name;
    return (t.isFunctionDeclaration(value) || t.isClassDeclaration(value)) &&
        t.isIdentifier(value.id)
        ? value.id.name
        : null;
};
