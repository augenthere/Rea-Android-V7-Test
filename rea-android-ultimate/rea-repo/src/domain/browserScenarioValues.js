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
exports.browserScenarioCaptureSchema = exports.browserScenarioSecretSchema = exports.browserScenarioStorageSchema = exports.browserScenarioActionSchema = exports.browserScenarioEnvironmentSchema = exports.browserScenarioBrowserSchema = exports.browserScenarioUrlSchema = exports.browserScenarioValueSchema = exports.scenarioIdentifierSchema = void 0;
var zod_1 = require("zod");
var node_path_1 = require("node:path");
var stringPatterns_js_1 = require("./stringPatterns.js");
var localPath_js_1 = require("./localPath.js");
var browserNetworkEvidence_js_1 = require("./browserNetworkEvidence.js");
var browserScenarioCaptureValues_js_1 = require("./browserScenarioCaptureValues.js");
var browserScenarioCaptureLimits_js_1 = require("./browserScenarioCaptureLimits.js");
var browserObservation_js_1 = require("./browserObservation.js");
exports.scenarioIdentifierSchema = zod_1.z.string().regex(stringPatterns_js_1.IDENTIFIER_PATTERN);
var browserExecutablePathSchema = localPath_js_1.localPathStringSchema.refine(node_path_1.isAbsolute, {
    message: "executable_path must be an absolute local filesystem path (for example /opt/chromium/chrome or C:\\chromium\\chrome.exe)",
});
var browserScenarioBaseUrlSchema = zod_1.z
    .string()
    .min(1)
    .transform(function (value, context) {
    var url;
    try {
        url = new URL(value);
    }
    catch (cause) {
        // Invalid input is reported through the zod issue.
        void cause;
        context.addIssue({ code: "custom", message: "Invalid browser URL" });
        return zod_1.z.NEVER;
    }
    if ((url.protocol !== "http:" && url.protocol !== "https:") ||
        url.username !== "" ||
        url.password !== "") {
        context.addIssue({
            code: "custom",
            message: "Browser URLs must be HTTP(S) and omit credentials",
        });
        return zod_1.z.NEVER;
    }
    return url.toString();
});
exports.browserScenarioValueSchema = zod_1.z.discriminatedUnion("source", [
    zod_1.z.strictObject({
        source: zod_1.z.literal("literal"),
        value: zod_1.z.string(),
    }),
    zod_1.z.strictObject({
        source: zod_1.z.literal("secret"),
        secret_id: exports.scenarioIdentifierSchema,
    }),
]);
var queryEntrySchema = zod_1.z.strictObject({
    name: zod_1.z.string().min(1),
    value: exports.browserScenarioValueSchema,
});
/** URL with ordinary inline details and optional structured secret query references. */
exports.browserScenarioUrlSchema = zod_1.z.strictObject({
    url: browserScenarioBaseUrlSchema,
    query: zod_1.z.array(queryEntrySchema).default([]),
});
exports.browserScenarioBrowserSchema = zod_1.z.discriminatedUnion("mode", [
    zod_1.z.strictObject({
        mode: zod_1.z.literal("launch"),
        executable_path: browserExecutablePathSchema.describe("Absolute local filesystem path for the browser executable; relative paths are rejected."),
        headless: zod_1.z
            .boolean()
            .default(true)
            .describe("Run without a visible browser window; defaults to true and can be disabled when the host supports a display."),
    }),
    zod_1.z.strictObject({
        mode: zod_1.z.literal("connect"),
        cdp_endpoint: browserObservation_js_1.browserEndpointSchema,
        target_id: zod_1.z.string().trim().min(1),
    }),
]);
exports.browserScenarioEnvironmentSchema = zod_1.z
    .strictObject({
    viewport: zod_1.z
        .strictObject({
        width: zod_1.z.number().int().positive().default(1280),
        height: zod_1.z.number().int().positive().default(720),
        device_scale_factor: zod_1.z.number().positive().default(1),
    })
        .default({ width: 1280, height: 720, device_scale_factor: 1 }),
    locale: zod_1.z
        .string()
        .min(2)
        .regex(/^[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*$/u)
        .default("en-US")
        .describe("Formatting locale. Launch also sets navigator.language(s) and Accept-Language; connect retains the caller's page and request languages and reports this limitation."),
    timezone: zod_1.z
        .string()
        .min(1)
        .regex(/^[A-Za-z0-9_+\x2d]+(?:\x2f[A-Za-z0-9_+\x2d]+)*$/u)
        .default("UTC"),
    color_scheme: zod_1.z.enum(["light", "dark", "no-preference"]).default("light"),
    reduced_motion: zod_1.z.enum(["reduce", "no-preference"]).default("reduce"),
    service_workers: zod_1.z.enum(["allow", "block"]).default("block"),
})
    .default({
    viewport: { width: 1280, height: 720, device_scale_factor: 1 },
    locale: "en-US",
    timezone: "UTC",
    color_scheme: "light",
    reduced_motion: "reduce",
    service_workers: "block",
})
    .describe("Optional deterministic browser settings. Defaults to 1280x720, en-US, UTC, light mode, reduced motion, and blocked service workers.");
var locatorSchema = zod_1.z.discriminatedUnion("kind", [
    zod_1.z.strictObject({
        kind: zod_1.z.literal("test_id"),
        value: zod_1.z.string().min(1),
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("role"),
        role: zod_1.z.enum([
            "button",
            "checkbox",
            "combobox",
            "dialog",
            "link",
            "listbox",
            "menuitem",
            "option",
            "radio",
            "slider",
            "spinbutton",
            "switch",
            "tab",
            "textbox",
        ]),
        name: zod_1.z.string().min(1),
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("css"),
        selector: zod_1.z.string().min(1),
    }),
]);
var stepBase = {
    step_id: exports.scenarioIdentifierSchema,
    timeout_ms: zod_1.z
        .number()
        .int()
        .min(1)
        .optional()
        .describe("Optional action deadline in milliseconds; omitted means wait until completion or request cancellation."),
};
exports.browserScenarioActionSchema = zod_1.z.discriminatedUnion("action", [
    zod_1.z.strictObject(__assign(__assign({}, stepBase), { action: zod_1.z.literal("goto"), destination: exports.browserScenarioUrlSchema, wait_until: zod_1.z.enum(["commit", "domcontentloaded", "load"]) })),
    zod_1.z.strictObject(__assign(__assign({}, stepBase), { action: zod_1.z.literal("click"), locator: locatorSchema, button: zod_1.z.enum(["left", "middle", "right"]).default("left"), click_count: zod_1.z.number().int().positive().default(1) })),
    zod_1.z.strictObject(__assign(__assign({}, stepBase), { action: zod_1.z.literal("fill"), locator: locatorSchema, value: exports.browserScenarioValueSchema })),
    zod_1.z.strictObject(__assign(__assign({}, stepBase), { action: zod_1.z.literal("press"), locator: locatorSchema, key: zod_1.z.string().min(1) })),
    zod_1.z.strictObject(__assign(__assign({}, stepBase), { action: zod_1.z.literal("select_option"), locator: locatorSchema, value: exports.browserScenarioValueSchema })),
    zod_1.z.strictObject(__assign(__assign({}, stepBase), { action: zod_1.z.enum(["check", "uncheck"]), locator: locatorSchema })),
    zod_1.z.strictObject(__assign(__assign({}, stepBase), { action: zod_1.z.literal("wait_for"), locator: locatorSchema, state: zod_1.z.enum(["attached", "detached", "visible", "hidden"]) })),
    zod_1.z.strictObject({
        step_id: exports.scenarioIdentifierSchema,
        action: zod_1.z.literal("wait_for_timeout"),
        duration_ms: zod_1.z
            .number()
            .int()
            .min(1)
            .describe("Wait this many milliseconds; the wait ends early on cancellation."),
    }),
]);
var storageEntrySchema = zod_1.z.strictObject({
    name: zod_1.z.string().min(1),
    value: exports.browserScenarioValueSchema,
});
exports.browserScenarioStorageSchema = zod_1.z
    .strictObject({
    cookies: zod_1.z
        .array(zod_1.z.strictObject({
        name: zod_1.z.string().min(1),
        value: exports.browserScenarioValueSchema,
        destination: exports.browserScenarioUrlSchema,
        http_only: zod_1.z.boolean(),
        secure: zod_1.z.boolean(),
        same_site: zod_1.z.enum(["Strict", "Lax", "None"]),
    }))
        .default([]),
    local_storage: zod_1.z
        .array(zod_1.z.strictObject({
        origin: browserObservation_js_1.browserOriginSchema,
        entries: zod_1.z.array(storageEntrySchema),
    }))
        .default([]),
    session_storage: zod_1.z
        .array(zod_1.z.strictObject({
        origin: browserObservation_js_1.browserOriginSchema,
        entries: zod_1.z.array(storageEntrySchema),
    }))
        .default([]),
})
    .default({ cookies: [], local_storage: [], session_storage: [] })
    .describe("Optional initial cookies, local storage, or session storage. Defaults to empty; every supplied value and origin must be declared and within the allowed origins.");
exports.browserScenarioSecretSchema = zod_1.z.strictObject({
    secret_id: exports.scenarioIdentifierSchema,
    environment_variable: zod_1.z
        .string()
        .min(1)
        .refine(function (name) { return !name.includes("=") && !name.includes("\0"); }, "Environment variable names cannot contain '=' or NUL"),
});
var snapshotKindSchema = zod_1.z.enum([
    "screenshot",
    "dom",
    "accessibility",
    "url",
    "history",
    "storage",
]);
exports.browserScenarioCaptureSchema = zod_1.z
    .strictObject({
    after_each_step: zod_1.z.array(snapshotKindSchema).default([]),
    at_end: zod_1.z.array(snapshotKindSchema).default(["url"]),
    events: zod_1.z.array(browserScenarioCaptureValues_js_1.browserScenarioEventFamilySchema).default([]),
    network: browserNetworkEvidence_js_1.browserNetworkContentSelectionSchema,
    limits: browserScenarioCaptureLimits_js_1.browserScenarioCaptureLimitsSchema.default(browserScenarioCaptureLimits_js_1.DEFAULT_BROWSER_SCENARIO_CAPTURE_LIMITS),
})
    .default({
    after_each_step: [],
    at_end: ["url"],
    events: [],
    network: {
        request_body: false,
        response_body: false,
        header_values: false,
    },
    limits: browserScenarioCaptureLimits_js_1.DEFAULT_BROWSER_SCENARIO_CAPTURE_LIMITS,
})
    .describe("Optional retained artifacts and event families. Defaults to only a final sanitized URL; request screenshots, DOM, accessibility, history, storage, and event capture explicitly.");
