"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.webPageInspectionSchema = exports.browserTargetListSchema = exports.browserVersionSchema = void 0;
var zod_1 = require("zod");
var browserCompleteness_js_1 = require("./browserCompleteness.js");
var webContentArtifact_js_1 = require("./webContentArtifact.js");
var jsonShape_js_1 = require("./jsonShape.js");
var digests_js_1 = require("./../domain/digests.js");
/** Shared CDP/browser version identity carried on observation Evidence. */
exports.browserVersionSchema = zod_1.z.object({
    product: zod_1.z.string(),
    protocol_version: zod_1.z.string(),
    revision: zod_1.z.string(),
    user_agent: zod_1.z.string(),
    js_version: zod_1.z.string(),
});
var browserTargetSchema = zod_1.z.object({
    target_id: zod_1.z.string(),
    type: zod_1.z.string(),
    title: zod_1.z.string(),
    url: zod_1.z.string(),
    origin: zod_1.z.string(),
    attached: zod_1.z
        .boolean()
        .nullable()
        .describe("Discovery-reported debugger attachment state; null means unknown"),
});
/** Complete policy-filtered browser target discovery result. */
exports.browserTargetListSchema = zod_1.z.object({
    browser: exports.browserVersionSchema,
    targets: zod_1.z.array(browserTargetSchema),
    excluded: zod_1.z.object({
        disallowed_origin: zod_1.z.number().int().min(0),
        unsupported_url: zod_1.z.number().int().min(0),
        non_page: zod_1.z.number().int().min(0),
    }),
    limitations: zod_1.z.array(zod_1.z.string()),
});
var browserFrameSchema = zod_1.z.object({
    frame_id: zod_1.z.string(),
    parent_frame_id: zod_1.z.string().nullable(),
    url: zod_1.z.string(),
    origin: zod_1.z.string().nullable(),
});
var browserDomNodeSchema = zod_1.z.object({
    index: zod_1.z.number().int().min(0),
    parent_index: zod_1.z.number().int().min(-1),
    node_type: zod_1.z.number().int().min(0),
    node_name: zod_1.z.string(),
    node_value_length: zod_1.z.number().int().min(0),
    attribute_names: zod_1.z.array(zod_1.z.string()),
});
var browserAxNodeSchema = zod_1.z.object({
    node_id: zod_1.z.string(),
    parent_id: zod_1.z.string().nullable(),
    role: zod_1.z.string().nullable(),
    name: zod_1.z.string().nullable(),
    description: zod_1.z.string().nullable(),
    ignored: zod_1.z.boolean(),
    states: zod_1.z
        .array(zod_1.z.object({
        name: zod_1.z.string(),
        value: zod_1.z.union([zod_1.z.boolean(), zod_1.z.number(), zod_1.z.string()]),
    }))
        .default([]),
});
var browserScriptSourceSchema = zod_1.z.discriminatedUnion("included", [
    zod_1.z.object({ included: zod_1.z.literal(false), reason: zod_1.z.string() }),
    zod_1.z.object({
        included: zod_1.z.literal(true),
        artifact: webContentArtifact_js_1.webTextArtifactSchema,
    }),
]);
var browserResourceReconciliationSchema = zod_1.z.discriminatedUnion("status", [
    zod_1.z.object({ status: zod_1.z.literal("exact"), resource_key: zod_1.z.string() }),
    zod_1.z.object({
        status: zod_1.z.literal("ambiguous"),
        candidate_resource_keys: zod_1.z.array(zod_1.z.string()),
    }),
    zod_1.z.object({
        status: zod_1.z.literal("unmatched"),
        reason: zod_1.z.literal("no_exact_sanitized_url"),
    }),
]);
var browserScriptSchema = zod_1.z.object({
    script_key: zod_1.z.string().regex(/^scr_[a-f0-9]{64}(?:_[0-9]+)?$/u),
    frame_id: zod_1.z.string().nullable().default(null),
    url: zod_1.z.string(),
    origin: zod_1.z.string().nullable(),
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
    source_map_url: zod_1.z.string().nullable(),
    resource_reconciliation: browserResourceReconciliationSchema,
    source: browserScriptSourceSchema,
});
var browserResourceSchema = zod_1.z.object({
    resource_key: (0, digests_js_1.prefixedDigestSchema)("res"),
    url: zod_1.z.string(),
    origin: zod_1.z.string().nullable(),
    type: zod_1.z.string(),
    mime_type: zod_1.z.string(),
    content_size: zod_1.z.number().min(0).nullable(),
});
var browserNetworkRequestSchema = zod_1.z.object({
    request_id: zod_1.z.string(),
    url: zod_1.z.string(),
    origin: zod_1.z.string().nullable(),
    method: zod_1.z.string(),
    resource_type: zod_1.z.string().nullable(),
    status: zod_1.z.number().nullable(),
    mime_type: zod_1.z.string().nullable(),
    encoded_data_length: zod_1.z.number().min(0).nullable(),
    redirects: zod_1.z
        .array(zod_1.z.object({
        url: zod_1.z.string(),
        response_url: zod_1.z.string(),
        method: zod_1.z.string(),
        resource_type: zod_1.z.string().nullable(),
        status: zod_1.z.number().nullable(),
        mime_type: zod_1.z.string().nullable(),
        encoded_data_length: zod_1.z.number().min(0).nullable(),
        request_timestamp: zod_1.z.number().nullable(),
        redirect_event_timestamp: zod_1.z.number().nullable(),
    }))
        .optional(),
    initiator: zod_1.z.object({
        type: zod_1.z.string(),
        url: zod_1.z.string().nullable(),
        line: zod_1.z.number().int().min(0).nullable(),
        column: zod_1.z.number().int().min(0).nullable(),
    }),
    body_shapes: zod_1.z.object({
        status: zod_1.z.enum(["not_approved", "included", "partial", "unavailable"]),
        request: jsonShape_js_1.jsonShapeSchema.nullable(),
        response: jsonShape_js_1.jsonShapeSchema.nullable(),
    }),
});
var browserConsoleEventSchema = zod_1.z.object({
    type: zod_1.z.string(),
    timestamp: zod_1.z.number(),
    argument_types: zod_1.z.array(zod_1.z.string()),
    url: zod_1.z.string().nullable(),
    line: zod_1.z.number().int().min(0).nullable(),
    column: zod_1.z.number().int().min(0).nullable(),
    text_capture: zod_1.z.object({
        status: zod_1.z.enum(["not_approved", "included"]),
        values: zod_1.z.array(zod_1.z.object({
            argument_index: zod_1.z.number().int().min(0),
            type: zod_1.z.string(),
            text: zod_1.z.string(),
        })),
        retained_bytes: zod_1.z.number().int().min(0),
    }),
});
var browserWebSocketFrameSchema = zod_1.z.object({
    direction: zod_1.z.enum(["sent", "received"]),
    opcode: zod_1.z.number().int().min(0),
    payload_bytes: zod_1.z.number().int().min(0).nullable(),
    payload_shape: zod_1.z
        .object({
        format: zod_1.z.enum(["json", "text", "binary"]),
        json_shape: jsonShape_js_1.jsonShapeSchema.nullable(),
    })
        .nullable(),
});
var browserWebSocketConnectionSchema = zod_1.z.object({
    request_id: zod_1.z.string(),
    url: zod_1.z.string(),
    events: zod_1.z.array(browserWebSocketFrameSchema),
});
var browserWorkerSchema = zod_1.z.object({
    target_id: zod_1.z.string(),
    type: zod_1.z.string(),
    url: zod_1.z.string(),
    origin: zod_1.z.string().nullable(),
    attached: zod_1.z.boolean(),
    opener_target_id: zod_1.z.string().nullable().default(null),
    parent_frame_id: zod_1.z.string().nullable().default(null),
});
var browserCspSourceSchema = zod_1.z.object({
    kind: zod_1.z.enum([
        "keyword",
        "scheme",
        "approved_origin",
        "external_origin",
        "other",
    ]),
    value: zod_1.z.string().nullable(),
});
var browserLinkMetadataSchema = zod_1.z.object({
    href: zod_1.z.string().nullable(),
    destination_scope: zod_1.z.enum(["approved", "outside_policy", "unsupported"]),
    rel: zod_1.z.array(zod_1.z.string()),
    as: zod_1.z.string().nullable(),
    type: zod_1.z.string().nullable(),
    crossorigin: zod_1.z.string().nullable(),
});
var browserAgentHintSchema = zod_1.z.object({
    mechanism: zod_1.z.enum([
        "link_rel",
        "dom_link_rel",
        "well_known_resource",
        "response_header",
    ]),
    declaration: zod_1.z.string(),
    url: zod_1.z.string().nullable(),
    trust: zod_1.z.literal("page-declared-untrusted"),
});
var browserSafeMetadataSchema = zod_1.z.object({
    responses: zod_1.z.array(zod_1.z.object({
        request_id: zod_1.z.string(),
        url: zod_1.z.string(),
        mime_type: zod_1.z.string().nullable(),
        content_length: zod_1.z.number().int().min(0).nullable(),
        content_encoding: zod_1.z.string().nullable(),
        csp: zod_1.z.object({
            directives: zod_1.z.array(zod_1.z.object({
                name: zod_1.z.string(),
                sources: zod_1.z.array(browserCspSourceSchema),
            })),
            nonce_count: zod_1.z.number().int().min(0),
            hash_count: zod_1.z.number().int().min(0),
        }),
        links: zod_1.z.array(browserLinkMetadataSchema),
        policies: zod_1.z.object({
            coop: zod_1.z.string().nullable(),
            coep: zod_1.z.string().nullable(),
            corp: zod_1.z.string().nullable(),
            referrer_policy: zod_1.z.string().nullable(),
            x_content_type_options: zod_1.z.string().nullable(),
            permissions_policy_features: zod_1.z.array(zod_1.z.string()),
        }),
    })),
    dom_urls: zod_1.z.array(zod_1.z.object({
        node_index: zod_1.z.number().int().min(0),
        attribute: zod_1.z.enum(["href", "src", "action", "formaction", "poster"]),
        url: zod_1.z.string().nullable(),
        destination_scope: zod_1.z.enum(["approved", "outside_policy", "unsupported"]),
    })),
    agent_hints: zod_1.z.array(browserAgentHintSchema),
    excluded_dom_urls: zod_1.z.number().int().min(0),
    headers_allowlisted: zod_1.z.literal(true),
});
/** Provider-neutral normalized result for one passive web-page observation. */
exports.webPageInspectionSchema = zod_1.z.object({
    browser: exports.browserVersionSchema,
    target: browserTargetSchema,
    capture_window: zod_1.z.object({
        started_at: zod_1.z.iso.datetime(),
        ended_at: zod_1.z.iso.datetime(),
        observation_ms: zod_1.z.number().int().min(0),
    }),
    completeness: browserCompleteness_js_1.browserCompletenessSchema,
    frames: zod_1.z.array(browserFrameSchema),
    dom: zod_1.z.object({
        total_nodes: zod_1.z.number().int().min(0),
        nodes: zod_1.z.array(browserDomNodeSchema),
    }),
    accessibility: zod_1.z.object({
        total_nodes: zod_1.z.number().int().min(0),
        text_capture: zod_1.z.object({
            status: zod_1.z.enum(["not_approved", "included", "unavailable"]),
            retained_bytes: zod_1.z.number().int().min(0),
            excluded_fields: zod_1.z.number().int().min(0),
        }),
        nodes: zod_1.z.array(browserAxNodeSchema),
    }),
    scripts: zod_1.z.object({
        total: zod_1.z.number().int().min(0),
        items: zod_1.z.array(browserScriptSchema),
    }),
    resources: zod_1.z.array(browserResourceSchema),
    network: zod_1.z.object({
        requests: zod_1.z.array(browserNetworkRequestSchema),
        websocket_connections: zod_1.z.array(browserWebSocketConnectionSchema),
        coverage_started_at: zod_1.z.iso.datetime(),
        prior_activity_available: zod_1.z.literal(false),
    }),
    console: zod_1.z.object({
        events: zod_1.z.array(browserConsoleEventSchema),
        coverage_started_at: zod_1.z.iso.datetime(),
        prior_activity_available: zod_1.z.literal(false),
    }),
    workers: zod_1.z.array(browserWorkerSchema),
    metadata: browserSafeMetadataSchema,
    storage: zod_1.z.object({
        origin: zod_1.z.string(),
        usage_bytes: zod_1.z.number().min(0).nullable(),
        quota_bytes: zod_1.z.number().min(0).nullable(),
        local_storage_keys: zod_1.z.array(zod_1.z.string()),
        session_storage_keys: zod_1.z.array(zod_1.z.string()),
        indexed_db_names: zod_1.z.array(zod_1.z.string()),
        cache_names: zod_1.z.array(zod_1.z.string()),
        content_fingerprints: zod_1.z
            .array(zod_1.z.object({
            scope: zod_1.z.enum([
                "cookie",
                "local_storage",
                "session_storage",
                "indexed_db_schema",
                "indexed_db_record",
                "cache_entry",
            ]),
            identity_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
            value_sha256: zod_1.z
                .string()
                .regex(/^[a-f0-9]{64}$/u)
                .nullable(),
            complete: zod_1.z.boolean(),
        }))
            .default([]),
        fingerprint_algorithm: zod_1.z.literal("sha256").default("sha256"),
        fingerprints_complete: zod_1.z.boolean().default(false),
        values_redacted: zod_1.z.literal(true),
    }),
    limitations: zod_1.z.array(zod_1.z.string()),
});
