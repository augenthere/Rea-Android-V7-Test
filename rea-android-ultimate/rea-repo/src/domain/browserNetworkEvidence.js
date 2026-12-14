"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.browserNetworkHeadersSchema = exports.browserNetworkBodySchema = exports.browserNetworkContentSelectionSchema = exports.browserNetworkContentSelectionValuesSchema = exports.PLAYWRIGHT_RESPONSE_BODY_PROVENANCE_LIMITATION = void 0;
var node_crypto_1 = require("node:crypto");
var zod_1 = require("zod");
exports.PLAYWRIGHT_RESPONSE_BODY_PROVENANCE_LIMITATION = "Captured response-body bytes are the result of Playwright's Response.body() API. Playwright may satisfy that API with a credentialed follow-up load of the request URL when CDP has no body, so transaction and event links do not verify that retained bytes came from the original network transaction.";
/** Resolved network content selection recorded by a capture. */
exports.browserNetworkContentSelectionValuesSchema = zod_1.z.strictObject({
    request_body: zod_1.z.boolean(),
    response_body: zod_1.z.boolean(),
    header_values: zod_1.z.boolean(),
});
/** Caller omission selects metadata alone; individual content facets remain optional. */
exports.browserNetworkContentSelectionSchema = exports.browserNetworkContentSelectionValuesSchema
    .extend({
    request_body: zod_1.z.boolean().default(false),
    response_body: zod_1.z.boolean().default(false),
    header_values: zod_1.z.boolean().default(false),
})
    .default({
    request_body: false,
    response_body: false,
    header_values: false,
});
/** Self-verifying retained bytes, after any declared-secret redaction. */
var unavailableBrowserNetworkBodySchema = zod_1.z.discriminatedUnion("reason", [
    zod_1.z.strictObject({
        state: zod_1.z.literal("unavailable"),
        reason: zod_1.z.enum([
            "request-failed",
            "response-unfinished",
            "body-read-failed",
            "body-read-timeout",
            "cancelled",
            "capture-ended",
        ]),
        message: zod_1.z.string().min(1),
    }),
    zod_1.z.strictObject({
        state: zod_1.z.literal("unavailable"),
        reason: zod_1.z.literal("body-size-limit"),
        message: zod_1.z.string().min(1),
        limit_bytes: zod_1.z.number().int().positive().safe(),
        observed_bytes: zod_1.z.number().int().positive().safe(),
    }),
    zod_1.z.strictObject({
        state: zod_1.z.literal("unavailable"),
        reason: zod_1.z.literal("body-allocation-limit"),
        message: zod_1.z.string().min(1),
        limit_allocation_bytes: zod_1.z.number().int().positive().safe(),
        observed_allocation_bytes: zod_1.z.number().int().positive().safe(),
    }),
]);
exports.browserNetworkBodySchema = zod_1.z.union([
    zod_1.z.strictObject({ state: zod_1.z.literal("not_requested") }),
    zod_1.z.strictObject({ state: zod_1.z.literal("not_exposed") }),
    unavailableBrowserNetworkBodySchema,
    zod_1.z
        .strictObject({
        state: zod_1.z.literal("captured"),
        representation: zod_1.z.enum([
            "browser-exposed-request-bytes",
            "playwright-response-body-bytes",
            // Retained for captures produced before response-body provenance was
            // narrowed to the bytes Playwright exposes through Response.body().
            "browser-decoded-response-bytes",
        ]),
        encoding: zod_1.z.literal("base64"),
        content: zod_1.z.string(),
        bytes: zod_1.z.number().int().min(0),
        sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
        media_type: zod_1.z.string().nullable(),
        redacted: zod_1.z.boolean(),
    })
        .superRefine(function (artifact, context) {
        var bytes = Buffer.from(artifact.content, "base64");
        if (bytes.toString("base64") !== artifact.content)
            context.addIssue({
                code: "custom",
                path: ["content"],
                message: "Network body must use canonical base64",
            });
        if (bytes.length !== artifact.bytes)
            context.addIssue({
                code: "custom",
                path: ["bytes"],
                message: "Network body byte count disagrees with retained bytes",
            });
        if ((0, node_crypto_1.createHash)("sha256").update(bytes).digest("hex") !== artifact.sha256)
            context.addIssue({
                code: "custom",
                path: ["sha256"],
                message: "Network body digest disagrees with retained bytes",
            });
    }),
]);
/** Headers retain producer order and duplicates, with credential values removed. */
exports.browserNetworkHeadersSchema = zod_1.z.union([
    zod_1.z.strictObject({ state: zod_1.z.literal("not_requested") }),
    zod_1.z.strictObject({
        state: zod_1.z.literal("unavailable"),
        message: zod_1.z.string().min(1),
    }),
    zod_1.z.strictObject({
        state: zod_1.z.literal("captured"),
        items: zod_1.z.array(zod_1.z.strictObject({
            name: zod_1.z.string().min(1),
            value: zod_1.z.string().nullable(),
            redacted: zod_1.z.boolean(),
        })),
    }),
]);
