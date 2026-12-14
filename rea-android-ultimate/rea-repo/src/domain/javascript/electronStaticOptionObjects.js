"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveElectronOptionObject = exports.hasElectronOptionObjectCandidate = void 0;
var t = require("@babel/types");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptSemanticMutationInitializers_js_1 = require("./javascriptSemanticMutationInitializers.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
/** Lexical candidates alone do not establish that object contents are intact. */
var optionObjectCandidate = function (input, index) {
    if (input === undefined)
        return undefined;
    var node = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(input).node;
    var seen = new Set();
    var references = [];
    while (t.isIdentifier(node)) {
        if (seen.has(node))
            return undefined;
        seen.add(node);
        var binding = index.bindingForReferenceAt(node);
        if (binding === undefined)
            return undefined;
        var initializer = (0, javascriptSemanticState_js_1.semanticStableInitializer)(binding, index.bindings);
        if (binding.mutable ||
            binding.declarationKinds.size !== 1 ||
            !binding.declarationKinds.has("const") ||
            initializer === undefined ||
            initializer.projection.length !== 0 ||
            !(0, javascriptSemanticMutationInitializers_js_1.semanticBindingAtRead)(binding, node, index.bindings.parentsByNode)
                .hasDefiniteInitializer)
            return undefined;
        references.push(node);
        node = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(initializer.node).node;
    }
    return t.isObjectExpression(node) ? { object: node, references: references } : undefined;
};
/** Avoid building mutation facts for parameters, missing or unresolved objects. */
var hasElectronOptionObjectCandidate = function (input, index) { return optionObjectCandidate(input, index) !== undefined; };
exports.hasElectronOptionObjectCandidate = hasElectronOptionObjectCandidate;
/** Select an inert const object using the shared lexical and mutation owner. */
var resolveElectronOptionObject = function (input, site, index, propertyPath) {
    if (propertyPath === void 0) { propertyPath = []; }
    var candidate = optionObjectCandidate(input, index);
    if (candidate === undefined)
        return undefined;
    for (var _i = 0, _a = candidate.references; _i < _a.length; _i++) {
        var reference = _a[_i];
        if (index.referenceMayHaveChangedAt(site, reference, propertyPath))
            return undefined;
    }
    return candidate.object;
};
exports.resolveElectronOptionObject = resolveElectronOptionObject;
