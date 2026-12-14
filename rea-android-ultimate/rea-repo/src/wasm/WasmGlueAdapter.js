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
exports.associateWasmGlue = void 0;
var node_path_1 = require("node:path");
var t = require("@babel/types");
var javascriptSourceParser_js_1 = require("../domain/javascript/javascriptSourceParser.js");
var javascriptSemanticTraversal_js_1 = require("../domain/javascript/javascriptSemanticTraversal.js");
var callerPath_js_1 = require("../filesystem/callerPath.js");
/** Associate visible literals with selected candidates without asserting data flow or URL identity. */
var associateWasmGlue = function (source, path, candidates) {
    // Babel requires a hashbang at offset zero. Removing only its preceding BOM
    // leaves reference coordinates intact: all code starts on a later line.
    var file = (0, javascriptSourceParser_js_1.parseJavaScriptSource)(source.startsWith("\uFEFF#!") ? source.slice(1) : source);
    var references = [];
    if (file === null)
        return { parse_status: "failed", references: references };
    (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(file, {
        enter: function (node) {
            var _a, _b, _c;
            // Babel retains the source spelling in DirectiveLiteral.value, while
            // extra.expressionValue is the same cooked value used by StringLiteral.
            var directiveValue = t.isDirectiveLiteral(node)
                ? (_a = node.extra) === null || _a === void 0 ? void 0 : _a.expressionValue
                : undefined;
            var value = t.isStringLiteral(node)
                ? node.value
                : typeof directiveValue === "string"
                    ? directiveValue
                    : t.isTemplateLiteral(node) && node.expressions.length === 0
                        ? (_b = node.quasis[0]) === null || _b === void 0 ? void 0 : _b.value.cooked
                        : undefined;
            if (value === undefined ||
                value === null ||
                !/\.wasm(?:[?#].*)?$/iu.test(value) ||
                node.loc == null)
                return;
            var stripped = (_c = value.split(/[?#]/u)[0]) !== null && _c !== void 0 ? _c : value;
            var local = !/^[a-z][a-z\d+.-]*:|^\/\//iu.test(value) &&
                !value.startsWith("/") &&
                !/[?#]/u.test(value);
            // Compare through the caller-path owner so `.` spellings match and a
            // symlink followed by `..` is never collapsed onto a sibling.
            var target = local
                ? (0, callerPath_js_1.absoluteCallerPath)(value, { cwd: (0, node_path_1.dirname)(path) })
                : undefined;
            var exact = target === undefined
                ? []
                : candidates.filter(function (candidate) { return (0, callerPath_js_1.absoluteCallerPath)(candidate) === target; });
            var matches = exact.length > 0
                ? exact
                : candidates.filter(function (candidate) { return (0, node_path_1.basename)(candidate) === (0, node_path_1.basename)(stripped); });
            references.push({
                value: value,
                line: node.loc.start.line,
                column: node.loc.start.column,
                candidate_paths: __spreadArray([], matches, true),
                association: exact.length > 0
                    ? "local-path-candidate"
                    : matches.length > 0
                        ? "basename-candidates"
                        : "unresolved",
                evidence_kind: "static-literal",
            });
        },
    });
    return {
        parse_status: file.errors.length === 0 ? "complete" : "partial",
        references: references,
    };
};
exports.associateWasmGlue = associateWasmGlue;
