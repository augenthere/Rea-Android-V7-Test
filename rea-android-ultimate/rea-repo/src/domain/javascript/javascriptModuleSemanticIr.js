"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.projectJavaScriptModuleSemantics = void 0;
/** Retain facts consumed by source-module and export-return composition. */
var projectJavaScriptModuleSemantics = function (ir) {
    var _a;
    var scopes = ir.scopes.filter(function (_a) {
        var kind = _a.kind;
        return kind === "program";
    });
    var programScopeId = (_a = scopes[0]) === null || _a === void 0 ? void 0 : _a.scopeId;
    var localNames = new Set(ir.moduleLinks.map(function (_a) {
        var localName = _a.localName;
        return localName;
    }));
    var callableIds = new Set(ir.moduleLinks.map(function (_a) {
        var callableId = _a.callableId;
        return callableId;
    }));
    return {
        scopes: scopes,
        bindings: ir.bindings.filter(function (_a) {
            var name = _a.name, scopeId = _a.scopeId;
            return scopeId === programScopeId && localNames.has(name);
        }),
        callables: ir.callables.filter(function (_a) {
            var callableId = _a.callableId;
            return callableIds.has(callableId);
        }),
        moduleLinks: ir.moduleLinks,
        coverage: ir.coverage,
        limitations: ir.limitations,
    };
};
exports.projectJavaScriptModuleSemantics = projectJavaScriptModuleSemantics;
