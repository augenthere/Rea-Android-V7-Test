"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.responseResult = exports.parseBridgeMessageLine = void 0;
var zod_1 = require("zod");
var hopperErrors_js_1 = require("../domain/hopperErrors.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var result_js_1 = require("../domain/result.js");
var safeJson_js_1 = require("../domain/safeJson.js");
var remoteErrorSchema = zod_1.z
    .object({
    code: zod_1.z.number().int(),
    message: zod_1.z.string(),
    type: zod_1.z
        .enum([
        "remote",
        "authorization",
        "invalid_request",
        "capability_unavailable",
        "bridge_exception",
    ])
        .default("remote"),
})
    .strict();
var responseSchema = zod_1.z.union([
    zod_1.z
        .object({
        id: zod_1.z.number().int().nonnegative(),
        result: jsonValue_js_1.jsonValueSchema,
    })
        .strict(),
    zod_1.z
        .object({
        id: zod_1.z.number().int().nonnegative(),
        error: remoteErrorSchema,
    })
        .strict(),
]);
var eventSchema = zod_1.z
    .object({
    id: zod_1.z.number().int().nonnegative(),
    event: zod_1.z.discriminatedUnion("type", [
        zod_1.z
            .object({
            type: zod_1.z.literal("progress"),
            phase: zod_1.z.string().min(1),
            completed: zod_1.z.number().nonnegative().finite(),
            total: zod_1.z.number().nonnegative().finite().nullable(),
            message: zod_1.z.string().min(1),
            terminal: zod_1.z.boolean().optional(),
        })
            .strict(),
        zod_1.z
            .object({
            type: zod_1.z.literal("diagnostic"),
            error: remoteErrorSchema,
        })
            .strict(),
    ]),
})
    .strict()
    .superRefine(function (message, context) {
    if (message.event.type === "progress" &&
        message.event.total !== null &&
        message.event.completed > message.event.total) {
        context.addIssue({
            code: "custom",
            message: "Progress total cannot be less than completed",
            path: ["event", "total"],
        });
    }
});
var messageSchema = zod_1.z.union([responseSchema, eventSchema]);
/** Parse one complete Hopper NDJSON response or event line. */
var parseBridgeMessageLine = function (line) {
    var decodedResult = (0, safeJson_js_1.safeParseJson)(line);
    if (!decodedResult.ok)
        return (0, result_js_1.err)(new hopperErrors_js_1.HopperProtocolError("Hopper returned malformed JSON", {
            cause: decodedResult.cause,
        }));
    var decoded = decodedResult.value;
    var parsed = messageSchema.safeParse(decoded);
    return parsed.success
        ? (0, result_js_1.ok)(parsed.data)
        : (0, result_js_1.err)(new hopperErrors_js_1.HopperProtocolError("Hopper returned a message outside the bridge contract", { cause: parsed.error }));
};
exports.parseBridgeMessageLine = parseBridgeMessageLine;
/** Project a parsed response into its result or expected remote failure. */
var responseResult = function (response) {
    return "error" in response
        ? (0, result_js_1.err)(new hopperErrors_js_1.HopperRemoteError(response.error.code, response.error.message, {
            diagnosticType: response.error.type,
        }))
        : (0, result_js_1.ok)(response.result);
};
exports.responseResult = responseResult;
