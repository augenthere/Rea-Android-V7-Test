"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apktoolResultSchemas = exports.apktoolRequestSchema = exports.apktoolInputSchemas = exports.androidLocaleQualifierSchema = void 0;
var zod_1 = require("zod");
var localPath_js_1 = require("../localPath.js");
var digests_js_1 = require("../digests.js");
var MAX_STRINGS = 2000;
var ANDROID_NON_LOCALE_QUALIFIERS = new Set([
    "car",
    "desk",
    "television",
    "appliance",
    "watch",
    "vrheadset",
    "night",
    "notnight",
]);
var localeQualifierSchema = zod_1.z
    .string()
    .min(2)
    .max(16)
    .regex(/^(?:[a-z]{2,3}(?:-(?:r?[A-Z]{2}|r?[0-9]{3}))?|b\+[a-z]{2,3}(?:\+[A-Za-z0-9]{2,8})*)$/u, "Locale must look like de, pt-BR, pt-rBR, or b+zh+Hans+CN")
    .refine(function (value) { return !ANDROID_NON_LOCALE_QUALIFIERS.has(value.toLowerCase()); }, "Android resource configuration qualifiers are not locales");
/** Locale language tags admitted by Android resource table selection. */
exports.androidLocaleQualifierSchema = localeQualifierSchema;
/**
 * Caller intent for Apktool-backed resource decoding. Apktool is
 * bring-your-own: REA never installs it, and decoding happens in a
 * provider-owned workspace that is removed after the facts are projected.
 */
exports.apktoolInputSchemas = {
    inspect_apktool_client: zod_1.z.strictObject({}),
    decode_android_resources: zod_1.z.strictObject({
        path: localPath_js_1.localPathStringSchema.describe("Local APK file to decode"),
        include_strings: zod_1.z
            .boolean()
            .default(true)
            .describe("Project res/values/strings.xml entries (bounded to ".concat(String(MAX_STRINGS), " entries)")),
        locale: exports.androidLocaleQualifierSchema
            .optional()
            .describe("Project strings from res/values-<locale>/strings.xml instead of the default table"),
    }),
};
/** Validate operation and input together so their types remain correlated. */
exports.apktoolRequestSchema = zod_1.z.discriminatedUnion("operation", [
    zod_1.z.strictObject({
        operation: zod_1.z.literal("inspect_apktool_client"),
        input: exports.apktoolInputSchemas.inspect_apktool_client,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("decode_android_resources"),
        input: exports.apktoolInputSchemas.decode_android_resources,
    }),
]);
var client = zod_1.z.strictObject({
    command: zod_1.z.string().min(1),
    command_source: zod_1.z.enum(["environment", "path"]),
    apktool_version: zod_1.z.string().min(1).nullable(),
});
/** Portable Apktool observations with explicit coverage limitations. */
exports.apktoolResultSchemas = {
    inspect_apktool_client: zod_1.z.strictObject({
        client: client,
    }),
    decode_android_resources: zod_1.z.strictObject({
        client: client,
        target: zod_1.z.strictObject({
            path: localPath_js_1.localPathStringSchema,
            bytes: zod_1.z.number().int().nonnegative(),
            sha256: digests_js_1.digestSchema,
        }),
        metadata: zod_1.z.strictObject({
            version_name: zod_1.z.string().nullable(),
            version_code: zod_1.z
                .string()
                .nullable()
                .describe("Version code exactly as apktool.yml prints it, e.g. '45' or '45.1'"),
            min_sdk_version: zod_1.z.string().nullable(),
            target_sdk_version: zod_1.z.string().nullable(),
            package_name: zod_1.z.string().nullable(),
        }),
        manifest: zod_1.z.string().nullable(),
        strings: zod_1.z.array(zod_1.z.strictObject({
            name: zod_1.z.string().min(1),
            value: zod_1.z.string(),
        })),
        locale: zod_1.z.string().nullable(),
        locales: zod_1.z.array(zod_1.z.string().min(1)),
        decoded_file_count: zod_1.z.number().int().nonnegative(),
        coverage: zod_1.z.enum(["complete", "partial"]),
    }),
};
