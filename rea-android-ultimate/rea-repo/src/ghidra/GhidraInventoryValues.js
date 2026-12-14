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
exports.parseGhidraInventoryResult = exports.ghidraProcedureIdentitySchema = exports.ghidraFunctionBodySchema = exports.ghidraFunctionClassificationSchema = exports.ghidraCanonicalAddressSchema = exports.parseGhidraInventoryInput = exports.ghidraInputAddressSchema = exports.ghidraIdentifierSchema = exports.isGhidraInventoryOperation = exports.GHIDRA_NAMING_OPERATIONS = exports.GHIDRA_INVENTORY_OPERATIONS = void 0;
var zod_1 = require("zod");
var bytePattern_js_1 = require("../domain/native/bytePattern.js");
var nativeLoadImage_js_1 = require("../domain/native/nativeLoadImage.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var hopperValues_js_1 = require("../domain/hopperValues.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var result_js_1 = require("../domain/result.js");
var inputIssueProjection_js_1 = require("../domain/inputIssueProjection.js");
/**
 * Direct inventory operations admitted by the Ghidra adapter. All are reads
 * except the naming operations, which edit the ephemeral session database.
 */
exports.GHIDRA_INVENTORY_OPERATIONS = [
    "inspect_native_load_image",
    "read_bytes",
    "search_bytes",
    "address_to_file_offset",
    "address_name",
    "list_documents",
    "list_names",
    "list_procedures",
    "list_segments",
    "list_strings",
    "procedure_address",
    "resolve_containing_procedure",
    "search_procedures",
    "search_strings",
    "set_address_name",
    "set_addresses_names",
];
/** Inventory operations that write analyst names into the session database. */
exports.GHIDRA_NAMING_OPERATIONS = [
    "set_address_name",
    "set_addresses_names",
];
var operationSet = new Set(exports.GHIDRA_INVENTORY_OPERATIONS);
/** Narrow an application operation to the Ghidra inventory surface. */
var isGhidraInventoryOperation = function (operation) { return operationSet.has(operation); };
exports.isGhidraInventoryOperation = isGhidraInventoryOperation;
exports.ghidraIdentifierSchema = zod_1.z.string().min(1);
var identifier = exports.ghidraIdentifierSchema;
var document = identifier.nullable().default(null);
/** Caller address spelling; the bridge resolves its space and emits canonical output. */
exports.ghidraInputAddressSchema = zod_1.z
    .string()
    .regex(/^(?:(?:0[xX])?[0-9a-fA-F]+|(?:[A-Za-z0-9._~-]|%[0-9a-fA-F]{2})+:0[xX][0-9a-fA-F]+)$/u, "Use hexadecimal digits, optionally prefixed with 0x, or an encoded address-space name followed by :0x and hexadecimal digits");
var explicitAddress = exports.ghidraInputAddressSchema;
var filteredAddress = explicitAddress.nullable().default(null);
var searchInput = {
    pattern: zod_1.z.string().min(1),
    mode: zod_1.z.enum(["literal", "regex"]).default("literal"),
    case_sensitive: zod_1.z.boolean().default(false),
    document: document,
};
var inputSchemas = {
    search_bytes: zod_1.z
        .strictObject(__assign(__assign({}, bytePattern_js_1.bytePatternFields), { document: document, start: explicitAddress.optional(), end: explicitAddress.optional(), limit: zod_1.z.number().int().min(1).max(1000).default(100), cursor: zod_1.z.string().min(1).optional() }))
        .superRefine(bytePattern_js_1.validateBytePattern),
    inspect_native_load_image: zod_1.z.strictObject({}),
    read_bytes: zod_1.z.strictObject({
        document: document,
        address: explicitAddress,
        length: zod_1.z.number().int().min(1).max(Number.MAX_SAFE_INTEGER).default(256),
    }),
    address_to_file_offset: zod_1.z.strictObject({
        document: document,
        address: explicitAddress,
    }),
    address_name: zod_1.z.object({ document: document, address: explicitAddress }).strict(),
    list_documents: zod_1.z.object({}).strict(),
    list_names: zod_1.z.object({ document: document, address: filteredAddress }).strict(),
    list_procedures: zod_1.z.object({ document: document }).strict(),
    list_segments: zod_1.z.object({ document: document }).strict(),
    list_strings: zod_1.z.object({ document: document, address: filteredAddress }).strict(),
    procedure_address: zod_1.z.object({ document: document, procedure: identifier }).strict(),
    resolve_containing_procedure: zod_1.z
        .object({ document: document, address: explicitAddress })
        .strict(),
    search_procedures: zod_1.z.object(searchInput).strict(),
    search_strings: zod_1.z.object(searchInput).strict(),
    set_address_name: zod_1.z
        .object({ document: document, address: explicitAddress, name: zod_1.z.string().min(1) })
        .strict(),
    set_addresses_names: zod_1.z
        .object({
        document: document,
        names: zod_1.z.record(explicitAddress, zod_1.z.string().min(1)),
    })
        .strict()
        .refine(function (value) { return Object.keys(value.names).length > 0; }, "Supply at least one address name"),
};
/** Validate and default one provider request before it crosses the socket. */
var parseGhidraInventoryInput = function (operation, value) {
    var parsed = inputSchemas[operation].safeParse(value);
    if (!parsed.success)
        return (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(operation, parsed.error.issues, value, {
            cause: parsed.error,
        }));
    return (0, result_js_1.ok)(parsed.data);
};
exports.parseGhidraInventoryInput = parseGhidraInventoryInput;
exports.ghidraCanonicalAddressSchema = zod_1.z
    .string()
    .regex(/^(?:0x[0-9a-f]+|(?:[A-Za-z0-9._~-]|%[0-9A-F]{2})+:0x[0-9a-f]+)$/u);
var canonicalAddress = exports.ghidraCanonicalAddressSchema;
var symbolFacts = zod_1.z
    .object({
    primary: zod_1.z.boolean(),
    dynamic: zod_1.z.boolean(),
    external: zod_1.z.boolean(),
    type: zod_1.z.string().min(1),
    source: zod_1.z.enum(["default", "analysis", "ai", "imported", "user_defined"]),
})
    .strict();
var procedureFacts = zod_1.z
    .object({
    external: zod_1.z.boolean(),
    thunk: zod_1.z.boolean(),
    thunk_target: canonicalAddress.nullable(),
})
    .strict();
/** Ghidra FunctionManager classification, independent of body ownership inference. */
exports.ghidraFunctionClassificationSchema = procedureFacts
    .extend({ provenance: zod_1.z.literal("ghidra-function-manager") })
    .strict();
/** Require complete canonical AddressSet evidence on every Ghidra function identity. */
exports.ghidraFunctionBodySchema = hopperValues_js_1.functionBodySchema.superRefine(function (body, context) {
    if (!body.available ||
        body.provenance !== "ghidra-function-body-address-set" ||
        body.ranges.some(function (_a) {
            var start = _a.start, end = _a.end;
            return !exports.ghidraCanonicalAddressSchema.safeParse(start).success ||
                !exports.ghidraCanonicalAddressSchema.safeParse(end).success;
        }))
        context.addIssue({
            code: "custom",
            message: "Ghidra omitted complete canonical function-body AddressSet evidence",
        });
});
/** Strict provider identity shared by inventory and function-analysis results. */
exports.ghidraProcedureIdentitySchema = zod_1.z
    .object({
    address: exports.ghidraCanonicalAddressSchema,
    name: zod_1.z.string().min(1),
    classification: exports.ghidraFunctionClassificationSchema,
    body: exports.ghidraFunctionBodySchema,
})
    .strict()
    .superRefine(function (value, context) {
    if (!(0, hopperValues_js_1.functionBodyEntryAgrees)(value.body, value.address) ||
        (value.body.available &&
            !value.classification.external &&
            !value.body.contains_entry))
        context.addIssue({
            code: "custom",
            message: "Ghidra function body disagrees with its entry point",
        });
});
var stringFacts = zod_1.z
    .object({
    encoding: zod_1.z.string().min(1),
    termination: zod_1.z.enum(["missing", "present_or_not_required"]),
    byte_length: zod_1.z.number().int().min(0),
})
    .strict();
var baseItem = {
    address: canonicalAddress,
    value: zod_1.z.string(),
};
var symbolItem = zod_1.z.object(__assign(__assign({}, baseItem), { symbol: symbolFacts })).strict();
var procedureItem = zod_1.z
    .object(__assign(__assign({}, baseItem), { procedure: procedureFacts }))
    .strict();
var stringItem = zod_1.z.object(__assign(__assign({}, baseItem), { string: stringFacts })).strict();
var searchItem = zod_1.z.object(baseItem).strict();
var availablePermissions = zod_1.z
    .object({
    available: zod_1.z.literal(true),
    source: zod_1.z.literal("ghidra-memory-block"),
})
    .strict();
var memoryRegion = zod_1.z
    .object({
    name: zod_1.z.string(),
    start: canonicalAddress,
    end: canonicalAddress,
    readable: zod_1.z.boolean(),
    writable: zod_1.z.boolean(),
    executable: zod_1.z.boolean(),
    permissions: availablePermissions,
    provenance: zod_1.z.literal("ghidra-memory-block"),
    address_space: zod_1.z.string().min(1),
    image_base: canonicalAddress,
    initialized: zod_1.z.boolean(),
    overlay: zod_1.z.boolean(),
})
    .strict();
var segment = memoryRegion
    .extend({ sections: zod_1.z.array(memoryRegion) })
    .strict();
var containingProcedure = zod_1.z.discriminatedUnion("found", [
    zod_1.z
        .object({
        query_address: canonicalAddress,
        found: zod_1.z.literal(true),
        procedure: exports.ghidraProcedureIdentitySchema,
    })
        .strict()
        .superRefine(function (value, context) {
        var body = value.procedure.body;
        var exactExternalEntry = value.procedure.classification.external &&
            value.query_address === value.procedure.address;
        if (!exactExternalEntry &&
            body.available &&
            !(0, hopperValues_js_1.functionBodyEntryAgrees)(__assign(__assign({}, body), { contains_entry: true }), value.query_address))
            context.addIssue({
                code: "custom",
                message: "Found containing procedure body does not contain the query address",
            });
    }),
    zod_1.z
        .object({
        query_address: canonicalAddress,
        found: zod_1.z.literal(false),
        procedure: zod_1.z.null(),
        reason: zod_1.z.enum(["outside_segments", "not_in_procedure"]),
    })
        .strict(),
]);
var resultSchemas = {
    search_bytes: bytePattern_js_1.byteSearchResultSchema.superRefine(function (value, context) {
        var addresses = __spreadArray(__spreadArray([], value.matches.flatMap(function (match) { return __spreadArray([
            match.address
        ], (match.procedure === null ? [] : [match.procedure.address]), true); }), true), __spreadArray(__spreadArray(__spreadArray([], value.searched.blocks, true), value.searched.skipped_uninitialized, true), value.searched.skipped_not_loaded, true).flatMap(function (block) { return [block.start, block.end]; }), true);
        if (addresses.some(function (value) { return !canonicalAddress.safeParse(value).success; }))
            context.addIssue({
                code: "custom",
                message: "Byte search addresses must be canonical",
            });
    }),
    inspect_native_load_image: nativeLoadImage_js_1.nativeLoadImageObservationSchema,
    read_bytes: zod_1.z
        .strictObject({
        address: canonicalAddress,
        requested_bytes: zod_1.z.number().int().min(1),
        returned_bytes: zod_1.z.number().int().min(0),
        bytes_hex: zod_1.z.string().regex(/^(?:[a-f0-9]{2})*$/u),
        complete: zod_1.z.boolean(),
    })
        .superRefine(function (value, context) {
        if (value.returned_bytes * 2 !== value.bytes_hex.length ||
            value.returned_bytes > value.requested_bytes ||
            value.complete !== (value.returned_bytes === value.requested_bytes))
            context.addIssue({
                code: "custom",
                message: "Read-byte length and completeness disagree",
            });
    }),
    address_to_file_offset: zod_1.z.strictObject({
        address: canonicalAddress,
        file_offset: zod_1.z.number().int().min(0).max(Number.MAX_SAFE_INTEGER),
    }),
    address_name: zod_1.z.string().nullable(),
    list_documents: zod_1.z.array(zod_1.z.string().min(1)).length(1),
    list_names: zod_1.z.array(symbolItem),
    list_procedures: zod_1.z.array(procedureItem),
    list_segments: zod_1.z.array(segment),
    list_strings: zod_1.z.array(stringItem),
    procedure_address: canonicalAddress,
    resolve_containing_procedure: containingProcedure,
    search_procedures: zod_1.z.array(searchItem),
    search_strings: zod_1.z.array(searchItem),
    set_address_name: zod_1.z.boolean(),
    set_addresses_names: zod_1.z.record(zod_1.z.string(), zod_1.z.boolean()),
};
/** Validate exact Java-bridge output before creating Evidence. */
var parseGhidraInventoryResult = function (operation, value) {
    var parsed = resultSchemas[operation].safeParse(value);
    return parsed.success
        ? (0, result_js_1.ok)(jsonValue_js_1.jsonValueSchema.parse(parsed.data))
        : (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, "Ghidra bridge output did not match the inventory contract", { cause: parsed.error }));
};
exports.parseGhidraInventoryResult = parseGhidraInventoryResult;
