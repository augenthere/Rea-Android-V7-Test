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
exports.BROWSER_TOOL_CONTRACTS = void 0;
var browserObservation_js_1 = require("../domain/browserObservation.js");
var browserObservationSchemas_js_1 = require("../domain/browserObservationSchemas.js");
var webBundleAnalysis_js_1 = require("../domain/webBundleAnalysis.js");
var browserSession_js_1 = require("../domain/browserSession.js");
var webMcpDiscovery_js_1 = require("../domain/webMcpDiscovery.js");
var browserCaptureComparison_js_1 = require("../domain/browserCaptureComparison.js");
var browserScenarioCaptureLimits_js_1 = require("../domain/browserScenarioCaptureLimits.js");
var webScreenshot_js_1 = require("../domain/webScreenshot.js");
var toolEffects_js_1 = require("./toolEffects.js");
var toolOutputSchemaPrimitives_js_1 = require("./toolOutputSchemaPrimitives.js");
var listOutputSchema = (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(browserObservationSchemas_js_1.browserTargetListSchema);
var inspectionOutputSchema = (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(browserObservationSchemas_js_1.webPageInspectionSchema);
var bundleOutputSchema = (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(webBundleAnalysis_js_1.webBundleAnalysisSchema);
var observationSessionOutputSchema = (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(browserSession_js_1.webObservationSessionSchema);
var webMcpOutputSchema = (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(webMcpDiscovery_js_1.webMcpDiscoverySchema);
var captureDiffOutputSchema = (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(browserCaptureComparison_js_1.browserCaptureComparisonSchema);
var screenshotOutputSchema = (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(webScreenshot_js_1.webScreenshotSchema);
var screenshotDiffOutputSchema = (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(webScreenshot_js_1.webScreenshotDiffSchema);
var endpoint = "http://127.0.0.1:9222";
var origin = "https://app.example.test";
var scenarioUrl = {
    url: "".concat(origin, "/"),
    origin: origin,
    query_parameter_names: [],
    redacted: false,
};
var scenarioCompleteness = {
    status: "complete",
    equality_eligible: true,
    missing_sections: [],
    truncated_sections: [],
};
var scenarioArtifacts = {
    screenshot: { state: "not_requested" },
    dom: { state: "not_requested" },
    accessibility: { state: "not_requested" },
    url: { state: "not_requested" },
    history: { state: "not_requested" },
    storage: { state: "not_requested" },
};
var exampleScenarioCapture = function () { return ({
    browser: {
        mode: "connect",
        process_ownership: "external",
        cleanup: "disconnected-external",
        product: "Chromium",
        version: "149",
    },
    scenario: {
        start_origin: origin,
        action_count: 1,
        secret_references: [],
        network_content: {
            request_body: false,
            response_body: false,
            header_values: false,
        },
        event_families: [],
        limits: browserScenarioCaptureLimits_js_1.DEFAULT_BROWSER_SCENARIO_CAPTURE_LIMITS,
    },
    duration_ms: 10,
    steps: [
        {
            step_index: 0,
            step_id: "scenario_start",
            action: "scenario_start",
            status: "completed",
            elapsed_ms: 0,
            before_url: scenarioUrl,
            after_url: scenarioUrl,
            error: null,
            event_sequence_start: 1,
            event_sequence_end: 0,
            artifacts: scenarioArtifacts,
            completeness: scenarioCompleteness,
        },
        {
            step_index: 1,
            step_id: "open-settings",
            action: "click",
            status: "completed",
            elapsed_ms: 10,
            before_url: scenarioUrl,
            after_url: scenarioUrl,
            error: null,
            event_sequence_start: 1,
            event_sequence_end: 0,
            artifacts: scenarioArtifacts,
            completeness: scenarioCompleteness,
        },
    ],
    events: {
        retained: 0,
        dropped: 0,
        items: [],
        omissions: {
            by_kind: [],
            network_transactions: [],
            network_transaction_range: null,
        },
    },
    completeness: scenarioCompleteness,
    limitations: [],
}); };
/** Passive browser reverse-engineering contracts. */
exports.BROWSER_TOOL_CONTRACTS = [
    __assign(__assign({ name: "list_browser_targets" }, (0, toolEffects_js_1.toolContractMetadata)("list_browser_targets")), { description: "List page targets exposed by the selected loopback Chrome DevTools Protocol endpoint. Optionally filter by exact origin. URLs preserve query values and fragments; only URL userinfo credentials are removed.", kind: "browser-provider", inputSchema: browserObservation_js_1.listBrowserTargetsInputSchema, outputSchema: listOutputSchema, examples: [
            {
                title: "List browser page targets",
                input: {
                    cdp_endpoint: endpoint,
                },
            },
        ] }),
    __assign(__assign({ name: "inspect_web_page" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_web_page")), { description: "Passively inspect one selected page target through CDP without evaluating JavaScript, navigating, clicking, closing, or mutating the page. If no origin filter is supplied, capture is scoped to the target's current origin. Returns DOM structure, accessibility, scripts, resources, attach-window network and console metadata, workers, and redacted storage inventory as Evidence.", kind: "browser-provider", inputSchema: browserObservation_js_1.inspectWebPageInputSchema, outputSchema: inspectionOutputSchema, examples: [
            {
                title: "Inspect one browser page",
                input: {
                    cdp_endpoint: endpoint,
                    target_id: "TARGET_ID_FROM_LIST_BROWSER_TARGETS",
                },
            },
        ] }),
    __assign(__assign({ name: "analyze_web_bundle" }, (0, toolEffects_js_1.toolContractMetadata)("analyze_web_bundle")), { description: "Capture JavaScript source from one selected CDP page and statically derive a chunk graph, route and endpoint candidates, vendor fingerprints, page-declared WebMCP metadata, and optionally fetch source maps from the selected target origin or explicitly requested origins. JavaScript is parsed but never executed.", kind: "browser-provider", inputSchema: webBundleAnalysis_js_1.analyzeWebBundleInputSchema, outputSchema: bundleOutputSchema, examples: [
            {
                title: "Analyze a page bundle",
                input: {
                    cdp_endpoint: endpoint,
                    target_id: "TARGET_ID_FROM_LIST_BROWSER_TARGETS",
                    observation_ms: 500,
                    include_accessibility_text: false,
                    include_script_sources: true,
                    include_storage_keys: false,
                    fetch_source_maps: false,
                },
            },
        ] }),
    __assign(__assign({ name: "observe_web_session" }, (0, toolEffects_js_1.toolContractMetadata)("observe_web_session")), { description: "Arm a CDP observation window of the requested duration while the user operates the page. By default it follows the selected target's current origin; an explicit origin list controls which origins may be retained. Records navigation, redirect, lifecycle, and failure events.", kind: "browser-provider", inputSchema: browserSession_js_1.observeWebSessionInputSchema, outputSchema: observationSessionOutputSchema, examples: [
            {
                title: "Observe one external user action",
                input: {
                    cdp_endpoint: endpoint,
                    target_id: "TARGET_ID_FROM_LIST_BROWSER_TARGETS",
                    observation_ms: 10000,
                },
            },
        ] }),
    __assign(__assign({ name: "discover_webmcp_tools" }, (0, toolEffects_js_1.toolContractMetadata)("discover_webmcp_tools")), { description: "Passively inventory every page-registered WebMCP tool and its complete structural input-schema summary using the experimental CDP WebMCP domain. Metadata is page-declared-untrusted; REA never registers or invokes discovered tools.", kind: "browser-provider", inputSchema: webMcpDiscovery_js_1.discoverWebMcpToolsInputSchema, outputSchema: webMcpOutputSchema, examples: [
            {
                title: "Discover current WebMCP declarations",
                input: {
                    cdp_endpoint: endpoint,
                    target_id: "TARGET_ID_FROM_LIST_BROWSER_TARGETS",
                    observation_ms: 100,
                },
            },
        ] }),
    __assign(__assign({ name: "compare_web_captures" }, (0, toolEffects_js_1.toolContractMetadata)("compare_web_captures")), { description: "Compare passive web captures by providing before and after, each with the complete inspect_web_page normalized_result in inspection and an optional complete discover_webmcp_tools normalized_result in webmcp; or compare recorded scenarios by passing complete capture_browser_scenario normalized_result objects in before_scenario and after_scenario with an optional normalization policy. Use exactly one input group. Network comparison includes observed HTTP requests and WebSocket frame streams; same-URL connections are compared as an unordered collection of ordered streams, retaining connection counts without claiming stable identity between individual connections. Scenario comparison aligns exact step IDs, records deterministic literal normalization, and returns every artifact-level difference plus alignment failures inline. Missing or truncated evidence never proves equality.", kind: "browser-provider", inputSchema: browserCaptureComparison_js_1.browserCaptureComparisonInputSchema, outputSchema: captureDiffOutputSchema, examples: [
            {
                title: "Compare two recorded browser scenarios",
                input: {
                    before_scenario: exampleScenarioCapture(),
                    after_scenario: exampleScenarioCapture(),
                    normalization: {
                        rules: [
                            {
                                rule_id: "volatile-build-id",
                                artifacts: ["dom", "accessibility"],
                                match: "build-123",
                                replacement: "[BUILD_ID]",
                            },
                        ],
                    },
                },
            },
        ] }),
    __assign(__assign({ name: "capture_web_screenshot" }, (0, toolEffects_js_1.toolContractMetadata)("capture_web_screenshot")), { description: "Capture the current visible viewport of one configured page as an inline, content-addressed PNG artifact. The operation never scrolls, navigates, or evaluates page JavaScript.", kind: "browser-provider", inputSchema: webScreenshot_js_1.captureWebScreenshotInputSchema, outputSchema: screenshotOutputSchema, examples: [
            {
                title: "Capture a viewport",
                input: {
                    cdp_endpoint: endpoint,
                    target_id: "TARGET_ID_FROM_LIST_BROWSER_TARGETS",
                },
            },
        ] }),
    __assign(__assign({ name: "compare_web_screenshots" }, (0, toolEffects_js_1.toolContractMetadata)("compare_web_screenshots")), { description: "Compare two self-verifying PNG screenshot artifacts with local pixel metrics. Returns exact changed-pixel ratios and channel deltas without OCR or external services.", kind: "browser-provider", inputSchema: webScreenshot_js_1.compareWebScreenshotsInputSchema, outputSchema: screenshotDiffOutputSchema, examples: [
            {
                title: "Compare two screenshot artifacts",
                input: {
                    before: exampleScreenshot(),
                    after: exampleScreenshot(),
                    channel_threshold: 0,
                },
            },
        ] }),
];
function exampleScreenshot() {
    return {
        sha256: "153cf6c9a526a63053a37b10234c2fd85df38887c2dc0a800d90abfa6631d01c",
        bytes: 70,
        media_type: "image/png",
        data_base64: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PzWvWQAAAABJRU5ErkJggg==",
    };
}
