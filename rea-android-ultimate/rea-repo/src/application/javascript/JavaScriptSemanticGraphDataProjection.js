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
exports.projectSemanticBoundaries = exports.projectSemanticRequests = exports.projectSemanticConfiguration = void 0;
var javascriptSemanticGraph_js_1 = require("../../domain/javascript/javascriptSemanticGraph.js");
var JavaScriptSemanticGraphConstruction_js_1 = require("./JavaScriptSemanticGraphConstruction.js");
var JavaScriptSemanticGraphEvidence_js_1 = require("./JavaScriptSemanticGraphEvidence.js");
var javascriptSemanticResourceLimits_js_1 = require("../../domain/javascript/javascriptSemanticResourceLimits.js");
/** Project environment, argv, file, default, and precedence candidates. */
var projectSemanticConfiguration = function (context) {
    var configNodes = new Map(context.ir.configurationOperations.flatMap(function (operation) {
        var node = addConfigurationNode(context, operation);
        return node === null ? [] : [[operation.configId, node]];
    }));
    for (var _i = 0, _a = context.ir.configurationOperations; _i < _a.length; _i++) {
        var operation = _a[_i];
        var config = configNodes.get(operation.configId);
        if (config === undefined)
            continue;
        var target = bindingOrOwner(context, operation.resultBindingId, operation.ownerCallableId);
        (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
            source: config,
            target: target,
            relation: configurationRelation(operation),
            resolution: operation.resolution === "complete" ? "resolved" : "candidate",
        });
        if (operation.kind === "default" && operation.sourceConfigId !== null)
            (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
                source: configNodes.get(operation.sourceConfigId),
                target: config,
                relation: "overrides",
                resolution: operation.resolution === "complete" ? "resolved" : "candidate",
            });
        if (operation.resolution !== "complete")
            addDataUnknown(__assign(__assign({ context: context, node: config, family: "configuration", relationKinds: __spreadArray([
                    configurationRelation(operation)
                ], (operation.kind === "default" ? ["overrides"] : []), true), location: operation.location }, (operation.valueResourceLimit === undefined
                ? {
                    detail: operation.kind === "default"
                        ? "Static default configuration value is partial."
                        : "Static ".concat(operation.kind, " configuration identity is partial."),
                }
                : {
                    reason: "resource-limit",
                    detail: (0, javascriptSemanticResourceLimits_js_1.semanticResourceLimitReason)(operation.valueResourceLimit),
                })), { candidateNodeIds: [] }));
    }
};
exports.projectSemanticConfiguration = projectSemanticConfiguration;
var addConfigurationNode = function (context, operation) {
    var _a, _b, _c;
    return (0, JavaScriptSemanticGraphConstruction_js_1.retainSemanticGraphNode)(context.state, context.file, {
        kind: "config-source",
        roleKey: operation.configId,
        location: operation.location,
        label: (_a = operation.key) !== null && _a !== void 0 ? _a : operation.kind,
        functionNodeId: operation.ownerCallableId === null
            ? null
            : ((_c = (_b = context.callableNodes.get(operation.ownerCallableId)) === null || _b === void 0 ? void 0 : _b.node_id) !== null && _c !== void 0 ? _c : null),
        properties: __assign({ key: operation.key, source_kind: operation.kind, value: operation.value }, (operation.valueResourceLimit === undefined
            ? {}
            : { value_resource_limit: operation.valueResourceLimit })),
    });
};
var configurationRelation = function (operation) {
    return operation.kind === "environment"
        ? "reads-environment"
        : operation.kind === "argv"
            ? "reads-argv"
            : operation.kind === "file"
                ? "reads-config"
                : "defaults";
};
/** Project request construction, field provenance, and response consumers. */
var projectSemanticRequests = function (context) {
    var requestNodes = new Map(context.ir.requestOperations.flatMap(function (operation) {
        var node = addRequestNode(context, operation);
        return node === null ? [] : [[operation.requestId, node]];
    }));
    for (var _i = 0, _a = context.ir.requestOperations; _i < _a.length; _i++) {
        var operation = _a[_i];
        var request = requestNodes.get(operation.requestId);
        if (request === undefined)
            continue;
        if (operation.kind === "request")
            projectRequestConstruction(context, operation, request);
        else
            projectResponseConsumer(context, operation, request);
        if (operation.resolution !== "complete")
            addDataUnknown({
                context: context,
                node: request,
                family: "request",
                relationKinds: operation.kind === "request"
                    ? ["constructs-request", "supplies-request-field"]
                    : ["consumed-by"],
                location: operation.location,
                detail: "Static ".concat(operation.method, " request resolution was ").concat(operation.resolution, "."),
                candidateNodeIds: operation.linkedRequestIds.flatMap(function (identifier) {
                    var candidate = requestNodes.get(identifier);
                    return candidate === undefined ? [] : [candidate.node_id];
                }),
            });
    }
};
exports.projectSemanticRequests = projectSemanticRequests;
var addRequestNode = function (context, operation) {
    var _a, _b;
    return (0, JavaScriptSemanticGraphConstruction_js_1.retainSemanticGraphNode)(context.state, context.file, {
        kind: operation.kind === "request" ? "request" : "response",
        roleKey: operation.requestId,
        location: operation.location,
        label: operation.endpoint !== null &&
            operation.endpoint.length <= operation.method.length
            ? operation.endpoint
            : operation.method,
        functionNodeId: operation.ownerCallableId === null
            ? null
            : ((_b = (_a = context.callableNodes.get(operation.ownerCallableId)) === null || _a === void 0 ? void 0 : _a.node_id) !== null && _b !== void 0 ? _b : null),
        properties: {
            endpoint: operation.endpoint,
            method: operation.method,
            operation_kind: operation.kind,
        },
    });
};
var projectRequestConstruction = function (context, operation, request) {
    var callSite = context.callSiteAt(operation.location);
    (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
        source: callSite,
        target: request,
        relation: "constructs-request",
        resolution: operation.resolution === "complete" ? "resolved" : "candidate",
    });
    for (var _i = 0, _a = operation.projectedResultBindings; _i < _a.length; _i++) {
        var projected = _a[_i];
        (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
            source: request,
            target: context.bindingNodes.get(projected.bindingId),
            relation: "destructures",
            resolution: projected.resolution === "complete" ? "resolved" : "candidate",
            properties: {
                projection_path: __spreadArray([], projected.projectionPath, true),
                projection_resolution: projected.resolution,
            },
        });
    }
    for (var _b = 0, _c = operation.fields; _b < _c.length; _b++) {
        var field = _c[_b];
        (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
            source: field.sourceBindingId === null
                ? callSite
                : context.bindingNodes.get(field.sourceBindingId),
            target: request,
            relation: "supplies-request-field",
            resolution: field.sourceBindingId === null ? "candidate" : "resolved",
            properties: { field: field.name },
        });
    }
};
var projectResponseConsumer = function (context, operation, response) {
    (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
        source: response,
        target: context.callSiteAt(operation.location),
        relation: "consumed-by",
        resolution: operation.resolution === "complete" ? "resolved" : "candidate",
        properties: { method: operation.method },
    });
};
/** Project parse, coercion, and validation consumers as static boundaries. */
var projectSemanticBoundaries = function (context) {
    for (var _i = 0, _a = context.ir.boundaryOperations; _i < _a.length; _i++) {
        var operation = _a[_i];
        var boundary = addBoundaryNode(context, operation);
        if (boundary === null)
            continue;
        (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
            source: bindingOrOwner(context, operation.sourceBindingId, operation.ownerCallableId),
            target: boundary,
            relation: operation.kind === "parse"
                ? "parses"
                : operation.kind === "coerce"
                    ? "coerces"
                    : "validates",
            resolution: operation.resolution === "complete" ? "resolved" : "candidate",
        });
        if (operation.resolution !== "complete")
            addDataUnknown({
                context: context,
                node: boundary,
                family: "boundary",
                relationKinds: [
                    operation.kind === "parse"
                        ? "parses"
                        : operation.kind === "coerce"
                            ? "coerces"
                            : "validates",
                ],
                location: operation.location,
                detail: "Static ".concat(operation.method, " boundary kind is a candidate."),
                candidateNodeIds: [],
            });
    }
};
exports.projectSemanticBoundaries = projectSemanticBoundaries;
var addBoundaryNode = function (context, operation) {
    var _a, _b;
    return (0, JavaScriptSemanticGraphConstruction_js_1.retainSemanticGraphNode)(context.state, context.file, {
        kind: "boundary",
        roleKey: operation.boundaryId,
        location: operation.location,
        label: operation.method,
        functionNodeId: operation.ownerCallableId === null
            ? null
            : ((_b = (_a = context.callableNodes.get(operation.ownerCallableId)) === null || _a === void 0 ? void 0 : _a.node_id) !== null && _b !== void 0 ? _b : null),
        properties: {
            boundary_kind: operation.kind,
            field: operation.method,
            method: operation.method,
        },
    });
};
var bindingOrOwner = function (context, bindingId, callableId) {
    var _a, _b;
    return (_a = (bindingId === null ? undefined : context.bindingNodes.get(bindingId))) !== null && _a !== void 0 ? _a : (callableId === null
        ? context.moduleNode
        : ((_b = context.callableNodes.get(callableId)) !== null && _b !== void 0 ? _b : context.moduleNode));
};
var addDataUnknown = function (input) {
    var _a;
    var context = input.context, node = input.node, family = input.family, relationKinds = input.relationKinds, location = input.location, detail = input.detail, candidateNodeIds = input.candidateNodeIds;
    (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphUnknown)(context.state, (0, javascriptSemanticGraph_js_1.createJavaScriptSemanticGraphUnknown)({
        node_id: node.node_id,
        family: family,
        relation_kinds: relationKinds,
        reason: (_a = input.reason) !== null && _a !== void 0 ? _a : "ambiguous-target",
        detail: detail,
        candidate_node_ids: candidateNodeIds,
        evidence: (0, JavaScriptSemanticGraphEvidence_js_1.unknownSemanticEvidence)(context.file, location),
    }, context.state.evidenceContexts));
};
