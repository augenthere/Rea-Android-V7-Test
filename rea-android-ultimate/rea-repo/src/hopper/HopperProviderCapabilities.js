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
exports.CAPABILITIES = exports.HOPPER_OPERATIONS = exports.HOPPER_PROVIDER_IDENTITY = void 0;
var RegexMatcher_js_1 = require("../process/RegexMatcher.js");
/** Public identity committed by every Hopper-backed observation. */
exports.HOPPER_PROVIDER_IDENTITY = Object.freeze({
    id: "hopper",
    name: "Hopper Disassembler",
    version: null,
});
/** Analyst operations implemented by REA's private Hopper bridge. */
exports.HOPPER_OPERATIONS = Object.freeze([
    "address_name",
    "comment",
    "current_address",
    "current_procedure",
    "current_document",
    "goto_address",
    "inline_comment",
    "list_bookmarks",
    "list_documents",
    "list_names",
    "list_procedures",
    "list_segments",
    "list_strings",
    "next_address",
    "prev_address",
    "procedure_address",
    "procedure_assembly",
    "procedure_callees",
    "procedure_callers",
    "procedure_info",
    "read_function_instructions",
    "read_bytes",
    "address_to_file_offset",
    "procedure_references",
    "procedure_pseudo_code",
    "resolve_containing_procedure",
    "search_procedures",
    "search_strings",
    "set_address_name",
    "set_addresses_names",
    "set_bookmark",
    "set_comment",
    "set_inline_comment",
    "unset_bookmark",
    "xrefs",
    "analyze_function",
]);
var MUTATING_OPERATIONS = new Set([
    "set_address_name",
    "set_addresses_names",
    "set_bookmark",
    "set_comment",
    "set_inline_comment",
    "unset_bookmark",
]);
/** Source-owned capabilities without acquiring or probing a Hopper session. */
exports.CAPABILITIES = Object.freeze(__spreadArray(__spreadArray([], exports.HOPPER_OPERATIONS, true), ["search_bytes"], false).map(function (operation) {
    return Object.freeze(__assign(__assign({ provider: exports.HOPPER_PROVIDER_IDENTITY, operation: operation }, (operation === "search_bytes"
        ? {
            available: false,
            reason: "Masked byte search has not been verified for Hopper.",
        }
        : { available: true, reason: null })), { effects: Object.freeze({
            mutatesArtifact: MUTATING_OPERATIONS.has(operation),
            launchesProcess: true,
            mayShowUi: true,
            mayAccessNetwork: false,
            mayWriteFilesystem: MUTATING_OPERATIONS.has(operation),
            changesPermissions: false,
            requiresRoot: false,
        }), limitations: Object.freeze(__spreadArray(__spreadArray(__spreadArray([
            "Results depend on Hopper's completed static analysis."
        ], (operation === "address_to_file_offset"
            ? [
                "Original-file coordinates require source bytes matching the selected executable digest. A changed, unavailable, or database-only source retains native mapping facts in partial error evidence.",
            ]
            : []), true), (operation === "search_strings" || operation === "search_procedures"
            ? [
                "".concat(RegexMatcher_js_1.REGEX_MATCHING_LIMITATION, " Literal mode retains native casefold semantics."),
            ]
            : []), true), (operation === "list_strings" ||
            operation === "search_strings" ||
            operation === "analyze_function"
            ? [
                "String values cover native typed objects. Hopper may split long literals into adjacent unterminated fragments; string searches match each object independently.",
                "Undecodable typed objects retain native display text with an explicit decoding unknown; these values do not establish decoded source literals.",
                "Reported string encodings are inferred from typed bytes and native display; the original source's intended encoding is unknown.",
            ]
            : []), true)) }));
}));
