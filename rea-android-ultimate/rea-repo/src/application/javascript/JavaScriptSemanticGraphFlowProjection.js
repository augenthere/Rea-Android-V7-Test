"use strict";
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
exports.projectSemanticClosureCaptures = exports.projectSemanticReturnValues = exports.projectSemanticPromises = void 0;
exports.projectSemanticFrontiers = projectSemanticFrontiers;
var javascriptSemanticGraph_js_1 = require("../../domain/javascript/javascriptSemanticGraph.js");
var javascriptStaticAnalysisHelpers_js_1 = require("../../domain/javascript/javascriptStaticAnalysisHelpers.js");
var JavaScriptSemanticGraphConstruction_js_1 = require("./JavaScriptSemanticGraphConstruction.js");
var JavaScriptSemanticGraphEvidence_js_1 = require("./JavaScriptSemanticGraphEvidence.js");
/** Project explicit static Promise/task ownership without runtime claims. */
var projectSemanticPromises = function (context) {
    var promiseNodes = new Map(context.ir.promiseOperations.flatMap(function (operation) {
        var _a;
        var owner = operation.ownerCallableId === null
            ? undefined
            : context.callableNodes.get(operation.ownerCallableId);
        var node = (0, JavaScriptSemanticGraphConstruction_js_1.retainSemanticGraphNode)(context.state, context.file, {
            kind: operation.kind === "awaited-expression" ? "task" : "promise",
            roleKey: operation.promiseId,
            location: operation.location,
            label: promiseLabel(operation),
            functionNodeId: (_a = owner === null || owner === void 0 ? void 0 : owner.node_id) !== null && _a !== void 0 ? _a : null,
            properties: {
                method: operation.method,
                operation_kind: operation.kind,
                ownership: operation.ownership,
                source_resolution: operation.sourceResolution,
            },
        });
        return node === null ? [] : [[operation.promiseId, node]];
    }));
    for (var _i = 0, _a = context.ir.promiseOperations; _i < _a.length; _i++) {
        var operation = _a[_i];
        var promise = promiseNodes.get(operation.promiseId);
        if (promise === undefined)
            continue;
        projectPromiseCreation(context, operation, promise);
        projectPromiseSources(context, operation, promise, promiseNodes);
        projectPromiseOwnership(context, operation, promise);
        if (operation.sourceResolution !== "complete" &&
            ["chain", "aggregate", "awaited-expression"].includes(operation.kind))
            addPromiseUnknown(context, operation, promise, promiseNodes);
    }
};
exports.projectSemanticPromises = projectSemanticPromises;
var promiseLabel = function (operation) {
    return operation.kind === "awaited-expression"
        ? "awaited expression"
        : "Promise.".concat(operation.method);
};
var projectPromiseCreation = function (context, operation, promise) {
    if (operation.kind === "awaited-expression")
        return;
    (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
        source: context.callSiteAt(operation.location),
        target: promise,
        relation: "creates-promise",
        resolution: operation.kind === "chain" || operation.sourceResolution !== "complete"
            ? "candidate"
            : "resolved",
    });
};
var projectPromiseSources = function (context, operation, promise, promiseNodes) {
    for (var _i = 0, _a = operation.sourcePromiseIds; _i < _a.length; _i++) {
        var sourceId = _a[_i];
        var source = promiseNodes.get(sourceId);
        if (operation.kind === "aggregate")
            (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
                source: promise,
                target: source,
                relation: "aggregates",
                resolution: operation.sourceResolution === "complete" ? "resolved" : "candidate",
            });
        else
            (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
                source: source,
                target: promise,
                relation: "chains",
                resolution: operation.sourceResolution === "complete" ? "resolved" : "candidate",
            });
    }
};
var projectPromiseOwnership = function (context, operation, promise) {
    var owner = operation.ownerCallableId === null
        ? context.moduleNode
        : context.callableNodes.get(operation.ownerCallableId);
    if (operation.ownership === "awaited")
        (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
            source: owner,
            target: promise,
            relation: "awaits",
            resolution: "resolved",
        });
    else if (operation.ownership === "assigned")
        (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
            source: operation.ownerBindingId === null
                ? undefined
                : context.bindingNodes.get(operation.ownerBindingId),
            target: promise,
            relation: "owns",
            resolution: "resolved",
        });
    else if (operation.ownership === "returned")
        (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
            source: operation.returnSiteId === null
                ? undefined
                : context.returnSiteNodes.get(operation.returnSiteId),
            target: promise,
            relation: "returns-task",
            resolution: "resolved",
        });
    else if (operation.ownership === "detached")
        (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
            source: owner,
            target: promise,
            relation: "detaches-task",
            resolution: "resolved",
        });
};
var addPromiseUnknown = function (context, operation, promise, promiseNodes) {
    var relation = operation.kind === "aggregate" ? "aggregates" : "chains";
    (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphUnknown)(context.state, (0, javascriptSemanticGraph_js_1.createJavaScriptSemanticGraphUnknown)({
        node_id: promise.node_id,
        family: "promise-ownership",
        relation_kinds: [relation],
        reason: "ambiguous-target",
        detail: "Static ".concat(operation.method, " source resolution was ").concat(operation.sourceResolution, "."),
        candidate_node_ids: operation.sourcePromiseIds.flatMap(function (identifier) {
            var candidate = promiseNodes.get(identifier);
            return candidate === undefined ? [] : [candidate.node_id];
        }),
        evidence: (0, JavaScriptSemanticGraphEvidence_js_1.unknownSemanticEvidence)(context.file, operation.location),
    }, context.state.evidenceContexts));
};
/** Link direct return expressions to their retained semantic references. */
var projectSemanticReturnValues = function (context) {
    for (var _i = 0, _a = context.ir.callables; _i < _a.length; _i++) {
        var callable = _a[_i];
        for (var _b = 0, _c = callable.returnSites; _b < _c.length; _b++) {
            var site = _c[_b];
            var returnNode = context.returnSiteNodes.get(site.returnSiteId);
            var references = context.referenceNodesWithin(site.location);
            for (var _d = 0, references_1 = references; _d < references_1.length; _d++) {
                var reference = references_1[_d];
                (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
                    source: reference,
                    target: returnNode,
                    relation: "aliases",
                    resolution: site.identityReferenceLocation !== null &&
                        (0, javascriptStaticAnalysisHelpers_js_1.sourceRangesEqual)(reference.identity.source_range, site.identityReferenceLocation)
                        ? "resolved"
                        : "candidate",
                });
            }
        }
    }
};
exports.projectSemanticReturnValues = projectSemanticReturnValues;
/** Link each captured binding to the callable at the exact reference site. */
var projectSemanticClosureCaptures = function (context) {
    for (var _i = 0, _a = context.ir.closureCaptures; _i < _a.length; _i++) {
        var capture = _a[_i];
        (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
            source: context.bindingNodes.get(capture.bindingId),
            target: context.callableNodes.get(capture.callableId),
            relation: "captures",
            resolution: "resolved",
            evidence: (0, JavaScriptSemanticGraphEvidence_js_1.inferredSemanticEvidenceAt)(context.file, capture.referenceLocation),
        });
    }
};
exports.projectSemanticClosureCaptures = projectSemanticClosureCaptures;
/** Retain bounded unresolved dynamic-call, dynamic-property and dynamic-scope frontiers. */
function projectSemanticFrontiers(context) {
    var _i, _a, _b, index, frontier, family, relationKinds, unknown;
    var _c, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                _i = 0, _a = context.ir.frontiers.entries();
                _e.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 5];
                _b = _a[_i], index = _b[0], frontier = _b[1];
                if (!(index % 64 === 0)) return [3 /*break*/, 3];
                return [4 /*yield*/];
            case 2:
                _e.sent();
                _e.label = 3;
            case 3:
                family = frontier.kind === "dynamic-call"
                    ? "call-flow"
                    : frontier.kind === "dynamic-scope"
                        ? "data-flow"
                        : "object-flow";
                relationKinds = frontier.kind === "dynamic-call"
                    ? ["calls"]
                    : frontier.kind === "dynamic-scope"
                        ? ["reads", "writes"]
                        : ["reads-property", "writes-property"];
                unknown = (0, javascriptSemanticGraph_js_1.createJavaScriptSemanticGraphUnknown)({
                    node_id: frontier.callableId === null
                        ? context.moduleNode.node_id
                        : ((_d = (_c = context.callableNodes.get(frontier.callableId)) === null || _c === void 0 ? void 0 : _c.node_id) !== null && _d !== void 0 ? _d : context.moduleNode.node_id),
                    family: family,
                    relation_kinds: __spreadArray([], relationKinds, true),
                    reason: frontier.kind,
                    detail: frontier.reason,
                    candidate_node_ids: [],
                    evidence: (0, JavaScriptSemanticGraphEvidence_js_1.unknownSemanticEvidence)(context.file, frontier.location),
                }, context.state.evidenceContexts);
                (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphUnknown)(context.state, unknown);
                _e.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 1];
            case 5: return [2 /*return*/];
        }
    });
}
