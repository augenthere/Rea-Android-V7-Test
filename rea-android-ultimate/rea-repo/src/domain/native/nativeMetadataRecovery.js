"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.nativeMetadataRecoverySummarySchema = exports.nativeMetadataRecoverySchema = void 0;
var zod_1 = require("zod");
var address = zod_1.z.string().regex(/^0x[0-9a-f]+$/u);
var relatedType = zod_1.z.strictObject({ address: address, type: zod_1.z.string().nullable() });
/** Runtime-format metadata recovered in an analysis image, with explicit inference boundaries. */
exports.nativeMetadataRecoverySchema = zod_1.z.strictObject({
    format: zod_1.z.literal("dotnet-nativeaot"),
    /** Identifies parser-only facts without claiming Ghidra defined a DataType. */
    source: zod_1.z.enum(["analysis-database", "read-only-derived-overlay"]).optional(),
    status: zod_1.z.enum(["complete", "partial"]),
    header_address: address,
    format_major: zod_1.z.number().int().nonnegative(),
    format_minor: zod_1.z.number().int().nonnegative(),
    method_table_address: address,
    name_origin: zod_1.z.enum(["generated", "inferred"]),
    original_name: zod_1.z.null(),
    base_size_bytes: zod_1.z.number().int().nonnegative(),
    related_type: relatedType.nullable(),
    interfaces: zod_1.z.array(relatedType),
    virtual_slots: zod_1.z.array(zod_1.z.strictObject({
        slot: zod_1.z.number().int().nonnegative(),
        slot_address: address,
        target_address: address.nullable(),
        procedure_name: zod_1.z.string().nullable(),
        basis: zod_1.z.literal("method-table-pointer"),
    })),
    derived_memory: zod_1.z
        .strictObject({
        address: address,
        size_bytes: zod_1.z.number().int().nonnegative(),
        sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
        file_offset: zod_1.z.null(),
    })
        .nullable(),
    truncated: zod_1.z.boolean().optional(),
    virtual_slots_omitted: zod_1.z.number().int().nonnegative().optional(),
    interfaces_omitted: zod_1.z.number().int().nonnegative().optional(),
    output_budget_bytes: zod_1.z.number().int().nonnegative().optional(),
    diagnostics: zod_1.z.array(zod_1.z.string()),
    limitations: zod_1.z.array(zod_1.z.string()),
});
/** Discover a recovered runtime format and reusable type identities from the loaded image. */
exports.nativeMetadataRecoverySummarySchema = zod_1.z.strictObject({
    format: zod_1.z.literal("dotnet-nativeaot"),
    analysis_mode: zod_1.z.literal("read-only-derived-overlay").optional(),
    status: zod_1.z.enum(["complete", "partial", "not_applicable"]),
    reason: zod_1.z.string().nullable(),
    analysis_artifact_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    header_address: address.nullable(),
    discovery: zod_1.z.enum(["symbol", "signature-heuristic"]).nullable(),
    format_major: zod_1.z.number().int().nonnegative().nullable(),
    format_minor: zod_1.z.number().int().nonnegative().nullable(),
    method_tables: zod_1.z.number().int().nonnegative(),
    types: zod_1.z.array(relatedType),
    frozen_strings: zod_1.z
        .array(zod_1.z.strictObject({ address: address, value: zod_1.z.string() }))
        .optional(),
    truncated: zod_1.z.boolean().optional(),
    types_omitted: zod_1.z.number().int().nonnegative().optional(),
    frozen_strings_omitted: zod_1.z.number().int().nonnegative().optional(),
    output_budget_bytes: zod_1.z.number().int().nonnegative().optional(),
    derived_overlay: zod_1.z
        .strictObject({
        address: address,
        size_bytes: zod_1.z.number().int().nonnegative(),
        sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    })
        .nullable()
        .optional(),
    derived_memory: exports.nativeMetadataRecoverySchema.shape.derived_memory,
    coverage: zod_1.z
        .strictObject({
        frozen_object_candidates: zod_1.z.number().int().nonnegative().optional(),
        frozen_objects_annotated: zod_1.z.number().int().nonnegative().optional(),
        pointer_candidates_examined: zod_1.z.number().int().nonnegative().optional(),
        pointer_slots_examined: zod_1.z.number().int().nonnegative().optional(),
        scan_bytes_examined: zod_1.z.number().int().nonnegative().optional(),
        scan_bytes_omitted: zod_1.z.number().int().nonnegative().optional(),
        rtr_signature_scan_bytes_examined: zod_1.z
            .number()
            .int()
            .nonnegative()
            .optional(),
        rtr_signature_scan_bytes_omitted: zod_1.z
            .number()
            .int()
            .nonnegative()
            .optional(),
        method_table_validation_items_examined: zod_1.z
            .number()
            .int()
            .nonnegative()
            .optional(),
        work_units_examined: zod_1.z.number().int().nonnegative().optional(),
        method_tables_recovered: zod_1.z.number().int().nonnegative().optional(),
        frozen_string_candidates: zod_1.z.number().int().nonnegative().optional(),
        frozen_scan_bytes_examined: zod_1.z.number().int().nonnegative().optional(),
        frozen_scan_bytes_omitted: zod_1.z.number().int().nonnegative().optional(),
        frozen_string_data_bytes_examined: zod_1.z
            .number()
            .int()
            .nonnegative()
            .optional(),
        source_bytes_examined: zod_1.z.number().int().nonnegative().optional(),
        source_bytes_omitted: zod_1.z.number().int().nonnegative().optional(),
        source_byte_budget_bytes: zod_1.z.number().int().nonnegative().optional(),
        work_budget_units: zod_1.z.number().int().nonnegative().optional(),
        working_memory_budget_bytes: zod_1.z.number().int().nonnegative().optional(),
        working_memory_bytes_peak: zod_1.z.number().int().nonnegative().optional(),
        truncation_reason: zod_1.z
            .enum([
            "source-byte-budget",
            "work-unit-budget",
            "working-memory-budget",
            "response-budget",
        ])
            .optional(),
        basis: zod_1.z.enum([
            "rehydrated-pointer-candidates-and-committed-instance-types",
            "raw-image-pointer-scan",
            "raw-image-and-rehydrated-pointer-scan",
            "unsupported-layout",
            "no-rtr-header",
        ]),
    })
        .nullable(),
    diagnostics: zod_1.z.array(zod_1.z.string()),
    limitations: zod_1.z.array(zod_1.z.string()),
});
