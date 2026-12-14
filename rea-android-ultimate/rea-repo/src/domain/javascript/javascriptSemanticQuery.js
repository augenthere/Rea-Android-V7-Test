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
exports.queryJavaScriptSemanticGraph = void 0;
var javascriptSemanticQueryRelations_js_1 = require("./javascriptSemanticQueryRelations.js");
var javascriptSemanticQuerySchemas_js_1 = require("./javascriptSemanticQuerySchemas.js");
var javascriptSemanticQueryAssessment_js_1 = require("./javascriptSemanticQueryAssessment.js");
var javascriptSemanticQueryIdentity_js_1 = require("./javascriptSemanticQueryIdentity.js");
/** Run one deterministic traversal over a verified semantic graph. */
var queryJavaScriptSemanticGraph = function (graph, rawInput) {
    var input = javascriptSemanticQuerySchemas_js_1.javaScriptSemanticQueryInputSchema.parse(rawInput);
    var queryId = (0, javascriptSemanticQueryIdentity_js_1.javaScriptSemanticQueryIdentifier)(graph, input);
    var seeds = (0, javascriptSemanticQueryIdentity_js_1.resolveJavaScriptSemanticQuerySeeds)(graph, input);
    var nodes = new Map(graph.nodes.map(function (node) { return [node.node_id, node]; }));
    var adjacency = buildAdjacency(graph.relations, input);
    var traversal = traverse(nodes, seeds, adjacency);
    var result = createQueryResult(graph, traversal);
    var relevantUnknowns = relevantUnknownFrontiers(graph, traversal.nodeIds, input);
    var candidateRelations = relevantCandidateRelationCount(graph, traversal.nodeIds, input);
    var expectedMatches = expectedMatchesFor(result.retainedNodes, result.retainedRelations, input);
    var retainedContextIds = new Set(__spreadArray(__spreadArray(__spreadArray([], result.retainedNodes.map(function (_a) {
        var evidence = _a.evidence;
        return evidence.context_id;
    }), true), result.retainedRelations.map(function (_a) {
        var evidence = _a.evidence;
        return evidence.context_id;
    }), true), relevantUnknowns.map(function (_a) {
        var evidence = _a.evidence;
        return evidence.context_id;
    }), true));
    var assessment = (0, javascriptSemanticQueryAssessment_js_1.assessJavaScriptSemanticQuery)({
        graph: graph,
        totalSeeds: seeds.length,
        expectedMatches: expectedMatches.length,
        hasExpectation: input.expected !== null,
        unknowns: relevantUnknowns,
        candidateRelations: candidateRelations,
    });
    return javascriptSemanticQuerySchemas_js_1.javaScriptSemanticQueryResultSchema.parse({
        query_id: queryId,
        source_graph_id: graph.graph_id,
        seed: input.seed,
        direction: input.direction,
        status: assessment.status,
        seed_node_ids: seeds,
        evidence_contexts: graph.evidence_contexts.filter(function (_a) {
            var context_id = _a.context_id;
            return retainedContextIds.has(context_id);
        }),
        nodes: result.retainedNodes,
        relations: result.retainedRelations,
        unknowns: relevantUnknowns,
        expected_match_node_ids: expectedMatches.map(function (_a) {
            var node_id = _a.node_id;
            return node_id;
        }),
        summary: {
            total_seed_matches: seeds.length,
            traversed_nodes: traversal.nodeIds.size,
            traversed_relations: traversal.relationIds.size,
            traversed_functions: traversal.functionIds.size,
            traversed_modules: traversal.modules.size,
            relevant_unknowns: relevantUnknowns.length,
        },
        coverage: assessment.coverage,
        limitations: assessment.limitations,
    });
};
exports.queryJavaScriptSemanticGraph = queryJavaScriptSemanticGraph;
var createQueryResult = function (graph, traversal) {
    var retainedNodes = graph.nodes.filter(function (_a) {
        var node_id = _a.node_id;
        return traversal.nodeIds.has(node_id);
    });
    var retainedRelations = graph.relations.filter(function (_a) {
        var relation_id = _a.relation_id;
        return traversal.relationIds.has(relation_id);
    });
    return { retainedNodes: retainedNodes, retainedRelations: retainedRelations };
};
var buildAdjacency = function (relations, input) {
    var adjacency = new Map();
    var allowed = input.allowed_relations === undefined
        ? null
        : new Set(input.allowed_relations);
    for (var _i = 0, relations_1 = relations; _i < relations_1.length; _i++) {
        var relation = relations_1[_i];
        if (allowed !== null && !allowed.has(relation.relation))
            continue;
        if (relation.resolution === "candidate" &&
            !input.include_ambiguous_dynamic_edges)
            continue;
        addDirectedEntries(adjacency, relation, input.direction);
    }
    return adjacency;
};
var addDirectedEntries = function (adjacency, relation, direction) {
    if (direction === "callers") {
        if (relation.relation === "calls")
            addEntry(adjacency, relation.target_node_id, relation.source_node_id, relation);
        return;
    }
    if (direction === "ownership") {
        if (!(0, javascriptSemanticQueryRelations_js_1.isJavaScriptSemanticOwnershipRelation)(relation.relation))
            return;
        addEntry(adjacency, relation.source_node_id, relation.target_node_id, relation);
        addEntry(adjacency, relation.target_node_id, relation.source_node_id, relation);
        return;
    }
    if (direction === "backward-provenance")
        addEntry(adjacency, relation.target_node_id, relation.source_node_id, relation);
    else
        addEntry(adjacency, relation.source_node_id, relation.target_node_id, relation);
};
var addEntry = function (adjacency, from, nextNodeId, relation) {
    var _a;
    var entries = (_a = adjacency.get(from)) !== null && _a !== void 0 ? _a : [];
    entries.push({ relation: relation, nextNodeId: nextNodeId });
    adjacency.set(from, entries);
};
var traverse = function (nodes, seeds, adjacency) {
    var _a;
    var nodeIds = new Set(seeds);
    var relationIds = new Set();
    var functionIds = new Set();
    var modules = new Set();
    var queue = __spreadArray([], nodeIds, true);
    for (var _i = 0, nodeIds_1 = nodeIds; _i < nodeIds_1.length; _i++) {
        var nodeId = nodeIds_1[_i];
        retainOwners(nodes.get(nodeId), functionIds, modules);
    }
    for (var offset = 0; offset < queue.length; offset += 1) {
        var current = queue[offset];
        if (current === undefined)
            continue;
        for (var _b = 0, _c = (_a = adjacency.get(current)) !== null && _a !== void 0 ? _a : []; _b < _c.length; _b++) {
            var entry = _c[_b];
            relationIds.add(entry.relation.relation_id);
            if (nodeIds.has(entry.nextNodeId))
                continue;
            var node = nodes.get(entry.nextNodeId);
            if (node === undefined)
                continue;
            nodeIds.add(entry.nextNodeId);
            retainOwners(node, functionIds, modules);
            queue.push(entry.nextNodeId);
        }
    }
    return {
        nodeIds: nodeIds,
        relationIds: relationIds,
        functionIds: functionIds,
        modules: modules,
    };
};
var retainOwners = function (node, functions, modules) {
    if (node === undefined)
        return;
    var functionId = node.kind === "function" ? node.node_id : node.function_node_id;
    if (functionId !== null)
        functions.add(functionId);
    modules.add(node.identity.module_path);
};
var relevantUnknownFrontiers = function (graph, nodeIds, input) {
    var allowed = input.allowed_relations === undefined
        ? null
        : new Set(input.allowed_relations);
    return graph.unknowns.filter(function (unknown) {
        return (unknown.node_id === null || nodeIds.has(unknown.node_id)) &&
            unknown.relation_kinds.some(function (relation) {
                return directionAllowsRelation(input.direction, relation) &&
                    (allowed === null || allowed.has(relation));
            });
    });
};
var directionAllowsRelation = function (direction, relation) {
    return direction === "callers"
        ? relation === "calls"
        : direction === "ownership"
            ? (0, javascriptSemanticQueryRelations_js_1.isJavaScriptSemanticOwnershipRelation)(relation)
            : true;
};
var relevantCandidateRelationCount = function (graph, nodeIds, input) {
    var allowed = input.allowed_relations === undefined
        ? null
        : new Set(input.allowed_relations);
    var relevant = 0;
    for (var _i = 0, _a = graph.relations; _i < _a.length; _i++) {
        var relation = _a[_i];
        if (relation.resolution !== "candidate" ||
            (allowed !== null && !allowed.has(relation.relation)))
            continue;
        var sourceIsRelevant = nodeIds.has(relation.source_node_id);
        var targetIsRelevant = nodeIds.has(relation.target_node_id);
        if ((input.direction === "callers" &&
            relation.relation === "calls" &&
            targetIsRelevant) ||
            (input.direction === "ownership" &&
                (0, javascriptSemanticQueryRelations_js_1.isJavaScriptSemanticOwnershipRelation)(relation.relation) &&
                (sourceIsRelevant || targetIsRelevant)) ||
            (input.direction === "backward-provenance" && targetIsRelevant) ||
            (input.direction === "forward-influence" && sourceIsRelevant))
            relevant += 1;
    }
    return relevant;
};
var expectedMatchesFor = function (nodes, relations, input) {
    if (input.expected === null)
        return [];
    var classes = new Set(input.expected.classes);
    var connected = new Set(relations.map(function (relation) {
        var _a;
        return ((_a = input.expected) === null || _a === void 0 ? void 0 : _a.role) === "source"
            ? relation.target_node_id
            : relation.source_node_id;
    }));
    return nodes.filter(function (_a) {
        var kind = _a.kind, node_id = _a.node_id;
        return classes.has(kind) && !connected.has(node_id);
    });
};
