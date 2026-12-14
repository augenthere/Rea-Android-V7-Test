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
exports.javascriptApplicationOptions = exports.electronPageInspectionOptions = exports.browserPageInspectionOptions = exports.browserScopeOptions = exports.observationDuration = void 0;
var incur_1 = require("incur");
var javascriptAnalysisResourceControls_js_1 = require("./domain/javascript/javascriptAnalysisResourceControls.js");
var javascriptSourceSelection_js_1 = require("./domain/javascript/javascriptSourceSelection.js");
/** Accept an agent-selected browser observation duration without an artificial ceiling. */
var observationDuration = function (fallback, minimum) {
    if (minimum === void 0) { minimum = 0; }
    return incur_1.z
        .number()
        .int()
        .min(minimum)
        .default(fallback)
        .describe("Observation duration in milliseconds");
};
exports.observationDuration = observationDuration;
/** Shared passive browser origin options. */
exports.browserScopeOptions = {
    allowedOrigins: incur_1.z
        .array(incur_1.z.string().min(1))
        .optional()
        .describe("Optional exact-origin filter"),
};
exports.browserPageInspectionOptions = incur_1.z.object(__assign(__assign({}, exports.browserScopeOptions), { observationMs: (0, exports.observationDuration)(500), includeAccessibilityText: incur_1.z
        .boolean()
        .default(false)
        .describe("Include accessibility text"), includeConsoleText: incur_1.z
        .boolean()
        .default(false)
        .describe("Include console message text"), includeJsonBodyShapes: incur_1.z
        .boolean()
        .default(false)
        .describe("Include structural shapes of JSON response bodies"), includeWebsocketShapes: incur_1.z
        .boolean()
        .default(false)
        .describe("Include structural shapes of WebSocket payloads"), includeScriptSources: incur_1.z
        .boolean()
        .default(false)
        .describe("Include JavaScript source text"), includeStorageKeys: incur_1.z
        .boolean()
        .default(false)
        .describe("Include storage key names without values"), includeStorageFingerprints: incur_1.z
        .boolean()
        .default(false)
        .describe("Include content-derived storage fingerprints") }));
exports.electronPageInspectionOptions = incur_1.z.object({
    observationMs: (0, exports.observationDuration)(100),
    includeScriptSources: incur_1.z
        .boolean()
        .default(false)
        .describe("Include JavaScript source text"),
});
exports.javascriptApplicationOptions = incur_1.z.object({
    maxSemanticNodes: javascriptAnalysisResourceControls_js_1.javaScriptAnalysisResourceControlsSchema.shape.max_semantic_nodes,
    maxSemanticNodesPerFile: javascriptAnalysisResourceControls_js_1.javaScriptAnalysisResourceControlsSchema.shape.max_semantic_nodes_per_file,
    sourcePath: javascriptSourceSelection_js_1.javaScriptSourcePathsSchema
        .optional()
        .describe("Exact inventoried file path relative to the application root; repeat to select several. No implicit dependencies."),
    maxHeapMb: javascriptAnalysisResourceControls_js_1.javaScriptAnalysisResourceControlsSchema.shape.max_heap_mb,
    analysisTimeoutMs: javascriptAnalysisResourceControls_js_1.javaScriptAnalysisResourceControlsSchema.shape.analysis_timeout_ms,
    artifactFormat: incur_1.z
        .enum(["auto", "asar", "directory"])
        .default("auto")
        .describe("Application artifact format"),
    integrityPolicy: incur_1.z
        .enum(["fail", "record-and-continue"])
        .default("fail")
        .describe("Behavior when declared application integrity does not match"),
});
