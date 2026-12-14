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
exports.electronPageInspectionSchema = exports.electronTargetListSchema = exports.inspectElectronPageInputSchema = exports.listElectronTargetsInputSchema = void 0;
var zod_1 = require("zod");
var browserCompleteness_js_1 = require("../browserCompleteness.js");
var browserObservation_js_1 = require("../browserObservation.js");
var browserObservationSchemas_js_1 = require("../browserObservationSchemas.js");
var webContentArtifact_js_1 = require("../webContentArtifact.js");
var digests_js_1 = require("../digests.js");
var approvedElectronInput = {
    cdp_endpoint: browserObservation_js_1.browserEndpointSchema,
};
/** Input for listing local file:// page targets from an explicit Electron CDP endpoint. */
exports.listElectronTargetsInputSchema = zod_1.z.strictObject(__assign({}, approvedElectronInput));
/** Input for passive structural inspection of one Electron file page. */
var inspectElectronPageFacts = __assign(__assign({}, approvedElectronInput), { target_id: zod_1.z.string().trim().min(1), observation_ms: zod_1.z.number().int().min(0).default(100) });
exports.inspectElectronPageInputSchema = zod_1.z.union([
    zod_1.z.strictObject(__assign(__assign({}, inspectElectronPageFacts), { include_script_sources: zod_1.z.literal(false).default(false) })),
    zod_1.z.strictObject(__assign(__assign({}, inspectElectronPageFacts), { include_script_sources: zod_1.z.literal(true) })),
]);
var electronTargetSchema = zod_1.z.object({
    target_id: zod_1.z.string(),
    type: zod_1.z.string(),
    title: zod_1.z.string(),
    file_path: zod_1.z.string(),
    attached: zod_1.z
        .boolean()
        .nullable()
        .describe("Discovery-reported debugger attachment state; null means unknown"),
});
/** Complete local file target inventory from one Electron CDP endpoint. */
exports.electronTargetListSchema = zod_1.z.object({
    browser: browserObservationSchemas_js_1.browserVersionSchema,
    targets: zod_1.z.array(electronTargetSchema),
    excluded: zod_1.z.object({
        unsupported_url: zod_1.z.number().int().min(0),
        non_page: zod_1.z.number().int().min(0),
    }),
    limitations: zod_1.z.array(zod_1.z.string()),
});
var electronSourceSchema = zod_1.z.discriminatedUnion("included", [
    zod_1.z.object({ included: zod_1.z.literal(false), reason: zod_1.z.string() }),
    zod_1.z.object({ included: zod_1.z.literal(true), artifact: webContentArtifact_js_1.webTextArtifactSchema }),
]);
/** Provider-neutral passive Electron file-page structure and script inventory. */
exports.electronPageInspectionSchema = zod_1.z.object({
    browser: browserObservationSchemas_js_1.browserVersionSchema,
    target: electronTargetSchema,
    capture_window: zod_1.z.object({
        started_at: zod_1.z.iso.datetime(),
        ended_at: zod_1.z.iso.datetime(),
        observation_ms: zod_1.z.number().int().min(0),
    }),
    completeness: browserCompleteness_js_1.browserCompletenessSchema,
    frames: zod_1.z.array(zod_1.z.object({
        frame_id: zod_1.z.string(),
        parent_frame_id: zod_1.z.string().nullable(),
        file_path: zod_1.z.string(),
    })),
    dom: zod_1.z.object({
        total_nodes: zod_1.z.number().int().min(0),
        nodes: zod_1.z.array(zod_1.z.object({
            index: zod_1.z.number().int().min(0),
            parent_index: zod_1.z.number().int().min(-1),
            node_type: zod_1.z.number().int().min(0),
            node_name: zod_1.z.string(),
            node_value_length: zod_1.z.number().int().min(0),
            attribute_names: zod_1.z.array(zod_1.z.string()),
        })),
    }),
    scripts: zod_1.z.object({
        total: zod_1.z.number().int().min(0),
        items: zod_1.z.array(zod_1.z.object({
            script_key: (0, digests_js_1.prefixedDigestSchema)("electron_script"),
            frame_id: zod_1.z.string().nullable().default(null),
            file_path: zod_1.z.string(),
            cdp_hash: zod_1.z
                .string()
                .nullable()
                .describe("Producer-reported script hash; null when unavailable."),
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
            language: zod_1.z.string().nullable(),
            source: electronSourceSchema,
        })),
    }),
    resources: zod_1.z.array(zod_1.z.object({
        resource_key: (0, digests_js_1.prefixedDigestSchema)("electron_resource"),
        file_path: zod_1.z.string(),
        type: zod_1.z.string(),
        mime_type: zod_1.z.string(),
        content_size: zod_1.z.number().min(0).nullable(),
    })),
    workers: zod_1.z
        .array(zod_1.z.object({
        target_id: zod_1.z.string().min(1),
        type: zod_1.z.string().min(1),
        file_path: zod_1.z.string(),
        attached: zod_1.z.boolean(),
        opener_target_id: zod_1.z.string().min(1).nullable(),
        parent_frame_id: zod_1.z.string().min(1).nullable(),
    }))
        .default([]),
    limitations: zod_1.z.array(zod_1.z.string()),
});
