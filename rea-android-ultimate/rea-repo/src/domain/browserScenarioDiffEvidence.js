"use strict";
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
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
exports.screenshotProjection = exports.captured = exports.eventFamilyCoverageReason = exports.networkContentCoverageReason = exports.prepareScenarioEvents = exports.actionState = exports.eventEvidenceState = exports.artifactEvidenceState = void 0;
var browserScenarioNetworkComparison_js_1 = require("./browserScenarioNetworkComparison.js");
var includesCompletenessSection = function (completeness, collection, section) {
    var sections = completeness[collection];
    return sections.includes(section);
};
/** Project one captured artifact through its step-level completeness ledger. */
var artifactEvidenceState = function (artifact, state, step) {
    if (state.state !== "captured")
        return state.state;
    var section = artifact === "action_state" ? "action" : artifact;
    if (includesCompletenessSection(step.completeness, "truncated_sections", section))
        return "truncated";
    return includesCompletenessSection(step.completeness, "missing_sections", section)
        ? "missing"
        : "captured";
};
exports.artifactEvidenceState = artifactEvidenceState;
var EVENT_SECTIONS = [
    "events",
    "frames",
    "workers",
    "popups",
    "websockets",
];
/** Project event evidence through capture- and step-level completeness. */
var eventEvidenceState = function (capture, step) {
    var listed = function (collection) {
        return EVENT_SECTIONS.some(function (section) {
            return includesCompletenessSection(capture.completeness, collection, section) ||
                includesCompletenessSection(step.completeness, collection, section);
        });
    };
    if (capture.events.dropped > 0 || listed("truncated_sections"))
        return "truncated";
    return listed("missing_sections") ? "missing" : "captured";
};
exports.eventEvidenceState = eventEvidenceState;
/** Select stable action fields for normalized comparison. */
var actionState = function (step) { return ({
    action: step.action,
    status: step.status,
    before_url: step.before_url,
    after_url: step.after_url,
    error: step.error,
}); };
exports.actionState = actionState;
/** Build one graph and fingerprint index per capture, then select in linear total work. */
var prepareScenarioEvents = function (capture, rules) {
    var _a, _b;
    var eventsByStep = new Map();
    for (var _i = 0, _c = capture.events
        .items; _i < _c.length; _i++) {
        var _d = _c[_i];
        var _sequence = _d.sequence, step_index = _d.step_index, event_1 = __rest(_d, ["sequence", "step_index"]);
        if ("transaction_id" in event_1)
            continue;
        var events = (_a = eventsByStep.get(step_index)) !== null && _a !== void 0 ? _a : [];
        events.push(event_1);
        eventsByStep.set(step_index, events);
    }
    var nodes = (0, browserScenarioNetworkComparison_js_1.scenarioNetworkTransactions)(capture);
    var fingerprints = (0, browserScenarioNetworkComparison_js_1.fingerprintScenarioNetworkTransactions)(nodes, rules);
    var networkByStep = new Map();
    for (var _e = 0, _f = nodes.entries(); _e < _f.length; _e++) {
        var _g = _f[_e], index = _g[0], node = _g[1];
        var step = (_b = networkByStep.get(node.step_index)) !== null && _b !== void 0 ? _b : [];
        var fingerprint = fingerprints[index];
        if (fingerprint === undefined)
            throw new Error("Network comparison node has no fingerprint");
        step.push(fingerprint);
        networkByStep.set(node.step_index, step);
    }
    for (var _h = 0, _j = networkByStep.values(); _h < _j.length; _h++) {
        var fingerprintsForStep = _j[_h];
        fingerprintsForStep.sort();
    }
    return {
        coverageReason: (0, browserScenarioNetworkComparison_js_1.scenarioNetworkCoverageReason)(capture, nodes),
        forStep: function (stepIndex) {
            var _a, _b;
            return ({
                events: (_a = eventsByStep.get(stepIndex)) !== null && _a !== void 0 ? _a : [],
                network_transactions: (_b = networkByStep.get(stepIndex)) !== null && _b !== void 0 ? _b : [],
            });
        },
    };
};
exports.prepareScenarioEvents = prepareScenarioEvents;
/** Different content selection is missing comparability, not an observed website change. */
var networkContentCoverageReason = function (before, after) {
    var left = before.scenario.network_content;
    var right = after.scenario.network_content;
    return left.request_body !== right.request_body ||
        left.response_body !== right.response_body ||
        left.header_values !== right.header_values
        ? "Network content selections differ; capture both sides with matching content selection before comparing network evidence."
        : undefined;
};
exports.networkContentCoverageReason = networkContentCoverageReason;
/** Different event-family selection is missing comparability, not an observed website change. */
var eventFamilyCoverageReason = function (before, after) {
    var left = before.scenario.event_families;
    var right = after.scenario.event_families;
    var leftFamilies = new Set(left);
    var rightFamilies = new Set(right);
    return leftFamilies.size === rightFamilies.size &&
        __spreadArray([], leftFamilies, true).every(function (family) { return rightFamilies.has(family); })
        ? undefined
        : "Event family selections differ (".concat(familyList(leftFamilies), " before, ").concat(familyList(rightFamilies), " after); capture both sides with matching event families before comparing event evidence.");
};
exports.eventFamilyCoverageReason = eventFamilyCoverageReason;
var familyList = function (families) {
    return families.size === 0 ? "none" : __spreadArray([], families, true).sort().join(", ");
};
/** Wrap one value as captured comparison evidence. */
var captured = function (value) { return ({
    state: "captured",
    value: value,
}); };
exports.captured = captured;
/** Retain stable screenshot identity without embedding image bytes. */
var screenshotProjection = function (screenshot) { return ({
    sha256: screenshot.sha256,
    bytes: screenshot.bytes,
    media_type: screenshot.media_type,
}); };
exports.screenshotProjection = screenshotProjection;
