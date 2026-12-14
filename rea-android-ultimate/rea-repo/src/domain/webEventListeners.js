"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.webEventListenersSchema = exports.inspectWebEventListenersInputSchema = void 0;
var zod_1 = require("zod");
var webRuntime_js_1 = require("./webRuntime.js");
var browserObservationSchemas_js_1 = require("./browserObservationSchemas.js");
/** Inspect listeners registered directly on the first main-document CSS match. */
exports.inspectWebEventListenersInputSchema = webRuntime_js_1.webRuntimeScopeSchema.extend({
    selector: zod_1.z.string().min(1),
});
/** A listener declaration and its source location do not establish that it ran. */
exports.webEventListenersSchema = zod_1.z.object({
    browser: browserObservationSchemas_js_1.browserVersionSchema,
    target: webRuntime_js_1.webRuntimeTargetSchema,
    inspected_at: zod_1.z.iso.datetime(),
    selected_node: zod_1.z.object({
        selector: zod_1.z.string(),
        match: zod_1.z.enum(["found", "not_found"]),
        backend_node_id: zod_1.z.number().int().min(1).nullable(),
    }),
    listeners: zod_1.z.array(zod_1.z.object({
        type: zod_1.z.string(),
        use_capture: zod_1.z.boolean(),
        passive: zod_1.z.boolean(),
        once: zod_1.z.boolean(),
        location: webRuntime_js_1.webRuntimeLocationSchema,
        execution: zod_1.z.literal("unknown"),
    })),
    sources: zod_1.z.array(webRuntime_js_1.webRuntimeSourceSchema),
    cleanup: zod_1.z.literal("confirmed"),
    limitations: zod_1.z.array(zod_1.z.string()),
});
