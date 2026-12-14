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
exports.browserScenarioOperationFailure = exports.browserScenarioCleanupObservation = exports.browserScenarioCaptureData = void 0;
var browserNetworkEvidence_js_1 = require("../domain/browserNetworkEvidence.js");
var analysisErrorBase_js_1 = require("../domain/analysisErrorBase.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var analysisErrorProjection_js_1 = require("../domain/analysisErrorProjection.js");
var browserObservationError_js_1 = require("../domain/browserObservationError.js");
var providerAdapterError_js_1 = require("../domain/providerAdapterError.js");
var providerIdentities_js_1 = require("./providerIdentities.js");
var OPERATION = "capture_browser_scenario";
var browserScenarioLimitations = function (session, scenario, events) {
    var _a, _b;
    var capturedResponseBody = scenario.capture.network.response_body &&
        events.some(function (event) {
            return event.kind === "network-content" &&
                event.phase === "response" &&
                event.body.state === "captured" &&
                (event.body.representation === "playwright-response-body-bytes" ||
                    event.body.representation === "browser-decoded-response-bytes");
        });
    return __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([
        "Event sequence records provider receipt order; simultaneous browser causality is not inferred.",
        "Network content is retained only when selected; Playwright response-body bytes are API results and are not guaranteed to match wire bytes.",
        "Request bytes are limited to what Playwright exposes; not_exposed does not establish body absence or multipart file coverage.",
        "Network content reads settle within 5 seconds each and the observer does not request bodies from unfinished responses."
    ], (capturedResponseBody
        ? [browserNetworkEvidence_js_1.PLAYWRIGHT_RESPONSE_BODY_PROVENANCE_LIMITATION]
        : []), true), [
        "Playwright scenario events do not expose request initiator stacks; receipt order does not prove causality.",
        "Storage values are hashed only after declared-secret redaction."
    ], false), (scenario.storage.local_storage.length === 0 &&
        scenario.storage.session_storage.length === 0
        ? []
        : [
            "Non-cookie storage seeds use CDP pre-script instrumentation; only pauses in the scenario's private seed script are resumed by this observer.",
        ]), true), ((_b = (_a = session.eventLimitations) === null || _a === void 0 ? void 0 : _a.call(session)) !== null && _b !== void 0 ? _b : []), true), (session.mode === "connect"
        ? [
            "CDP attachment cannot recover pre-attach events or guarantee launch-time context options.",
            "Attached locale ".concat(scenario.environment.locale, " applies to Intl formatting only; navigator.language(s) and Accept-Language remain caller-controlled. Use launch mode for matching page and request languages."),
            "Detaching a CDP page session may clear caller-owned navigator.platform emulation. REA cannot snapshot the caller's complete user-agent/client-hint state before attachment; use launch mode to avoid mutating that external browser.",
        ]
        : []), true);
};
/** Project one session into the common capture fields used by success and failure. */
var browserScenarioCaptureData = function (input) {
    var _a;
    var events = input.session.events();
    return {
        browser: {
            mode: input.session.mode,
            process_ownership: input.session.processOwnership,
            cleanup: input.cleanup,
            product: input.session.product,
            version: input.session.version,
        },
        scenario: {
            start_origin: new URL(input.scenario.start_url.url).origin,
            action_count: input.scenario.actions.length,
            secret_references: input.scenario.secrets
                .map(function (_a) {
                var id = _a.secret_id;
                return id;
            })
                .sort(),
            network_content: input.scenario.capture.network,
            event_families: __spreadArray([], new Set(input.scenario.capture.events), true).sort(),
            limits: input.scenario.capture.limits,
        },
        duration_ms: Math.max(0, Math.round(performance.now() - input.startedAt)),
        steps: __spreadArray([], input.steps, true),
        events: events,
        limitations: __spreadArray(__spreadArray([], browserScenarioLimitations(input.session, input.scenario, events.items), true), ((_a = input.limitations) !== null && _a !== void 0 ? _a : []), true),
    };
};
exports.browserScenarioCaptureData = browserScenarioCaptureData;
/** Describe the cleanup failure without discarding its resource evidence. */
var browserScenarioCleanupObservation = function (cause) {
    return cause instanceof analysisErrorBase_js_1.AnalysisError && cause.cleanup !== undefined
        ? cause.cleanup
        : {
            reason: cause instanceof Error ? cause.message : String(cause),
            resources: cause instanceof analysisErrorBase_js_1.AnalysisError && cause.cleanupResources.length > 0
                ? cause.cleanupResources
                : ["browser_transport"],
        };
};
exports.browserScenarioCleanupObservation = browserScenarioCleanupObservation;
/** Retain operation diagnostics and capture data after cleanup settles. */
var browserScenarioOperationFailure = function (cause, partialObservation, cleanupFailure) {
    var primary = cause instanceof analysisErrorBase_js_1.AnalysisError
        ? cause
        : new providerAdapterError_js_1.ProviderAdapterError(providerIdentities_js_1.PLAYWRIGHT_BROWSER_SCENARIO_PROVIDER_IDENTITY.id, OPERATION, { cause: cause });
    var primaryProjection = (0, analysisErrorProjection_js_1.projectAnalysisError)(primary);
    var cleanupCause = cleanupFailure === undefined
        ? undefined
        : cleanupFailure.cause instanceof analysisErrorBase_js_1.AnalysisError
            ? cleanupFailure.cause
            : new providerAdapterError_js_1.ProviderAdapterError(providerIdentities_js_1.PLAYWRIGHT_BROWSER_SCENARIO_PROVIDER_IDENTITY.id, "close_browser_scenario", { cause: cleanupFailure.cause });
    var cleanupObservation = cleanupFailure === undefined
        ? undefined
        : (0, exports.browserScenarioCleanupObservation)(cleanupFailure.cause);
    var retainedOptions = __assign(__assign({ cause: primary, partialObservation: partialObservation }, (primary.capturedOutput === undefined
        ? {}
        : { capturedOutput: primary.capturedOutput })), (primary.cleanup === undefined ? {} : { cleanup: primary.cleanup }));
    if (cleanupCause === undefined) {
        if (primary instanceof analysisErrorCore_js_1.AnalysisCancelledError)
            return new analysisErrorCore_js_1.AnalysisCancelledError(primary.operation, retainedOptions);
        if (primary instanceof analysisErrorCore_js_1.AnalysisTimeoutError)
            return new analysisErrorCore_js_1.AnalysisTimeoutError(primary.operation, primary.timeoutMs, retainedOptions);
        if (primary instanceof browserObservationError_js_1.BrowserObservationError)
            return new browserObservationError_js_1.BrowserObservationError(primary.operation, primary.reason, __assign(__assign({}, retainedOptions), (primary.userMessage === undefined
                ? {}
                : { detail: primary.userMessage })));
    }
    var cleanup = cleanupObservation !== null && cleanupObservation !== void 0 ? cleanupObservation : primary.cleanup;
    return new providerAdapterError_js_1.ProviderAdapterError(providerIdentities_js_1.PLAYWRIGHT_BROWSER_SCENARIO_PROVIDER_IDENTITY.id, OPERATION, __assign(__assign(__assign(__assign({}, retainedOptions), { cause: cleanupCause === undefined
            ? primary
            : new AggregateError([primary, cleanupCause], "Browser scenario operation and cleanup both failed", { cause: primary }), userMessage: primaryProjection.message }), (cleanup === undefined ? {} : { cleanup: cleanup })), { diagnostics: __assign({ primary_error: primaryProjection }, (cleanupCause === undefined
            ? {}
            : { cleanup_error: (0, analysisErrorProjection_js_1.projectAnalysisError)(cleanupCause) })) }));
};
exports.browserScenarioOperationFailure = browserScenarioOperationFailure;
