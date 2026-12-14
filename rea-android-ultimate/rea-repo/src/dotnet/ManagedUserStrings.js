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
exports.parseUserStrings = void 0;
var ManagedDecodeBudget_js_1 = require("./ManagedDecodeBudget.js");
var ManagedMetadataHeaps_js_1 = require("./ManagedMetadataHeaps.js");
var ManagedReaderFailure_js_1 = require("./ManagedReaderFailure.js");
/**
 * The literals with their own coverage, which never enters member coverage.
 * Issues are unique by construction, so they are not deduplicated: each
 * distinct token yields one failure or per-offset conformance issues, and a
 * missing stream is one issue.
 */
var inventory = function (literals, issues, scanned) { return ({
    state: issues.length === 0 && scanned ? "complete" : "partial",
    literals: literals,
    issues: issues,
}); };
/** Bookkeeping per distinct ldstr token: its set entry and its sorted slot. */
var USER_STRING_TOKEN_BYTES = 128;
/** Decode each distinct #US literal an inspected method loads, in token order. */
var parseUserStrings = function (bytes, layout, parsed) {
    var _a;
    var methods = parsed.methods;
    var budget = (0, ManagedDecodeBudget_js_1.managedDecodeBudget)(layout);
    var scanned = parsed.unscannedMethods === 0 &&
        ((_a = parsed.unreadableSelectedTypes) !== null && _a !== void 0 ? _a : 0) === 0;
    var userStrings = [];
    var issues = [];
    var tokens = new Set();
    try {
        // Only ldstr loads a literal; a malformed ldtoken can carry a 0x70 token.
        for (var _i = 0, methods_1 = methods; _i < methods_1.length; _i++) {
            var method = methods_1[_i];
            for (var _b = 0, _c = method.body.anchors; _b < _c.length; _b++) {
                var _d = _c[_b], opcode = _d.opcode, operand = _d.operand;
                if (opcode === "ldstr" && operand !== null && !tokens.has(operand)) {
                    budget.admitTransient(USER_STRING_TOKEN_BYTES, null);
                    tokens.add(operand);
                }
            }
        }
        // Tokens are fixed-width lowercase hex, so string order is token order.
        var references = [];
        for (var _e = 0, _f = __spreadArray([], tokens, true).sort(); _e < _f.length; _e++) {
            var token = _f[_e];
            if (token.startsWith("0x70"))
                references.push(token);
            // An operand from another table names no #US item, with or without
            // the stream.
            else
                issues.push((0, ManagedDecodeBudget_js_1.admitManagedProjection)({
                    code: "invalid-heap-index",
                    scope: "metadata.#US:".concat(token),
                    offset: null,
                    detail: "ldstr operand does not name an item inside #US",
                }, budget));
        }
        if (references.length > 0 && layout.userStrings === null) {
            // A missing stream is one fact about the metadata, not one per token.
            issues.push((0, ManagedDecodeBudget_js_1.admitManagedProjection)({
                code: "missing-stream",
                scope: "metadata.#US",
                offset: null,
                detail: "".concat(String(references.length), " distinct ldstr operand(s) reference #US, but the metadata has no #US stream"),
            }, budget));
            return inventory(userStrings, issues, scanned);
        }
        var _loop_1 = function (token) {
            var failures = [];
            (0, ManagedReaderFailure_js_1.readManagedValue)(function () {
                var _a = (0, ManagedMetadataHeaps_js_1.readMetadataUserString)(bytes, layout, token), offset = _a.offset, value = _a.value, observed = _a.issues;
                for (var _i = 0, observed_1 = observed; _i < observed_1.length; _i++) {
                    var issue = observed_1[_i];
                    failures.push(issue);
                }
                userStrings.push((0, ManagedDecodeBudget_js_1.admitManagedProjection)({ token: token, offset: offset, value: value }, budget));
            }, failures);
            for (var _h = 0, failures_1 = failures; _h < failures_1.length; _h++) {
                var failure = failures_1[_h];
                issues.push((0, ManagedDecodeBudget_js_1.admitManagedProjection)(failure, budget));
            }
        };
        for (var _g = 0, references_1 = references; _g < references_1.length; _g++) {
            var token = references_1[_g];
            _loop_1(token);
        }
        return inventory(userStrings, issues, scanned);
    }
    finally {
        budget.releaseTransient();
    }
};
exports.parseUserStrings = parseUserStrings;
