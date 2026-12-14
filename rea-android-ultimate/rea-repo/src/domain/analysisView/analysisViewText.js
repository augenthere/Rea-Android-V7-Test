"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analysisTextPage = void 0;
var analysisViewErrors_js_1 = require("./analysisViewErrors.js");
var result_js_1 = require("../result.js");
var analysisViewCoverage_js_1 = require("./analysisViewCoverage.js");
var viewError = function (message) {
    return (0, analysisViewErrors_js_1.analysisViewInputError)([
        { path: ["view"], reason: "invalid_value", message: message },
    ]);
};
/** Slice text by UTF-16 code units without losing a partial Unicode character. */
var analysisTextPage = function (body, offset, limit, label) {
    if (label === void 0) { label = "Pseudocode"; }
    var start = Math.min(offset, body.length);
    var high = function (n) { return n >= 0xd800 && n <= 0xdbff; };
    var low = function (n) { return n >= 0xdc00 && n <= 0xdfff; };
    if (start > 0 &&
        start < body.length &&
        high(body.charCodeAt(start - 1)) &&
        low(body.charCodeAt(start)))
        return (0, result_js_1.err)(viewError("".concat(label, " offset splits a UTF-16 surrogate pair.")));
    var end = Math.min(start + limit, body.length);
    if (end > start &&
        end < body.length &&
        high(body.charCodeAt(end - 1)) &&
        low(body.charCodeAt(end)))
        end--;
    if (end === start && start < body.length)
        return (0, result_js_1.err)(viewError("Increase ".concat(label.toLowerCase(), " limit to include the next complete Unicode character.")));
    return (0, result_js_1.ok)({
        item: { text: body.slice(start, end), unit: "utf16-code-units" },
        coverage: (0, analysisViewCoverage_js_1.pageViewCoverage)(start, end - start, body.length),
    });
};
exports.analysisTextPage = analysisTextPage;
