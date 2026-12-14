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
exports.BROWSER_SCENARIO_TOOL_CONTRACTS = void 0;
var toolEffects_js_1 = require("./toolEffects.js");
var toolOutputSchemaPrimitives_js_1 = require("./toolOutputSchemaPrimitives.js");
var browserScenario_js_1 = require("../domain/browserScenario.js");
var browserScenarioCapture_js_1 = require("../domain/browserScenarioCapture.js");
var example = {
    browser: {
        mode: "launch",
        executable_path: "/opt/chromium/chrome",
    },
    start_url: { url: "https://app.example.test/", query: [] },
    actions: [
        {
            step_id: "settle",
            action: "wait_for_timeout",
            duration_ms: 250,
        },
    ],
};
/** Controlled browser scenario contract shared by MCP and catalog generation. */
exports.BROWSER_SCENARIO_TOOL_CONTRACTS = [
    __assign(__assign({ name: "capture_browser_scenario" }, (0, toolEffects_js_1.toolContractMetadata)("capture_browser_scenario")), { description: "Run a controlled browser scenario when passive observation cannot exercise the application. Launch the selected executable or connect to a loopback CDP target, provide a start URL and actions, and select storage or artifacts when needed. Environment, empty storage, a URL-only final capture, and measured event-retention budgets are defaults. capture.network selects request_body, response_body, and header_values independently; capture.limits lets callers raise or lower the event count, retained-allocation estimates, network transaction count, and network content budgets. Selected content is returned inline with transaction and event references, byte digests, and explicit unavailable states. Budget omissions identify affected event kinds and network transactions. Credentials and declared secrets are redacted. Agents can run their own local fixture servers to control application responses. Actions run until completion or cancellation unless timeout_ms is set. Results are returned inline.", kind: "browser-provider", inputSchema: browserScenario_js_1.browserScenarioInputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(browserScenarioCapture_js_1.browserScenarioCaptureSchema), examples: [
            { title: "Capture a deterministic browser scenario", input: example },
        ] }),
];
