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
exports.contradictionDiagnostics = exports.uniqueObligationDiagnostics = exports.addObligationDiagnostic = exports.groupManifestContradictions = exports.groupManifestBindings = void 0;
var unicodeCodePointOrder_js_1 = require("../domain/unicodeCodePointOrder.js");
var groupManifestBindings = function (manifest) {
    var _a;
    var grouped = new Map();
    for (var _i = 0, _b = manifest.bindings; _i < _b.length; _i++) {
        var binding = _b[_i];
        grouped.set(binding.obligation_id, __spreadArray(__spreadArray([], ((_a = grouped.get(binding.obligation_id)) !== null && _a !== void 0 ? _a : []), true), [
            binding,
        ], false));
    }
    return grouped;
};
exports.groupManifestBindings = groupManifestBindings;
var groupManifestContradictions = function (manifest) {
    var _a;
    var grouped = new Map();
    for (var _i = 0, _b = manifest.contradictions; _i < _b.length; _i++) {
        var contradiction = _b[_i];
        grouped.set(contradiction.obligation_id, __spreadArray(__spreadArray([], ((_a = grouped.get(contradiction.obligation_id)) !== null && _a !== void 0 ? _a : []), true), contradiction.evidence_ids, true));
    }
    return grouped;
};
exports.groupManifestContradictions = groupManifestContradictions;
var addObligationDiagnostic = function (diagnostics, code, detail) {
    diagnostics.push({ code: code, detail: detail });
};
exports.addObligationDiagnostic = addObligationDiagnostic;
var uniqueObligationDiagnostics = function (diagnostics) {
    return __spreadArray([], new Map(diagnostics.map(function (diagnostic) { return [
        "".concat(diagnostic.code, ":").concat(diagnostic.detail),
        diagnostic,
    ]; })).values(), true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)("".concat(left.code, ":").concat(left.detail), "".concat(right.code, ":").concat(right.detail));
    });
};
exports.uniqueObligationDiagnostics = uniqueObligationDiagnostics;
var contradictionDiagnostics = function (obligationId, contradictions, evidenceById) {
    var _a;
    var evidenceIds = (_a = contradictions.get(obligationId)) !== null && _a !== void 0 ? _a : [];
    if (evidenceIds.length === 0)
        return [];
    var missing = evidenceIds.filter(function (evidenceId) { return !evidenceById.has(evidenceId); });
    return missing.length > 0
        ? [
            {
                code: "contradiction-evidence-missing",
                detail: "Contradiction references missing Evidence: ".concat(missing.join(", "), "."),
            },
        ]
        : [
            {
                code: "contradiction",
                detail: "Authenticated contradictory Evidence reopens this obligation.",
            },
        ];
};
exports.contradictionDiagnostics = contradictionDiagnostics;
