"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseDemangledSymbols = void 0;
var swiftSymbolClassification_js_1 = require("../../domain/swiftSymbolClassification.js");
/**
 * swift-demangle removes one underscore from a name starting with `__` before
 * demangling, and prefixes `$` to an argument starting with S, s or e. A name
 * it cannot decode is printed in that adjusted spelling.
 */
var linkageName = function (input) {
    return input.startsWith("__") ? input.slice(1) : input;
};
var undecodedSpelling = function (input) {
    return /^[Sse]/u.test(input) ? "$".concat(input) : linkageName(input);
};
/**
 * Preserve input ordering while parsing `swift-demangle --compact` lines.
 * The demangler ends each record with LF, so a carriage return belongs to the
 * symbol text.
 */
var parseDemangledSymbols = function (inputs, output) {
    if (inputs.length === 0) {
        if (output === "" || output === "\n")
            return [];
        throw new TypeError("swift-demangle emitted output for an empty input");
    }
    var lines = output.replace(/\n$/u, "").split("\n");
    if (lines.length !== inputs.length)
        throw new TypeError("swift-demangle output count does not match input");
    return inputs.map(function (input, index) {
        var value = lines[index];
        if (value === undefined)
            throw new TypeError("swift-demangle omitted an output line");
        var decoded = value !== input && value !== undecodedSpelling(input);
        return {
            input: input,
            // Status describes decoding; retain the producer's exact spelling even
            // when it adjusted an identifier that it could not decode.
            output: value,
            status: decoded
                ? "demangled"
                : (0, swiftSymbolClassification_js_1.isSwiftMangledSymbolName)(linkageName(input))
                    ? "invalid"
                    : "unchanged",
        };
    });
};
exports.parseDemangledSymbols = parseDemangledSymbols;
