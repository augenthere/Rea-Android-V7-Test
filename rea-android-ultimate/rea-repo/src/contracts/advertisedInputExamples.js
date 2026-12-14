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
exports.advertisedInputExamples = void 0;
var evidence_js_1 = require("../domain/evidence.js");
/** The Evidence identifier of a complete Evidence record, or undefined. */
var evidenceRecordId = function (value) {
    return typeof value.evidence_id === "string" &&
        Object.hasOwn(value, "normalized_result") &&
        evidence_js_1.evidenceSchema.safeParse(value).success
        ? value.evidence_id
        : undefined;
};
/** Replace each embedded complete Evidence record with its exact retained reference. */
var referenceEmbeddedEvidence = function (value) {
    if (Array.isArray(value)) {
        var items = value.map(referenceEmbeddedEvidence);
        return {
            value: items.map(function (item) { return item.value; }),
            embedsEvidence: items.some(function (item) { return item.embedsEvidence; }),
        };
    }
    if (value === null || typeof value !== "object")
        return { value: value, embedsEvidence: false };
    var evidenceId = evidenceRecordId(value);
    if (evidenceId !== undefined)
        return {
            value: { kind: "retained-evidence", evidence_id: evidenceId },
            embedsEvidence: true,
        };
    var entries = Object.entries(value).map(function (_a) {
        var key = _a[0], child = _a[1];
        return [key, referenceEmbeddedEvidence(child)];
    });
    return {
        value: Object.fromEntries(entries.map(function (_a) {
            var key = _a[0], child = _a[1];
            return [key, child.value];
        })),
        embedsEvidence: entries.some(function (_a) {
            var child = _a[1];
            return child.embedsEvidence;
        }),
    };
};
/**
 * Examples advertised in a tool's input schema. Embedded complete Evidence is
 * shown as its exact same-session retained reference when the canonical input
 * schema accepts that form; an example that can only carry inline Evidence
 * stays in the canonical contract and its executable tests but leaves the
 * advertisement. Every advertised example is a distinct valid canonical input.
 */
var advertisedInputExamples = function (contract) {
    var advertised = new Map();
    for (var _i = 0, _a = contract.examples; _i < _a.length; _i++) {
        var input = _a[_i].input;
        var projection = referenceEmbeddedEvidence(input);
        if (projection.embedsEvidence &&
            !contract.inputSchema.safeParse(projection.value).success)
            continue;
        advertised.set(JSON.stringify(projection.value), projection.value);
    }
    return __spreadArray([], advertised.values(), true);
};
exports.advertisedInputExamples = advertisedInputExamples;
