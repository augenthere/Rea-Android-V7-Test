"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.INVESTIGATION_EXAMPLES = exports.PROCESS_COMPARISON_EVIDENCE = exports.PROCESS_CAPTURE_RECONSTRUCTION = exports.PROCESS_CAPTURE_REFERENCE = exports.FUNCTION_COMPARISON_EVIDENCE = void 0;
var evidence_js_1 = require("../domain/evidence.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var processComparison_js_1 = require("../domain/process/processComparison.js");
var processCaptureParsing_js_1 = require("../domain/process/processCaptureParsing.js");
var functionComparisonExample_js_1 = require("./functionComparisonExample.js");
var processCaptureExample_js_1 = require("../domain/process/processCaptureExample.js");
var functionComparison_js_1 = require("../domain/functionComparison.js");
var comparison = (0, functionComparison_js_1.compareFunctions)(functionComparisonExample_js_1.FUNCTION_COMPARISON_EXAMPLE.left, functionComparisonExample_js_1.FUNCTION_COMPARISON_EXAMPLE.right);
exports.FUNCTION_COMPARISON_EVIDENCE = (0, evidence_js_1.createEvidence)(undefined, {
    id: "rea-function-comparison",
    name: "REA function comparison",
    version: "1",
}, {
    predicateType: "rea.function-comparison",
    operation: "compare_functions",
    parameters: {
        left_evidence_id: functionComparisonExample_js_1.FUNCTION_COMPARISON_EXAMPLE.left.evidence_id,
        right_evidence_id: functionComparisonExample_js_1.FUNCTION_COMPARISON_EXAMPLE.right.evidence_id,
    },
    result: jsonValue_js_1.jsonValueSchema.parse(comparison),
    confidence: "derived",
    authority: "analyst-inference",
    limitations: comparison.limitations,
    evidenceLinks: [
        functionComparisonExample_js_1.FUNCTION_COMPARISON_EXAMPLE.left.evidence_id,
        functionComparisonExample_js_1.FUNCTION_COMPARISON_EXAMPLE.right.evidence_id,
    ],
});
var PROCESS_PROVIDER = {
    id: "rea-process",
    name: "REA deterministic process harness",
    version: "3",
};
var capture = (0, processCaptureParsing_js_1.parseProcessCapture)(processCaptureExample_js_1.EMPTY_PROCESS_CAPTURE_EXAMPLE);
var captureEvidence = function (scenario) {
    return (0, evidence_js_1.createEvidence)(undefined, PROCESS_PROVIDER, {
        predicateType: "rea.process-capture",
        operation: "capture_process_scenario",
        parameters: { scenario: scenario },
        result: jsonValue_js_1.jsonValueSchema.parse(capture),
        confidence: "observed",
        authority: "controlled-replay",
        environment: {
            id: "fixture-linux",
            platform: "linux",
            architecture: "x86_64",
            isolation: "container",
        },
    });
};
exports.PROCESS_CAPTURE_REFERENCE = captureEvidence("reference");
exports.PROCESS_CAPTURE_RECONSTRUCTION = captureEvidence("reconstruction");
exports.PROCESS_COMPARISON_EVIDENCE = (0, evidence_js_1.createEvidence)(undefined, PROCESS_PROVIDER, {
    predicateType: "rea.process-comparison",
    operation: "compare_process_captures",
    parameters: {
        left_evidence_id: exports.PROCESS_CAPTURE_REFERENCE.evidence_id,
        right_evidence_id: exports.PROCESS_CAPTURE_RECONSTRUCTION.evidence_id,
        left_normalization: capture.normalization,
        right_normalization: capture.normalization,
    },
    result: jsonValue_js_1.jsonValueSchema.parse((0, processComparison_js_1.compareProcessCaptures)(capture, capture)),
    confidence: "derived",
    authority: "analyst-inference",
    evidenceLinks: [
        exports.PROCESS_CAPTURE_REFERENCE.evidence_id,
        exports.PROCESS_CAPTURE_RECONSTRUCTION.evidence_id,
    ],
});
/** Canonical inputs for comparison-composed investigation contracts. */
exports.INVESTIGATION_EXAMPLES = {
    compare_process_captures: {
        input: {
            left: exports.PROCESS_CAPTURE_REFERENCE,
            right: exports.PROCESS_CAPTURE_RECONSTRUCTION,
        },
    },
    find_changed_behavior: { comparisons: [exports.FUNCTION_COMPARISON_EVIDENCE] },
    build_call_path: {
        functions: [functionComparisonExample_js_1.FUNCTION_COMPARISON_EXAMPLE.left],
        start: { address: "0x1000" },
        goal: { address: "0x1000" },
    },
    correlate_static_and_runtime: {
        static_comparisons: [exports.FUNCTION_COMPARISON_EVIDENCE],
        runtime_comparisons: [exports.PROCESS_COMPARISON_EVIDENCE],
        mappings: [
            {
                static: {
                    comparison_evidence_id: exports.FUNCTION_COMPARISON_EVIDENCE.evidence_id,
                    selector: { kind: "function", dimension: "pseudocode" },
                },
                runtime: {
                    comparison_evidence_id: exports.PROCESS_COMPARISON_EVIDENCE.evidence_id,
                    dimension: "terminal",
                },
                side_alignment: "left_to_left",
                hypothesis: {
                    statement: "Static implementation changed without terminal change.",
                    expected_pattern: "static_only",
                },
            },
        ],
    },
    verify_reconstruction: {
        specification: {
            name: "Terminal compatibility",
            claims: [
                {
                    kind: "behavioral",
                    claim_id: "terminal-output",
                    title: "Terminal output remains equivalent",
                    comparison_evidence_id: exports.PROCESS_COMPARISON_EVIDENCE.evidence_id,
                    dimension: "terminal",
                },
            ],
        },
    },
};
