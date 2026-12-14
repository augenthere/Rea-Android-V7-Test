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
exports.TOOL_EXAMPLE_OVERRIDES = void 0;
var unknownContractExamples_js_1 = require("./unknownContractExamples.js");
var artifactComparisonExample_js_1 = require("./artifactComparisonExample.js");
var functionComparisonExample_js_1 = require("./functionComparisonExample.js");
var investigationExamples_js_1 = require("./investigationExamples.js");
/** Canonical examples for contracts whose required inputs have no defaults. */
exports.TOOL_EXAMPLE_OVERRIDES = __assign(__assign(__assign({}, unknownContractExamples_js_1.UNKNOWN_CONTRACT_EXAMPLES), investigationExamples_js_1.INVESTIGATION_EXAMPLES), { goto_address: { address: "0x1000" }, procedure_address: { procedure: "main" }, procedure_assembly: { procedure: "main" }, procedure_callees: { procedure: "main" }, procedure_callers: { procedure: "main" }, procedure_info: { procedure: "main" }, trace_native_values: { procedure: "0x1000" }, inspect_native_data_type: { type: "/MyStruct" }, inspect_native_instruction: { address: "0x1000" }, resolve_native_call_targets: { address: "0x1000" }, read_function_instructions: { procedure: "main" }, read_bytes: { address: "0x1000", length: 16 }, search_bytes: { pattern: "48 8B ?? ?? 89" }, address_to_file_offset: { address: "0x1000" }, procedure_references: { procedure: "main" }, procedure_pseudo_code: { procedure: "main" }, resolve_containing_procedure: { address: "0x1000" }, search_procedures: { pattern: "main" }, search_strings: { pattern: "authorization failed" }, set_address_name: { address: "0x1000", name: "entry" }, set_addresses_names: { names: { "0x1000": "entry" } }, set_bookmark: { address: "0x1000" }, set_comment: { address: "0x1000", comment: "validated entry point" }, set_inline_comment: { address: "0x1000", comment: "calls parser" }, unset_bookmark: { address: "0x1000" }, get_call_graph: { address: "0x1000" }, find_xrefs_to_name: { name: "malloc" }, analyze_function: { procedure: "main" }, annotate_native_function: {
        procedure: "0x10100",
        name: "entry",
        comment: "Analyst observation",
    }, analyze_swift_types: { category: "classes", pattern: "Account" }, inspect_native_api: { procedure: "main" }, trace_feature: { query: "license" }, trace_call_path: { start: "0x1000", goal: "0x1100" }, trace_native_ui_action: { action: "buildTapped:" }, open_binary: { path: "/tmp/fixture" }, export_evidence_bundle: { path: "/tmp/evidence.json" }, get_evidence_bundle: {
        detail: "summary",
        filters: { operation: "analyze_function", procedure_address: "0x1000" },
    }, inspect_address_context: { address: "0x1000" }, import_evidence_bundle: { path: "/tmp/evidence.json" }, capture_process_scenario: {
        executable: "/usr/bin/true",
        working_directory: "/tmp",
        timeout_ms: 30000,
        finalization_ms: 1500,
    }, compare_process_captures: {
        left: investigationExamples_js_1.PROCESS_CAPTURE_REFERENCE,
        right: investigationExamples_js_1.PROCESS_CAPTURE_RECONSTRUCTION,
    }, compare_artifacts: {
        left: artifactComparisonExample_js_1.ARTIFACT_COMPARISON_EXAMPLE.left,
        right: artifactComparisonExample_js_1.ARTIFACT_COMPARISON_EXAMPLE.right,
    }, compare_functions: {
        left: functionComparisonExample_js_1.FUNCTION_COMPARISON_EXAMPLE.left,
        right: functionComparisonExample_js_1.FUNCTION_COMPARISON_EXAMPLE.right,
    }, compare_bundles: {
        left_bundle_path: "/tmp/left-evidence.json",
        right_bundle_path: "/tmp/right-evidence.json",
    }, inspect_with_objdump: {
        path: "/tmp/program",
        operation: "disassemble",
    }, execute_rizin_command: { path: "/tmp/program", command: "iI" }, list_frida_devices: {}, list_frida_processes: { device_id: "local" }, start_frida_session: { mode: "attach", device_id: "local", pid: 1234 }, load_frida_script: {
        session_id: "00000000-0000-4000-8000-000000000001",
        source_kind: "inline",
        source: "send(Process.id);",
    }, resume_frida_session: { session_id: "00000000-0000-4000-8000-000000000001" }, unload_frida_script: {
        session_id: "00000000-0000-4000-8000-000000000001",
        script_id: "00000000-0000-4000-8000-000000000002",
    }, frida_session_status: { session_id: "00000000-0000-4000-8000-000000000001" }, close_frida_session: { session_id: "00000000-0000-4000-8000-000000000001" }, instrument_with_frida: {
        mode: "attach",
        device_id: "local",
        pid: 1234,
        source_kind: "inline",
        source: "send(Process.id);",
        duration_ms: 1000,
    } });
