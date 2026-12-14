"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.androidPartialObservationSchema = void 0;
var zod_1 = require("zod");
var digests_js_1 = require("../digests.js");
var jsonValue_js_1 = require("../jsonValue.js");
var localPath_js_1 = require("../localPath.js");
var operationSchema = zod_1.z.enum([
    "inspect_android_package",
    "search_android_classes",
    "inspect_android_class",
    "inspect_android_method",
    "trace_android_references",
]);
/** JSON-safe Android provider facts collected before an analysis failure. */
exports.androidPartialObservationSchema = zod_1.z.strictObject({
    provider_id: zod_1.z.literal("jadx"),
    operation: operationSchema,
    target: zod_1.z.strictObject({
        selected_path: localPath_js_1.localPathStringSchema,
        path: localPath_js_1.localPathStringSchema,
        sha256: digests_js_1.digestSchema,
        format: zod_1.z.literal("apk"),
    }),
    provider_facts: zod_1.z.strictObject({
        jar_sha256: digests_js_1.digestSchema.nullable(),
        bridge_sha256: digests_js_1.digestSchema.nullable(),
        bridge_name: zod_1.z.string().min(1),
        bridge_version: zod_1.z.string().min(1),
        server_name: zod_1.z.string().nullable(),
        server_version: zod_1.z.string().nullable(),
        engine_version: zod_1.z.string().min(1).nullable(),
    }),
    calls: zod_1.z.array(zod_1.z.strictObject({
        operation: zod_1.z.string().min(1),
        input: jsonValue_js_1.jsonObjectSchema,
        response: jsonValue_js_1.jsonValueSchema,
    })),
});
