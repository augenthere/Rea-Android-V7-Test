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
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.addSourceMapDirectives = exports.addReference = exports.inspectRoleProperty = exports.inspectRouteProperty = exports.inspectRpcNode = exports.finishPartialNetworkEndpoints = exports.indexVitePreloadDependencyTable = exports.inspectCall = void 0;
exports.finishRpcScanSteps = finishRpcScanSteps;
var t = require("@babel/types");
var javascriptSemanticTraversal_js_1 = require("./javascriptSemanticTraversal.js");
var artifactPathSyntax_js_1 = require("../artifactPathSyntax.js");
var browserObservation_js_1 = require("../browserObservation.js");
var javascriptStaticAnalysisFindings_js_1 = require("./javascriptStaticAnalysisFindings.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
var javascriptSemanticAmbientWrites_js_1 = require("./javascriptSemanticAmbientWrites.js");
var javascriptSemanticValues_js_1 = require("./javascriptSemanticValues.js");
var javascriptSemanticMutationInitializers_js_1 = require("./javascriptSemanticMutationInitializers.js");
var javascriptSemanticRequireOrigin_js_1 = require("./javascriptSemanticRequireOrigin.js");
/** Inspect one call or new expression for references, endpoints, storage, and roles. */
var inspectCall = function (source, node, context, bindings) {
    var accumulator = context.accumulator;
    var name = (0, javascriptStaticAnalysisHelpers_js_1.calleeName)(node.callee);
    var first = (0, javascriptStaticAnalysisHelpers_js_1.stringValue)(node.arguments[0]);
    var requireCall = requireCallSpecifier(node, bindings, context);
    if (requireCall !== null)
        (0, exports.addReference)(context, {
            node: node,
            kind: "require",
            specifier: requireCall.specifier,
        });
    var chunkLoad = chunkLoadSpecifier(node, bindings, context);
    if (chunkLoad !== null)
        (0, exports.addReference)(context, {
            node: node,
            kind: "dynamic-import",
            specifier: chunkLoad.specifier,
        });
    for (var _i = 0, _a = vitePreloadDependencySpecifiers(node, name, context.vitePreloadDependencyTable, bindings); _i < _a.length; _i++) {
        var specifier = _a[_i];
        (0, exports.addReference)(context, { node: node, kind: "dynamic-import", specifier: specifier });
    }
    var worker = t.isNewExpression(node) ? node : undefined;
    var workerConstructor = worker === undefined
        ? undefined
        : workerConstructorKind(worker.callee, bindings);
    if (workerConstructor !== undefined ||
        name === "Worker" ||
        name.endsWith(".Worker"))
        (0, exports.addReference)(context, {
            node: node,
            kind: "worker",
            // A string path is relative to the document base URL in a browser and
            // to the process cwd in Node; the analyzed source's artifact location
            // establishes neither. Only `new URL(path, import.meta.url)` names a
            // location relative to this module.
            specifier: workerConstructor === undefined || worker === undefined
                ? undefined
                : moduleUrlSpecifier(worker, bindings),
        });
    // Service worker strings also use the document base URL. The complete called
    // path must retain its platform identity, including the register method.
    if (!t.isNewExpression(node) &&
        (0, javascriptSemanticAmbientWrites_js_1.isUnmodifiedGlobalReference)(node.callee, bindings, [
            "navigator",
            "serviceWorker",
            "register",
        ]))
        (0, exports.addReference)(context, {
            node: node,
            kind: "service-worker",
            specifier: moduleUrlSpecifier(node, bindings),
        });
    inspectEndpointCall(node, name, first, context, bindings);
    inspectStorageCall(node, name, first, context);
    if (first === "audio" || first === "video")
        noteMediaElementPreloads(node, accumulator);
    if ((name === "loadFile" || name.endsWith(".loadFile")) &&
        first !== undefined)
        (0, javascriptStaticAnalysisFindings_js_1.addLocatedFinding)(context, {
            collection: accumulator.roles,
            key: "role\0renderer\0".concat(first),
            node: node,
            value: {
                role: "renderer",
                path: first,
                resolution_context: "filesystem-expression",
                mechanism: "call:".concat(name),
                module_key: null,
                location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
            },
        });
    if ((name === "loadURL" || name.endsWith(".loadURL")) && first !== undefined)
        (0, javascriptStaticAnalysisFindings_js_1.addLocatedFinding)(context, {
            collection: accumulator.roles,
            key: "role\0renderer\0".concat(first),
            node: node,
            value: {
                role: "renderer",
                path: first,
                resolution_context: "module-specifier",
                mechanism: "call:".concat(name),
                module_key: null,
                location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
            },
        });
};
exports.inspectCall = inspectCall;
var moduleUrlSpecifier = function (call, bindings) {
    var argumentExpression = (0, javascriptStaticAnalysisHelpers_js_1.argumentNode)(call.arguments[0]);
    if (argumentExpression === undefined)
        return undefined;
    var node = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(argumentExpression).node;
    if (!t.isNewExpression(node))
        return undefined;
    var callee = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node.callee).node;
    if (!(0, javascriptSemanticAmbientWrites_js_1.isUnmodifiedGlobalReference)(callee, bindings, "URL") ||
        !(0, javascriptSemanticAmbientWrites_js_1.isUnmodifiedImportMetaUrl)((0, javascriptStaticAnalysisHelpers_js_1.argumentNode)(node.arguments[1]), bindings))
        return undefined;
    var specifier = (0, javascriptStaticAnalysisHelpers_js_1.stringValue)(node.arguments[0]);
    if (specifier === undefined)
        return undefined;
    var pathname = (0, artifactPathSyntax_js_1.stripQueryAndFragment)(specifier);
    // The module URL's scheme and filesystem/origin root are unavailable. Only
    // relative pathnames can establish a location within the artifact; retain
    // rooted paths and paths requiring URL text normalization as expressions.
    // Malformed percent escapes survive HTTP URL parsing but cannot be converted
    // from a file URL to a Node Worker path. Without the base scheme, keep that
    // ambiguity unknown; query and fragment bytes do not affect pathname lookup.
    return pathname.length > 0 &&
        !pathname.startsWith("/") &&
        !/%(?![0-9a-f]{2})/iu.test(pathname) &&
        (0, artifactPathSyntax_js_1.stripQueryAndFragment)((0, artifactPathSyntax_js_1.htmlUrlText)(specifier)) === pathname
        ? specifier
        : undefined;
};
var workerConstructorKind = function (callee, bindings) {
    var _a;
    var node = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(callee).node;
    var member = t.isMemberExpression(node) &&
        (0, javascriptAstValues_js_1.semanticStaticPropertyName)(node.property, node.computed) === "Worker";
    var root = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(member ? node.object : node).node;
    if (!t.isIdentifier(root))
        return undefined;
    var browserGlobal = member
        ? ["globalThis", "window", "self"].includes(root.name)
        : root.name === "Worker";
    if (browserGlobal && (0, javascriptSemanticAmbientWrites_js_1.isUnmodifiedGlobalReference)(node, bindings, "Worker"))
        return "browser";
    var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(bindings, root, root.name);
    var origin = ((_a = binding === null || binding === void 0 ? void 0 : binding.directOrigins) !== null && _a !== void 0 ? _a : [])[0];
    // Named ESM exports and module namespace exports are read-only. Default
    // imports and CommonJS objects can replace Worker, so their identity is unknown.
    return (binding === null || binding === void 0 ? void 0 : binding.runtimeImport) === true &&
        binding.definitions.length === 1 &&
        binding.directOrigins.length === 1 &&
        origin !== undefined &&
        (origin.specifier === "worker_threads" ||
            origin.specifier === "node:worker_threads") &&
        (member
            ? origin.importedPath.length === 0
            : origin.importedPath.length === 1 && origin.importedPath[0] === "Worker")
        ? "node"
        : undefined;
};
// Element factories such as jsx("audio", props) and createElement("video",
// props) carry the HTML media `preload` hint ("none", "metadata", "auto"),
// which never names an Electron preload script.
var noteMediaElementPreloads = function (node, accumulator) {
    var props = node.arguments[1];
    if (!t.isObjectExpression(props))
        return;
    for (var _i = 0, _a = props.properties; _i < _a.length; _i++) {
        var property = _a[_i];
        if (t.isObjectProperty(property) &&
            (0, javascriptAstValues_js_1.semanticStaticPropertyName)(property.key, property.computed) === "preload")
            accumulator.mediaElementPreloads.add(property);
    }
};
var requireCallSpecifier = function (node, bindings, context) {
    var bareRequire = t.isIdentifier(node.callee, { name: "require" });
    if (bareRequire) {
        var loader = (0, javascriptSemanticRequireOrigin_js_1.semanticRequireLoaderAt)(node, bindings, context.accumulator.factoryRequireBindingIds);
        if (loader === "local")
            return null;
        if (loader === "unknown")
            context.accumulator.unknownFindings += 1;
        return {
            specifier: loader === "unknown" ? undefined : (0, javascriptStaticAnalysisHelpers_js_1.argumentValue)(node.arguments[0]),
        };
    }
    var factoryLoader = (0, javascriptSemanticRequireOrigin_js_1.semanticFactoryRequireLoaderAt)(node, bindings, context.accumulator.factoryRequireBindingIds);
    if (factoryLoader === "factory-loader")
        return {
            specifier: (0, javascriptStaticAnalysisHelpers_js_1.argumentValue)(node.arguments[t.isMemberExpression((0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node.callee).node) ||
                t.isOptionalMemberExpression((0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node.callee).node)
                ? 1
                : 0]),
        };
    if (factoryLoader === "unknown") {
        context.accumulator.unknownFindings += 1;
        return { specifier: undefined };
    }
    return null;
};
var chunkLoadSpecifier = function (node, bindings, context) {
    var loader = (0, javascriptSemanticRequireOrigin_js_1.semanticFactoryLoaderMemberAt)(node, bindings, context.accumulator.factoryRequireBindingIds, "e");
    if (loader === undefined)
        return null;
    if (loader === "unknown")
        return { specifier: undefined };
    return { specifier: (0, javascriptStaticAnalysisHelpers_js_1.prefixedArgument)("chunk:", node.arguments[0]) };
};
var vitePreloadDependencySpecifiers = function (node, name, table, bindings) {
    if (name !== "__vite__mapDeps" ||
        table === null ||
        !t.isArrayExpression(node.arguments[0]))
        return [];
    var indexes = node.arguments[0].elements;
    // Explicit cache overrides change which table the helper reads. Retain the
    // call slots as unknown unless every override is statically undefined.
    if (!node.arguments
        .slice(1)
        .every(function (argument) { return isExplicitDefaultArgument(argument, bindings); }))
        return indexes.map(function () { return undefined; });
    return indexes.map(function (element) {
        if (element === null || !t.isNumericLiteral(element))
            return undefined;
        var index = element.value;
        return Number.isSafeInteger(index) && index >= 0 ? table[index] : undefined;
    });
};
var isExplicitDefaultArgument = function (argument, bindings) {
    if (!t.isNode(argument))
        return false;
    var value = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(argument).node;
    return ((t.isUnaryExpression(value) && value.operator === "void") ||
        (t.isIdentifier(value, { name: "undefined" }) &&
            (0, javascriptSemanticAmbientWrites_js_1.isUnmodifiedGlobalReference)(value, bindings, "undefined")));
};
/** Index the canonical Vite helper's cache initializer from parsed syntax. */
var indexVitePreloadDependencyTable = function (program) {
    var helpers = [];
    (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(program, {
        enter: function (node) {
            var _a;
            if (t.isFunctionDeclaration(node) && ((_a = node.id) === null || _a === void 0 ? void 0 : _a.name) === "__vite__mapDeps")
                helpers.push(node);
            else if (t.isVariableDeclarator(node) &&
                t.isIdentifier(node.id, { name: "__vite__mapDeps" })) {
                var init = node.init;
                if (t.isFunctionExpression(init) || t.isArrowFunctionExpression(init))
                    helpers.push(init);
            }
        },
    });
    if (helpers.length !== 1)
        return null;
    var helper = helpers[0];
    if (helper === undefined)
        return null;
    var mapParameter = helper.params[1];
    var mapIdentifier = t.isAssignmentPattern(mapParameter)
        ? mapParameter.left
        : mapParameter;
    if (!t.isIdentifier(mapIdentifier))
        return [];
    var tables = [];
    (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(helper, {
        skip: function (node) { return t.isFunction(node); },
        enter: function (node) {
            if (t.isAssignmentExpression(node) &&
                node.operator === "=" &&
                (t.isMemberExpression(node.left) ||
                    t.isOptionalMemberExpression(node.left)) &&
                t.isIdentifier(node.left.object, { name: mapIdentifier.name }) &&
                (0, javascriptAstValues_js_1.semanticStaticPropertyName)(node.left.property, node.left.computed) ===
                    "f" &&
                t.isArrayExpression(node.right))
                tables.push(node.right);
        },
    });
    if (tables.length !== 1)
        return [];
    var table = tables[0];
    if (table === undefined)
        return [];
    var dependencies = table.elements.map(function (element) {
        return element === null || t.isSpreadElement(element)
            ? undefined
            : (0, javascriptStaticAnalysisHelpers_js_1.stringValue)(element);
    });
    var escapedOrMutated = false;
    (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(program, {
        skip: function (node) { return node === helper; },
        enter: function (node, parent) {
            if (!t.isIdentifier(node, { name: "__vite__mapDeps" }))
                return;
            if ((parent === helper &&
                t.isFunctionDeclaration(parent) &&
                parent.id === node) ||
                (t.isVariableDeclarator(parent) &&
                    parent.init === helper &&
                    parent.id === node))
                return;
            if ((t.isCallExpression(parent) || t.isOptionalCallExpression(parent)) &&
                parent.callee === node)
                return;
            escapedOrMutated = true;
        },
    });
    return escapedOrMutated ? dependencies.map(function () { return undefined; }) : dependencies;
};
exports.indexVitePreloadDependencyTable = indexVitePreloadDependencyTable;
var inspectEndpointCall = function (node, name, first, context, bindings) {
    var _a, _b;
    var route = javascriptStaticAnalysisHelpers_js_1.STATIC_ROUTE_CALL_NAMES.some(function (candidate) { return name === candidate || name.endsWith(".".concat(candidate)); });
    if (route && first !== undefined)
        addEndpoint(context, {
            node: node,
            kind: "route",
            value: first,
            mechanism: "call:".concat(name),
        });
    if (isKnownNetworkRequest(node, bindings)) {
        var target = (0, javascriptStaticAnalysisHelpers_js_1.argumentNode)(node.arguments[0]);
        if (target === undefined)
            return;
        var literal = (0, javascriptStaticAnalysisHelpers_js_1.stringValue)(target);
        if (literal !== undefined) {
            addEndpoint(context, {
                node: node,
                kind: "network",
                value: literal,
                mechanism: "call:".concat(name),
            });
            return;
        }
        var reference = requestReferenceNode(target);
        var unwrapped = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(reference).node;
        if (t.isIdentifier(unwrapped) ||
            t.isMemberExpression(unwrapped) ||
            t.isOptionalMemberExpression(unwrapped)) {
            context.accumulator.pendingNetworkCalls.push({ node: node, name: name });
            return;
        }
        addPartialNetworkEndpoint(context, node, name, target);
        return;
    }
    // A local or shadowed function with a familiar network name is not a known
    // browser request API. Do not let the literal fallback turn it into one.
    if (isNetworkRequestSpelling(name))
        return;
    var receiverFact = (_a = context.openReceiverFacts) === null || _a === void 0 ? void 0 : _a.get((_b = node.start) !== null && _b !== void 0 ? _b : -1);
    var endpoint = (0, javascriptStaticAnalysisHelpers_js_1.endpointArgument)(name, node.arguments, node.callee, receiverFact);
    if (endpoint !== undefined)
        addEndpoint(context, __assign({ node: node, kind: "network", value: endpoint.value, mechanism: "call:".concat(name) }, (endpoint.kind === "candidate" ? { interpretation: "candidate" } : {})));
};
var isNetworkRequestSpelling = function (name) {
    return name === "fetch" ||
        name === "WebSocket" ||
        name === "EventSource" ||
        name === "sendBeacon" ||
        name === "window.fetch" ||
        name === "globalThis.fetch" ||
        name === "self.fetch" ||
        name === "navigator.sendBeacon";
};
/** Confirm that the call resolves to a built-in network API at this source site. */
var isKnownNetworkRequest = function (node, bindings) {
    if ((t.isCallExpression(node) || t.isOptionalCallExpression(node)) &&
        (0, javascriptSemanticAmbientWrites_js_1.isUnmodifiedGlobalReference)(node.callee, bindings, "fetch"))
        return true;
    if (t.isNewExpression(node) &&
        ((0, javascriptSemanticAmbientWrites_js_1.isUnmodifiedGlobalReference)(node.callee, bindings, "WebSocket") ||
            (0, javascriptSemanticAmbientWrites_js_1.isUnmodifiedGlobalReference)(node.callee, bindings, "EventSource")))
        return true;
    return ((t.isCallExpression(node) || t.isOptionalCallExpression(node)) &&
        (0, javascriptSemanticAmbientWrites_js_1.isUnmodifiedGlobalReference)(node.callee, bindings, [
            "navigator",
            "sendBeacon",
        ]));
};
/** Finish queued targets after shared member-mutation facts are indexed. */
var finishPartialNetworkEndpoints = function (context, bindings, index) {
    for (var _i = 0, _a = context.accumulator.pendingNetworkCalls; _i < _a.length; _i++) {
        var _b = _a[_i], node = _b.node, name_1 = _b.name;
        var target = (0, javascriptStaticAnalysisHelpers_js_1.argumentNode)(node.arguments[0]);
        if (target === undefined)
            continue;
        var resolved = resolvedRequestTarget(target, node, bindings, index);
        if (resolved !== undefined)
            addEndpoint(context, {
                node: node,
                kind: "network",
                value: resolved,
                mechanism: "call:".concat(name_1),
            });
        else
            addPartialNetworkEndpoint(context, node, name_1, target);
    }
    context.accumulator.pendingNetworkCalls.length = 0;
    context.accumulator.endpoints.sort(function (left, right) { return left.offset - right.offset; });
};
exports.finishPartialNetworkEndpoints = finishPartialNetworkEndpoints;
var addPartialNetworkEndpoint = function (context, node, name, target) {
    return addEndpoint(context, {
        node: node,
        kind: "network",
        // Partial values preserve the original expression text, byte for byte.
        value: (0, javascriptStaticAnalysisHelpers_js_1.sourceSlice)(context.source, target),
        mechanism: "call:".concat(name),
        resolution: "partial",
    });
};
var resolvedRequestTarget = function (node, site, bindings, index) {
    var reference = requestReferenceNode(node);
    // A toString result is selected before the enclosing request invocation.
    var expression = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
    var capture = reference === expression ? site : expression;
    if (index.referenceMayHaveChangedAt(capture, reference))
        return undefined;
    if (!requestInitializerPrecedesSite(reference, capture, bindings, index))
        return undefined;
    var evaluated = (0, javascriptSemanticValues_js_1.evaluateSemanticExpression)(node, bindings);
    if (evaluated.status === "literal" && typeof evaluated.value === "string")
        return evaluated.value;
    return urlObjectRequestTarget(node, capture, bindings, index);
};
var requestInitializerPrecedesSite = function (reference, site, bindings, index) {
    var binding = index.bindingForReferenceAt(reference);
    var initializer = (0, javascriptSemanticState_js_1.semanticStableInitializer)(binding, bindings);
    return (initializer !== undefined &&
        (0, javascriptSemanticMutationInitializers_js_1.semanticTopLevelEffectFollowsCapture)(initializer.node, site, bindings.parentsByNode));
};
var requestReferenceNode = function (node) {
    var target = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
    if ((t.isCallExpression(target) || t.isOptionalCallExpression(target)) &&
        target.arguments.length === 0) {
        var callee = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(target.callee).node;
        if ((t.isMemberExpression(callee) || t.isOptionalMemberExpression(callee)) &&
            (0, javascriptAstValues_js_1.semanticStaticPropertyName)(callee.property, callee.computed) ===
                "toString")
            return (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(callee.object).node;
    }
    return target;
};
/** Resolve an immutable URL object or alias only while shared effects say it is unchanged. */
var urlObjectRequestTarget = function (node, site, bindings, index, seen) {
    if (seen === void 0) { seen = new Set(); }
    var target = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node).node;
    if ((t.isCallExpression(target) || t.isOptionalCallExpression(target)) &&
        target.arguments.length === 0) {
        var callee = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(target.callee).node;
        if ((t.isMemberExpression(callee) || t.isOptionalMemberExpression(callee)) &&
            (0, javascriptAstValues_js_1.semanticStaticPropertyName)(callee.property, callee.computed) ===
                "toString")
            target = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(callee.object).node;
    }
    if (!t.isIdentifier(target) || index.referenceMayHaveChangedAt(site, target))
        return undefined;
    var binding = index.bindingForReferenceAt(target);
    if (binding === undefined || seen.has(binding.bindingId))
        return undefined;
    seen.add(binding.bindingId);
    var stable = (0, javascriptSemanticState_js_1.semanticStableInitializer)(binding, bindings);
    if (stable === undefined ||
        !(0, javascriptSemanticMutationInitializers_js_1.semanticTopLevelEffectFollowsCapture)(stable.node, site, bindings.parentsByNode))
        return undefined;
    var initializer = stable.node;
    if (initializer === undefined)
        return undefined;
    var initialized = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(initializer).node;
    if (t.isIdentifier(initialized))
        return urlObjectRequestTarget(initialized, site, bindings, index, seen);
    if (!t.isNewExpression(initialized))
        return undefined;
    if (!(0, javascriptSemanticAmbientWrites_js_1.isUnmodifiedGlobalReference)(initialized.callee, bindings, "URL"))
        return undefined;
    if (["URL", "Object"].some(function (owner) {
        return ["toString", "valueOf"].some(function (method) {
            return bindings.ambientWrites.covers(["global", owner, "prototype", method]);
        });
    }))
        return undefined;
    var input = (0, javascriptStaticAnalysisHelpers_js_1.stringValue)(initialized.arguments[0]);
    if (input === undefined)
        return undefined;
    if (initialized.arguments.length === 1) {
        try {
            return new URL(input).href;
        }
        catch (_a) {
            return undefined;
        }
    }
    if (initialized.arguments.length !== 2)
        return undefined;
    var base = (0, javascriptStaticAnalysisHelpers_js_1.stringValue)(initialized.arguments[1]);
    if (base === undefined)
        return undefined;
    try {
        return new URL(input, base).href;
    }
    catch (_b) {
        return undefined;
    }
};
/** Record tRPC procedures, tRPC link URLs and named GraphQL operations. */
var inspectRpcNode = function (node, context) {
    var rpc = context.rpcScan.inspect(node);
    if (rpc !== undefined)
        addEndpoint(context, __assign({ node: node, kind: "network" }, rpc));
};
exports.inspectRpcNode = inspectRpcNode;
/** Resolve deferred Source bodies after their document owners have been seen. */
function finishRpcScanSteps(context) {
    var _i, _a, rpc;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _i = 0, _a = context.rpcScan.finish();
                _b.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 4];
                rpc = _a[_i];
                if (rpc !== undefined)
                    addEndpoint(context, __assign({ kind: "network" }, rpc));
                return [4 /*yield*/];
            case 2:
                _b.sent();
                _b.label = 3;
            case 3:
                _i++;
                return [3 /*break*/, 1];
            case 4: return [2 /*return*/];
        }
    });
}
var inspectRouteProperty = function (node, context) {
    var key = (0, javascriptAstValues_js_1.semanticStaticPropertyName)(node.key, node.computed);
    var value = (0, javascriptStaticAnalysisHelpers_js_1.stringValue)(node.value);
    if ((key === "path" || key === "route") && value !== undefined)
        addEndpoint(context, {
            node: node,
            kind: "route",
            value: value,
            mechanism: "property:".concat(key),
        });
};
exports.inspectRouteProperty = inspectRouteProperty;
var inspectRoleProperty = function (node, context) {
    if ((0, javascriptAstValues_js_1.semanticStaticPropertyName)(node.key, node.computed) !== "preload")
        return;
    if (context.accumulator.mediaElementPreloads.has(node))
        return;
    var path = (0, javascriptStaticAnalysisHelpers_js_1.staticPath)(node.value);
    if (path === undefined)
        return;
    (0, javascriptStaticAnalysisFindings_js_1.addLocatedFinding)(context, {
        collection: context.accumulator.roles,
        key: "role\0preload\0".concat(path),
        node: node,
        value: {
            role: "preload",
            path: path,
            resolution_context: (0, javascriptStaticAnalysisHelpers_js_1.staticPathResolutionContext)(node.value),
            mechanism: "property:preload",
            module_key: null,
            location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
        },
    });
};
exports.inspectRoleProperty = inspectRoleProperty;
var inspectStorageCall = function (node, name, first, context) {
    var _a, _b;
    var receiverFact = (_a = context.openReceiverFacts) === null || _a === void 0 ? void 0 : _a.get((_b = node.start) !== null && _b !== void 0 ? _b : -1);
    var storage = receiverFact === "local" ||
        receiverFact === "local-indexed-db" ||
        receiverFact === "local-cache-storage"
        ? undefined
        : receiverFact === "indexed-db"
            ? "indexed-db"
            : receiverFact === "cache-storage"
                ? "cache-storage"
                : (0, javascriptStaticAnalysisHelpers_js_1.storageKind)(name);
    if (storage === undefined)
        return;
    (0, javascriptStaticAnalysisFindings_js_1.addLocatedFinding)(context, {
        collection: context.accumulator.storage,
        key: "storage\0".concat(storage, "\0").concat(first !== null && first !== void 0 ? first : ""),
        node: node,
        value: {
            kind: storage,
            name: first !== null && first !== void 0 ? first : null,
            mechanism: "call:".concat(name),
            module_key: null,
            location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
        },
    });
};
var addReference = function (context, input) {
    var _a, _b;
    var specifier = (_a = input.specifier) !== null && _a !== void 0 ? _a : null;
    var reference = specifier === null
        ? {
            specifier: null,
            expression: (0, javascriptStaticAnalysisHelpers_js_1.sourceSlice)(context.source, input.node),
        }
        : { specifier: specifier, expression: null };
    (0, javascriptStaticAnalysisFindings_js_1.addLocatedFinding)(context, {
        collection: context.accumulator.references,
        key: "reference\0".concat(input.kind, "\0").concat((_b = reference.specifier) !== null && _b !== void 0 ? _b : reference.expression),
        node: input.node,
        value: __assign(__assign({ kind: input.kind }, reference), { module_key: null, location: (0, javascriptStaticAnalysisHelpers_js_1.range)(input.node) }),
    });
};
exports.addReference = addReference;
var addEndpoint = function (context, input) {
    var _a, _b;
    return (0, javascriptStaticAnalysisFindings_js_1.addLocatedFinding)(context, {
        collection: context.accumulator.endpoints,
        key: "endpoint\0".concat(input.kind, "\0").concat((_a = input.interpretation) !== null && _a !== void 0 ? _a : "literal", "\0").concat((_b = input.resolution) !== null && _b !== void 0 ? _b : "exact", "\0").concat(input.value),
        node: input.node,
        value: __assign(__assign(__assign({ kind: input.kind, value: input.resolution === "partial"
                ? input.value
                : (0, browserObservation_js_1.sanitizeEndpointCandidate)(input.value), mechanism: input.mechanism }, (input.interpretation === undefined
            ? {}
            : { interpretation: input.interpretation })), (input.resolution === undefined
            ? {}
            : { resolution: input.resolution })), { module_key: null, location: (0, javascriptStaticAnalysisHelpers_js_1.range)(input.node) }),
    });
};
var addSourceMapDirectives = function (source, comments, accumulator) {
    var _loop_1 = function (comment) {
        var start = comment.start;
        var end = comment.end;
        if (start === undefined ||
            start === null ||
            end === undefined ||
            end === null)
            return "continue";
        // The parser owns comment boundaries. Exclude only the closing block
        // delimiter; an asterisk elsewhere remains part of the declared URL.
        var commentSource = source.slice(start, comment.type === "CommentBlock" ? end - 2 : end);
        if (!(commentSource.startsWith("//") || commentSource.startsWith("/*")) ||
            !(commentSource[2] === "#" || commentSource[2] === "@"))
            return "continue";
        // Single-class searches avoid regex backtracking over unbounded whitespace
        // or inline URLs, which can exhaust the engine stack on two-byte strings.
        var nameOffset = commentSource.slice(3).search(/\S/u);
        if (nameOffset === -1)
            return "continue";
        var nameStart = 3 + nameOffset;
        if (!commentSource.startsWith("sourceMappingURL", nameStart))
            return "continue";
        var nameEnd = nameStart + "sourceMappingURL".length;
        var equalsOffset = commentSource.slice(nameEnd).search(/\S/u);
        if (equalsOffset === -1)
            return "continue";
        var equalsStart = nameEnd + equalsOffset;
        if (!commentSource.startsWith("=", equalsStart))
            return "continue";
        var urlOffset = commentSource.slice(equalsStart + 1).search(/\S/u);
        if (urlOffset === -1)
            return "continue";
        var declaredStart = equalsStart + 1 + urlOffset;
        var terminator = commentSource.slice(declaredStart).search(/\s/u);
        var declaredEnd = terminator === -1 ? commentSource.length : declaredStart + terminator;
        if (declaredEnd === declaredStart)
            return "continue";
        var declared = commentSource.slice(declaredStart, declaredEnd);
        var location_1 = (0, javascriptStaticAnalysisHelpers_js_1.rangeForOffsets)(source, start, start + declaredEnd);
        (0, javascriptStaticAnalysisFindings_js_1.addFindingOnce)(accumulator, "source-map\0".concat(declared), function () {
            return accumulator.sourceMaps.push({ declared_url: declared, location: location_1 });
        });
    };
    // Read real comment tokens only; quoted text can contain identical markers.
    // Keep both current/legacy line annotations and minifier block annotations.
    for (var _i = 0, comments_1 = comments; _i < comments_1.length; _i++) {
        var comment = comments_1[_i];
        _loop_1(comment);
    }
};
exports.addSourceMapDirectives = addSourceMapDirectives;
