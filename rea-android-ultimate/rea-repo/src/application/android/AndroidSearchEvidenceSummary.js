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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.summarizeRetainedAndroidSearch = void 0;
var evidence_js_1 = require("../../domain/evidence.js");
var result_js_1 = require("../../domain/result.js");
/**
 * Complete class-inventory pages dominate raw-call provenance for focused
 * searches: one traversal embeds every examined class name regardless of the
 * match count. The summary keeps the pagination audit inline (totals, page
 * offsets and sizes, elided item counts) and links the retained record that
 * still carries the complete inventory.
 */
var elideInventoryText = function (text) {
    var page;
    try {
        page = JSON.parse(text);
    }
    catch (_a) {
        return undefined;
    }
    if (typeof page !== "object" ||
        page === null ||
        Array.isArray(page) ||
        !Array.isArray(page.items))
        return undefined;
    var items = page.items, audited = __rest(page, ["items"]);
    return JSON.stringify(__assign(__assign({}, audited), { items_omitted: items.length }));
};
/** Replace inventoried page bodies with their pagination audit. */
var summarizeInventoryCall = function (call) {
    if (typeof call !== "object" ||
        call === null ||
        Array.isArray(call) ||
        call.operation !== "list_classes")
        return call;
    var response = call.response;
    if (typeof response !== "object" ||
        response === null ||
        Array.isArray(response) ||
        !Array.isArray(response.content))
        return call;
    var elided = false;
    var content = response.content.map(function (entry) {
        if (typeof entry !== "object" ||
            entry === null ||
            Array.isArray(entry) ||
            typeof entry.text !== "string")
            return entry;
        var summarized = elideInventoryText(entry.text);
        if (summarized === undefined)
            return entry;
        elided = true;
        return __assign(__assign({}, entry), { text: summarized });
    });
    return elided
        ? __assign(__assign({}, call), { inventory_elided: true, response: __assign(__assign({}, response), { content: content }) }) : call;
};
/**
 * Retain the complete search Evidence — full raw provider calls included —
 * in the session record, then deliver a bounded summary Evidence inline.
 * Callers without a retaining session keep the complete inline delivery, so
 * complete CLI JSON output is unchanged. Coverage metadata stays truthful in
 * both copies: the examined inventory is never rewritten to matched-only.
 */
var summarizeRetainedAndroidSearch = function (evidence, recordEvidence) {
    if (recordEvidence === undefined)
        return (0, result_js_1.ok)(evidence);
    var recorded = recordEvidence(evidence);
    if (!recorded.ok)
        return recorded;
    var subject = evidence.subject;
    var raw = evidence.raw_result;
    var summarized = raw === null ||
        typeof raw !== "object" ||
        Array.isArray(raw) ||
        !Array.isArray(raw.calls)
        ? raw
        : __assign(__assign({}, raw), { complete_evidence_id: evidence.evidence_id, calls: raw.calls.map(summarizeInventoryCall) });
    return (0, result_js_1.ok)((0, evidence_js_1.createEvidence)(subject === null
        ? undefined
        : __assign({ path: subject.local_path, sha256: subject.digest.sha256, format: subject.format }, (subject.architecture === null
            ? {}
            : { architecture: subject.architecture })), evidence.provider, {
        operation: evidence.operation,
        parameters: evidence.parameters,
        result: evidence.normalized_result,
        rawResult: summarized,
        confidence: evidence.confidence,
        limitations: evidence.limitations,
        locations: evidence.locations,
        evidenceLinks: [evidence.evidence_id],
    }));
};
exports.summarizeRetainedAndroidSearch = summarizeRetainedAndroidSearch;
