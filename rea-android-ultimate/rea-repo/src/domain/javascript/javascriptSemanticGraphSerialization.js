"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.serializeJavaScriptSemanticGraph = exports.parseJavaScriptSemanticGraph = void 0;
var canonicalize_1 = require("canonicalize");
var javascriptSemanticGraph_js_1 = require("./javascriptSemanticGraph.js");
var canonicalJson = function (value) {
    var encoded = (0, canonicalize_1.default)(value);
    if (encoded === undefined)
        throw new TypeError("JavaScript semantic graph could not canonicalize data");
    return encoded;
};
/** Parse a stored semantic graph and reject stale IDs. */
var parseJavaScriptSemanticGraph = function (input) { return javascriptSemanticGraph_js_1.javaScriptSemanticGraphSchema.parse(input); };
exports.parseJavaScriptSemanticGraph = parseJavaScriptSemanticGraph;
/** Serialize a verified semantic graph as canonical JSON. */
var serializeJavaScriptSemanticGraph = function (input) {
    return canonicalJson((0, exports.parseJavaScriptSemanticGraph)(input));
};
exports.serializeJavaScriptSemanticGraph = serializeJavaScriptSemanticGraph;
