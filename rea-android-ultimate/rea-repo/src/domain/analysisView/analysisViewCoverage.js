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
exports.boundedViewMessages = exports.ANALYSIS_VIEW_MESSAGE_BYTE_LIMIT = exports.pageViewCoverage = exports.completeWithinViewCoverage = void 0;
var canonicalOrdering_js_1 = require("../canonicalOrdering.js");
/** Coverage for a summary, facet, or single selected object. */
var completeWithinViewCoverage = function (examined, total) { return ({
    status: "complete-within-view",
    examined: examined,
    total: total,
    next_offset: null,
    exhausted: true,
}); };
exports.completeWithinViewCoverage = completeWithinViewCoverage;
/** Coverage for a stable page, including an offset past the collection. */
var pageViewCoverage = function (offset, examined, total) {
    var exhausted = offset >= total || offset + examined >= total;
    return {
        status: examined === 0 ? "empty" : "page",
        examined: examined,
        total: total,
        next_offset: exhausted ? null : offset + examined,
        exhausted: exhausted,
    };
};
exports.pageViewCoverage = pageViewCoverage;
/** Per-field repeated MCP message budget, independent of the selected page. */
exports.ANALYSIS_VIEW_MESSAGE_BYTE_LIMIT = 256 * 1024;
// A UTF-16 unit needs at most six JSON bytes, or twelve when that JSON is
// escaped into MCP text. Reserve both forms across three Evidence projections.
// This upper bound rejects giant messages without allocating their JSON copies.
var messageWireBytes = function (value) { return (value.length * 18 + 6) * 3; };
/** Deduplicate and bound messages by count and repeated serialized bytes. */
var boundedViewMessages = function (values, parentEvidenceId, field, required) {
    if (required === void 0) { required = []; }
    var priority = (0, canonicalOrdering_js_1.uniqueSorted)(required);
    var unique = (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray(__spreadArray([], priority, true), values, true));
    var notice = function (omitted) {
        return "".concat(String(omitted), " additional ").concat(field, " omitted from this view; consult source parent Evidence ").concat(parentEvidenceId, " for the complete list (the caller-supplied record, or its retaining session).");
    };
    var totalBytes = unique.reduce(function (total, value) { return total + messageWireBytes(value); }, 0);
    if (totalBytes <= exports.ANALYSIS_VIEW_MESSAGE_BYTE_LIMIT)
        return unique;
    // Reserve notice space only after proving the complete source set does not fit.
    var remaining = exports.ANALYSIS_VIEW_MESSAGE_BYTE_LIMIT - messageWireBytes(notice(unique.length));
    var retained = new Set();
    for (var _i = 0, _a = __spreadArray(__spreadArray([], priority, true), unique, true); _i < _a.length; _i++) {
        var value = _a[_i];
        if (retained.has(value))
            continue;
        var bytes = messageWireBytes(value);
        if (bytes > remaining)
            continue;
        retained.add(value);
        remaining -= bytes;
    }
    var omitted = unique.length - retained.size;
    return omitted === 0
        ? unique
        : __spreadArray(__spreadArray([], (0, canonicalOrdering_js_1.uniqueSorted)(__spreadArray([], retained, true)), true), [notice(omitted)], false);
};
exports.boundedViewMessages = boundedViewMessages;
