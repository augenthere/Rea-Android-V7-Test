"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.binaryLayoutSchema = exports.binaryLayoutPayloadSchema = exports.inspectBinaryLayoutInputSchema = void 0;
var zod_1 = require("zod");
var localPath_js_1 = require("../localPath.js");
var stringPatterns_js_1 = require("../stringPatterns.js");
var unsignedHex = zod_1.z.string().regex(/^0x(?:0|[1-9a-f][0-9a-f]{0,15})$/);
var index = zod_1.z.number().int().nonnegative();
var scalar = zod_1.z.union([zod_1.z.string(), zod_1.z.number().int()]);
var range = zod_1.z.strictObject({ offset: unsignedHex, bytes: unsignedHex });
var canonicalBase64 = zod_1.z.string().regex(stringPatterns_js_1.CANONICAL_BASE64_PATTERN);
var name = zod_1.z.strictObject({
    display: zod_1.z.string(),
    bytes_base64: canonicalBase64.nullable(),
    location: range.nullable(),
    unknown_reason: zod_1.z.string().nullable(),
});
/** Explicit local object selection, independent of an active disassembler target. */
exports.inspectBinaryLayoutInputSchema = zod_1.z.strictObject({
    path: localPath_js_1.localPathStringSchema.describe("Absolute filesystem path to the selected binary"),
});
/** File and linked-image evidence; numeric ELF values never pass through unsafe JSON numbers. */
var binaryLayoutObjectSchema = zod_1.z.strictObject({
    artifact: zod_1.z.strictObject({
        path: zod_1.z.string().min(1),
        sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/),
        bytes: index,
    }),
    format: zod_1.z.literal("elf"),
    architecture: zod_1.z.strictObject({
        machine: zod_1.z.literal("EM_X86_64"),
        bits: zod_1.z.literal(64),
        byte_order: zod_1.z.literal("little"),
    }),
    image_type: zod_1.z.enum(["ET_EXEC", "ET_DYN", "ET_REL"]),
    entry_point: zod_1.z.strictObject({
        reported_value: unsignedHex,
        meaning: zod_1.z.enum(["linked-virtual-address", "not-applicable", "absent"]),
        execution_status: zod_1.z.literal("unknown"),
    }),
    runtime_load_base: zod_1.z.null(),
    sections: zod_1.z.array(zod_1.z.strictObject({
        index: index,
        name: name,
        name_offset: unsignedHex,
        type: scalar,
        header_location: range,
        address: unsignedHex,
        offset: unsignedHex,
        size: unsignedHex,
        alignment: unsignedHex,
        flags: unsignedHex,
        link: index,
        info: index,
        entry_size: unsignedHex,
        file_backing: zod_1.z.enum(["file", "none"]),
    })),
    segments: zod_1.z.array(zod_1.z.strictObject({
        index: index,
        type: scalar,
        header_location: range,
        offset: unsignedHex,
        file_size: unsignedHex,
        memory_size: unsignedHex,
        virtual_address: unsignedHex,
        physical_address: unsignedHex,
        alignment: unsignedHex,
        flags: unsignedHex,
        file_backing: zod_1.z.enum(["file", "none"]),
        permissions: zod_1.z
            .strictObject({
            read: zod_1.z.boolean(),
            write: zod_1.z.boolean(),
            execute: zod_1.z.boolean(),
        })
            .nullable(),
    })),
    symbols: zod_1.z.array(zod_1.z.strictObject({
        table_index: index,
        entry_index: index,
        name: name,
        name_offset: unsignedHex,
        location: range,
        value: unsignedHex,
        value_meaning: zod_1.z.enum([
            "undefined",
            "alignment",
            "absolute-value",
            "no-address",
            "unknown-section-index",
            "section-offset",
            "tls-offset",
            "linked-virtual-address",
        ]),
        size: unsignedHex,
        binding: scalar,
        type: scalar,
        visibility: scalar,
        section_index: scalar,
    })),
    relocations: zod_1.z.array(zod_1.z.strictObject({
        section_index: index,
        entry_index: index,
        reported_offset: unsignedHex,
        target: zod_1.z.discriminatedUnion("kind", [
            zod_1.z.strictObject({
                kind: zod_1.z.literal("section-offset"),
                section_index: index,
                offset: unsignedHex,
            }),
            zod_1.z.strictObject({
                kind: zod_1.z.literal("linked-virtual-address"),
                address: unsignedHex,
            }),
            zod_1.z.strictObject({
                kind: zod_1.z.literal("unknown-section"),
                reported_section_index: index,
                offset: unsignedHex,
                unknown_reason: zod_1.z.enum([
                    "undefined-section-reference",
                    "inactive-section-header",
                ]),
            }),
        ]),
        location: range,
        type: index,
        symbol_table_index: index,
        symbol_index: index,
        symbol_reference_meaning: zod_1.z.enum([
            "zero-symbol-value",
            "symbol-table-entry",
        ]),
        addend: zod_1.z
            .string()
            .regex(/^-?(?:0|[1-9][0-9]{0,18})$/)
            .nullable(),
    })),
    packed_relative_relocations: zod_1.z.array(zod_1.z.strictObject({
        section_index: index,
        location: range,
        encoded_bytes_base64: canonicalBase64,
        entries: zod_1.z.array(zod_1.z.strictObject({ decoded_index: index, reported_offset: unsignedHex })),
        offset_meaning: zod_1.z.enum(["linked-virtual-address", "unknown"]),
        evidence_kind: zod_1.z.literal("derived"),
        entry_source_locations: zod_1.z.null(),
        addends: zod_1.z.null(),
    })),
    relocation_inventory_completeness: zod_1.z.literal("unknown"),
    linkage: zod_1.z.strictObject({
        needed_libraries: zod_1.z.array(name),
        interpreters: zod_1.z.array(name),
        got: zod_1.z.array(zod_1.z.strictObject({ display_name: zod_1.z.string(), address: unsignedHex })),
        plt: zod_1.z.array(zod_1.z.strictObject({ display_name: zod_1.z.string(), address: unsignedHex })),
        convenience_maps_completeness: zod_1.z.literal("unknown"),
        runtime_library_paths: zod_1.z.null(),
    }),
    mitigations: zod_1.z.strictObject({
        evidence_kind: zod_1.z.literal("inferred"),
        position_independent: zod_1.z.boolean(),
        nx_indicator: zod_1.z.boolean().nullable(),
        executable_stack_indicator: zod_1.z.boolean(),
        stack_canary_indicator: zod_1.z.boolean(),
        relro: zod_1.z.enum(["Partial", "Full"]).nullable(),
    }),
    diagnostics: zod_1.z.strictObject({
        stdout: zod_1.z.string(),
        stderr: zod_1.z.string(),
        truncated: zod_1.z.boolean(),
    }),
    limitations: zod_1.z.array(zod_1.z.string()),
});
/** Decoder payload excludes the artifact identity observed by the owning process boundary. */
exports.binaryLayoutPayloadSchema = binaryLayoutObjectSchema.omit({
    artifact: true,
    diagnostics: true,
});
/** Check source ranges again at the public boundary, independently of upstream parsing. */
exports.binaryLayoutSchema = binaryLayoutObjectSchema.superRefine(function (value, context) {
    var _a;
    var size = BigInt(value.artifact.bytes);
    var check = function (offset, length, path) {
        var start = BigInt(offset);
        var bytes = BigInt(length);
        if (start > size || bytes > size - start)
            context.addIssue({
                code: "custom",
                path: path,
                message: "Reported file-backed range lies outside the selected artifact.",
            });
    };
    var checkLocation = function (where, path) { return check(where.offset, where.bytes, path); };
    var checkName = function (reported, path) {
        if (reported.location !== null)
            checkLocation(reported.location, __spreadArray(__spreadArray([], path, true), ["location"], false));
    };
    var expectedEntryMeaning = value.image_type === "ET_REL"
        ? "not-applicable"
        : value.entry_point.reported_value === "0x0"
            ? "absent"
            : "linked-virtual-address";
    if (value.entry_point.meaning !== expectedEntryMeaning)
        context.addIssue({
            code: "custom",
            path: ["entry_point", "meaning"],
            message: "Entry meaning must distinguish zero/unused fields from an actual linked address.",
        });
    for (var _i = 0, _b = value.sections.entries(); _i < _b.length; _i++) {
        var _c = _b[_i], index_1 = _c[0], section = _c[1];
        if ((section.type === "SHT_SYMTAB" || section.type === "SHT_DYNSYM") &&
            ((_a = value.sections[section.link]) === null || _a === void 0 ? void 0 : _a.type) !== "SHT_STRTAB")
            context.addIssue({
                code: "custom",
                path: ["sections", index_1, "link"],
                message: "Symbol tables must link to an existing string-table section.",
            });
        if (section.index !== index_1)
            context.addIssue({
                code: "custom",
                path: ["sections", index_1, "index"],
                message: "Complete section order must preserve original producer indices.",
            });
        checkLocation(section.header_location, [
            "sections",
            index_1,
            "header_location",
        ]);
        checkName(section.name, ["sections", index_1, "name"]);
        if (section.file_backing === "file")
            check(section.offset, section.size, ["sections", index_1]);
    }
    for (var _d = 0, _e = value.segments.entries(); _d < _e.length; _d++) {
        var _f = _e[_d], index_2 = _f[0], segment = _f[1];
        if (segment.index !== index_2)
            context.addIssue({
                code: "custom",
                path: ["segments", index_2, "index"],
                message: "Complete segment order must preserve original producer indices.",
            });
        checkLocation(segment.header_location, [
            "segments",
            index_2,
            "header_location",
        ]);
        var hasFileBytes = segment.type !== "PT_NULL" && BigInt(segment.file_size) !== 0n;
        if (segment.file_backing !== (hasFileBytes ? "file" : "none"))
            context.addIssue({
                code: "custom",
                path: ["segments", index_2, "file_backing"],
                message: "File backing must follow the reported segment type and file size.",
            });
        if ((segment.type === "PT_NULL") !== (segment.permissions === null))
            context.addIssue({
                code: "custom",
                path: ["segments", index_2, "permissions"],
                message: "Unused PT_NULL flags have no permission meaning; other segment flags retain their interpretation.",
            });
        if (hasFileBytes)
            check(segment.offset, segment.file_size, ["segments", index_2]);
    }
    for (var _g = 0, _h = value.symbols.entries(); _g < _h.length; _g++) {
        var _j = _h[_g], index_3 = _j[0], symbol = _j[1];
        checkLocation(symbol.location, ["symbols", index_3, "location"]);
        checkName(symbol.name, ["symbols", index_3, "name"]);
    }
    for (var _k = 0, _l = value.relocations.entries(); _k < _l.length; _k++) {
        var _m = _l[_k], index_4 = _m[0], relocation = _m[1];
        checkLocation(relocation.location, ["relocations", index_4, "location"]);
    }
    validateRelocationReferences(value, context);
    validatePackedRelativeTables(value, context, checkLocation);
    for (var _o = 0, _p = ["needed_libraries", "interpreters"]; _o < _p.length; _o++) {
        var facet = _p[_o];
        for (var _q = 0, _r = value.linkage[facet].entries(); _q < _r.length; _q++) {
            var _s = _r[_q], index_5 = _s[0], reported = _s[1];
            checkName(reported, ["linkage", facet, index_5]);
        }
    }
});
var validateRelocationReferences = function (value, context) {
    var _a, _b;
    var symbols = new Set(value.symbols.map(function (symbol) { return "".concat(symbol.table_index, ":").concat(symbol.entry_index); }));
    for (var _i = 0, _c = value.relocations.entries(); _i < _c.length; _i++) {
        var _d = _c[_i], index_6 = _d[0], relocation = _d[1];
        var owner = value.sections[relocation.section_index];
        var target = relocation.target;
        var targetMatches = value.image_type === "ET_REL"
            ? target.kind === "section-offset"
                ? target.section_index !== 0 &&
                    target.section_index === (owner === null || owner === void 0 ? void 0 : owner.info) &&
                    value.sections[target.section_index] !== undefined &&
                    ((_a = value.sections[target.section_index]) === null || _a === void 0 ? void 0 : _a.type) !== "SHT_NULL" &&
                    target.offset === relocation.reported_offset
                : target.kind === "unknown-section" &&
                    target.reported_section_index === (owner === null || owner === void 0 ? void 0 : owner.info) &&
                    target.offset === relocation.reported_offset &&
                    (target.reported_section_index === 0
                        ? target.unknown_reason === "undefined-section-reference"
                        : ((_b = value.sections[target.reported_section_index]) === null || _b === void 0 ? void 0 : _b.type) ===
                            "SHT_NULL" &&
                            target.unknown_reason === "inactive-section-header")
            : target.kind === "linked-virtual-address" &&
                target.address === relocation.reported_offset;
        if (!targetMatches)
            context.addIssue({
                code: "custom",
                path: ["relocations", index_6, "target"],
                message: "Relocation target must preserve its reported offset and owner reference; SHN_UNDEF and inactive headers remain unknown rather than resolved sections.",
            });
        var table = value.sections[relocation.symbol_table_index];
        var tableExists = relocation.symbol_table_index !== 0 &&
            ((table === null || table === void 0 ? void 0 : table.type) === "SHT_SYMTAB" || (table === null || table === void 0 ? void 0 : table.type) === "SHT_DYNSYM");
        var positiveReferenceExists = tableExists &&
            BigInt(table.entry_size) >= 24n &&
            BigInt(relocation.symbol_index) <
                BigInt(table.size) / BigInt(table.entry_size) &&
            symbols.has("".concat(relocation.symbol_table_index, ":").concat(relocation.symbol_index));
        if (((owner === null || owner === void 0 ? void 0 : owner.type) !== "SHT_REL" && (owner === null || owner === void 0 ? void 0 : owner.type) !== "SHT_RELA") ||
            owner.link !== relocation.symbol_table_index ||
            (relocation.symbol_table_index !== 0 && !tableExists) ||
            (relocation.symbol_index !== 0 && !positiveReferenceExists) ||
            relocation.symbol_reference_meaning !==
                (relocation.symbol_index === 0
                    ? "zero-symbol-value"
                    : "symbol-table-entry"))
            context.addIssue({
                code: "custom",
                path: ["relocations", index_6],
                message: "Relocation must preserve its REL/RELA owner and resolve positive symbol indices through the linked symbol table; index zero uses a zero symbol value.",
            });
    }
};
var validatePackedRelativeTables = function (value, context, checkLocation) {
    for (var _i = 0, _a = value.packed_relative_relocations.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], tableIndex = _b[0], table = _b[1];
        checkLocation(table.location, [
            "packed_relative_relocations",
            tableIndex,
            "location",
        ]);
        var encodedBytes = (table.encoded_bytes_base64.length * 3) / 4 -
            (table.encoded_bytes_base64.endsWith("==")
                ? 2
                : table.encoded_bytes_base64.endsWith("=")
                    ? 1
                    : 0);
        if (!Number.isInteger(encodedBytes) ||
            BigInt(encodedBytes) !== BigInt(table.location.bytes))
            context.addIssue({
                code: "custom",
                path: ["packed_relative_relocations", tableIndex],
                message: "Complete packed table bytes must match its original file range.",
            });
        var section = value.sections[table.section_index];
        if ((section === null || section === void 0 ? void 0 : section.type) !== "SHT_RELR" ||
            section.offset !== table.location.offset ||
            section.size !== table.location.bytes)
            context.addIssue({
                code: "custom",
                path: ["packed_relative_relocations", tableIndex, "section_index"],
                message: "Packed relative evidence must retain its original RELR section identity and range.",
            });
        for (var _c = 0, _d = table.entries.entries(); _c < _d.length; _c++) {
            var _e = _d[_c], decoded = _e[0], entry = _e[1];
            if (entry.decoded_index !== decoded)
                context.addIssue({
                    code: "custom",
                    path: ["packed_relative_relocations", tableIndex, "entries", decoded],
                    message: "Decoded offsets must preserve upstream iterator order.",
                });
        }
    }
};
