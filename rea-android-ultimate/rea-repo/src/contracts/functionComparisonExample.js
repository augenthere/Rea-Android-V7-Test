"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FUNCTION_COMPARISON_EXAMPLE = void 0;
var enhancedInputs_js_1 = require("./enhancedInputs.js");
var evidence_js_1 = require("../domain/evidence.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var dossier = function (text) {
    return jsonValue_js_1.jsonValueSchema.parse({
        procedure: {
            address: "0x1000",
            name: "main",
            classification: null,
            body: {
                available: false,
                reason: "The fixture omits function-body extent observations.",
            },
            signature: "int main(void)",
            locals: [],
        },
        pseudocode: text,
        assembly: ["ret"],
        comments: [],
        callers: [],
        callees: [],
        incoming_references: [],
        outgoing_references: [],
        referenced_strings: [],
        referenced_names: [],
        basic_blocks: [{ start: "0x1000", end: "0x1001", successors: [] }],
        native_api: null,
        native_value_flow: null,
        facet_availability: {
            pseudocode: { available: true },
            assembly: { available: true },
            comments: { available: true },
            callers: { available: true },
            callees: { available: true },
            references: { available: true },
            strings_names: { available: true },
            cfg: { available: true },
        },
        limitations: ["The fixture omits native API and value-flow observations."],
    });
};
var observe = function (digit, text) {
    return (0, evidence_js_1.createEvidence)({
        path: "/tmp/function-".concat(digit),
        sha256: digit.repeat(64),
        format: "mach-o",
    }, {
        id: "rea-workflow",
        name: "REA composed investigation workflow",
        version: "1",
    }, {
        operation: "analyze_function",
        parameters: enhancedInputs_js_1.enhancedInputSchemas.analyze_function.parse({
            procedure: "main",
        }),
        result: dossier(text),
        confidence: "derived",
        authority: "shipped-artifact",
        relationshipCoverage: { status: "complete" },
    });
};
/** Canonical explicit function pair used in public contract examples. */
exports.FUNCTION_COMPARISON_EXAMPLE = {
    left: observe("0", "return 0;"),
    right: observe("1", "return 1;"),
};
