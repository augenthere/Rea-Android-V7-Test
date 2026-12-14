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
exports.matchCapturedModules = exports.collectWebModuleImports = void 0;
var types_1 = require("@babel/types");
var javascriptSemanticTraversal_js_1 = require("./javascript/javascriptSemanticTraversal.js");
var javascriptSourceParser_js_1 = require("./javascript/javascriptSourceParser.js");
var javascriptModuleDeclaration_js_1 = require("./javascript/javascriptModuleDeclaration.js");
/** Collect module declarations, omitting whole-statement type-only forms. */
var collectWebModuleImports = function (source) {
    var _a, _b;
    var ast = (0, javascriptSourceParser_js_1.parseJavaScriptSource)(source);
    if (ast === null)
        return {
            imports: [],
            state: "unparseable",
            diagnostics: ["Source could not be parsed; imports are unknown."],
        };
    var imports = [];
    var add = function (kind, expression) {
        var _a, _b;
        if (expression.start === null ||
            expression.start === undefined ||
            expression.end === null ||
            expression.end === undefined ||
            expression.loc === null ||
            expression.loc === undefined)
            return;
        var specifier = (0, types_1.isStringLiteral)(expression)
            ? expression.value
            : (0, types_1.isTemplateLiteral)(expression) && expression.expressions.length === 0
                ? ((_b = (_a = expression.quasis[0]) === null || _a === void 0 ? void 0 : _a.value.cooked) !== null && _b !== void 0 ? _b : null)
                : null;
        imports.push({
            kind: kind,
            specifier: specifier,
            expression: source.slice(expression.start, expression.end),
            start: {
                offset: expression.start,
                line: expression.loc.start.line,
                column: expression.loc.start.column,
            },
            end: {
                offset: expression.end,
                line: expression.loc.end.line,
                column: expression.loc.end.column,
            },
        });
    };
    (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(ast, {
        enter: function (node) {
            if (node.type === "ImportDeclaration") {
                if ((0, javascriptModuleDeclaration_js_1.isTypeOnlyImportDeclaration)(node))
                    return;
                add("static-import", node.source);
            }
            else if (node.type === "ExportAllDeclaration" ||
                node.type === "ExportNamedDeclaration") {
                if ((0, javascriptModuleDeclaration_js_1.isTypeOnlyExportDeclaration)(node) ||
                    node.source === null ||
                    node.source === undefined)
                    return;
                add("re-export", node.source);
            }
            else if (node.type === "ImportExpression")
                add("dynamic-import", node.source);
            else if (node.type === "CallExpression" &&
                node.callee.type === "Import" &&
                node.arguments[0] !== undefined)
                add("dynamic-import", node.arguments[0]);
        },
    });
    imports.sort(function (a, b) { return a.start.offset - b.start.offset; });
    return {
        imports: imports,
        state: "parsed",
        diagnostics: __spreadArray(__spreadArray([], ((_b = (_a = ast.errors) === null || _a === void 0 ? void 0 : _a.map(function (error) { return error.message; })) !== null && _b !== void 0 ? _b : []), true), ((0, javascriptModuleDeclaration_js_1.hasUncertainTypeOnlyModuleSideEffect)(ast.program)
            ? [
                "Compiler options are unavailable; inline type-only imports or re-exports may preserve a module side-effect dependency.",
            ]
            : []), true),
    };
};
exports.collectWebModuleImports = collectWebModuleImports;
/** Match reported URLs without collapsing query or module fragment identity. */
var matchCapturedModules = function (url, scripts) {
    var transport = URL.parse(url);
    if (transport !== null)
        transport.hash = "";
    var candidates = [];
    scripts.forEach(function (script, script_index) {
        if (script.url === url)
            candidates.push({ script_index: script_index, match: "exact-reported-url", script: script });
        else if (script.source.kind === "scenario-response" &&
            (transport === null || transport === void 0 ? void 0 : transport.href) === script.url)
            candidates.push({
                script_index: script_index,
                match: "response-url-without-fragment",
                script: script,
            });
    });
    return candidates;
};
exports.matchCapturedModules = matchCapturedModules;
