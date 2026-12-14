"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.managedNativeBoundaryInspectionSchema = exports.managedMemberInspectionSchema = exports.managedArtifactInspectionSchema = exports.cliMetadataGuidSchema = void 0;
var zod_1 = require("zod");
var digests_js_1 = require("../digests.js");
var tokenSchema = zod_1.z.string().regex(/^0x[0-9a-f]{8}$/u);
var offsetSchema = zod_1.z.number().int().min(0);
/** A 16-byte CLI metadata GUID without RFC 4122 version/variant restrictions. */
exports.cliMetadataGuidSchema = zod_1.z
    .string()
    .regex(/^[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/u);
var publicKeyIdentitySchema = zod_1.z.object({
    kind: zod_1.z.enum(["none", "public-key", "public-key-token"]),
    byte_length: zod_1.z.number().int().min(0),
    sha256: digests_js_1.digestSchema.nullable(),
    token: zod_1.z
        .string()
        .regex(/^[a-f0-9]{16}$/u)
        .nullable(),
});
var assemblyIdentitySchema = zod_1.z.object({
    name: zod_1.z.string(),
    version: zod_1.z.string().regex(/^\d+\.\d+\.\d+\.\d+$/u),
    culture: zod_1.z.string().nullable(),
    flags: zod_1.z.number().int().min(0).max(4294967295),
    hash_algorithm: zod_1.z.number().int().min(0).max(4294967295),
    public_key: publicKeyIdentitySchema,
    token: tokenSchema,
    row_offset: offsetSchema,
});
var moduleIdentitySchema = zod_1.z.object({
    name: zod_1.z.string(),
    generation: zod_1.z.number().int().min(0).max(0xffff),
    mvid: exports.cliMetadataGuidSchema.nullable(),
    enc_id: exports.cliMetadataGuidSchema.nullable(),
    enc_base_id: exports.cliMetadataGuidSchema.nullable(),
    token: tokenSchema,
    row_offset: offsetSchema,
});
var assemblyReferenceSchema = zod_1.z.object({
    name: zod_1.z.string(),
    version: zod_1.z.string().regex(/^\d+\.\d+\.\d+\.\d+$/u),
    culture: zod_1.z.string().nullable(),
    flags: zod_1.z.number().int().min(0).max(4294967295),
    public_key_or_token: publicKeyIdentitySchema,
    hash_value_sha256: digests_js_1.digestSchema.nullable(),
    hash_value_length: zod_1.z.number().int().min(0),
    token: tokenSchema,
    row_offset: offsetSchema,
});
var managedResourceSchema = zod_1.z.object({
    name: zod_1.z.string(),
    flags: zod_1.z.number().int().min(0).max(4294967295),
    visibility: zod_1.z.enum(["public", "private", "unknown"]),
    implementation_token: tokenSchema.nullable(),
    embedded: zod_1.z.boolean(),
    declared_offset: zod_1.z.number().int().min(0).max(4294967295),
    data_length: zod_1.z.number().int().min(0).nullable(),
    data_sha256: digests_js_1.digestSchema.nullable(),
    token: tokenSchema,
    row_offset: offsetSchema,
});
var customAttributeSchema = zod_1.z.object({
    parent_token: tokenSchema,
    constructor_token: tokenSchema.nullable(),
    type_name: zod_1.z.string().nullable(),
    value_length: zod_1.z.number().int().min(0),
    value_sha256: digests_js_1.digestSchema,
    decoded_fixed_string: zod_1.z.string().nullable(),
    token: tokenSchema,
    row_offset: offsetSchema,
});
var managedSignatureSchema = zod_1.z.object({
    raw_length: zod_1.z.number().int().min(0),
    raw_sha256: digests_js_1.digestSchema,
    // Evidence recorded before this field existed reads back as null.
    resolved_sha256: digests_js_1.digestSchema
        .nullable()
        .default(null)
        .describe("SHA-256 of the raw signature with each TypeDef or TypeRef operand replaced by that type's namespace-qualified name; equals raw_sha256 when the signature names no types. Unlike raw_sha256 it does not depend on build-local metadata rows. Null when the signature could not be decoded or names a type REA could not resolve, such as a TypeSpec."),
    kind: zod_1.z.enum(["method", "field", "unknown"]),
    parse_status: zod_1.z.enum(["decoded", "partial", "unsupported", "malformed"]),
    calling_convention: zod_1.z.string().nullable(),
    generic_parameter_count: zod_1.z.number().int().min(0).nullable(),
    parameter_count: zod_1.z.number().int().min(0).nullable(),
    return_type: zod_1.z.string().nullable(),
    parameter_types: zod_1.z.array(zod_1.z.string()),
    field_type: zod_1.z.string().nullable(),
    issue: zod_1.z.string().nullable(),
});
var managedTypeSchema = zod_1.z.object({
    token: tokenSchema,
    row_offset: offsetSchema,
    namespace: zod_1.z.string(),
    name: zod_1.z.string(),
    full_name: zod_1.z.string(),
    name_sha256: digests_js_1.digestSchema
        .nullable()
        .default(null)
        .describe("Framed nominal namespace/name/enclosing-name digest, independent of build-local rows. Null for historical Evidence or unresolved nesting; defining assemblies and CLR runtime identity are not established."),
    flags: zod_1.z.number().int().min(0).max(4294967295),
    extends_token: tokenSchema.nullable(),
    enclosing_type_token: tokenSchema
        .nullable()
        .default(null)
        .describe("Observed enclosing TypeDef from NestedClass; null when no enclosing entry was available, which alone does not establish top-level identity."),
    field_list: zod_1.z.object({
        first_row: zod_1.z.number().int().min(1).nullable(),
        last_row: zod_1.z.number().int().min(0).nullable(),
        count: zod_1.z.number().int().min(0),
    }),
    method_list: zod_1.z.object({
        first_row: zod_1.z.number().int().min(1).nullable(),
        last_row: zod_1.z.number().int().min(0).nullable(),
        count: zod_1.z.number().int().min(0),
    }),
});
/** One ExportedType row: a type this assembly exports from another module or forwards. */
var managedExportedTypeSchema = zod_1.z.object({
    token: tokenSchema,
    row_offset: offsetSchema,
    namespace: zod_1.z.string(),
    name: zod_1.z.string(),
    flags: zod_1.z.number().int().min(0).max(4294967295),
    forwarder: zod_1.z.boolean(),
    type_def_id: zod_1.z.number().int().min(0).max(4294967295),
    implementation_token: tokenSchema.nullable(),
});
var managedFieldSchema = zod_1.z.object({
    token: tokenSchema,
    row_offset: offsetSchema,
    declaring_type_token: tokenSchema.nullable(),
    declaring_type: zod_1.z.string().nullable(),
    name: zod_1.z.string(),
    flags: zod_1.z.number().int().min(0).max(0xffff),
    signature: managedSignatureSchema,
});
var managedExceptionRegionSchema = zod_1.z.object({
    flags: zod_1.z.number().int().min(0).max(4294967295),
    try_offset: zod_1.z.number().int().min(0),
    try_length: zod_1.z.number().int().min(0),
    handler_offset: zod_1.z.number().int().min(0),
    handler_length: zod_1.z.number().int().min(0),
    class_token: tokenSchema.nullable(),
    filter_offset: zod_1.z.number().int().min(0).nullable(),
});
var managedInstructionAnchorSchema = zod_1.z.object({
    il_offset: zod_1.z.number().int().min(0),
    opcode: zod_1.z.string().min(1),
    operand_kind: zod_1.z.enum([
        "none",
        "branch",
        "constant",
        "field",
        "method",
        "signature",
        "string",
        "switch",
        "token",
        "type",
        "variable",
        "unknown",
    ]),
    operand: zod_1.z.string().nullable(),
});
var managedMethodBodySchema = zod_1.z.object({
    status: zod_1.z.enum(["present", "partial", "absent", "malformed"]),
    header_format: zod_1.z.enum(["tiny", "fat", "none", "unknown"]),
    rva: zod_1.z.number().int().min(0).max(4294967295),
    file_offset: offsetSchema.nullable(),
    max_stack: zod_1.z.number().int().min(0).nullable(),
    init_locals: zod_1.z.boolean().nullable(),
    local_var_sig_token: tokenSchema.nullable(),
    il_size: zod_1.z.number().int().min(0),
    il_sha256: digests_js_1.digestSchema
        .nullable()
        .describe("SHA-256 of exactly the raw il_size CIL bytes; excludes the method header, locals signature, alignment, and extra sections"),
    normalized_il_sha256: digests_js_1.digestSchema
        .nullable()
        .describe("Member-result-v1 SHA-256 of UTF-8 JSON [opcode, operand_kind, operand] tuples for a complete decode; retains build-local tokens, omits switch targets, and excludes headers, locals, and exception regions"),
    instruction_count: zod_1.z.number().int().min(0),
    decoded_instruction_count: zod_1.z.number().int().min(0),
    truncated_instructions: zod_1.z.number().int().min(0),
    opcode_counts: zod_1.z.record(zod_1.z.string(), zod_1.z.number().int().min(1)),
    anchors: zod_1.z.array(managedInstructionAnchorSchema),
    exception_regions: zod_1.z.array(managedExceptionRegionSchema),
    issue: zod_1.z.string().nullable(),
});
var managedMethodSchema = zod_1.z.object({
    token: tokenSchema,
    row_offset: offsetSchema,
    declaring_type_token: tokenSchema.nullable(),
    declaring_type: zod_1.z.string().nullable(),
    name: zod_1.z.string(),
    rva: zod_1.z.number().int().min(0).max(4294967295),
    impl_flags: zod_1.z.number().int().min(0).max(0xffff),
    flags: zod_1.z.number().int().min(0).max(0xffff),
    signature: managedSignatureSchema,
    body: managedMethodBodySchema,
});
// Declaring types are namespace-qualified like TypeDef `full_name`, nested
// types keep bare names, and a generic instantiation names its generic type.
// Evidence recorded before declaring types were named reads them as null.
var declaringTypeNameSchema = zod_1.z.string().nullable().default(null);
var managedMemberReferenceSchema = zod_1.z.object({
    token: tokenSchema,
    row_offset: offsetSchema,
    parent_token: tokenSchema.nullable(),
    parent_name: declaringTypeNameSchema.describe("Name of a TypeDef, TypeRef, or generic-instantiation TypeSpec parent; null for other parents or when unknown"),
    name: zod_1.z.string(),
    signature: managedSignatureSchema,
});
var managedUserStringSchema = zod_1.z.object({
    token: tokenSchema,
    offset: offsetSchema.describe("File offset of the #US item"),
    value: zod_1.z
        .string()
        .describe("Decoded UTF-16 code units, excluding the terminal flag byte; unpaired surrogates are kept"),
});
var managedModuleReferenceSchema = zod_1.z.object({
    token: tokenSchema,
    row_offset: offsetSchema,
    name: zod_1.z.string(),
});
var managedNativeImportSchema = zod_1.z.object({
    token: tokenSchema,
    row_offset: offsetSchema,
    mapping_flags: zod_1.z.number().int().min(0).max(0xffff),
    mapping_flags_hex: zod_1.z.string().regex(/^0x[0-9a-f]{4}$/u),
    member_token: tokenSchema.nullable(),
    member_kind: zod_1.z.enum(["method", "field", "unknown"]),
    member_name: zod_1.z.string().nullable(),
    import_name: zod_1.z.string(),
    import_scope_token: tokenSchema.nullable(),
    import_scope_name: zod_1.z.string().nullable(),
    no_mangle: zod_1.z.boolean(),
    char_set: zod_1.z.enum(["not-specified", "ansi", "unicode", "auto", "unknown"]),
    call_convention: zod_1.z.enum([
        "not-specified",
        "winapi",
        "cdecl",
        "stdcall",
        "thiscall",
        "fastcall",
        "unknown",
    ]),
    supports_last_error: zod_1.z.boolean(),
    best_fit: zod_1.z.enum(["assembly-default", "enabled", "disabled", "unknown"]),
    throw_on_unmappable_char: zod_1.z.enum([
        "assembly-default",
        "enabled",
        "disabled",
        "unknown",
    ]),
    verification: zod_1.z.literal("managed-declaration-only"),
});
var managedNativeImplementationSchema = zod_1.z.object({
    token: tokenSchema,
    row_offset: offsetSchema,
    name: zod_1.z.string(),
    rva: zod_1.z.number().int().min(0).max(4294967295),
    flags: zod_1.z.number().int().min(0).max(0xffff),
    impl_flags: zod_1.z.number().int().min(0).max(0xffff),
    code_type: zod_1.z.enum(["il", "native", "optil", "runtime", "unknown"]),
    managed_kind: zod_1.z.enum(["managed", "unmanaged", "unknown"]),
    pinvoke_declared: zod_1.z.boolean(),
    boundary_kind: zod_1.z.enum([
        "pinvoke",
        "native-body",
        "runtime-provided",
        "unmanaged-method",
        "mixed-or-unknown",
    ]),
    body_interpretation: zod_1.z.enum([
        "managed-cil",
        "native-or-runtime",
        "not-file-backed",
        "unknown",
    ]),
});
var managedCallEdgeSchema = zod_1.z.object({
    caller_token: tokenSchema,
    caller: zod_1.z.string().nullable(),
    opcode: zod_1.z.string(),
    target_token: tokenSchema,
    target_kind: zod_1.z.enum(["method-def", "member-ref", "method-spec", "unknown"]),
    target_name: zod_1.z
        .string()
        .nullable()
        .describe("Method name; a method-spec target reports its generic method"),
    target_declaring_type: declaringTypeNameSchema.describe("Declaring type of the called method; null when unknown"),
});
var managedFieldAccessSchema = zod_1.z.object({
    method_token: tokenSchema,
    method: zod_1.z.string().nullable(),
    opcode: zod_1.z.string(),
    field_token: tokenSchema,
    field_name: zod_1.z.string().nullable(),
    field_declaring_type: declaringTypeNameSchema.describe("Declaring type of the accessed field; null when unknown"),
});
var managedParseIssueSchema = zod_1.z.object({
    code: zod_1.z.enum([
        "resource-limit",
        "invalid-cli-header",
        "invalid-directory",
        "invalid-metadata-root",
        "invalid-stream",
        "missing-stream",
        "invalid-tables",
        "invalid-row",
        "invalid-heap-index",
        "invalid-string",
        "invalid-blob",
        "unsupported-signature",
        "invalid-guid",
        "invalid-resource",
    ]),
    scope: zod_1.z.string().min(1),
    offset: offsetSchema.nullable(),
    detail: zod_1.z.string().min(1),
});
/** Provider-neutral, execution-free PE/CLI triage and identity result. */
exports.managedArtifactInspectionSchema = zod_1.z.object({
    artifact: zod_1.z.object({
        path: zod_1.z.string().min(1),
        sha256: digests_js_1.digestSchema,
        byte_length: zod_1.z.number().int().min(0),
        format: zod_1.z.literal("pe"),
    }),
    pe: zod_1.z.object({
        machine: zod_1.z.number().int().min(0).max(0xffff),
        machine_hex: zod_1.z.string().regex(/^0x[0-9a-f]{4}$/u),
        architecture: zod_1.z.enum(["x86", "x86_64", "arm", "arm64"]),
        optional_header: zod_1.z.enum(["pe32", "pe32-plus"]),
        section_count: zod_1.z.number().int().min(1).max(0xffff),
        characteristics: zod_1.z.number().int().min(0).max(0xffff),
        cli: zod_1.z
            .object({
            header_offset: offsetSchema,
            header_size: zod_1.z.number().int().min(72),
            runtime_version: zod_1.z.string(),
            flags: zod_1.z.number().int().min(0).max(4294967295),
            flag_names: zod_1.z.array(zod_1.z.string()),
            entry_point: zod_1.z.object({
                kind: zod_1.z.enum(["metadata-token", "native-rva", "none"]),
                value: zod_1.z.string().nullable(),
            }),
            metadata_rva: zod_1.z.number().int().min(1).max(4294967295),
            metadata_size: zod_1.z.number().int().min(1).max(4294967295),
            resources_rva: zod_1.z.number().int().min(0).max(4294967295),
            resources_size: zod_1.z.number().int().min(0).max(4294967295),
            strong_name_rva: zod_1.z.number().int().min(0).max(4294967295),
            strong_name_size: zod_1.z.number().int().min(0).max(4294967295),
            managed_native_header_rva: zod_1.z.number().int().min(0).max(4294967295),
            managed_native_header_size: zod_1.z.number().int().min(0).max(4294967295),
            ready_to_run_signature: zod_1.z.boolean(),
        })
            .nullable(),
    }),
    classification: zod_1.z.object({
        status: zod_1.z.enum(["managed", "not-managed", "malformed"]),
        container: zod_1.z.literal("pe"),
        runtime_family: zod_1.z.enum([
            "dotnet-framework",
            "modern-dotnet",
            "unity-mono",
            "mixed-clr-native",
            "unknown",
        ]),
        implementation: zod_1.z.enum([
            "cil",
            "cil-and-ready-to-run",
            "cpp-cli-mixed",
            "metadata-only",
            "not-managed",
            "unknown",
        ]),
        managed_architecture: zod_1.z.enum([
            "anycpu",
            "anycpu-prefer-32",
            "x86",
            "x86_64",
            "arm",
            "arm64",
            "unknown",
        ]),
        evidence: zod_1.z.array(zod_1.z.object({
            code: zod_1.z.string().min(1),
            detail: zod_1.z.string().min(1),
            file_offset: offsetSchema.nullable(),
        })),
    }),
    metadata: zod_1.z.object({
        status: zod_1.z.enum(["absent", "complete", "partial", "malformed"]),
        version: zod_1.z.string().nullable(),
        stream_names: zod_1.z.array(zod_1.z.string()),
        table_row_counts: zod_1.z.record(zod_1.z.string(), zod_1.z.number().int().min(0).max(4294967295)),
    }),
    module: moduleIdentitySchema.nullable(),
    assembly: assemblyIdentitySchema.nullable(),
    target_frameworks: zod_1.z.array(zod_1.z.string()),
    references: zod_1.z.array(assemblyReferenceSchema),
    resources: zod_1.z.array(managedResourceSchema),
    attributes: zod_1.z.array(customAttributeSchema),
    coverage: zod_1.z.object({
        state: zod_1.z.enum(["complete", "partial", "unavailable"]),
        issues: zod_1.z.array(managedParseIssueSchema),
    }),
    limitations: zod_1.z.array(zod_1.z.string()),
});
/** Provider-neutral, execution-free metadata/signature/IL member inspection. */
exports.managedMemberInspectionSchema = zod_1.z.object({
    signature_resolution: zod_1.z
        .literal("type-names-v1")
        .nullable()
        .default(null)
        .describe("Signature type-name resolution was examined, including unresolved operands; null means historical Evidence without this attestation."),
    artifact: zod_1.z.object({
        path: zod_1.z.string().min(1),
        sha256: digests_js_1.digestSchema,
        byte_length: zod_1.z.number().int().min(0),
        format: zod_1.z.literal("pe"),
    }),
    module: moduleIdentitySchema.nullable(),
    metadata: zod_1.z.object({
        status: zod_1.z.enum(["absent", "complete", "partial", "malformed"]),
        version: zod_1.z.string().nullable(),
        table_row_counts: zod_1.z.record(zod_1.z.string(), zod_1.z.number().int().min(0).max(4294967295)),
    }),
    identity_scope: zod_1.z.object({
        token_identity: zod_1.z.literal("build-local"),
        requires_artifact_sha256: digests_js_1.digestSchema,
        requires_mvid: exports.cliMetadataGuidSchema.nullable(),
    }),
    types: zod_1.z.array(managedTypeSchema),
    // Member Evidence recorded before NestedClass rows were read omits this
    // field; null is historical uncertainty. False means a current NestedClass
    // row was unreadable or invalid, not that no nested types exist.
    nesting_read: zod_1.z
        .boolean()
        .nullable()
        .default(null)
        .describe("Whether all NestedClass rows were read and valid. Null for historical Evidence; false means current nesting is incomplete. Individual name digests can remain unresolved for missing, cyclic or over-deep enclosing chains."),
    // Member Evidence recorded before ExportedType rows were read omits this
    // field; null means the table was not examined, not that it was empty.
    exported_types: zod_1.z.array(managedExportedTypeSchema).nullable().default(null),
    fields: zod_1.z.array(managedFieldSchema),
    methods: zod_1.z.array(managedMethodSchema),
    member_refs: zod_1.z.array(managedMemberReferenceSchema),
    call_edges: zod_1.z.array(managedCallEdgeSchema),
    field_accesses: zod_1.z.array(managedFieldAccessSchema),
    // Distinct #US literals loaded by ldstr in the inspected method bodies, in
    // token order, with their own coverage: #US issues never enter the member
    // coverage. null means they were not examined, not that there were none.
    user_strings: zod_1.z
        .object({
        state: zod_1.z.enum(["complete", "partial"]),
        literals: zod_1.z.array(managedUserStringSchema),
        issues: zod_1.z.array(managedParseIssueSchema),
    })
        .nullable()
        .default(null),
    /** Caller-selected declaring types; null when every type was inspected. */
    selection: zod_1.z
        .object({
        type_names: zod_1.z.array(zod_1.z.string().min(1)).min(1),
        unmatched_type_names: zod_1.z.array(zod_1.z.string().min(1)),
    })
        .nullable()
        .default(null),
    coverage: zod_1.z.object({
        state: zod_1.z.enum(["complete", "partial", "unavailable"]),
        issues: zod_1.z.array(managedParseIssueSchema),
    }),
    limitations: zod_1.z.array(zod_1.z.string()),
});
/** Provider-neutral managed/native boundary observations from PE/CLI metadata. */
exports.managedNativeBoundaryInspectionSchema = zod_1.z.object({
    artifact: zod_1.z.object({
        path: zod_1.z.string().min(1),
        sha256: digests_js_1.digestSchema,
        byte_length: zod_1.z.number().int().min(0),
        format: zod_1.z.literal("pe"),
    }),
    module: moduleIdentitySchema.nullable(),
    metadata: zod_1.z.object({
        status: zod_1.z.enum(["absent", "complete", "partial", "malformed"]),
        version: zod_1.z.string().nullable(),
        table_row_counts: zod_1.z.record(zod_1.z.string(), zod_1.z.number().int().min(0).max(4294967295)),
    }),
    identity_scope: zod_1.z.object({
        token_identity: zod_1.z.literal("build-local"),
        requires_artifact_sha256: digests_js_1.digestSchema,
        requires_mvid: exports.cliMetadataGuidSchema.nullable(),
    }),
    cli_native: zod_1.z
        .object({
        il_only: zod_1.z.boolean(),
        requires_32bit: zod_1.z.boolean(),
        strong_name_signed: zod_1.z.boolean(),
        native_entry_point: zod_1.z.boolean(),
        ready_to_run_signature: zod_1.z.boolean(),
        managed_native_header_rva: zod_1.z.number().int().min(0).max(4294967295),
        managed_native_header_size: zod_1.z.number().int().min(0).max(4294967295),
    })
        .nullable(),
    module_refs: zod_1.z.array(managedModuleReferenceSchema),
    pinvoke_imports: zod_1.z.array(managedNativeImportSchema),
    native_implementations: zod_1.z.array(managedNativeImplementationSchema),
    summary: zod_1.z.object({
        module_ref_count: zod_1.z.number().int().min(0),
        pinvoke_import_count: zod_1.z.number().int().min(0),
        native_implementation_count: zod_1.z.number().int().min(0),
        ready_to_run: zod_1.z.boolean().nullable(),
        mixed_mode_or_native_header: zod_1.z.boolean().nullable(),
    }),
    coverage: zod_1.z.object({
        state: zod_1.z.enum(["complete", "partial", "unavailable"]),
        issues: zod_1.z.array(managedParseIssueSchema),
    }),
    limitations: zod_1.z.array(zod_1.z.string()),
});
