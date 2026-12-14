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
exports.interfaceBuilderLimitsSchema = exports.buildInterfaceBuilderAnalysis = exports.interfaceBuilderAnalysisSchema = exports.interfaceBuilderDocumentSchema = void 0;
var zod_1 = require("zod");
var plistNumbers_js_1 = require("./plistNumbers.js");
var interfaceBuilderKeyedArchive_js_1 = require("./interfaceBuilderKeyedArchive.js");
var nativeInvestigationGraph_js_1 = require("../native/nativeInvestigationGraph.js");
/** One compiled Interface Builder document projected from ibtool output. */
exports.interfaceBuilderDocumentSchema = zod_1.z.strictObject({
    relative_path: zod_1.z.string().min(1),
    archive_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    document_kind: zod_1.z.enum(["nib", "storyboard_scene"]),
    object_count: zod_1.z.number().int().nonnegative(),
    connection_count: zod_1.z.number().int().nonnegative(),
    hierarchy_complete: zod_1.z.boolean(),
});
/** Normalized read-only Interface Builder graph with archive provenance. */
exports.interfaceBuilderAnalysisSchema = zod_1.z.strictObject({
    target_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    documents: zod_1.z.array(exports.interfaceBuilderDocumentSchema).max(64),
    graph: nativeInvestigationGraph_js_1.nativeInvestigationGraphSchema,
    limitations: zod_1.z.array(zod_1.z.string()),
});
/** Build the graph returned by the static Interface Builder archive decoder. */
var buildInterfaceBuilderAnalysis = function (input) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
    var nodes = new Map();
    var edges = [];
    var coverage = [];
    var summaries = [];
    var numberLimitations = [];
    var truncated = false;
    var omittedObjects = 0;
    var omittedConnections = 0;
    var omittedGraphNodes = 0;
    var omittedHierarchyReferences = 0;
    var _loop_1 = function (document_1) {
        var parsed = (0, interfaceBuilderKeyedArchive_js_1.parseInterfaceBuilderRecords)(document_1.raw);
        var numbers = document_1.numberLiterals === undefined
            ? undefined
            : (0, plistNumbers_js_1.createPlistNumberProjection)(document_1.numberLiterals);
        var prefix = "ib:".concat(JSON.stringify(document_1.relativePath), ":");
        var graphId = function (kind, parts) {
            if (parts === void 0) { parts = []; }
            return "".concat(prefix).concat(kind, ":").concat(JSON.stringify(parts));
        };
        var rootId = "".concat(prefix, "root");
        var objectIds = new Set(parsed.objects.map(function (_a) {
            var id = _a.id;
            return id;
        }));
        var evidenceFor = function (description) { return [
            {
                kind: "interface_builder_resource",
                // artifact_path names the archive; repeating it here cost a path per
                // node and edge.
                description: description,
                location: { address: null, file_offset: null },
                artifact_path: document_1.relativePath,
                artifact_sha256: document_1.archiveSha256,
            },
        ]; };
        var addNode = function (node) {
            if (nodes.has(node.id))
                return true;
            if (nodes.size >= input.limits.max_objects) {
                truncated = true;
                omittedGraphNodes += 1;
                return false;
            }
            // Resolve graph structure first; exact integer representation affects only
            // serialized attributes, never object identity or UID-derived links.
            nodes.set(node.id, numbers === undefined
                ? node
                : __assign(__assign({}, node), { attributes: Object.fromEntries(Object.entries(node.attributes).map(function (_a) {
                        var key = _a[0], value = _a[1];
                        return [
                            key,
                            numbers.project(value),
                        ];
                    })) }));
            return true;
        };
        var rootNode = {
            id: rootId,
            kind: document_1.documentKind === "nib"
                ? "scene"
                : "storyboard",
            name: document_1.relativePath,
            location: null,
            attributes: { document_kind: document_1.documentKind },
            evidence: evidenceFor("compiled document"),
        };
        addNode(rootNode);
        var documentObjectCount = 0;
        for (var _m = 0, _o = parsed.objects.slice(0, input.limits.max_objects); _m < _o.length; _m++) {
            var object = _o[_m];
            var id = graphId("object", [object.id]);
            var kind = object.kind === "other" ? "unknown" : object.kind;
            if (!addNode({
                id: id,
                kind: kind,
                name: object.name,
                location: null,
                attributes: __assign(__assign({}, object.attributes), { interface_builder_object_id: object.id, class_name: object.class_name }),
                evidence: evidenceFor("object ".concat(object.id)),
            })) {
                break;
            }
            documentObjectCount += 1;
        }
        var connectionEdgeCount = 0;
        var hierarchyEdgeCount = 0;
        var documentOmittedConnections = 0;
        var documentOmittedHierarchyEdges = 0;
        var hierarchyTruncated = false;
        var objectNodeId = function (objectId) {
            return graphId("object", [objectId]);
        };
        var addEdge = function (edge, isHierarchy) {
            if (isHierarchy
                ? hierarchyEdgeCount >= input.limits.max_objects
                : connectionEdgeCount >= input.limits.max_connections * 3) {
                truncated = true;
                if (isHierarchy) {
                    hierarchyTruncated = true;
                    documentOmittedHierarchyEdges += 1;
                }
                else {
                    omittedConnections += 1;
                    documentOmittedConnections += 1;
                }
                return;
            }
            edges.push(edge);
            if (isHierarchy)
                hierarchyEdgeCount += 1;
            else
                connectionEdgeCount += 1;
        };
        var connect = function (id, from, to, relation, description, reason) {
            var isHierarchy = relation === "contains" && id.includes(":hierarchy:");
            if (!nodes.has(from)) {
                truncated = true;
                if (isHierarchy) {
                    hierarchyTruncated = true;
                    documentOmittedHierarchyEdges += 1;
                }
                else {
                    omittedConnections += 1;
                    documentOmittedConnections += 1;
                }
                return;
            }
            var evidence = evidenceFor(description);
            var unresolvedEndpoint = to !== null && !nodes.has(to);
            if (unresolvedEndpoint) {
                truncated = true;
                if (isHierarchy)
                    hierarchyTruncated = true;
            }
            var edgeTo = unresolvedEndpoint ? null : to;
            var edgeReason = unresolvedEndpoint
                ? "endpoint_omitted_by_object_limit"
                : (reason !== null && reason !== void 0 ? reason : "destination_unresolved");
            addEdge(edgeTo === null
                ? {
                    id: id,
                    from: from,
                    to: null,
                    relation: relation,
                    resolution: "unresolved",
                    reason: edgeReason,
                    evidence: evidence,
                    limitations: [],
                }
                : {
                    id: id,
                    from: from,
                    to: edgeTo,
                    relation: relation,
                    resolution: "observed",
                    evidence: evidence,
                    limitations: [],
                }, isHierarchy);
        };
        var hierarchyCount = 0;
        var documentOmittedHierarchyNodes = 0;
        var visitHierarchy = function (initial, initialParentId) {
            var _a;
            var pending = [{ value: initial, parentId: initialParentId }];
            while (pending.length > 0) {
                var entry = pending.pop();
                if (entry === undefined)
                    break;
                var value = entry.value, parentId = entry.parentId;
                if (Array.isArray(value)) {
                    for (var index = value.length - 1; index >= 0; index -= 1) {
                        var child = value[index];
                        if (child !== undefined)
                            pending.push({ value: child, parentId: parentId });
                    }
                    continue;
                }
                if (typeof value !== "object" || value === null)
                    continue;
                var item = (0, interfaceBuilderKeyedArchive_js_1.record)(value);
                var objectId = (0, interfaceBuilderKeyedArchive_js_1.firstString)(item.objectID, item["object-id"], item.id, typeof item.archiveUID === "number" ? String(item.archiveUID) : null);
                var nextParent = parentId;
                if (objectId !== null && hierarchyCount >= input.limits.max_objects) {
                    // The walk continues over the decoded records so the omission is
                    // counted rather than reported as an unknown remainder.
                    truncated = true;
                    hierarchyTruncated = true;
                    documentOmittedHierarchyNodes += 1;
                }
                else if (objectId !== null) {
                    var known = objectIds.has(objectId);
                    var childId = known
                        ? objectNodeId(objectId)
                        : graphId("unknown", [objectId]);
                    if (!known &&
                        !addNode({
                            id: childId,
                            kind: "unknown",
                            name: (_a = (0, interfaceBuilderKeyedArchive_js_1.firstString)(item.label, item.name)) !== null && _a !== void 0 ? _a : objectId,
                            location: null,
                            attributes: { interface_builder_object_id: objectId },
                            evidence: evidenceFor("hierarchy item ".concat(objectId)),
                        }))
                        hierarchyTruncated = true;
                    connect(graphId("hierarchy", [parentId, childId]), parentId, childId, "contains", "hierarchy ".concat(objectId));
                    nextParent = childId;
                    hierarchyCount += 1;
                }
                pending.push({ value: item.children, parentId: nextParent });
            }
        };
        for (var _p = 0, _q = parsed.hierarchy; _p < _q.length; _p++) {
            var hierarchy = _q[_p];
            visitHierarchy(hierarchy, rootId);
        }
        for (var _r = 0, _s = parsed.connections
            .slice(0, input.limits.max_connections)
            .entries(); _r < _s.length; _r++) {
            var _t = _s[_r], index = _t[0], item = _t[1];
            var sourceId = objectNodeId(item.source_id);
            if (!nodes.has(sourceId))
                addNode({
                    id: sourceId,
                    kind: "unknown",
                    name: item.source_id,
                    location: null,
                    attributes: { interface_builder_object_id: item.source_id },
                    evidence: evidenceFor("connection source ".concat(item.source_id)),
                });
            var destinationId = item.destination_id === null ? null : objectNodeId(item.destination_id);
            if (item.kind === "action") {
                var actionId = graphId("action", [item.id]);
                var selectorId = item.label === null
                    ? null
                    : graphId("selector", [item.destination_id, item.label]);
                addNode({
                    id: actionId,
                    kind: "action",
                    name: (_a = item.label) !== null && _a !== void 0 ? _a : "unlabeled action",
                    location: null,
                    attributes: __assign({ selector: item.label, destination_id: item.destination_id }, item.attributes),
                    evidence: evidenceFor("action ".concat(item.id)),
                });
                connect(graphId("action-edge", [item.id, "source"]), sourceId, actionId, "target_action", "action source ".concat(item.source_id));
                if (selectorId !== null) {
                    addNode({
                        id: selectorId,
                        kind: "objc_selector",
                        name: (_b = item.label) !== null && _b !== void 0 ? _b : "unknown selector",
                        location: null,
                        attributes: { destination_id: item.destination_id },
                        evidence: evidenceFor("selector ".concat(item.label)),
                    });
                    connect(graphId("action-edge", [item.id, "selector"]), actionId, selectorId, "target_action", "selector ".concat(item.label));
                }
                if (destinationId === null || !nodes.has(destinationId))
                    connect(graphId("action-edge", [item.id, "destination"]), actionId, null, "target_action", "action destination ".concat((_c = item.destination_id) !== null && _c !== void 0 ? _c : "missing"), "destination_object_missing_or_external");
                else
                    connect(graphId("action-edge", [item.id, "destination"]), actionId, destinationId, "target_action", "action destination ".concat(item.destination_id));
            }
            else if (item.kind === "outlet") {
                var outletId = graphId("outlet", [item.id]);
                addNode({
                    id: outletId,
                    kind: "outlet",
                    name: (_d = item.label) !== null && _d !== void 0 ? _d : item.id,
                    location: null,
                    attributes: item.attributes,
                    evidence: evidenceFor("outlet ".concat(item.id)),
                });
                connect(graphId("outlet-edge", [item.id, "source"]), sourceId, outletId, "contains", "outlet source ".concat(item.source_id));
                if (destinationId === null || !nodes.has(destinationId))
                    connect(graphId("outlet-edge", [item.id, "destination"]), outletId, null, "outlet_to", "outlet ".concat((_e = item.label) !== null && _e !== void 0 ? _e : item.id), "destination_object_missing_or_external");
                else
                    connect(graphId("outlet-edge", [item.id, "destination"]), outletId, destinationId, "outlet_to", "outlet ".concat((_f = item.label) !== null && _f !== void 0 ? _f : item.id));
            }
            else if (item.kind === "segue") {
                if (destinationId === null || !nodes.has(destinationId))
                    connect(graphId("segue", [index]), sourceId, null, "segue_to", "segue ".concat((_g = item.label) !== null && _g !== void 0 ? _g : item.id), "destination_scene_missing");
                else
                    connect(graphId("segue", [index]), sourceId, destinationId, "segue_to", "segue ".concat((_h = item.label) !== null && _h !== void 0 ? _h : item.id));
            }
            else {
                connect(graphId("unknown-connection", [index]), sourceId, null, "contains", "connection type ".concat(item.kind), "unsupported_connection_type");
            }
        }
        var objectsTruncated = parsed.omittedObjects > 0 || parsed.objects.length > documentObjectCount;
        var parserOmittedHierarchyReferences = parsed.omittedHierarchyReferences;
        var omittedSerializedHierarchyReferences = (_j = document_1.omittedSerializedHierarchyReferences) !== null && _j !== void 0 ? _j : 0;
        omittedHierarchyReferences +=
            parserOmittedHierarchyReferences + omittedSerializedHierarchyReferences;
        var parserOmittedConnections = parsed.omittedConnections;
        var connectionsTruncated = parserOmittedConnections > 0 ||
            parsed.connections.length > input.limits.max_connections;
        // A recognized connector the parser could not attach to an owner produces
        // no connection record, so its coverage is partial with its own reason
        // rather than absent or truncated.
        var connectionsUnresolved = parsed.unresolvedConnections > 0;
        omittedObjects +=
            parsed.omittedObjects +
                Math.max(0, parsed.objects.length - documentObjectCount);
        omittedConnections +=
            Math.max(0, parsed.connections.length - input.limits.max_connections) +
                parserOmittedConnections +
                parsed.unresolvedConnections;
        var hierarchyStatus = parserOmittedHierarchyReferences > 0 ||
            omittedSerializedHierarchyReferences > 0
            ? "partial"
            : parsed.hierarchy.length === 0
                ? "unsupported"
                : hierarchyTruncated
                    ? "partial"
                    : "complete";
        numberLimitations.push.apply(numberLimitations, ((_k = numbers === null || numbers === void 0 ? void 0 : numbers.limitations()) !== null && _k !== void 0 ? _k : []).map(function (note) { return "".concat(document_1.relativePath, ": ").concat(note); }));
        summaries.push({
            relative_path: document_1.relativePath,
            archive_sha256: document_1.archiveSha256,
            document_kind: document_1.documentKind,
            object_count: parsed.objectCount,
            connection_count: parsed.connections.length +
                parserOmittedConnections +
                parsed.unresolvedConnections,
            hierarchy_complete: hierarchyStatus === "complete",
        });
        coverage.push({
            facet: "objects:".concat(document_1.relativePath),
            status: objectsTruncated ? "partial" : "complete",
            reason: objectsTruncated ? "object_limit_reached" : null,
            examined: documentObjectCount,
            omitted: parsed.omittedObjects +
                Math.max(0, parsed.objects.length - documentObjectCount),
        }, {
            facet: "connections:".concat(document_1.relativePath),
            status: connectionsTruncated ||
                documentOmittedConnections > 0 ||
                connectionsUnresolved
                ? "partial"
                : "complete",
            reason: connectionsTruncated || documentOmittedConnections > 0
                ? "connection_limit_reached"
                : connectionsUnresolved
                    ? "connection_unresolved"
                    : null,
            examined: Math.min(parsed.connections.length, input.limits.max_connections),
            omitted: Math.max(0, parsed.connections.length - input.limits.max_connections) +
                documentOmittedConnections +
                parserOmittedConnections +
                parsed.unresolvedConnections,
        }, {
            facet: "hierarchy:".concat(document_1.relativePath),
            status: hierarchyStatus,
            reason: parserOmittedHierarchyReferences > 0
                ? "archive_hierarchy_references_missing"
                : omittedSerializedHierarchyReferences > 0
                    ? "serialized_view_hierarchy_incomplete"
                    : parsed.hierarchy.length === 0
                        ? "archive_hierarchy_not_decoded"
                        : hierarchyTruncated
                            ? "graph_limit_reached"
                            : null,
            examined: hierarchyCount,
            omitted: documentOmittedHierarchyNodes +
                documentOmittedHierarchyEdges +
                parserOmittedHierarchyReferences +
                omittedSerializedHierarchyReferences,
        }, {
            facet: "classes:".concat(document_1.relativePath),
            status: Object.keys(parsed.classes).length > 0 ? "complete" : "unsupported",
            reason: Object.keys(parsed.classes).length > 0
                ? null
                : "archive_class_table_not_decoded",
            examined: Object.keys(parsed.classes).length,
            omitted: 0,
        });
    };
    for (var _i = 0, _l = input.documents.slice(0, input.limits.max_documents); _i < _l.length; _i++) {
        var document_1 = _l[_i];
        _loop_1(document_1);
    }
    if (input.documents.length > input.limits.max_documents) {
        truncated = true;
        coverage.push({
            facet: "documents",
            status: "partial",
            reason: "document_limit_reached",
            examined: input.limits.max_documents,
            omitted: input.documents.length - input.limits.max_documents,
        });
    }
    if (omittedGraphNodes > 0)
        coverage.push({
            facet: "graph_nodes",
            status: "partial",
            reason: "max_objects_reached",
            examined: nodes.size,
            omitted: omittedGraphNodes,
        });
    return exports.interfaceBuilderAnalysisSchema.parse({
        target_sha256: input.targetSha256,
        documents: summaries,
        graph: {
            target_sha256: input.targetSha256,
            provider: {
                id: "rea-artifact-graph",
                version: "1",
                tool_version: input.toolVersion,
            },
            nodes: __spreadArray([], nodes.values(), true),
            edges: edges,
            coverage: coverage,
            truncated: truncated ||
                omittedObjects > 0 ||
                omittedConnections > 0 ||
                omittedHierarchyReferences > 0,
        },
        limitations: __spreadArray(__spreadArray([], numberLimitations, true), [
            "The graph reflects recognized Interface Builder archive fields and connections; omitted private or unrecognized archive fields remain unknown.",
            "A target-action selector is an Interface Builder observation and does not prove that the binary contains a matching implementation.",
            "Decoded constraints, runtime visibility, dynamic UI creation, and pixel geometry are not inferred from these archives.",
        ], false),
    });
};
exports.buildInterfaceBuilderAnalysis = buildInterfaceBuilderAnalysis;
/** Hard limits shared by Interface Builder archive aggregation and tracing. */
exports.interfaceBuilderLimitsSchema = zod_1.z.strictObject({
    max_documents: zod_1.z.number().int().min(1).max(64).default(64),
    max_objects: zod_1.z.number().int().min(1).max(20000).default(20000),
    max_connections: zod_1.z.number().int().min(1).max(40000).default(40000),
    trace: nativeInvestigationGraph_js_1.nativeInvestigationTraceLimitsSchema.default({
        max_depth: 8,
        max_nodes: 250,
        max_edges: 500,
    }),
});
