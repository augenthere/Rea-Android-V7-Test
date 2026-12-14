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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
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
exports.traceNativeUiAction = void 0;
var zod_1 = require("zod");
var interfaceBuilderGraph_js_1 = require("../../domain/apple/interfaceBuilderGraph.js");
var nativeInvestigationGraph_js_1 = require("../../domain/native/nativeInvestigationGraph.js");
var objcSwiftMetadata_js_1 = require("../../domain/native/objcSwiftMetadata.js");
var NativeDispatchMetadataInspection_js_1 = require("./NativeDispatchMetadataInspection.js");
var jsonValue_js_1 = require("../../domain/jsonValue.js");
var NativeCallRoutes_js_1 = require("./NativeCallRoutes.js");
var SourceLimitations_js_1 = require("../SourceLimitations.js");
var result_js_1 = require("../../domain/result.js");
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var analysisErrorProjection_js_1 = require("../../domain/analysisErrorProjection.js");
/** Build a UI-to-code trace from the active app and selected native provider. */
var traceNativeUiAction = function (analysis, input, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, uiExecution, metadataExecution, metadata, targetSha256, graph, coverage, decoded, archiveDecode, documentsFound, bounded, selected, native, address, id, trace_1, initial, expanded, finalGraph, trace;
    var _b, _c, _d, _e;
    return __generator(this, function (_f) {
        switch (_f.label) {
            case 0: return [4 /*yield*/, Promise.all([
                    analysis.execute("decode_interface_builder", {
                        max_documents: 64,
                        max_objects: input.max_nodes,
                        max_connections: input.max_edges,
                    }, signal === undefined ? {} : { signal: signal }),
                    (0, NativeDispatchMetadataInspection_js_1.inspectNativeDispatch)(analysis, 20000, signal),
                ])];
            case 1:
                _a = _f.sent(), uiExecution = _a[0], metadataExecution = _a[1];
                if (!uiExecution.ok && uiExecution.error._tag === "AnalysisCancelledError")
                    return [2 /*return*/, (0, result_js_1.err)(uiExecution.error)];
                if (!metadataExecution.ok)
                    return [2 /*return*/, (0, result_js_1.err)(metadataExecution.error)];
                metadata = objcSwiftMetadata_js_1.nativeDispatchMetadataResultSchema.parse(metadataExecution.value);
                targetSha256 = metadata.target_sha256;
                if (targetSha256 === null)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("inspect_native_dispatch_metadata", "Dispatch metadata lacks target identity"))];
                graph = emptyGraph(targetSha256, metadata.provider);
                coverage = [];
                if (uiExecution.ok) {
                    decoded = interfaceBuilderGraph_js_1.interfaceBuilderAnalysisSchema.safeParse(uiExecution.value.result);
                    if (!decoded.success)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("decode_interface_builder", "artifact provider returned an invalid interface graph"))];
                    if (decoded.data.target_sha256 !== targetSha256)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("decode_interface_builder", "UI and native provider results refer to different target SHA-256 values"))];
                    graph = (0, nativeInvestigationGraph_js_1.joinInterfaceBuilderDispatch)(decoded.data.graph, metadata.result);
                    archiveDecode = decoded.data.graph.coverage.find(function (facet) { return facet.facet === "archive_decode"; });
                    documentsFound = decoded.data.documents.length > 0;
                    coverage.push({
                        facet: "interface_builder_archives",
                        status: (archiveDecode === null || archiveDecode === void 0 ? void 0 : archiveDecode.status) === "partial" ||
                            (archiveDecode === null || archiveDecode === void 0 ? void 0 : archiveDecode.status) === "complete" ||
                            (archiveDecode === null || archiveDecode === void 0 ? void 0 : archiveDecode.status) === "unsupported"
                            ? archiveDecode.status
                            : documentsFound
                                ? "complete"
                                : "unsupported",
                        reason: (_b = archiveDecode === null || archiveDecode === void 0 ? void 0 : archiveDecode.reason) !== null && _b !== void 0 ? _b : (documentsFound
                            ? null
                            : "no_compiled_interface_builder_archives_found"),
                        examined: (_c = archiveDecode === null || archiveDecode === void 0 ? void 0 : archiveDecode.examined) !== null && _c !== void 0 ? _c : decoded.data.documents.length,
                        omitted: (_d = archiveDecode === null || archiveDecode === void 0 ? void 0 : archiveDecode.omitted) !== null && _d !== void 0 ? _d : 0,
                    });
                    bounded = boundUiGraph(graph, input.max_nodes, input.max_edges);
                    graph = bounded.graph;
                    if (bounded.truncated)
                        coverage.push({
                            facet: "interface_builder_graph",
                            status: "partial",
                            reason: "native_trace_output_bounds_reached",
                            examined: decoded.data.graph.nodes.length + decoded.data.graph.edges.length,
                            omitted: bounded.omitted,
                        });
                }
                else {
                    coverage.push({
                        facet: "interface_builder_archives",
                        status: "unsupported",
                        reason: (0, analysisErrorProjection_js_1.projectAnalysisError)(uiExecution.error).message,
                        examined: 0,
                        omitted: 0,
                    });
                }
                selected = resolveUiAction(graph, input.action);
                if (!(selected.nodeId === null && selected.candidates.length === 0)) return [3 /*break*/, 3];
                return [4 /*yield*/, analysis.execute("procedure_address", { procedure: input.action }, signal === undefined ? {} : { signal: signal })];
            case 2:
                native = _f.sent();
                if (!native.ok && native.error._tag === "AnalysisCancelledError")
                    return [2 /*return*/, (0, result_js_1.err)(native.error)];
                if (!native.ok &&
                    native.error._tag !== "AnalysisCapabilityUnavailableError")
                    return [2 /*return*/, (0, result_js_1.err)(native.error)];
                if (native.ok) {
                    address = zod_1.z.string().safeParse(native.value.result);
                    if (!address.success || ((_e = native.value.subject) === null || _e === void 0 ? void 0 : _e.sha256) !== targetSha256)
                        return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("procedure_address", "Native seed lacks a validated address or matching target identity"))];
                    id = "native:function:".concat(address.data);
                    graph.nodes.push({
                        id: id,
                        kind: "function",
                        name: input.action,
                        location: { address: address.data, file_offset: null },
                        attributes: { resolved_by: native.value.provider.id },
                        evidence: [
                            {
                                kind: "reference",
                                description: "Provider resolved the explicit native seed ".concat(input.action),
                                location: { address: address.data, file_offset: null },
                                artifact_path: null,
                                artifact_sha256: targetSha256,
                            },
                        ],
                    });
                    selected = { nodeId: id, candidates: [], reason: null };
                }
                _f.label = 3;
            case 3:
                if (selected.nodeId === null) {
                    coverage.push.apply(coverage, graph.coverage);
                    trace_1 = {
                        target_sha256: graph.target_sha256,
                        provider: graph.provider,
                        start: input.action,
                        direction: "forward",
                        nodes: selected.candidates,
                        edges: [],
                        unresolved: [],
                        reached_depth: 0,
                        truncated: graph.truncated,
                        reason: selected.reason,
                        coverage: coverage,
                        limitations: [
                            "The query did not identify one unique authored UI action or native function; no handler path was inferred.",
                        ],
                    };
                    return [2 /*return*/, (0, result_js_1.ok)(jsonValue_js_1.jsonValueSchema.parse(nativeInvestigationGraph_js_1.nativeInvestigationTraceSchema.parse(trace_1)))];
                }
                initial = (0, nativeInvestigationGraph_js_1.traceNativeInvestigationGraph)(graph, {
                    start: selected.nodeId,
                    direction: "forward",
                    limits: {
                        max_depth: input.max_depth,
                        max_nodes: input.max_nodes,
                        max_edges: input.max_edges,
                    },
                });
                return [4 /*yield*/, addDirectCallees({
                        analysis: analysis,
                        graph: graph,
                        initial: initial,
                        input: input,
                        targetSha256: targetSha256,
                        signal: signal,
                    })];
            case 4:
                expanded = _f.sent();
                if (expanded.error !== undefined)
                    return [2 /*return*/, (0, result_js_1.err)(expanded.error)];
                coverage.push({
                    facet: "static_native_calls",
                    status: "partial",
                    reason: "typed_direct_and_indirect_references_do_not_cover_all_runtime_dispatch; untyped_provider_callees_remain_inferred",
                    examined: expanded.examined,
                    omitted: expanded.omitted,
                });
                coverage.push({
                    facet: "cross_function_value_flow",
                    status: "unsupported",
                    reason: "call edges identify control-flow candidates but do not recover argument, return, or shared-memory value relationships",
                    examined: 0,
                    omitted: 0,
                });
                finalGraph = nativeInvestigationGraph_js_1.nativeInvestigationGraphSchema.parse(__assign(__assign({}, graph), { nodes: expanded.nodes, edges: expanded.edges, coverage: __spreadArray(__spreadArray([], graph.coverage, true), coverage, true), truncated: graph.truncated || expanded.truncated }));
                trace = (0, nativeInvestigationGraph_js_1.traceNativeInvestigationGraph)(finalGraph, {
                    start: selected.nodeId,
                    direction: "forward",
                    limits: {
                        max_depth: input.max_depth,
                        max_nodes: input.max_nodes,
                        max_edges: input.max_edges,
                    },
                });
                return [2 /*return*/, (0, result_js_1.ok)(jsonValue_js_1.jsonValueSchema.parse(nativeInvestigationGraph_js_1.nativeInvestigationTraceSchema.parse(__assign(__assign({}, trace), { truncated: trace.truncated || expanded.truncated || graph.truncated, reason: expanded.truncated && trace.reason === null
                            ? "native_call_traversal_bound_reached"
                            : graph.truncated && trace.reason === null
                                ? "native_trace_output_bound_reached"
                                : trace.reason, limitations: __spreadArray(__spreadArray([], trace.limitations, true), (0, SourceLimitations_js_1.renderSourceLimitations)(expanded.limitations), true) }))))];
        }
    });
}); };
exports.traceNativeUiAction = traceNativeUiAction;
var emptyGraph = function (targetSha256, provider) {
    return nativeInvestigationGraph_js_1.nativeInvestigationGraphSchema.parse({
        target_sha256: targetSha256,
        provider: {
            id: provider.id,
            version: provider.version,
            tool_version: "rea-native-ui-trace/1",
        },
        nodes: [],
        edges: [],
        coverage: [],
        truncated: false,
    });
};
var boundUiGraph = function (graph, maxNodes, maxEdges) {
    var nodes = graph.nodes.slice(0, maxNodes);
    var nodeIds = new Set(nodes.map(function (_a) {
        var id = _a.id;
        return id;
    }));
    var eligibleEdges = graph.edges.filter(function (edge) {
        return nodeIds.has(edge.from) && (edge.to === null || nodeIds.has(edge.to));
    });
    var edges = eligibleEdges.slice(0, maxEdges);
    var omitted = graph.nodes.length - nodes.length + graph.edges.length - edges.length;
    var truncated = omitted > 0;
    return {
        graph: nativeInvestigationGraph_js_1.nativeInvestigationGraphSchema.parse(__assign(__assign({}, graph), { nodes: nodes, edges: edges, truncated: graph.truncated || truncated })),
        truncated: truncated,
        omitted: omitted,
    };
};
var resolveUiAction = function (graph, query) {
    var _a, _b, _c;
    var exactId = graph.nodes.find(function (node) { return node.id === query; });
    if ((exactId === null || exactId === void 0 ? void 0 : exactId.kind) === "action")
        return { nodeId: exactId.id, candidates: [], reason: null };
    var actions = graph.nodes.filter(function (node) {
        return node.kind === "action" &&
            (node.name === query || node.attributes.selector === query);
    });
    if (actions.length === 1)
        return { nodeId: (_b = (_a = actions[0]) === null || _a === void 0 ? void 0 : _a.id) !== null && _b !== void 0 ? _b : null, candidates: [], reason: null };
    if (actions.length > 1)
        return {
            nodeId: null,
            candidates: actions,
            reason: "action_selector_matches_multiple_ui_connections",
        };
    var objectMatches = graph.nodes.filter(function (node) {
        return ["control", "view", "view_controller", "scene"].includes(node.kind) &&
            (node.id === query ||
                node.attributes.interface_builder_object_id === query);
    });
    var actionIds = new Set(graph.edges.flatMap(function (edge) {
        return edge.resolution === "observed" &&
            edge.relation === "target_action" &&
            objectMatches.some(function (_a) {
                var id = _a.id;
                return edge.from === id;
            }) &&
            graph.nodes.some(function (_a) {
                var id = _a.id, kind = _a.kind;
                return id === edge.to && kind === "action";
            })
            ? [edge.to]
            : [];
    }));
    if (actionIds.size === 1)
        return { nodeId: (_c = __spreadArray([], actionIds, true)[0]) !== null && _c !== void 0 ? _c : null, candidates: [], reason: null };
    if (actionIds.size > 1)
        return {
            nodeId: null,
            candidates: graph.nodes.filter(function (_a) {
                var id = _a.id;
                return actionIds.has(id);
            }),
            reason: "interface_object_has_multiple_action_connections",
        };
    return {
        nodeId: null,
        candidates: [],
        reason: "ui_action_or_object_not_found",
    };
};
var addDirectCallees = function (input) { return __awaiter(void 0, void 0, void 0, function () {
    var nodes, edges, addressNames, depthByNode, _i, _a, node, queue, visited, queueIndex, examined, omitted, truncated, sourceLimitations, current, execution, unknowns, _b, _c, _d, index, unknown, id, id, _e, _f, _g, index, route, address, targetId, evidence, id, name_1, node, edgeId;
    var _h, _j, _k, _l;
    return __generator(this, function (_m) {
        switch (_m.label) {
            case 0:
                nodes = new Map(input.initial.nodes.map(function (node) { return [node.id, node]; }));
                edges = new Map(__spreadArray(__spreadArray([], input.initial.edges, true), input.initial.unresolved, true).map(function (edge) { return [
                    edge.id,
                    edge,
                ]; }));
                addressNames = new Map();
                depthByNode = graphNodeDepths(input.initial.start, input.initial.nodes, input.initial.edges);
                for (_i = 0, _a = nodes.values(); _i < _a.length; _i++) {
                    node = _a[_i];
                    if (node.kind === "function" && ((_h = node.location) === null || _h === void 0 ? void 0 : _h.address) !== null)
                        addressNames.set((_k = (_j = node.location) === null || _j === void 0 ? void 0 : _j.address) !== null && _k !== void 0 ? _k : "", node.name);
                }
                queue = input.initial.nodes.flatMap(function (node) {
                    var _a, _b;
                    return node.kind === "function" && ((_a = node.location) === null || _a === void 0 ? void 0 : _a.address) != null
                        ? [
                            {
                                node: node,
                                address: node.location.address,
                                depth: (_b = depthByNode.get(node.id)) !== null && _b !== void 0 ? _b : input.initial.reached_depth,
                            },
                        ]
                        : [];
                });
                visited = new Set();
                queueIndex = 0;
                examined = 0;
                omitted = 0;
                truncated = false;
                sourceLimitations = [];
                _m.label = 1;
            case 1:
                if (!(queueIndex < queue.length)) return [3 /*break*/, 3];
                current = queue[queueIndex++];
                if (current === undefined || visited.has(current.address))
                    return [3 /*break*/, 1];
                visited.add(current.address);
                if (current.depth >= input.input.max_depth) {
                    truncated = true;
                    omitted += 1;
                    return [3 /*break*/, 1];
                }
                if (nodes.size >= input.input.max_nodes) {
                    truncated = true;
                    omitted += queue.length - queueIndex + 1;
                    return [3 /*break*/, 3];
                }
                return [4 /*yield*/, (0, NativeCallRoutes_js_1.readNativeCallRoutes)(input.analysis, current.address, input.signal, "provider")];
            case 2:
                execution = _m.sent();
                examined += 1;
                sourceLimitations.push.apply(sourceLimitations, (execution.ok ? execution.value.limitations : execution.limitations));
                if (!execution.ok && execution.error._tag === "AnalysisCancelledError")
                    return [2 /*return*/, { error: execution.error }];
                unknowns = execution.ok
                    ? execution.value.unknowns
                    : execution.unknowns;
                for (_b = 0, _c = unknowns.entries(); _b < _c.length; _b++) {
                    _d = _c[_b], index = _d[0], unknown = _d[1];
                    if (edges.size >= input.input.max_edges) {
                        truncated = true;
                        omitted += unknowns.length - index;
                        break;
                    }
                    id = "unknown-dispatch:".concat(current.address, ":").concat(unknown.address);
                    edges.set(id, {
                        id: id,
                        from: current.node.id,
                        to: null,
                        relation: "indirect_call",
                        resolution: "unresolved",
                        reason: unknown.reason,
                        evidence: [
                            {
                                kind: "reference",
                                provider: unknown.provider,
                                description: "".concat(unknown.provider.name, " reported an unresolved call: ").concat(unknown.reason),
                                location: { address: unknown.address, file_offset: null },
                                artifact_path: null,
                                artifact_sha256: input.targetSha256,
                            },
                        ],
                        limitations: [],
                    });
                }
                if (!execution.ok) {
                    if (edges.size >= input.input.max_edges) {
                        truncated = true;
                        omitted += 1;
                        return [3 /*break*/, 1];
                    }
                    id = "unknown-callees:".concat(current.address);
                    edges.set(id, {
                        id: id,
                        from: current.node.id,
                        to: null,
                        relation: "direct_call",
                        resolution: "unresolved",
                        reason: (0, analysisErrorProjection_js_1.projectAnalysisError)(execution.error).message,
                        evidence: [],
                        limitations: [
                            "The provider could not enumerate resolved direct callees.",
                        ],
                    });
                    return [3 /*break*/, 1];
                }
                for (_e = 0, _f = execution.value.routes.entries(); _e < _f.length; _e++) {
                    _g = _f[_e], index = _g[0], route = _g[1];
                    address = route.address;
                    if (edges.size >= input.input.max_edges) {
                        truncated = true;
                        omitted += execution.value.routes.length - index;
                        break;
                    }
                    targetId = "native:function:".concat(address);
                    evidence = [
                        {
                            kind: "reference",
                            provider: execution.value.provider,
                            description: "".concat(execution.value.provider.name, " reported ").concat(route.relation, " from ").concat(current.address, " to ").concat(address),
                            location: { address: route.site, file_offset: null },
                            artifact_path: null,
                            artifact_sha256: input.targetSha256,
                        },
                    ];
                    if (!nodes.has(targetId)) {
                        if (nodes.size >= input.input.max_nodes) {
                            truncated = true;
                            omitted += 1;
                            id = "unknown-node-bound:".concat(current.address, ":").concat(address);
                            edges.set(id, {
                                id: id,
                                from: current.node.id,
                                to: null,
                                relation: "direct_call",
                                resolution: "unresolved",
                                reason: "native_trace_node_bound_reached",
                                evidence: evidence,
                                limitations: [],
                            });
                            continue;
                        }
                        name_1 = (_l = addressNames.get(address)) !== null && _l !== void 0 ? _l : address;
                        node = {
                            id: targetId,
                            kind: "function",
                            name: name_1,
                            location: { address: address, file_offset: null },
                            attributes: { resolved_by: execution.value.provider.id },
                            evidence: evidence,
                        };
                        nodes.set(targetId, node);
                        queue.push({ node: node, address: address, depth: current.depth + 1 });
                    }
                    edgeId = "call:".concat(current.address, ":").concat(route.site, ":").concat(address);
                    edges.set(edgeId, {
                        id: edgeId,
                        from: current.node.id,
                        to: targetId,
                        relation: route.relation,
                        resolution: route.resolution,
                        evidence: evidence,
                        limitations: [
                            "A resolved static call edge does not establish runtime reachability.",
                        ],
                    });
                }
                return [3 /*break*/, 1];
            case 3: return [2 /*return*/, {
                    nodes: __spreadArray([], nodes.values(), true),
                    edges: __spreadArray([], edges.values(), true),
                    examined: examined,
                    omitted: omitted,
                    truncated: truncated,
                    limitations: sourceLimitations,
                }];
        }
    });
}); };
var graphNodeDepths = function (start, nodes, edges) {
    var _a;
    var known = new Set(nodes.map(function (_a) {
        var id = _a.id;
        return id;
    }));
    var depths = new Map([[start, 0]]);
    var queue = [start];
    for (var index = 0; index < queue.length; index += 1) {
        var current = queue[index];
        if (current === undefined)
            continue;
        var depth = (_a = depths.get(current)) !== null && _a !== void 0 ? _a : 0;
        for (var _i = 0, edges_1 = edges; _i < edges_1.length; _i++) {
            var edge = edges_1[_i];
            if (edge.resolution === "unresolved" ||
                edge.from !== current ||
                edge.to === null ||
                !known.has(edge.to) ||
                depths.has(edge.to))
                continue;
            depths.set(edge.to, depth + 1);
            queue.push(edge.to);
        }
    }
    return depths;
};
