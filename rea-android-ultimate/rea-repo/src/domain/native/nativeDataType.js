"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.nativeDataTypeSchema = exports.nativeDataTypeInputSchema = void 0;
var zod_1 = require("zod");
var nativeMetadataRecovery_js_1 = require("./nativeMetadataRecovery.js");
/** Select a database type by exact category path or a defined typed data address. */
exports.nativeDataTypeInputSchema = zod_1.z
    .strictObject({
    type: zod_1.z.string().min(1).optional(),
    address: zod_1.z.string().min(1).optional(),
    document: zod_1.z.string().optional(),
})
    .refine(function (value) { return (value.type === undefined) !== (value.address === undefined); }, "Supply exactly one of type or address");
/** Types remain analysis database observations; child identities can be inspected separately. */
exports.nativeDataTypeSchema = zod_1.z.strictObject({
    status: zod_1.z.enum(["available", "unavailable"]),
    reason: zod_1.z.string().nullable(),
    id: zod_1.z.string().nullable(),
    name: zod_1.z.string().nullable(),
    kind: zod_1.z.enum([
        "struct",
        "union",
        "enum",
        "pointer",
        "array",
        "typedef",
        "scalar",
        "unsupported",
        "unavailable",
    ]),
    source: zod_1.z.literal("analysis-database"),
    source_archive: zod_1.z.string().nullable(),
    address: zod_1.z.string().nullable(),
    size_bytes: zod_1.z.number().int().nonnegative().nullable(),
    alignment_bytes: zod_1.z.number().int().positive().nullable(),
    packing_enabled: zod_1.z.boolean().nullable(),
    referenced_type: zod_1.z.string().nullable(),
    array_count: zod_1.z.number().int().nonnegative().nullable(),
    array_stride_bytes: zod_1.z.number().int().nonnegative().nullable(),
    fields: zod_1.z.array(zod_1.z.strictObject({
        ordinal: zod_1.z.number().int().nonnegative(),
        name: zod_1.z.string().nullable(),
        offset_bytes: zod_1.z.number().int().nonnegative(),
        size_bytes: zod_1.z.number().int().nonnegative().nullable(),
        type_id: zod_1.z.string(),
        bit_size: zod_1.z.number().int().nonnegative().nullable(),
        bit_offset: zod_1.z.number().int().nonnegative().nullable(),
        status: zod_1.z.enum(["observed", "unsupported"]),
        flexible_tail: zod_1.z.literal("unknown"),
    })),
    members: zod_1.z.array(zod_1.z.strictObject({ name: zod_1.z.string(), value: zod_1.z.string() })),
    total_fields: zod_1.z.number().int().nonnegative(),
    truncated: zod_1.z.boolean(),
    limitations: zod_1.z.array(zod_1.z.string()),
    metadata_recovery: nativeMetadataRecovery_js_1.nativeMetadataRecoverySchema.optional(),
});
