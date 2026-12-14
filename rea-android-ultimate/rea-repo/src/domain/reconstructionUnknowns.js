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
exports.reconstructionProbes = exports.reconstructionClaimUnknowns = exports.reconstructionUnknownHeads = void 0;
var canonicalOrdering_js_1 = require("./canonicalOrdering.js");
var unicodeCodePointOrder_js_1 = require("./unicodeCodePointOrder.js");
/** Select the latest revision of each residual unknown. */
var reconstructionUnknownHeads = function (revisions) {
    var heads = new Map();
    for (var _i = 0, revisions_1 = revisions; _i < revisions_1.length; _i++) {
        var item = revisions_1[_i];
        var current = heads.get(item.unknown_id);
        if (current === undefined || current.revision < item.revision)
            heads.set(item.unknown_id, item);
    }
    return heads;
};
exports.reconstructionUnknownHeads = reconstructionUnknownHeads;
/** Find active unknowns that affect a comparison or one of its sources. */
var reconstructionClaimUnknowns = function (heads, comparisonId, sourceIds, dimension) {
    var appliesToClaim = function (item) {
        var scope = item.comparison_conclusion_scope;
        return (scope === undefined ||
            (scope.comparison_evidence_id === comparisonId &&
                (dimension === undefined ||
                    scope.dimensions.some(function (scopedDimension) { return scopedDimension === dimension; }))));
    };
    var evidenceIds = new Set(__spreadArray([comparisonId], sourceIds, true));
    var relevantIds = new Set(__spreadArray([], heads.values(), true).filter(function (item) {
        return item.status !== "resolved" &&
            appliesToClaim(item) &&
            __spreadArray(__spreadArray([], item.supporting_evidence_ids, true), item.contradicting_evidence_ids, true).some(function (id) { return evidenceIds.has(id); });
    })
        .map(function (_a) {
        var id = _a.unknown_id;
        return id;
    }));
    var pending = __spreadArray([], relevantIds, true);
    while (pending.length > 0) {
        var currentId = pending.pop();
        if (currentId === undefined)
            continue;
        var current = heads.get(currentId);
        if (current === undefined)
            continue;
        for (var _i = 0, _a = current.relationships; _i < _a.length; _i++) {
            var relationship = _a[_i];
            if (relationship.type === "related-to")
                continue;
            var dependency = heads.get(relationship.unknown_id);
            if (dependency === undefined ||
                dependency.status === "resolved" ||
                relevantIds.has(dependency.unknown_id))
                continue;
            relevantIds.add(dependency.unknown_id);
            pending.push(dependency.unknown_id);
        }
    }
    return __spreadArray([], relevantIds, true).flatMap(function (id) {
        var unknown = heads.get(id);
        return unknown === undefined ? [] : [unknown];
    })
        .sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.unknown_id, right.unknown_id);
    });
};
exports.reconstructionClaimUnknowns = reconstructionClaimUnknowns;
/** Aggregate deterministic probes for unresolved claims. */
var reconstructionProbes = function (results, heads) {
    var _a;
    var output = new Map();
    for (var _i = 0, _b = results.filter(function (_a) {
        var status = _a.status;
        return status === "unknown";
    }); _i < _b.length; _i++) {
        var result = _b[_i];
        var unknowns = result.unknown_ids.flatMap(function (id) {
            var item = heads.get(id);
            return item === undefined ? [] : [item];
        });
        var probes = unknowns.flatMap(function (_a) {
            var items = _a.recommended_probes;
            return items;
        });
        var candidates = probes.length > 0 ? probes : [defaultProbe(result.kind)];
        for (var _c = 0, candidates_1 = candidates; _c < candidates_1.length; _c++) {
            var probe = candidates_1[_c];
            var key = (0, unicodeCodePointOrder_js_1.compositeKey)([probe.operation, probe.rationale]);
            var current = (_a = output.get(key)) !== null && _a !== void 0 ? _a : __assign(__assign({}, probe), { claim_ids: [], unknown_ids: [] });
            current.claim_ids = (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray([], current.claim_ids, true), [result.claim_id], false));
            current.unknown_ids = (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray([], current.unknown_ids, true), result.unknown_ids, true));
            output.set(key, current);
        }
    }
    var sorted = __spreadArray([], output.values(), true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)((0, unicodeCodePointOrder_js_1.compositeKey)([left.operation, left.rationale]), (0, unicodeCodePointOrder_js_1.compositeKey)([right.operation, right.rationale]));
    });
    return sorted;
};
exports.reconstructionProbes = reconstructionProbes;
var defaultProbe = function (kind) {
    return kind === "behavioral"
        ? {
            operation: "capture_process_scenario",
            rationale: "Repeat both scenarios under one controlled environment.",
        }
        : kind === "structural-function"
            ? {
                operation: "analyze_function",
                rationale: "Capture complete function dossiers under equal limits.",
            }
            : {
                operation: "inspect_artifact",
                rationale: "Capture complete artifact inventories under equal limits.",
            };
};
