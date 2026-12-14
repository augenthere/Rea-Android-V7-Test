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
exports.inspectEsbuildWrapper = exports.inspectBundlerBootstrap = exports.inspectBundlerRegistration = void 0;
var t = require("@babel/types");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptBootstrap_js_1 = require("./javascriptBootstrap.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
var javascriptSemanticRequireOrigin_js_1 = require("./javascriptSemanticRequireOrigin.js");
var javascriptSemanticTraversal_js_1 = require("./javascriptSemanticTraversal.js");
var javascriptAstFingerprint_js_1 = require("./javascriptAstFingerprint.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var javascriptStaticAnalysisFindings_js_1 = require("./javascriptStaticAnalysisFindings.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
var javascriptStaticAnalysisTypes_js_1 = require("./javascriptStaticAnalysisTypes.js");
/** Inspect a bundler registration call and recover its module table. */
var inspectBundlerRegistration = function (source, call, accumulator, bindings) {
    var runtime = (0, javascriptStaticAnalysisHelpers_js_1.chunkRuntime)(call);
    var entry = call.arguments[0];
    if (runtime === undefined || !t.isArrayExpression(entry))
        return;
    var chunkIds = entry.elements[0];
    var table = entry.elements[1];
    var runtimeValue = runtimeMetadata(entry.elements[2], bindings, accumulator);
    if (!t.isArrayExpression(chunkIds) || !t.isObjectExpression(table))
        return;
    var recovered = recoverBundlerModules(source, table, accumulator, {
        runtime: runtime,
        bindings: bindings,
    });
    var chunkKeys = (0, javascriptStaticAnalysisHelpers_js_1.staticArrayValues)(chunkIds);
    accumulator.unknownFindings += chunkKeys.unknown;
    accumulator.unknownFindings +=
        runtimeValue.unknownEntryModuleKeys +
            runtimeValue.unknownAsyncChunkKeys +
            recovered.unknownAsyncChunkKeys;
    var asyncChunkKeys = uniqueValues(__spreadArray(__spreadArray([], runtimeValue.asyncChunkKeys, true), recovered.asyncChunkKeys, true));
    var registration = {
        bundler: runtime.toLowerCase().includes("rspack")
            ? "rspack"
            : "webpack",
        runtime: runtime,
        chunk_keys: chunkKeys.values,
        unknown_chunk_keys: chunkKeys.unknown,
        runtime_require_name: runtimeValue.requireName,
        // A name appearing in the source does not establish cache behavior or
        // associate it with this registration. Until the analyzed runtime body
        // proves cache reads and writes, preserve the honest unknown state.
        runtime_module_cache_status: "not-observed",
        entry_module_keys: runtimeValue.entryModuleKeys,
        unknown_entry_module_keys: runtimeValue.unknownEntryModuleKeys,
        async_chunk_keys: asyncChunkKeys.values,
        unknown_async_chunk_keys: runtimeValue.unknownAsyncChunkKeys + recovered.unknownAsyncChunkKeys,
        modules: recovered.modules.sort(function (left, right) {
            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.module_key, right.module_key);
        }),
        location: (0, javascriptStaticAnalysisHelpers_js_1.range)(call),
    };
    (0, javascriptStaticAnalysisFindings_js_1.addFindingOnce)(accumulator, "registration\0".concat((0, javascriptStaticAnalysisHelpers_js_1.registrationKey)(registration)), function () { return accumulator.registrations.push(registration); });
};
exports.inspectBundlerRegistration = inspectBundlerRegistration;
/** Recover standalone Webpack tables whose factories are called by a local loader. */
var inspectBundlerBootstrap = function (source, call, accumulator, bindings) {
    var _a, _b;
    var bootstrap = (0, javascriptBootstrap_js_1.javascriptBootstrapAt)(call, bindings);
    if (bootstrap === undefined)
        return;
    var runtime = "webpack-bootstrap@".concat(String((_a = call.start) !== null && _a !== void 0 ? _a : 0));
    var recovered = recoverBundlerModules(source, bootstrap.table, accumulator, { runtime: runtime, bindings: bindings });
    var entries = [];
    var unknownEntries = 0;
    (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(bootstrap.body, {
        enter: function (node, _parent, ancestors) {
            var _a;
            if (!t.isCallExpression(node) ||
                ancestors().some(function (node) { return t.isFunction(node); }) ||
                !t.isIdentifier(node.callee) ||
                ((_a = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(bindings, node.callee, node.callee.name)) === null || _a === void 0 ? void 0 : _a.bindingId) !== bootstrap.loaderBindingId)
                return;
            var value = (0, javascriptStaticAnalysisHelpers_js_1.argumentValue)(node.arguments[0]);
            if (value === undefined)
                unknownEntries++;
            else
                entries.push(value);
        },
    });
    var registration = {
        bundler: "webpack",
        runtime: runtime,
        chunk_keys: ["bootstrap@".concat(String((_b = call.start) !== null && _b !== void 0 ? _b : 0))],
        unknown_chunk_keys: 0,
        runtime_require_name: bootstrap.loaderName,
        runtime_module_cache_status: "not-observed",
        entry_module_keys: uniqueValues(entries).values,
        unknown_entry_module_keys: unknownEntries,
        async_chunk_keys: recovered.asyncChunkKeys,
        unknown_async_chunk_keys: recovered.unknownAsyncChunkKeys,
        modules: recovered.modules.sort(function (left, right) {
            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.module_key, right.module_key);
        }),
        location: (0, javascriptStaticAnalysisHelpers_js_1.range)(call),
    };
    accumulator.unknownFindings +=
        unknownEntries + recovered.unknownAsyncChunkKeys;
    (0, javascriptStaticAnalysisFindings_js_1.addFindingOnce)(accumulator, "registration\0".concat((0, javascriptStaticAnalysisHelpers_js_1.registrationKey)(registration)), function () { return accumulator.registrations.push(registration); });
};
exports.inspectBundlerBootstrap = inspectBundlerBootstrap;
/** Inspect esbuild helper wrappers and recover their literal module tables. */
var inspectEsbuildWrapper = function (source, call, accumulator, bindings) {
    var _a;
    var name = (0, javascriptStaticAnalysisHelpers_js_1.calleeName)(call.callee);
    var wrapperKind = name === "__commonJS" || name.endsWith(".__commonJS")
        ? "commonjs"
        : name === "__esm" || name.endsWith(".__esm")
            ? "esm"
            : null;
    var table = call.arguments[0];
    if (wrapperKind === null || !t.isObjectExpression(table))
        return;
    var runtime = "esbuild-".concat(wrapperKind);
    var recovered = recoverBundlerModules(source, table, accumulator, {
        runtime: runtime,
        bindings: bindings,
    });
    if (recovered.modules.length === 0)
        return;
    accumulator.unknownFindings += recovered.unknownAsyncChunkKeys;
    var registration = {
        bundler: "esbuild",
        runtime: runtime,
        chunk_keys: ["".concat(wrapperKind, "@").concat(String((_a = call.start) !== null && _a !== void 0 ? _a : 0))],
        unknown_chunk_keys: 0,
        runtime_require_name: null,
        runtime_module_cache_status: "not-observed",
        entry_module_keys: [],
        unknown_entry_module_keys: 0,
        async_chunk_keys: recovered.asyncChunkKeys,
        unknown_async_chunk_keys: recovered.unknownAsyncChunkKeys,
        modules: recovered.modules.sort(function (left, right) {
            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.module_key, right.module_key);
        }),
        location: (0, javascriptStaticAnalysisHelpers_js_1.range)(call),
    };
    (0, javascriptStaticAnalysisFindings_js_1.addFindingOnce)(accumulator, "registration\0".concat((0, javascriptStaticAnalysisHelpers_js_1.registrationKey)(registration)), function () { return accumulator.registrations.push(registration); });
};
exports.inspectEsbuildWrapper = inspectEsbuildWrapper;
var recoverBundlerModules = function (source, table, accumulator, context) {
    var modules = [];
    var asyncChunkKeys = [];
    var unknownAsyncChunkKeys = 0;
    for (var _i = 0, _a = table.properties; _i < _a.length; _i++) {
        var property = _a[_i];
        var recovered = recoverBundlerModule(source, property, accumulator, context);
        if (recovered === null)
            continue;
        modules.push(recovered.module);
        asyncChunkKeys.push.apply(asyncChunkKeys, recovered.asyncChunkKeys);
        unknownAsyncChunkKeys += recovered.unknownAsyncChunkKeys;
    }
    return {
        modules: modules,
        asyncChunkKeys: asyncChunkKeys,
        unknownAsyncChunkKeys: unknownAsyncChunkKeys,
    };
};
var recoverBundlerModule = function (source, property, accumulator, context) {
    var _a, _b;
    var runtime = context.runtime, bindings = context.bindings;
    var factory = (0, javascriptStaticAnalysisHelpers_js_1.moduleFactory)(property);
    if (factory === undefined)
        return null;
    var key = (0, javascriptStaticAnalysisHelpers_js_1.modulePropertyName)(property);
    if (key.startsWith("[computed@") || key.startsWith("[unknown@"))
        accumulator.unknownFindings += 1;
    var fingerprint = (0, javascriptAstFingerprint_js_1.fingerprintJavaScriptAst)(factory);
    var exportsValue = (0, javascriptAstFingerprint_js_1.collectJavaScriptExports)(factory, bindings);
    var requireName = (0, javascriptStaticAnalysisHelpers_js_1.factoryRequireName)(factory);
    var requireParameter = (0, javascriptAstValues_js_1.runtimeFunctionParameters)(factory)[2];
    var requireBindingId = t.isIdentifier(requireParameter)
        ? ((_b = (_a = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(bindings, requireParameter, requireParameter.name)) === null || _a === void 0 ? void 0 : _a.bindingId) !== null && _b !== void 0 ? _b : null)
        : null;
    if (requireBindingId !== null)
        accumulator.factoryRequireBindingIds.add(requireBindingId);
    var asyncChunks = collectBundlerAsyncChunkKeys(factory, requireBindingId, bindings);
    if (typeof factory.start === "number" && typeof factory.end === "number") {
        var moduleRange = {
            start: factory.start,
            end: factory.end,
            key: key,
            runtime: runtime,
            requireName: requireName,
        };
        accumulator.moduleRangeIndex.add(moduleRange);
    }
    return {
        module: {
            module_key: key,
            factory_require_name: requireName,
            source_sha256: (0, javascriptStaticAnalysisHelpers_js_1.sha256Text)((0, javascriptStaticAnalysisHelpers_js_1.sourceSlice)(source, factory)),
            structural_fingerprint_sha256: fingerprint,
            structural_fingerprint_algorithm: javascriptStaticAnalysisTypes_js_1.JAVASCRIPT_AST_FINGERPRINT_ALGORITHM,
            exports: exportsValue.values,
            location: (0, javascriptStaticAnalysisHelpers_js_1.range)(factory),
        },
        asyncChunkKeys: asyncChunks.values,
        unknownAsyncChunkKeys: asyncChunks.unknown,
    };
};
var runtimeMetadata = function (node, bindings, accumulator) {
    var _a, _b;
    if (!isBundlerFunction(node))
        return {
            requireName: null,
            entryModuleKeys: [],
            unknownEntryModuleKeys: node === null || node === undefined ? 0 : 1,
            asyncChunkKeys: [],
            unknownAsyncChunkKeys: 0,
        };
    var parameter = (0, javascriptAstValues_js_1.runtimeFunctionParameters)(node)[0];
    var requireName = t.isIdentifier(parameter) ? parameter.name : null;
    var requireBindingId = t.isIdentifier(parameter)
        ? ((_b = (_a = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(bindings, parameter, parameter.name)) === null || _a === void 0 ? void 0 : _a.bindingId) !== null && _b !== void 0 ? _b : null)
        : null;
    if (requireBindingId !== null)
        accumulator.factoryRequireBindingIds.add(requireBindingId);
    if (requireName === null)
        return {
            requireName: requireName,
            entryModuleKeys: [],
            unknownEntryModuleKeys: 1,
            asyncChunkKeys: [],
            unknownAsyncChunkKeys: 0,
        };
    var entries = collectBundlerCallArgumentValues(node, requireBindingId, bindings, null);
    var asyncChunks = collectBundlerCallArgumentValues(node, requireBindingId, bindings, "e");
    return {
        requireName: requireName,
        entryModuleKeys: entries.values,
        unknownEntryModuleKeys: entries.unknown,
        asyncChunkKeys: asyncChunks.values,
        unknownAsyncChunkKeys: asyncChunks.unknown,
    };
};
var collectBundlerAsyncChunkKeys = function (factory, requireBindingId, bindings) {
    return requireBindingId === null
        ? { values: [], unknown: 0 }
        : collectBundlerCallArgumentValues(factory, requireBindingId, bindings, "e");
};
var collectBundlerCallArgumentValues = function (factory, bindingId, bindings, member) {
    if (bindingId === null)
        return { values: [], unknown: 0 };
    var values = [];
    var unknown = 0;
    var bindingIds = new Set([bindingId]);
    (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(factory, {
        enter: function (node) {
            if (!t.isCallExpression(node) && !t.isNewExpression(node))
                return undefined;
            var loader = (0, javascriptSemanticRequireOrigin_js_1.semanticFactoryLoaderMemberAt)(node, bindings, bindingIds, member);
            if (loader === undefined)
                return undefined;
            if (loader === "unknown") {
                unknown += 1;
                return undefined;
            }
            var value = (0, javascriptStaticAnalysisHelpers_js_1.argumentValue)(node.arguments[0]);
            if (value === undefined)
                unknown += 1;
            else
                values.push(value);
            return undefined;
        },
    });
    return uniqueValues(values, unknown);
};
var isBundlerFunction = function (node) {
    return t.isFunctionExpression(node) ||
        t.isArrowFunctionExpression(node) ||
        t.isObjectMethod(node);
};
var uniqueValues = function (values, unknown) {
    if (unknown === void 0) { unknown = 0; }
    var unique = __spreadArray([], new Set(values), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
    return {
        values: unique,
        unknown: unknown,
    };
};
