"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.nativeLoadImageSchema = exports.nativeLoadImageCheckSchema = exports.nativeLoadImageObservationSchema = void 0;
var zod_1 = require("zod");
var nativeMetadataRecovery_js_1 = require("./nativeMetadataRecovery.js");
var jsonValue_js_1 = require("../jsonValue.js");
var rawBinary_js_1 = require("../rawBinary.js");
var integer = zod_1.z.number().int().min(0).max(Number.MAX_SAFE_INTEGER);
var digest = zod_1.z.string().regex(/^[a-f0-9]{64}$/u);
var hexBytes = zod_1.z.string().regex(/^(?:[a-f0-9]{2})*$/u);
var address = zod_1.z.string().min(1);
/** Measured provider image, without exporting the complete executable bytes. */
exports.nativeLoadImageObservationSchema = zod_1.z.strictObject({
    metadata_recovery: zod_1.z.array(nativeMetadataRecovery_js_1.nativeMetadataRecoverySummarySchema).optional(),
    executable_format: zod_1.z.string().min(1),
    language_id: zod_1.z.string().min(1),
    compiler_spec_id: zod_1.z.string().min(1),
    image_base: address,
    default_address_space: zod_1.z.string().min(1),
    source_files: zod_1.z.array(zod_1.z.strictObject({
        name: zod_1.z.string(),
        size: integer,
        original_sha256: digest,
        modified_sha256: digest,
    })),
    mappings: zod_1.z.array(zod_1.z.strictObject({
        block: zod_1.z.string(),
        start: address,
        end: address,
        address_space: zod_1.z.string().min(1),
        initialized: zod_1.z.boolean(),
        loaded: zod_1.z.boolean(),
        overlay: zod_1.z.boolean(),
        length: integer.min(1),
        source_file_index: integer.nullable(),
        file_offset: integer.nullable(),
        sha256: digest.nullable(),
    })),
    relocations: zod_1.z.array(zod_1.z.strictObject({
        address: address,
        segment: integer.max(0xffff).nullable(),
        offset: integer.max(0xffff).nullable(),
        status: zod_1.z.string().min(1),
        type: zod_1.z.number().int(),
        values: zod_1.z.array(zod_1.z
            .number()
            .int()
            .min(Number.MIN_SAFE_INTEGER)
            .max(Number.MAX_SAFE_INTEGER)),
        original_bytes_hex: hexBytes.nullable(),
        memory_bytes_hex: hexBytes.nullable(),
    })),
    entry_points: zod_1.z.array(address),
    entry_context: zod_1.z.array(zod_1.z.strictObject({
        address: address,
        registers: zod_1.z.array(zod_1.z.strictObject({
            name: zod_1.z.string().min(1),
            value_hex: zod_1.z
                .string()
                .regex(/^0x[a-f0-9]+$/u)
                .nullable(),
        })),
    })),
});
/** Independent comparison, preserving both expectations and measured values. */
exports.nativeLoadImageCheckSchema = zod_1.z.strictObject({
    name: zod_1.z.string().min(1),
    matched: zod_1.z.boolean(),
    expected: jsonValue_js_1.jsonValueSchema,
    observed: jsonValue_js_1.jsonValueSchema,
    file_offset: integer.nullable(),
    address: address.nullable(),
});
/** Read-only native image verification; verified applies only to declared coverage. */
exports.nativeLoadImageSchema = zod_1.z.union([
    zod_1.z.strictObject({
        status: zod_1.z.literal("unsupported"),
        reason: zod_1.z.string().min(1),
        observations: exports.nativeLoadImageObservationSchema,
        limitations: zod_1.z.array(zod_1.z.string().min(1)),
    }),
    zod_1.z.strictObject({
        status: zod_1.z.enum(["verified", "mismatch"]),
        format: zod_1.z.enum(["dos-mz", "dos-com"]),
        target_sha256: digest,
        load_segment: integer.max(0xffff),
        header_bytes: integer,
        module_bytes: integer,
        overlay_bytes: integer,
        entry: zod_1.z.strictObject({
            relative_segment: integer.max(0xffff),
            offset: integer.max(0xffff),
            linear_address: address,
        }),
        observations: exports.nativeLoadImageObservationSchema,
        checks: zod_1.z.array(exports.nativeLoadImageCheckSchema),
        limitations: zod_1.z.array(zod_1.z.string().min(1)),
    }),
    zod_1.z.strictObject({
        status: zod_1.z.enum(["verified", "mismatch"]),
        format: zod_1.z.literal("raw-binary"),
        target_sha256: digest,
        architecture: rawBinary_js_1.binaryArchitectureSchema,
        language_id: zod_1.z.string().min(1),
        compiler_spec_id: zod_1.z.string().min(1),
        base_address: address,
        file_bytes: integer.min(1),
        entry: zod_1.z.strictObject({
            address: address,
            file_offset: zod_1.z.literal(0),
        }),
        observations: exports.nativeLoadImageObservationSchema,
        checks: zod_1.z.array(exports.nativeLoadImageCheckSchema),
        limitations: zod_1.z.array(zod_1.z.string().min(1)),
    }),
]);
