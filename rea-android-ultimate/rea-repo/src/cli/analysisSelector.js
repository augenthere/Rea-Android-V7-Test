"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveCliAnalysisSelector = void 0;
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
/** Preserve a CLI selector supplied positionally or through its named option. */
var resolveCliAnalysisSelector = function (positional, named, option, operation) {
    if (positional !== undefined && named !== undefined && positional !== named)
        throw new analysisErrorCore_js_1.AnalysisInputError(operation, undefined, [
            {
                path: [option],
                reason: "invalid_value",
                message: "The positional selector and --".concat(option, " select different objects; supply one selector."),
            },
        ]);
    var selected = named !== null && named !== void 0 ? named : positional;
    if (selected === undefined)
        throw new analysisErrorCore_js_1.AnalysisInputError(operation, undefined, [
            {
                path: [option],
                reason: "missing_argument",
                message: "Supply a positional selector or --".concat(option, "=<value>. Use the named option for values beginning with a dash."),
                expected: "string",
            },
        ]);
    return selected;
};
exports.resolveCliAnalysisSelector = resolveCliAnalysisSelector;
