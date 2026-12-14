"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hasUncertainTypeOnlyModuleSideEffect = exports.hasOnlyInlineTypeExportSpecifiers = exports.hasOnlyInlineTypeImportSpecifiers = exports.isTypeOnlyExportSpecifier = exports.isTypeOnlyImportSpecifier = exports.semanticImportEqualsSpecifier = exports.isTypeOnlyExportDeclaration = exports.isTypeOnlyImportDeclaration = void 0;
var t = require("@babel/types");
/** Whether TypeScript explicitly erases this entire import declaration. */
var isTypeOnlyImportDeclaration = function (node) { return node.importKind === "type" || node.importKind === "typeof"; };
exports.isTypeOnlyImportDeclaration = isTypeOnlyImportDeclaration;
/** Whether TypeScript explicitly erases this entire export declaration. */
var isTypeOnlyExportDeclaration = function (node) {
    return node.exportKind === "type" ||
        (t.isExportNamedDeclaration(node) &&
            node.declaration !== null &&
            (t.isTSInterfaceDeclaration(node.declaration) ||
                t.isTSTypeAliasDeclaration(node.declaration) ||
                t.isTSDeclareFunction(node.declaration)));
};
exports.isTypeOnlyExportDeclaration = isTypeOnlyExportDeclaration;
/**
 * Runtime external-module target for a value import-equals declaration;
 * `import type X = require("m")` is erased and declares no dependency.
 */
var semanticImportEqualsSpecifier = function (node) {
    return node.importKind !== "type" &&
        t.isTSExternalModuleReference(node.moduleReference) &&
        t.isStringLiteral(node.moduleReference.expression)
        ? node.moduleReference.expression.value
        : null;
};
exports.semanticImportEqualsSpecifier = semanticImportEqualsSpecifier;
/** Whether this import binding is explicitly type-only. */
var isTypeOnlyImportSpecifier = function (node) {
    return node.importKind === "type" || node.importKind === "typeof";
};
exports.isTypeOnlyImportSpecifier = isTypeOnlyImportSpecifier;
/** Whether this exported binding is explicitly type-only. */
var isTypeOnlyExportSpecifier = function (node) {
    return node.exportKind === "type";
};
exports.isTypeOnlyExportSpecifier = isTypeOnlyExportSpecifier;
/** A regular import whose bindings are all erased but may retain side effects. */
var hasOnlyInlineTypeImportSpecifiers = function (node) {
    return !(0, exports.isTypeOnlyImportDeclaration)(node) &&
        node.specifiers.length > 0 &&
        node.specifiers.every(function (specifier) {
            return t.isImportSpecifier(specifier) && (0, exports.isTypeOnlyImportSpecifier)(specifier);
        });
};
exports.hasOnlyInlineTypeImportSpecifiers = hasOnlyInlineTypeImportSpecifiers;
/** A regular re-export whose bindings are all erased but may retain side effects. */
var hasOnlyInlineTypeExportSpecifiers = function (node) {
    return !(0, exports.isTypeOnlyExportDeclaration)(node) &&
        node.source != null &&
        node.specifiers.length > 0 &&
        node.specifiers.every(function (specifier) {
            return t.isExportSpecifier(specifier) && (0, exports.isTypeOnlyExportSpecifier)(specifier);
        });
};
exports.hasOnlyInlineTypeExportSpecifiers = hasOnlyInlineTypeExportSpecifiers;
/** Whether compiler options leave an inline type-only declaration's side effect unknown. */
var hasUncertainTypeOnlyModuleSideEffect = function (program) {
    return program.body.some(function (node) {
        return (t.isImportDeclaration(node) &&
            (0, exports.hasOnlyInlineTypeImportSpecifiers)(node)) ||
            (t.isExportNamedDeclaration(node) &&
                (0, exports.hasOnlyInlineTypeExportSpecifiers)(node));
    });
};
exports.hasUncertainTypeOnlyModuleSideEffect = hasUncertainTypeOnlyModuleSideEffect;
