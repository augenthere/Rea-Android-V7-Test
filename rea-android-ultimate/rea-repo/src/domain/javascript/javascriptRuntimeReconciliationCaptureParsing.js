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
exports.parseRuntimeCaptures = void 0;
var zod_1 = require("zod");
var browserObservation_js_1 = require("../browserObservation.js");
var browserObservationSchemas_js_1 = require("../browserObservationSchemas.js");
var browserCompleteness_js_1 = require("../browserCompleteness.js");
var electronObservation_js_1 = require("./electronObservation.js");
var javascriptRuntimeObservation_js_1 = require("./javascriptRuntimeObservation.js");
var canonicalDigest_js_1 = require("../canonicalDigest.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var evidence_js_1 = require("../evidence.js");
var javascriptRuntimeReconciliationActive_js_1 = require("./javascriptRuntimeReconciliationActive.js");
var javascriptRuntimeReconciliationInputValidation_js_1 = require("./javascriptRuntimeReconciliationInputValidation.js");
/** Parse only supported passive web/Electron inspection Evidence. */
var parseRuntimeCaptures = function (observations, path) {
    if (path === void 0) { path = ["runtime_observations"]; }
    return observations
        .map(function (observation, index) {
        return parseRuntimeCapture(observation, __spreadArray(__spreadArray([], path, true), [index], false));
    })
        .sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.evidence.evidence_id, right.evidence.evidence_id);
    });
};
exports.parseRuntimeCaptures = parseRuntimeCaptures;
var parseRuntimeCapture = function (input, evidencePath) {
    var evidence = (0, javascriptRuntimeReconciliationInputValidation_js_1.parseAtPath)(evidence_js_1.parseEvidence, input, evidencePath);
    if (evidence.operation === "inspect_web_page")
        return parseBrowserCapture(evidence, evidencePath);
    if (evidence.operation === "inspect_electron_page")
        return parseElectronCapture(evidence, evidencePath);
    if (evidence.operation === "observe_javascript_runtime")
        return parseV8Capture(evidence, evidencePath);
    if (evidence.operation === "capture_electron_scenario") {
        return (0, javascriptRuntimeReconciliationInputValidation_js_1.parseAtPath)(function () { return (0, javascriptRuntimeReconciliationActive_js_1.parseActiveElectronCapture)(evidence); }, evidence, evidencePath);
    }
    throw (0, javascriptRuntimeReconciliationInputValidation_js_1.invalidInput)(evidencePath, "Runtime reconciliation requires inspect_web_page, inspect_electron_page, observe_javascript_runtime, or capture_electron_scenario Evidence");
};
var parseBrowserCapture = function (evidence, path) {
    (0, javascriptRuntimeReconciliationInputValidation_js_1.assertEvidenceIdentity)(evidence, {
        operation: "inspect_web_page",
        predicate: "rea.web-page-inspection",
        providerId: "rea-cdp-browser",
        providerName: "REA Chrome DevTools Protocol observation provider",
        providerVersion: "2",
        authority: "external-service",
        confidence: "observed",
    }, path);
    var inspection = (0, javascriptRuntimeReconciliationInputValidation_js_1.parseAtPath)(function (value) { return browserObservationSchemas_js_1.webPageInspectionSchema.parse(value); }, evidence.normalized_result, __spreadArray(__spreadArray([], path, true), ["normalized_result"], false));
    assertRuntimeParameters(evidence, {
        kind: "browser",
        targetId: inspection.target.target_id,
        targetOrigin: inspection.target.origin,
        sourceIncluded: inspection.scripts.items.some(function (_a) {
            var source = _a.source;
            return source.included;
        }),
    }, path);
    return {
        kind: "browser",
        evidence: evidence,
        inspection: inspection,
        captureSha256: (0, canonicalDigest_js_1.digestCanonicalValue)(inspection, "Runtime reconciliation"),
        scriptsCompleteWithinScope: scriptsComplete(inspection.completeness),
    };
};
var parseElectronCapture = function (evidence, path) {
    (0, javascriptRuntimeReconciliationInputValidation_js_1.assertEvidenceIdentity)(evidence, {
        operation: "inspect_electron_page",
        predicate: "rea.electron-page-inspection",
        providerId: "rea-cdp-electron",
        providerName: "REA Electron file-page CDP observation provider",
        providerVersion: "1",
        authority: "external-service",
        confidence: "observed",
    }, path);
    var inspection = (0, javascriptRuntimeReconciliationInputValidation_js_1.parseAtPath)(function (value) { return electronObservation_js_1.electronPageInspectionSchema.parse(value); }, evidence.normalized_result, __spreadArray(__spreadArray([], path, true), ["normalized_result"], false));
    assertRuntimeParameters(evidence, {
        kind: "electron",
        targetId: inspection.target.target_id,
        sourceIncluded: inspection.scripts.items.some(function (_a) {
            var source = _a.source;
            return source.included;
        }),
    }, path);
    return {
        kind: "electron",
        evidence: evidence,
        inspection: inspection,
        captureSha256: (0, canonicalDigest_js_1.digestCanonicalValue)(inspection, "Runtime reconciliation"),
        scriptsCompleteWithinScope: scriptsComplete(inspection.completeness),
    };
};
var parseV8Capture = function (evidence, path) {
    (0, javascriptRuntimeReconciliationInputValidation_js_1.assertEvidenceIdentity)(evidence, {
        operation: "observe_javascript_runtime",
        predicate: "rea.javascript-runtime-observation",
        providerId: "rea-v8-inspector",
        providerName: "REA passive Node/Electron V8 Inspector provider",
        providerVersion: "1",
        authority: "external-service",
        confidence: "observed",
    }, path);
    var result = (0, javascriptRuntimeReconciliationInputValidation_js_1.parseAtPath)(function (value) { return javascriptRuntimeObservation_js_1.javascriptRuntimeObservationSchema.parse(value); }, evidence.normalized_result, __spreadArray(__spreadArray([], path, true), ["normalized_result"], false));
    assertV8RuntimeParameters(evidence, result, path);
    return {
        kind: "v8-inspector",
        evidence: evidence,
        inspection: normalizeV8Inspection(result),
        captureSha256: (0, canonicalDigest_js_1.digestCanonicalValue)(result, "Runtime reconciliation"),
        scriptsCompleteWithinScope: false,
    };
};
var assertV8RuntimeParameters = function (evidence, result, path) {
    var parameters = (0, javascriptRuntimeReconciliationInputValidation_js_1.parseAtPath)(function (value) {
        return zod_1.z
            .object({
            inspector_endpoint: browserObservation_js_1.browserEndpointSchema,
            target_id: zod_1.z.string().trim().min(1),
            runtime_kind: javascriptRuntimeObservation_js_1.javascriptRuntimeKindSchema.optional(),
        })
            .passthrough()
            .parse(value);
    }, evidence.parameters, __spreadArray(__spreadArray([], path, true), ["parameters"], false));
    if (parameters.target_id !== result.target.target_id ||
        (parameters.runtime_kind !== undefined &&
            parameters.runtime_kind !== result.target.runtime_kind))
        throw (0, javascriptRuntimeReconciliationInputValidation_js_1.invalidInput)(__spreadArray(__spreadArray([], path, true), ["parameters", "target_id"], false), "Runtime Evidence target or declared role disagrees with its result");
    if (result.target.location.kind === "builtin" &&
        !result.target.location.specifier.startsWith("node:"))
        throw (0, javascriptRuntimeReconciliationInputValidation_js_1.invalidInput)(__spreadArray(__spreadArray([], path, true), ["normalized_result", "target", "location"], false), "Runtime Evidence contains an invalid builtin location");
    for (var _i = 0, _a = result.scripts.items.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], index = _b[0], location_1 = _b[1].location;
        if (location_1.kind === "builtin" && !location_1.specifier.startsWith("node:"))
            throw (0, javascriptRuntimeReconciliationInputValidation_js_1.invalidInput)(__spreadArray(__spreadArray([], path, true), ["normalized_result", "scripts", "items", index, "location"], false), "Runtime Evidence contains an invalid builtin location");
    }
};
var normalizeV8Inspection = function (result) { return ({
    target: __assign({ target_id: result.target.target_id, type: result.target.protocol_type, title: result.target.runtime_kind, attached: result.target.attached }, (result.target.location.kind === "unresolved"
        ? { unresolved_location: result.target.location }
        : runtimeLocation(result.target.location))),
    frames: [],
    scripts: {
        items: result.scripts.items.map(function (script) { return (__assign(__assign({ script_key: script.script_key, frame_id: script.execution_context_key }, runtimeLocation(script.location)), { cdp_hash: script.cdp_hash, length: script.length, is_module: script.is_module, language: null, source: {
                included: false,
                reason: "V8 Inspector source capture is outside passive authority.",
            } })); }),
    },
    workers: [],
    // Route exclusions as CdpCaptureCompleteness does: denied locations are
    // policy filtered, while invalid protocol values leave scripts unavailable.
    completeness: (0, browserCompleteness_js_1.classifyBrowserCompleteness)({
        policyFilteredSections: new Set(result.scripts.excluded.unsupported_location > 0 ? ["scripts"] : []),
        attachLimitedSections: new Set([
            "frames",
            "scripts",
            "script_sources",
            "workers",
        ]),
        truncatedSections: new Set(result.capture.truncated ? ["scripts"] : []),
        unavailableSections: new Set(__spreadArray([
            "frames",
            "script_sources",
            "workers"
        ], (result.scripts.excluded.invalid_protocol_value > 0
            ? ["scripts"]
            : []), true)),
        excluded: v8ScriptExclusions(result),
        droppedEvents: {
            scripts: result.capture.events_dropped,
            network_requests: 0,
            console_events: 0,
            websocket_connections: 0,
            websocket_frames: 0,
            webmcp_tools: 0,
            timeline_events: 0,
        },
    }),
}); };
var runtimeLocation = function (location) {
    if (location.kind === "unresolved")
        return { unresolved_location: location };
    if (location.kind === "file")
        return { file_path: location.file_path };
    if (location.kind === "url")
        return { url: location.sanitized_url };
    return { url: location.specifier };
};
var v8ScriptExclusions = function (result) {
    var _a = result.scripts.excluded, unsupported_location = _a.unsupported_location, invalid_protocol_value = _a.invalid_protocol_value;
    return __spreadArray(__spreadArray([], (unsupported_location > 0
        ? [
            {
                section: "scripts",
                reason: "out_of_target_scope",
                count: unsupported_location,
            },
        ]
        : []), true), (invalid_protocol_value > 0
        ? [
            {
                section: "scripts",
                reason: "invalid_protocol_value",
                count: invalid_protocol_value,
            },
        ]
        : []), true);
};
var assertRuntimeParameters = function (evidence, expected, path) {
    var common = {
        target_id: zod_1.z.string().trim().min(1),
        include_script_sources: zod_1.z.boolean(),
    };
    if (expected.kind === "browser") {
        var parameters_1 = (0, javascriptRuntimeReconciliationInputValidation_js_1.parseAtPath)(function (value) {
            return zod_1.z
                .object(__assign(__assign({}, common), { cdp_endpoint: browserObservation_js_1.recordedBrowserObservationEndpointSchema, allowed_origins: browserObservation_js_1.browserAllowedOriginsSchema }))
                .passthrough()
                .parse(value);
        }, evidence.parameters, __spreadArray(__spreadArray([], path, true), ["parameters"], false));
        if (parameters_1.target_id !== expected.targetId)
            throw (0, javascriptRuntimeReconciliationInputValidation_js_1.invalidInput)(__spreadArray(__spreadArray([], path, true), ["parameters", "target_id"], false), "Runtime Evidence target disagrees with its captured result");
        if (!parameters_1.allowed_origins.includes(expected.targetOrigin))
            throw (0, javascriptRuntimeReconciliationInputValidation_js_1.invalidInput)(__spreadArray(__spreadArray([], path, true), ["parameters", "allowed_origins"], false), "Browser Evidence target is outside its recorded origin scope");
        if (expected.sourceIncluded && !parameters_1.include_script_sources)
            throw (0, javascriptRuntimeReconciliationInputValidation_js_1.invalidInput)(__spreadArray(__spreadArray([], path, true), ["parameters", "include_script_sources"], false), "Runtime Evidence contains source without source-capture selection");
        return;
    }
    var parameters = (0, javascriptRuntimeReconciliationInputValidation_js_1.parseAtPath)(function (value) {
        return zod_1.z
            .object(__assign(__assign({}, common), { cdp_endpoint: browserObservation_js_1.browserEndpointSchema }))
            .passthrough()
            .parse(value);
    }, evidence.parameters, __spreadArray(__spreadArray([], path, true), ["parameters"], false));
    if (parameters.target_id !== expected.targetId)
        throw (0, javascriptRuntimeReconciliationInputValidation_js_1.invalidInput)(__spreadArray(__spreadArray([], path, true), ["parameters", "target_id"], false), "Runtime Evidence target disagrees with its captured result");
    if (expected.sourceIncluded && !parameters.include_script_sources)
        throw (0, javascriptRuntimeReconciliationInputValidation_js_1.invalidInput)(__spreadArray(__spreadArray([], path, true), ["parameters", "include_script_sources"], false), "Runtime Evidence contains source without source-capture selection");
};
var scriptsComplete = function (completeness) {
    return !completeness.truncated_sections.includes("scripts") &&
        !completeness.unavailable_sections.includes("scripts") &&
        completeness.dropped_events.scripts === 0;
};
