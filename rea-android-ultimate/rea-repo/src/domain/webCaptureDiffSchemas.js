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
exports.webCaptureDiffSchema = exports.compareWebCapturesInputSchema = exports.captureSnapshotSchema = void 0;
var zod_1 = require("zod");
var emptyArraySchema_js_1 = require("./emptyArraySchema.js");
var browserObservationSchemas_js_1 = require("./browserObservationSchemas.js");
var webMcpDiscovery_js_1 = require("./webMcpDiscovery.js");
/** One normalized passive page snapshot accepted by capture comparison. */
exports.captureSnapshotSchema = zod_1.z.object({
    inspection: browserObservationSchemas_js_1.webPageInspectionSchema.describe("Complete normalized_result from inspect_web_page, including capture identity, observations, completeness, and limitations."),
    webmcp: webMcpDiscovery_js_1.webMcpDiscoverySchema
        .nullable()
        .default(null)
        .describe("Complete normalized_result from discover_webmcp_tools for this capture, or null when it was not recorded."),
});
/** Input for deterministic comparison of two normalized web captures. */
exports.compareWebCapturesInputSchema = zod_1.z.strictObject({
    before: exports.captureSnapshotSchema,
    after: exports.captureSnapshotSchema,
});
var changeSchema = zod_1.z.object({
    identity: zod_1.z.string(),
    change: zod_1.z.enum(["added", "removed", "modified"]),
});
var emptyDimensionShape = {
    total_changes: zod_1.z.literal(0),
    changes: emptyArraySchema_js_1.emptyArraySchema,
};
var dimensionSchema = zod_1.z.union([
    zod_1.z
        .object({
        status: zod_1.z.literal("changed"),
        total_changes: zod_1.z.number().int().min(1),
        changes: zod_1.z.array(changeSchema),
        reason: zod_1.z.null(),
    })
        .superRefine(function (dimension, context) {
        if (dimension.changes.length !== dimension.total_changes)
            context.addIssue({
                code: "custom",
                message: "Inline changes must equal total changes",
                path: ["total_changes"],
            });
    }),
    zod_1.z.object(__assign(__assign({}, emptyDimensionShape), { status: zod_1.z.literal("unchanged"), reason: zod_1.z.null() })),
    zod_1.z.object(__assign(__assign({}, emptyDimensionShape), { status: zod_1.z.literal("unknown"), reason: zod_1.z.string() })),
]);
/** Completeness-aware changes across stable browser evidence dimensions. */
exports.webCaptureDiffSchema = zod_1.z
    .object({
    overall_status: zod_1.z.enum(["changed", "unchanged", "unknown"]),
    before_target: zod_1.z.object({ target_id: zod_1.z.string(), url: zod_1.z.string() }),
    after_target: zod_1.z.object({ target_id: zod_1.z.string(), url: zod_1.z.string() }),
    dimensions: zod_1.z.object({
        dom_structure: dimensionSchema,
        scripts: dimensionSchema,
        resources: dimensionSchema,
        network: dimensionSchema,
        metadata: dimensionSchema,
        webmcp: dimensionSchema,
        accessibility: dimensionSchema,
        storage: dimensionSchema,
    }),
    limitations: zod_1.z.array(zod_1.z.string()),
})
    .superRefine(function (comparison, context) {
    var statuses = Object.values(comparison.dimensions).map(function (_a) {
        var status = _a.status;
        return status;
    });
    var expected = statuses.includes("changed")
        ? "changed"
        : statuses.includes("unknown")
            ? "unknown"
            : "unchanged";
    if (comparison.overall_status !== expected)
        context.addIssue({
            code: "custom",
            message: "Overall status must summarize dimension statuses",
            path: ["overall_status"],
        });
});
