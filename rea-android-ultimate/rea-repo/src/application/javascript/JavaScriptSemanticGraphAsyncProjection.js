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
exports.projectSemanticTimers = exports.projectSemanticEvents = void 0;
var compactStringIdentity_js_1 = require("../../domain/compactStringIdentity.js");
var javascriptSemanticGraph_js_1 = require("../../domain/javascript/javascriptSemanticGraph.js");
var JavaScriptSemanticGraphConstruction_js_1 = require("./JavaScriptSemanticGraphConstruction.js");
var JavaScriptSemanticGraphEvidence_js_1 = require("./JavaScriptSemanticGraphEvidence.js");
/** Project literal EventEmitter registrations, removals, and dispatches. */
var projectSemanticEvents = function (context) {
    var _a;
    var eventNodes = new Map();
    for (var _i = 0, _b = context.ir.eventOperations; _i < _b.length; _i++) {
        var operation = _b[_i];
        var eventKey = operation.eventName === null
            ? operation.eventId
            : "".concat(operation.emitterKey, "\0").concat((0, compactStringIdentity_js_1.compactStringIdentityKey)(operation.eventName));
        var event_1 = (_a = eventNodes.get(eventKey)) !== null && _a !== void 0 ? _a : addEventNode(context, operation, eventKey);
        if (event_1 === null)
            continue;
        eventNodes.set(eventKey, event_1);
        var relation = eventRelation(operation);
        if (operation.kind === "dispatch")
            (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
                source: eventEmitterNode(context, operation),
                target: event_1,
                relation: relation,
                resolution: operation.resolution === "complete" ? "resolved" : "candidate",
            });
        else {
            var listener = addListenerNode(context, operation);
            (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
                source: event_1,
                target: listener,
                relation: relation,
                resolution: operation.resolution === "complete" ? "resolved" : "candidate",
            });
        }
        if (operation.resolution !== "complete")
            addEventUnknown(context, operation, event_1, relation);
    }
};
exports.projectSemanticEvents = projectSemanticEvents;
var addEventNode = function (context, operation, eventKey) {
    return (0, JavaScriptSemanticGraphConstruction_js_1.retainSemanticGraphNode)(context.state, context.file, {
        kind: "event",
        roleKey: "event:".concat(eventKey),
        location: operation.eventName === null ? operation.location : null,
        label: operation.eventName === null ||
            operation.eventName.length <= "event".length
            ? operation.eventName
            : "event",
        functionNodeId: null,
        properties: {
            emitter_key: operation.emitterKey,
            event_name: operation.eventName,
        },
    });
};
var addListenerNode = function (context, operation) {
    var _a, _b, _c;
    return (0, JavaScriptSemanticGraphConstruction_js_1.retainSemanticGraphNode)(context.state, context.file, {
        kind: "listener",
        roleKey: "listener:".concat(operation.eventId),
        location: (_a = operation.listenerLocation) !== null && _a !== void 0 ? _a : operation.location,
        label: operation.eventName === null
            ? operation.method
            : operation.eventName.length <= "listener".length
                ? "".concat(operation.method, ":").concat(operation.eventName)
                : "".concat(operation.method, ":listener"),
        functionNodeId: operation.ownerCallableId === null
            ? null
            : ((_c = (_b = context.callableNodes.get(operation.ownerCallableId)) === null || _b === void 0 ? void 0 : _b.node_id) !== null && _c !== void 0 ? _c : null),
        properties: {
            emitter_key: operation.emitterKey,
            event_name: operation.eventName,
            method: operation.method,
        },
    });
};
var eventEmitterNode = function (context, operation) {
    var _a, _b;
    return (_a = (operation.emitterBindingId === null
        ? undefined
        : context.bindingNodes.get(operation.emitterBindingId))) !== null && _a !== void 0 ? _a : (operation.ownerCallableId === null
        ? context.moduleNode
        : ((_b = context.callableNodes.get(operation.ownerCallableId)) !== null && _b !== void 0 ? _b : context.moduleNode));
};
var eventRelation = function (operation) {
    return operation.kind === "register"
        ? "registers-listener"
        : operation.kind === "remove"
            ? "removes-listener"
            : "dispatches-candidate";
};
var addEventUnknown = function (context, operation, event, relation) {
    (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphUnknown)(context.state, (0, javascriptSemanticGraph_js_1.createJavaScriptSemanticGraphUnknown)({
        node_id: event.node_id,
        family: "event",
        relation_kinds: [relation],
        reason: "ambiguous-target",
        detail: operation.eventName === null
            ? "Dynamic ".concat(operation.method, " event name remains unresolved.")
            : "Static ".concat(operation.method, " emitter identity is partial."),
        candidate_node_ids: [],
        evidence: (0, JavaScriptSemanticGraphEvidence_js_1.unknownSemanticEvidence)(context.file, operation.location),
    }, context.state.evidenceContexts));
};
/** Project Node timer scheduling and exact local handle cancellation. */
var projectSemanticTimers = function (context) {
    var timerNodes = new Map(context.ir.timerOperations.flatMap(function (operation) {
        var _a;
        if (operation.kind !== "schedule")
            return [];
        var owner = operation.ownerCallableId === null
            ? undefined
            : context.callableNodes.get(operation.ownerCallableId);
        var timer = (0, JavaScriptSemanticGraphConstruction_js_1.retainSemanticGraphNode)(context.state, context.file, {
            kind: "timer",
            roleKey: operation.timerId,
            location: operation.location,
            label: operation.method,
            functionNodeId: (_a = owner === null || owner === void 0 ? void 0 : owner.node_id) !== null && _a !== void 0 ? _a : null,
            properties: {
                delay_milliseconds: operation.delayMilliseconds,
                method: operation.method,
            },
        });
        return timer === null ? [] : [[operation.timerId, timer]];
    }));
    for (var _i = 0, _a = context.ir.timerOperations; _i < _a.length; _i++) {
        var operation = _a[_i];
        if (operation.kind === "schedule")
            projectTimerSchedule(context, operation, timerNodes);
        else
            projectTimerCancellation(context, operation, timerNodes);
    }
};
exports.projectSemanticTimers = projectSemanticTimers;
var projectTimerSchedule = function (context, operation, timerNodes) {
    (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
        source: context.callSiteAt(operation.location),
        target: timerNodes.get(operation.timerId),
        relation: "schedules-timer",
        resolution: "resolved",
    });
    for (var _i = 0, _a = operation.projectedResultBindings; _i < _a.length; _i++) {
        var projected = _a[_i];
        (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
            source: timerNodes.get(operation.timerId),
            target: context.bindingNodes.get(projected.bindingId),
            relation: "destructures",
            resolution: projected.resolution === "complete" ? "resolved" : "candidate",
            properties: {
                projection_path: __spreadArray([], projected.projectionPath, true),
                projection_resolution: projected.resolution,
            },
        });
    }
};
var projectTimerCancellation = function (context, operation, timerNodes) {
    var _a;
    var callSite = context.callSiteAt(operation.location);
    var target = operation.linkedTimerId === null
        ? undefined
        : timerNodes.get(operation.linkedTimerId);
    (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
        source: callSite,
        target: target,
        relation: "cancels-timer",
        resolution: operation.resolution === "complete" ? "resolved" : "candidate",
    });
    if (operation.resolution === "complete")
        return;
    (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphUnknown)(context.state, (0, javascriptSemanticGraph_js_1.createJavaScriptSemanticGraphUnknown)({
        node_id: (_a = callSite === null || callSite === void 0 ? void 0 : callSite.node_id) !== null && _a !== void 0 ? _a : null,
        family: "timer",
        relation_kinds: ["cancels-timer"],
        reason: "ambiguous-target",
        detail: "Static ".concat(operation.method, " handle resolution was ").concat(operation.resolution, "."),
        candidate_node_ids: [],
        evidence: (0, JavaScriptSemanticGraphEvidence_js_1.unknownSemanticEvidence)(context.file, operation.location),
    }, context.state.evidenceContexts));
};
