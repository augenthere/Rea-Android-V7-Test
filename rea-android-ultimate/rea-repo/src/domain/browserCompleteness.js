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
exports.classifyBrowserCompleteness = exports.browserCompletenessSchema = void 0;
var zod_1 = require("zod");
var unicodeCodePointOrder_js_1 = require("./unicodeCodePointOrder.js");
/** Stable browser sections used by coverage and omission accounting. */
var browserSectionSchema = zod_1.z.enum([
    "frames",
    "dom",
    "accessibility",
    "scripts",
    "script_sources",
    "resources",
    "network_requests",
    "network_initiators",
    "console_events",
    "console_text",
    "websocket_connections",
    "websocket_frames",
    "websocket_shapes",
    "json_body_shapes",
    "workers",
    "storage",
    "storage_keys",
    "metadata",
    "webmcp_tools",
    "screenshot",
    "source_maps",
    "timeline",
]);
/** Why an eligible browser observation was not retained. */
var browserExclusionReasonSchema = zod_1.z.enum([
    "disallowed_origin",
    "unsupported_url",
    "unattributed_origin",
    "not_approved",
    "out_of_target_scope",
    "provider_unavailable",
    "invalid_protocol_value",
    "resource_budget_exhausted",
]);
var browserExclusionSchema = zod_1.z.object({
    section: browserSectionSchema,
    reason: browserExclusionReasonSchema,
    count: zod_1.z.number().int().min(0).nullable(),
});
var browserDroppedEventsSchema = zod_1.z.object({
    scripts: zod_1.z.number().int().min(0),
    network_requests: zod_1.z.number().int().min(0),
    console_events: zod_1.z.number().int().min(0),
    websocket_connections: zod_1.z.number().int().min(0),
    websocket_frames: zod_1.z.number().int().min(0),
    webmcp_tools: zod_1.z.number().int().min(0),
    timeline_events: zod_1.z.number().int().min(0),
    total: zod_1.z.number().int().min(0),
});
var browserCompletenessConditionSchema = zod_1.z.enum([
    "complete_within_window",
    "policy_filtered",
    "attach_limited",
    "truncated",
]);
/** Explicit, non-lossy coverage semantics for a bounded browser observation. */
exports.browserCompletenessSchema = zod_1.z.object({
    status: browserCompletenessConditionSchema,
    conditions: zod_1.z.array(browserCompletenessConditionSchema).min(1).max(3),
    policy_filtered_sections: zod_1.z.array(browserSectionSchema),
    attach_limited_sections: zod_1.z.array(browserSectionSchema),
    truncated_sections: zod_1.z.array(browserSectionSchema),
    unavailable_sections: zod_1.z.array(browserSectionSchema),
    excluded: zod_1.z.array(browserExclusionSchema),
    dropped_events: browserDroppedEventsSchema,
});
/** Build canonical completeness output from one adapter-owned capture ledger. */
var classifyBrowserCompleteness = function (input) {
    var policyFiltered = input.policyFilteredSections.size > 0;
    var truncated = input.truncatedSections.size > 0 ||
        Object.values(input.droppedEvents).some(function (count) { return count > 0; });
    var attachLimited = input.attachLimitedSections.size > 0 || input.unavailableSections.size > 0;
    var status = truncated
        ? "truncated"
        : policyFiltered
            ? "policy_filtered"
            : attachLimited
                ? "attach_limited"
                : "complete_within_window";
    var conditions = __spreadArray(__spreadArray(__spreadArray([], (attachLimited ? ["attach_limited"] : []), true), (policyFiltered ? ["policy_filtered"] : []), true), (truncated ? ["truncated"] : []), true);
    var droppedTotal = Object.values(input.droppedEvents).reduce(function (sum, count) { return sum + count; }, 0);
    return exports.browserCompletenessSchema.parse({
        status: status,
        conditions: conditions.length === 0 ? ["complete_within_window"] : conditions,
        policy_filtered_sections: sortedSections(input.policyFilteredSections),
        attach_limited_sections: sortedSections(input.attachLimitedSections),
        truncated_sections: sortedSections(input.truncatedSections),
        unavailable_sections: sortedSections(input.unavailableSections),
        excluded: canonicalExclusions(input.excluded),
        dropped_events: __assign(__assign({}, input.droppedEvents), { total: droppedTotal }),
    });
};
exports.classifyBrowserCompleteness = classifyBrowserCompleteness;
var sortedSections = function (sections) { return __spreadArray([], sections, true).sort(); };
var canonicalExclusions = function (exclusions) {
    return __spreadArray([], exclusions, true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.section, right.section) ||
            (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(left.reason, right.reason);
    });
};
