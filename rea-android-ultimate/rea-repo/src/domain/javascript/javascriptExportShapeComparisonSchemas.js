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
exports.javaScriptExportShapeComparisonResultSchema = exports.javaScriptExportShapeComparisonChangeSchema = exports.projectedExportReturnShapesSchema = exports.compareJavaScriptExportShapesInputSchema = exports.javaScriptExportShapeIdentitiesSchema = void 0;
var zod_1 = require("zod");
var evidence_js_1 = require("../evidence.js");
var digests_js_1 = require("../digests.js");
var evidenceIdSchema = (0, digests_js_1.prefixedDigestSchema)("ev");
var graphIdSchema = (0, digests_js_1.prefixedDigestSchema)("jag");
var nodeIdSchema = (0, digests_js_1.prefixedDigestSchema)("jag_node");
var textSchema = zod_1.z.string().min(1);
var exportNameSchema = zod_1.z.string();
var semanticPrimitiveSchema = zod_1.z.union([
    zod_1.z.string(),
    zod_1.z.number().finite(),
    zod_1.z.boolean(),
    zod_1.z.null(),
]);
function isJsonPointer(value) {
    if (value === "")
        return true;
    if (!value.startsWith("/"))
        return false;
    for (var index = 0; index < value.length; index += 1) {
        if (value[index] !== "~")
            continue;
        var escaped = value[index + 1];
        if (escaped !== "0" && escaped !== "1")
            return false;
        index += 1;
    }
    return true;
}
var jsonPointerSchema = zod_1.z
    .string()
    .refine(isJsonPointer, "Expected an RFC 6901 JSON Pointer");
var sourcePointSchema = zod_1.z.strictObject({
    line: zod_1.z.number().int().min(1),
    column: zod_1.z.number().int().min(0),
});
var sourceRangeSchema = zod_1.z
    .strictObject({
    start: sourcePointSchema,
    end: sourcePointSchema,
})
    .superRefine(function (range, context) {
    if (range.end.line < range.start.line ||
        (range.end.line === range.start.line &&
            range.end.column < range.start.column))
        context.addIssue({
            code: "custom",
            path: ["end"],
            message: "Source range end must not precede its start",
        });
});
/** Check that export-shape comparisons bind distinct source Evidence. */
var validateJavaScriptExportShapeIdentities = function (input, context) {
    if (input.left.evidence_id === input.right.evidence_id)
        context.addIssue({
            code: "custom",
            path: ["right"],
            message: "JavaScript export shape Evidence must be distinct",
        });
};
var evidenceIdentitySchema = zod_1.z.object({ evidence_id: evidenceIdSchema });
/** Validate export-shape identities without capturing complete source graphs. */
exports.javaScriptExportShapeIdentitiesSchema = zod_1.z
    .object({
    left: evidenceIdentitySchema,
    right: evidenceIdentitySchema,
})
    .superRefine(validateJavaScriptExportShapeIdentities);
/** Two authenticated application graphs and exact export selectors. */
exports.compareJavaScriptExportShapesInputSchema = zod_1.z
    .strictObject({
    left: evidence_js_1.evidenceSchema,
    right: evidence_js_1.evidenceSchema,
    left_module_path: textSchema,
    left_export_name: exportNameSchema,
    right_module_path: textSchema,
    right_export_name: exportNameSchema,
})
    .superRefine(validateJavaScriptExportShapeIdentities);
var projectedReturnFieldShape = {
    path: jsonPointerSchema,
    presence: zod_1.z.enum(["present", "absent", "unknown-coverage"]),
};
var projectedReturnFieldSchema = zod_1.z.discriminatedUnion("state", [
    zod_1.z.strictObject(__assign(__assign({}, projectedReturnFieldShape), { state: zod_1.z.literal("literal"), value: semanticPrimitiveSchema, reason: zod_1.z.null() })),
    zod_1.z.strictObject(__assign(__assign({}, projectedReturnFieldShape), { state: zod_1.z.literal("union"), value: zod_1.z.array(semanticPrimitiveSchema).min(1), reason: zod_1.z.null() })),
    zod_1.z.strictObject(__assign(__assign({}, projectedReturnFieldShape), { state: zod_1.z.literal("unknown"), value: zod_1.z.null(), reason: textSchema })),
]);
var projectedPropertyCoverageSchema = zod_1.z.discriminatedUnion("status", [
    zod_1.z.strictObject({
        path: jsonPointerSchema,
        status: zod_1.z.literal("complete"),
        omitted: zod_1.z.literal(0),
    }),
    zod_1.z.strictObject({
        path: jsonPointerSchema,
        status: zod_1.z.literal("partial"),
        omitted: zod_1.z.union([zod_1.z.number().int().positive(), zod_1.z.null()]),
    }),
]);
var projectedReturnShapeSchema = zod_1.z
    .strictObject({
    source_range: sourceRangeSchema,
    value_status: zod_1.z.enum([
        "literal",
        "union",
        "object",
        "array",
        "unknown",
        "ambiguous",
        "cycle",
    ]),
    fields: zod_1.z.array(projectedReturnFieldSchema),
    property_coverage: zod_1.z.array(projectedPropertyCoverageSchema),
})
    .superRefine(function (shape, context) {
    var fieldPaths = shape.fields.map(function (_a) {
        var path = _a.path;
        return path;
    });
    if (new Set(fieldPaths).size !== fieldPaths.length)
        context.addIssue({
            code: "custom",
            path: ["fields"],
            message: "Projected return field paths must be unique",
        });
    var coveragePaths = shape.property_coverage.map(function (_a) {
        var path = _a.path;
        return path;
    });
    if (new Set(coveragePaths).size !== coveragePaths.length)
        context.addIssue({
            code: "custom",
            path: ["property_coverage"],
            message: "Projected property coverage paths must be unique",
        });
});
/** Strict graph-observation payload produced by static return-shape recovery. */
exports.projectedExportReturnShapesSchema = zod_1.z
    .strictObject({
    semantic_role: zod_1.z.literal("export-return-shapes"),
    module_path: textSchema,
    exported_name: exportNameSchema,
    callable_id: textSchema,
    callable_kind: zod_1.z.enum(["function", "class", "method"]),
    static_return_shapes: zod_1.z.array(projectedReturnShapeSchema),
    return_shape_coverage: zod_1.z.strictObject({
        status: zod_1.z.enum(["complete", "partial", "truncated"]),
        retained_return_sites: zod_1.z.number().int().min(0),
        omitted_return_sites: zod_1.z.number().int().min(0).nullable(),
        omitted_fields: zod_1.z.number().int().min(0),
        omitted_property_coverage: zod_1.z.number().int().min(0),
        projection_complete: zod_1.z.boolean(),
    }),
})
    .superRefine(function (projection, context) {
    if (projection.return_shape_coverage.retained_return_sites !==
        projection.static_return_shapes.length)
        context.addIssue({
            code: "custom",
            path: ["return_shape_coverage", "retained_return_sites"],
            message: "Retained return-site count must match projected shapes",
        });
});
var exportCandidateSchema = zod_1.z.strictObject({
    node_id: nodeIdSchema,
    module_path: textSchema,
    export_name: exportNameSchema,
    matches_requested_module: zod_1.z.boolean(),
    matches_requested_export: zod_1.z.boolean(),
});
var selectorResultShape = {
    evidence_id: evidenceIdSchema,
    graph_id: graphIdSchema,
    requested_module_path: textSchema,
    requested_export_name: exportNameSchema,
    candidates: zod_1.z.array(exportCandidateSchema),
    omitted_candidates: zod_1.z.number().int().min(0),
};
var selectorResultSchema = zod_1.z.union([
    zod_1.z.strictObject(__assign(__assign({}, selectorResultShape), { status: zod_1.z.literal("selected"), selected_node_id: nodeIdSchema })),
    zod_1.z.strictObject(__assign(__assign({}, selectorResultShape), { status: zod_1.z.enum(["missing", "ambiguous"]), selected_node_id: zod_1.z.null() })),
    zod_1.z.strictObject(__assign(__assign({}, selectorResultShape), { status: zod_1.z.literal("unavailable"), selected_node_id: nodeIdSchema.nullable() })),
]);
var valueAvailabilitySchema = zod_1.z.discriminatedUnion("availability", [
    zod_1.z.strictObject({ availability: zod_1.z.literal("absent") }),
    zod_1.z.strictObject({
        availability: zod_1.z.literal("literal"),
        value: semanticPrimitiveSchema,
    }),
    zod_1.z.strictObject({
        availability: zod_1.z.literal("union"),
        values: zod_1.z.array(semanticPrimitiveSchema).min(1),
    }),
    zod_1.z.strictObject({
        availability: zod_1.z.literal("unknown"),
        reason: textSchema,
    }),
]);
var discriminantSchema = zod_1.z.strictObject({
    path: jsonPointerSchema,
    value: semanticPrimitiveSchema,
});
var propertyPresenceSchema = zod_1.z.enum([
    "present",
    "absent",
    "unknown-coverage",
]);
/** One change row; presence is required even when values stay unknown. */
exports.javaScriptExportShapeComparisonChangeSchema = zod_1.z.strictObject({
    change_id: (0, digests_js_1.prefixedDigestSchema)("jesc_change"),
    status: zod_1.z.enum(["added", "removed", "changed", "unknown"]),
    path: jsonPointerSchema,
    discriminant: discriminantSchema.nullable(),
    presence: zod_1.z.strictObject({
        left: propertyPresenceSchema,
        right: propertyPresenceSchema,
    }),
    left: valueAvailabilitySchema,
    right: valueAvailabilitySchema,
    left_source_range: sourceRangeSchema.nullable(),
    right_source_range: sourceRangeSchema.nullable(),
    evidence_links: zod_1.z.array(evidenceIdSchema).length(2),
    limitations: zod_1.z.array(textSchema),
});
var inventoryPropertyCoverageSchema = zod_1.z.strictObject({
    path: jsonPointerSchema,
    status: zod_1.z.enum(["complete", "partial"]),
});
var propertyInventorySchema = zod_1.z.strictObject({
    side: zod_1.z.enum(["left", "right"]),
    variant_index: zod_1.z.number().int().nonnegative(),
    discriminant: discriminantSchema.nullable(),
    paired: zod_1.z.boolean(),
    source_range: sourceRangeSchema,
    properties: zod_1.z.array(jsonPointerSchema),
    property_coverage: zod_1.z.array(inventoryPropertyCoverageSchema),
});
/** Static export-return comparison with explicit unknown semantics. */
exports.javaScriptExportShapeComparisonResultSchema = zod_1.z.strictObject({
    comparison_id: (0, digests_js_1.prefixedDigestSchema)("jesc"),
    left: selectorResultSchema,
    right: selectorResultSchema,
    property_inventories: zod_1.z.array(propertyInventorySchema),
    summary: zod_1.z.strictObject({
        added: zod_1.z.number().int().min(0),
        removed: zod_1.z.number().int().min(0),
        changed: zod_1.z.number().int().min(0),
        unknown: zod_1.z.number().int().min(0),
    }),
    changes: zod_1.z.array(exports.javaScriptExportShapeComparisonChangeSchema),
    coverage: zod_1.z.strictObject({
        status: zod_1.z.enum(["complete-within-inputs", "partial", "truncated"]),
        left_graph_status: zod_1.z.enum([
            "complete",
            "partial",
            "unknown",
            "unavailable",
        ]),
        right_graph_status: zod_1.z.enum([
            "complete",
            "partial",
            "unknown",
            "unavailable",
        ]),
        paired_variants: zod_1.z.number().int().min(0),
        unpaired_left_variants: zod_1.z.number().int().min(0),
        unpaired_right_variants: zod_1.z.number().int().min(0),
        omitted_left_variants: zod_1.z.number().int().min(0),
        omitted_right_variants: zod_1.z.number().int().min(0),
        left_source_omitted_variants: zod_1.z.number().int().min(0).nullable(),
        right_source_omitted_variants: zod_1.z.number().int().min(0).nullable(),
        left_omitted_fields: zod_1.z.number().int().min(0),
        right_omitted_fields: zod_1.z.number().int().min(0),
        left_omitted_property_coverage: zod_1.z.number().int().min(0),
        right_omitted_property_coverage: zod_1.z.number().int().min(0),
        omitted_candidates: zod_1.z.number().int().min(0),
        omitted_changes: zod_1.z.number().int().min(0),
    }),
    evidence_links: zod_1.z.array(evidenceIdSchema).length(2),
    limitations: zod_1.z.array(textSchema),
});
