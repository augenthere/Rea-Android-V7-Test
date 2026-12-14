"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.webExecutionSchema = exports.observeWebExecutionInputSchema = void 0;
var zod_1 = require("zod");
var jsonValue_js_1 = require("./jsonValue.js");
var webRuntime_js_1 = require("./webRuntime.js");
var browserObservationSchemas_js_1 = require("./browserObservationSchemas.js");
/** Explicit instrumentation request for one finite, externally driven execution window. */
exports.observeWebExecutionInputSchema = webRuntime_js_1.webRuntimeScopeSchema.extend({
    observation_ms: zod_1.z.number().int().min(1).max(2147483647).default(10000),
});
var rangeSchema = zod_1.z.object({
    start_offset: zod_1.z.number().int().min(0),
    end_offset: zod_1.z.number().int().min(0),
    count: zod_1.z.number().int().min(0),
    source_bounds: zod_1.z.enum(["verified", "unknown"]),
});
var functionSchema = zod_1.z.object({
    name: zod_1.z.string(),
    is_block_coverage: zod_1.z.boolean(),
    ranges: zod_1.z.array(rangeSchema),
});
/** Precise V8 ranges retain their nested structure and counts without summing them. */
exports.webExecutionSchema = zod_1.z.object({
    browser: browserObservationSchemas_js_1.browserVersionSchema,
    target: webRuntime_js_1.webRuntimeTargetSchema,
    window: zod_1.z.object({
        armed_at: zod_1.z.iso.datetime(),
        ended_at: zod_1.z.iso.datetime(),
        requested_ms: zod_1.z.number().int().min(1),
        end_reason: zod_1.z.enum([
            "window_elapsed",
            "document_changed",
            "target_terminated",
        ]),
        producer_started_seconds: zod_1.z.number().min(0),
        producer_sampled_seconds: zod_1.z.number().min(0).nullable(),
    }),
    coverage: zod_1.z.object({
        state: zod_1.z.enum(["captured", "unavailable"]),
        reason: zod_1.z.string().nullable(),
        offset_units: zod_1.z.literal("utf16-code-units"),
        end_offset: zod_1.z.literal("exclusive"),
        scripts: zod_1.z.array(zod_1.z.object({
            script_id: zod_1.z.string().min(1),
            reported_url: zod_1.z.string(),
            functions: zod_1.z.array(functionSchema),
        })),
        excluded_scripts: zod_1.z.number().int().min(0),
    }),
    requests: zod_1.z.array(zod_1.z.object({
        request_id: zod_1.z.string().min(1),
        url: zod_1.z.string(),
        method: zod_1.z.string(),
        timestamp_seconds: zod_1.z.number().min(0),
        initiator_type: zod_1.z.string(),
        reported_initiator: jsonValue_js_1.jsonObjectSchema,
        callsites: zod_1.z.array(webRuntime_js_1.webRuntimeLocationSchema),
        async_parent_ids: zod_1.z.array(zod_1.z.object({ id: zod_1.z.string(), debugger_id: zod_1.z.string().nullable() })),
        causal_attribution: zod_1.z.literal("unknown"),
    })),
    excluded_requests: zod_1.z.number().int().min(0),
    script_inventory: zod_1.z.object({
        main_document_scripts: zod_1.z.number().int().min(0),
        not_reported_script_ids: zod_1.z.array(zod_1.z.string().min(1)),
        coverage_absence: zod_1.z.literal("unknown"),
    }),
    sources: zod_1.z.array(webRuntime_js_1.webRuntimeSourceSchema),
    instrumentation: zod_1.z.object({
        resets_execution_counters: zod_1.z.literal(true),
        disables_optimized_execution: zod_1.z.literal(true),
        takes_one_resetting_sample: zod_1.z.boolean(),
        executes_selected_code: zod_1.z.literal(false),
        cleanup: zod_1.z.literal("confirmed"),
        page_ownership: zod_1.z.literal("external"),
    }),
    limitations: zod_1.z.array(zod_1.z.string()),
});
