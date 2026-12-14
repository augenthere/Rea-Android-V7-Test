"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
exports.inspectNativeDispatchMetadata = exports.nativeDispatchMetadataResultSchema = exports.objcSwiftMetadataSchema = exports.dbSaveResultSchema = exports.dbOperationSchema = exports.swiftDeclSchema = exports.swiftAccessLevelSchema = exports.swiftDeclKindSchema = exports.nativeMetadataCoverageSchema = exports.swiftSymbolSchema = exports.relativePointerSchema = exports.swiftDispatchSlotSchema = exports.swiftConformanceSchema = exports.objcCategorySchema = exports.objcDispatchImplementationSchema = exports.objcProtocolRecordSchema = exports.objcIvarSchema = exports.nativeMetadataEvidenceSchema = exports.nativeMetadataDecodeSchema = exports.nativeMetadataLocationSchema = exports.objcClassSchema = exports.objcProtocolSchema = exports.objcPropertySchema = exports.objcMethodSchema = exports.objcPropertyAttributeSchema = exports.objcMethodTypeSchema = exports.isAppleDispatchMetadataTarget = void 0;
var zod_1 = require("zod");
var binaryTargetTypes_js_1 = require("../binaryTargetTypes.js");
var evidence_js_1 = require("../evidence.js");
var swiftSymbolClassification_js_1 = require("../swiftSymbolClassification.js");
var unicodeCodePointOrder_js_1 = require("../unicodeCodePointOrder.js");
/** Targets admitted to the Apple byte reader; the reader validates slice support. */
var isAppleDispatchMetadataTarget = function (target) {
    return target.kind === "executable" && (0, binaryTargetTypes_js_1.isMachOFormat)(target.format);
};
exports.isAppleDispatchMetadataTarget = isAppleDispatchMetadataTarget;
/** Objective-C method type. */
exports.objcMethodTypeSchema = zod_1.z.enum([
    "instance",
    "class",
    "ivar_getter",
    "ivar_setter",
]);
/** Objective-C property attribute. */
exports.objcPropertyAttributeSchema = zod_1.z.strictObject({
    name: zod_1.z.string().min(1),
    value: zod_1.z.string(),
});
/** Objective-C method metadata. */
exports.objcMethodSchema = zod_1.z.strictObject({
    selector: zod_1.z.string().min(1),
    method_type: exports.objcMethodTypeSchema,
    address: zod_1.z.number().int().nullable(),
    is_required: zod_1.z.boolean().nullable(),
    is_optional: zod_1.z.boolean().nullable(),
});
/** Objective-C property metadata. */
exports.objcPropertySchema = zod_1.z.strictObject({
    name: zod_1.z.string().min(1),
    type_encoding: zod_1.z.string().nullable(),
    attributes: zod_1.z.array(exports.objcPropertyAttributeSchema),
    atomicity: zod_1.z.enum(["atomic", "nonatomic"]).nullable(),
    is_readonly: zod_1.z.boolean().nullable(),
    getter: zod_1.z.string().nullable(),
    setter: zod_1.z.string().nullable(),
});
/** Objective-C protocol metadata. */
exports.objcProtocolSchema = zod_1.z.strictObject({
    name: zod_1.z.string().min(1),
    methods: zod_1.z.array(exports.objcMethodSchema).default([]),
    optional_methods: zod_1.z.array(exports.objcMethodSchema).default([]),
    properties: zod_1.z.array(exports.objcPropertySchema).default([]),
});
/** Objective-C class metadata. */
exports.objcClassSchema = zod_1.z.strictObject({
    name: zod_1.z.string().min(1),
    super_class: zod_1.z.string().nullable(),
    is_meta_class: zod_1.z.boolean().nullable(),
    is_root_class: zod_1.z.boolean().nullable(),
    methods: zod_1.z.array(exports.objcMethodSchema).default([]),
    properties: zod_1.z.array(exports.objcPropertySchema).default([]),
    protocols: zod_1.z.array(zod_1.z.string()).default([]),
    ivar_count: zod_1.z.number().int().nonnegative().nullable(),
    instance_size: zod_1.z.number().int().nonnegative().nullable(),
    location: zod_1.z
        .object({
        address: zod_1.z.string().nullable(),
        file_offset: zod_1.z.number().int().nonnegative().nullable(),
    })
        .optional(),
    superclass_address: zod_1.z.string().nullable().optional(),
    metaclass_address: zod_1.z.string().nullable().optional(),
    decode: zod_1.z
        .object({
        status: zod_1.z.enum(["decoded", "partial", "unsupported", "invalid"]),
        reason: zod_1.z.string().nullable(),
    })
        .optional(),
    evidence: zod_1.z
        .array(zod_1.z.object({
        kind: zod_1.z.literal("binary_metadata"),
        description: zod_1.z.string(),
        location: zod_1.z.object({
            address: zod_1.z.string().nullable(),
            file_offset: zod_1.z.number().int().nonnegative().nullable(),
        }),
        artifact_path: zod_1.z.string(),
        artifact_sha256: zod_1.z.string(),
    }))
        .optional(),
});
/** Exact location of a decoded native metadata value when the provider knows it. */
exports.nativeMetadataLocationSchema = zod_1.z.strictObject({
    address: zod_1.z.string().nullable(),
    file_offset: zod_1.z.number().int().nonnegative().nullable(),
});
/** Provider-neutral decode state; absence never silently means unsupported. */
exports.nativeMetadataDecodeSchema = zod_1.z.strictObject({
    status: zod_1.z.enum(["decoded", "partial", "unsupported", "invalid"]),
    reason: zod_1.z.string().nullable(),
});
/** Evidence attached to one dispatch edge or metadata record. */
exports.nativeMetadataEvidenceSchema = zod_1.z.strictObject({
    kind: zod_1.z.enum([
        "binary_metadata",
        "interface_builder_resource",
        "symbol",
        "reference",
        "decompiler",
    ]),
    description: zod_1.z.string().min(1),
    provider: evidence_js_1.providerSchema.optional(),
    location: exports.nativeMetadataLocationSchema,
    /** Preserve a provider's source value when it does not establish a location. */
    reported_address: zod_1.z.string().optional(),
    artifact_path: zod_1.z.string().min(1).nullable().default(null),
    artifact_sha256: zod_1.z
        .string()
        .regex(/^[a-f0-9]{64}$/u)
        .nullable()
        .default(null),
});
/** Objective-C ivar layout, retaining encoded type and exact storage offset. */
exports.objcIvarSchema = zod_1.z.strictObject({
    class_name: zod_1.z.string().min(1),
    name: zod_1.z.string().min(1),
    type_encoding: zod_1.z.string().nullable(),
    offset: zod_1.z.number().int().nonnegative().nullable(),
    size: zod_1.z.number().int().nonnegative().nullable().default(null),
    alignment: zod_1.z.number().int().positive().nullable().default(null),
    location: exports.nativeMetadataLocationSchema,
    decode: exports.nativeMetadataDecodeSchema,
    evidence: zod_1.z.array(exports.nativeMetadataEvidenceSchema).min(1),
});
/** Encoded Objective-C protocol declaration with required and optional method facts. */
exports.objcProtocolRecordSchema = zod_1.z.strictObject({
    name: zod_1.z.string(),
    adopted_protocols: zod_1.z.array(zod_1.z.string()),
    methods: zod_1.z.array(exports.objcMethodSchema),
    optional_methods: zod_1.z.array(exports.objcMethodSchema),
    location: exports.nativeMetadataLocationSchema,
    decode: exports.nativeMetadataDecodeSchema,
    evidence: zod_1.z.array(exports.nativeMetadataEvidenceSchema).min(1),
});
/** Selector implementation resolved from a class or metaclass method list. */
exports.objcDispatchImplementationSchema = zod_1.z.strictObject({
    class_name: zod_1.z.string().min(1),
    selector: zod_1.z.string().min(1),
    method_type: zod_1.z.enum(["instance", "class"]),
    implementation_address: zod_1.z.string().nullable(),
    /** Category that adds this method, when it is not defined by the class itself. */
    category: zod_1.z.string().nullable().optional(),
    location: exports.nativeMetadataLocationSchema,
    decode: exports.nativeMetadataDecodeSchema,
    evidence: zod_1.z.array(exports.nativeMetadataEvidenceSchema).min(1),
});
/** Objective-C category: methods, protocols and properties added to a class. */
exports.objcCategorySchema = zod_1.z.strictObject({
    name: zod_1.z.string().min(1),
    /** Extended class; external classes come from the category's bind symbol. */
    class_name: zod_1.z.string().min(1).nullable(),
    class_source: zod_1.z.enum(["local", "external", "unresolved"]),
    instance_methods: zod_1.z.array(zod_1.z.string()),
    class_methods: zod_1.z.array(zod_1.z.string()),
    protocols: zod_1.z.array(zod_1.z.string()),
    properties: zod_1.z.array(exports.objcPropertySchema),
    location: exports.nativeMetadataLocationSchema,
    decode: exports.nativeMetadataDecodeSchema,
    evidence: zod_1.z.array(exports.nativeMetadataEvidenceSchema).min(1),
});
/** Swift protocol conformance and its associated witness-table location. */
exports.swiftConformanceSchema = zod_1.z.strictObject({
    type_name: zod_1.z.string().min(1),
    protocol_name: zod_1.z.string().min(1),
    module: zod_1.z.string().nullable(),
    witness_table: exports.nativeMetadataLocationSchema,
    location: exports.nativeMetadataLocationSchema,
    decode: exports.nativeMetadataDecodeSchema,
    evidence: zod_1.z.array(exports.nativeMetadataEvidenceSchema).min(1),
});
/** A typed slot in a Swift protocol witness table or class vtable. */
exports.swiftDispatchSlotSchema = zod_1.z.strictObject({
    owner: zod_1.z.string().min(1),
    table_kind: zod_1.z.enum(["witness_table", "class_vtable"]),
    slot_index: zod_1.z.number().int().nonnegative(),
    requirement: zod_1.z.string().nullable(),
    implementation: zod_1.z.string().nullable(),
    implementation_address: zod_1.z.string().nullable(),
    thunk_address: zod_1.z.string().nullable(),
    location: exports.nativeMetadataLocationSchema,
    decode: exports.nativeMetadataDecodeSchema,
    evidence: zod_1.z.array(exports.nativeMetadataEvidenceSchema).min(1),
});
/** Signed-relative pointer as stored in an Apple binary metadata structure. */
exports.relativePointerSchema = zod_1.z.strictObject({
    field: exports.nativeMetadataLocationSchema,
    target: exports.nativeMetadataLocationSchema,
    displacement: zod_1.z.number().int(),
    indirectable: zod_1.z.boolean(),
    indirect: zod_1.z.boolean().nullable(),
    decode: exports.nativeMetadataDecodeSchema,
    evidence: zod_1.z.array(exports.nativeMetadataEvidenceSchema).min(1),
});
/** A raw Swift-mangled symbol when a provider has not decoded its metadata. */
exports.swiftSymbolSchema = zod_1.z.strictObject({
    mangled_name: zod_1.z.string().min(1),
    address: zod_1.z.string().min(1).nullable(),
    decode: exports.nativeMetadataDecodeSchema,
    evidence: zod_1.z.array(exports.nativeMetadataEvidenceSchema).min(1),
});
/** Per-facet coverage; empty arrays are meaningful only with this record. */
exports.nativeMetadataCoverageSchema = zod_1.z.strictObject({
    facet: zod_1.z.string().min(1),
    status: zod_1.z.enum(["complete", "partial", "unsupported", "not_requested"]),
    reason: zod_1.z.string().nullable(),
    examined: zod_1.z.number().int().nonnegative(),
    decoded: zod_1.z.number().int().nonnegative(),
});
/** Swift declaration kind. */
exports.swiftDeclKindSchema = zod_1.z.enum([
    "class",
    "struct",
    "enum",
    "protocol",
    "extension",
    "actor",
    "global_var",
    "global_func",
]);
/** Swift access level. */
exports.swiftAccessLevelSchema = zod_1.z.enum([
    "private",
    "fileprivate",
    "internal",
    "public",
    "open",
]);
/** Swift declaration metadata. */
exports.swiftDeclSchema = zod_1.z.strictObject({
    kind: exports.swiftDeclKindSchema,
    name: zod_1.z.string().min(1),
    module: zod_1.z.string().nullable(),
    access_level: exports.swiftAccessLevelSchema.default("internal"),
    super_class: zod_1.z.string().nullable(),
    protocols: zod_1.z.array(zod_1.z.string()).default([]),
    is_final: zod_1.z.boolean().default(false),
    is_required: zod_1.z.boolean().default(false),
    is_convenience_init: zod_1.z.boolean().default(false),
    is_override: zod_1.z.boolean().default(false),
});
/** Database save/read operation type. */
exports.dbOperationSchema = zod_1.z.enum([
    "save",
    "readback",
    "open_database",
    "close_database",
    "export",
    "import",
]);
/** Database save operation result. */
exports.dbSaveResultSchema = zod_1.z.strictObject({
    operation: exports.dbOperationSchema,
    succeeded: zod_1.z.boolean(),
    preserved_names: zod_1.z.number().int().nonnegative().default(0),
    preserved_comments: zod_1.z.number().int().nonnegative().default(0),
    preserved_bookmarks: zod_1.z.number().int().nonnegative().default(0),
    database_path: zod_1.z.string().nullable(),
    error: zod_1.z.string().nullable(),
});
/** Result of deeper ObjC/Swift metadata extraction. */
exports.objcSwiftMetadataSchema = zod_1.z.strictObject({
    objc_classes: zod_1.z.array(exports.objcClassSchema).default([]),
    objc_protocols: zod_1.z.array(exports.objcProtocolSchema).default([]),
    objc_categories: zod_1.z.array(exports.objcCategorySchema).default([]),
    swift_decls: zod_1.z.array(exports.swiftDeclSchema).default([]),
    objc_ivars: zod_1.z.array(exports.objcIvarSchema).default([]),
    objc_protocol_records: zod_1.z.array(exports.objcProtocolRecordSchema).default([]),
    objc_dispatch_implementations: zod_1.z
        .array(exports.objcDispatchImplementationSchema)
        .default([]),
    swift_conformances: zod_1.z.array(exports.swiftConformanceSchema).default([]),
    swift_dispatch_slots: zod_1.z.array(exports.swiftDispatchSlotSchema).default([]),
    swift_symbols: zod_1.z.array(exports.swiftSymbolSchema).default([]),
    relative_pointers: zod_1.z.array(exports.relativePointerSchema).default([]),
    coverage: zod_1.z.array(exports.nativeMetadataCoverageSchema).default([]),
    db_save_result: exports.dbSaveResultSchema.nullable(),
});
/** Provider and target identity for one normalized dispatch-metadata result. */
exports.nativeDispatchMetadataResultSchema = zod_1.z.strictObject({
    target_sha256: zod_1.z
        .string()
        .regex(/^[a-f0-9]{64}$/u)
        .nullable(),
    provider: zod_1.z.strictObject({
        id: zod_1.z.string().min(1),
        name: zod_1.z.string().min(1),
        version: zod_1.z.string().nullable(),
    }),
    analysis_profile_digest: zod_1.z.string().min(1).nullable(),
    result: exports.objcSwiftMetadataSchema,
});
/** Decode only facts visible in a provider's existing name inventory. */
var inspectNativeDispatchMetadata = function (names, maxRecords) {
    var _a;
    if (maxRecords === void 0) { maxRecords = 5000; }
    var symbolEvidence = function (entry, address) { return [
        __assign(__assign({ kind: "symbol", description: "Provider symbol ".concat(entry.name), location: { address: address, file_offset: null } }, (address === null ? { reported_address: entry.address } : {})), { artifact_path: null, artifact_sha256: null }),
    ]; };
    var classNames = new Set();
    var implementations = new Map();
    var swiftSymbols = [];
    var examinedNames = names.slice(0, maxRecords);
    for (var _i = 0, examinedNames_1 = examinedNames; _i < examinedNames_1.length; _i++) {
        var entry = examinedNames_1[_i];
        var address = entry.address === "" ? null : entry.address;
        var classMatch = /(?:OBJC_CLASS_|OBJC_METACLASS_)\$_([^\s]+)/u.exec(entry.name);
        if ((classMatch === null || classMatch === void 0 ? void 0 : classMatch[1]) !== undefined)
            classNames.add(classMatch[1]);
        var methodMatch = /^([+-])\[([^\s\]]+)\s+([^\]]+)\]$/u.exec(entry.name);
        if ((methodMatch === null || methodMatch === void 0 ? void 0 : methodMatch[1]) !== undefined && methodMatch[2] && methodMatch[3]) {
            var methodType = methodMatch[1] === "+" ? "class" : "instance";
            var selector = methodMatch[3];
            implementations.set("".concat(methodMatch[2], ":").concat(selector, ":").concat(methodType), {
                class_name: methodMatch[2],
                selector: selector,
                method_type: methodType,
                implementation_address: address,
                location: { address: address, file_offset: null },
                decode: { status: "partial", reason: "symbol_name_only" },
                evidence: symbolEvidence(entry, address),
            });
            classNames.add(methodMatch[2]);
        }
        if ((0, swiftSymbolClassification_js_1.isSwiftMangledSymbolName)(entry.name) || entry.name.startsWith("_Tt"))
            swiftSymbols.push({
                mangled_name: entry.name,
                address: address,
                decode: { status: "partial", reason: "mangled_symbol_not_demangled" },
                evidence: symbolEvidence(entry, address),
            });
    }
    var methodsByClass = new Map();
    for (var _b = 0, _c = implementations.values(); _b < _c.length; _b++) {
        var implementation = _c[_b];
        var methods = (_a = methodsByClass.get(implementation.class_name)) !== null && _a !== void 0 ? _a : [];
        methods.push({
            selector: implementation.selector,
            method_type: implementation.method_type,
            address: parseMetadataAddress(implementation.implementation_address),
            is_required: null,
            is_optional: null,
        });
        methodsByClass.set(implementation.class_name, methods);
    }
    var classes = __spreadArray([], classNames, true).sort().map(function (name) {
        var _a;
        return ({
            name: name,
            super_class: null,
            is_meta_class: null,
            is_root_class: null,
            methods: (_a = methodsByClass.get(name)) !== null && _a !== void 0 ? _a : [],
            properties: [],
            protocols: [],
            ivar_count: null,
            instance_size: null,
        });
    });
    var decodedImplementations = __spreadArray([], implementations.values(), true).sort(function (left, right) {
        return (0, unicodeCodePointOrder_js_1.compareUnicodeCodePoints)((0, unicodeCodePointOrder_js_1.compositeKey)([left.class_name, left.selector]), (0, unicodeCodePointOrder_js_1.compositeKey)([right.class_name, right.selector]));
    });
    var swift = swiftSymbols.length > 0;
    return exports.objcSwiftMetadataSchema.parse({
        objc_classes: classes,
        objc_dispatch_implementations: decodedImplementations,
        swift_symbols: swiftSymbols,
        coverage: [
            {
                facet: "objc_class_symbols",
                status: "partial",
                reason: names.length > examinedNames.length
                    ? "record_limit_reached_and_symbol_names_are_not_runtime_class_metadata"
                    : "symbol_names_do_not_recover_all_runtime_class_metadata",
                examined: examinedNames.length,
                decoded: classes.length,
            },
            {
                facet: "objc_dispatch_implementations",
                status: decodedImplementations.length > 0 ? "partial" : "unsupported",
                reason: names.length > examinedNames.length
                    ? "record_limit_reached_and_only_symbolized_methods_are_resolved"
                    : decodedImplementations.length > 0
                        ? "only_symbolized_methods_are_resolved"
                        : "provider_name_inventory_has_no_objc_method_symbols",
                examined: examinedNames.length,
                decoded: decodedImplementations.length,
            },
            {
                facet: "objc_ivar_layouts",
                status: "unsupported",
                reason: "symbol_inventory_does_not_expose_runtime_ivar_layouts",
                examined: 0,
                decoded: 0,
            },
            {
                facet: "swift_declarations",
                status: swift ? "partial" : "unsupported",
                reason: swift
                    ? "symbols_are_not_demangled_declarations"
                    : "no_swift_symbols_observed",
                examined: swiftSymbols.length,
                decoded: 0,
            },
            {
                facet: "swift_dispatch_tables",
                status: "unsupported",
                reason: "provider_name_inventory_does_not_decode_witness_or_class_vtables",
                examined: 0,
                decoded: 0,
            },
            {
                facet: "relative_pointers",
                status: "unsupported",
                reason: "provider_name_inventory_does_not_decode_binary_relative_pointers",
                examined: 0,
                decoded: 0,
            },
        ],
        db_save_result: null,
    });
};
exports.inspectNativeDispatchMetadata = inspectNativeDispatchMetadata;
var parseMetadataAddress = function (address) {
    if (address === null)
        return null;
    var match = /(?:^|:)0x([0-9a-f]+)$/iu.exec(address);
    if ((match === null || match === void 0 ? void 0 : match[1]) === undefined)
        return null;
    var value = Number.parseInt(match[1], 16);
    return Number.isSafeInteger(value) ? value : null;
};
