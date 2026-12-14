"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.canonicalJson = exports.absenceClaimable = void 0;
var canonicalize_1 = require("canonicalize");
/** Whether an inventory can support a claim that an item is absent. */
var absenceClaimable = function (coverage) {
    return coverage.status === "complete" &&
        coverage.truncated !== true &&
        (coverage.omitted_count === undefined || coverage.omitted_count === 0);
};
exports.absenceClaimable = absenceClaimable;
/** Canonical JSON used for deterministic tie breaking and stable digests. */
var canonicalJson = function (value, context) {
    if (context === void 0) { context = "Comparison"; }
    var encoded = (0, canonicalize_1.default)(value);
    if (encoded === undefined)
        throw new TypeError("".concat(context, " could not canonicalize data"));
    return encoded;
};
exports.canonicalJson = canonicalJson;
