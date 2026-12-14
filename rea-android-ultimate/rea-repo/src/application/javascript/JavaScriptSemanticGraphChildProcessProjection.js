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
exports.projectSemanticChildProcesses = void 0;
var javascriptSemanticGraph_js_1 = require("../../domain/javascript/javascriptSemanticGraph.js");
var JavaScriptSemanticGraphConstruction_js_1 = require("./JavaScriptSemanticGraphConstruction.js");
var JavaScriptSemanticGraphEvidence_js_1 = require("./JavaScriptSemanticGraphEvidence.js");
/** Project child creation, argv/env/stdio, listeners, and signals. */
var projectSemanticChildProcesses = function (context) {
    var processNodes = new Map(context.ir.childProcessSpawns.flatMap(function (spawn) {
        var node = addChildProcessNode(context, spawn);
        return node === null ? [] : [[spawn.processId, node]];
    }));
    for (var _i = 0, _a = context.ir.childProcessSpawns; _i < _a.length; _i++) {
        var spawn = _a[_i];
        var child = processNodes.get(spawn.processId);
        if (child === undefined)
            continue;
        projectSpawn(context, spawn, child);
    }
    for (var _b = 0, _c = context.ir.childProcessInteractions; _b < _c.length; _b++) {
        var interaction = _c[_b];
        projectInteraction(context, interaction, processNodes);
    }
};
exports.projectSemanticChildProcesses = projectSemanticChildProcesses;
var addChildProcessNode = function (context, spawn) {
    var _a, _b, _c;
    return (0, JavaScriptSemanticGraphConstruction_js_1.retainSemanticGraphNode)(context.state, context.file, {
        kind: "child-process",
        roleKey: spawn.processId,
        location: spawn.location,
        label: (_a = spawn.command) !== null && _a !== void 0 ? _a : spawn.method,
        functionNodeId: spawn.ownerCallableId === null
            ? null
            : ((_c = (_b = context.callableNodes.get(spawn.ownerCallableId)) === null || _b === void 0 ? void 0 : _b.node_id) !== null && _c !== void 0 ? _c : null),
        properties: {
            argv_count: spawn.argvCount,
            command: spawn.command,
            environment_supplied: spawn.environmentSupplied,
            method: spawn.method,
            stdio_mode: spawn.stdioMode,
        },
    });
};
var projectSpawn = function (context, spawn, child) {
    var callSite = context.callSiteAt(spawn.location);
    (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
        source: callSite,
        target: child,
        relation: "spawns",
        resolution: spawn.resolution === "complete" ? "resolved" : "candidate",
    });
    for (var _i = 0, _a = spawn.projectedResultBindings; _i < _a.length; _i++) {
        var projected = _a[_i];
        (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
            source: child,
            target: context.bindingNodes.get(projected.bindingId),
            relation: "destructures",
            resolution: projected.resolution === "complete" ? "resolved" : "candidate",
            properties: {
                projection_path: __spreadArray([], projected.projectionPath, true),
                projection_resolution: projected.resolution,
            },
        });
    }
    if (spawn.argvCount !== null)
        (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
            source: callSite,
            target: child,
            relation: "supplies-argv",
            resolution: "resolved",
            properties: { argument_count: spawn.argvCount },
        });
    if (spawn.environmentSupplied)
        (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
            source: callSite,
            target: child,
            relation: "supplies-env",
            resolution: "resolved",
        });
    var stdio = addStdioNode(context, spawn, child);
    (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
        source: child,
        target: stdio,
        relation: "connects-stdio",
        resolution: spawn.stdioMode === "dynamic" ? "candidate" : "resolved",
    });
    if (spawn.resolution !== "complete")
        addChildUnknown({
            context: context,
            node: child,
            location: spawn.location,
            relationKinds: ["spawns"],
            detail: "Static ".concat(spawn.method, " command remains unresolved."),
            candidateNodeIds: [],
        });
};
var addStdioNode = function (context, spawn, child) {
    return (0, JavaScriptSemanticGraphConstruction_js_1.retainSemanticGraphNode)(context.state, context.file, {
        kind: "stdio",
        roleKey: "stdio:".concat(spawn.processId),
        location: spawn.location,
        label: spawn.stdioMode,
        functionNodeId: child.function_node_id,
        properties: { mode: spawn.stdioMode },
    });
};
var projectInteraction = function (context, interaction, processNodes) {
    var children = interaction.linkedProcessIds.flatMap(function (identifier) {
        var child = processNodes.get(identifier);
        return child === undefined ? [] : [child];
    });
    var effect = interaction.kind === "listener"
        ? addChildListenerNode(context, interaction)
        : addSignalNode(context, interaction);
    for (var _i = 0, children_1 = children; _i < children_1.length; _i++) {
        var child = children_1[_i];
        (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
            source: interaction.kind === "listener" ? child : effect,
            target: interaction.kind === "listener" ? effect : child,
            relation: interaction.kind === "signal"
                ? "forwards-signal"
                : interaction.eventName === "exit"
                    ? "listens-exit"
                    : "listens-error",
            resolution: interaction.resolution === "complete" ? "resolved" : "candidate",
        });
    }
    if (interaction.resolution !== "complete")
        addChildUnknown({
            context: context,
            node: effect,
            location: interaction.location,
            relationKinds: [
                interaction.kind === "signal"
                    ? "forwards-signal"
                    : interaction.eventName === "exit"
                        ? "listens-exit"
                        : "listens-error",
            ],
            detail: "Static child ".concat(interaction.method, " ownership is ambiguous."),
            candidateNodeIds: children.map(function (_a) {
                var identifier = _a.node_id;
                return identifier;
            }),
        });
};
var addChildListenerNode = function (context, interaction) {
    var _a, _b, _c;
    return (0, JavaScriptSemanticGraphConstruction_js_1.retainSemanticGraphNode)(context.state, context.file, {
        kind: "listener",
        roleKey: interaction.interactionId,
        location: (_a = interaction.listenerLocation) !== null && _a !== void 0 ? _a : interaction.location,
        label: interaction.eventName,
        functionNodeId: interaction.ownerCallableId === null
            ? null
            : ((_c = (_b = context.callableNodes.get(interaction.ownerCallableId)) === null || _b === void 0 ? void 0 : _b.node_id) !== null && _c !== void 0 ? _c : null),
        properties: {
            event_name: interaction.eventName,
            method: interaction.method,
        },
    });
};
var addSignalNode = function (context, interaction) {
    var _a, _b;
    return (0, JavaScriptSemanticGraphConstruction_js_1.retainSemanticGraphNode)(context.state, context.file, {
        kind: "signal",
        roleKey: interaction.interactionId,
        location: interaction.location,
        label: interaction.signalName,
        functionNodeId: interaction.ownerCallableId === null
            ? null
            : ((_b = (_a = context.callableNodes.get(interaction.ownerCallableId)) === null || _a === void 0 ? void 0 : _a.node_id) !== null && _b !== void 0 ? _b : null),
        properties: { signal_name: interaction.signalName },
    });
};
var addChildUnknown = function (input) {
    var _a;
    var context = input.context, node = input.node, location = input.location, relationKinds = input.relationKinds, detail = input.detail, candidateNodeIds = input.candidateNodeIds;
    (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphUnknown)(context.state, (0, javascriptSemanticGraph_js_1.createJavaScriptSemanticGraphUnknown)({
        node_id: (_a = node === null || node === void 0 ? void 0 : node.node_id) !== null && _a !== void 0 ? _a : null,
        family: "child-process",
        relation_kinds: relationKinds,
        reason: "ambiguous-target",
        detail: detail,
        candidate_node_ids: candidateNodeIds,
        evidence: (0, JavaScriptSemanticGraphEvidence_js_1.unknownSemanticEvidence)(context.file, location),
    }, context.state.evidenceContexts));
};
