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
exports.unknownMutationEvidence = void 0;
var evidence_js_1 = require("../../domain/evidence.js");
/** Provider identity for analyst-authored residual-unknown mutations. */
var UNKNOWN_REGISTRY_PROVIDER = {
    id: "rea-unknown-registry",
    name: "REA residual unknown registry",
    version: "1",
};
/** Create immutable evidence for one approved residual-unknown mutation. */
var unknownMutationEvidence = function (target, mutation) {
    return (0, evidence_js_1.createEvidence)(target, UNKNOWN_REGISTRY_PROVIDER, {
        predicateType: "rea.residual-unknown-mutation",
        operation: mutation.operation,
        parameters: __assign({}, mutation.input),
        result: mutation.operation === "record_unknown"
            ? {
                action: "record",
                question: mutation.input.question,
                required_authority: mutation.input.required_authority,
                required_confidence: mutation.input.required_confidence,
            }
            : { action: "update", status: mutation.input.status },
        confidence: "derived",
        authority: "analyst-inference",
        evidenceLinks: unknownEvidenceLinks(mutation.input),
        limitations: [
            "Registry mutation evidence records analyst intent, not proof of the answer.",
        ],
    });
};
exports.unknownMutationEvidence = unknownMutationEvidence;
/** Deduplicate evidence links carried by an unknown mutation. */
var unknownEvidenceLinks = function (input) { return __spreadArray([], new Set(__spreadArray(__spreadArray(__spreadArray([], input.supporting_evidence_ids, true), input.contradicting_evidence_ids, true), ("resolution" in input && input.resolution !== null
    ? input.resolution.evidence_ids
    : []), true)), true); };
