"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.unshadowedReferenceSourceRequireCalls = void 0;
var t = require("@babel/types");
var javascriptAstValues_js_1 = require("./javascript/javascriptAstValues.js");
var javascriptSemanticAnalysis_js_1 = require("./javascript/javascriptSemanticAnalysis.js");
var javascriptSemanticRequireOrigin_js_1 = require("./javascript/javascriptSemanticRequireOrigin.js");
var javascriptSemanticTraversal_js_1 = require("./javascript/javascriptSemanticTraversal.js");
var javascriptSourceParser_js_1 = require("./javascript/javascriptSourceParser.js");
/** Recover source dependencies using the shared loader and mutation owners. */
var unshadowedReferenceSourceRequireCalls = function (file, path) {
    // Unmarked paths depend on package scope or compiler options. Preserve their
    // candidate CommonJS edges; explicit module paths have no wrapper loader.
    var wrapperMode = commonJsWrapperMode(path);
    var index = (0, javascriptSemanticTraversal_js_1.completeSemanticSteps)((0, javascriptSemanticAnalysis_js_1.indexJavaScriptBindingsWithReceiversSteps)(file.program, wrapperMode === "absent" ? undefined : "commonjs-wrapper"));
    var factoryBindings = new Set();
    var candidates = [];
    (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(file.program, {
        enter: function (node) {
            if (!t.isCallExpression(node))
                return;
            var identifier = requireCalleeIdentifier(node.callee);
            if (identifier === undefined)
                return;
            var fact = (0, javascriptSemanticRequireOrigin_js_1.semanticRequireLoaderAt)(node, index.bindings, factoryBindings);
            if (fact === "create-require" ||
                (fact === "commonjs-loader" && wrapperMode !== "absent"))
                candidates.push({ call: node, identifier: identifier });
        },
    });
    if (candidates.some(function (_a) {
        var call = _a.call;
        return !t.isIdentifier(call.callee);
    }))
        (0, javascriptSemanticTraversal_js_1.completeSemanticSteps)(index.indexMemberMutationFactsSteps());
    return new Set(candidates
        .filter(function (_a) {
        var call = _a.call, identifier = _a.identifier;
        return t.isIdentifier(call.callee) ||
            !hasPriorMemberMutation(index, call, identifier);
    })
        .map(function (_a) {
        var call = _a.call;
        return call;
    }));
};
exports.unshadowedReferenceSourceRequireCalls = unshadowedReferenceSourceRequireCalls;
var commonJsWrapperMode = function (path) {
    return path.endsWith(".cjs")
        ? "present"
        : path.endsWith(".mjs")
            ? "absent"
            : (0, javascriptSourceParser_js_1.isExplicitModuleSourcePath)(path)
                ? "absent"
                : "unknown";
};
var hasPriorMemberMutation = function (index, site, identifier) {
    var callee = site.callee;
    var property = t.isMemberExpression(callee)
        ? (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(callee.property, callee.computed)
        : undefined;
    if (property === undefined || property === null)
        return true;
    var facts = index.effectsForReferenceAt(site, identifier, [property]);
    return (!facts.memberEffectsIndexed ||
        facts.effects.some(function (_a) {
            var kind = _a.kind, timing = _a.timing;
            return (kind === "member-write" || kind === "escape") && timing !== "after";
        }));
};
var requireCalleeIdentifier = function (callee) {
    if (t.isIdentifier(callee, { name: "require" }))
        return callee;
    if (!t.isMemberExpression(callee) ||
        !t.isIdentifier(callee.object, { name: "require" }) ||
        ((!t.isIdentifier(callee.property) || callee.computed) &&
            !t.isStringLiteral(callee.property)))
        return undefined;
    var propertyName = t.isIdentifier(callee.property)
        ? callee.property.name
        : t.isStringLiteral(callee.property)
            ? callee.property.value
            : undefined;
    return propertyName === "resolve" || propertyName === "main"
        ? callee.object
        : undefined;
};
