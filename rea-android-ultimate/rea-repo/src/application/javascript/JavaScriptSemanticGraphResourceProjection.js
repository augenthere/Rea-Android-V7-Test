"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.projectSemanticResources = void 0;
var javascriptSemanticGraph_js_1 = require("../../domain/javascript/javascriptSemanticGraph.js");
var JavaScriptSemanticGraphConstruction_js_1 = require("./JavaScriptSemanticGraphConstruction.js");
var JavaScriptSemanticGraphEvidence_js_1 = require("./JavaScriptSemanticGraphEvidence.js");
/** Project built-in resource acquisition and exact local release handles. */
var projectSemanticResources = function (context) {
    var resourceNodes = new Map(context.ir.resourceOperations.flatMap(function (operation) {
        if (operation.kind !== "acquire")
            return [];
        var node = addResourceNode(context, operation);
        return node === null ? [] : [[operation.resourceId, node]];
    }));
    for (var _i = 0, _a = context.ir.resourceOperations; _i < _a.length; _i++) {
        var operation = _a[_i];
        if (operation.kind === "acquire")
            (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
                source: context.callSiteAt(operation.location),
                target: resourceNodes.get(operation.resourceId),
                relation: "acquires",
                resolution: "resolved",
            });
        else
            projectRelease(context, operation, resourceNodes);
    }
};
exports.projectSemanticResources = projectSemanticResources;
var addResourceNode = function (context, operation) {
    var _a, _b;
    return (0, JavaScriptSemanticGraphConstruction_js_1.retainSemanticGraphNode)(context.state, context.file, {
        kind: "resource",
        roleKey: operation.resourceId,
        location: operation.location,
        label: operation.method,
        functionNodeId: operation.ownerCallableId === null
            ? null
            : ((_b = (_a = context.callableNodes.get(operation.ownerCallableId)) === null || _a === void 0 ? void 0 : _a.node_id) !== null && _b !== void 0 ? _b : null),
        properties: { method: operation.method },
    });
};
var projectRelease = function (context, operation, resourceNodes) {
    var _a;
    var callSite = context.callSiteAt(operation.location);
    var resources = operation.linkedResourceIds.flatMap(function (identifier) {
        var resource = resourceNodes.get(identifier);
        return resource === undefined ? [] : [resource];
    });
    for (var _i = 0, resources_1 = resources; _i < resources_1.length; _i++) {
        var resource = resources_1[_i];
        (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
            source: callSite,
            target: resource,
            relation: "releases",
            resolution: operation.resolution === "complete" ? "resolved" : "candidate",
        });
    }
    if (operation.resolution === "complete")
        return;
    (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphUnknown)(context.state, (0, javascriptSemanticGraph_js_1.createJavaScriptSemanticGraphUnknown)({
        node_id: (_a = callSite === null || callSite === void 0 ? void 0 : callSite.node_id) !== null && _a !== void 0 ? _a : null,
        family: "resource-lifecycle",
        relation_kinds: ["releases"],
        reason: "ambiguous-target",
        detail: "Static ".concat(operation.method, " resource ownership is ambiguous."),
        candidate_node_ids: resources.map(function (_a) {
            var identifier = _a.node_id;
            return identifier;
        }),
        evidence: (0, JavaScriptSemanticGraphEvidence_js_1.unknownSemanticEvidence)(context.file, operation.location),
    }, context.state.evidenceContexts));
};
