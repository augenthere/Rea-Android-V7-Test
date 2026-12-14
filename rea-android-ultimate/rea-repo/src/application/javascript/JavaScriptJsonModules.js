"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyzeJavaScriptJsonModule = void 0;
var unicodeCodePointOrder_js_1 = require("../../domain/unicodeCodePointOrder.js");
/** Parse one approved JSON module without evaluating JavaScript or resolving imports. */
var analyzeJavaScriptJsonModule = function (file) {
    if (!file.text.included)
        return {
            path: file.path,
            sha256: file.sha256,
            status: "unavailable",
            top_level_keys: [],
            omitted_top_level_keys: null,
            limitation: "JSON module text was unavailable: ".concat(file.text.reason, "."),
        };
    var value;
    try {
        value = JSON.parse(file.text.value);
    }
    catch (cause) {
        void cause;
        return {
            path: file.path,
            sha256: file.sha256,
            status: "invalid",
            top_level_keys: [],
            omitted_top_level_keys: 0,
            limitation: "JSON module is not valid JSON.",
        };
    }
    var keys = typeof value === "object" && value !== null && !Array.isArray(value)
        ? Object.keys(value).sort(unicodeCodePointOrder_js_1.compareUnicodeCodePoints)
        : [];
    var retained = keys;
    return {
        path: file.path,
        sha256: file.sha256,
        status: "included",
        top_level_keys: retained,
        omitted_top_level_keys: 0,
        limitation: null,
    };
};
exports.analyzeJavaScriptJsonModule = analyzeJavaScriptJsonModule;
