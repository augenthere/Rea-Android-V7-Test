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
exports.browserScenarioStepSchema = exports.classifyBrowserScenarioCompleteness = exports.browserScenarioCompletenessSchema = exports.browserScenarioEventOmissionsSchema = exports.browserScenarioEventBudgetReasonSchema = exports.browserScenarioEventKindSchema = exports.browserScenarioEventSchema = exports.browserScenarioEventFamilySchema = exports.browserStepArtifactsSchema = exports.captureStateSchema = void 0;
var node_crypto_1 = require("node:crypto");
var zod_1 = require("zod");
var emptyArraySchema_js_1 = require("./emptyArraySchema.js");
var browserNetworkEvidence_js_1 = require("./browserNetworkEvidence.js");
var browserObservation_js_1 = require("./browserObservation.js");
var webScreenshot_js_1 = require("./webScreenshot.js");
var digests_js_1 = require("./../domain/digests.js");
var textArtifactSchema = zod_1.z
    .strictObject({
    sha256: digests_js_1.digestSchema,
    bytes: zod_1.z.number().int().min(0),
    text: zod_1.z.string(),
})
    .superRefine(function (artifact, context) {
    var bytes = Buffer.from(artifact.text);
    var sha256 = (0, node_crypto_1.createHash)("sha256").update(bytes).digest("hex");
    if (bytes.byteLength !== artifact.bytes || sha256 !== artifact.sha256)
        context.addIssue({
            code: "custom",
            message: "Text artifact digest or size mismatch",
        });
});
var captureStateSchema = function (value) {
    return zod_1.z.discriminatedUnion("state", [
        zod_1.z.strictObject({ state: zod_1.z.literal("captured"), value: value }),
        zod_1.z.strictObject({
            state: zod_1.z.literal("not_requested"),
        }),
        zod_1.z.strictObject({
            state: zod_1.z.literal("missing"),
            reason: zod_1.z.string().min(1),
        }),
        zod_1.z.strictObject({
            state: zod_1.z.literal("truncated"),
            observed: zod_1.z.number().int().min(0),
            retained: zod_1.z.number().int().min(0),
            reason: zod_1.z.string().min(1),
        }),
    ]);
};
exports.captureStateSchema = captureStateSchema;
var historySchema = zod_1.z.strictObject({
    length: zod_1.z.number().int().min(0),
    current_url: browserObservation_js_1.sanitizedBrowserUrlSchema,
    navigation_entries: zod_1.z.array(zod_1.z.strictObject({
        type: zod_1.z.enum([
            "navigate",
            "reload",
            "back_forward",
            "prerender",
            "unknown",
        ]),
        name: browserObservation_js_1.sanitizedBrowserUrlSchema,
    })),
});
var hashedStorageValueShape = {
    value_state: zod_1.z.literal("hashed"),
    value_sha256: digests_js_1.digestSchema,
};
var redactedStorageValueShape = {
    value_state: zod_1.z.literal("redacted-secret"),
    value_sha256: zod_1.z.null(),
};
var storageValueFingerprintSchema = zod_1.z.discriminatedUnion("value_state", [
    zod_1.z.strictObject(hashedStorageValueShape),
    zod_1.z.strictObject(redactedStorageValueShape),
]);
var storageValueSchema = zod_1.z.discriminatedUnion("value_state", [
    zod_1.z.strictObject(__assign({ name: zod_1.z.string() }, hashedStorageValueShape)),
    zod_1.z.strictObject(__assign({ name: zod_1.z.string() }, redactedStorageValueShape)),
]);
var cookieShape = {
    name: zod_1.z.string(),
    domain: zod_1.z.string(),
    path: zod_1.z.string(),
    secure: zod_1.z.boolean(),
    http_only: zod_1.z.boolean(),
    same_site: zod_1.z.enum(["Strict", "Lax", "None"]),
};
var storageSnapshotSchema = zod_1.z.strictObject({
    cookies: zod_1.z.array(zod_1.z.discriminatedUnion("value_state", [
        zod_1.z.strictObject(__assign(__assign({}, cookieShape), hashedStorageValueShape)),
        zod_1.z.strictObject(__assign(__assign({}, cookieShape), redactedStorageValueShape)),
    ])),
    local_storage: zod_1.z.array(storageValueSchema),
    session_storage: zod_1.z.array(storageValueSchema),
});
exports.browserStepArtifactsSchema = zod_1.z.strictObject({
    screenshot: (0, exports.captureStateSchema)(webScreenshot_js_1.webScreenshotArtifactSchema),
    dom: (0, exports.captureStateSchema)(textArtifactSchema),
    accessibility: (0, exports.captureStateSchema)(textArtifactSchema),
    url: (0, exports.captureStateSchema)(browserObservation_js_1.sanitizedBrowserUrlSchema),
    history: (0, exports.captureStateSchema)(historySchema),
    storage: (0, exports.captureStateSchema)(storageSnapshotSchema),
});
/** Event families a scenario can select for capture. */
exports.browserScenarioEventFamilySchema = zod_1.z.enum([
    "console",
    "page-errors",
    "network",
    "websockets",
    "frames",
    "workers",
    "popups",
    "downloads",
]);
var eventBase = {
    sequence: zod_1.z.number().int().min(1),
    step_index: zod_1.z.number().int().min(0),
};
var eventUrl = browserObservation_js_1.sanitizedBrowserUrlSchema.nullable();
var networkEventShape = __assign(__assign({}, eventBase), { transaction_id: zod_1.z.string().min(1), redirected_from_transaction_id: zod_1.z.string().min(1).nullable(), 
    /** Distinguishes a captured root from an unobserved predecessor for null links. */
    redirected_from_transaction_state: zod_1.z.enum(["root", "unknown"]).optional(), method: zod_1.z.string().min(1), url: browserObservation_js_1.sanitizedBrowserUrlSchema, resource_type: zod_1.z.string().min(1), header_names: zod_1.z.array(zod_1.z.string()) });
var webSocketFrameShape = __assign(__assign({}, eventBase), { kind: zod_1.z.enum(["websocket-frame-sent", "websocket-frame-received"]), url: browserObservation_js_1.sanitizedBrowserUrlSchema, payload_bytes: zod_1.z.number().int().min(0), truncated: zod_1.z.boolean() });
exports.browserScenarioEventSchema = zod_1.z
    .union([
    zod_1.z.strictObject(__assign(__assign({}, eventBase), { kind: zod_1.z.literal("console"), level: zod_1.z.string().min(1), text: zod_1.z.string(), url: eventUrl })),
    zod_1.z.strictObject(__assign(__assign({}, eventBase), { kind: zod_1.z.literal("page-error"), message: zod_1.z.string(), stack: zod_1.z.string().nullable() })),
    zod_1.z.strictObject(__assign(__assign({}, networkEventShape), { kind: zod_1.z.literal("request"), status: zod_1.z.null(), failure: zod_1.z.null() })),
    zod_1.z.strictObject(__assign(__assign({}, networkEventShape), { kind: zod_1.z.literal("response"), status: zod_1.z.number().int().min(100).max(599), failure: zod_1.z.null() })),
    zod_1.z.strictObject(__assign(__assign({}, networkEventShape), { kind: zod_1.z.literal("request-failed"), status: zod_1.z.null(), failure: zod_1.z.string().min(1) })),
    zod_1.z.strictObject(__assign(__assign({}, networkEventShape), { kind: zod_1.z.literal("request-finished"), status: zod_1.z.null(), failure: zod_1.z.null() })),
    zod_1.z.strictObject(__assign(__assign({}, networkEventShape), { kind: zod_1.z.literal("request-unfinished"), status: zod_1.z.null(), failure: zod_1.z.null(), reason: zod_1.z.enum(["capture-ended", "cancelled"]) })),
    zod_1.z.strictObject(__assign(__assign({}, eventBase), { kind: zod_1.z.literal("network-content"), transaction_id: zod_1.z.string().min(1), source_event_sequence: zod_1.z.number().int().min(1), phase: zod_1.z.enum(["request", "response"]), headers: browserNetworkEvidence_js_1.browserNetworkHeadersSchema, body: browserNetworkEvidence_js_1.browserNetworkBodySchema })),
    zod_1.z.strictObject(__assign(__assign({}, eventBase), { kind: zod_1.z.enum(["websocket-opened", "websocket-closed"]), url: browserObservation_js_1.sanitizedBrowserUrlSchema })),
    zod_1.z.strictObject(__assign(__assign({}, webSocketFrameShape), { payload_type: zod_1.z.literal("text"), payload_text: zod_1.z.string() })),
    zod_1.z.strictObject(__assign(__assign({}, webSocketFrameShape), { payload_type: zod_1.z.literal("binary"), payload_text: zod_1.z.null() })),
    zod_1.z.strictObject(__assign(__assign({}, eventBase), { kind: zod_1.z.enum([
            "frame-attached",
            "frame-detached",
            "frame-navigated",
            "worker-created",
            "worker-closed",
            "popup-opened",
            "popup-closed",
        ]), url: eventUrl, name: zod_1.z.string().nullable() })),
    zod_1.z.strictObject(__assign(__assign({}, eventBase), { kind: zod_1.z.literal("download-cancelled"), suggested_filename: zod_1.z.string(), url: browserObservation_js_1.sanitizedBrowserUrlSchema })),
])
    .superRefine(function (event, context) {
    if ("redirected_from_transaction_id" in event &&
        event.redirected_from_transaction_id !== null &&
        event.redirected_from_transaction_state !== undefined)
        context.addIssue({
            code: "custom",
            message: "Redirect state is valid only when the predecessor transaction ID is null",
            path: ["redirected_from_transaction_state"],
        });
});
var completenessSectionSchema = zod_1.z.enum([
    "action",
    "screenshot",
    "dom",
    "accessibility",
    "url",
    "history",
    "storage",
    "events",
    "frames",
    "workers",
    "popups",
    "websockets",
]);
exports.browserScenarioEventKindSchema = zod_1.z.enum([
    "console",
    "page-error",
    "request",
    "response",
    "request-failed",
    "request-finished",
    "request-unfinished",
    "network-content",
    "websocket-opened",
    "websocket-closed",
    "websocket-frame-sent",
    "websocket-frame-received",
    "frame-attached",
    "frame-detached",
    "frame-navigated",
    "worker-created",
    "worker-closed",
    "popup-opened",
    "popup-closed",
    "download-cancelled",
]);
exports.browserScenarioEventBudgetReasonSchema = zod_1.z.enum([
    "max-events",
    "max-event-allocation-bytes",
    "max-total-event-allocation-bytes",
    "max-network-transactions",
    "max-network-metadata-allocation-bytes",
    "max-listener-owners",
]);
exports.browserScenarioEventOmissionsSchema = zod_1.z.strictObject({
    by_kind: zod_1.z.array(zod_1.z.strictObject({
        kind: exports.browserScenarioEventKindSchema,
        count: zod_1.z.number().int().positive(),
        reasons: zod_1.z.array(exports.browserScenarioEventBudgetReasonSchema).min(1),
    })),
    network_transactions: zod_1.z.array(zod_1.z.strictObject({
        transaction_id: zod_1.z.string().min(1),
        omitted_kinds: zod_1.z.array(exports.browserScenarioEventKindSchema).min(1),
        reasons: zod_1.z.array(exports.browserScenarioEventBudgetReasonSchema).min(1),
    })),
    network_transaction_range: zod_1.z
        .strictObject({
        first_transaction_id: zod_1.z.string().min(1),
        last_transaction_id: zod_1.z.string().min(1),
        count: zod_1.z.number().int().positive(),
        reason: zod_1.z.literal("max-network-transactions"),
    })
        .nullable(),
});
exports.browserScenarioCompletenessSchema = zod_1.z.discriminatedUnion("status", [
    zod_1.z.strictObject({
        status: zod_1.z.literal("complete"),
        equality_eligible: zod_1.z.literal(true),
        missing_sections: emptyArraySchema_js_1.emptyArraySchema,
        truncated_sections: emptyArraySchema_js_1.emptyArraySchema,
    }),
    zod_1.z.strictObject({
        status: zod_1.z.literal("incomplete"),
        equality_eligible: zod_1.z.literal(false),
        missing_sections: zod_1.z.array(completenessSectionSchema).min(1),
        truncated_sections: emptyArraySchema_js_1.emptyArraySchema,
    }),
    zod_1.z.strictObject({
        status: zod_1.z.literal("truncated"),
        equality_eligible: zod_1.z.literal(false),
        missing_sections: zod_1.z.array(completenessSectionSchema),
        truncated_sections: zod_1.z.array(completenessSectionSchema).min(1),
    }),
]);
/** Classify canonical browser-scenario completeness from section accounting. */
var classifyBrowserScenarioCompleteness = function (missing, truncated) {
    var missingSections = __spreadArray([], new Set(missing), true).sort();
    var truncatedSections = __spreadArray([], new Set(truncated), true).sort();
    if (truncatedSections.length > 0)
        return exports.browserScenarioCompletenessSchema.parse({
            status: "truncated",
            equality_eligible: false,
            missing_sections: missingSections,
            truncated_sections: truncatedSections,
        });
    if (missingSections.length > 0)
        return exports.browserScenarioCompletenessSchema.parse({
            status: "incomplete",
            equality_eligible: false,
            missing_sections: missingSections,
            truncated_sections: [],
        });
    return {
        status: "complete",
        equality_eligible: true,
        missing_sections: [],
        truncated_sections: [],
    };
};
exports.classifyBrowserScenarioCompleteness = classifyBrowserScenarioCompleteness;
var browserScenarioStepShape = {
    step_index: zod_1.z.number().int().min(0),
    step_id: zod_1.z.string().min(1),
    action: zod_1.z.string().min(1),
    elapsed_ms: zod_1.z.number().int().min(0),
    before_url: browserObservation_js_1.sanitizedBrowserUrlSchema,
    after_url: browserObservation_js_1.sanitizedBrowserUrlSchema,
    event_sequence_start: zod_1.z.number().int().min(1),
    event_sequence_end: zod_1.z.number().int().min(0),
    artifacts: exports.browserStepArtifactsSchema,
    completeness: exports.browserScenarioCompletenessSchema,
};
exports.browserScenarioStepSchema = zod_1.z.union([
    zod_1.z.strictObject(__assign(__assign({}, browserScenarioStepShape), { status: zod_1.z.literal("completed"), error: zod_1.z.null() })),
    zod_1.z.strictObject(__assign(__assign({}, browserScenarioStepShape), { status: zod_1.z.enum(["failed", "cancelled"]), error: zod_1.z.string() })),
]);
