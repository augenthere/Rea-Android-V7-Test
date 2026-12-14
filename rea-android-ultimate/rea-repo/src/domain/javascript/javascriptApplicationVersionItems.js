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
exports.classifyJavaScriptApplicationVersions = void 0;
var comparisonSemantics_js_1 = require("../comparisonSemantics.js");
var canonicalDigest_js_1 = require("../canonicalDigest.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
/** Classify matched, unmatched, and ambiguous nodes without inventing absence. */
var classifyJavaScriptApplicationVersions = function (matching, context) {
    var pairByLeft = new Map(matching.pairs.map(function (_a) {
        var left = _a.left, right = _a.right;
        return [
            left.node_id,
            "pair:".concat(left.node_id, ":").concat(right.node_id),
        ];
    }));
    var pairByRight = new Map(matching.pairs.map(function (_a) {
        var left = _a.left, right = _a.right;
        return [
            right.node_id,
            "pair:".concat(left.node_id, ":").concat(right.node_id),
        ];
    }));
    var fullContext = {
        leftGraph: context.leftGraph,
        rightGraph: context.rightGraph,
        leftEvidenceId: context.leftEvidenceId,
        rightEvidenceId: context.rightEvidenceId,
        leftNativeEvidenceByDigest: indexNativeEvidence(context.leftNativeEvidence),
        rightNativeEvidenceByDigest: indexNativeEvidence(context.rightNativeEvidence),
        pairByLeft: pairByLeft,
        pairByRight: pairByRight,
        leftRelationships: indexRelationships(context.leftGraph),
        rightRelationships: indexRelationships(context.rightGraph),
    };
    var leftItems = matching.unmatchedLeft.map(function (node) {
        var _a;
        var candidates = (_a = matching.candidatesForLeft.get(node.node_id)) !== null && _a !== void 0 ? _a : [];
        return unmatchedItem({
            left: node,
            candidateRightNodeIds: candidates,
        }, fullContext);
    });
    var rightItems = matching.unmatchedRight.map(function (node) {
        var _a;
        var candidates = (_a = matching.candidatesForRight.get(node.node_id)) !== null && _a !== void 0 ? _a : [];
        return unmatchedItem({
            right: node,
            candidateLeftNodeIds: candidates,
        }, fullContext);
    });
    return {
        items: __spreadArray(__spreadArray(__spreadArray([], matching.pairs.map(function (pair) { return matchedItem(pair, fullContext); }), true), leftItems, true), rightItems, true).sort(function (left, right) {
            return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.item_id, right.item_id);
        }),
    };
};
exports.classifyJavaScriptApplicationVersions = classifyJavaScriptApplicationVersions;
var matchedItem = function (pair, context) {
    var dimensions = changedDimensions(pair, context);
    var complete = graphsComplete(context);
    var observedChange = dimensions.some(function (dimension) {
        return ["content", "location", "properties"].includes(dimension);
    });
    var status = observedChange || (complete && dimensions.length > 0)
        ? "changed"
        : complete
            ? "unchanged"
            : "unknown";
    var finalDimensions = status === "unknown" && !dimensions.includes("coverage")
        ? __spreadArray(__spreadArray([], dimensions, true), ["coverage"], false) : dimensions;
    var semantic = {
        status: status,
        node_kind: pair.left.kind,
        left_node_id: pair.left.node_id,
        right_node_id: pair.right.node_id,
        match: matchedMatch(pair),
        dimensions: finalDimensions,
        evidence_links: itemEvidenceLinks(pair.left, pair.right, context),
        limitations: pairLimitations(pair, status),
    };
    return itemWithId(semantic);
};
var unmatchedItem = function (member, context) {
    return member.left === undefined
        ? rightOnlyItem(member.right, member.candidateLeftNodeIds, context)
        : leftOnlyItem(member.left, member.candidateRightNodeIds, context);
};
var leftOnlyItem = function (node, candidateNodeIds, context) {
    var firstCandidate = candidateNodeIds[0], remainingCandidates = candidateNodeIds.slice(1);
    var common = {
        node_kind: node.kind,
        evidence_links: itemEvidenceLinks(node, undefined, context),
    };
    if (firstCandidate !== undefined)
        return itemWithId(__assign(__assign({}, common), { status: "unknown", left_node_id: node.node_id, right_node_id: null, match: {
                status: "ambiguous",
                basis: "none",
                confidence: "unknown",
                candidate_left_node_ids: [],
                candidate_right_node_ids: __spreadArray([firstCandidate], remainingCandidates, true),
            }, dimensions: ["availability"], limitations: [AMBIGUOUS_MATCH_LIMITATION] }));
    var absenceObserved = (0, comparisonSemantics_js_1.absenceClaimable)(context.rightGraph.coverage);
    return itemWithId(__assign(__assign({}, common), { status: absenceObserved ? "removed" : "unknown", left_node_id: node.node_id, right_node_id: null, match: unmatchedMatch(), dimensions: absenceObserved
            ? ["availability"]
            : ["availability", "coverage"], limitations: absenceObserved ? [] : [INCOMPLETE_GRAPH_LIMITATION] }));
};
var rightOnlyItem = function (node, candidateNodeIds, context) {
    var firstCandidate = candidateNodeIds[0], remainingCandidates = candidateNodeIds.slice(1);
    var common = {
        node_kind: node.kind,
        evidence_links: itemEvidenceLinks(undefined, node, context),
    };
    if (firstCandidate !== undefined)
        return itemWithId(__assign(__assign({}, common), { status: "unknown", left_node_id: null, right_node_id: node.node_id, match: {
                status: "ambiguous",
                basis: "none",
                confidence: "unknown",
                candidate_left_node_ids: __spreadArray([firstCandidate], remainingCandidates, true),
                candidate_right_node_ids: [],
            }, dimensions: ["availability"], limitations: [AMBIGUOUS_MATCH_LIMITATION] }));
    var absenceObserved = (0, comparisonSemantics_js_1.absenceClaimable)(context.leftGraph.coverage);
    return itemWithId(__assign(__assign({}, common), { status: absenceObserved ? "added" : "unknown", left_node_id: null, right_node_id: node.node_id, match: unmatchedMatch(), dimensions: absenceObserved
            ? ["availability"]
            : ["availability", "coverage"], limitations: absenceObserved ? [] : [INCOMPLETE_GRAPH_LIMITATION] }));
};
var matchedMatch = function (pair) {
    var candidates = {
        candidate_left_node_ids: [],
        candidate_right_node_ids: [],
    };
    switch (pair.basis) {
        case "exact-node-identity":
        case "exact-content-digest":
        case "exact-module-source-digest":
            return __assign({ status: "matched", basis: pair.basis, confidence: "exact" }, candidates);
        case "source-map-identity":
            return __assign({ status: "matched", basis: pair.basis, confidence: "high" }, candidates);
        case "structural-fingerprint":
        case "semantic-key":
            return __assign({ status: "matched", basis: pair.basis, confidence: "medium" }, candidates);
    }
};
var unmatchedMatch = function () { return ({
    status: "unmatched",
    basis: "none",
    confidence: "unknown",
    candidate_left_node_ids: [],
    candidate_right_node_ids: [],
}); };
var AMBIGUOUS_MATCH_LIMITATION = "Multiple nodes share the same permitted match key; no cross-version pair was selected.";
var INCOMPLETE_GRAPH_LIMITATION = "The opposite graph is incomplete, so an unmatched node cannot be classified as added or removed.";
var changedDimensions = function (pair, context) {
    var dimensions = [];
    var leftContent = contentIdentity(pair.left);
    var rightContent = contentIdentity(pair.right);
    if (leftContent !== null &&
        rightContent !== null &&
        leftContent !== rightContent)
        dimensions.push("content");
    if ((0, comparisonSemantics_js_1.canonicalJson)(locations(pair.left)) !== (0, comparisonSemantics_js_1.canonicalJson)(locations(pair.right)))
        dimensions.push("location");
    if ((0, comparisonSemantics_js_1.canonicalJson)(properties(pair.left)) !==
        (0, comparisonSemantics_js_1.canonicalJson)(properties(pair.right)))
        dimensions.push("properties");
    if (relationshipSignature(pair.left, "left", context) !==
        relationshipSignature(pair.right, "right", context))
        dimensions.push("relationships");
    return dimensions;
};
var contentIdentity = function (node) {
    if (node.identity.strategy === "content-digest")
        return "content:".concat(node.identity.sha256);
    if (node.kind === "javascript-module")
        return stringProperty(node, "source_sha256");
    if (node.kind === "source-module" &&
        node.identity.strategy === "source-map-original")
        return node.identity.source_sha256;
    return null;
};
var locations = function (node) {
    return node.observations
        .map(function (_a) {
        var evidence = _a.evidence;
        return evidence.location.available ? evidence.location.value : evidence.location;
    })
        .sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)((0, comparisonSemantics_js_1.canonicalJson)(left), (0, comparisonSemantics_js_1.canonicalJson)(right));
    });
};
var properties = function (node) {
    return node.observations
        .map(function (_a) {
        var label = _a.label, values = _a.properties, source_map_reference = _a.source_map_reference;
        return ({
            label: label,
            properties: values,
            source_map_reference: source_map_reference,
        });
    })
        .sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)((0, comparisonSemantics_js_1.canonicalJson)(left), (0, comparisonSemantics_js_1.canonicalJson)(right));
    });
};
var indexRelationships = function (graph) {
    var adjacency = new Map();
    var add = function (nodeId, relationship) {
        var existing = adjacency.get(nodeId);
        if (existing === undefined)
            adjacency.set(nodeId, [relationship]);
        else
            existing.push(relationship);
    };
    for (var _i = 0, _a = graph.edges; _i < _a.length; _i++) {
        var edge = _a[_i];
        add(edge.source_node_id, {
            direction: "out",
            relation: edge.relation,
            neighborId: edge.target_node_id,
        });
        if (edge.target_node_id !== edge.source_node_id)
            add(edge.target_node_id, {
                direction: "in",
                relation: edge.relation,
                neighborId: edge.source_node_id,
            });
    }
    return {
        nodeById: new Map(graph.nodes.map(function (value) { return [value.node_id, value]; })),
        adjacency: adjacency,
    };
};
var relationshipSignature = function (node, side, context) {
    var _a;
    var _b = side === "left" ? context.leftRelationships : context.rightRelationships, nodeById = _b.nodeById, adjacency = _b.adjacency;
    var paired = side === "left" ? context.pairByLeft : context.pairByRight;
    var signatures = ((_a = adjacency.get(node.node_id)) !== null && _a !== void 0 ? _a : []).map(function (relationship) {
        return edgeSignature(__assign(__assign({}, relationship), { paired: paired, nodeById: nodeById }));
    });
    return (0, comparisonSemantics_js_1.canonicalJson)(signatures.sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints));
};
var edgeSignature = function (context) {
    var _a;
    var mapped = context.paired.get(context.neighborId);
    var neighbor = context.nodeById.get(context.neighborId);
    return "".concat(context.direction, "\0").concat(context.relation, "\0").concat(mapped !== null && mapped !== void 0 ? mapped : "unmatched:".concat((_a = neighbor === null || neighbor === void 0 ? void 0 : neighbor.kind) !== null && _a !== void 0 ? _a : "unknown"));
};
var itemEvidenceLinks = function (left, right, context) {
    return __spreadArray([], new Set(__spreadArray(__spreadArray([
        context.leftEvidenceId,
        context.rightEvidenceId
    ], nativeLinks(left, context.leftNativeEvidenceByDigest), true), nativeLinks(right, context.rightNativeEvidenceByDigest), true)), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
};
var nativeLinks = function (node, evidenceByDigest) {
    var _a;
    var identity = node === undefined ? null : contentIdentity(node);
    if (identity === null)
        return [];
    var digest = identity.replace(/^content:/u, "");
    return (_a = evidenceByDigest.get(digest)) !== null && _a !== void 0 ? _a : [];
};
var indexNativeEvidence = function (evidence) {
    var evidenceByDigest = new Map();
    for (var _i = 0, evidence_1 = evidence; _i < evidence_1.length; _i++) {
        var _a = evidence_1[_i], id = _a.evidence_id, subject = _a.subject;
        var digest = subject === null || subject === void 0 ? void 0 : subject.digest.sha256;
        if (digest === undefined)
            continue;
        var ids = evidenceByDigest.get(digest);
        if (ids === undefined)
            evidenceByDigest.set(digest, [id]);
        else
            ids.push(id);
    }
    return evidenceByDigest;
};
var pairLimitations = function (pair, status) { return __spreadArray(__spreadArray(__spreadArray(__spreadArray([], (pair.basis === "structural-fingerprint"
    ? [
        "Structural fingerprint equality is rename-resistant inference; it is not byte identity or proof of semantic equivalence.",
    ]
    : []), true), (pair.basis === "source-map-identity"
    ? [
        "Source-map original names identify a candidate source lineage; changed or unavailable source content remains explicit.",
    ]
    : []), true), (pair.basis === "semantic-key"
    ? [
        "Semantic-key pairing is a deterministic inference and is never promoted to exact identity.",
    ]
    : []), true), (status === "unknown"
    ? ["Incomplete graph coverage prevents a complete node-level conclusion."]
    : []), true); };
var itemWithId = function (semantic) { return (__assign(__assign({}, semantic), { item_id: "javc_item_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(semantic, "Application version item")) })); };
var stringProperty = function (node, key) {
    var _a;
    var values = __spreadArray([], new Set(node.observations
        .map(function (_a) {
        var values = _a.properties;
        return values[key];
    })
        .filter(function (value) { return typeof value === "string"; })), true);
    return values.length === 1 ? ((_a = values[0]) !== null && _a !== void 0 ? _a : null) : null;
};
var graphsComplete = function (context) {
    return (0, comparisonSemantics_js_1.absenceClaimable)(context.leftGraph.coverage) &&
        (0, comparisonSemantics_js_1.absenceClaimable)(context.rightGraph.coverage);
};
