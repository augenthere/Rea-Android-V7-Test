"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.demangleSwiftSchema = exports.listArchitecturesSchema = exports.inspectPlistSchema = exports.inspectSignatureSchema = exports.inspectMachoSchema = void 0;
var zod_1 = require("zod");
var jsonValue_js_1 = require("../jsonValue.js");
var hexAddress = zod_1.z.string().regex(/^0x[a-fA-F0-9]+$/u);
var coverage = function (item) {
    return zod_1.z.object({
        items: zod_1.z.array(item),
        total: zod_1.z.number().int().min(0).nullable(),
        exhaustive: zod_1.z.boolean(),
        limitations: zod_1.z.array(zod_1.z.string()),
    });
};
var nativeCommandInvocationSchema = zod_1.z.object({
    tool: zod_1.z.string().min(1),
    command: zod_1.z.array(zod_1.z.string()),
    tool_version: zod_1.z.string().nullable(),
    version_reason: zod_1.z.string().nullable(),
    executable_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    exit: zod_1.z.object({
        code: zod_1.z.number().int().nullable(),
        signal: zod_1.z.string().nullable(),
    }),
    stdout_bytes: zod_1.z.number().int().min(0),
    stderr_bytes: zod_1.z.number().int().min(0),
});
var architectureSchema = zod_1.z.object({
    name: zod_1.z.string(),
    cpu_type: zod_1.z.string().nullable(),
    cpu_subtype: zod_1.z.string().nullable(),
    file_offset: zod_1.z
        .number()
        .int()
        .min(0)
        .nullable()
        .describe("Offset from the start of the input Mach-O container."),
    size: zod_1.z.number().int().min(0).nullable(),
    alignment: zod_1.z.number().int().min(0).nullable(),
});
var permissionSchema = zod_1.z.object({
    read: zod_1.z.boolean().nullable(),
    write: zod_1.z.boolean().nullable(),
    execute: zod_1.z.boolean().nullable(),
    raw: zod_1.z.string().nullable(),
});
var sectionSchema = zod_1.z.object({
    segment: zod_1.z.string(),
    name: zod_1.z.string(),
    address: hexAddress.nullable(),
    size: zod_1.z.number().int().min(0).nullable(),
    file_offset: zod_1.z
        .number()
        .int()
        .min(0)
        .nullable()
        .describe("Offset from the start of the selected Mach-O slice."),
    alignment: zod_1.z.number().int().min(0).nullable(),
    flags: zod_1.z.array(zod_1.z.string()),
});
var segmentSchema = zod_1.z.object({
    name: zod_1.z.string(),
    vm_address: hexAddress.nullable(),
    vm_size: zod_1.z.number().int().min(0).nullable(),
    file_offset: zod_1.z
        .number()
        .int()
        .min(0)
        .nullable()
        .describe("Offset from the start of the selected Mach-O slice."),
    file_size: zod_1.z.number().int().min(0).nullable(),
    maximum_permissions: permissionSchema,
    initial_permissions: permissionSchema,
    sections: coverage(sectionSchema),
});
var symbolSchema = zod_1.z.object({
    name: zod_1.z.string(),
    address: hexAddress.nullable(),
    weak: zod_1.z.boolean().nullable(),
    reexport: zod_1.z.boolean().nullable(),
    source: zod_1.z.string().nullable(),
});
var dependencySchema = zod_1.z.object({
    path: zod_1.z.string(),
    kind: zod_1.z.string(),
    current_version: zod_1.z.string().nullable(),
    compatibility_version: zod_1.z.string().nullable(),
});
var loadCommandSchema = zod_1.z.object({
    index: zod_1.z.number().int().min(0),
    kind: zod_1.z.string(),
    fields: zod_1.z.record(zod_1.z.string(), zod_1.z.union([zod_1.z.string(), zod_1.z.number(), zod_1.z.null()])),
});
var buildMetadataSchema = zod_1.z.object({
    platform: zod_1.z.string().nullable(),
    minimum_os: zod_1.z.string().nullable(),
    sdk: zod_1.z.string().nullable(),
    tools: zod_1.z.array(zod_1.z.object({ name: zod_1.z.string(), version: zod_1.z.string() })),
});
exports.inspectMachoSchema = zod_1.z.object({
    format: zod_1.z.literal("mach-o"),
    /** Exact lipo slice selected for inspection and its offset in the input container. */
    selected_architecture: zod_1.z.object({
        name: zod_1.z
            .string()
            .nullable()
            .describe("Exact architecture name selected from lipo output; null when selection is unknown."),
        container_file_offset: zod_1.z
            .number()
            .int()
            .min(0)
            .nullable()
            .describe("Offset of the selected slice from the start of the input Mach-O container; null when unknown."),
    }),
    endian: zod_1.z.enum(["little", "big"]).nullable(),
    word_size: zod_1.z.union([zod_1.z.literal(32), zod_1.z.literal(64)]).nullable(),
    file_type: zod_1.z.string().nullable(),
    flags: zod_1.z.array(zod_1.z.string()),
    uuid: zod_1.z.string().nullable(),
    entrypoints: coverage(zod_1.z.object({
        file_offset: zod_1.z
            .number()
            .int()
            .min(0)
            .describe("LC_MAIN entry offset from the start of the selected Mach-O slice."),
    })),
    architectures: coverage(architectureSchema),
    build_metadata: coverage(buildMetadataSchema),
    load_commands: coverage(loadCommandSchema),
    dependencies: coverage(dependencySchema),
    imports: coverage(symbolSchema),
    exports: coverage(symbolSchema),
    segments: coverage(segmentSchema),
    provenance: zod_1.z.array(nativeCommandInvocationSchema),
    limitations: zod_1.z.array(zod_1.z.string()),
});
exports.inspectSignatureSchema = zod_1.z.object({
    signed: zod_1.z.boolean(),
    identifier: zod_1.z.string().nullable(),
    team_identifier: zod_1.z.string().nullable(),
    format: zod_1.z.string().nullable(),
    cdhashes: zod_1.z.array(zod_1.z.string()),
    hash_algorithms: zod_1.z.array(zod_1.z.string()),
    authorities: zod_1.z.array(zod_1.z.string()),
    designated_requirement: zod_1.z.string().nullable(),
    entitlements: jsonValue_js_1.jsonValueSchema.nullable(),
    timestamp: zod_1.z.string().nullable(),
    hardened_runtime: zod_1.z.boolean().nullable(),
    provenance: zod_1.z.array(nativeCommandInvocationSchema),
    limitations: zod_1.z.array(zod_1.z.string()),
});
exports.inspectPlistSchema = zod_1.z.object({
    format: zod_1.z.enum(["xml", "binary", "json", "unknown"]),
    value: jsonValue_js_1.jsonValueSchema,
    bundle: zod_1.z.object({
        identifier: zod_1.z.string().nullable(),
        executable: zod_1.z.string().nullable(),
        name: zod_1.z.string().nullable(),
        version: zod_1.z.string().nullable(),
        short_version: zod_1.z.string().nullable(),
    }),
    source_path: zod_1.z.string(),
    provenance: zod_1.z.array(nativeCommandInvocationSchema),
    limitations: zod_1.z.array(zod_1.z.string()),
});
exports.listArchitecturesSchema = zod_1.z.object({
    architectures: coverage(architectureSchema),
    provenance: zod_1.z.array(nativeCommandInvocationSchema),
    limitations: zod_1.z.array(zod_1.z.string()),
});
exports.demangleSwiftSchema = zod_1.z.object({
    symbols: zod_1.z.array(zod_1.z.object({
        input: zod_1.z.string(),
        output: zod_1.z.string(),
        status: zod_1.z.enum(["demangled", "unchanged", "invalid"]),
    })),
    provenance: zod_1.z.array(nativeCommandInvocationSchema),
    limitations: zod_1.z.array(zod_1.z.string()),
});
