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
exports.joinInterfaceBuilderDispatch = exports.traceNativeInvestigationGraph = exports.nativeInvestigationTraceSchema = exports.nativeInvestigationTraceLimitsSchema = exports.nativeInvestigationGraphSchema = exports.nativeInvestigationCoverageSchema = exports.nativeInvestigationEdgeSchema = exports.nativeInvestigationRelationSchema = exports.nativeInvestigationNodeSchema = exports.nativeInvestigationNodeKindSchema = void 0;
var zod_1 = require("zod");
var objcSwiftMetadata_js_1 = require("./objcSwiftMetadata.js");
var jsonValue_js_1 = require("../jsonValue.js");
/** Entity kinds shared by decoded Interface Builder archives and native code. */
exports.nativeInvestigationNodeKindSchema = zod_1.z.enum([
    "storyboard",
    "scene",
    "view_controller",
    "view",
    "control",
    "constraint",
    "layout_guide",
    "resource",
    "placeholder",
    "external_object",
    "outlet",
    "action",
    "segue",
    "objc_class",
    "objc_selector",
    "swift_declaration",
    "swift_requirement",
    "dispatch_table",
    "dispatch_slot",
    "thunk",
    "function",
    "state_value",
    "global_value",
    "field",
    "branch_condition",
    "sink",
    "unknown",
]);
/** One UI, dispatch, or value entity with optional decoded source location. */
exports.nativeInvestigationNodeSchema = zod_1.z.strictObject({
    id: zod_1.z.string().min(1),
    kind: exports.nativeInvestigationNodeKindSchema,
    name: zod_1.z.string().min(1),
    location: objcSwiftMetadata_js_1.nativeMetadataLocationSchema.nullable(),
    attributes: zod_1.z.record(zod_1.z.string(), jsonValue_js_1.jsonValueSchema),
    evidence: zod_1.z.array(objcSwiftMetadata_js_1.nativeMetadataEvidenceSchema),
});
/** Relationship types preserve UI wiring, native dispatch, and value flow. */
exports.nativeInvestigationRelationSchema = zod_1.z.enum([
    "contains",
    "outlet_to",
    "target_action",
    "segue_to",
    "objc_dispatch",
    "swift_witness_dispatch",
    "swift_vtable_dispatch",
    "thunk_to",
    "direct_call",
    "indirect_call",
    "provider_call",
    "reads",
    "writes",
    "flows_to",
    "controls",
]);
/** An observed, inferred, or unresolved relationship between entities. */
exports.nativeInvestigationEdgeSchema = zod_1.z.discriminatedUnion("resolution", [
    zod_1.z.strictObject({
        id: zod_1.z.string().min(1),
        from: zod_1.z.string().min(1),
        to: zod_1.z.string().min(1),
        relation: exports.nativeInvestigationRelationSchema,
        resolution: zod_1.z.enum(["observed", "inferred", "resolved", "ambiguous"]),
        evidence: zod_1.z.array(objcSwiftMetadata_js_1.nativeMetadataEvidenceSchema).min(1),
        limitations: zod_1.z.array(zod_1.z.string()),
    }),
    zod_1.z.strictObject({
        id: zod_1.z.string().min(1),
        from: zod_1.z.string().min(1),
        to: zod_1.z.null(),
        relation: exports.nativeInvestigationRelationSchema,
        resolution: zod_1.z.literal("unresolved"),
        reason: zod_1.z.string().min(1),
        evidence: zod_1.z.array(objcSwiftMetadata_js_1.nativeMetadataEvidenceSchema),
        limitations: zod_1.z.array(zod_1.z.string()),
    }),
]);
/** Explicit inventory coverage so missing graph parts are not read as absent. */
exports.nativeInvestigationCoverageSchema = zod_1.z.strictObject({
    facet: zod_1.z.string().min(1),
    status: zod_1.z.enum(["complete", "partial", "unsupported", "not_requested"]),
    reason: zod_1.z.string().nullable(),
    examined: zod_1.z.number().int().nonnegative(),
    omitted: zod_1.z.number().int().nonnegative(),
});
/** Complete provider-neutral graph bound to one immutable target identity. */
exports.nativeInvestigationGraphSchema = zod_1.z.strictObject({
    target_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    provider: zod_1.z.strictObject({
        id: zod_1.z.string().min(1),
        version: zod_1.z.string().nullable(),
        tool_version: zod_1.z.string().min(1),
    }),
    nodes: zod_1.z.array(exports.nativeInvestigationNodeSchema),
    edges: zod_1.z.array(exports.nativeInvestigationEdgeSchema),
    coverage: zod_1.z.array(exports.nativeInvestigationCoverageSchema),
    truncated: zod_1.z.boolean(),
});
/** Caller-controlled hard limits for a bounded relationship trace. */
exports.nativeInvestigationTraceLimitsSchema = zod_1.z.strictObject({
    max_depth: zod_1.z.number().int().min(0).max(32).default(8),
    max_nodes: zod_1.z.number().int().min(1).max(2000).default(250),
    max_edges: zod_1.z.number().int().min(1).max(5000).default(500),
});
/** Exact graph route and any unresolved edges encountered along the route. */
exports.nativeInvestigationTraceSchema = zod_1.z.strictObject({
    target_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    provider: exports.nativeInvestigationGraphSchema.shape.provider,
    start: zod_1.z.string().min(1),
    direction: zod_1.z.enum(["forward", "backward"]),
    nodes: zod_1.z.array(exports.nativeInvestigationNodeSchema),
    edges: zod_1.z.array(exports.nativeInvestigationEdgeSchema),
    unresolved: zod_1.z.array(exports.nativeInvestigationEdgeSchema),
    reached_depth: zod_1.z.number().int().nonnegative(),
    truncated: zod_1.z.boolean(),
    reason: zod_1.z.string().nullable(),
    coverage: zod_1.z.array(exports.nativeInvestigationCoverageSchema),
    limitations: zod_1.z.array(zod_1.z.string().min(1)),
});
/** Trace known relationships while retaining unknown indirect dispatch edges. */
var traceNativeInvestigationGraph = function (graph, input) {
    var _a, _b, _c, _d;
    var start = graph.nodes.find(function (_a) {
        var id = _a.id;
        return id === input.start;
    });
    if (start === undefined)
        return {
            target_sha256: graph.target_sha256,
            provider: graph.provider,
            start: input.start,
            direction: (_a = input.direction) !== null && _a !== void 0 ? _a : "forward",
            nodes: [],
            edges: [],
            unresolved: [],
            reached_depth: 0,
            truncated: false,
            reason: "start_node_missing",
            coverage: graph.coverage,
            limitations: [
                "The requested start node is absent from the supplied graph.",
            ],
        };
    var limits = exports.nativeInvestigationTraceLimitsSchema.parse((_b = input.limits) !== null && _b !== void 0 ? _b : {});
    var direction = (_c = input.direction) !== null && _c !== void 0 ? _c : "forward";
    var nodeById = new Map(graph.nodes.map(function (node) { return [node.id, node]; }));
    var visited = new Set([start.id]);
    var selectedEdges = new Map();
    var unresolved = new Map();
    var queue = [
        { id: start.id, depth: 0 },
    ];
    var reachedDepth = 0;
    var truncated = false;
    var reason = null;
    var adjacency = new Map();
    for (var _i = 0, _e = graph.edges; _i < _e.length; _i++) {
        var edge = _e[_i];
        var nodeId = direction === "forward" ? edge.from : edge.to;
        if (nodeId === null)
            continue;
        var entries = adjacency.get(nodeId);
        if (entries === undefined)
            adjacency.set(nodeId, [edge]);
        else
            entries.push(edge);
    }
    while (queue.length > 0) {
        var current = queue.shift();
        if (current === undefined)
            break;
        var adjacent = (_d = adjacency.get(current.id)) !== null && _d !== void 0 ? _d : [];
        for (var _f = 0, adjacent_1 = adjacent; _f < adjacent_1.length; _f++) {
            var edge = adjacent_1[_f];
            if (selectedEdges.size + unresolved.size >= limits.max_edges) {
                truncated = true;
                reason = "max_edges_reached";
                break;
            }
            if (edge.resolution === "unresolved") {
                unresolved.set(edge.id, edge);
                continue;
            }
            var nextId = direction === "forward" ? edge.to : edge.from;
            var alreadyVisited = visited.has(nextId);
            if (!alreadyVisited && current.depth >= limits.max_depth) {
                truncated = true;
                reason !== null && reason !== void 0 ? reason : (reason = "max_depth_reached");
                continue;
            }
            // Check destination capacity before retaining its edge. Otherwise the node
            // bound leaves a resolved edge pointing outside the returned trace.
            if (!alreadyVisited && visited.size >= limits.max_nodes) {
                truncated = true;
                reason = "max_nodes_reached";
                break;
            }
            selectedEdges.set(edge.id, edge);
            if (alreadyVisited)
                continue;
            if (!nodeById.has(nextId)) {
                truncated = true;
                reason !== null && reason !== void 0 ? reason : (reason = "edge_target_missing_from_graph");
                continue;
            }
            visited.add(nextId);
            // A retained node has already been reached even if a later sibling
            // exhausts a budget before this node is dequeued for expansion.
            reachedDepth = Math.max(reachedDepth, current.depth + 1);
            queue.push({ id: nextId, depth: current.depth + 1 });
        }
        if (reason === "max_edges_reached" || reason === "max_nodes_reached")
            break;
    }
    return {
        target_sha256: graph.target_sha256,
        provider: graph.provider,
        start: start.id,
        direction: direction,
        nodes: __spreadArray([], visited, true).flatMap(function (id) {
            var node = nodeById.get(id);
            return node === undefined ? [] : [node];
        }),
        edges: __spreadArray([], selectedEdges.values(), true),
        unresolved: __spreadArray([], unresolved.values(), true),
        reached_depth: reachedDepth,
        truncated: truncated,
        reason: reason,
        coverage: graph.coverage,
        limitations: [
            "Static analysis does not prove that an authored UI action is reachable or executed at runtime.",
            "Provider call graphs may omit unresolved indirect dispatch.",
        ],
    };
};
exports.traceNativeInvestigationGraph = traceNativeInvestigationGraph;
/** Join authored UI actions to exact Objective-C method symbols when known. */
var joinInterfaceBuilderDispatch = function (graph, metadata) {
    var _a, _b;
    var nodes = new Map(graph.nodes.map(function (node) { return [node.id, node]; }));
    var edges = __spreadArray([], graph.edges, true);
    var existingEdgeIds = new Set(edges.map(function (_a) {
        var id = _a.id;
        return id;
    }));
    var selectorNodesByAction = new Map();
    for (var _i = 0, edges_1 = edges; _i < edges_1.length; _i++) {
        var edge = edges_1[_i];
        if (edge.resolution === "observed" &&
            edge.relation === "target_action" &&
            ((_a = nodes.get(edge.to)) === null || _a === void 0 ? void 0 : _a.kind) === "objc_selector")
            selectorNodesByAction.set(edge.from, edge.to);
    }
    var examined = 0;
    var resolved = 0;
    var inferredWithoutOwnerClass = 0;
    var _loop_1 = function (action) {
        if (action.kind !== "action")
            return "continue";
        var selector = action.attributes.selector;
        if (typeof selector !== "string" || selector.length === 0)
            return "continue";
        var selectorNodeId = selectorNodesByAction.get(action.id);
        if (selectorNodeId === undefined)
            return "continue";
        var destinationEdge = edges.find(function (edge) {
            var _a, _b;
            return edge.resolution === "observed" &&
                edge.relation === "target_action" &&
                edge.from === action.id &&
                ["view_controller", "placeholder", "external_object"].includes((_b = (_a = nodes.get(edge.to)) === null || _a === void 0 ? void 0 : _a.kind) !== null && _b !== void 0 ? _b : "");
        });
        if (destinationEdge === undefined ||
            destinationEdge.resolution !== "observed")
            return "continue";
        var owner = nodes.get(destinationEdge.to);
        examined += 1;
        var declaredClass = owner === null || owner === void 0 ? void 0 : owner.attributes.class_name;
        var className = typeof declaredClass === "string" &&
            declaredClass.length > 0 &&
            (owner === null || owner === void 0 ? void 0 : owner.kind) === "view_controller"
            ? declaredClass
            : null;
        var candidates = metadata.objc_dispatch_implementations.filter(function (candidate) {
            return candidate.method_type === "instance" &&
                candidate.selector === selector &&
                (className === null ||
                    candidate.class_name.replace(/\([^)]*\)$/u, "") === className);
        });
        var implementation = candidates.length === 1 ? candidates[0] : undefined;
        var edgeId = "dispatch:".concat(selectorNodeId, ":").concat((_b = className !== null && className !== void 0 ? className : owner === null || owner === void 0 ? void 0 : owner.id) !== null && _b !== void 0 ? _b : "unknown", ":").concat(selector);
        if (existingEdgeIds.has(edgeId))
            return "continue";
        existingEdgeIds.add(edgeId);
        if (implementation === undefined ||
            implementation.implementation_address === null) {
            edges.push({
                id: edgeId,
                from: selectorNodeId,
                to: null,
                relation: "objc_dispatch",
                resolution: "unresolved",
                reason: candidates.length > 1
                    ? "selector_has_multiple_candidate_implementations"
                    : "implementation_not_resolved_from_binary_metadata_or_provider_symbols",
                evidence: __spreadArray(__spreadArray([], action.evidence, true), candidates.flatMap(function (_a) {
                    var evidence = _a.evidence;
                    return evidence;
                }), true),
                limitations: [
                    "A missing or ambiguous symbol match does not prove that the runtime implementation is absent.",
                ],
            });
            return "continue";
        }
        var functionId = "native:function:".concat(implementation.implementation_address);
        if (!nodes.has(functionId))
            nodes.set(functionId, {
                id: functionId,
                kind: "function",
                name: "".concat(implementation.class_name, " ").concat(selector),
                location: {
                    address: implementation.implementation_address,
                    file_offset: implementation.location.file_offset,
                },
                attributes: {
                    class_name: implementation.class_name,
                    selector: selector,
                    method_type: implementation.method_type,
                },
                evidence: implementation.evidence,
            });
        edges.push({
            id: edgeId,
            from: selectorNodeId,
            to: functionId,
            relation: "objc_dispatch",
            resolution: className !== null && implementation.decode.status === "decoded"
                ? "resolved"
                : "inferred",
            evidence: __spreadArray(__spreadArray([], action.evidence, true), implementation.evidence, true),
            limitations: className === null
                ? [
                    "The selector uniquely matches a encoded or symbolized method, but the Interface Builder receiver is an unresolved placeholder; runtime dispatch was not observed.",
                ]
                : [
                    "The Interface Builder target and encoded or symbolized method agree on class and selector; runtime dispatch and dynamically supplied targets were not observed.",
                ],
        });
        resolved += 1;
        if (className === null)
            inferredWithoutOwnerClass += 1;
    };
    for (var _c = 0, _d = nodes.values(); _c < _d.length; _c++) {
        var action = _d[_c];
        _loop_1(action);
    }
    return exports.nativeInvestigationGraphSchema.parse(__assign(__assign({}, graph), { provider: {
            id: "rea-native-investigation",
            version: null,
            tool_version: "rea-native-investigation/1",
        }, nodes: __spreadArray([], nodes.values(), true), edges: edges, coverage: __spreadArray(__spreadArray([], graph.coverage, true), [
            {
                facet: "ui_to_objc_dispatch",
                status: examined === resolved && inferredWithoutOwnerClass === 0
                    ? "complete"
                    : "partial",
                reason: examined === resolved && inferredWithoutOwnerClass === 0
                    ? null
                    : inferredWithoutOwnerClass > 0
                        ? "some_action_receivers_remain_placeholders"
                        : "some_action_implementations_not_resolved",
                examined: examined,
                omitted: examined - resolved + inferredWithoutOwnerClass,
            },
        ], false) }));
};
exports.joinInterfaceBuilderDispatch = joinInterfaceBuilderDispatch;
