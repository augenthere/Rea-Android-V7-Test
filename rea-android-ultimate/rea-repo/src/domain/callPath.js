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
exports.buildCallPath = void 0;
var relationshipCoverage_js_1 = require("./relationshipCoverage.js");
var callPathSchemas_js_1 = require("./callPathSchemas.js");
var functionDossierEvidence_js_1 = require("./functionDossierEvidence.js");
var functionCallCoverage_js_1 = require("./functionCallCoverage.js");
var unicodeCodePointOrder_js_1 = require("./unicodeCodePointOrder.js");
/** Minimal directed caller-to-callee adjacency for call-path search. */
var CallGraph = /** @class */ (function () {
    function CallGraph() {
        this.successors = new Map();
        this.predecessors = new Map();
    }
    CallGraph.prototype.mergeNode = function (node) {
        if (!this.successors.has(node))
            this.successors.set(node, new Set());
        if (!this.predecessors.has(node))
            this.predecessors.set(node, new Set());
    };
    CallGraph.prototype.mergeDirectedEdge = function (source, target) {
        var _a, _b;
        this.mergeNode(source);
        this.mergeNode(target);
        (_a = this.successors.get(source)) === null || _a === void 0 ? void 0 : _a.add(target);
        (_b = this.predecessors.get(target)) === null || _b === void 0 ? void 0 : _b.add(source);
    };
    CallGraph.prototype.hasNode = function (node) {
        return this.successors.has(node);
    };
    CallGraph.prototype.outDegree = function (node) {
        var _a, _b;
        return (_b = (_a = this.successors.get(node)) === null || _a === void 0 ? void 0 : _a.size) !== null && _b !== void 0 ? _b : 0;
    };
    CallGraph.prototype.outNeighbors = function (node) {
        var _a;
        return __spreadArray([], ((_a = this.successors.get(node)) !== null && _a !== void 0 ? _a : []), true);
    };
    CallGraph.prototype.inNeighbors = function (node) {
        var _a;
        return __spreadArray([], ((_a = this.predecessors.get(node)) !== null && _a !== void 0 ? _a : []), true);
    };
    return CallGraph;
}());
/** Shortest remaining distance for every node that can reach the goal. */
var distancesToGoal = function (graph, goal) {
    var _a, _b;
    if (!graph.hasNode(goal))
        return new Map();
    var depth = new Map([[goal, 0]]);
    var queue = [goal];
    for (var index = 0; index < queue.length; index += 1) {
        var node = (_a = queue[index]) !== null && _a !== void 0 ? _a : "";
        var next = ((_b = depth.get(node)) !== null && _b !== void 0 ? _b : 0) + 1;
        for (var _i = 0, _c = graph.inNeighbors(node); _i < _c.length; _i++) {
            var neighbor = _c[_i];
            if (!depth.has(neighbor)) {
                depth.set(neighbor, next);
                queue.push(neighbor);
            }
        }
    }
    return depth;
};
/** Reconstruct direct-callee paths from explicit analyze_function Evidence. */
var buildCallPath = function (input) {
    var _a, _b;
    var parsed = callPathSchemas_js_1.callPathInputSchema.parse(input);
    var _c = prepareCallGraph(parsed), snapshots = _c.snapshots, graph = _c.graph;
    var search = inspectSearch({
        graph: graph,
        snapshots: snapshots,
        start: parsed.start.address,
        goal: parsed.goal.address,
    });
    var goalDistances = distancesToGoal(graph, parsed.goal.address);
    var shortestDepth = (_a = goalDistances.get(parsed.start.address)) !== null && _a !== void 0 ? _a : null;
    var paths = shortestDepth === null
        ? []
        : enumeratePaths({
            graph: graph,
            start: parsed.start.address,
            goal: parsed.goal.address,
            goalDistances: goalDistances,
        }).paths.map(function (path) { return citePath(path, snapshots); });
    var shortestHops = (_b = paths[0]) === null || _b === void 0 ? void 0 : _b.hops;
    var found = shortestHops !== undefined;
    var exhaustive = search.exhaustive;
    var limitations = search.limitations;
    var resultContext = {
        start: parsed.start.address,
        goal: parsed.goal.address,
        explored: summarizeSearch(graph, search.reached),
        evidence_links: uniqueEvidence(snapshots.values()),
        limitations: __spreadArray([], new Set(limitations), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints),
    };
    var searchScope = { exhaustive: exhaustive };
    if (found)
        return callPathSchemas_js_1.callPathResultSchema.parse(__assign(__assign({}, resultContext), { status: "found", shortest_hops: shortestHops, search_scope: searchScope, paths: paths }));
    return callPathSchemas_js_1.callPathResultSchema.parse(__assign(__assign({}, resultContext), { status: exhaustive ? "not_found" : "unknown", shortest_hops: null, search_scope: searchScope, paths: [] }));
};
exports.buildCallPath = buildCallPath;
var summarizeSearch = function (graph, reached) { return ({
    nodes: reached.size,
    edges: __spreadArray([], reached.keys(), true).reduce(function (count, node) { return count + (graph.hasNode(node) ? graph.outDegree(node) : 0); }, 0),
    depth_reached: __spreadArray([], reached.values(), true).reduce(function (maximum, depth) { return Math.max(maximum, depth); }, 0),
}); };
var prepareCallGraph = function (input) {
    var snapshots = parseSnapshots(input.functions);
    assertCompatible(snapshots);
    if (!snapshots.has(input.start.address))
        throw new TypeError("No analyze_function Evidence was supplied for start ".concat(input.start.address));
    return { snapshots: snapshots, graph: createGraph(snapshots) };
};
var parseSnapshots = function (groups) {
    var snapshots = new Map();
    for (var _i = 0, groups_1 = groups; _i < groups_1.length; _i++) {
        var group = groups_1[_i];
        var snapshot = (0, functionDossierEvidence_js_1.parseFunctionEvidence)(group);
        var address = (0, callPathSchemas_js_1.parseCallPathAddress)(snapshot.dossier.procedure.address);
        for (var _a = 0, _b = snapshot.dossier.callees; _a < _b.length; _a++) {
            var callee = _b[_a];
            (0, callPathSchemas_js_1.parseCallPathAddress)(callee.address);
        }
        if (snapshots.has(address))
            throw new TypeError("Duplicate function Evidence for ".concat(address));
        snapshots.set(address, snapshot);
    }
    return snapshots;
};
var assertCompatible = function (snapshots) {
    var firstEntry = snapshots.values().next();
    if (firstEntry.done)
        return;
    var first = firstEntry.value;
    for (var _i = 0, _a = snapshots.values(); _i < _a.length; _i++) {
        var snapshot = _a[_i];
        if (snapshot.subject.digest.sha256 !== first.subject.digest.sha256 ||
            snapshot.subject.format !== first.subject.format ||
            snapshot.subject.architecture !== first.subject.architecture)
            throw new TypeError("Call-path Evidence mixes artifact subjects");
        if (snapshot.evidence.provider.id !== first.evidence.provider.id ||
            snapshot.evidence.provider.name !== first.evidence.provider.name ||
            snapshot.evidence.provider.version !== first.evidence.provider.version)
            throw new TypeError("Call-path Evidence mixes providers");
    }
};
var createGraph = function (snapshots) {
    var graph = new CallGraph();
    for (var _i = 0, snapshots_1 = snapshots; _i < snapshots_1.length; _i++) {
        var _a = snapshots_1[_i], address = _a[0], snapshot = _a[1];
        graph.mergeNode(address);
        for (var _b = 0, _c = snapshot.dossier.callees; _b < _c.length; _b++) {
            var callee = _c[_b];
            var calleeAddress = (0, callPathSchemas_js_1.parseCallPathAddress)(callee.address);
            graph.mergeNode(calleeAddress);
            graph.mergeDirectedEdge(address, calleeAddress);
        }
    }
    return graph;
};
var inspectSearch = function (_a) {
    var _b, _c, _d;
    var graph = _a.graph, snapshots = _a.snapshots, start = _a.start, goal = _a.goal;
    if (!graph.hasNode(start))
        return {
            graph: graph,
            snapshots: snapshots,
            reached: new Map(),
            exhaustive: false,
            limitations: [
                "No analyze_function Evidence was supplied for start ".concat(start),
            ],
        };
    var reached = new Map([[start, 0]]);
    var queue = [start];
    var limitations = [];
    var incompleteExpandedCoverage = false;
    for (var index = 0; index < queue.length; index += 1) {
        var node = queue[index];
        if (node === undefined)
            continue;
        var depth = (_b = reached.get(node)) !== null && _b !== void 0 ? _b : 0;
        var snapshot = snapshots.get(node);
        if (snapshot !== undefined) {
            var coverage = snapshot.evidence.relationship_coverage;
            for (var _i = 0, _e = snapshot.limitations; _i < _e.length; _i++) {
                var limitation = _e[_i];
                limitations.push(limitation);
            }
            if (coverage !== null) {
                for (var _f = 0, _g = (0, relationshipCoverage_js_1.relationshipCoverageLimitations)(coverage); _f < _g.length; _f++) {
                    var limitation = _g[_f];
                    limitations.push(limitation);
                }
                for (var _h = 0, _j = (_c = coverage.diagnostics) !== null && _c !== void 0 ? _c : []; _h < _j.length; _h++) {
                    var diagnostic = _j[_h];
                    limitations.push(diagnostic);
                }
            }
            // The requested goal is a terminal for this search. Its outgoing edges
            // cannot add a path to the goal, so its dossier limits are contextual
            // but do not make the searched start-to-goal closure incomplete.
            if (node === goal)
                continue;
            var callees = (_d = snapshot.dossier.facet_availability) === null || _d === void 0 ? void 0 : _d.callees;
            if ((callees === null || callees === void 0 ? void 0 : callees.available) === false) {
                limitations.push(callees.reason);
                incompleteExpandedCoverage = true;
            }
            // Explicit, Evidence-bound relationship coverage owns completeness;
            // generic provider/dossier limitations remain contextual. Legacy Evidence
            // without that metadata retains its conservative limitation-based rule.
            // The search only expands callee edges, so coverage that is unknown
            // solely because callers are unobservable does not make the searched
            // callee closure incomplete; the caller caveat stays in limitations.
            if (coverage === null
                ? snapshot.limitations.length > 0
                : coverage.status !== "complete" &&
                    !(0, functionCallCoverage_js_1.isCallerOnlyIncompleteCoverage)(coverage))
                incompleteExpandedCoverage = true;
        }
        else if (node === goal) {
            continue;
        }
        if (snapshot === undefined) {
            limitations.push("No analyze_function Evidence covers reachable function ".concat(node));
            incompleteExpandedCoverage = true;
            continue;
        }
        var neighbors = graph.outNeighbors(node).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
        for (var _k = 0, neighbors_1 = neighbors; _k < neighbors_1.length; _k++) {
            var neighbor = neighbors_1[_k];
            if (!reached.has(neighbor)) {
                reached.set(neighbor, depth + 1);
                queue.push(neighbor);
            }
        }
    }
    return {
        graph: graph,
        snapshots: snapshots,
        reached: reached,
        exhaustive: !incompleteExpandedCoverage,
        limitations: limitations,
    };
};
var enumeratePaths = function (_a) {
    var graph = _a.graph, start = _a.start, goal = _a.goal, goalDistances = _a.goalDistances;
    var output = [];
    var path = [start];
    var neighbors = new Map();
    var frame = function (node) {
        var candidates = neighbors.get(node);
        if (candidates === undefined) {
            var distance_1 = goalDistances.get(node);
            candidates = graph
                .outNeighbors(node)
                .filter(function (neighbor) {
                return distance_1 !== undefined &&
                    goalDistances.get(neighbor) === distance_1 - 1;
            })
                .sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
            neighbors.set(node, candidates);
        }
        return { neighbors: candidates, nextIndex: 0 };
    };
    var pending = [frame(start)];
    while (pending.length > 0) {
        var current = pending.at(-1);
        if (current === undefined)
            break;
        if (path.at(-1) === goal) {
            output.push(__spreadArray([], path, true));
            pending.pop();
            path.pop();
            continue;
        }
        var neighbor = current.neighbors[current.nextIndex];
        if (neighbor === undefined) {
            pending.pop();
            path.pop();
            continue;
        }
        current.nextIndex += 1;
        path.push(neighbor);
        pending.push(frame(neighbor));
    }
    return { paths: output };
};
var citePath = function (addresses, snapshots) {
    var edges = addresses.slice(0, -1).map(function (source, index) {
        var target = addresses[index + 1];
        if (target === undefined)
            throw new TypeError("Call path has an invalid edge");
        return {
            source: source,
            target: target,
            evidence_links: snapshotLinks(snapshots.get(source)),
        };
    });
    var nodes = addresses.map(function (address, index) {
        var _a, _b;
        var snapshot = snapshots.get(address);
        var supporting = snapshot !== null && snapshot !== void 0 ? snapshot : (index > 0 ? snapshots.get((_a = addresses[index - 1]) !== null && _a !== void 0 ? _a : "") : undefined);
        return {
            address: address,
            name: (_b = snapshot === null || snapshot === void 0 ? void 0 : snapshot.dossier.procedure.name) !== null && _b !== void 0 ? _b : null,
            evidence_links: snapshotLinks(supporting),
        };
    });
    return {
        hops: edges.length,
        nodes: nodes,
        edges: edges,
        evidence_links: __spreadArray([], new Set(edges
            .flatMap(function (_a) {
            var links = _a.evidence_links;
            return links;
        })
            .concat(nodes.flatMap(function (_a) {
            var links = _a.evidence_links;
            return links;
        }))), true),
    };
};
var snapshotLinks = function (snapshot) {
    if (snapshot === undefined)
        throw new TypeError("Every call-path claim requires supporting Evidence");
    return [snapshot.evidence.evidence_id];
};
var uniqueEvidence = function (snapshots) {
    return __spreadArray([], new Set(__spreadArray([], snapshots, true).flatMap(function (snapshot) { return snapshotLinks(snapshot); })), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
};
