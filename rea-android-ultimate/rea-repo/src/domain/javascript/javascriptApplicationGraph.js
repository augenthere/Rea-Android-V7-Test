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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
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
exports.serializeJavaScriptApplicationGraph = exports.computeJavaScriptApplicationGraphSha256 = exports.parseJavaScriptApplicationGraph = exports.isValidatedImmutableJavaScriptApplicationGraph = exports.sealTransferredJavaScriptApplicationGraphSteps = exports.createImmutableJavaScriptApplicationGraphSteps = exports.createJavaScriptApplicationGraph = exports.createJavaScriptApplicationEdge = exports.createJavaScriptApplicationNode = exports.javascriptApplicationGraphSchema = void 0;
var zod_1 = require("zod");
var zodCollectionSteps_js_1 = require("../zodCollectionSteps.js");
var canonicalJsonDigestSteps_js_1 = require("../canonicalJsonDigestSteps.js");
var comparisonSemantics_js_1 = require("../comparisonSemantics.js");
var canonicalDigest_js_1 = require("../canonicalDigest.js");
var canonicalOrdering_js_1 = require("../canonicalOrdering.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var immutableJson_js_1 = require("../immutableJson.js");
var javascriptApplicationGraphSchemas_js_1 = require("./javascriptApplicationGraphSchemas.js");
var OBSERVATION_IDENTIFIER_STRATEGY = {
    strategy: "semantic-content-sha256",
    stability: "observation-exact",
};
var EDGE_IDENTIFIER_STRATEGY = {
    strategy: "semantic-content-sha256",
    stability: "relationship-exact",
};
var limitKey = function (limit) { return (0, comparisonSemantics_js_1.canonicalJson)(limit, "JavaScript Application Graph"); };
var normalizeLimits = function (limits) {
    return __spreadArray([], new Map(limits.map(function (limit) { return [limitKey(limit), limit]; })).values(), true).sort(function (left, right) { return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(limitKey(left), limitKey(right)); });
};
var normalizeEvidence = function (evidence) { return (__assign(__assign({}, evidence), { coverage: __assign(__assign({}, evidence.coverage), { limits: normalizeLimits(evidence.coverage.limits) }), limitations: (0, canonicalOrdering_js_1.uniqueSorted)(evidence.limitations), evidence_ids: (0, canonicalOrdering_js_1.uniqueSorted)(evidence.evidence_ids) })); };
var normalizeIdentity = function (identity) {
    return identity.strategy === "structural-fingerprint"
        ? __assign(__assign({}, identity), { basis: (0, canonicalOrdering_js_1.uniqueSorted)(identity.basis) }) : identity;
};
var nodeSemantic = function (node) { return ({
    kind: node.kind,
    identity: node.identity,
}); };
var nodeId = function (node) {
    return "jag_node_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(nodeSemantic(node), "JavaScript Application Graph"));
};
var observationSemantic = function (nodeIdentifier, observation) { return (__assign({ node_id: nodeIdentifier }, observation)); };
var observationId = function (nodeIdentifier, observation) {
    return "jag_observation_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(observationSemantic(nodeIdentifier, observation)));
};
var edgeId = function (edge) {
    return "jag_edge_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(edge, "JavaScript Application Graph"));
};
var sortedUniqueIssue = function (values, path, label, context) {
    var _a, _b;
    for (var index = 1; index < values.length; index += 1) {
        if ((0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)((_a = values[index - 1]) !== null && _a !== void 0 ? _a : "", (_b = values[index]) !== null && _b !== void 0 ? _b : "") < 0)
            continue;
        context.addIssue({
            code: "custom",
            message: "".concat(label, " must be sorted and unique by Unicode code point"),
            path: __spreadArray(__spreadArray([], path, true), [index], false),
        });
        return;
    }
};
var checkEvidenceNormalization = function (evidence, path, context) {
    sortedUniqueIssue(evidence.limitations, __spreadArray(__spreadArray([], path, true), ["limitations"], false), "Evidence limitations", context);
    sortedUniqueIssue(evidence.evidence_ids, __spreadArray(__spreadArray([], path, true), ["evidence_ids"], false), "Evidence identifiers", context);
    sortedUniqueIssue(evidence.coverage.limits.map(limitKey), __spreadArray(__spreadArray([], path, true), ["coverage", "limits"], false), "Evidence limits", context);
    var runtimeLocation = evidence.location.available && evidence.location.value.kind === "runtime";
    var staticAuthority = [
        "artifact-bytes",
        "ast-static-analysis",
        "static-relationship-inference",
        "native-analysis-provider",
    ].includes(evidence.authority);
    if (runtimeLocation && staticAuthority)
        context.addIssue({
            code: "custom",
            message: "Static and native authorities cannot claim a runtime location",
            path: __spreadArray(__spreadArray([], path, true), ["location"], false),
        });
};
var sourceMapObservationMatchesIdentity = function (identity, observation) {
    var evidence = observation.evidence, reference = observation.source_map_reference;
    var sourceDigests = [
        observation.properties.content_sha256,
        // Older graph producers used `source_sha256` for the same source-map fact.
        observation.properties.source_sha256,
    ];
    var hasKnownSourceDigest = identity.source_sha256 !== null;
    var sourceDigestMatches = sourceDigests.every(function (digest) {
        return digest === undefined ||
            digest === null ||
            digest === identity.source_sha256;
    }) &&
        (!hasKnownSourceDigest || sourceDigests.includes(identity.source_sha256));
    var contentAvailabilityMatches = (observation.properties.content_available !== true ||
        hasKnownSourceDigest) &&
        (observation.properties.content_available !== false ||
            !hasKnownSourceDigest);
    return (sourceDigestMatches &&
        contentAvailabilityMatches &&
        reference !== null &&
        evidence.state === "observed" &&
        evidence.artifact.available &&
        evidence.artifact.sha256 === identity.source_map_sha256 &&
        reference.source_name === identity.original_source &&
        reference.source_root === identity.source_root &&
        evidence.location.available &&
        evidence.location.value.kind === "artifact-path" &&
        reference.map_path === evidence.location.value.path);
};
var observationMatchesIdentity = function (node, observation) {
    var identity = node.identity;
    var evidence = observation.evidence;
    if (identity.strategy === "content-digest")
        return (evidence.state === "observed" &&
            evidence.artifact.available &&
            evidence.artifact.sha256 === identity.sha256);
    if (identity.strategy === "source-map-original")
        return sourceMapObservationMatchesIdentity(identity, observation);
    if (identity.strategy === "canonical-path")
        return (evidence.artifact.available &&
            evidence.artifact.sha256 === identity.artifact_sha256 &&
            evidence.location.available &&
            evidence.location.value.kind === "artifact-path" &&
            evidence.location.value.path === identity.path);
    if (identity.strategy === "artifact-local-key")
        return (evidence.artifact.available &&
            evidence.artifact.sha256 === identity.artifact_sha256);
    if (identity.strategy === "runtime-instance") {
        if (!["passive-cdp-runtime", "controlled-replay"].includes(evidence.authority) ||
            !evidence.location.available ||
            evidence.location.value.kind !== "runtime")
            return false;
        var location_1 = evidence.location.value;
        return (location_1.capture_sha256 === identity.capture_sha256 &&
            [location_1.target_key, location_1.frame_key, location_1.script_key].includes(identity.runtime_key));
    }
    if (identity.strategy === "structural-fingerprint")
        return evidence.state === "inferred";
    return evidence.state === "observed";
};
var checkNode = function (node, index, context) {
    if (node.node_id !== nodeId(node))
        context.addIssue({
            code: "custom",
            message: "Node identifier does not match its kind and identity",
            path: ["nodes", index, "node_id"],
        });
    if (node.identity.strategy === "structural-fingerprint" &&
        (0, comparisonSemantics_js_1.canonicalJson)(node.identity.basis, "JavaScript Application Graph") !==
            (0, comparisonSemantics_js_1.canonicalJson)((0, canonicalOrdering_js_1.uniqueSorted)(node.identity.basis), "JavaScript Application Graph"))
        context.addIssue({
            code: "custom",
            message: "Structural fingerprint basis must be sorted and unique",
            path: ["nodes", index, "identity", "basis"],
        });
    sortedUniqueIssue(node.observations.map(function (_a) {
        var id = _a.observation_id;
        return id;
    }), ["nodes", index, "observations"], "Node observations", context);
    for (var _i = 0, _a = node.observations.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], observationIndex = _b[0], observation = _b[1];
        var identifier = observation.observation_id, semantic = __rest(observation, ["observation_id"]);
        if (identifier !== observationId(node.node_id, semantic))
            context.addIssue({
                code: "custom",
                message: "Observation identifier does not match its semantic content",
                path: [
                    "nodes",
                    index,
                    "observations",
                    observationIndex,
                    "observation_id",
                ],
            });
        if (node.identity.strategy === "source-map-original" &&
            !observationMatchesIdentity(node, observation))
            context.addIssue({
                code: "custom",
                message: "Source-map observation must retain its exact declaration and map location",
                path: [
                    "nodes",
                    index,
                    "observations",
                    observationIndex,
                    "source_map_reference",
                ],
            });
        checkEvidenceNormalization(observation.evidence, ["nodes", index, "observations", observationIndex, "evidence"], context);
    }
    if (!node.observations.some(function (observation) {
        return observationMatchesIdentity(node, observation);
    }))
        context.addIssue({
            code: "custom",
            message: "Node identity is not supported by a compatible observation",
            path: ["nodes", index, "identity"],
        });
};
var checkGraphContent = function (graph, context) {
    var steps = checkGraphContentSteps(graph, context);
    while (steps.next().done !== true)
        ;
};
function checkGraphContentSteps(graph, context) {
    var nodesById, _i, _a, root, _b, _c, _d, index, node, _e, _f, _g, index, edge, identifier, semantic;
    var _h, _j;
    return __generator(this, function (_k) {
        switch (_k.label) {
            case 0:
                sortedUniqueIssue(graph.root_node_ids, ["root_node_ids"], "Root nodes", context);
                sortedUniqueIssue(graph.nodes.map(function (_a) {
                    var id = _a.node_id;
                    return id;
                }), ["nodes"], "Nodes", context);
                sortedUniqueIssue(graph.edges.map(function (_a) {
                    var id = _a.edge_id;
                    return id;
                }), ["edges"], "Edges", context);
                sortedUniqueIssue(graph.limitations, ["limitations"], "Graph limitations", context);
                sortedUniqueIssue(graph.coverage.limits.map(limitKey), ["coverage", "limits"], "Graph limits", context);
                if (graph.coverage.status !== "complete" && graph.limitations.length === 0)
                    context.addIssue({
                        code: "custom",
                        message: "Non-complete graph coverage requires an explicit limitation",
                        path: ["limitations"],
                    });
                nodesById = new Map(graph.nodes.map(function (node) { return [node.node_id, node]; }));
                for (_i = 0, _a = graph.root_node_ids; _i < _a.length; _i++) {
                    root = _a[_i];
                    if (!nodesById.has(root))
                        context.addIssue({
                            code: "custom",
                            message: "Root identifier must name a graph node",
                            path: ["root_node_ids"],
                        });
                }
                _b = 0, _c = graph.nodes.entries();
                _k.label = 1;
            case 1:
                if (!(_b < _c.length)) return [3 /*break*/, 5];
                _d = _c[_b], index = _d[0], node = _d[1];
                if (!(index % 64 === 0)) return [3 /*break*/, 3];
                return [4 /*yield*/];
            case 2:
                _k.sent();
                _k.label = 3;
            case 3:
                checkNode(node, index, context);
                _k.label = 4;
            case 4:
                _b++;
                return [3 /*break*/, 1];
            case 5:
                _e = 0, _f = graph.edges.entries();
                _k.label = 6;
            case 6:
                if (!(_e < _f.length)) return [3 /*break*/, 10];
                _g = _f[_e], index = _g[0], edge = _g[1];
                if (!(index % 64 === 0)) return [3 /*break*/, 8];
                return [4 /*yield*/];
            case 7:
                _k.sent();
                _k.label = 8;
            case 8:
                identifier = edge.edge_id, semantic = __rest(edge, ["edge_id"]);
                if (identifier !== edgeId(semantic))
                    context.addIssue({
                        code: "custom",
                        message: "Edge identifier does not match its semantic content",
                        path: ["edges", index, "edge_id"],
                    });
                if (!nodesById.has(edge.source_node_id) ||
                    !nodesById.has(edge.target_node_id))
                    context.addIssue({
                        code: "custom",
                        message: "Edge endpoints must name graph nodes",
                        path: ["edges", index],
                    });
                if (edge.source_node_id === edge.target_node_id)
                    context.addIssue({
                        code: "custom",
                        message: "Application graph edges cannot be self-referential",
                        path: ["edges", index],
                    });
                if (edge.relation === "changed_from" &&
                    ((_h = nodesById.get(edge.source_node_id)) === null || _h === void 0 ? void 0 : _h.kind) !==
                        ((_j = nodesById.get(edge.target_node_id)) === null || _j === void 0 ? void 0 : _j.kind))
                    context.addIssue({
                        code: "custom",
                        message: "changed_from endpoints must have the same node kind",
                        path: ["edges", index, "relation"],
                    });
                checkEvidenceNormalization(edge.evidence, ["edges", index, "evidence"], context);
                _k.label = 9;
            case 9:
                _e++;
                return [3 /*break*/, 6];
            case 10: return [2 /*return*/];
        }
    });
}
var checkGraphInvariants = function (graph, context) {
    checkGraphContent(graph, context);
    var identifier = graph.graph_id, semantic = __rest(graph, ["graph_id"]);
    if (identifier !==
        "jag_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(semantic, "JavaScript Application Graph")))
        context.addIssue({
            code: "custom",
            message: "Graph identifier does not match its semantic content",
            path: ["graph_id"],
        });
};
/** Strict JavaScript Application Graph with verified commitments. */
exports.javascriptApplicationGraphSchema = javascriptApplicationGraphSchemas_js_1.javascriptApplicationGraphRecordSchema.superRefine(checkGraphInvariants);
var javascriptApplicationGraphContentSchema = javascriptApplicationGraphSchemas_js_1.javascriptApplicationGraphInputSchema.superRefine(checkGraphContent);
/** Build one normalized application entity and derive all semantic IDs. */
var createJavaScriptApplicationNode = function (input) {
    var parsed = javascriptApplicationGraphSchemas_js_1.applicationNodeInputSchema.parse(input);
    // These properties are newly parsed and exclusively owned. Authenticate
    // them before the observation/node schemas and final graph validate again.
    for (var _i = 0, _a = parsed.observations; _i < _a.length; _i++) {
        var observation = _a[_i];
        (0, immutableJson_js_1.freezeJsonSnapshot)(observation.properties);
    }
    var identity = normalizeIdentity(parsed.identity);
    var identifier = nodeId({ kind: parsed.kind, identity: identity });
    var observations = parsed.observations
        .map(function (observation) {
        var semantic = __assign(__assign({}, observation), { evidence: normalizeEvidence(observation.evidence), identifier_strategy: OBSERVATION_IDENTIFIER_STRATEGY });
        return javascriptApplicationGraphSchemas_js_1.applicationNodeObservationSchema.parse(__assign(__assign({}, semantic), { observation_id: observationId(identifier, semantic) }));
    })
        .sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.observation_id, right.observation_id);
    });
    return javascriptApplicationGraphSchemas_js_1.applicationNodeSchema.parse({
        node_id: identifier,
        kind: parsed.kind,
        identity: identity,
        observations: observations,
    });
};
exports.createJavaScriptApplicationNode = createJavaScriptApplicationNode;
/** Build one normalized directed relationship and derive its semantic ID. */
var createJavaScriptApplicationEdge = function (input) {
    var parsed = javascriptApplicationGraphSchemas_js_1.applicationEdgeInputSchema.parse(input);
    (0, immutableJson_js_1.freezeJsonSnapshot)(parsed.properties);
    var semantic = __assign(__assign({}, parsed), { evidence: normalizeEvidence(parsed.evidence), identifier_strategy: EDGE_IDENTIFIER_STRATEGY });
    return javascriptApplicationGraphSchemas_js_1.applicationEdgeSchema.parse(__assign(__assign({}, semantic), { edge_id: edgeId(semantic) }));
};
exports.createJavaScriptApplicationEdge = createJavaScriptApplicationEdge;
/** Normalize a complete graph and derive its top-level semantic ID. */
var createJavaScriptApplicationGraph = function (input) {
    var semantic = normalizeGraphInput(javascriptApplicationGraphSchemas_js_1.javascriptApplicationGraphInputSchema.parse(input));
    var content = javascriptApplicationGraphContentSchema.parse(semantic);
    return __assign(__assign({}, content), { graph_id: "jag_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(content, "JavaScript Application Graph")) });
};
exports.createJavaScriptApplicationGraph = createJavaScriptApplicationGraph;
var normalizeGraphInput = function (parsed) { return (__assign(__assign({}, parsed), { root_node_ids: (0, canonicalOrdering_js_1.uniqueSorted)(parsed.root_node_ids), nodes: __spreadArray([], parsed.nodes, true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.node_id, right.node_id);
    }), edges: __spreadArray([], parsed.edges, true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.edge_id, right.edge_id);
    }), coverage: __assign(__assign({}, parsed.coverage), { limits: normalizeLimits(parsed.coverage.limits) }), limitations: (0, canonicalOrdering_js_1.uniqueSorted)(parsed.limitations) })); };
var validatedImmutableApplicationGraphs = new WeakSet();
/** Clone and validate synchronously, then return steps to seal the owned graph. */
var createImmutableJavaScriptApplicationGraphSteps = function (input) {
    return sealValidatedApplicationGraphSteps((0, exports.createJavaScriptApplicationGraph)(input));
};
exports.createImmutableJavaScriptApplicationGraphSteps = createImmutableJavaScriptApplicationGraphSteps;
var applicationGraphShape = javascriptApplicationGraphSchemas_js_1.javascriptApplicationGraphInputSchema.shape;
var applicationGraphContainerSchema = javascriptApplicationGraphSchemas_js_1.javascriptApplicationGraphInputSchema.extend({
    nodes: (0, zodCollectionSteps_js_1.arrayContainerSchema)(applicationGraphShape.nodes),
    edges: (0, zodCollectionSteps_js_1.arrayContainerSchema)(applicationGraphShape.edges),
});
/**
 * Seal a graph whose input the caller transfers: the caller neither retains nor
 * mutates any part of it afterwards. Only the graph's own fields are validated
 * synchronously; nodes and edges are validated, checked, hashed and frozen in
 * steps, because doing so at once held the event loop for large applications.
 */
var sealTransferredJavaScriptApplicationGraphSteps = function (input) {
    return parseAndSealApplicationGraphSteps(applicationGraphContainerSchema.parse(input));
};
exports.sealTransferredJavaScriptApplicationGraphSteps = sealTransferredJavaScriptApplicationGraphSteps;
function parseAndSealApplicationGraphSteps(container) {
    var issues, parsed, _a, _b, content, invalid, _c, _d, _e, _f;
    return __generator(this, function (_g) {
        switch (_g.label) {
            case 0:
                issues = [];
                _a = [__assign({}, container)];
                _b = {};
                return [5 /*yield**/, __values((0, zodCollectionSteps_js_1.parseElementSteps)(applicationGraphShape.nodes.element, container.nodes, ["nodes"], issues))];
            case 1:
                _b.nodes = _g.sent();
                return [5 /*yield**/, __values((0, zodCollectionSteps_js_1.parseElementSteps)(applicationGraphShape.edges.element, container.edges, ["edges"], issues))];
            case 2:
                parsed = __assign.apply(void 0, _a.concat([(_b.edges = _g.sent(), _b)]));
                if (issues.length > 0)
                    throw new zod_1.z.ZodError(issues);
                content = normalizeGraphInput(parsed);
                invalid = false;
                return [5 /*yield**/, __values(checkGraphContentSteps(content, {
                        addIssue: function () {
                            invalid = true;
                        },
                    }))];
            case 3:
                _g.sent();
                // An invalid owned graph is a construction defect; report it with the exact
                // issues the content schema produces.
                if (invalid) {
                    javascriptApplicationGraphContentSchema.parse(content);
                    throw new TypeError("Application graph checks disagree with its schema");
                }
                _c = sealValidatedApplicationGraphSteps;
                _d = [__assign({}, content)];
                _e = {};
                _f = "jag_".concat;
                return [5 /*yield**/, __values((0, canonicalJsonDigestSteps_js_1.canonicalJsonDigestSteps)(content))];
            case 4: return [5 /*yield**/, __values(_c.apply(void 0, [__assign.apply(void 0, _d.concat([(_e.graph_id = _f.apply("jag_", [_g.sent()]), _e)]))]))];
            case 5: return [2 /*return*/, _g.sent()];
        }
    });
}
function sealValidatedApplicationGraphSteps(graph) {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [5 /*yield**/, __values((0, immutableJson_js_1.freezeOwnedJsonSnapshotSteps)(graph))];
            case 1:
                _a.sent();
                validatedImmutableApplicationGraphs.add(graph);
                return [2 /*return*/, graph];
        }
    });
}
/** Recognize the exact completely sealed graph produced by the owned factory. */
var isValidatedImmutableJavaScriptApplicationGraph = function (value) {
    return typeof value === "object" &&
        value !== null &&
        validatedImmutableApplicationGraphs.has(value);
};
exports.isValidatedImmutableJavaScriptApplicationGraph = isValidatedImmutableJavaScriptApplicationGraph;
/** Parse a stored graph and reject stale IDs. */
var parseJavaScriptApplicationGraph = function (input) { return exports.javascriptApplicationGraphSchema.parse(input); };
exports.parseJavaScriptApplicationGraph = parseJavaScriptApplicationGraph;
/** Compute the byte-stable SHA-256 commitment of a verified graph. */
var computeJavaScriptApplicationGraphSha256 = function (input) {
    return (0, canonicalDigest_js_1.digestCanonicalValue)((0, exports.parseJavaScriptApplicationGraph)(input), "JavaScript Application Graph");
};
exports.computeJavaScriptApplicationGraphSha256 = computeJavaScriptApplicationGraphSha256;
/** Serialize a verified graph as RFC 8785 canonical JSON. */
var serializeJavaScriptApplicationGraph = function (input) {
    return (0, comparisonSemantics_js_1.canonicalJson)((0, exports.parseJavaScriptApplicationGraph)(input), "JavaScript Application Graph");
};
exports.serializeJavaScriptApplicationGraph = serializeJavaScriptApplicationGraph;
