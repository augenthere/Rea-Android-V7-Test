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
exports.compareJavaScriptExportShapesRequestSchema = exports.compareSourceToBundleRequestSchema = exports.compareApplicationVersionsRequestSchema = exports.traceJavaScriptSemanticsRequestSchema = exports.traceApplicationFeatureRequestSchema = void 0;
var zod_1 = require("zod");
var evidenceInputContracts_js_1 = require("../evidenceInputContracts.js");
var javascriptApplicationVersionComparisonSchemas_js_1 = require("../../domain/javascript/javascriptApplicationVersionComparisonSchemas.js");
var javascriptExportShapeComparisonSchemas_js_1 = require("../../domain/javascript/javascriptExportShapeComparisonSchemas.js");
var javascriptFeatureTraceSchemas_js_1 = require("../../domain/javascript/javascriptFeatureTraceSchemas.js");
var javascriptSemanticQuerySchemas_js_1 = require("../../domain/javascript/javascriptSemanticQuerySchemas.js");
var sourceToBundleComparisonSchemas_js_1 = require("../../domain/javascript/sourceToBundleComparisonSchemas.js");
var traceApplicationFeatureFacts = {
    native_observations: javascriptFeatureTraceSchemas_js_1.traceApplicationFeatureInputSchema.shape.native_observations,
    seed: javascriptFeatureTraceSchemas_js_1.traceApplicationFeatureInputSchema.shape.seed,
    direction: javascriptFeatureTraceSchemas_js_1.traceApplicationFeatureInputSchema.shape.direction,
};
/** Application trace request accepting inline or same-session application Evidence. */
exports.traceApplicationFeatureRequestSchema = zod_1.z.strictObject(__assign(__assign({}, traceApplicationFeatureFacts), { application: evidenceInputContracts_js_1.evidenceInputSchema }));
/** Semantic trace request accepting inline or same-session application Evidence. */
exports.traceJavaScriptSemanticsRequestSchema = zod_1.z.strictObject({
    application: evidenceInputContracts_js_1.evidenceInputSchema,
    query: javascriptSemanticQuerySchemas_js_1.javaScriptSemanticQueryInputSchema,
});
var compareApplicationVersionsFacts = {
    left_native_observations: javascriptApplicationVersionComparisonSchemas_js_1.compareApplicationVersionsInputSchema.shape.left_native_observations,
    right_native_observations: javascriptApplicationVersionComparisonSchemas_js_1.compareApplicationVersionsInputSchema.shape.right_native_observations,
};
/** Application comparison request accepting inline or same-session application Evidence. */
exports.compareApplicationVersionsRequestSchema = zod_1.z.strictObject(__assign(__assign({}, compareApplicationVersionsFacts), { left: evidenceInputContracts_js_1.evidenceInputSchema, right: evidenceInputContracts_js_1.evidenceInputSchema }));
var compareSourceToBundleFacts = {
    reference: sourceToBundleComparisonSchemas_js_1.compareSourceToBundleInputSchema.shape.reference,
};
/** Historical-source comparison accepting inline or same-session application Evidence. */
exports.compareSourceToBundleRequestSchema = zod_1.z.strictObject(__assign(__assign({}, compareSourceToBundleFacts), { application: evidenceInputContracts_js_1.evidenceInputSchema }));
var compareJavaScriptExportShapesFacts = {
    left_module_path: javascriptExportShapeComparisonSchemas_js_1.compareJavaScriptExportShapesInputSchema.shape.left_module_path,
    left_export_name: javascriptExportShapeComparisonSchemas_js_1.compareJavaScriptExportShapesInputSchema.shape.left_export_name,
    right_module_path: javascriptExportShapeComparisonSchemas_js_1.compareJavaScriptExportShapesInputSchema.shape.right_module_path,
    right_export_name: javascriptExportShapeComparisonSchemas_js_1.compareJavaScriptExportShapesInputSchema.shape.right_export_name,
};
/** Export-shape request accepting inline or same-session application Evidence. */
exports.compareJavaScriptExportShapesRequestSchema = zod_1.z.strictObject(__assign(__assign({}, compareJavaScriptExportShapesFacts), { left: evidenceInputContracts_js_1.evidenceInputSchema, right: evidenceInputContracts_js_1.evidenceInputSchema }));
