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
exports.reconcileRuntimeEntities = void 0;
var javascriptApplicationGraph_js_1 = require("./javascriptApplicationGraph.js");
var canonicalDigest_js_1 = require("../canonicalDigest.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var javascriptRuntimeStaticCandidates_js_1 = require("./javascriptRuntimeStaticCandidates.js");
/** Match runtime entities conservatively and emit only inferred observed_as edges. */
var reconcileRuntimeEntities = function (input) {
    var index = indexCandidates(input.candidates);
    var evaluated = input.entities.map(function (entity) {
        return reconcileEntity(entity, index, input.layers);
    });
    var retained = evaluated.sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.item.reconciliation_id, right.item.reconciliation_id);
    });
    return {
        items: retained.map(function (_a) {
            var item = _a.item;
            return item;
        }),
        edges: retained.flatMap(function (_a) {
            var edge = _a.edge;
            return (edge === null ? [] : [edge]);
        }),
        omittedItems: 0,
    };
};
exports.reconcileRuntimeEntities = reconcileRuntimeEntities;
var reconcileEntity = function (entity, index, layers) {
    if (entity.location.kind === "unresolved")
        return unresolved(entity, {
            status: "unknown",
            basis: "none",
            confidence: "unknown",
            reason: "runtime-location-unresolved",
            candidates: [],
        });
    var locations = candidatesWithLocation(entity, index, layers);
    if (entity.sourceSha256 !== null)
        return reconcileCapturedSource(entity, entity.sourceSha256, locations, index);
    var location = locations.at(0);
    if (locations.length === 1 && location !== undefined) {
        var located = location;
        return matched(entity, located.candidate, {
            basis: located.mapping.basis,
            confidence: "medium",
            reason: "unique-location-match",
        });
    }
    if (locations.length > 1)
        return unresolved(entity, {
            status: "ambiguous",
            basis: strongestLocationBasis(locations),
            confidence: "unknown",
            reason: "ambiguous-static-candidates",
            candidates: locations.map(function (_a) {
                var candidate = _a.candidate;
                return candidate;
            }),
        });
    var mapped = layers.some(function (layer) { return (0, javascriptRuntimeStaticCandidates_js_1.mappedRuntimePaths)(layer, entity).length > 0; });
    return unresolved(entity, {
        status: mapped ? "unmatched" : "unknown",
        basis: "none",
        confidence: "unknown",
        reason: mapped
            ? "no-static-content-match"
            : "no-authorized-location-mapping",
        candidates: [],
    });
};
var reconcileCapturedSource = function (entity, sourceSha256, locations, index) {
    var _a, _b, _c;
    // A known mapped candidate owns the comparison. Unrelated equal bytes cannot
    // repair a disagreement or establish the content of a candidate without a digest.
    var content = locations.length > 0
        ? locations
            .map(function (_a) {
            var candidate = _a.candidate;
            return candidate;
        })
            .filter(function (_a) {
            var digests = _a.digests;
            return digests.some(function (_a) {
                var sha256 = _a.sha256;
                return sha256 === sourceSha256;
            });
        })
        : ((_a = index.byCategoryDigest.get(categoryDigestKey(entity.staticKind, sourceSha256))) !== null && _a !== void 0 ? _a : []);
    var candidate = content.at(0);
    if (content.length === 1 && candidate !== undefined)
        return matched(entity, candidate, {
            basis: locations.length > 0
                ? "content-and-location"
                : ((_c = (_b = candidate.digests.find(function (_a) {
                    var sha256 = _a.sha256;
                    return sha256 === sourceSha256;
                })) === null || _b === void 0 ? void 0 : _b.basis) !== null && _c !== void 0 ? _c : "content-sha256"),
            confidence: "high",
            reason: locations.length > 0
                ? "content-and-location-match"
                : "unique-content-match",
        });
    if (content.length > 1)
        return unresolved(entity, {
            status: "ambiguous",
            basis: locations.length > 0 ? "content-and-location" : "none",
            confidence: "unknown",
            reason: "ambiguous-static-candidates",
            candidates: content,
        });
    if (locations.length > 0) {
        var digestUnavailable = locations.some(function (_a) {
            var digests = _a.candidate.digests;
            return digests.length === 0;
        });
        return unresolved(entity, {
            status: digestUnavailable ? "unknown" : "unmatched",
            basis: strongestLocationBasis(locations),
            confidence: digestUnavailable ? "unknown" : "high",
            reason: digestUnavailable
                ? "static-or-runtime-coverage-incomplete"
                : "captured-content-disagrees-with-static-location",
            candidates: locations.map(function (_a) {
                var located = _a.candidate;
                return located;
            }),
        });
    }
    return unresolved(entity, {
        status: "unmatched",
        basis: "none",
        confidence: "high",
        reason: "no-static-content-match",
        candidates: [],
    });
};
var candidatesWithLocation = function (entity, index, layers) {
    var _a, _b;
    var located = new Map();
    for (var _i = 0, layers_1 = layers; _i < layers_1.length; _i++) {
        var layer = layers_1[_i];
        var _loop_1 = function (mapping) {
            for (var _e = 0, _f = __spreadArray(__spreadArray([], ((_a = index.byLayerCategoryPath.get(layerCategoryPathKey(layer.layerId, entity.staticKind, mapping.path))) !== null && _a !== void 0 ? _a : []), true), (mapping.fileStyle === null || mapping.nativeRelativePath === null
                ? []
                : ((_b = index.byNativeDeclarationPath.get("".concat(mapping.fileStyle, "\0").concat(layerCategoryPathKey(layer.layerId, entity.staticKind, mapping.nativeRelativePath)))) !== null && _b !== void 0 ? _b : [])
                    .filter(function (_a) {
                    var sourcePath = _a.sourcePath;
                    return mapping.artifactPrefix === "" ||
                        (sourcePath !== null &&
                            sourcePath.startsWith("".concat(mapping.artifactPrefix, "/")));
                })
                    .map(function (_a) {
                    var candidate = _a.candidate;
                    return candidate;
                })), true); _e < _f.length; _e++) {
                var candidate = _f[_e];
                var key = candidateKey(candidate);
                if (!located.has(key))
                    located.set(key, { candidate: candidate, mapping: mapping });
            }
        };
        for (var _c = 0, _d = (0, javascriptRuntimeStaticCandidates_js_1.mappedRuntimePaths)(layer, entity); _c < _d.length; _c++) {
            var mapping = _d[_c];
            _loop_1(mapping);
        }
    }
    return __spreadArray([], located.values(), true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(candidateKey(left.candidate), candidateKey(right.candidate));
    });
};
var indexCandidates = function (candidates) {
    var byCategoryDigest = new Map();
    var byLayerCategoryPath = new Map();
    var byNativeDeclarationPath = new Map();
    for (var _i = 0, candidates_1 = candidates; _i < candidates_1.length; _i++) {
        var candidate = candidates_1[_i];
        for (var _a = 0, _b = candidate.digests; _a < _b.length; _a++) {
            var sha256 = _b[_a].sha256;
            appendIndex(byCategoryDigest, categoryDigestKey(candidate.category, sha256), candidate);
        }
        for (var _c = 0, _d = candidate.paths; _c < _d.length; _c++) {
            var path = _d[_c];
            appendIndex(byLayerCategoryPath, layerCategoryPathKey(candidate.layer.layerId, candidate.category, path), candidate);
        }
        for (var _e = 0, _f = ["posix", "windows"]; _e < _f.length; _e++) {
            var style = _f[_e];
            for (var _g = 0, _h = candidate.nativeDeclarationPaths[style]; _g < _h.length; _g++) {
                var _j = _h[_g], path = _j.path, sourcePath = _j.sourcePath;
                appendIndex(byNativeDeclarationPath, "".concat(style, "\0").concat(layerCategoryPathKey(candidate.layer.layerId, candidate.category, path)), { candidate: candidate, sourcePath: sourcePath });
            }
        }
    }
    return { byCategoryDigest: byCategoryDigest, byLayerCategoryPath: byLayerCategoryPath, byNativeDeclarationPath: byNativeDeclarationPath };
};
var appendIndex = function (index, key, candidate) {
    var values = index.get(key);
    if (values === undefined)
        index.set(key, [candidate]);
    else
        values.push(candidate);
};
var categoryDigestKey = function (category, digest) {
    return "".concat(category, "\0").concat(digest);
};
var layerCategoryPathKey = function (layerId, category, path) { return "".concat(layerId, "\0").concat(category, "\0").concat(path); };
var matched = function (entity, candidate, input) {
    var item = createItem(entity, {
        layer: candidate.layer,
        staticNodeId: candidate.node.node_id,
        status: "matched",
        basis: input.basis,
        confidence: input.confidence,
        reason: input.reason,
        candidates: [candidate],
    });
    return {
        item: item,
        edge: (0, javascriptApplicationGraph_js_1.createJavaScriptApplicationEdge)({
            source_node_id: candidate.node.node_id,
            target_node_id: entity.node.node_id,
            relation: "observed_as",
            properties: {
                reconciliation_id: item.reconciliation_id,
                basis: input.basis,
                static_layer_id: candidate.layer.layerId,
            },
            evidence: reconciliationEvidence(entity, candidate.layer, input.basis, input.confidence),
        }),
    };
};
var unresolved = function (entity, input) { return ({
    item: createItem(entity, {
        layer: null,
        staticNodeId: null,
        status: input.status,
        basis: input.basis,
        confidence: input.confidence,
        reason: input.reason,
        candidates: input.candidates,
    }),
    edge: null,
}); };
var createItem = function (entity, input) {
    var candidateReferences = uniqueCandidateReferences(input.candidates);
    var staticMatch = input.status === "matched"
        ? {
            static_layer_id: input.layer.layerId,
            static_node_id: input.staticNodeId,
            status: input.status,
        }
        : {
            static_layer_id: null,
            static_node_id: null,
            status: input.status,
        };
    var semantic = __assign(__assign({ entity_kind: entity.kind, runtime_evidence_id: entity.capture.evidence.evidence_id, runtime_node_id: entity.node.node_id }, staticMatch), { basis: input.basis, confidence: input.confidence, reason: input.reason, candidate_static_count: candidateReferences.count, candidate_static_nodes: candidateReferences.items });
    return __assign({ reconciliation_id: "jrr_item_".concat((0, canonicalDigest_js_1.digestCanonicalValue)(semantic, "Runtime reconciliation")) }, semantic);
};
var reconciliationEvidence = function (entity, layer, basis, confidence) {
    var observation = entity.node.observations.at(0);
    if (observation === undefined)
        throw new TypeError("Runtime reconciliation entity has no observation");
    return {
        authority: "cross-layer-reconciliation",
        state: "inferred",
        confidence: confidence === "medium" ? "medium" : "high",
        artifact: entity.sourceSha256 === null
            ? {
                available: false,
                reason: "not-observed",
                detail: "Runtime source bytes were not captured for this mapping.",
            }
            : {
                available: true,
                artifact_id: "art_".concat(entity.sourceSha256),
                sha256: entity.sourceSha256,
            },
        location: observation.evidence.location,
        extractor: {
            name: "rea-javascript-runtime-reconciliation",
            version: "1",
            operation: "reconcile_javascript_runtime",
            executable_sha256: null,
        },
        coverage: layer.graph.coverage.status === "complete" &&
            entity.capture.scriptsCompleteWithinScope
            ? { status: "complete", truncated: false, omitted_count: 0, limits: [] }
            : {
                status: "partial",
                truncated: false,
                omitted_count: null,
                limits: [],
            },
        limitations: [
            basis === "content-sha256" ||
                basis === "module-source-sha256" ||
                basis === "content-and-location"
                ? "Equal content digests establish byte identity, not execution causality."
                : "Location correspondence is inferred from an artifact root or caller-declared mapping.",
            "Passive script parsing or target presence does not prove feature execution.",
        ],
        evidence_ids: [
            layer.evidence.evidence_id,
            entity.capture.evidence.evidence_id,
        ].sort(),
    };
};
var strongestLocationBasis = function (values) {
    var bases = new Set(values.map(function (_a) {
        var mapping = _a.mapping;
        return mapping.basis;
    }));
    if (bases.has("artifact-path"))
        return "artifact-path";
    if (bases.has("operator-file-mapping"))
        return "operator-file-mapping";
    return "operator-url-mapping";
};
var candidateKey = function (candidate) {
    return "".concat(candidate.layer.layerId, ":").concat(candidate.node.node_id);
};
var uniqueCandidateReferences = function (candidates) {
    var seen = new Set();
    var count = 0;
    var items = [];
    for (var _i = 0, candidates_2 = candidates; _i < candidates_2.length; _i++) {
        var _a = candidates_2[_i], layer = _a.layer, node = _a.node;
        var key = "".concat(layer.layerId, ":").concat(node.node_id);
        if (seen.has(key))
            continue;
        seen.add(key);
        count += 1;
        items.push({
            static_layer_id: layer.layerId,
            static_node_id: node.node_id,
        });
    }
    return { count: count, items: items };
};
