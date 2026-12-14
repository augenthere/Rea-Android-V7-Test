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
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolvePairedEvidenceRequest = exports.resolveApplicationEvidenceRequest = exports.resolveEvidenceInput = void 0;
var evidenceErrors_js_1 = require("../domain/evidenceErrors.js");
var result_js_1 = require("../domain/result.js");
/** Resolve an exact reference without selecting a target or running analysis. */
var resolveEvidenceInput = function (input, lookup) {
    if (!("kind" in input))
        return (0, result_js_1.ok)(input);
    var record = lookup === null || lookup === void 0 ? void 0 : lookup(input.evidence_id);
    if (record === undefined)
        return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceReferenceError(input.evidence_id, "missing", "Evidence retained in this session", null));
    if (record.evidence_id !== input.evidence_id)
        return (0, result_js_1.err)(new evidenceErrors_js_1.EvidenceReferenceError(input.evidence_id, "identity_mismatch", input.evidence_id, record.evidence_id));
    return (0, result_js_1.ok)(record);
};
exports.resolveEvidenceInput = resolveEvidenceInput;
/** Resolve an application's Evidence before its existing semantic validation. */
var resolveApplicationEvidenceRequest = function (input, lookup) {
    var application = (0, exports.resolveEvidenceInput)(input.application, lookup);
    if (!application.ok)
        return application;
    return (0, result_js_1.ok)(__assign(__assign({}, input), { application: application.value }));
};
exports.resolveApplicationEvidenceRequest = resolveApplicationEvidenceRequest;
/** Resolve explicitly paired Evidence without guessing another session's record. */
var resolvePairedEvidenceRequest = function (input, lookup) {
    var left = (0, exports.resolveEvidenceInput)(input.left, lookup);
    if (!left.ok)
        return left;
    var right = (0, exports.resolveEvidenceInput)(input.right, lookup);
    if (!right.ok)
        return right;
    return (0, result_js_1.ok)(__assign(__assign({}, input), { left: left.value, right: right.value }));
};
exports.resolvePairedEvidenceRequest = resolvePairedEvidenceRequest;
