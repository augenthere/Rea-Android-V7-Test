"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WEB_RUNTIME_LIMITS = exports.webRuntimeTargetSchema = exports.webRuntimeLocationSchema = exports.webRuntimeSourceSchema = exports.webRuntimeScopeSchema = void 0;
var zod_1 = require("zod");
var browserObservation_js_1 = require("./browserObservation.js");
var jsonValue_js_1 = require("./jsonValue.js");
// CDP positions are zero-based and relative to the resource named by url.
// With a script ID that is the script's enclosing resource: the script file,
// or the HTML document for an inline script. An empty script ID marks a
// position a request initiator reported, such as parser markup or a module
// import in a script file; it still locates url, but has no session-script
// association to join captured source or resource_start.
// trace_web_source_location takes one-based, script-relative lines, so the
// advertised units keep callers from passing a position off by one or by an
// inline script's offset.
var SCRIPT_ID = "CDP session script ID; empty for a position a request initiator reported, which has no session-script association for joining captured source or resource_start.";
var RESOURCE_LINE = "Zero-based line in the resource named by url, as reported by CDP: the script file for an external script (including a module-import initiator), or the HTML document for an inline script or parser markup.";
var RESOURCE_COLUMN = "Zero-based UTF-16 column on that line of the resource named by url, as reported by CDP.";
var START_LINE = "Zero-based line where the script text starts in its enclosing resource (the HTML document for an inline script).";
var START_COLUMN = "Zero-based UTF-16 column where the script text starts on that line of its enclosing resource.";
/** Scope for one externally owned page; omitted origins select its current origin. */
exports.webRuntimeScopeSchema = zod_1.z.strictObject({
    cdp_endpoint: browserObservation_js_1.browserEndpointSchema,
    allowed_origins: browserObservation_js_1.browserAllowedOriginsSchema,
    target_id: zod_1.z.string().min(1),
});
/** Source evidence is bound by the selected CDP session's script ID, never URL equality. */
exports.webRuntimeSourceSchema = zod_1.z.object({
    script_id: zod_1.z.string().min(1),
    url: zod_1.z.string(),
    execution_context_id: zod_1.z.number().int().nullable(),
    reported_execution_context: jsonValue_js_1.jsonObjectSchema.nullable(),
    reported_script_context_aux_data: jsonValue_js_1.jsonObjectSchema.nullable(),
    frame_id: zod_1.z.string().nullable(),
    producer_hash: zod_1.z.string().nullable(),
    source_map_url: zod_1.z.string().nullable(),
    has_source_url: zod_1.z.boolean().nullable(),
    language: zod_1.z.string().nullable(),
    resource_start: zod_1.z
        .object({
        line_number: zod_1.z.number().int().min(0).describe(START_LINE),
        column_number: zod_1.z.number().int().min(0).describe(START_COLUMN),
    })
        .nullable(),
    source: zod_1.z.discriminatedUnion("state", [
        zod_1.z.object({
            state: zod_1.z.literal("captured"),
            text: zod_1.z.string(),
            sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
            utf8_bytes: zod_1.z.number().int().min(0),
            utf16_units: zod_1.z.number().int().min(0),
        }),
        zod_1.z.object({
            state: zod_1.z.enum(["unavailable", "excluded"]),
            reason: zod_1.z.string().min(1),
        }),
    ]),
});
/** Producer callsite coordinates are zero-based resource lines and UTF-16 columns. */
exports.webRuntimeLocationSchema = zod_1.z.object({
    script_id: zod_1.z.string().describe(SCRIPT_ID),
    url: zod_1.z.string().nullable(),
    line_number: zod_1.z.number().int().min(0).describe(RESOURCE_LINE),
    column_number: zod_1.z.number().int().min(0).nullable().describe(RESOURCE_COLUMN),
    function_name: zod_1.z.string().nullable(),
    source_association: zod_1.z.enum(["script_id", "unknown"]),
});
/** Common identity for a selected live page document. */
exports.webRuntimeTargetSchema = zod_1.z.object({
    target_id: zod_1.z.string().min(1),
    origin: zod_1.z.string().min(1),
    initial_url: zod_1.z.string(),
    frame_id: zod_1.z.string().min(1),
    loader_id: zod_1.z.string().nullable(),
});
/** Complete runtime evidence has explicit byte budgets rather than silent item truncation. */
exports.WEB_RUNTIME_LIMITS = {
    protocolBytes: 64 * 1024 * 1024,
    retainedEventBytes: 8 * 1024 * 1024,
    sourceBytes: 32 * 1024 * 1024,
    commandTimeoutMs: 20000,
    cleanupTimeoutMs: 5000,
};
