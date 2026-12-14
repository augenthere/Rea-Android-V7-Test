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
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createJavaScriptSemanticGraphProjection = exports.buildJavaScriptSemanticGraph = exports.SEMANTIC_GRAPH_FILE_NODE_CEILING = exports.SEMANTIC_GRAPH_NODE_CEILING = void 0;
exports.projectJavaScriptSemanticFileSteps = projectJavaScriptSemanticFileSteps;
var javascriptSemanticGraph_js_1 = require("../../domain/javascript/javascriptSemanticGraph.js");
var javascriptSemanticGraphSchemas_js_1 = require("../../domain/javascript/javascriptSemanticGraphSchemas.js");
var javascriptStaticAnalysisHelpers_js_1 = require("../../domain/javascript/javascriptStaticAnalysisHelpers.js");
var JavaScriptSemanticGraphAsyncProjection_js_1 = require("./JavaScriptSemanticGraphAsyncProjection.js");
var JavaScriptSemanticGraphChildProcessProjection_js_1 = require("./JavaScriptSemanticGraphChildProcessProjection.js");
var JavaScriptSemanticGraphDataProjection_js_1 = require("./JavaScriptSemanticGraphDataProjection.js");
var JavaScriptSemanticGraphResourceProjection_js_1 = require("./JavaScriptSemanticGraphResourceProjection.js");
var JavaScriptSemanticGraphObjectProjection_js_1 = require("./JavaScriptSemanticGraphObjectProjection.js");
var JavaScriptSemanticGraphValueProjection_js_1 = require("./JavaScriptSemanticGraphValueProjection.js");
var JavaScriptSemanticGraphEvidence_js_1 = require("./JavaScriptSemanticGraphEvidence.js");
var javascriptSemanticCoverage_js_1 = require("../../domain/javascript/javascriptSemanticCoverage.js");
var javascriptSemanticResourceLimits_js_1 = require("../../domain/javascript/javascriptSemanticResourceLimits.js");
var javascriptApplicationEvidenceSchemas_js_1 = require("../../domain/javascript/javascriptApplicationEvidenceSchemas.js");
var javascriptAnalysisResourceControls_js_1 = require("../../domain/javascript/javascriptAnalysisResourceControls.js");
var JavaScriptSemanticGraphFingerprintProjection_js_1 = require("./JavaScriptSemanticGraphFingerprintProjection.js");
var JavaScriptSemanticGraphFlowProjection_js_1 = require("./JavaScriptSemanticGraphFlowProjection.js");
var JavaScriptSemanticGraphProjection_js_1 = require("./JavaScriptSemanticGraphProjection.js");
var JavaScriptSemanticGraphConstruction_js_1 = require("./JavaScriptSemanticGraphConstruction.js");
var JavaScriptSemanticGraphElectronProjection_js_1 = require("./JavaScriptSemanticGraphElectronProjection.js");
/**
 * Resource-safety ceiling on retained semantic nodes.
 *
 * The semantic projection emits one node per AST expression, call site, binding
 * and property slot. That is unbounded in input size. A small tree of five files
 * already yields on the order of 170,000 nodes, and larger trees yield millions,
 * exhausting the heap before the result can be serialized.
 *
 * This is a real resource-safety constraint, not a presentation preference, so
 * the ceiling is applied and reported through the graph's own `coverage` fields
 * (`truncated`, `omitted_nodes`, `omitted_relations`, `limits`) rather than
 * silently dropping data.
 *
 * Defaults bound work even when ample heap is available. Callers may raise the
 * capacities explicitly; isolated worker heap, bounded record transport and
 * parent result admission independently constrain actual retained memory. The
 * result uses incremental serialization rather than a single JSON string.
 */
exports.SEMANTIC_GRAPH_NODE_CEILING = javascriptAnalysisResourceControls_js_1.JAVASCRIPT_ANALYSIS_RESOURCE_DEFAULTS.semanticNodes;
/**
 * Per-file share of the semantic node budget.
 *
 * Bound each source file independently so one large bundled library cannot
 * consume the whole tree's budget and starve the application's own modules.
 */
exports.SEMANTIC_GRAPH_FILE_NODE_CEILING = javascriptAnalysisResourceControls_js_1.JAVASCRIPT_ANALYSIS_RESOURCE_DEFAULTS.semanticNodesPerFile;
var buildJavaScriptSemanticGraph = function (_a) {
    var _b;
    var rootArtifactSha256 = _a.rootArtifactSha256, applicationGraph = _a.applicationGraph, analysis = _a.analysis;
    var projection = (0, exports.createJavaScriptSemanticGraphProjection)();
    for (var _i = 0, _c = analysis.files; _i < _c.length; _i++) {
        var analyzed = _c[_i];
        if (analyzed.semantic !== null)
            projection.projectFile(analyzed.file, analyzed.semantic.ir, (_b = analyzed.javascript) === null || _b === void 0 ? void 0 : _b.electron.call_paths);
        else if (!analyzed.file.text.included &&
            analyzed.file.text.reason === "outside-analysis-scope")
            projection.recordUnavailableFile(analyzed.file, "Source was not analyzed because it is outside the caller-selected source_paths.", null, "incomplete-module");
    }
    return projection.finish(rootArtifactSha256, applicationGraph);
};
exports.buildJavaScriptSemanticGraph = buildJavaScriptSemanticGraph;
/** Accumulate semantic nodes while each source IR is still file-local. */
var createJavaScriptSemanticGraphProjection = function (limits) {
    var _a, _b;
    if (limits === void 0) { limits = {}; }
    var nodeCeiling = (_a = limits.totalNodes) !== null && _a !== void 0 ? _a : exports.SEMANTIC_GRAPH_NODE_CEILING;
    var fileNodeCeiling = (_b = limits.fileNodes) !== null && _b !== void 0 ? _b : exports.SEMANTIC_GRAPH_FILE_NODE_CEILING;
    for (var _i = 0, _c = [nodeCeiling, fileNodeCeiling]; _i < _c.length; _i++) {
        var value = _c[_i];
        if (!Number.isSafeInteger(value) ||
            value < 1 ||
            value > javascriptAnalysisResourceControls_js_1.JAVASCRIPT_SEMANTIC_NODE_MAXIMUM)
            throw new RangeError("Semantic graph requires valid node capacities");
    }
    var state = (0, JavaScriptSemanticGraphConstruction_js_1.createSemanticGraphProjectionState)();
    var fingerprints = [];
    var truncatedFiles = 0;
    var unavailableFiles = 0;
    var resourceTruncatedFiles = 0;
    var executionLimits = new Map();
    var projectSourceSteps = function (file, ir, paths) {
        var remainingTreeBudget, _a, _b, _c;
        if (paths === void 0) { paths = []; }
        return __generator(this, function (_d) {
            switch (_d.label) {
                case 0:
                    if (state.nodes.size >= nodeCeiling) {
                        truncatedFiles += 1;
                        return [2 /*return*/];
                    }
                    remainingTreeBudget = nodeCeiling - state.nodes.size;
                    state.fileNodeBudget = Math.min(fileNodeCeiling, remainingTreeBudget);
                    state.fileNodesDropped = false;
                    _b = (_a = fingerprints.push).apply;
                    _c = [fingerprints];
                    return [5 /*yield**/, __values(projectFileSteps(file, ir, state, paths))];
                case 1:
                    _b.apply(_a, _c.concat([(_d.sent())]));
                    // Nodes were dropped only if the budget actually blocked creation. A file
                    // that exactly fills its share ends with a zero budget without dropping
                    // anything, so the remaining budget alone cannot decide truncation.
                    if (state.fileNodesDropped)
                        truncatedFiles += 1;
                    state.fileNodeBudget = null;
                    return [2 /*return*/];
            }
        });
    };
    var finishWith = function (factory, rootArtifactSha256, applicationGraph) {
        var _a;
        (0, JavaScriptSemanticGraphConstruction_js_1.bindSemanticGraphApplicationNodes)(state, applicationGraph);
        if (state.roots.size === 0)
            (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticFallbackRoot)(rootArtifactSha256, state);
        var relations = __spreadArray([], state.relations.values(), true);
        var unknowns = __spreadArray([], state.unknowns.values(), true);
        var retainedByFamily = new Map();
        var unknownIdsByFamily = new Map();
        for (var _i = 0, relations_1 = relations; _i < relations_1.length; _i++) {
            var relation = relations_1[_i];
            var family = javascriptSemanticGraphSchemas_js_1.JAVASCRIPT_SEMANTIC_RELATION_FAMILY[relation.relation];
            retainedByFamily.set(family, ((_a = retainedByFamily.get(family)) !== null && _a !== void 0 ? _a : 0) + 1);
        }
        for (var _b = 0, unknowns_1 = unknowns; _b < unknowns_1.length; _b++) {
            var unknown = unknowns_1[_b];
            var identifiers = unknownIdsByFamily.get(unknown.family);
            if (identifiers === undefined)
                unknownIdsByFamily.set(unknown.family, [unknown.unknown_id]);
            else
                identifiers.push(unknown.unknown_id);
        }
        var graph = factory({
            schema: "JavaScriptSemanticRelationGraph",
            root_artifact_sha256: rootArtifactSha256,
            application_graph_id: applicationGraph.graph_id,
            root_node_ids: __spreadArray([], state.roots, true),
            evidence_contexts: state.evidenceContexts.contexts,
            nodes: __spreadArray([], state.nodes.values(), true),
            relations: relations,
            // The input is transferred to the factory; `fingerprints` is cleared below.
            fingerprints: __spreadArray([], fingerprints, true),
            unknowns: unknowns,
            coverage: {
                status: truncatedFiles > 0 || unavailableFiles > 0 ? "partial" : "unknown",
                truncated: truncatedFiles > 0 || resourceTruncatedFiles > 0,
                omitted_nodes: truncatedFiles > 0 || unavailableFiles > 0 ? null : 0,
                omitted_relations: truncatedFiles > 0 || unavailableFiles > 0 ? null : 0,
                limits: __spreadArray(__spreadArray([], executionLimits.values(), true), (truncatedFiles > 0
                    ? [
                        {
                            name: "semantic_graph_node_ceiling",
                            value: nodeCeiling,
                            unit: "items",
                        },
                        {
                            name: "semantic_graph_file_node_ceiling",
                            value: fileNodeCeiling,
                            unit: "items",
                        },
                    ]
                    : []), true),
                families: javascriptSemanticGraphSchemas_js_1.JAVASCRIPT_SEMANTIC_RELATION_FAMILIES.map(function (family) {
                    var _a, _b;
                    return ({
                        family: family,
                        status: (0, JavaScriptSemanticGraphProjection_js_1.semanticFamilyStatus)(family),
                        retained_relations: (_a = retainedByFamily.get(family)) !== null && _a !== void 0 ? _a : 0,
                        omitted_relations: truncatedFiles > 0 || unavailableFiles > 0 ? null : 0,
                        unknown_ids: (_b = unknownIdsByFamily.get(family)) !== null && _b !== void 0 ? _b : [],
                    });
                }),
            },
            limitations: [
                "The semantic graph contains static syntax observations and conservative relationship candidates; it does not claim runtime execution.",
                "Local data flow does not claim control-flow-sensitive reaching definitions or arbitrary dynamic property resolution.",
                "Promise ownership covers explicit unshadowed Promise construction, static factories, aggregation, chaining, and await syntax only.",
                "Function fingerprints are static candidates; equal digests can remain ambiguous and do not prove behavioral equivalence.",
                "Event extraction covers EventEmitter-style literal registrations, removals, and dispatch candidates; dynamic names remain unknown.",
                "Timer extraction covers global or node:timers scheduling and exact local-handle cancellation.",
                "Child-process extraction covers asynchronous node:child_process creation, literal argv/env/stdio options, exit/error listeners, and kill signals.",
                "Configuration extraction covers process.env, process.argv, node:fs reads, and direct logical defaults.",
                "Request extraction covers fetch, WebSocket, node:http/node:https construction, direct option fields, and exact local response consumers.",
                "Boundary extraction covers unshadowed JSON/global coercions plus parse and validation method candidates.",
                "Resource extraction covers built-in filesystem/network acquisition and exact local close/destroy/end handles.",
            ],
        });
        state.nodes.clear();
        state.relations.clear();
        state.unknowns.clear();
        state.roots.clear();
        state.evidenceContexts.clear();
        fingerprints.length = 0;
        return graph;
    };
    return {
        remainingFileNodeBudget: function () {
            return Math.min(fileNodeCeiling, Math.max(0, nodeCeiling - state.nodes.size));
        },
        adoptFileProjection: function (projection) {
            var newNodes = projection.nodes.filter(function (_a) {
                var node_id = _a.node_id;
                return !state.nodes.has(node_id);
            });
            if (newNodes.length >
                Math.min(fileNodeCeiling, nodeCeiling - state.nodes.size))
                throw new RangeError("Transferred semantic nodes exceed the offered tree capacity");
            for (var _i = 0, _a = projection.evidenceContexts; _i < _a.length; _i++) {
                var context = _a[_i];
                state.evidenceContexts.adopt(context);
            }
            for (var _b = 0, newNodes_1 = newNodes; _b < newNodes_1.length; _b++) {
                var node = newNodes_1[_b];
                state.nodes.set(node.node_id, node);
            }
            for (var _c = 0, _d = projection.relations; _c < _d.length; _c++) {
                var relation = _d[_c];
                state.relations.set(relation.relation_id, relation);
            }
            for (var _e = 0, _f = projection.unknowns; _e < _f.length; _e++) {
                var unknown = _f[_e];
                state.unknowns.set(unknown.unknown_id, unknown);
            }
            for (var _g = 0, _h = projection.roots; _g < _h.length; _g++) {
                var root = _h[_g];
                state.roots.add(root);
            }
            fingerprints.push.apply(fingerprints, projection.fingerprints);
            if (projection.truncated)
                truncatedFiles += 1;
        },
        recordUnavailableFile: function (file, reason, limits, unknownReason) {
            var _a;
            // Both full and incremental construction enter here. Metadata/native
            // processing gaps belong to the application graph, never JavaScript IR.
            if (file.kind !== "javascript")
                return;
            var retainedLimits = (0, javascriptAnalysisResourceControls_js_1.javaScriptAnalysisCoverageLimits)(limits);
            for (var _i = 0, retainedLimits_1 = retainedLimits; _i < retainedLimits_1.length; _i++) {
                var limit = retainedLimits_1[_i];
                executionLimits.set(JSON.stringify([limit.name, limit.value, limit.unit]), limit);
            }
            state.fileNodeBudget = Math.min(fileNodeCeiling, Math.max(0, nodeCeiling - state.nodes.size));
            var module = (0, JavaScriptSemanticGraphConstruction_js_1.retainSemanticGraphNode)(state, file, {
                kind: "module",
                roleKey: "module",
                location: null,
                label: file.path,
                functionNodeId: null,
            });
            state.fileNodeBudget = null;
            if (module !== null)
                state.roots.add(module.node_id);
            var evidence = __assign(__assign({}, (0, JavaScriptSemanticGraphEvidence_js_1.observedSemanticEvidence)(file, null)), { authority: "unknown", state: "unknown", confidence: "unknown", coverage: (0, javascriptApplicationEvidenceSchemas_js_1.partialApplicationCoverage)(retainedLimits, null), limitations: [reason] });
            var _loop_1 = function (family) {
                var unknown = (0, javascriptSemanticGraph_js_1.createJavaScriptSemanticGraphUnknown)({
                    node_id: (_a = module === null || module === void 0 ? void 0 : module.node_id) !== null && _a !== void 0 ? _a : null,
                    family: family,
                    relation_kinds: javascriptSemanticGraphSchemas_js_1.JAVASCRIPT_SEMANTIC_RELATIONS.filter(function (relation) {
                        return javascriptSemanticGraphSchemas_js_1.JAVASCRIPT_SEMANTIC_RELATION_FAMILY[relation] === family;
                    }),
                    reason: unknownReason,
                    detail: reason,
                    candidate_node_ids: [],
                    evidence: evidence,
                }, state.evidenceContexts);
                state.unknowns.set(unknown.unknown_id, unknown);
            };
            for (var _b = 0, JAVASCRIPT_SEMANTIC_RELATION_FAMILIES_1 = javascriptSemanticGraphSchemas_js_1.JAVASCRIPT_SEMANTIC_RELATION_FAMILIES; _b < JAVASCRIPT_SEMANTIC_RELATION_FAMILIES_1.length; _b++) {
                var family = JAVASCRIPT_SEMANTIC_RELATION_FAMILIES_1[_b];
                _loop_1(family);
            }
            unavailableFiles += 1;
            if (unknownReason === "resource-limit" && retainedLimits.length > 0)
                resourceTruncatedFiles += 1;
        },
        projectFile: function (file, ir, paths) {
            var steps = projectSourceSteps(file, ir, paths);
            while (steps.next().done !== true)
                ;
        },
        projectFileSteps: projectSourceSteps,
        finish: function (rootArtifactSha256, applicationGraph) {
            return finishWith(javascriptSemanticGraph_js_1.createJavaScriptSemanticGraph, rootArtifactSha256, applicationGraph);
        },
        finishImmutableSteps: function (rootArtifactSha256, applicationGraph) {
            return finishWith(javascriptSemanticGraph_js_1.sealTransferredJavaScriptSemanticGraphSteps, rootArtifactSha256, applicationGraph);
        },
    };
};
exports.createJavaScriptSemanticGraphProjection = createJavaScriptSemanticGraphProjection;
/** Project one source with the parent's remaining node capacity, retaining no full IR. */
function projectJavaScriptSemanticFileSteps(file, ir, nodeBudget, paths) {
    var state, fingerprints;
    if (paths === void 0) { paths = []; }
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (!Number.isSafeInteger(nodeBudget) ||
                    nodeBudget < 0 ||
                    nodeBudget > javascriptAnalysisResourceControls_js_1.JAVASCRIPT_SEMANTIC_NODE_MAXIMUM)
                    throw new RangeError("File semantic projection requires a valid offered node capacity");
                state = (0, JavaScriptSemanticGraphConstruction_js_1.createSemanticGraphProjectionState)();
                state.fileNodeBudget = nodeBudget;
                state.fileNodesDropped = false;
                return [5 /*yield**/, __values(projectFileSteps(file, ir, state, paths))];
            case 1:
                fingerprints = _a.sent();
                return [2 /*return*/, {
                        roots: __spreadArray([], state.roots, true),
                        evidenceContexts: state.evidenceContexts.contexts,
                        nodes: __spreadArray([], state.nodes.values(), true),
                        relations: __spreadArray([], state.relations.values(), true),
                        unknowns: __spreadArray([], state.unknowns.values(), true),
                        fingerprints: fingerprints,
                        truncated: Boolean(state.fileNodesDropped),
                    }];
        }
    });
}
function projectFileSteps(file, ir, state, paths) {
    var moduleNode, callableNodes, _i, _a, _b, index, callable, node, callableOwnerAt, bindingNodes, _c, _d, _e, index, binding, location_1, kind, owner, node, returnSiteNodes, callSiteNodes, definitions, context, _f, FILE_PROJECTION_PASSES_1, project, steps;
    var _g, _h, _j;
    if (paths === void 0) { paths = []; }
    return __generator(this, function (_k) {
        switch (_k.label) {
            case 0: return [4 /*yield*/];
            case 1:
                _k.sent();
                moduleNode = (0, JavaScriptSemanticGraphConstruction_js_1.retainSemanticGraphNode)(state, file, {
                    kind: "module",
                    roleKey: "module",
                    location: null,
                    label: file.path,
                    functionNodeId: null,
                });
                if (moduleNode === null)
                    return [2 /*return*/, []];
                state.roots.add(moduleNode.node_id);
                projectFileResourceLimits({ file: file, ir: ir, state: state, moduleNode: moduleNode });
                return [5 /*yield**/, __values((0, JavaScriptSemanticGraphElectronProjection_js_1.projectElectronSemanticCallPaths)(file, paths, state))];
            case 2:
                _k.sent();
                callableNodes = new Map();
                _i = 0, _a = ir.callables.entries();
                _k.label = 3;
            case 3:
                if (!(_i < _a.length)) return [3 /*break*/, 7];
                _b = _a[_i], index = _b[0], callable = _b[1];
                if (!(index % 64 === 0)) return [3 /*break*/, 5];
                return [4 /*yield*/];
            case 4:
                _k.sent();
                _k.label = 5;
            case 5:
                node = (0, JavaScriptSemanticGraphConstruction_js_1.retainSemanticGraphNode)(state, file, {
                    kind: "function",
                    roleKey: "callable:".concat(callable.callableId),
                    location: callable.location,
                    label: callable.name,
                    functionNodeId: null,
                    // The label is display text; keep the exact name, which may be "".
                    properties: { name: callable.name },
                });
                if (node !== null)
                    callableNodes.set(callable.callableId, node);
                _k.label = 6;
            case 6:
                _i++;
                return [3 /*break*/, 3];
            case 7:
                callableOwnerAt = (0, JavaScriptSemanticGraphProjection_js_1.createSemanticCallableOwnerLookup)(ir, callableNodes);
                bindingNodes = new Map();
                _c = 0, _d = ir.bindings.entries();
                _k.label = 8;
            case 8:
                if (!(_c < _d.length)) return [3 /*break*/, 12];
                _e = _d[_c], index = _e[0], binding = _e[1];
                if (!(index % 64 === 0)) return [3 /*break*/, 10];
                return [4 /*yield*/];
            case 9:
                _k.sent();
                _k.label = 10;
            case 10:
                location_1 = (_h = (_g = binding.definitions[0]) === null || _g === void 0 ? void 0 : _g.location) !== null && _h !== void 0 ? _h : null;
                kind = binding.kind === "parameter" ? "parameter" : "binding";
                owner = callableOwnerAt(location_1);
                node = (0, JavaScriptSemanticGraphConstruction_js_1.retainSemanticGraphNode)(state, file, {
                    kind: kind,
                    roleKey: "binding:".concat(binding.bindingId),
                    location: location_1,
                    label: binding.name,
                    functionNodeId: (_j = owner === null || owner === void 0 ? void 0 : owner.node_id) !== null && _j !== void 0 ? _j : null,
                });
                if (node !== null)
                    bindingNodes.set(binding.bindingId, node);
                _k.label = 11;
            case 11:
                _c++;
                return [3 /*break*/, 8];
            case 12: return [5 /*yield**/, __values(createReturnSiteNodes(file, ir, callableNodes, state))];
            case 13:
                returnSiteNodes = _k.sent();
                return [5 /*yield**/, __values(createCallSiteNodes(file, ir, callableNodes, state))];
            case 14:
                callSiteNodes = _k.sent();
                definitions = {
                    file: file,
                    ir: ir,
                    state: state,
                    moduleNode: moduleNode,
                    bindingNodes: bindingNodes,
                    callableNodes: callableNodes,
                    callSiteNodes: callSiteNodes,
                    returnSiteNodes: returnSiteNodes,
                    argumentNodes: new Map(),
                    referenceNodes: [],
                    callResolutions: new Map(ir.callSites.map(function (call) { return [
                        call.callSiteId,
                        call.resolution === "exact" ? "resolved" : "candidate",
                    ]; })),
                    callableOwnerAt: callableOwnerAt,
                    callSiteAt: (0, JavaScriptSemanticGraphProjection_js_1.createSemanticCallSiteLookup)(ir, callSiteNodes),
                };
                return [5 /*yield**/, __values(projectDefinitionsAndReferences(definitions))];
            case 15:
                _k.sent();
                context = __assign(__assign({}, definitions), { referenceNodesWithin: (0, JavaScriptSemanticGraphProjection_js_1.createSemanticNodeRangeLookup)(definitions.referenceNodes) });
                _f = 0, FILE_PROJECTION_PASSES_1 = FILE_PROJECTION_PASSES;
                _k.label = 16;
            case 16:
                if (!(_f < FILE_PROJECTION_PASSES_1.length)) return [3 /*break*/, 21];
                project = FILE_PROJECTION_PASSES_1[_f];
                return [4 /*yield*/];
            case 17:
                _k.sent();
                steps = project(context);
                if (!(steps !== undefined)) return [3 /*break*/, 20];
                _k.label = 18;
            case 18:
                if (!(steps.next().done !== true)) return [3 /*break*/, 20];
                return [4 /*yield*/];
            case 19:
                _k.sent();
                return [3 /*break*/, 18];
            case 20:
                _f++;
                return [3 /*break*/, 16];
            case 21: return [4 /*yield*/];
            case 22:
                _k.sent();
                return [2 /*return*/, (0, JavaScriptSemanticGraphFingerprintProjection_js_1.projectSemanticFunctionFingerprints)(file, ir, callableNodes, state.evidenceContexts)];
        }
    });
}
var projectFileResourceLimits = function (context) {
    // Getter limits describe query effects without tagged values; other limits
    // already project from binding or return-site values and must not be duplicated.
    for (var _i = 0, _a = (0, javascriptSemanticCoverage_js_1.semanticCoverageResourceLimits)(context.ir.coverage); _i < _a.length; _i++) {
        var limit = _a[_i];
        if (limit !== "getter-expansion")
            continue;
        var unknown = (0, javascriptSemanticGraph_js_1.createJavaScriptSemanticGraphUnknown)({
            node_id: context.moduleNode.node_id,
            family: "data-flow",
            relation_kinds: ["defines"],
            reason: "resource-limit",
            detail: (0, javascriptSemanticResourceLimits_js_1.semanticResourceLimitReason)(limit),
            candidate_node_ids: [],
            evidence: __assign(__assign({}, (0, JavaScriptSemanticGraphEvidence_js_1.unknownSemanticEvidence)(context.file, null)), { coverage: (0, javascriptApplicationEvidenceSchemas_js_1.partialApplicationCoverage)((0, javascriptSemanticCoverage_js_1.semanticResourceLimitCoverage)([limit]), null), limitations: [(0, javascriptSemanticResourceLimits_js_1.semanticResourceLimitReason)(limit)] }),
        }, context.state.evidenceContexts);
        context.state.unknowns.set(unknown.unknown_id, unknown);
    }
};
function createReturnSiteNodes(file, ir, callables, state) {
    var result, _i, _a, _b, index, callable, owner, _c, _d, site, identifier, node;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                result = new Map();
                _i = 0, _a = ir.callables.entries();
                _e.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 5];
                _b = _a[_i], index = _b[0], callable = _b[1];
                if (!(index % 64 === 0)) return [3 /*break*/, 3];
                return [4 /*yield*/];
            case 2:
                _e.sent();
                _e.label = 3;
            case 3:
                owner = callables.get(callable.callableId);
                if (owner === undefined)
                    return [3 /*break*/, 4];
                for (_c = 0, _d = callable.returnSites; _c < _d.length; _c++) {
                    site = _d[_c];
                    identifier = site.returnSiteId;
                    node = (0, JavaScriptSemanticGraphConstruction_js_1.retainSemanticGraphNode)(state, file, {
                        kind: "return-site",
                        roleKey: identifier,
                        location: site.location,
                        label: "return",
                        functionNodeId: owner.node_id,
                    });
                    if (node !== null)
                        result.set(identifier, node);
                }
                _e.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 1];
            case 5: return [2 /*return*/, result];
        }
    });
}
function createCallSiteNodes(file, ir, callables, state) {
    var result, _i, _a, _b, index, call, owner, node;
    var _c, _d;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                result = new Map();
                _i = 0, _a = ir.callSites.entries();
                _e.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 5];
                _b = _a[_i], index = _b[0], call = _b[1];
                if (!(index % 64 === 0)) return [3 /*break*/, 3];
                return [4 /*yield*/];
            case 2:
                _e.sent();
                _e.label = 3;
            case 3:
                owner = call.callerCallableId === null
                    ? null
                    : ((_d = (_c = callables.get(call.callerCallableId)) === null || _c === void 0 ? void 0 : _c.node_id) !== null && _d !== void 0 ? _d : null);
                node = (0, JavaScriptSemanticGraphConstruction_js_1.retainSemanticGraphNode)(state, file, {
                    kind: "call-site",
                    roleKey: "call:".concat(call.callSiteId),
                    location: call.location,
                    label: call.kind,
                    functionNodeId: owner,
                });
                if (node !== null)
                    result.set(call.callSiteId, node);
                _e.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 1];
            case 5: return [2 /*return*/, result];
        }
    });
}
function projectDefinitionsAndReferences(context) {
    var _i, _a, _b, bindingIndex, binding, bindingNode, _c, _d, _e, index, definition, definitionNode, _f, _g, _h, index, reference, expression, binding;
    var _j, _k;
    return __generator(this, function (_l) {
        switch (_l.label) {
            case 0:
                _i = 0, _a = context.ir.bindings.entries();
                _l.label = 1;
            case 1:
                if (!(_i < _a.length)) return [3 /*break*/, 5];
                _b = _a[_i], bindingIndex = _b[0], binding = _b[1];
                if (!(bindingIndex % 64 === 0)) return [3 /*break*/, 3];
                return [4 /*yield*/];
            case 2:
                _l.sent();
                _l.label = 3;
            case 3:
                bindingNode = context.bindingNodes.get(binding.bindingId);
                if (bindingNode === undefined)
                    return [3 /*break*/, 4];
                for (_c = 0, _d = binding.definitions.entries(); _c < _d.length; _c++) {
                    _e = _d[_c], index = _e[0], definition = _e[1];
                    definitionNode = (0, JavaScriptSemanticGraphConstruction_js_1.retainSemanticGraphNode)(context.state, context.file, {
                        kind: "expression",
                        roleKey: "definition:".concat(binding.bindingId, ":").concat(String(index)),
                        location: definition.location,
                        label: definition.kind,
                        functionNodeId: bindingNode.function_node_id,
                    });
                    (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
                        source: definitionNode,
                        target: bindingNode,
                        relation: "defines",
                        resolution: "resolved",
                    });
                }
                _l.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 1];
            case 5:
                _f = 0, _g = context.ir.references.entries();
                _l.label = 6;
            case 6:
                if (!(_f < _g.length)) return [3 /*break*/, 10];
                _h = _g[_f], index = _h[0], reference = _h[1];
                if (!(index % 64 === 0)) return [3 /*break*/, 8];
                return [4 /*yield*/];
            case 7:
                _l.sent();
                _l.label = 8;
            case 8:
                expression = (0, JavaScriptSemanticGraphConstruction_js_1.retainSemanticGraphNode)(context.state, context.file, {
                    kind: "expression",
                    roleKey: "reference:".concat(String(index), ":").concat(reference.role, ":").concat(reference.name),
                    location: reference.location,
                    label: reference.name,
                    functionNodeId: (_k = (_j = context.callableOwnerAt(reference.location)) === null || _j === void 0 ? void 0 : _j.node_id) !== null && _k !== void 0 ? _k : null,
                });
                binding = reference.bindingId === null
                    ? undefined
                    : context.bindingNodes.get(reference.bindingId);
                if (expression !== null)
                    context.referenceNodes.push(expression);
                if (binding === undefined || expression === null)
                    return [3 /*break*/, 9];
                if (reference.role === "read")
                    (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
                        source: binding,
                        target: expression,
                        relation: "reads",
                        resolution: "resolved",
                        evidence: (0, JavaScriptSemanticGraphEvidence_js_1.inferredSemanticEvidenceAt)(context.file, reference.location),
                    });
                else if (reference.role === "write")
                    (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
                        source: expression,
                        target: binding,
                        relation: "writes",
                        resolution: "resolved",
                    });
                _l.label = 9;
            case 9:
                _f++;
                return [3 /*break*/, 6];
            case 10: return [2 /*return*/];
        }
    });
}
var projectCalls = function (context) {
    var _a, _b, _c;
    for (var _i = 0, _d = context.ir.callSites; _i < _d.length; _i++) {
        var call = _d[_i];
        var callNode = context.callSiteNodes.get(call.callSiteId);
        if (callNode === undefined)
            continue;
        for (var _e = 0, _f = call.calleeCallableIds; _e < _f.length; _e++) {
            var callableId = _f[_e];
            var callable = context.callableNodes.get(callableId);
            (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
                source: callNode,
                target: callable,
                relation: "calls",
                resolution: call.resolution === "exact" ? "resolved" : "candidate",
            });
        }
        for (var _g = 0, _h = call.arguments; _g < _h.length; _g++) {
            var argument = _h[_g];
            var argumentNode = createArgumentNode(context, callNode, call.callSiteId, argument);
            if (argumentNode !== null)
                context.argumentNodes.set("".concat(call.callSiteId, "\0").concat(String(argument.index)), argumentNode);
            var references = context.referenceNodesWithin(argument.location);
            for (var _j = 0, references_1 = references; _j < references_1.length; _j++) {
                var reference = references_1[_j];
                (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
                    source: reference,
                    target: argumentNode,
                    relation: "aliases",
                    resolution: references.length === 1 &&
                        (0, javascriptStaticAnalysisHelpers_js_1.sourceRangesEqual)(reference.identity.source_range, argument.location)
                        ? "resolved"
                        : "candidate",
                });
            }
        }
    }
    for (var _k = 0, _l = context.ir.argumentFlows; _k < _l.length; _k++) {
        var flow = _l[_k];
        var argument = context.argumentNodes.get("".concat(flow.callSiteId, "\0").concat(String(flow.argumentIndex)));
        var parameter = context.bindingNodes.get(flow.parameterBindingId);
        (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
            source: argument,
            target: parameter,
            relation: "argument-to-parameter",
            resolution: (_a = context.callResolutions.get(flow.callSiteId)) !== null && _a !== void 0 ? _a : "candidate",
        });
    }
    for (var _m = 0, _o = context.ir.callReturnFlows; _m < _o.length; _m++) {
        var flow = _o[_m];
        (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
            source: context.returnSiteNodes.get(flow.returnSiteId),
            target: context.callSiteNodes.get(flow.callSiteId),
            relation: "returns-to-call",
            resolution: (_b = context.callResolutions.get(flow.callSiteId)) !== null && _b !== void 0 ? _b : "candidate",
        });
    }
    for (var _p = 0, _q = context.ir.callResultFlows; _p < _q.length; _p++) {
        var flow = _q[_p];
        (0, JavaScriptSemanticGraphConstruction_js_1.addSemanticGraphRelation)(context.state, {
            source: context.callSiteNodes.get(flow.callSiteId),
            target: context.bindingNodes.get(flow.bindingId),
            relation: "aliases",
            resolution: (_c = context.callResolutions.get(flow.callSiteId)) !== null && _c !== void 0 ? _c : "candidate",
        });
    }
    (0, JavaScriptSemanticGraphFlowProjection_js_1.projectSemanticReturnValues)(context);
};
var createArgumentNode = function (context, callNode, callSiteId, argument) {
    return (0, JavaScriptSemanticGraphConstruction_js_1.retainSemanticGraphNode)(context.state, context.file, {
        kind: "expression",
        roleKey: "argument:".concat(callSiteId, ":").concat(String(argument.index)),
        location: argument.location,
        label: argument.spread
            ? "spread argument"
            : "argument ".concat(String(argument.index)),
        functionNodeId: callNode.function_node_id,
    });
};
/** Per-file projection passes, run in this order with a yield between each. */
var FILE_PROJECTION_PASSES = [
    JavaScriptSemanticGraphValueProjection_js_1.projectSemanticValues,
    JavaScriptSemanticGraphObjectProjection_js_1.projectSemanticObjects,
    projectCalls,
    JavaScriptSemanticGraphFlowProjection_js_1.projectSemanticPromises,
    JavaScriptSemanticGraphAsyncProjection_js_1.projectSemanticEvents,
    JavaScriptSemanticGraphAsyncProjection_js_1.projectSemanticTimers,
    JavaScriptSemanticGraphChildProcessProjection_js_1.projectSemanticChildProcesses,
    JavaScriptSemanticGraphDataProjection_js_1.projectSemanticConfiguration,
    JavaScriptSemanticGraphDataProjection_js_1.projectSemanticRequests,
    JavaScriptSemanticGraphDataProjection_js_1.projectSemanticBoundaries,
    JavaScriptSemanticGraphResourceProjection_js_1.projectSemanticResources,
    JavaScriptSemanticGraphFlowProjection_js_1.projectSemanticClosureCaptures,
    JavaScriptSemanticGraphFlowProjection_js_1.projectSemanticFrontiers,
];
