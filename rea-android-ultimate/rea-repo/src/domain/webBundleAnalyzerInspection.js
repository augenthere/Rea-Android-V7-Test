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
exports.isIncludedScript = exports.emptyAccumulator = exports.analyzeScript = void 0;
var t = require("@babel/types");
var browserObservation_js_1 = require("./browserObservation.js");
var unicodeCodePointOrder_js_1 = require("./unicodeCodePointOrder.js");
var javascriptSemanticTraversal_js_1 = require("./javascript/javascriptSemanticTraversal.js");
var javascriptSemanticAnalysis_js_1 = require("./javascript/javascriptSemanticAnalysis.js");
var javascriptSemanticTraversal_js_2 = require("./javascript/javascriptSemanticTraversal.js");
var javascriptAstValues_js_1 = require("./javascript/javascriptAstValues.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascript/javascriptStaticAnalysisHelpers.js");
var webBundleAnalyzerAst_js_1 = require("./webBundleAnalyzerAst.js");
var javascriptRpcEndpoints_js_1 = require("./javascript/javascriptRpcEndpoints.js");
var javascriptSourceParser_js_1 = require("./javascript/javascriptSourceParser.js");
var analyzeScript = function (script, accumulator) {
    var _a, _b;
    var file = (0, javascriptSourceParser_js_1.parseJavaScriptSource)(script.source.artifact.text);
    if (file === null) {
        accumulator.failedScripts.push(script.script_key);
        return;
    }
    accumulator.parsedScripts += 1;
    if (((_b = (_a = file.errors) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0) > 0)
        accumulator.recoveredScripts.push(script.script_key);
    detectVendorFingerprints(script, accumulator);
    var index = (0, javascriptSemanticTraversal_js_2.completeSemanticSteps)((0, javascriptSemanticAnalysis_js_1.indexJavaScriptBindingsWithReceiversSteps)(file.program));
    var receivers = index.receivers;
    var openReceiverFacts = receivers.openReceivers;
    var rpc = (0, javascriptRpcEndpoints_js_1.createJavaScriptRpcScan)(script.source.artifact.text, receivers.rpcClientRoots, index);
    (0, javascriptSemanticTraversal_js_1.traverseJavaScriptAst)(file, {
        enter: function (node) {
            accumulator.visitedNodes += 1;
            inspectNode(script, node, accumulator, openReceiverFacts);
            var endpoint = rpc.inspect(node);
            if (endpoint !== undefined)
                addFinding({
                    collection: accumulator.endpoints,
                    script: script,
                    rawValue: endpoint.value,
                    mechanism: endpoint.mechanism,
                    node: node,
                    accumulator: accumulator,
                });
        },
    });
    for (var _i = 0, _c = rpc.finish(); _i < _c.length; _i++) {
        var endpoint = _c[_i];
        if (endpoint !== undefined)
            addFinding({
                collection: accumulator.endpoints,
                script: script,
                rawValue: endpoint.value,
                mechanism: endpoint.mechanism,
                node: endpoint.node,
                accumulator: accumulator,
            });
    }
};
exports.analyzeScript = analyzeScript;
var inspectNode = function (script, node, accumulator, openReceiverFacts) {
    if ((t.isImportDeclaration(node) || t.isExportAllDeclaration(node)) &&
        node.source !== undefined)
        addEdge({
            script: script,
            specifier: node.source.value,
            kind: "static_import",
            node: node,
            accumulator: accumulator,
        });
    else if (t.isExportNamedDeclaration(node) && node.source != null)
        addEdge({
            script: script,
            specifier: node.source.value,
            kind: "static_import",
            node: node,
            accumulator: accumulator,
        });
    else if (t.isImportExpression(node)) {
        var specifier = (0, javascriptStaticAnalysisHelpers_js_1.stringValue)(node.source);
        if (specifier !== undefined)
            addEdge({
                script: script,
                specifier: specifier,
                kind: "dynamic_import",
                node: node,
                accumulator: accumulator,
            });
    }
    if (t.isObjectProperty(node))
        inspectRouteProperty(script, node, accumulator);
    if (t.isCallExpression(node) ||
        t.isOptionalCallExpression(node) ||
        t.isNewExpression(node))
        inspectCall(script, node, accumulator, openReceiverFacts);
};
var inspectCall = function (script, node, accumulator, openReceiverFacts) {
    var _a;
    var name = (0, javascriptStaticAnalysisHelpers_js_1.calleeName)(node.callee);
    var first = (0, javascriptStaticAnalysisHelpers_js_1.stringValue)(node.arguments[0]);
    if ((name === "require" || name.endsWith(".require")) && first !== undefined)
        addEdge({
            script: script,
            specifier: first,
            kind: "require",
            node: node,
            accumulator: accumulator,
        });
    if (name === "importScripts" || name.endsWith(".importScripts"))
        for (var _i = 0, _b = node.arguments; _i < _b.length; _i++) {
            var argument = _b[_i];
            var specifier = (0, javascriptStaticAnalysisHelpers_js_1.stringValue)(argument);
            if (specifier === undefined)
                continue;
            addEdge({ script: script, specifier: specifier, kind: "worker_import", node: node, accumulator: accumulator });
        }
    if (routeCallNames.some(function (candidate) { return name === candidate || name.endsWith(".".concat(candidate)); })) {
        if (first !== undefined)
            addFinding({
                collection: accumulator.routes,
                script: script,
                rawValue: first,
                mechanism: "call:".concat(name),
                node: node,
                accumulator: accumulator,
            });
        addRouteFrameworkInference({
            script: script,
            name: name,
            node: node,
            accumulator: accumulator,
        });
    }
    var endpoint = (0, javascriptStaticAnalysisHelpers_js_1.endpointArgument)(name, node.arguments, node.callee, openReceiverFacts.get((_a = node.start) !== null && _a !== void 0 ? _a : -1));
    if ((endpoint === null || endpoint === void 0 ? void 0 : endpoint.kind) === "candidate")
        addEndpointCandidate(script, node, name, endpoint.value, accumulator);
    else if (endpoint !== undefined)
        addFinding({
            collection: accumulator.endpoints,
            script: script,
            rawValue: endpoint.value,
            mechanism: "call:".concat(name),
            node: node,
            accumulator: accumulator,
        });
    if (isWebMcpRegistrationCallee(node.callee))
        addWebMcpDeclaration(script, node, accumulator);
};
/** Match exact WebMCP receiver and method properties without flattening keys. */
var isWebMcpRegistrationCallee = function (callee) {
    var method = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(callee).node;
    if (!t.isMemberExpression(method) && !t.isOptionalMemberExpression(method))
        return false;
    if ((0, javascriptAstValues_js_1.semanticStaticPropertyKey)(method.property, method.computed) !==
        "registerTool")
        return false;
    var receiver = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(method.object).node;
    if (t.isIdentifier(receiver, { name: "modelContext" }))
        return true;
    return ((t.isMemberExpression(receiver) ||
        t.isOptionalMemberExpression(receiver)) &&
        (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(receiver.property, receiver.computed) ===
            "modelContext");
};
var inspectRouteProperty = function (script, node, accumulator) {
    var key = (0, javascriptAstValues_js_1.semanticStaticPropertyName)(node.key, node.computed);
    var route = (0, javascriptStaticAnalysisHelpers_js_1.stringValue)(node.value);
    if ((key === "path" || key === "route") && route !== undefined)
        addFinding({
            collection: accumulator.routes,
            script: script,
            rawValue: route,
            mechanism: "property:".concat(key),
            node: node,
            accumulator: accumulator,
        });
};
var addEdge = function (context) {
    var key = "edge\0".concat(context.script.script_key, "\0").concat(context.kind, "\0").concat(context.specifier);
    addUnique(context.accumulator, key, function () {
        return context.accumulator.edges.push({
            from_script_key: context.script.script_key,
            kind: context.kind,
            specifier: context.specifier,
            resolved_url: context.kind === "worker_import" ||
                (0, webBundleAnalyzerAst_js_1.isUrlLikeModuleSpecifier)(context.specifier)
                ? (0, webBundleAnalyzerAst_js_1.resolveSpecifier)(context.specifier, context.script.url)
                : null,
            location: (0, webBundleAnalyzerAst_js_1.location)(context.script.script_key, context.node),
        });
    });
};
var addEndpointCandidate = function (script, node, name, rawValue, accumulator) {
    var value = (0, browserObservation_js_1.sanitizeEndpointCandidate)(rawValue);
    var detector = "call:".concat(name, ":unverified-network-receiver");
    var key = (0, unicodeCodePointOrder_js_1.compositeKey)([
        "endpoint-candidate",
        script.script_key,
        value,
        detector,
    ]);
    // This is a per-script candidate inventory, not a callsite list. Keep the
    // first representative source position without multiplying inline records.
    addUnique(accumulator, key, function () {
        return accumulator.inferences.push({
            kind: "endpoint_candidate",
            value: value,
            confidence: "low",
            basis: [__assign(__assign({}, basis(script, detector)), (0, webBundleAnalyzerAst_js_1.locationFields)(node))],
        });
    });
};
var addFinding = function (context) {
    var value = (0, browserObservation_js_1.sanitizeEndpointCandidate)(context.rawValue);
    var key = "finding\0".concat(context.mechanism, "\0").concat(context.script.script_key, "\0").concat(value);
    addUnique(context.accumulator, key, function () {
        return context.collection.push({
            value: value,
            mechanism: context.mechanism,
            location: (0, webBundleAnalyzerAst_js_1.location)(context.script.script_key, context.node),
        });
    });
};
var addWebMcpDeclaration = function (script, node, accumulator) {
    var _a;
    var declaration = node.arguments[0];
    if (!t.isObjectExpression(declaration))
        return;
    var name = (0, webBundleAnalyzerAst_js_1.objectString)(declaration, "name");
    var description = (0, webBundleAnalyzerAst_js_1.objectString)(declaration, "description");
    var schema = (_a = (0, webBundleAnalyzerAst_js_1.objectValue)(declaration, "inputSchema")) !== null && _a !== void 0 ? _a : (0, webBundleAnalyzerAst_js_1.objectValue)(declaration, "input_schema");
    var properties = t.isObjectExpression(schema)
        ? (0, webBundleAnalyzerAst_js_1.objectValue)(schema, "properties")
        : undefined;
    var schemaPropertyNames = t.isObjectExpression(properties)
        ? properties.properties.flatMap(function (property) {
            if (!t.isObjectProperty(property))
                return [];
            var key = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed);
            return key === null ? [] : [key];
        })
        : [];
    var metadata = {
        name: name !== null && name !== void 0 ? name : null,
        description: description !== null && description !== void 0 ? description : null,
        schema_property_names: __spreadArray([], new Set(schemaPropertyNames), true).sort(),
    };
    // Deduplicate the metadata we return, preserving omission and descriptions.
    // Property names are a variable-length source-derived list: NUL-joins
    // would collapse ["a\0b"] with ["a", "b"] and drop a declaration.
    var key = (0, unicodeCodePointOrder_js_1.compositeKey)(["webmcp", script.script_key, metadata]);
    addUnique(accumulator, key, function () {
        return accumulator.webMcp.push(__assign(__assign({}, metadata), { trust: "page-declared-untrusted", location: (0, webBundleAnalyzerAst_js_1.location)(script.script_key, node) }));
    });
};
var detectVendorFingerprints = function (script, accumulator) {
    var text = script.source.artifact.text;
    var _loop_1 = function (detector) {
        if (!detector.patterns.some(function (pattern) { return text.includes(pattern); }))
            return "continue";
        var key = "vendor\0".concat(script.script_key, "\0").concat(detector.value);
        addUnique(accumulator, key, function () {
            return accumulator.inferences.push({
                kind: detector.kind,
                value: detector.value,
                confidence: detector.confidence,
                basis: [basis(script, detector.detector)],
            });
        });
    };
    for (var _i = 0, vendorDetectors_1 = vendorDetectors; _i < vendorDetectors_1.length; _i++) {
        var detector = vendorDetectors_1[_i];
        _loop_1(detector);
    }
};
var addRouteFrameworkInference = function (context) {
    var value = context.name.endsWith("useRoutes") ||
        context.name.endsWith("createBrowserRouter")
        ? "React Router-compatible route API"
        : "Generic route registration API";
    var key = "route-framework\0".concat(context.script.script_key, "\0").concat(value);
    addUnique(context.accumulator, key, function () {
        return context.accumulator.inferences.push({
            kind: "route_framework",
            value: value,
            confidence: "medium",
            basis: [
                __assign(__assign({}, basis(context.script, "call:".concat(context.name))), (0, webBundleAnalyzerAst_js_1.locationFields)(context.node)),
            ],
        });
    });
};
var addUnique = function (accumulator, key, add) {
    if (accumulator.seen.has(key))
        return;
    accumulator.seen.add(key);
    add();
};
var basis = function (script, detector) { return ({
    script_key: script.script_key,
    artifact_sha256: script.source.artifact.sha256,
    line: null,
    column: null,
    detector: detector,
}); };
var emptyAccumulator = function () { return ({
    edges: [],
    routes: [],
    endpoints: [],
    webMcp: [],
    inferences: [],
    seen: new Set(),
    visitedNodes: 0,
    parsedScripts: 0,
    failedScripts: [],
    recoveredScripts: [],
}); };
exports.emptyAccumulator = emptyAccumulator;
var isIncludedScript = function (script) { return script.source.included; };
exports.isIncludedScript = isIncludedScript;
var routeCallNames = [
    "route",
    "addRoute",
    "useRoutes",
    "createBrowserRouter",
    "createHashRouter",
];
var vendorDetectors = [
    {
        value: "webpack",
        detector: "webpack-runtime",
        patterns: ["__webpack_require__"],
        confidence: "high",
        kind: "bundle_runtime",
    },
    {
        value: "Vite",
        detector: "vite-runtime",
        patterns: ["__vite__", "import.meta.hot"],
        confidence: "medium",
        kind: "bundle_runtime",
    },
    {
        value: "React",
        detector: "react-runtime",
        patterns: ["__REACT_DEVTOOLS_GLOBAL_HOOK__", "React.createElement"],
        confidence: "medium",
        kind: "vendor_fingerprint",
    },
    {
        value: "Vue",
        detector: "vue-runtime",
        patterns: ["__VUE__", "createApp("],
        confidence: "medium",
        kind: "vendor_fingerprint",
    },
    {
        value: "Next.js",
        detector: "next-runtime",
        patterns: ["__NEXT_DATA__", "/_next/"],
        confidence: "high",
        kind: "vendor_fingerprint",
    },
    {
        value: "Angular",
        detector: "angular-runtime",
        patterns: ["ɵɵdefineComponent"],
        confidence: "high",
        kind: "vendor_fingerprint",
    },
    {
        value: "Svelte",
        detector: "svelte-runtime",
        patterns: ["svelte/internal"],
        confidence: "medium",
        kind: "vendor_fingerprint",
    },
];
