"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pwntoolsInputBytes = exports.pwntoolsInputBytesSchema = void 0;
var zod_1 = require("zod");
var PwntoolsRelease_js_1 = require("./PwntoolsRelease.js");
// The artifact is read into one in-memory buffer and staged again as a private
// snapshot before the owned bridge parses it under a 3 GiB address-space
// reservation, so an override stays within a third of that reservation.
var MAXIMUM_INPUT_BYTES = 1024 * 1024 * 1024;
/** Optional caller-supplied input bound, in bytes, without a decimal point. */
exports.pwntoolsInputBytesSchema = zod_1.z
    .string()
    .regex(/^[1-9]\d*$/u, "must be a positive decimal integer")
    .transform(Number)
    .pipe(zod_1.z.number().int().safe().max(MAXIMUM_INPUT_BYTES));
var CONSTRAINT = "REA_PWNTOOLS_MAX_INPUT_BYTES must be a decimal integer from 1 to " +
    "".concat(String(MAXIMUM_INPUT_BYTES), " bytes, and REA never installs Python or packages.");
/**
 * Resolve the admitted artifact size for the pwntools adapters. An unset value
 * keeps the shipped default, so the bound is only ever widened deliberately.
 */
var pwntoolsInputBytes = function (environment) {
    var value = environment.REA_PWNTOOLS_MAX_INPUT_BYTES;
    if (value === undefined)
        return { configured: true, bytes: PwntoolsRelease_js_1.PWNTOOLS_LIMITS.inputBytes };
    var parsed = exports.pwntoolsInputBytesSchema.safeParse(value);
    return parsed.success
        ? { configured: true, bytes: parsed.data }
        : { configured: false, error: CONSTRAINT };
};
exports.pwntoolsInputBytes = pwntoolsInputBytes;
