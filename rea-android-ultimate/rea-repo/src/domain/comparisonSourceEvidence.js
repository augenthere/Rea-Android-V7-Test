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
exports.assertComparisonFindingLinks = exports.comparisonSourceEvidenceIds = exports.comparisonSourceEvidenceSides = void 0;
var zod_1 = require("zod");
var canonicalOrdering_js_1 = require("./canonicalOrdering.js");
var digests_js_1 = require("./digests.js");
var evidenceIdSchema = (0, digests_js_1.prefixedDigestSchema)("ev");
var sideParametersSchema = zod_1.z.object({
    left_evidence_id: evidenceIdSchema.optional(),
    right_evidence_id: evidenceIdSchema.optional(),
    left_evidence_ids: zod_1.z.array(evidenceIdSchema).min(1).optional(),
    right_evidence_ids: zod_1.z.array(evidenceIdSchema).min(1).optional(),
});
/** Resolve each selected side and validate aliases and duplicates within that role. */
var comparisonSourceEvidenceSides = function (evidence) {
    var parameters = sideParametersSchema.parse(evidence.parameters);
    if ((parameters.left_evidence_id === undefined) !==
        (parameters.right_evidence_id === undefined) ||
        (parameters.left_evidence_ids === undefined) !==
            (parameters.right_evidence_ids === undefined))
        throw new TypeError("Comparison Evidence source representation omitted one side");
    var side = function (single, multiple) {
        if (single !== undefined &&
            multiple !== undefined &&
            (multiple.length !== 1 || multiple[0] !== single))
            throw new TypeError("Comparison Evidence source representations disagree");
        var selected = single === undefined ? (multiple !== null && multiple !== void 0 ? multiple : []) : [single];
        if (selected.length === 0)
            throw new TypeError("Comparison Evidence omitted its source parameters");
        if (new Set(selected).size !== selected.length)
            throw new TypeError("Comparison Evidence repeats a source within one side");
        return selected;
    };
    return {
        left: side(parameters.left_evidence_id, parameters.left_evidence_ids),
        right: side(parameters.right_evidence_id, parameters.right_evidence_ids),
    };
};
exports.comparisonSourceEvidenceSides = comparisonSourceEvidenceSides;
/** Resolve the source closure without counting observations shared by both roles twice. */
var comparisonSourceEvidenceIds = function (evidence) {
    var sides = (0, exports.comparisonSourceEvidenceSides)(evidence);
    return (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray([], sides.left, true), sides.right, true));
};
exports.comparisonSourceEvidenceIds = comparisonSourceEvidenceIds;
/** Preserve the source closure when consuming nested comparison findings. */
var assertComparisonFindingLinks = function (evidence, nestedLinks) {
    var closure = new Set(evidence.evidence_links);
    if (nestedLinks.some(function (id) { return !closure.has(id); }))
        throw new TypeError("Comparison finding cites Evidence outside its top-level closure");
};
exports.assertComparisonFindingLinks = assertComparisonFindingLinks;
