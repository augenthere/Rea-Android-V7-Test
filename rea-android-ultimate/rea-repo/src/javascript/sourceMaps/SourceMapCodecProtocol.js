"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sourceMapCodecReplySchema = exports.sourceMapCodecInputSchema = void 0;
var zod_1 = require("zod");
var webSourceLocation_js_1 = require("../../domain/webSourceLocation.js");
/** Trusted codec process input; captured application code is never evaluated. */
exports.sourceMapCodecInputSchema = zod_1.z.strictObject({
    text: zod_1.z.string(),
    url: zod_1.z.string().min(1),
    position: webSourceLocation_js_1.webSourcePositionSchema,
});
/** Codec success or a specific producer/resource constraint. */
exports.sourceMapCodecReplySchema = zod_1.z.discriminatedUnion("state", [
    zod_1.z.strictObject({
        state: zod_1.z.literal("success"),
        report: webSourceLocation_js_1.webSourceMapReportSchema,
    }),
    zod_1.z.strictObject({
        state: zod_1.z.literal("failure"),
        reason: zod_1.z.enum(["format", "unsupported", "limit"]),
        message: zod_1.z.string(),
    }),
]);
