"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analysisSearchPredicate = exports.analysisSearchQuerySchema = void 0;
var zod_1 = require("zod");
var analysisSearchContract_js_1 = require("../contracts/analysisSearchContract.js");
var analysisErrorCore_js_1 = require("./analysisErrorCore.js");
/** Parsed `search_procedures`/`search_strings` query shared by providers that match in REA. */
exports.analysisSearchQuerySchema = zod_1.z.object(analysisSearchContract_js_1.analysisSearchInput);
/**
 * Match names the way the search contract describes: a literal substring by
 * default, or a Unicode regular expression, case-insensitive unless requested.
 * An invalid pattern is the caller's input error.
 */
var analysisSearchPredicate = function (query) {
    if (query.mode === "regex") {
        var regex_1;
        try {
            regex_1 = new RegExp(query.pattern, query.case_sensitive ? "u" : "iu");
        }
        catch (cause) {
            throw new analysisErrorCore_js_1.AnalysisInputError("search", { cause: cause });
        }
        return function (value) { return regex_1.test(value); };
    }
    var needle = query.case_sensitive
        ? query.pattern
        : query.pattern.toLowerCase();
    return function (value) {
        return (query.case_sensitive ? value : value.toLowerCase()).includes(needle);
    };
};
exports.analysisSearchPredicate = analysisSearchPredicate;
