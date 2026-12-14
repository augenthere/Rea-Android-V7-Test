"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.peResourcesSchema = exports.inspectPeResourcesInputSchema = exports.MAX_INSPECT_PE_DIRECTORY_ENTRIES = exports.MAX_INSPECT_PE_FILE_BYTES = void 0;
var zod_1 = require("zod");
var localPath_js_1 = require("../localPath.js");
var uint = zod_1.z.number().int().min(0).max(0xffffffff);
var range = zod_1.z.strictObject({ offset: uint, bytes: uint });
var identity = zod_1.z.discriminatedUnion("kind", [
    zod_1.z.strictObject({ kind: zod_1.z.literal("id"), id: uint }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("name"),
        name: zod_1.z.string(),
        utf16le_hex: zod_1.z.string().regex(/^(?:[0-9a-f]{4})*$/),
        location: range,
    }),
]);
/** Hard ceiling on the caller-selected input read budget. */
exports.MAX_INSPECT_PE_FILE_BYTES = 536870912;
/** Hard ceiling on the caller-selected resource-directory-entry budget. */
exports.MAX_INSPECT_PE_DIRECTORY_ENTRIES = 65536;
/** Complete bounded inspection of a caller-selected PE image, without execution. */
exports.inspectPeResourcesInputSchema = zod_1.z.strictObject({
    path: localPath_js_1.localPathStringSchema.describe("Absolute filesystem path to a PE image"),
    max_file_bytes: zod_1.z
        .number()
        .int()
        .min(64)
        .max(exports.MAX_INSPECT_PE_FILE_BYTES)
        .default(67108864)
        .describe("Maximum stable artifact bytes to read (default 64 MiB)"),
    // Windows resource images carry thousands of entries: Windows 11 25H2
    // SystemResources measures imageres.dll.mun at 6476 examined entries,
    // shell32.dll.mun at 5903 and wmploc.DLL.mun at 5440. The default admits
    // those stock images with headroom; the independent 8 MiB metadata budget
    // still bounds allocation.
    max_entries: zod_1.z
        .number()
        .int()
        .min(1)
        .max(exports.MAX_INSPECT_PE_DIRECTORY_ENTRIES)
        .default(16384)
        .describe("Maximum resource directory entries to examine; exceeding the budget fails without partial success"),
});
/** Original file/RVA locations and resource identities; icon edges are static relationships. */
exports.peResourcesSchema = zod_1.z.strictObject({
    artifact: zod_1.z.strictObject({
        path: zod_1.z.string().min(1),
        sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/),
        bytes: uint,
    }),
    format: zod_1.z.enum(["pe32", "pe32-plus"]),
    machine: uint,
    directory: zod_1.z
        .strictObject({
        rva: uint,
        location: range,
        data_directory_location: range,
    })
        .nullable(),
    directories: zod_1.z.array(zod_1.z.strictObject({
        location: range,
        characteristics: uint,
        timestamp: uint,
        major_version: uint,
        minor_version: uint,
        named_entries: uint,
        id_entries: uint,
    })),
    resources: zod_1.z.array(zod_1.z.strictObject({
        index: uint,
        type: identity,
        name: identity,
        language: identity,
        entry_locations: zod_1.z.array(range).length(3),
        data_entry_location: range,
        code_page: uint,
        reserved: uint,
        payload: zod_1.z.strictObject({
            rva: uint,
            location: range,
            sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/),
        }),
    })),
    icon_groups: zod_1.z.array(zod_1.z.strictObject({
        resource_index: uint,
        images: zod_1.z.array(zod_1.z.strictObject({
            location: range,
            width: uint,
            height: uint,
            color_count: uint,
            reserved: uint,
            planes: uint,
            bit_count: uint,
            declared_bytes: uint,
            resource_id: uint,
            candidate_resource_indices: zod_1.z.array(uint),
            same_language_resource_index: uint.nullable(),
            size_matches: zod_1.z.boolean().nullable(),
        })),
    })),
    coverage: zod_1.z.strictObject({
        status: zod_1.z.literal("complete"),
        examined_entries: uint,
        resources: uint,
    }),
    limitations: zod_1.z.array(zod_1.z.string()),
});
