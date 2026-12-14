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
exports.obligationLedgerEvidenceLinks = void 0;
var reconstructionObligationLedgerIntegrity_js_1 = require("../domain/reconstructionObligationLedgerIntegrity.js");
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
var obligationLedgerEvidenceLinks = function (obligations, manifest) {
    return __spreadArray([], new Set(__spreadArray(__spreadArray(__spreadArray([], (0, reconstructionObligationLedgerIntegrity_js_1.reconstructionObligationEvidenceIds)(obligations), true), manifest.bindings.flatMap(function (binding) { return __spreadArray(__spreadArray(__spreadArray([], binding.original_cases.map(function (_a) {
        var id = _a.evidence_id;
        return id;
    }), true), binding.fixtures.flatMap(function (_a) {
        var ids = _a.evidence_ids;
        return ids;
    }), true), (binding.verifier === null
        ? []
        : [binding.verifier.result_evidence_id]), true); }), true), manifest.contradictions.flatMap(function (_a) {
        var ids = _a.evidence_ids;
        return ids;
    }), true)), true).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints);
};
exports.obligationLedgerEvidenceLinks = obligationLedgerEvidenceLinks;
