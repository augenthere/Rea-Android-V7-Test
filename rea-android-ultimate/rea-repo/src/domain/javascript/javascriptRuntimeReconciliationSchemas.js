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
exports.javascriptRuntimeReconciliationResultSchema = exports.reconcileJavaScriptRuntimeInputSchema = void 0;
var zod_1 = require("zod");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
var artifactIdentity_js_1 = require("../artifactIdentity.js");
var evidence_js_1 = require("../evidence.js");
var javascriptRuntimeObservation_js_1 = require("./javascriptRuntimeObservation.js");
var javascriptApplicationGraph_js_1 = require("./javascriptApplicationGraph.js");
var digests_js_1 = require("../digests.js");
var digests_js_2 = require("../digests.js");
var urlComponents_js_1 = require("../urlComponents.js");
var evidenceIdSchema = (0, digests_js_2.prefixedDigestSchema)("ev");
var nodeIdSchema = (0, digests_js_2.prefixedDigestSchema)("jag_node");
var boundedTextSchema = zod_1.z.string().min(1);
var safePrefixSchema = zod_1.z
    .string()
    .refine(function (value) {
    return value === "" ||
        (!(0, artifactIdentity_js_1.logicalPathEscapesRoot)(value) &&
            value.split("/").every(function (part) { return !["", ".", ".."].includes(part); }));
}, "Artifact prefix must be empty or a safe relative POSIX path");
var runtimeFileMappingSchema = zod_1.z.strictObject({
    kind: zod_1.z.literal("file-root"),
    root: zod_1.z.string().min(1),
    artifact_prefix: safePrefixSchema.default(""),
});
var runtimeUrlMappingSchema = zod_1.z.strictObject({
    kind: zod_1.z.literal("url-prefix"),
    prefix: zod_1.z
        .string()
        .min(1)
        .refine(function (value) { return normalizeRuntimeUrlPrefix(value) !== null; }, "Runtime URL prefix must be HTTP(S) without credentials, query, or fragment")
        .overwrite(function (value) { var _a; return (_a = normalizeRuntimeUrlPrefix(value)) !== null && _a !== void 0 ? _a : value; }),
    artifact_prefix: safePrefixSchema.default(""),
});
var normalizeRuntimeUrlPrefix = function (value) {
    var url;
    try {
        url = new URL(value);
    }
    catch (cause) {
        // Invalid input is represented by the null return.
        void cause;
        return null;
    }
    if (!["http:", "https:"].includes(url.protocol) ||
        url.username !== "" ||
        url.password !== "" ||
        (0, urlComponents_js_1.urlDeclaresQueryOrFragment)(url))
        return null;
    if (!url.pathname.endsWith("/"))
        url.pathname += "/";
    return url.href;
};
/** Caller-declared translation from an authorized runtime location to a layer. */
var runtimeLocationMappingSchema = zod_1.z.discriminatedUnion("kind", [
    runtimeFileMappingSchema,
    runtimeUrlMappingSchema,
]);
var staticLayerSchema = zod_1.z.strictObject({
    role: zod_1.z.enum(["application", "cache", "assets"]).default("application"),
    analysis: evidence_js_1.evidenceSchema,
    runtime_mappings: zod_1.z
        .array(runtimeLocationMappingSchema)
        .overwrite(normalizeRuntimeMappings)
        .default([]),
});
function normalizeRuntimeMappings(mappings) {
    return __spreadArray([], new Map(mappings.map(function (mapping) { return [runtimeMappingKey(mapping), mapping]; })).values(), true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)(runtimeMappingKey(left), runtimeMappingKey(right));
    });
}
function runtimeMappingKey(mapping) {
    return mapping.kind === "file-root"
        ? "file-root\0".concat(mapping.root, "\0").concat(mapping.artifact_prefix)
        : "url-prefix\0".concat(mapping.prefix, "\0").concat(mapping.artifact_prefix);
}
/** Evidence-backed static layers and passive captures to reconcile. */
exports.reconcileJavaScriptRuntimeInputSchema = zod_1.z
    .strictObject({
    static_layers: zod_1.z.array(staticLayerSchema).min(1),
    runtime_observations: zod_1.z.array(evidence_js_1.evidenceSchema).min(1),
})
    .superRefine(function (input, context) {
    if (input.static_layers.filter(function (_a) {
        var role = _a.role;
        return role === "application";
    })
        .length !== 1)
        context.addIssue({
            code: "custom",
            path: ["static_layers"],
            message: "Exactly one application static layer is required",
        });
    var staticIds = input.static_layers.map(function (_a) {
        var analysis = _a.analysis;
        return analysis.evidence_id;
    });
    if (new Set(staticIds).size !== staticIds.length)
        context.addIssue({
            code: "custom",
            path: ["static_layers"],
            message: "Static layer Evidence must be unique",
        });
    var runtimeIds = input.runtime_observations.map(function (_a) {
        var id = _a.evidence_id;
        return id;
    });
    if (new Set(runtimeIds).size !== runtimeIds.length)
        context.addIssue({
            code: "custom",
            path: ["runtime_observations"],
            message: "Runtime observation Evidence must be unique",
        });
});
var layerSummarySchema = zod_1.z.strictObject({
    layer_id: (0, digests_js_2.prefixedDigestSchema)("jrl"),
    role: zod_1.z.enum(["application", "cache", "assets"]),
    evidence_id: evidenceIdSchema,
    graph_id: (0, digests_js_2.prefixedDigestSchema)("jag"),
    root_artifact_sha256: digests_js_1.digestSchema,
    input_path: zod_1.z.string().min(1),
    format: zod_1.z.enum(["asar", "directory"]),
    runtime_mappings: zod_1.z.array(runtimeLocationMappingSchema),
});
var captureSummarySchema = zod_1.z.strictObject({
    evidence_id: evidenceIdSchema,
    capture_sha256: digests_js_1.digestSchema,
    kind: zod_1.z.enum(["browser", "electron", "v8-inspector", "electron-active"]),
    target_node_id: nodeIdSchema,
    target_key: boundedTextSchema,
    target_location: zod_1.z
        .string()
        .min(1)
        .or(javascriptRuntimeObservation_js_1.javascriptRuntimeUnresolvedLocationSchema),
    frames: zod_1.z.number().int().min(0),
    scripts: zod_1.z.number().int().min(0),
    workers: zod_1.z.number().int().min(0),
    scripts_complete_within_scope: zod_1.z.boolean(),
});
var reconciliationReasonSchema = zod_1.z.enum([
    "content-and-location-match",
    "unique-content-match",
    "unique-location-match",
    "ambiguous-static-candidates",
    "captured-content-disagrees-with-static-location",
    "no-static-content-match",
    "no-authorized-location-mapping",
    "runtime-location-unresolved",
    "runtime-frame-unattributed",
    "static-or-runtime-coverage-incomplete",
    "reconciliation-limit-reached",
]);
var reconciliationItemShape = {
    reconciliation_id: (0, digests_js_2.prefixedDigestSchema)("jrr_item"),
    entity_kind: zod_1.z.enum(["target", "frame", "script", "worker"]),
    runtime_evidence_id: evidenceIdSchema,
    runtime_node_id: nodeIdSchema,
    basis: zod_1.z.enum([
        "content-and-location",
        "content-sha256",
        "module-source-sha256",
        "artifact-path",
        "operator-file-mapping",
        "operator-url-mapping",
        "none",
    ]),
    confidence: zod_1.z.enum(["exact", "high", "medium", "low", "unknown"]),
    reason: reconciliationReasonSchema,
    candidate_static_count: zod_1.z.number().int().min(0),
    candidate_static_nodes: zod_1.z.array(zod_1.z.strictObject({
        static_layer_id: (0, digests_js_2.prefixedDigestSchema)("jrl"),
        static_node_id: nodeIdSchema,
    })),
};
var reconciliationItemSchema = zod_1.z.union([
    zod_1.z.strictObject(__assign(__assign({}, reconciliationItemShape), { static_layer_id: (0, digests_js_2.prefixedDigestSchema)("jrl"), static_node_id: nodeIdSchema, status: zod_1.z.literal("matched") })),
    zod_1.z.strictObject(__assign(__assign({}, reconciliationItemShape), { static_layer_id: zod_1.z.null(), static_node_id: zod_1.z.null(), status: zod_1.z.enum(["ambiguous", "unmatched", "unknown"]) })),
]);
var staticLoadStateSchema = zod_1.z.strictObject({
    static_layer_id: (0, digests_js_2.prefixedDigestSchema)("jrl"),
    static_node_id: nodeIdSchema,
    kind: zod_1.z.enum(["javascript-asset", "javascript-chunk", "javascript-module"]),
    status: zod_1.z.enum([
        "loaded",
        "resident-in-loaded-asset",
        "not-observed-in-capture",
        "unknown",
    ]),
    runtime_node_ids: zod_1.z.array(nodeIdSchema),
    reason: zod_1.z.enum([
        "runtime-script-correspondence",
        "containing-asset-was-loaded",
        "not-observed-in-bounded-capture",
        "layer-outside-runtime-scope",
        "static-or-runtime-coverage-incomplete",
        "ambiguous-runtime-candidate",
    ]),
});
/** Deterministic static/passive-runtime reconciliation with a combined JAG. */
exports.javascriptRuntimeReconciliationResultSchema = zod_1.z.strictObject({
    reconciliation_id: (0, digests_js_2.prefixedDigestSchema)("jrr"),
    static_layers: zod_1.z.array(layerSummarySchema).min(1),
    runtime_captures: zod_1.z.array(captureSummarySchema).min(1),
    graph: javascriptApplicationGraph_js_1.javascriptApplicationGraphSchema,
    summary: zod_1.z.strictObject({
        runtime_targets: zod_1.z.number().int().min(0),
        runtime_frames: zod_1.z.number().int().min(0),
        runtime_scripts: zod_1.z.number().int().min(0),
        runtime_workers: zod_1.z.number().int().min(0),
        matched: zod_1.z.number().int().min(0),
        ambiguous: zod_1.z.number().int().min(0),
        unmatched: zod_1.z.number().int().min(0),
        unknown: zod_1.z.number().int().min(0),
        static_loaded: zod_1.z.number().int().min(0),
        static_resident: zod_1.z.number().int().min(0),
        static_not_observed: zod_1.z.number().int().min(0),
        static_unknown: zod_1.z.number().int().min(0),
    }),
    reconciliations: zod_1.z.array(reconciliationItemSchema),
    static_load_states: zod_1.z.array(staticLoadStateSchema),
    source_map_authority: zod_1.z.strictObject({
        used_for_primary_matching: zod_1.z.literal(false),
        static_layer_count: zod_1.z.number().int().min(0),
        runtime_script_declarations: zod_1.z.number().int().min(0),
        limitation: boundedTextSchema,
    }),
    coverage: zod_1.z.strictObject({
        status: zod_1.z.enum(["complete-within-inputs", "partial", "truncated"]),
        truncated: zod_1.z.boolean(),
        omitted_runtime_entities: zod_1.z.number().int().min(0),
        omitted_reconciliation_items: zod_1.z.number().int().min(0),
        omitted_static_load_states: zod_1.z.number().int().min(0),
        omitted_graph_items: zod_1.z.number().int().min(0),
    }),
    evidence_links: zod_1.z.array(evidenceIdSchema).min(2),
    limitations: zod_1.z.array(boundedTextSchema),
});
