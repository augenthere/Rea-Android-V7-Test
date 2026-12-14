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
Object.defineProperty(exports, "__esModule", { value: true });
exports.FUNCTION_WORKFLOW_TOOL_CONTRACTS = void 0;
var jsonValue_js_1 = require("../domain/jsonValue.js");
var enhancedInputs_js_1 = require("./enhancedInputs.js");
var toolContractExamples_js_1 = require("./toolContractExamples.js");
var toolEffects_js_1 = require("./toolEffects.js");
var toolOutputSchemaGroups_js_1 = require("./toolOutputSchemaGroups.js");
var toolOutputSchemaPrimitives_js_1 = require("./toolOutputSchemaPrimitives.js");
var functionWorkflow = function (name, description) {
    var _a;
    var inputSchema = enhancedInputs_js_1.enhancedInputSchemas[name];
    var outputSchema = (0, toolOutputSchemaPrimitives_js_1.requireOutputSchema)(toolOutputSchemaGroups_js_1.enhancedOutputSchemas, name);
    return __assign(__assign({ name: name }, (0, toolEffects_js_1.toolContractMetadata)(name)), { description: description, kind: "enhanced", inputSchema: inputSchema, outputSchema: outputSchema, examples: [
            {
                title: "Example ".concat(name.replaceAll("_", " "), " request"),
                input: jsonValue_js_1.jsonObjectSchema.parse(inputSchema.parse((_a = toolContractExamples_js_1.TOOL_EXAMPLE_OVERRIDES[name]) !== null && _a !== void 0 ? _a : {})),
            },
        ] });
};
/** Function dossier and native API reconstruction workflow contracts. */
exports.FUNCTION_WORKFLOW_TOOL_CONTRACTS = [
    functionWorkflow("analyze_function", "Build a dossier for one native function identified by symbol or provider-returned address. Returns identity with complete inclusive analyzed body ranges or explicit unknown, provider-specific pseudocode and assembly, comments, calls, references, referenced strings/names, local CFG blocks, and available native API boundary observations. Ghidra terminal-call assumptions that may cut the analyzed body are reported in limitations with available callee identities."),
    functionWorkflow("inspect_native_api", "Analyze a native API boundary in one function identified by symbol or provider-returned address. Returns confidence, evidence, jump-table dispatch/data/case mappings, separately evidenced default targets, unsupported branches, and residual unknowns. Null case values mean unresolved cases, never a known default."),
];
