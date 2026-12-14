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
exports.WEB_SCRIPT_TOOL_CONTRACTS = void 0;
var webScriptExport_js_1 = require("../domain/webScriptExport.js");
var webModuleTrace_js_1 = require("../domain/webModuleTrace.js");
var toolEffects_js_1 = require("./toolEffects.js");
var toolOutputSchemaPrimitives_js_1 = require("./toolOutputSchemaPrimitives.js");
var webSourceLocation_js_1 = require("../domain/webSourceLocation.js");
/** Local captured-script publication contracts shared by CLI and MCP. */
exports.WEB_SCRIPT_TOOL_CONTRACTS = [
    __assign(__assign({ name: "trace_web_source_location" }, (0, toolEffects_js_1.toolContractMetadata)("trace_web_source_location")), { description: "Trace one generated position in an exported website script through an explicitly paired local source map. Verifies manifest, selected script and map SHA-256/byte identities; returns every equal-position mapping, reported source/root, resolved source URL, embedded sourcesContent and original position inline. One-based lines and zero-based UTF-16 columns; greatest generated position <= requested across lines. Duplicate sources and generated-only mappings remain distinct. Caller-selected pairing does not establish deployment authenticity or execution. Regular maps and inline indexed sections only; external section URLs are unsupported. No network access or application execution; uses the pinned upstream codec in an owned Node process with private temporary files, independent 192 MiB old-generation heap and 20-second deadline. 4 MiB map, 32 MiB reply; complete evidence or actionable resource failure. Cleanup may extend the deadline.", kind: "application", inputSchema: webSourceLocation_js_1.webSourceLocationInputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(webSourceLocation_js_1.webSourceLocationResultSchema), examples: [
            {
                title: "Trace a selected captured JavaScript point to embedded original source",
                input: {
                    manifest_path: "/analysis/scripts/manifest.json",
                    script_index: 0,
                    source_map: {
                        path: "/analysis/app.js.map",
                        url: "https://example.test/app.js.map",
                    },
                    generated_position: { line: 1, column: 25 },
                },
            },
        ] }),
    __assign(__assign({ name: "trace_web_module_imports" }, (0, toolEffects_js_1.toolContractMetadata)("trace_web_module_imports")), { description: "Trace one exported website script's outgoing native ES imports/re-exports, using exact URL and optional selected import-map context. Reads a local export_web_scripts manifest and verifies the selected source's SHA-256/size; returns source positions, native resolved URLs or exact errors, every matching captured candidate and explicit unknown execution. Query/fragment identities are preserved. Computed imports and bundler IDs remain unknown. Select importer_url for unknown inline/document-base context. Caller-supplied Chromium executes only a trusted REA resolver stub in an owned context with page requests locally fulfilled/blocked; no captured application execution or asset refetch. Requires absolute REA_BROWSER_EXECUTABLE for literal imports. 32 MiB manifest, 16 MiB source, 4 MiB map and 20-second native deadline; cleanup may extend the deadline.", kind: "application", inputSchema: webModuleTrace_js_1.webModuleTraceInputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(webModuleTrace_js_1.webModuleTraceResultSchema), examples: [
            {
                title: "Trace an exported module under a selected import map",
                input: {
                    manifest_path: "/analysis/exported-scripts/manifest.json",
                    script_index: 0,
                    import_map: {
                        path: "/analysis/import-map.json",
                        base_url: "https://example.test/app/",
                    },
                },
            },
        ] }),
    __assign(__assign({ name: "export_web_scripts" }, (0, toolEffects_js_1.toolContractMetadata)("export_web_scripts")), { description: "Export JavaScript bytes already retained in one local inspect_web_page or capture_browser_scenario JSON capture (normalized result or complete Evidence). Writes scripts and a digest-verified manifest into an absent absolute output_directory. Returns all source URLs, script or transaction/event references, unavailable states, and an analysis_input for analyze_javascript_application when any bytes were exported. Include script sources in inspect_web_page or select capture.network.response_body in scenarios. No refetch or execution. Safe unambiguous URL layouts preserve relative module paths; versions, query variants, inline scripts, and path collisions are isolated with explicit resolution limitations.", kind: "application", inputSchema: webScriptExport_js_1.exportWebScriptsInputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(webScriptExport_js_1.webScriptExportResultSchema), examples: [
            {
                title: "Export a saved website capture for static JavaScript analysis",
                input: {
                    capture_path: "/analysis/capture.json",
                    output_directory: "/analysis/exported-scripts",
                },
            },
        ] }),
];
