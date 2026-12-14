"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.browserScenarioCaptureSchema = void 0;
var zod_1 = require("zod");
var browserNetworkEvidence_js_1 = require("./browserNetworkEvidence.js");
var browserScenarioCaptureLimits_js_1 = require("./browserScenarioCaptureLimits.js");
var browserScenarioCaptureValues_js_1 = require("./browserScenarioCaptureValues.js");
/** Step-indexed browser scenario observation. */
exports.browserScenarioCaptureSchema = zod_1.z
    .strictObject({
    browser: zod_1.z.strictObject({
        mode: zod_1.z.enum(["launch", "connect"]),
        process_ownership: zod_1.z.enum(["provider-owned", "external"]),
        cleanup: zod_1.z.enum(["terminated-owned-process", "disconnected-external"]),
        product: zod_1.z.string().min(1),
        version: zod_1.z.string().min(1),
    }),
    scenario: zod_1.z.strictObject({
        start_origin: zod_1.z.string().min(1),
        action_count: zod_1.z.number().int().min(1),
        secret_references: zod_1.z.array(zod_1.z.string().min(1)),
        network_content: browserNetworkEvidence_js_1.browserNetworkContentSelectionValuesSchema,
        event_families: zod_1.z.array(browserScenarioCaptureValues_js_1.browserScenarioEventFamilySchema),
        limits: browserScenarioCaptureLimits_js_1.browserScenarioCaptureLimitsValuesSchema,
    }),
    duration_ms: zod_1.z.number().int().min(0),
    steps: zod_1.z.array(browserScenarioCaptureValues_js_1.browserScenarioStepSchema).min(1),
    events: zod_1.z.strictObject({
        retained: zod_1.z.number().int().min(0),
        dropped: zod_1.z.number().int().min(0),
        items: zod_1.z.array(browserScenarioCaptureValues_js_1.browserScenarioEventSchema),
        omissions: browserScenarioCaptureValues_js_1.browserScenarioEventOmissionsSchema,
    }),
    completeness: browserScenarioCaptureValues_js_1.browserScenarioCompletenessSchema,
    limitations: zod_1.z.array(zod_1.z.string().min(1)),
})
    .superRefine(function (capture, context) {
    var bySequence = new Map(capture.events.items.map(function (event) { return [event.sequence, event]; }));
    if (bySequence.size !== capture.events.items.length)
        context.addIssue({
            code: "custom",
            path: ["events", "items"],
            message: "Event sequence numbers must be unique",
        });
    for (var _i = 0, _a = capture.events.items.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], index = _b[0], event_1 = _b[1];
        if (event_1.kind !== "network-content")
            continue;
        var source = bySequence.get(event_1.source_event_sequence);
        if ((source === null || source === void 0 ? void 0 : source.kind) !== event_1.phase ||
            source.transaction_id !== event_1.transaction_id ||
            source.sequence >= event_1.sequence)
            context.addIssue({
                code: "custom",
                path: ["events", "items", index, "source_event_sequence"],
                message: "Network content must reference an earlier matching transaction phase",
            });
    }
    if (capture.events.retained !== capture.events.items.length)
        context.addIssue({
            code: "custom",
            path: ["events", "retained"],
            message: "Retained event count must equal items length",
        });
    if (capture.events.omissions.by_kind.reduce(function (count, omission) { return count + omission.count; }, 0) !== capture.events.dropped)
        context.addIssue({
            code: "custom",
            path: ["events", "omissions", "by_kind"],
            message: "Per-kind omission counts must equal the dropped event count",
        });
    if (capture.steps.length !== capture.scenario.action_count + 1)
        context.addIssue({
            code: "custom",
            path: ["steps"],
            message: "Capture must include initial state and one entry per action",
        });
    var expectedIndices = capture.steps.map(function (_, index) { return index; });
    if (capture.steps.some(function (_a, offset) {
        var index = _a.step_index;
        return index !== expectedIndices[offset];
    }))
        context.addIssue({
            code: "custom",
            path: ["steps"],
            message: "Step indices must be contiguous from zero",
        });
    if (capture.events.items.some(function (_a) {
        var index = _a.step_index;
        return index >= capture.steps.length;
    }))
        context.addIssue({
            code: "custom",
            path: ["events", "items"],
            message: "Event references an unknown step index",
        });
});
