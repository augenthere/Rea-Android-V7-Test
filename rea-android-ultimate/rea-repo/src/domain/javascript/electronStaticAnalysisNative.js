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
exports.inspectElectronNativeNode = void 0;
var t = require("@babel/types");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var artifactPathSyntax_js_1 = require("../artifactPathSyntax.js");
var javascriptModuleDeclaration_js_1 = require("./javascriptModuleDeclaration.js");
var javascriptStaticAnalysisFindings_js_1 = require("./javascriptStaticAnalysisFindings.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
/** Inspect JavaScript-side imports and re-exports of native .node addons. */
var inspectElectronNativeNode = function (node, context) {
    if (t.isImportDeclaration(node))
        inspectImport(node, context);
    else if (t.isExportNamedDeclaration(node))
        inspectNamedExport(node, context);
    else if (t.isExportAllDeclaration(node))
        inspectExportAll(node, context);
    else if (t.isVariableDeclarator(node))
        inspectRequireBinding(node, context);
    else if (t.isAssignmentExpression(node))
        inspectReExport(node, context);
};
exports.inspectElectronNativeNode = inspectElectronNativeNode;
var inspectImport = function (node, context) {
    if (!isNativeSpecifier(node.source.value, "import"))
        return;
    // TypeScript erases `import type` and per-binding `type` imports; they never
    // request a runtime native-addon member.
    if ((0, javascriptModuleDeclaration_js_1.isTypeOnlyImportDeclaration)(node))
        return;
    var valueSpecifiers = node.specifiers.filter(function (specifier) {
        return !(t.isImportSpecifier(specifier) && (0, javascriptModuleDeclaration_js_1.isTypeOnlyImportSpecifier)(specifier));
    });
    if (node.specifiers.length > 0 && valueSpecifiers.length === 0)
        return;
    var members = valueSpecifiers.flatMap(function (specifier) {
        if (t.isImportDefaultSpecifier(specifier))
            return ["default"];
        if (t.isImportNamespaceSpecifier(specifier))
            return [];
        return [(0, javascriptAstValues_js_1.propertyName)(specifier.imported)];
    });
    addBinding({
        context: context,
        node: node,
        specifier: node.source.value,
        kind: "import",
        moduleKind: "import",
        members: members,
        namespaceAccess: valueSpecifiers.some(function (value) {
            return t.isImportNamespaceSpecifier(value);
        }),
        dynamicMemberAccess: false,
    });
};
var inspectNamedExport = function (node, context) {
    if (node.source === null ||
        node.source === undefined ||
        !isNativeSpecifier(node.source.value, "import"))
        return;
    if ((0, javascriptModuleDeclaration_js_1.isTypeOnlyExportDeclaration)(node))
        return;
    var valueSpecifiers = node.specifiers.filter(function (specifier) {
        return !(t.isExportSpecifier(specifier) && (0, javascriptModuleDeclaration_js_1.isTypeOnlyExportSpecifier)(specifier));
    });
    if (node.specifiers.length > 0 && valueSpecifiers.length === 0)
        return;
    var members = valueSpecifiers.flatMap(function (specifier) {
        if (t.isExportSpecifier(specifier))
            return [(0, javascriptAstValues_js_1.propertyName)(specifier.local)];
        if (t.isExportDefaultSpecifier(specifier))
            return ["default"];
        return [];
    });
    addBinding({
        context: context,
        node: node,
        specifier: node.source.value,
        kind: "re-export",
        moduleKind: "import",
        members: members,
        namespaceAccess: valueSpecifiers.some(function (value) {
            return t.isExportNamespaceSpecifier(value);
        }),
        dynamicMemberAccess: false,
    });
};
var inspectExportAll = function (node, context) {
    if (node.source === undefined ||
        !isNativeSpecifier(node.source.value, "import") ||
        (0, javascriptModuleDeclaration_js_1.isTypeOnlyExportDeclaration)(node))
        return;
    addBinding({
        context: context,
        node: node,
        specifier: node.source.value,
        kind: "re-export",
        moduleKind: "import",
        members: [],
        namespaceAccess: true,
        dynamicMemberAccess: false,
    });
};
var inspectRequireBinding = function (node, context) {
    var required = nativeRequire(node.init);
    if (required === undefined)
        return;
    addBinding(__assign({ context: context, node: node, specifier: required.specifier, kind: "require", moduleKind: "require" }, (required.hasMemberAccess ? required.access : bindingMembers(node.id))));
};
var inspectReExport = function (node, context) {
    var required = nativeRequire(node.right);
    if (required === undefined || !isModuleExport(node.left))
        return;
    addBinding(__assign({ context: context, node: node, specifier: required.specifier, kind: "re-export", moduleKind: "require" }, required.access));
};
var addBinding = function (input) {
    var context = input.context, node = input.node, specifier = input.specifier, kind = input.kind;
    var members = __spreadArray([], new Set(input.members), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
    (0, javascriptStaticAnalysisFindings_js_1.addLocatedFinding)(context, {
        collection: context.accumulator.nativeAddonBindings,
        // Members are a variable-length source-derived list: compositeKey keeps
        // ["a\0b"] distinct from ["a", "b"] instead of collapsing one binding.
        key: (0, unicodeCodePointOrder_js_1.compositeKey)([
            "native-addon-binding",
            kind,
            specifier,
            members,
            input.namespaceAccess,
            input.dynamicMemberAccess,
        ]),
        node: node,
        value: {
            specifier: specifier,
            binding_kind: kind,
            module_kind: input.moduleKind,
            members: members,
            namespace_access: input.namespaceAccess,
            dynamic_member_access: input.dynamicMemberAccess,
            module_key: null,
            location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
        },
    });
};
var nativeRequire = function (node) {
    var member = null;
    var hasMemberAccess = false;
    while (t.isMemberExpression(node) || t.isOptionalMemberExpression(node)) {
        if (!t.isNode(node.object))
            return undefined;
        var property = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(node.property, node.computed);
        // Walking inward leaves the first member consumed from the addon itself.
        member = property;
        hasMemberAccess = true;
        node = node.object;
    }
    if (!t.isCallExpression(node))
        return undefined;
    var name = (0, javascriptStaticAnalysisHelpers_js_1.calleeName)(node.callee);
    if (name !== "require" &&
        !name.endsWith(".require") &&
        !name.includes("__webpack_require__"))
        return undefined;
    var specifier = (0, javascriptStaticAnalysisHelpers_js_1.stringValue)((0, javascriptStaticAnalysisHelpers_js_1.argumentNode)(node.arguments[0]));
    return specifier !== undefined && isNativeSpecifier(specifier, "require")
        ? {
            specifier: specifier,
            hasMemberAccess: hasMemberAccess,
            access: {
                members: member === null ? [] : [member],
                namespaceAccess: !hasMemberAccess,
                dynamicMemberAccess: hasMemberAccess && member === null,
            },
        }
        : undefined;
};
var bindingMembers = function (pattern) {
    if (!t.isObjectPattern(pattern))
        return { members: [], namespaceAccess: true, dynamicMemberAccess: false };
    var members = [];
    var namespaceAccess = false;
    var dynamicMemberAccess = false;
    for (var _i = 0, _a = pattern.properties; _i < _a.length; _i++) {
        var property = _a[_i];
        if (t.isRestElement(property)) {
            namespaceAccess = true;
            continue;
        }
        var key = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed);
        if (key === null)
            dynamicMemberAccess = true;
        else
            members.push(key);
    }
    return { members: members, namespaceAccess: namespaceAccess, dynamicMemberAccess: dynamicMemberAccess };
};
var isModuleExport = function (node) {
    var keys = [];
    while (t.isMemberExpression(node) || t.isOptionalMemberExpression(node)) {
        keys.unshift((0, javascriptAstValues_js_1.semanticStaticPropertyKey)(node.property, node.computed));
        node = node.object;
    }
    if (!t.isIdentifier(node))
        return false;
    return node.name === "exports"
        ? keys.length > 0
        : node.name === "module" && keys[0] === "exports";
};
var isNativeSpecifier = function (specifier, moduleKind) {
    var path = moduleKind === "require" ? specifier : (0, artifactPathSyntax_js_1.stripQueryAndFragment)(specifier);
    return path.toLowerCase().endsWith(".node");
};
