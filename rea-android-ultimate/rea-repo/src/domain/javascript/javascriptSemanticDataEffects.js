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
exports.collectJavaScriptSemanticDataEffects = void 0;
var t = require("@babel/types");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var javascriptAstValues_js_1 = require("./javascriptAstValues.js");
var javascriptSemanticState_js_1 = require("./javascriptSemanticState.js");
var javascriptSemanticDataEffectHelpers_js_1 = require("./javascriptSemanticDataEffectHelpers.js");
var javascriptStaticAnalysisHelpers_js_1 = require("./javascriptStaticAnalysisHelpers.js");
var javascriptSemanticPrimitives_js_1 = require("./javascriptSemanticPrimitives.js");
/** Recover configuration, request, and boundary candidates from inert syntax. */
var collectJavaScriptSemanticDataEffects = function (program, state, callables) {
    var context = {
        state: state,
        callableIds: new Set(callables.map(function (_a) {
            var callableId = _a.callableId;
            return callableId;
        })),
        callableStack: [],
        ancestors: [],
    };
    var configuration = collectConfigurations(program, context);
    var requests = collectRequests(program, context);
    return {
        configurationOperations: __spreadArray(__spreadArray([], configuration.map(function (_a) {
            var operation = _a.operation;
            return operation;
        }), true), collectDefaults(program, context, configuration), true),
        requestOperations: __spreadArray(__spreadArray([], requests.map(function (_a) {
            var operation = _a.operation;
            return operation;
        }), true), collectResponseConsumers(program, context, requests), true),
        boundaryOperations: collectBoundaries(program, context),
    };
};
exports.collectJavaScriptSemanticDataEffects = collectJavaScriptSemanticDataEffects;
var collectConfigurations = function (program, context) {
    var output = [];
    (0, javascriptSemanticDataEffectHelpers_js_1.traverseDataEffects)(program, context, function (node) {
        var _a, _b, _c;
        var details = configurationDetails(node, context);
        if (details === null)
            return;
        var operation = {
            configId: "config:".concat(details.kind, ":").concat(String((_a = node.start) !== null && _a !== void 0 ? _a : -1), ":").concat(String((_b = node.end) !== null && _b !== void 0 ? _b : -1)),
            kind: details.kind,
            location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
            ownerCallableId: (_c = context.callableStack.at(-1)) !== null && _c !== void 0 ? _c : null,
            resultBindingId: (0, javascriptSemanticDataEffectHelpers_js_1.outerDataEffectBinding)(node, context),
            key: details.key,
            sourceConfigId: null,
            value: null,
            resolution: details.resolution,
        };
        output.push({ node: node, operation: operation });
    });
    return output;
};
var configurationDetails = function (node, context) {
    if (t.isMemberExpression(node) || t.isOptionalMemberExpression(node)) {
        var processMember = processConfigurationMember(node, context.state);
        if (processMember !== null)
            return processMember;
    }
    if (!t.isCallExpression(node) && !t.isOptionalCallExpression(node))
        return null;
    var fileMethod = (0, javascriptSemanticDataEffectHelpers_js_1.builtinDataEffectMethod)(node.callee, context.state, [
        "fs",
        "node:fs",
    ]);
    return fileMethod === "readFile" || fileMethod === "readFileSync"
        ? {
            kind: "file",
            key: (0, javascriptSemanticDataEffectHelpers_js_1.dataEffectLiteralString)(node.arguments[0]),
            resolution: (0, javascriptSemanticDataEffectHelpers_js_1.dataEffectLiteralString)(node.arguments[0]) === null ? "partial" : "complete",
        }
        : null;
};
var processConfigurationMember = function (node, state) {
    var object = node.object;
    if (!t.isMemberExpression(object) && !t.isOptionalMemberExpression(object))
        return null;
    var family = (0, javascriptAstValues_js_1.semanticStaticPropertyName)(object.property, object.computed);
    if (family !== "env" && family !== "argv")
        return null;
    // `process.env[""]` names an exact (empty) key; only a dynamic key is unknown.
    var key = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(node.property, node.computed);
    if (family === "argv" && key !== null && !isArrayIndexKey(key))
        return null;
    if (!(0, javascriptSemanticDataEffectHelpers_js_1.isSemanticProcessObject)(object.object, state, family, key))
        return null;
    return {
        kind: family === "env" ? "environment" : "argv",
        key: key,
        resolution: key === null ? "partial" : "complete",
    };
};
var isArrayIndexKey = function (key) {
    if (!/^(?:0|[1-9][0-9]*)$/u.test(key))
        return false;
    var index = Number(key);
    return Number.isSafeInteger(index) && index < Math.pow(2, 32) - 1;
};
var collectDefaults = function (program, context, configurations) {
    var output = [];
    var configurationsByNode = new Map(configurations.map(function (candidate) { return [candidate.node, candidate]; }));
    (0, javascriptSemanticDataEffectHelpers_js_1.traverseDataEffects)(program, context, function (node) {
        var _a, _b, _c;
        if (!t.isLogicalExpression(node) ||
            (node.operator !== "??" && node.operator !== "||"))
            return;
        var source = (0, javascriptAstValues_js_1.unwrapJavaScriptExpression)(node.left).node;
        var candidate = configurationsByNode.get(source);
        if (candidate === undefined)
            return;
        var literal = (0, javascriptAstValues_js_1.readExactJavaScriptLiteral)(node.right);
        var value = literal.found
            ? (0, javascriptSemanticPrimitives_js_1.semanticPrimitiveSet)([literal.value])
            : { status: "unknown", reason: "Default is not an exact primitive." };
        (0, javascriptSemanticState_js_1.recordSemanticValueLimit)(context.state, value);
        output.push(__assign(__assign({ configId: "config:default:".concat(String((_a = node.start) !== null && _a !== void 0 ? _a : -1), ":").concat(String((_b = node.end) !== null && _b !== void 0 ? _b : -1)), kind: "default", location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node.right), ownerCallableId: (_c = context.callableStack.at(-1)) !== null && _c !== void 0 ? _c : null, resultBindingId: (0, javascriptSemanticDataEffectHelpers_js_1.outerDataEffectBinding)(node, context), key: candidate.operation.key, sourceConfigId: candidate.operation.configId, value: value.status === "literal" ? value.value : null }, (value.status === "unknown" && value.resourceLimit !== undefined
            ? { valueResourceLimit: value.resourceLimit }
            : {})), { resolution: value.status === "literal" ? "complete" : "partial" }));
    });
    return output;
};
var collectRequests = function (program, context) {
    var output = [];
    (0, javascriptSemanticDataEffectHelpers_js_1.traverseDataEffects)(program, context, function (node) {
        var _a, _b, _c;
        if (!t.isCallExpression(node) &&
            !t.isOptionalCallExpression(node) &&
            !t.isNewExpression(node))
            return;
        var method = requestMethod(node, context.state);
        if (method === null)
            return;
        var endpoint = requestEndpoint(node);
        output.push({
            node: node,
            operation: {
                requestId: "request:".concat(String((_a = node.start) !== null && _a !== void 0 ? _a : -1), ":").concat(String((_b = node.end) !== null && _b !== void 0 ? _b : -1)),
                kind: "request",
                method: method,
                location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
                ownerCallableId: (_c = context.callableStack.at(-1)) !== null && _c !== void 0 ? _c : null,
                resultBindingId: (0, javascriptSemanticDataEffectHelpers_js_1.outerDataEffectBinding)(node, context),
                projectedResultBindings: (0, javascriptSemanticDataEffectHelpers_js_1.semanticProjectedBindingFacts)((0, javascriptSemanticDataEffectHelpers_js_1.assignedSemanticResultBindings)(node, context.ancestors, context.state).filter(function (_a) {
                    var projectionPath = _a.projectionPath;
                    return projectionPath.length > 0;
                })),
                linkedRequestIds: [],
                endpoint: endpoint,
                fields: requestFields(node, method, context.state),
                resolution: endpoint === null ? "partial" : "complete",
            },
        });
    });
    return output;
};
var collectResponseConsumers = function (program, context, requests) {
    var _a;
    var requestsByBinding = new Map();
    for (var _i = 0, requests_1 = requests; _i < requests_1.length; _i++) {
        var request = requests_1[_i];
        var bindingIds = __spreadArray(__spreadArray([], (request.operation.resultBindingId === null
            ? []
            : [request.operation.resultBindingId]), true), request.operation.projectedResultBindings.map(function (_a) {
            var bindingId = _a.bindingId;
            return bindingId;
        }), true);
        for (var _b = 0, bindingIds_1 = bindingIds; _b < bindingIds_1.length; _b++) {
            var bindingId = bindingIds_1[_b];
            var existing = (_a = requestsByBinding.get(bindingId)) !== null && _a !== void 0 ? _a : [];
            existing.push(request);
            requestsByBinding.set(bindingId, existing);
        }
    }
    var output = [];
    (0, javascriptSemanticDataEffectHelpers_js_1.traverseDataEffects)(program, context, function (node) {
        var _a, _b, _c, _d, _e, _f;
        if (!t.isCallExpression(node) && !t.isOptionalCallExpression(node))
            return;
        var member = (0, javascriptSemanticDataEffectHelpers_js_1.dataEffectMemberCallee)(node);
        if (member === null || !t.isIdentifier(member.object))
            return;
        var method = (0, javascriptAstValues_js_1.semanticStaticPropertyName)(member.property, member.computed);
        if (method !== "json" && method !== "text" && method !== "arrayBuffer")
            return;
        var binding = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(context.state, member.object, member.object.name);
        var linked = binding === undefined
            ? []
            : ((_a = requestsByBinding.get(binding.bindingId)) !== null && _a !== void 0 ? _a : []);
        if (linked.length === 0)
            return;
        // A consumer of exactly one request through its own result binding
        // reads that request's response, so it keeps the request's endpoint.
        var uniqueRequest = linked.length === 1 &&
            !((_b = linked[0]) === null || _b === void 0 ? void 0 : _b.operation.projectedResultBindings.some(function (_a) {
                var bindingId = _a.bindingId;
                return bindingId === (binding === null || binding === void 0 ? void 0 : binding.bindingId);
            }))
            ? linked[0]
            : undefined;
        // Any other write (assignment, update, loop or destructuring target) can
        // replace the response before this read, so its endpoint stays unknown.
        var soleWrite = (binding === null || binding === void 0 ? void 0 : binding.initializers.length) === 1;
        output.push({
            requestId: "response:".concat(String((_c = node.start) !== null && _c !== void 0 ? _c : -1), ":").concat(String((_d = node.end) !== null && _d !== void 0 ? _d : -1)),
            kind: "response-consumer",
            method: method,
            location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
            ownerCallableId: (_e = context.callableStack.at(-1)) !== null && _e !== void 0 ? _e : null,
            resultBindingId: (0, javascriptSemanticDataEffectHelpers_js_1.outerDataEffectBinding)(node, context),
            projectedResultBindings: (0, javascriptSemanticDataEffectHelpers_js_1.semanticProjectedBindingFacts)((0, javascriptSemanticDataEffectHelpers_js_1.assignedSemanticResultBindings)(node, context.ancestors, context.state).filter(function (_a) {
                var projectionPath = _a.projectionPath;
                return projectionPath.length > 0;
            })),
            linkedRequestIds: linked
                .map(function (_a) {
                var operation = _a.operation;
                return operation.requestId;
            })
                .sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints),
            endpoint: soleWrite ? ((_f = uniqueRequest === null || uniqueRequest === void 0 ? void 0 : uniqueRequest.operation.endpoint) !== null && _f !== void 0 ? _f : null) : null,
            fields: [],
            resolution: uniqueRequest === undefined ? "partial" : "complete",
        });
    });
    return output;
};
var collectBoundaries = function (program, context) {
    var output = [];
    (0, javascriptSemanticDataEffectHelpers_js_1.traverseDataEffects)(program, context, function (node) {
        var _a, _b, _c;
        if (!t.isCallExpression(node) && !t.isOptionalCallExpression(node))
            return;
        var details = boundaryDetails(node, context.state);
        if (details === null)
            return;
        output.push({
            boundaryId: "boundary:".concat(details.kind, ":").concat(String((_a = node.start) !== null && _a !== void 0 ? _a : -1), ":").concat(String((_b = node.end) !== null && _b !== void 0 ? _b : -1)),
            kind: details.kind,
            method: details.method,
            location: (0, javascriptStaticAnalysisHelpers_js_1.range)(node),
            ownerCallableId: (_c = context.callableStack.at(-1)) !== null && _c !== void 0 ? _c : null,
            sourceBindingId: (0, javascriptSemanticDataEffectHelpers_js_1.dataEffectArgumentBindingId)(node.arguments[0], context.state),
            resultBindingId: (0, javascriptSemanticDataEffectHelpers_js_1.outerDataEffectBinding)(node, context),
            resolution: details.resolution,
        });
    });
    return output;
};
var boundaryDetails = function (node, state) {
    if (t.isIdentifier(node.callee)) {
        var name_1 = node.callee.name;
        var unbound = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node.callee, name_1) === undefined &&
            !(0, javascriptSemanticState_js_1.semanticResolutionBlocked)(state, node.callee, name_1);
        if (unbound &&
            ["String", "Number", "Boolean", "parseInt", "parseFloat"].includes(name_1))
            return { kind: "coerce", method: name_1, resolution: "complete" };
    }
    var member = (0, javascriptSemanticDataEffectHelpers_js_1.dataEffectMemberCallee)(node);
    if (member === null)
        return null;
    var method = (0, javascriptAstValues_js_1.semanticStaticPropertyName)(member.property, member.computed);
    if (method === "parse" &&
        t.isIdentifier(member.object, { name: "JSON" }) &&
        (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, member.object, "JSON") === undefined &&
        !(0, javascriptSemanticState_js_1.semanticResolutionBlocked)(state, member.object, "JSON"))
        return { kind: "parse", method: "JSON.parse", resolution: "complete" };
    if (method === "parse" || method === "safeParse")
        return { kind: "parse", method: method, resolution: "partial" };
    if (method === "validate" || method === "assert" || method === "is")
        return { kind: "validate", method: method, resolution: "partial" };
    return null;
};
var requestMethod = function (node, state) {
    if (t.isIdentifier(node.callee)) {
        var name_2 = node.callee.name;
        var unbound = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, node.callee, name_2) === undefined &&
            !(0, javascriptSemanticState_js_1.semanticResolutionBlocked)(state, node.callee, name_2);
        if (!t.isNewExpression(node) && unbound && name_2 === "fetch")
            return "fetch";
        if (t.isNewExpression(node) && unbound && name_2 === "WebSocket")
            return "WebSocket";
    }
    var method = (0, javascriptSemanticDataEffectHelpers_js_1.builtinDataEffectMethod)(node.callee, state, [
        "http",
        "https",
        "node:http",
        "node:https",
    ]);
    return method === "request" || method === "get" ? method : null;
};
var requestFields = function (node, method, state) {
    var candidate = method === "fetch" || method === "WebSocket"
        ? node.arguments[1]
        : t.isObjectExpression(node.arguments[0])
            ? node.arguments[0]
            : node.arguments[1];
    if (!t.isObjectExpression(candidate))
        return [];
    return candidate.properties.flatMap(function (property) {
        var _a, _b;
        if (!t.isObjectProperty(property))
            return [];
        // `{[key]: 1}` sends no knowable field name; reporting `key` would invent
        // a request field that may not exist.
        var name = (0, javascriptAstValues_js_1.semanticStaticPropertyKey)(property.key, property.computed);
        if (name === null)
            return [];
        return [
            {
                name: name,
                sourceBindingId: t.isIdentifier(property.value)
                    ? ((_b = (_a = (0, javascriptSemanticState_js_1.resolveSemanticBindingState)(state, property.value, property.value.name)) === null || _a === void 0 ? void 0 : _a.bindingId) !== null && _b !== void 0 ? _b : null)
                    : null,
            },
        ];
    });
};
var requestEndpoint = function (node) {
    return t.isObjectExpression(node.arguments[0])
        ? null
        : (0, javascriptSemanticDataEffectHelpers_js_1.dataEffectLiteralString)(node.arguments[0]);
};
