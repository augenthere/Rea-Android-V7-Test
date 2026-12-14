"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.webObservationSessionSchema = exports.observeWebSessionInputSchema = void 0;
var zod_1 = require("zod");
var browserObservation_js_1 = require("./browserObservation.js");
var browserCompleteness_js_1 = require("./browserCompleteness.js");
var browserObservationSchemas_js_1 = require("./browserObservationSchemas.js");
/** Input for a navigation-aware browser observation window. */
exports.observeWebSessionInputSchema = zod_1.z.strictObject({
    cdp_endpoint: browserObservation_js_1.browserObservationEndpointSchema,
    allowed_origins: browserObservation_js_1.browserAllowedOriginsSchema,
    target_id: zod_1.z.string().trim().min(1),
    observation_ms: zod_1.z.number().int().min(1).default(10000),
});
var timelineEventSchema = zod_1.z.object({
    sequence: zod_1.z.number().int().min(1),
    type: zod_1.z.enum([
        "navigation_requested",
        "navigation_committed",
        "same_origin_reload",
        "same_document_navigation",
        "redirect",
        "load_failed",
        "lifecycle",
        "target_terminated",
    ]),
    timestamp: zod_1.z.number().min(0),
    frame_id: zod_1.z.string().nullable(),
    loader_id: zod_1.z.string().nullable(),
    request_id: zod_1.z.string().nullable(),
    url: zod_1.z.string().nullable(),
    destination_scope: zod_1.z
        .enum(["approved", "outside_policy", "unsupported"])
        .nullable(),
    detail: zod_1.z.string().nullable(),
});
/** Navigation-aware session result for external user actions. */
exports.webObservationSessionSchema = zod_1.z.object({
    browser: browserObservationSchemas_js_1.browserVersionSchema,
    target: zod_1.z.object({
        target_id: zod_1.z.string(),
        initial_url: zod_1.z.string(),
        final_url: zod_1.z.string().nullable(),
    }),
    window: zod_1.z.object({
        armed_at: zod_1.z.iso.datetime(),
        ended_at: zod_1.z.iso.datetime(),
        requested_ms: zod_1.z.number().int().min(1),
        end_reason: zod_1.z.enum([
            "window_elapsed",
            "target_left_scope",
            "target_terminated",
        ]),
    }),
    timeline: zod_1.z.array(timelineEventSchema),
    completeness: browserCompleteness_js_1.browserCompletenessSchema,
    limitations: zod_1.z.array(zod_1.z.string()),
});
