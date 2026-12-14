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
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseReferenceSourceImports = exports.PARSEABLE_REFERENCE_SOURCE_LANGUAGES = void 0;
var javascriptSemanticTraversal_js_1 = require("./javascript/javascriptSemanticTraversal.js");
var javascriptSourceParser_js_1 = require("./javascript/javascriptSourceParser.js");
var referenceSourceRequireBindings_js_1 = require("./referenceSourceRequireBindings.js");
var javascriptModuleSpecifier_js_1 = require("./javascript/javascriptModuleSpecifier.js");
var types_1 = require("@babel/types");
exports.PARSEABLE_REFERENCE_SOURCE_LANGUAGES = new Set(["JavaScript", "TypeScript", "JSX", "TSX"]);
var safeModuleName = function (node) {
    if ((0, types_1.isStringLiteral)(node))
        return node.value;
    return undefined;
};
var resolveSpecifier = function (specifier) {
    if ((0, javascriptModuleSpecifier_js_1.isRelativeJavaScriptModuleSpecifier)(specifier) ||
        specifier.startsWith("/"))
        return "internal";
    return "external";
};
var isModuleExpression = function (expression) {
    return (0, types_1.isStringLiteral)(expression) || (0, types_1.isCallExpression)(expression);
};
var moduleSpecifierFromExpression = function (expression) {
    if ((0, types_1.isStringLiteral)(expression))
        return { specifier: expression.value, parseState: "parsed" };
    if ((0, types_1.isCallExpression)(expression) &&
        (0, types_1.isImport)(expression.callee) &&
        expression.arguments.length > 0) {
        var first = expression.arguments[0];
        if ((0, types_1.isStringLiteral)(first)) {
            return { specifier: first.value, parseState: "parsed" };
        }
        return { specifier: "<dynamic-import>", parseState: "partial" };
    }
    return undefined;
};
var appendRelationship = function (relationships, input) {
    var _a;
    if (input.to === undefined)
        return;
    relationships.push(__assign({ from_path: input.fromPath, to: input.to, kind: input.kind, resolution: (_a = input.resolution) !== null && _a !== void 0 ? _a : resolveSpecifier(input.to), parse_state: input.parseState }, (input.resolutionStrategy === undefined
        ? {}
        : { resolutionStrategy: input.resolutionStrategy })));
};
var extractImportDeclarations = function (body, from_path, relationships) {
    for (var _i = 0, body_1 = body; _i < body_1.length; _i++) {
        var statement = body_1[_i];
        if ((0, types_1.isImportDeclaration)(statement)) {
            appendRelationship(relationships, {
                fromPath: from_path,
                to: safeModuleName(statement.source),
                kind: "imports",
                parseState: "parsed",
            });
            continue;
        }
        if ((0, types_1.isExportNamedDeclaration)(statement)) {
            if (statement.source !== null && statement.source !== undefined) {
                appendRelationship(relationships, {
                    fromPath: from_path,
                    to: safeModuleName(statement.source),
                    kind: "imports",
                    parseState: "parsed",
                });
            }
            continue;
        }
        if ((0, types_1.isExportAllDeclaration)(statement)) {
            appendRelationship(relationships, {
                fromPath: from_path,
                to: safeModuleName(statement.source),
                kind: "imports",
                parseState: "parsed",
            });
            continue;
        }
        if ((0, types_1.isTSImportEqualsDeclaration)(statement)) {
            var reference = statement.moduleReference;
            if ((0, types_1.isTSExternalModuleReference)(reference)) {
                appendRelationship(relationships, {
                    fromPath: from_path,
                    to: safeModuleName(reference.expression),
                    kind: "requires",
                    parseState: "parsed",
                });
            }
            continue;
        }
        if ((0, types_1.isTSModuleDeclaration)(statement)) {
            if (statement.declare === true && (0, types_1.isStringLiteral)(statement.id)) {
                appendRelationship(relationships, {
                    fromPath: from_path,
                    to: statement.id.value,
                    kind: "declares-module",
                    parseState: "parsed",
                    resolution: "unknown",
                });
            }
        }
    }
};
var isRequireCallee = function (callee) {
    if ((0, types_1.isIdentifier)(callee) && callee.name === "require")
        return true;
    if ((0, types_1.isMemberExpression)(callee) &&
        (0, types_1.isIdentifier)(callee.object) &&
        callee.object.name === "require" &&
        ((!callee.computed && (0, types_1.isIdentifier)(callee.property)) ||
            (0, types_1.isStringLiteral)(callee.property))) {
        var propertyName = (0, types_1.isIdentifier)(callee.property)
            ? callee.property.name
            : (0, types_1.isStringLiteral)(callee.property)
                ? callee.property.value
                : undefined;
        return propertyName === "resolve" || propertyName === "main";
    }
    return false;
};
var extractRequireAndDynamicImports = function (body, from_path, relationships, unshadowedRequireCalls) {
    // Single traversal owner: iterative, VISITOR_KEYS-gated, no recursion over
    // loc/comment objects. Survives deeply nested generated member chains that
    // overflowed the previous hand-rolled Object.values walker.
    var expressions = [];
    for (var _i = 0, body_2 = body; _i < body_2.length; _i++) {
        var statement = body_2[_i];
        (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(statement, {
            enter: function (node) {
                if ((0, types_1.isCallExpression)(node) || (0, types_1.isImportExpression)(node))
                    expressions.push(node);
            },
        });
    }
    for (var _a = 0, expressions_1 = expressions; _a < expressions_1.length; _a++) {
        var call = expressions_1[_a];
        if ((0, types_1.isImportExpression)(call)) {
            var specifier = safeModuleName(call.source);
            appendRelationship(relationships, __assign({ fromPath: from_path, to: specifier !== null && specifier !== void 0 ? specifier : "<dynamic-import>", kind: "imports", parseState: specifier === undefined ? "partial" : "parsed" }, (specifier === undefined ? { resolution: "unknown" } : {})));
            continue;
        }
        var first = call.arguments[0];
        if (isRequireCallee(call.callee) &&
            unshadowedRequireCalls.has(call) &&
            isModuleExpression(first)) {
            var result = moduleSpecifierFromExpression(first);
            if (result !== undefined) {
                appendRelationship(relationships, {
                    fromPath: from_path,
                    to: result.specifier,
                    kind: "requires",
                    parseState: result.parseState,
                    resolutionStrategy: "runtime-require",
                });
            }
            continue;
        }
        if ((0, types_1.isImport)(call.callee) && isModuleExpression(first)) {
            var result = moduleSpecifierFromExpression(first);
            if (result !== undefined) {
                appendRelationship(relationships, {
                    fromPath: from_path,
                    to: result.specifier,
                    kind: "imports",
                    parseState: result.parseState,
                });
            }
        }
    }
};
var parseWithBabel = function (path, source, language) {
    // Single parser-mode owner: path-driven plugins (dts/JSX/mts) shared with
    // the semantic pipeline. `language` only gates non-JS/TS callers upstream;
    // TypeScript syntax must parse identically here and in semantic analysis.
    void language;
    var plugins = (0, javascriptSourceParser_js_1.parserPluginsForPath)(path);
    try {
        var _a = (0, javascriptSourceParser_js_1.parseRecoveredJavaScript)(source, path, {
            allowImportExportEverywhere: false,
            allowReturnOutsideFunction: true,
            allowUndeclaredExports: true,
            plugins: plugins,
        }), ast = _a.file, moduleOnlyErrors = _a.moduleOnlyErrors;
        return {
            ast: ast,
            reasons: ast.errors.map(function (error) { return error.message; }),
            moduleOnlyErrors: moduleOnlyErrors,
        };
    }
    catch (cause) {
        return {
            ast: undefined,
            reasons: [cause instanceof Error ? cause.message : "Parse failed"],
            moduleOnlyErrors: [],
        };
    }
};
/** Parse ESM/CommonJS imports and dynamic imports from source bytes. */
var parseReferenceSourceImports = function (path, bytes, language) {
    if (language !== null && !exports.PARSEABLE_REFERENCE_SOURCE_LANGUAGES.has(language))
        return { relationships: [], parse_failures: [], limitations: [] };
    var source;
    try {
        source = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    }
    catch (_a) {
        return {
            relationships: [],
            parse_failures: [
                {
                    path: path,
                    parser: "utf-8",
                    reason: "Source bytes are not valid UTF-8; import targets were not parsed.",
                },
            ],
            limitations: [],
        };
    }
    var _b = parseWithBabel(path, source, language), ast = _b.ast, reasons = _b.reasons, moduleOnlyErrors = _b.moduleOnlyErrors;
    var limitations = moduleOnlyErrors.length === 0
        ? []
        : [
            "Strict-mode errors apply only if this file is an ES module: ".concat(moduleOnlyErrors.join("; ")),
        ];
    var parseFailures = reasons.map(function (reason) { return ({
        path: path,
        parser: "babel",
        reason: reason,
    }); });
    if (ast === undefined) {
        return {
            relationships: [],
            parse_failures: parseFailures,
            limitations: limitations,
        };
    }
    var relationships = [];
    extractImportDeclarations(ast.program.body, path, relationships);
    extractRequireAndDynamicImports(ast.program.body, path, relationships, (0, referenceSourceRequireBindings_js_1.unshadowedReferenceSourceRequireCalls)(ast, path));
    return {
        relationships: relationships.map(function (relationship) { return (__assign(__assign({}, relationship), { parse_state: parseFailures.length > 0 && relationship.parse_state === "parsed"
                ? "partial"
                : relationship.parse_state })); }),
        parse_failures: parseFailures,
        limitations: limitations,
    };
};
exports.parseReferenceSourceImports = parseReferenceSourceImports;
