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
exports.javascriptRuntimeObservationSchema = exports.javascriptRuntimeTargetListSchema = exports.javascriptRuntimeTargetLocationSchema = exports.javascriptRuntimeUnresolvedLocationSchema = exports.javascriptRuntimeLocationSchema = exports.javascriptRuntimeVersionSchema = exports.observeJavaScriptRuntimeInputSchema = exports.javascriptRuntimeKindSchema = exports.listJavaScriptRuntimeTargetsInputSchema = void 0;
var zod_1 = require("zod");
var browserObservation_js_1 = require("../browserObservation.js");
var digests_js_1 = require("../digests.js");
var observationTextSchema = zod_1.z.string().min(1);
var runtimeEndpoint = {
    inspector_endpoint: browserObservation_js_1.browserEndpointSchema,
};
/** Input for listing targets exposed by an explicit Node/Electron Inspector endpoint. */
exports.listJavaScriptRuntimeTargetsInputSchema = zod_1.z.strictObject(__assign({}, runtimeEndpoint));
exports.javascriptRuntimeKindSchema = zod_1.z.enum([
    "node",
    "electron-main",
    "electron-preload",
    "electron-renderer",
]);
var observedJavaScriptRuntimeKindSchema = exports.javascriptRuntimeKindSchema.or(zod_1.z.literal("unknown"));
/** Input for one passive attach-only V8 Inspector observation. */
exports.observeJavaScriptRuntimeInputSchema = zod_1.z.strictObject(__assign(__assign({}, runtimeEndpoint), { target_id: zod_1.z.string().trim().min(1), runtime_kind: exports.javascriptRuntimeKindSchema.optional(), observation_ms: zod_1.z.number().int().min(0).default(100) }));
exports.javascriptRuntimeVersionSchema = zod_1.z.strictObject({
    product: zod_1.z.string().min(1),
    protocol_version: zod_1.z.string().min(1),
    v8_version: zod_1.z.string().nullable(),
});
exports.javascriptRuntimeLocationSchema = zod_1.z.discriminatedUnion("kind", [
    zod_1.z.strictObject({
        kind: zod_1.z.literal("file"),
        file_path: zod_1.z.string().min(1),
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("url"),
        origin: zod_1.z.string().min(1),
        sanitized_url: zod_1.z.string().min(1),
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("builtin"),
        specifier: zod_1.z.string().min(1),
    }),
]);
/** Discovery metadata can identify an endpoint target without verifying its file location. */
exports.javascriptRuntimeUnresolvedLocationSchema = zod_1.z.strictObject({
    kind: zod_1.z.literal("unresolved"),
    reported_url: zod_1.z
        .string()
        .describe("Raw Inspector URL, which may be empty for anonymous or evaluated code."),
    reason: zod_1.z.enum([
        "unverifiable-file-location",
        "location-authorization-not-attempted",
    ]),
});
/** Verified locations and explicitly unresolved discovery metadata. */
exports.javascriptRuntimeTargetLocationSchema = zod_1.z.union([
    exports.javascriptRuntimeLocationSchema,
    exports.javascriptRuntimeUnresolvedLocationSchema,
]);
var javascriptRuntimeTargetSchema = zod_1.z.strictObject({
    target_id: zod_1.z.string().min(1),
    protocol_type: zod_1.z.string().min(1),
    attached: zod_1.z
        .boolean()
        .nullable()
        .describe("Discovery-reported debugger attachment state; null means unknown"),
    location: exports.javascriptRuntimeTargetLocationSchema,
});
/** Complete V8 Inspector target inventory exposed by the selected endpoint. */
exports.javascriptRuntimeTargetListSchema = zod_1.z.strictObject({
    runtime: exports.javascriptRuntimeVersionSchema,
    targets: zod_1.z.array(javascriptRuntimeTargetSchema),
    excluded: zod_1.z.strictObject({
        unsupported_location: zod_1.z.number().int().min(0),
        unconnectable: zod_1.z.number().int().min(0),
    }),
    limitations: zod_1.z.array(observationTextSchema),
});
var javascriptRuntimeScriptSchema = zod_1.z.strictObject({
    script_key: (0, digests_js_1.prefixedDigestSchema)("v8_script"),
    location: exports.javascriptRuntimeTargetLocationSchema,
    execution_context_key: zod_1.z.string().nullable(),
    cdp_hash: zod_1.z.string().nullable(),
    length: zod_1.z
        .number()
        .int()
        .min(0)
        .nullable()
        .describe("Producer-reported script length; null when unavailable."),
    is_module: zod_1.z
        .boolean()
        .nullable()
        .describe("Producer-reported module classification; null when unavailable."),
    status: zod_1.z.literal("observed-loaded"),
});
var javascriptRuntimeContextSchema = zod_1.z.strictObject({
    context_key: zod_1.z.string().min(1),
    state: zod_1.z.enum(["created", "destroyed", "cleared"]),
    name: zod_1.z.string().nullable(),
    origin: zod_1.z.string().nullable(),
});
/** Deterministic passive script/context snapshot from one bounded window. */
exports.javascriptRuntimeObservationSchema = zod_1.z.strictObject({
    runtime: exports.javascriptRuntimeVersionSchema,
    target: javascriptRuntimeTargetSchema.extend({
        runtime_kind: observedJavaScriptRuntimeKindSchema,
        runtime_kind_authority: zod_1.z.enum([
            "caller-declared-unverified",
            "not-declared",
        ]),
    }),
    capture: zod_1.z.strictObject({
        observation_ms: zod_1.z.number().int().min(0),
        events_observed: zod_1.z.number().int().min(0),
        events_retained: zod_1.z.number().int().min(0),
        events_dropped: zod_1.z.number().int().min(0),
        metadata_bytes_retained: zod_1.z.number().int().min(0),
        truncated: zod_1.z.boolean(),
        truncation_reasons: zod_1.z.array(observationTextSchema),
    }),
    scripts: zod_1.z.strictObject({
        items: zod_1.z.array(javascriptRuntimeScriptSchema),
        observed_total: zod_1.z.number().int().min(0),
        excluded: zod_1.z.strictObject({
            unsupported_location: zod_1.z.number().int().min(0),
            invalid_protocol_value: zod_1.z.number().int().min(0),
        }),
    }),
    execution_contexts: zod_1.z.array(javascriptRuntimeContextSchema),
    directly_observed: zod_1.z.array(observationTextSchema),
    unavailable_without_instrumentation: zod_1.z.array(observationTextSchema),
    unknowns: zod_1.z.array(observationTextSchema),
    limitations: zod_1.z.array(observationTextSchema),
});
