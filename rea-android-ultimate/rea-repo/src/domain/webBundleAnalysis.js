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
exports.webBundleAnalysisSchema = exports.webSourceMapsSchema = exports.analyzeWebBundleInputSchema = void 0;
var zod_1 = require("zod");
var emptyArraySchema_js_1 = require("./emptyArraySchema.js");
var browserObservation_js_1 = require("./browserObservation.js");
var webContentArtifact_js_1 = require("./webContentArtifact.js");
/** Capture-and-analyze input with optional source-map fetching. */
exports.analyzeWebBundleInputSchema = browserObservation_js_1.inspectWebPageWithSourceInputSchema.safeExtend({
    fetch_source_maps: zod_1.z.boolean().default(false),
});
var sourceLocationSchema = zod_1.z.object({
    script_key: zod_1.z.string(),
    line: zod_1.z.number().int().min(1).nullable(),
    column: zod_1.z.number().int().min(0).nullable(),
});
var basisSchema = zod_1.z.object({
    script_key: zod_1.z.string(),
    artifact_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    line: zod_1.z.number().int().min(1).nullable(),
    column: zod_1.z.number().int().min(0).nullable(),
    detector: zod_1.z.string(),
});
var findingSchema = zod_1.z.object({
    value: zod_1.z.string(),
    mechanism: zod_1.z.string(),
    location: sourceLocationSchema,
});
var originalSourceSchema = zod_1.z.object({
    source_index: zod_1.z.number().int().min(0).optional(),
    declaration_index: zod_1.z.number().int().min(0).optional(),
    source: zod_1.z.string().nullable(),
    artifact: webContentArtifact_js_1.webTextArtifactSchema.nullable(),
});
var originalModuleEdgeSchema = zod_1.z.object({
    from_source: zod_1.z.string(),
    kind: zod_1.z.enum(["static_import", "dynamic_import", "require"]),
    specifier: zod_1.z.string(),
    resolved_source: zod_1.z.string().nullable(),
});
var sourceMapMappingSchema = zod_1.z.object({
    source_index: zod_1.z.number().int().min(0).optional(),
    declaration_index: zod_1.z.number().int().min(0).optional(),
    generated_line: zod_1.z.number().int().min(1),
    generated_column: zod_1.z.number().int().min(0),
    source: zod_1.z.string().nullable(),
    original_line: zod_1.z.number().int().min(1),
    original_column: zod_1.z.number().int().min(0),
    name: zod_1.z.string().nullable(),
});
var sourceMapContextShape = {
    script_key: zod_1.z.string(),
    declared_url: zod_1.z.string(),
    // Older saved observations omit this field; current fetches emit string/null.
    effective_url: zod_1.z.string().nullable().optional(),
};
var parsedSourceMapShape = {
    artifact: webContentArtifact_js_1.webTextArtifactSchema,
    original_sources: zod_1.z.array(originalSourceSchema),
    original_module_edges: zod_1.z.array(originalModuleEdgeSchema),
    mappings: zod_1.z.array(sourceMapMappingSchema),
};
var sourceMapSchema = zod_1.z.union([
    zod_1.z.object(__assign(__assign(__assign({}, sourceMapContextShape), parsedSourceMapShape), { status: zod_1.z.literal("included"), limitation: zod_1.z.null() })),
    zod_1.z.object(__assign(__assign(__assign({}, sourceMapContextShape), parsedSourceMapShape), { status: zod_1.z.literal("partial"), limitation: zod_1.z.string() })),
    zod_1.z.object(__assign(__assign(__assign({}, sourceMapContextShape), parsedSourceMapShape), { status: zod_1.z.enum(["fetch_failed", "invalid", "policy_filtered"]), artifact: zod_1.z.null(), original_sources: emptyArraySchema_js_1.emptyArraySchema, original_module_edges: emptyArraySchema_js_1.emptyArraySchema, mappings: emptyArraySchema_js_1.emptyArraySchema, limitation: zod_1.z.string() })),
]);
var webTextArtifactSummarySchema = zod_1.z.object({
    sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    bytes: zod_1.z.number().int().min(0),
    media_type: zod_1.z.string().min(1),
    charset: zod_1.z.literal("utf-8"),
    text_available: zod_1.z.literal(true),
});
exports.webSourceMapsSchema = zod_1.z
    .object({
    status: zod_1.z.enum(["not_requested", "included", "partial", "unavailable"]),
    requested: zod_1.z.number().int().min(0),
    processed: zod_1.z.number().int().min(0),
    items: zod_1.z.array(sourceMapSchema),
    limitation: zod_1.z.string().min(1).optional(),
})
    .superRefine(function (sourceMaps, context) {
    if (sourceMaps.processed > sourceMaps.requested ||
        sourceMaps.processed !== sourceMaps.items.length)
        context.addIssue({
            code: "custom",
            message: "Source-map coverage counts are inconsistent",
        });
    if (sourceMaps.processed < sourceMaps.requested &&
        sourceMaps.limitation === undefined)
        context.addIssue({
            code: "custom",
            message: "Unprocessed source maps require an explicit coverage limitation",
            path: ["limitation"],
        });
    var statuses = sourceMaps.items.map(function (_a) {
        var status = _a.status;
        return status;
    });
    var retained = statuses.filter(function (status) { return status === "included" || status === "partial"; }).length;
    var allowedStatuses = sourceMaps.processed < sourceMaps.requested
        ? retained === 0
            ? ["unavailable"]
            : ["partial"]
        : sourceMaps.items.length === 0
            ? ["not_requested", "unavailable"]
            : retained === 0
                ? ["unavailable"]
                : retained === sourceMaps.items.length &&
                    !statuses.includes("partial")
                    ? ["included"]
                    : ["partial"];
    if (!allowedStatuses.includes(sourceMaps.status))
        context.addIssue({
            code: "custom",
            message: "Source-map status contradicts retained coverage",
            path: ["status"],
        });
});
/** Provider-neutral result of JavaScript bundle reverse engineering. */
exports.webBundleAnalysisSchema = zod_1.z.object({
    capture: zod_1.z.object({
        target_url: zod_1.z.string(),
        scripts_observed: zod_1.z.number().int().min(0),
        scripts_analyzed: zod_1.z.number().int().min(0),
        source_artifacts: zod_1.z.array(webTextArtifactSummarySchema),
    }),
    observations: zod_1.z.object({
        chunks: zod_1.z.object({
            nodes: zod_1.z.array(zod_1.z.object({
                script_key: zod_1.z.string(),
                url: zod_1.z.string(),
                artifact_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
                bytes: zod_1.z.number().int().min(0),
            })),
            edges: zod_1.z.array(zod_1.z.object({
                from_script_key: zod_1.z.string(),
                kind: zod_1.z.enum([
                    "static_import",
                    "dynamic_import",
                    "require",
                    "worker_import",
                ]),
                specifier: zod_1.z.string(),
                resolved_url: zod_1.z.string().nullable(),
                location: sourceLocationSchema,
            })),
        }),
        routes: zod_1.z.array(findingSchema),
        endpoints: zod_1.z.array(findingSchema),
        webmcp_declarations: zod_1.z.array(zod_1.z.object({
            name: zod_1.z.string().nullable(),
            description: zod_1.z.string().nullable(),
            schema_property_names: zod_1.z.array(zod_1.z.string()),
            trust: zod_1.z.literal("page-declared-untrusted"),
            location: sourceLocationSchema,
        })),
        source_maps: exports.webSourceMapsSchema,
    }),
    inferences: zod_1.z.array(zod_1.z.object({
        kind: zod_1.z.enum([
            "vendor_fingerprint",
            "route_framework",
            "bundle_runtime",
            "endpoint_candidate",
        ]),
        value: zod_1.z.string(),
        confidence: zod_1.z.enum(["low", "medium", "high"]),
        basis: zod_1.z.array(basisSchema).min(1),
    })),
    unknowns: zod_1.z.array(zod_1.z.object({
        dimension: zod_1.z.string(),
        reason: zod_1.z.string(),
        affected_script_keys: zod_1.z.array(zod_1.z.string()),
    })),
    completeness: zod_1.z.object({
        status: zod_1.z.enum(["complete", "partial"]),
        parsed_scripts: zod_1.z.number().int().min(0),
        parse_failures: zod_1.z.number().int().min(0),
        visited_ast_nodes: zod_1.z.number().int().min(0),
    }),
    limitations: zod_1.z.array(zod_1.z.string()),
});
