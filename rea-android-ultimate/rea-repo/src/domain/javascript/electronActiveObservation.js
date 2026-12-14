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
exports.electronActiveObservationResultSchema = exports.electronActiveTimelineEventSchema = exports.electronActiveObservationInputSchema = void 0;
var zod_1 = require("zod");
var node_path_1 = require("node:path");
var localPath_js_1 = require("../localPath.js");
var pathInputSchema = localPath_js_1.localPathStringSchema.refine(node_path_1.isAbsolute, {
    message: "Electron executable, application, and root paths must be absolute local filesystem paths (for example /Applications/Electron.app/Contents/MacOS/Electron)",
});
var absolutePathSchema = zod_1.z
    .string()
    .min(1)
    .refine(function (value) {
    return value.startsWith("/") ||
        /^[A-Za-z]:[\\/]/u.test(value) ||
        value.startsWith("\\\\");
}, "provider path must be absolute");
var windowIndexSchema = zod_1.z.number().int().min(0);
var deepLinkUrlSchema = zod_1.z
    .string()
    .min(1)
    .refine(function (value) {
    try {
        return new URL(value).protocol.length > 0;
    }
    catch (cause) {
        // Invalid input fails the refinement.
        void cause;
        return false;
    }
}, "deep-link url must be an absolute URL");
var actionSchema = zod_1.z.discriminatedUnion("kind", [
    zod_1.z.strictObject({
        step_id: zod_1.z.string().min(1),
        kind: zod_1.z.literal("click"),
        selector: zod_1.z.string().min(1),
        window_index: windowIndexSchema.default(0),
    }),
    zod_1.z.strictObject({
        step_id: zod_1.z.string().min(1),
        kind: zod_1.z.literal("wait"),
        duration_ms: zod_1.z.number().int().min(0),
        window_index: windowIndexSchema.optional(),
    }),
    zod_1.z.strictObject({
        step_id: zod_1.z.string().min(1),
        kind: zod_1.z.literal("renderer-reload"),
        window_index: windowIndexSchema.default(0),
    }),
    zod_1.z.strictObject({
        step_id: zod_1.z.string().min(1),
        kind: zod_1.z.literal("renderer-crash"),
        window_index: windowIndexSchema.default(0),
    }),
    zod_1.z.strictObject({
        step_id: zod_1.z.string().min(1),
        kind: zod_1.z.literal("deep-link"),
        delivery: zod_1.z.enum(["open-url", "second-instance"]),
        url: deepLinkUrlSchema,
    }),
]);
/** Input for one explicit, provider-owned Electron runtime experiment. */
exports.electronActiveObservationInputSchema = zod_1.z.strictObject({
    executable_path: pathInputSchema.describe("Absolute local filesystem path for the Electron executable; relative paths are rejected."),
    application_path: pathInputSchema.describe("Absolute local filesystem path for the Electron application; relative paths are rejected."),
    application_root: pathInputSchema
        .optional()
        .describe("Absolute local filesystem root for application-relative paths; omit to derive it from the application path. Relative paths are rejected."),
    args: zod_1.z
        .array(zod_1.z
        .string()
        .regex(/^[^\x00]*$/u, "Electron arguments must not contain NUL"))
        .default([]),
    actions: zod_1.z.array(actionSchema).default([]),
});
/** Canonical active Electron event shared by the hook boundary and public timeline. */
exports.electronActiveTimelineEventSchema = zod_1.z.strictObject({
    sequence: zod_1.z.number().int().min(1),
    correlation_id: zod_1.z.string().nullable(),
    kind: zod_1.z.enum([
        "main-handler-invocation",
        "main-event-invocation",
        "ipc-observation-gap",
        "utility-process-fork",
        "utility-process-message",
        "ipc-main-to-renderer",
        "ipc-utility-to-main",
        "ipc-renderer-send",
        "ipc-renderer-invoke",
        "ipc-renderer-post-message",
        "app-lifecycle",
        "window-lifecycle",
        "web-contents-lifecycle",
        "navigation",
        "shell-attempt",
        "process-lifecycle",
        "permission",
        "popup-attempt",
        "download",
        "protocol",
        "preload",
        "native-addon",
        "updater",
        "error",
    ]),
    event: zod_1.z.string().nullable(),
    phase: zod_1.z.enum(["attempted", "completed", "blocked", "failed", "observed"]),
    channel: zod_1.z.string().nullable(),
    direction: zod_1.z
        .enum([
        "renderer-to-main",
        "main-to-renderer",
        "main-to-utility",
        "utility-to-main",
    ])
        .nullable(),
    sender: zod_1.z.string().nullable(),
    receiver: zod_1.z.string().nullable(),
    frame: zod_1.z.string().nullable(),
    target: zod_1.z.string().nullable(),
    argument_shapes: zod_1.z.array(zod_1.z.string()),
    result_shape: zod_1.z.string().nullable(),
    process_type: zod_1.z.string().nullable(),
    source: zod_1.z.string(),
    capture_method: zod_1.z.enum(["api-wrapper", "event-emitter", "process-hook"]),
    artifact_path: zod_1.z.string().nullable(),
    artifact_sha256: zod_1.z
        .string()
        .regex(/^[a-f0-9]{64}$/u)
        .nullable(),
    error: zod_1.z.boolean(),
});
var ipcEventSchema = exports.electronActiveTimelineEventSchema.extend({
    kind: zod_1.z.enum([
        "main-handler-invocation",
        "main-event-invocation",
        "utility-process-fork",
        "utility-process-message",
        "ipc-main-to-renderer",
        "ipc-utility-to-main",
        "ipc-renderer-send",
        "ipc-renderer-invoke",
        "ipc-renderer-post-message",
    ]),
});
var processMetricSchema = zod_1.z.strictObject({
    pid: zod_1.z.number().int().min(1),
    type: zod_1.z.string().min(1),
    name: zod_1.z.string().nullable(),
    service_name: zod_1.z.string().nullable(),
});
var windowResultSchema = zod_1.z.strictObject({
    window_id: zod_1.z.string(),
    web_contents_id: zod_1.z.string(),
    url: zod_1.z.string(),
    title: zod_1.z.string(),
    visible: zod_1.z.boolean().nullable(),
    destroyed: zod_1.z.boolean(),
});
var coverageSchema = zod_1.z.strictObject({
    status: zod_1.z.enum([
        "complete",
        "partial_attach",
        "hook_conflict",
        "target_exited",
        "cleanup_failed",
    ]),
    observed_event_families: zod_1.z.array(zod_1.z.string()),
    unavailable_event_families: zod_1.z.array(zod_1.z.string()),
    observed_roles: zod_1.z.array(zod_1.z.string()),
    pre_capture_activity: zod_1.z.literal("unavailable"),
});
var actionResultContextShape = {
    step_id: zod_1.z.string().min(1),
    kind: zod_1.z.enum([
        "click",
        "wait",
        "renderer-reload",
        "renderer-crash",
        "deep-link",
    ]),
    window_index: windowIndexSchema.nullable(),
    target: zod_1.z.string().nullable(),
    elapsed_ms: zod_1.z.number().int().min(0),
};
var actionResultSchema = zod_1.z.discriminatedUnion("status", [
    zod_1.z.strictObject(__assign(__assign({}, actionResultContextShape), { status: zod_1.z.literal("completed"), error: zod_1.z.null() })),
    zod_1.z.strictObject(__assign(__assign({}, actionResultContextShape), { status: zod_1.z.enum(["failed", "cancelled"]), error: zod_1.z.string() })),
]);
/** Result of a provider-owned Electron runtime experiment. */
exports.electronActiveObservationResultSchema = zod_1.z.strictObject({
    application: zod_1.z.strictObject({
        executable_path: absolutePathSchema,
        application_path: absolutePathSchema,
        electron_version: zod_1.z.string().min(1),
        process_ownership: zod_1.z.literal("provider-owned"),
        cleanup: zod_1.z.literal("terminated-owned-process"),
    }),
    actions: zod_1.z.array(actionResultSchema),
    windows: zod_1.z.array(windowResultSchema),
    processes: zod_1.z.strictObject({
        items: zod_1.z.array(processMetricSchema),
    }),
    ipc: zod_1.z.strictObject({
        events: zod_1.z.array(ipcEventSchema),
        observed: zod_1.z.number().int().min(0),
        dropped: zod_1.z.number().int().min(0),
    }),
    timeline: zod_1.z.strictObject({
        events: zod_1.z.array(exports.electronActiveTimelineEventSchema),
        observed: zod_1.z.number().int().min(0),
        dropped: zod_1.z.number().int().min(0),
    }),
    retention: zod_1.z.strictObject({
        budget_bytes: zod_1.z.number().int().min(0),
        estimated_retained_bytes: zod_1.z.number().int().min(0),
        event_serialized_byte_upper_bound: zod_1.z.number().int().min(0),
        retained: zod_1.z.number().int().min(0),
        dropped: zod_1.z.number().int().min(0),
        dropped_event_families: zod_1.z.array(zod_1.z.strictObject({
            family: zod_1.z.string().min(1),
            count: zod_1.z.number().int().min(1),
        })),
        dropped_event_roles: zod_1.z.array(zod_1.z.strictObject({
            role: zod_1.z.string().min(1),
            count: zod_1.z.number().int().min(1),
        })),
        observed_ipc: zod_1.z.number().int().min(0),
        dropped_ipc: zod_1.z.number().int().min(0),
        observed_runtime: zod_1.z.number().int().min(0),
        dropped_runtime: zod_1.z.number().int().min(0),
    }),
    coverage: coverageSchema,
    limitations: zod_1.z.array(zod_1.z.string()),
});
