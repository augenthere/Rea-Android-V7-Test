"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.compareBrowserCaptures = exports.browserCaptureComparisonSchema = exports.browserCaptureComparisonInputSchema = void 0;
var zod_1 = require("zod");
var browserScenarioDiff_js_1 = require("./browserScenarioDiff.js");
var webCaptureDiff_js_1 = require("./webCaptureDiff.js");
var browserScenarioDiffValues_js_1 = require("./browserScenarioDiffValues.js");
var webCaptureDiffSchemas_js_1 = require("./webCaptureDiffSchemas.js");
/** Mutually exclusive passive and scenario capture comparison inputs. */
exports.browserCaptureComparisonInputSchema = zod_1.z.union([webCaptureDiffSchemas_js_1.compareWebCapturesInputSchema, browserScenarioDiffValues_js_1.compareBrowserScenariosInputSchema], {
    // Standard Schema clients expose the union message, not its branch errors.
    error: function (issue) {
        return issue.code === "invalid_union"
            ? zod_1.z.prettifyError(new zod_1.z.ZodError(issue.errors.flat()))
            : undefined;
    },
});
/** Result from passive page or browser scenario comparison. */
exports.browserCaptureComparisonSchema = zod_1.z.union([
    browserScenarioDiffValues_js_1.browserScenarioDiffSchema,
    webCaptureDiffSchemas_js_1.webCaptureDiffSchema,
]);
/** Dispatch a parsed capture comparison to its pure domain comparator. */
var compareBrowserCaptures = function (input) {
    return "before_scenario" in input
        ? (0, browserScenarioDiff_js_1.compareBrowserScenarios)(input)
        : (0, webCaptureDiff_js_1.compareWebCaptures)(input);
};
exports.compareBrowserCaptures = compareBrowserCaptures;
