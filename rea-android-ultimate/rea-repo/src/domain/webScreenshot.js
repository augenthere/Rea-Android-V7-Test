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
exports.decodeCanonicalBase64 = exports.createWebScreenshotArtifact = exports.webScreenshotDiffSchema = exports.compareWebScreenshotsInputSchema = exports.webScreenshotSchema = exports.captureWebScreenshotInputSchema = exports.webScreenshotArtifactSchema = void 0;
var node_crypto_1 = require("node:crypto");
var zod_1 = require("zod");
var browserCompleteness_js_1 = require("./browserCompleteness.js");
var browserObservation_js_1 = require("./browserObservation.js");
var browserObservationSchemas_js_1 = require("./browserObservationSchemas.js");
/** Self-verifying inline PNG artifact for CLI/MCP parity. */
exports.webScreenshotArtifactSchema = zod_1.z
    .object({
    sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    bytes: zod_1.z.number().int().min(1),
    media_type: zod_1.z.literal("image/png"),
    data_base64: zod_1.z.string(),
})
    .superRefine(function (artifact, context) {
    var bytes = (0, exports.decodeCanonicalBase64)(artifact.data_base64);
    if (bytes === undefined) {
        context.addIssue({ code: "custom", message: "Invalid canonical base64" });
        return;
    }
    var sha256 = (0, node_crypto_1.createHash)("sha256").update(bytes).digest("hex");
    if (bytes.byteLength !== artifact.bytes || sha256 !== artifact.sha256)
        context.addIssue({
            code: "custom",
            message: "Screenshot artifact digest or size mismatch",
        });
});
/** Input for one read-only visible-viewport screenshot. */
exports.captureWebScreenshotInputSchema = zod_1.z.strictObject({
    cdp_endpoint: browserObservation_js_1.browserObservationEndpointSchema,
    allowed_origins: browserObservation_js_1.browserAllowedOriginsSchema,
    target_id: zod_1.z.string().trim().min(1),
});
/** Screenshot observation with embedded immutable artifact bytes. */
exports.webScreenshotSchema = zod_1.z.object({
    browser: browserObservationSchemas_js_1.browserVersionSchema,
    target: zod_1.z.object({
        target_id: zod_1.z.string(),
        url: zod_1.z.string(),
        origin: zod_1.z.string(),
    }),
    captured_at: zod_1.z.iso.datetime(),
    viewport: zod_1.z.object({
        width: zod_1.z.number().int().min(1),
        height: zod_1.z.number().int().min(1),
    }),
    artifact: exports.webScreenshotArtifactSchema,
    completeness: browserCompleteness_js_1.browserCompletenessSchema,
    limitations: zod_1.z.array(zod_1.z.string()),
});
/** Input for local pixel comparison of two screenshot artifacts. */
exports.compareWebScreenshotsInputSchema = zod_1.z.strictObject({
    before: exports.webScreenshotArtifactSchema,
    after: exports.webScreenshotArtifactSchema,
    channel_threshold: zod_1.z.number().int().min(0).max(255).default(0),
});
/** Value-only visual difference metrics; no OCR or image mutation. */
var webScreenshotDiffContextShape = {
    before: zod_1.z.object({
        width: zod_1.z.number().int().min(1),
        height: zod_1.z.number().int().min(1),
    }),
    after: zod_1.z.object({
        width: zod_1.z.number().int().min(1),
        height: zod_1.z.number().int().min(1),
    }),
    channel_threshold: zod_1.z.number().int().min(0).max(255),
    limitations: zod_1.z.array(zod_1.z.string()),
};
exports.webScreenshotDiffSchema = zod_1.z
    .discriminatedUnion("status", [
    zod_1.z.object(__assign(__assign({}, webScreenshotDiffContextShape), { status: zod_1.z.literal("identical"), compared_pixels: zod_1.z.number().int().positive(), changed_pixels: zod_1.z.literal(0), changed_ratio: zod_1.z.literal(0), maximum_channel_delta: zod_1.z.number().int().min(0).max(255), mean_absolute_channel_delta: zod_1.z.number().min(0).max(255) })),
    zod_1.z.object(__assign(__assign({}, webScreenshotDiffContextShape), { status: zod_1.z.literal("different"), compared_pixels: zod_1.z.number().int().positive(), changed_pixels: zod_1.z.number().int().positive(), changed_ratio: zod_1.z.number().positive().max(1), maximum_channel_delta: zod_1.z.number().int().positive().max(255), mean_absolute_channel_delta: zod_1.z.number().positive().max(255) })),
    zod_1.z.object(__assign(__assign({}, webScreenshotDiffContextShape), { status: zod_1.z.literal("dimension_mismatch"), compared_pixels: zod_1.z.literal(0), changed_pixels: zod_1.z.null(), changed_ratio: zod_1.z.null(), maximum_channel_delta: zod_1.z.null(), mean_absolute_channel_delta: zod_1.z.null() })),
])
    .superRefine(function (diff, context) {
    var sameDimensions = diff.before.width === diff.after.width &&
        diff.before.height === diff.after.height;
    if (sameDimensions !== (diff.status !== "dimension_mismatch"))
        context.addIssue({
            code: "custom",
            path: ["status"],
            message: "Screenshot comparison status must match viewport dimensions",
        });
    if (diff.status !== "dimension_mismatch" &&
        diff.compared_pixels !== diff.before.width * diff.before.height)
        context.addIssue({
            code: "custom",
            path: ["compared_pixels"],
            message: "Compared pixel count must match the shared dimensions",
        });
});
/** Create a content-addressed PNG artifact from captured bytes. */
var createWebScreenshotArtifact = function (bytes) {
    var sha256 = (0, node_crypto_1.createHash)("sha256").update(bytes).digest("hex");
    return exports.webScreenshotArtifactSchema.parse({
        sha256: sha256,
        bytes: bytes.byteLength,
        media_type: "image/png",
        data_base64: bytes.toString("base64"),
    });
};
exports.createWebScreenshotArtifact = createWebScreenshotArtifact;
/** Strict canonical base64 decoder used before digest validation. */
var decodeCanonicalBase64 = function (value) {
    if (value.length === 0 || value.length % 4 !== 0)
        return undefined;
    var decoded = Buffer.from(value, "base64");
    return decoded.toString("base64") === value ? decoded : undefined;
};
exports.decodeCanonicalBase64 = decodeCanonicalBase64;
