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
exports.projectWebNetworkApiSurfaceView = exports.apiSurfaceFields = exports.apiSurfaceViewSchema = void 0;
var analysisViewErrors_js_1 = require("./analysisViewErrors.js");
var zod_1 = require("zod");
var analysisErrorCore_js_1 = require("../analysisErrorCore.js");
var result_js_1 = require("../result.js");
var webNetworkCapture_js_1 = require("../webNetworkCapture.js");
var WebNetworkApiSurfaceAccumulator_js_1 = require("./WebNetworkApiSurfaceAccumulator.js");
exports.apiSurfaceViewSchema = zod_1.z.strictObject({
    kind: zod_1.z.literal("api-surface"),
    offset: zod_1.z.number().int().nonnegative().default(0),
    limit: zod_1.z.number().int().positive().default(50),
    include_query_parameter_names: zod_1.z
        .boolean()
        .optional()
        .describe("Include distinct observed query parameter names and their original record ordinals; names do not establish required parameters or a complete API schema."),
});
var ruleSchema = zod_1.z.enum(["numeric", "uuid", "hex", "iso-date"]);
var groupSchema = zod_1.z.strictObject({
    method: zod_1.z.string(),
    origin: zod_1.z.string(),
    path_template: zod_1.z.string(),
    templated_segments: zod_1.z.array(zod_1.z.strictObject({
        segment_index: zod_1.z.number().int().nonnegative(),
        rule: ruleSchema,
        basis: zod_1.z.literal("inferred"),
        observed_values: zod_1.z.array(zod_1.z.string()),
    })),
    record_ordinals: zod_1.z.array(zod_1.z.number().int().nonnegative()),
    statuses: zod_1.z.array(zod_1.z.number()),
    content_types: zod_1.z.array(zod_1.z.string()),
    query_parameter_names: zod_1.z
        .array(zod_1.z.strictObject({
        name: zod_1.z.string(),
        record_ordinals: zod_1.z.array(zod_1.z.number().int().nonnegative()),
    }))
        .optional(),
    flags: zod_1.z.array(zod_1.z.enum(["single-sample", "mixed-statuses", "mixed-content-types"])),
});
exports.apiSurfaceFields = {
    records: zod_1.z.strictObject({
        examined: zod_1.z.number().int().nonnegative(),
        total: zod_1.z.number().int().nonnegative(),
        excluded: zod_1.z.number().int().nonnegative(),
    }),
    templated_groups: zod_1.z
        .number()
        .int()
        .nonnegative()
        .describe("Groups across every page that carry at least one templated segment."),
    groups: zod_1.z.array(groupSchema),
    excluded_records: zod_1.z.array(zod_1.z.strictObject({
        ordinal: zod_1.z.number().int().nonnegative(),
        reason: zod_1.z.enum([
            "url-redacted",
            "url-unparseable",
            "request-unavailable",
            "method-unavailable",
        ]),
    })),
};
/** Group retained HAR request lines; format matches do not establish handler identity. */
var projectWebNetworkApiSurfaceView = function (parent, view, accumulator) {
    if (accumulator === void 0) { accumulator = new WebNetworkApiSurfaceAccumulator_js_1.WebNetworkApiSurfaceAccumulator(undefined, view.kind === "api-surface" && view.include_query_parameter_names === true); }
    var unsupported = function (reason) {
        return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisUnsupportedTargetError("inspect_analysis_view", parent.evidenceId, reason));
    };
    if (parent.operation !== "inspect_web_network_capture" ||
        view.kind !== "api-surface")
        return unsupported("View ".concat(view.kind, " is unsupported for parent operation ").concat(parent.operation, "; api-surface requires inspect_web_network_capture."));
    var admitted = accumulator.admitCaptureClone(parent.normalizedResult);
    if (!admitted.ok)
        return admitted;
    var parsed = webNetworkCapture_js_1.webNetworkCaptureSchema.safeParse(parent.normalizedResult);
    if (!parsed.success)
        return (0, result_js_1.err)((0, analysisViewErrors_js_1.analysisViewInputError)([
            {
                path: ["source"],
                reason: "invalid_value",
                message: "Parent Evidence result does not match inspect_web_network_capture.",
            },
        ]));
    var capture = parsed.data;
    if (capture.format !== "har")
        return unsupported("api-surface does not support capture format ".concat(capture.format, "."));
    var declarations = zod_1.z
        .object({ sensitive_value_count: zod_1.z.number().int().nonnegative() })
        .safeParse(parent.parameters);
    if (!declarations.success || declarations.data.sensitive_value_count > 0)
        return unsupported("sensitive_values_unretained");
    var limitations = accumulator.addLimitations(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([], parent.limitations, true), capture.limitations, true), [
        "Grouping does not establish handler identity, URL-space schemas or causality."
    ], false), (view.include_query_parameter_names === true
        ? [
            "Observed query parameter names do not establish required parameters, value types or a complete API schema.",
        ]
        : []), true), (capture.records.length < capture.total_records
        ? [
            "Parent contains an ordinal subset; the surface covers only retained records.",
        ]
        : []), true));
    if (!limitations.ok)
        return limitations;
    for (var _i = 0, _a = capture.records; _i < _a.length; _i++) {
        var record = _a[_i];
        var added = accumulator.add(record);
        if (!added.ok)
            return added;
    }
    var page = accumulator.page(view.offset, view.limit);
    return (0, result_js_1.ok)(__assign({ kind: "api-surface", view: view, parent_evidence_id: parent.evidenceId, parent_operation: "inspect_web_network_capture", parent_digest: parent.evidenceId.slice(3), artifact: { path: capture.artifact.path, sha256: capture.artifact.sha256 }, records: {
            examined: capture.records.length,
            total: capture.total_records,
            excluded: page.excluded_records.length,
        } }, page));
};
exports.projectWebNetworkApiSurfaceView = projectWebNetworkApiSurfaceView;
