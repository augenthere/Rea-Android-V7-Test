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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createBrowserEvidence = void 0;
var evidence_js_1 = require("../domain/evidence.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var browserObservation_js_1 = require("../domain/browserObservation.js");
var browserScenarioNormalization_js_1 = require("../domain/browserScenarioNormalization.js");
/** Create Evidence for one request-scoped external browser observation. */
var createBrowserEvidence = function (operation, input, result, provider) {
    return (0, evidence_js_1.createEvidence)(undefined, provider, {
        predicateType: browserPredicate(operation),
        operation: operation,
        parameters: browserParameters(input, result),
        result: jsonValue_js_1.jsonValueSchema.parse(result),
        confidence: "observed",
        authority: "external-service",
        environment: "browser" in result
            ? {
                id: "".concat(result.browser.product, "@").concat(result.browser.revision),
                platform: "unknown",
                architecture: "unknown",
                isolation: "none",
            }
            : null,
        limitations: __spreadArray(__spreadArray([], result.limitations, true), ("browser" in result
            ? ["Browser host platform and architecture were not observed."]
            : []), true),
    });
};
exports.createBrowserEvidence = createBrowserEvidence;
var browserParameters = function (input, result) {
    if (!("cdp_endpoint" in input)) {
        if ("before_scenario" in input)
            return {
                comparison_kind: "browser_scenario",
                before_browser: input.before_scenario.browser,
                after_browser: input.after_scenario.browser,
                before_start_origin: input.before_scenario.scenario.start_origin,
                after_start_origin: input.after_scenario.scenario.start_origin,
                normalization_sha256: (0, browserScenarioNormalization_js_1.commitBrowserScenarioNormalization)(input.normalization).sha256,
            };
        if ("inspection" in input.before && "inspection" in input.after)
            return {
                before_target_id: input.before.inspection.target.target_id,
                before_capture_ended_at: input.before.inspection.capture_window.ended_at,
                after_target_id: input.after.inspection.target.target_id,
                after_capture_ended_at: input.after.inspection.capture_window.ended_at,
            };
        if (isScreenshotComparison(input))
            return {
                before_artifact_sha256: input.before.sha256,
                after_artifact_sha256: input.after.sha256,
                channel_threshold: input.channel_threshold,
            };
        throw new Error("Browser comparison input did not match a comparison type");
    }
    var observedOrigin = browserResultTargetOrigin(result);
    var scope = {
        cdp_endpoint: input.cdp_endpoint.recorded,
        allowed_origins: input.allowed_origins.length > 0
            ? input.allowed_origins
            : "target_id" in input && observedOrigin !== undefined
                ? [observedOrigin]
                : [],
    };
    if (!("target_id" in input))
        return scope;
    return __assign(__assign(__assign(__assign(__assign({}, scope), { target_id: input.target_id }), ("observation_ms" in input
        ? { observation_ms: input.observation_ms }
        : {})), ("include_accessibility_text" in input
        ? __assign({ include_accessibility_text: input.include_accessibility_text, include_console_text: input.include_console_text, include_json_body_shapes: input.include_json_body_shapes, include_websocket_shapes: input.include_websocket_shapes, include_storage_keys: input.include_storage_keys, include_storage_fingerprints: input.include_storage_fingerprints }, ("include_script_sources" in input
            ? { include_script_sources: input.include_script_sources }
            : {})) : {})), ("fetch_source_maps" in input
        ? { fetch_source_maps: input.fetch_source_maps }
        : {}));
};
var browserResultTargetOrigin = function (result) {
    var _a;
    if ("inspection" in result &&
        typeof result.inspection === "object" &&
        result.inspection !== null &&
        "target" in result.inspection &&
        typeof result.inspection.target === "object" &&
        result.inspection.target !== null &&
        "origin" in result.inspection.target &&
        typeof result.inspection.target.origin === "string")
        return result.inspection.target.origin;
    if (!("target" in result))
        return undefined;
    if ("origin" in result.target)
        return result.target.origin;
    if ("initial_url" in result.target)
        return (_a = (0, browserObservation_js_1.sanitizeBrowserUrl)(result.target.initial_url).origin) !== null && _a !== void 0 ? _a : undefined;
    return undefined;
};
var isScreenshotComparison = function (input) { return "channel_threshold" in input; };
var browserPredicate = function (operation) {
    switch (operation) {
        case "list_browser_targets":
            return "rea.browser-target-list";
        case "inspect_web_page":
            return "rea.web-page-inspection";
        case "analyze_web_bundle":
            return "rea.web-bundle-analysis";
        case "observe_web_session":
            return "rea.web-observation-session";
        case "discover_webmcp_tools":
            return "rea.webmcp-discovery";
        case "compare_web_captures":
            return "rea.web-capture-diff";
        case "capture_web_screenshot":
            return "rea.web-screenshot";
        case "compare_web_screenshots":
            return "rea.web-screenshot-diff";
    }
};
