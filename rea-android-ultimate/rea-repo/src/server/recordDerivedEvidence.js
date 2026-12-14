"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.recordDerivedEvidence = void 0;
var result_js_1 = require("../domain/result.js");
/** Atomically record derived Evidence with an optional supported unknown. */
var recordDerivedEvidence = function (session, evidence, unknown) {
    if (unknown !== undefined) {
        var recorded_1 = session.recordEvidenceWithUnknown(evidence, unknown);
        return recorded_1.ok ? (0, result_js_1.ok)(evidence) : recorded_1;
    }
    var recorded = session.recordEvidence(evidence);
    return recorded.ok ? (0, result_js_1.ok)(evidence) : recorded;
};
exports.recordDerivedEvidence = recordDerivedEvidence;
