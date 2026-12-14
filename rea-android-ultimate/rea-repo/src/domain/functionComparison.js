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
exports.compareFunctions = void 0;
var comparisonSemantics_js_1 = require("./comparisonSemantics.js");
var unicodeCodePointOrder_js_1 = require("./unicodeCodePointOrder.js");
var functionDossierEvidence_js_1 = require("./functionDossierEvidence.js");
var functionComparisonNormalization_js_1 = require("./functionComparisonNormalization.js");
var functionComparisonSchemas_js_1 = require("./functionComparisonSchemas.js");
var functionComparisonResults_js_1 = require("./functionComparisonResults.js");
var functionComparisonDimensions_js_1 = require("./functionComparisonDimensions.js");
/** Compare two complete function Evidence records without fuzzy matching. */
var compareFunctions = function (leftInput, rightInput) {
    var left = (0, functionDossierEvidence_js_1.parseFunctionEvidence)(leftInput);
    var right = (0, functionDossierEvidence_js_1.parseFunctionEvidence)(rightInput);
    var links = [left.evidence.evidence_id, right.evidence.evidence_id];
    var providersDiffer = (0, comparisonSemantics_js_1.canonicalJson)(left.evidence.provider, "Function comparison") !==
        (0, comparisonSemantics_js_1.canonicalJson)(right.evidence.provider, "Function comparison");
    var dimensions = (0, functionComparisonDimensions_js_1.compareDimensions)(left, right, { links: links, providersDiffer: providersDiffer });
    var match = (0, functionComparisonNormalization_js_1.functionMatch)(left, right);
    var changes = dimensions.filter(function (_a) {
        var status = _a.status;
        return status !== "unchanged";
    });
    return functionComparisonSchemas_js_1.functionComparisonResultSchema.parse({
        status: (0, functionComparisonResults_js_1.overallStatus)(dimensions, match.status),
        function_match: match,
        left_subject_sha256: left.subject.digest.sha256,
        right_subject_sha256: right.subject.digest.sha256,
        summary: (0, functionComparisonResults_js_1.summarize)(dimensions),
        dimensions: dimensions,
        changes: changes,
        limitations: __spreadArray([], new Set(__spreadArray(__spreadArray(__spreadArray([], left.limitations.map(function (item) { return "Left: ".concat(item); }), true), right.limitations.map(function (item) { return "Right: ".concat(item); }), true), (providersDiffer
            ? [
                "Provider-specific pseudocode and assembly representations were not equated.",
            ]
            : []), true)), true).sort(function (a, b) { return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(a, b); }),
    });
};
exports.compareFunctions = compareFunctions;
