"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.javascriptBootstrapAt = void 0;
var t = require("@babel/types");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
var javascriptSemanticTraversal_js_1 = require("./javascriptSemanticTraversal.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
/** Recognize syntax, never invoke a bootstrap or infer it from variable names. */
var javascriptBootstrapAt = function (call, state) {
    var _a;
    if ((!t.isFunctionExpression(call.callee) &&
        !t.isArrowFunctionExpression(call.callee)) ||
        !t.isBlockStatement(call.callee.body) ||
        (0, javascriptAstValues_js_1.runtimeFunctionParameters)(call.callee).length !== 0 ||
        call.arguments.length !== 0)
        return undefined;
    var body = call.callee.body;
    var tables = new Map();
    for (var _i = 0, _b = body.body; _i < _b.length; _i++) {
        var statement = _b[_i];
        if (!t.isVariableDeclaration(statement))
            continue;
        for (var _c = 0, _d = statement.declarations; _c < _d.length; _c++) {
            var declaration = _d[_c];
            if (t.isIdentifier(declaration.id) &&
                t.isObjectExpression(declaration.init) &&
                declaration.init.properties.length > 0 &&
                declaration.init.properties.every(function (property) { return (0, javascriptStaticAnalysisHelpers_js_1.moduleFactory)(property) !== undefined; })) {
                var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, declaration.id, declaration.id.name);
                if (binding !== undefined &&
                    ((_a = (0, javascriptSemanticState_js_1.semanticStableInitializer)(binding, state)) === null || _a === void 0 ? void 0 : _a.node) === declaration.init)
                    tables.set(binding.bindingId, declaration.init);
            }
        }
    }
    if (tables.size === 0)
        return undefined;
    var _loop_1 = function (loader) {
        if (!t.isFunctionDeclaration(loader) ||
            loader.id === null ||
            loader.id === undefined ||
            (0, javascriptAstValues_js_1.runtimeFunctionParameters)(loader).length !== 1)
            return "continue";
        var parameter = (0, javascriptAstValues_js_1.runtimeFunctionParameters)(loader)[0];
        if (!t.isIdentifier(parameter))
            return "continue";
        var loaderName = loader.id.name;
        var loaderBindingId = bindingId(state, loader.id);
        var parameterBindingId = bindingId(state, parameter);
        if (loaderBindingId === undefined || parameterBindingId === undefined)
            return "continue";
        var tableBindingId;
        (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(loader.body, {
            enter: function (node, _parent, ancestors) {
                if (!t.isCallExpression(node) ||
                    ancestors().some(function (node) { return t.isFunction(node); }))
                    return;
                var candidate = dispatchedTableBinding(node, loaderBindingId, parameterBindingId, state);
                if (candidate !== undefined && tables.has(candidate))
                    tableBindingId = candidate;
            },
        });
        var table = tableBindingId === undefined ? undefined : tables.get(tableBindingId);
        if (table !== undefined && tableBindingId !== undefined)
            return { value: { body: body, table: table, loaderName: loaderName, loaderBindingId: loaderBindingId, tableBindingId: tableBindingId } };
    };
    for (var _e = 0, _f = body.body; _e < _f.length; _e++) {
        var loader = _f[_e];
        var state_1 = _loop_1(loader);
        if (typeof state_1 === "object")
            return state_1.value;
    }
    return undefined;
};
exports.javascriptBootstrapAt = javascriptBootstrapAt;
var dispatchedTableBinding = function (call, loaderBindingId, keyBindingId, state) {
    var member = call.callee;
    var viaCall = t.isMemberExpression(member) &&
        (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(member.property, member.computed) === "call";
    var dispatch = viaCall && t.isMemberExpression(member) ? member.object : member;
    if (!t.isMemberExpression(dispatch) ||
        !dispatch.computed ||
        !t.isIdentifier(dispatch.object) ||
        !t.isIdentifier(dispatch.property) ||
        bindingId(state, dispatch.property) !== keyBindingId)
        return undefined;
    var args = viaCall ? call.arguments.slice(1) : call.arguments;
    var module = args[0], exports = args[1], require = args[2];
    if (args.length !== 3 ||
        !t.isIdentifier(module) ||
        bindingId(state, module) === undefined ||
        !t.isMemberExpression(exports) ||
        !t.isIdentifier(exports.object) ||
        bindingId(state, exports.object) !== bindingId(state, module) ||
        (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(exports.property, exports.computed) !==
            "exports" ||
        !t.isIdentifier(require) ||
        bindingId(state, require) !== loaderBindingId)
        return undefined;
    if (viaCall &&
        (!t.isNode(call.arguments[0]) ||
            !t.isNodesEquivalent(call.arguments[0], exports)))
        return undefined;
    return bindingId(state, dispatch.object);
};
var bindingId = function (state, identifier) { var _a; return (_a = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, identifier, identifier.name)) === null || _a === void 0 ? void 0 : _a.bindingId; };
