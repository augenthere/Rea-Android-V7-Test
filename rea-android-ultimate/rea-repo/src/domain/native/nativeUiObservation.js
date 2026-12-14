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
exports.nativeUiResultSchema = exports.nativeUiSnapshotSchema = exports.nativeUiScenarioInputSchema = exports.nativeUiObservationInputSchema = void 0;
var node_crypto_1 = require("node:crypto");
var zod_1 = require("zod");
var webScreenshot_js_1 = require("../webScreenshot.js");
var pngHeader_js_1 = require("../pngHeader.js");
var scope = {
    pid: zod_1.z.number().int().positive(),
    window_id: zod_1.z.number().int().positive(),
    screenshot: zod_1.z.boolean().default(true),
    accessibility: zod_1.z.boolean().default(true),
    max_nodes: zod_1.z
        .number()
        .int()
        .positive()
        .safe()
        .default(500)
        .describe("Maximum accessibility nodes per capture; increase for large windows."),
};
/** Opt-in passive observation binds one already-running process and window. */
exports.nativeUiObservationInputSchema = zod_1.z.strictObject(scope);
/** Active scenarios use explicit actions and leave application state as-is. */
exports.nativeUiScenarioInputSchema = zod_1.z.strictObject(__assign(__assign({}, scope), { steps: zod_1.z
        .array(zod_1.z.discriminatedUnion("kind", [
        zod_1.z.strictObject({
            kind: zod_1.z.literal("click"),
            path: zod_1.z.array(zod_1.z.number().int().nonnegative()).max(32),
        }),
        zod_1.z.strictObject({
            kind: zod_1.z.literal("scroll"),
            path: zod_1.z.array(zod_1.z.number().int().nonnegative()).max(32),
            direction: zod_1.z.enum(["increment", "decrement"]),
        }),
        zod_1.z.strictObject({
            kind: zod_1.z.literal("key-entry"),
            path: zod_1.z.array(zod_1.z.number().int().nonnegative()).max(32),
            text: zod_1.z.string(),
        }),
        zod_1.z.strictObject({
            kind: zod_1.z.literal("wait"),
            milliseconds: zod_1.z
                .number()
                .int()
                .min(0)
                .max(180000)
                .describe("Wait duration in milliseconds, within the 180-second operation deadline."),
        }),
    ]))
        .min(1) }));
/** Ordered captures and failures distinguish missing observation from a failed action. */
var nativeUiScreenshotSchema = zod_1.z
    .strictObject({
    mime_type: zod_1.z.literal("image/png"),
    base64: zod_1.z
        .string()
        .min(4)
        .describe("Canonical base64 encoding of PNG bytes; the decoded bytes must have a PNG signature and IHDR chunk."),
    sha256: zod_1.z
        .string()
        .regex(/^[a-f0-9]{64}$/u)
        .describe("SHA-256 digest of the decoded PNG bytes."),
    width: zod_1.z
        .number()
        .int()
        .positive()
        .describe("Must equal the width encoded in the PNG IHDR chunk."),
    height: zod_1.z
        .number()
        .int()
        .positive()
        .describe("Must equal the height encoded in the PNG IHDR chunk."),
})
    .superRefine(function (screenshot, context) {
    var bytes = (0, webScreenshot_js_1.decodeCanonicalBase64)(screenshot.base64);
    if (bytes === undefined) {
        context.addIssue({
            code: "custom",
            message: "Invalid canonical PNG base64",
        });
        return;
    }
    if ((0, node_crypto_1.createHash)("sha256").update(bytes).digest("hex") !== screenshot.sha256)
        context.addIssue({
            code: "custom",
            message: "PNG screenshot digest mismatch",
        });
    var dimensions = (0, pngHeader_js_1.readPngHeaderDimensions)(bytes);
    if (dimensions === undefined) {
        context.addIssue({
            code: "custom",
            message: "Screenshot bytes are not a PNG image",
        });
        return;
    }
    if (dimensions.width !== screenshot.width ||
        dimensions.height !== screenshot.height)
        context.addIssue({
            code: "custom",
            message: "PNG screenshot dimensions mismatch",
        });
});
exports.nativeUiSnapshotSchema = zod_1.z.strictObject({
    window: zod_1.z.strictObject({
        pid: zod_1.z.number().int().positive(),
        window_id: zod_1.z.number().int().positive(),
        executable: zod_1.z.string(),
        launch_time: zod_1.z.number(),
        title: zod_1.z.string(),
    }),
    nodes: zod_1.z.array(zod_1.z.strictObject({
        path: zod_1.z.array(zod_1.z.number().int().nonnegative()),
        role: zod_1.z.string().nullable(),
        title: zod_1.z.string().nullable(),
        value: zod_1.z.string().nullable(),
        actions: zod_1.z.array(zod_1.z.string()),
        children_count: zod_1.z.number().int().nonnegative().nullable(),
    })),
    truncated: zod_1.z.boolean(),
    screenshot: nativeUiScreenshotSchema.nullable(),
    gaps: zod_1.z.array(zod_1.z.string()),
});
exports.nativeUiResultSchema = zod_1.z.strictObject({
    target_sha256: zod_1.z.string(),
    initial: exports.nativeUiSnapshotSchema,
    steps: zod_1.z.array(zod_1.z.strictObject({
        index: zod_1.z.number().int().nonnegative(),
        kind: zod_1.z.string(),
        before: exports.nativeUiSnapshotSchema,
        after: exports.nativeUiSnapshotSchema.nullable(),
        outcome: zod_1.z.enum(["completed", "failed", "cancelled"]),
        reason: zod_1.z.string().nullable(),
    })),
    restore: zod_1.z.literal("leave-as-is"),
    limitations: zod_1.z.array(zod_1.z.string()),
});
