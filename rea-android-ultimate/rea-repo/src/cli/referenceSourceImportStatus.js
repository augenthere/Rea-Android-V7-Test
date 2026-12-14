"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isReferenceSourceImportCliFailure = void 0;
var zod_1 = require("zod");
var cliLogging_js_1 = require("../cliLogging.js");
var referenceSourceImportFailureSchema = zod_1.z.strictObject({
    error: zod_1.z.literal("Import failed"),
    category: zod_1.z.enum([
        "cancelled",
        "invalid_input",
        "unsupported_host",
        "execution_failure",
    ]),
    message: zod_1.z.string().min(1),
    cleanup: zod_1.z
        .strictObject({
        reason: zod_1.z.string().min(1),
        resources: zod_1.z.array(zod_1.z.string().min(1)),
    })
        .optional(),
    partial: zod_1.z.unknown().optional(),
});
/** Identify the historical-source import command's failed operation outputs. */
var isReferenceSourceImportCliFailure = function (value) {
    return referenceSourceImportFailureSchema.safeParse(value).success ||
        (0, cliLogging_js_1.isCliOperationFailure)(value);
};
exports.isReferenceSourceImportCliFailure = isReferenceSourceImportCliFailure;
