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
exports.parseFunctionEvidence = void 0;
var evidence_js_1 = require("./evidence.js");
var unicodeCodePointOrder_js_1 = require("./unicodeCodePointOrder.js");
var hopperValues_js_1 = require("./hopperValues.js");
var functionCallCoverage_js_1 = require("./functionCallCoverage.js");
/** Parse one complete analyze_function Evidence record for comparison workflows. */
var parseFunctionEvidence = function (input) {
    var evidence = (0, evidence_js_1.parseEvidence)(input);
    if (evidence.operation !== "analyze_function")
        throw new TypeError("Function comparison requires analyze_function Evidence");
    if (evidence.subject === null)
        throw new TypeError("Function comparison requires artifact-bound Evidence");
    var dossier = hopperValues_js_1.functionDossierSchema.parse(evidence.normalized_result);
    var callCoverage = (0, functionCallCoverage_js_1.assessFunctionCallCoverage)(evidence.relationship_coverage, dossier);
    return {
        evidence: evidence,
        subject: evidence.subject,
        dossier: dossier,
        limitations: __spreadArray([], new Set(__spreadArray(__spreadArray([], evidence.limitations, true), dossier.limitations, true)), true).sort(function (left, right) { return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left, right); }),
        callCoverageBlockers: callCoverage.blockers,
        callCoverageDiagnostics: callCoverage.diagnostics,
    };
};
exports.parseFunctionEvidence = parseFunctionEvidence;
