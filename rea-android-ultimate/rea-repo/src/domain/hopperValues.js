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
exports.parseListCount = exports.parseDocuments = exports.parseSegmentImageBase = exports.parseSegments = exports.parseRelatedAddresses = exports.parseNames = exports.parseProcedures = exports.parseFunctionDossier = exports.functionDossierSchema = exports.referenceEdgeSchema = exports.swiftStringLiteralOmissionSchema = exports.swiftStringLiteralSchema = exports.unresolvedCallSchema = exports.referenceKindSchema = exports.functionInstructionWindowSchema = exports.localVariableSchema = exports.procedureIdentitySchema = exports.procedureClassificationSchema = exports.functionBodyEntryAgrees = exports.functionBodySchema = exports.analysisBookmarkSchema = exports.analysisStringSchema = exports.addressDistance = void 0;
var zod_1 = require("zod");
var fixedTupleSchema_js_1 = require("./fixedTupleSchema.js");
var addressCoordinate_js_1 = require("./native/addressCoordinate.js");
var result_js_1 = require("./result.js");
var nativeApiBoundary_js_1 = require("./native/nativeApiBoundary.js");
var nativeValueFlow_js_1 = require("./native/nativeValueFlow.js");
var analysisErrorCore_js_1 = require("./analysisErrorCore.js");
/** Return a bounded byte distance between canonical addresses in one space. */
var addressDistance = function (start, end) {
    var left = (0, addressCoordinate_js_1.addressCoordinate)(start);
    var right = (0, addressCoordinate_js_1.addressCoordinate)(end);
    if (left === null || right === null || left.space !== right.space)
        return null;
    var distance = right.offset - left.offset;
    if (distance < 0n || distance > BigInt(Number.MAX_SAFE_INTEGER))
        return null;
    return Number(distance);
};
exports.addressDistance = addressDistance;
var procedureMapSchema = zod_1.z.record(zod_1.z.string(), zod_1.z.string());
var addressedNamesSchema = zod_1.z.array(zod_1.z.object({ address: zod_1.z.string(), name: zod_1.z.string() }));
var addressedNameMapSchema = zod_1.z.record(zod_1.z.string(), zod_1.z.string());
var segmentSchema = zod_1.z.object({
    name: zod_1.z.string(),
    start: zod_1.z.string(),
    end: zod_1.z.string(),
    readable: zod_1.z.boolean().nullable(),
    writable: zod_1.z.boolean().nullable(),
    executable: zod_1.z.boolean().nullable(),
    image_base: zod_1.z.string().min(1).exactOptional(),
    address_space: zod_1.z.string().min(1).exactOptional(),
});
var unavailableAnalysisFactSchema = zod_1.z
    .object({ available: zod_1.z.literal(false), reason: zod_1.z.string() })
    .strict();
/** Typed string evidence shared by inventories and referenced function literals. */
exports.analysisStringSchema = zod_1.z.object({
    address: zod_1.z.string(),
    value: zod_1.z.string(),
    provider_value: zod_1.z
        .string()
        .exactOptional()
        .describe("Original provider display text, which may shorten the typed object."),
    decoding: unavailableAnalysisFactSchema
        .exactOptional()
        .describe("When present, value retains native display text because typed bytes could not be decoded."),
    string: zod_1.z
        .object({
        encoding: zod_1.z.string().min(1),
        encoding_status: zod_1.z
            .enum(["observed", "inferred"])
            .exactOptional()
            .describe("Whether the provider declares the encoding or REA infers it from the typed bytes and native display. This does not establish the original source's intended encoding."),
        termination: zod_1.z.enum(["missing", "present_or_not_required"]),
        byte_length: zod_1.z.number().int().min(0),
    })
        .exactOptional(),
});
/** An analyzed bookmark retains a missing provider label as null. */
exports.analysisBookmarkSchema = zod_1.z.strictObject({
    address: zod_1.z.string(),
    name: zod_1.z.string().nullable(),
});
/** Complete observed function-body ranges; every range endpoint is inclusive. */
exports.functionBodySchema = zod_1.z.discriminatedUnion("available", [
    unavailableAnalysisFactSchema,
    zod_1.z
        .strictObject({
        available: zod_1.z.literal(true),
        provenance: zod_1.z.string().min(1),
        ranges: zod_1.z.array(zod_1.z.strictObject({
            start: zod_1.z.string(),
            end: zod_1.z
                .string()
                .describe("Inclusive last address of this observed body range."),
        })),
        total_bytes: zod_1.z.number().int().min(0).max(Number.MAX_SAFE_INTEGER),
        span_bytes: zod_1.z
            .number()
            .int()
            .min(0)
            .max(Number.MAX_SAFE_INTEGER)
            .nullable(),
        non_contiguous: zod_1.z.boolean(),
        contains_entry: zod_1.z.boolean(),
    })
        .superRefine(function (body, context) {
        var _a;
        var total = 0n;
        var bounds = new Map();
        var closedSpaces = new Set();
        var previousSpace;
        for (var _i = 0, _b = body.ranges; _i < _b.length; _i++) {
            var range = _b[_i];
            var start = (0, addressCoordinate_js_1.addressCoordinate)(range.start);
            var end = (0, addressCoordinate_js_1.addressCoordinate)(range.end);
            if (start === null ||
                end === null ||
                start.space !== end.space ||
                end.offset < start.offset) {
                context.addIssue({
                    code: "custom",
                    message: "Function body range has invalid inclusive endpoints",
                });
                return;
            }
            if (previousSpace !== undefined && previousSpace !== start.space)
                closedSpaces.add(previousSpace);
            var previous = bounds.get(start.space);
            if (closedSpaces.has(start.space) ||
                (previous !== undefined && start.offset <= previous.end + 1n)) {
                context.addIssue({
                    code: "custom",
                    message: "Function body ranges must be ordered, disjoint and maximal within each address space",
                });
                return;
            }
            bounds.set(start.space, {
                start: (_a = previous === null || previous === void 0 ? void 0 : previous.start) !== null && _a !== void 0 ? _a : start.offset,
                end: end.offset,
            });
            previousSpace = start.space;
            total += end.offset - start.offset + 1n;
        }
        var onlyBounds = bounds.size === 1 ? __spreadArray([], bounds.values(), true)[0] : undefined;
        var span = bounds.size === 0
            ? 0n
            : onlyBounds === undefined
                ? null
                : onlyBounds.end - onlyBounds.start + 1n;
        var reportedSpan = body.span_bytes === null ? null : BigInt(body.span_bytes);
        if (total !== BigInt(body.total_bytes) ||
            span !== reportedSpan ||
            body.non_contiguous !== body.ranges.length > 1)
            context.addIssue({
                code: "custom",
                message: "Function body counts, enclosing span or contiguity disagree with inclusive ranges",
            });
    }),
]);
/** Check the declared entry membership against complete, inclusive body ranges. */
var functionBodyEntryAgrees = function (body, address) {
    if (!body.available)
        return true;
    var entry = (0, addressCoordinate_js_1.addressCoordinate)(address);
    if (entry === null)
        return false;
    var contains = body.ranges.some(function (range) {
        var start = (0, addressCoordinate_js_1.addressCoordinate)(range.start);
        var end = (0, addressCoordinate_js_1.addressCoordinate)(range.end);
        return (start !== null &&
            end !== null &&
            start.space === entry.space &&
            entry.offset >= start.offset &&
            entry.offset <= end.offset);
    });
    return contains === body.contains_entry;
};
exports.functionBodyEntryAgrees = functionBodyEntryAgrees;
exports.procedureClassificationSchema = zod_1.z
    .object({
    external: zod_1.z.boolean(),
    thunk: zod_1.z.boolean(),
    thunk_target: zod_1.z.string().nullable(),
    provenance: zod_1.z.string().min(1),
})
    .strict();
exports.procedureIdentitySchema = zod_1.z
    .object({
    address: zod_1.z.string(),
    name: zod_1.z.string(),
    classification: exports.procedureClassificationSchema.nullable(),
    body: exports.functionBodySchema,
})
    .strict()
    .superRefine(function (identity, context) {
    if (!(0, exports.functionBodyEntryAgrees)(identity.body, identity.address))
        context.addIssue({
            code: "custom",
            message: "Function body entry membership disagrees with procedure identity",
        });
});
exports.localVariableSchema = zod_1.z
    .object({
    description: zod_1.z.string(),
    provenance: zod_1.z.string().min(1),
    name: zod_1.z.string().nullable().exactOptional(),
    stack_displacement: zod_1.z
        .string()
        .regex(/^-?\d+$/u)
        .nullable()
        .exactOptional()
        .describe("Observed signed stack byte displacement, encoded as decimal to preserve precision."),
})
    .strict();
/** Provider-neutral complete raw-instruction list for one analyzed function. */
exports.functionInstructionWindowSchema = zod_1.z
    .object({
    procedure: exports.procedureIdentitySchema,
    instructions: zod_1.z.array(zod_1.z.string()),
    limitations: zod_1.z.array(zod_1.z.string()),
})
    .strict();
var availableReferenceKindSchema = zod_1.z
    .object({
    available: zod_1.z.literal(true),
    provenance: zod_1.z.string().min(1),
    type: zod_1.z.string(),
    flow: zod_1.z.boolean(),
    call: zod_1.z.boolean(),
    jump: zod_1.z.boolean(),
    data: zod_1.z.boolean(),
    read: zod_1.z.boolean(),
    write: zod_1.z.boolean(),
    indirect: zod_1.z.boolean(),
    computed: zod_1.z.boolean(),
    conditional: zod_1.z.boolean(),
    terminal: zod_1.z.boolean(),
    primary: zod_1.z.boolean(),
    operand_index: zod_1.z.number().int(),
    external: zod_1.z.boolean(),
})
    .strict();
exports.referenceKindSchema = zod_1.z.discriminatedUnion("available", [
    unavailableAnalysisFactSchema,
    availableReferenceKindSchema,
]);
/** Reported call sites without resolved targets; unreported dispatch stays unknown. */
exports.unresolvedCallSchema = zod_1.z.strictObject({
    address: zod_1.z.string(),
    reason: zod_1.z.string(),
});
var swiftStringLiteralFields = {
    source_address: zod_1.z
        .string()
        .describe("Instruction that consumes both words: a call, tail call, return, or paired store."),
    value: zod_1.z
        .string()
        .describe("Decoded UTF-8 text, including the canonical empty string."),
    registers: (0, fixedTupleSchema_js_1.fixedTupleSchema)([zod_1.z.string(), zod_1.z.string()]),
    words: (0, fixedTupleSchema_js_1.fixedTupleSchema)([zod_1.z.string(), zod_1.z.string()]).describe("Observed constant register values, in register order."),
};
/** A Swift String literal decoded from the two words of its ABI value, not a data reference. */
exports.swiftStringLiteralSchema = zod_1.z.discriminatedUnion("representation", [
    zod_1.z.strictObject(__assign(__assign({}, swiftStringLiteralFields), { representation: zod_1.z
            .literal("small")
            .describe("The UTF-8 bytes are inside the two words."), address: zod_1.z.null().describe("A small literal has no storage of its own.") })),
    zod_1.z.strictObject(__assign(__assign({}, swiftStringLiteralFields), { representation: zod_1.z
            .literal("large")
            .describe("An immortal literal whose words hold its count and a pointer to its bytes."), address: zod_1.z.string().describe("Address of a large literal's bytes.") })),
]);
var swiftStringLiteralOmissionFields = {
    source_address: swiftStringLiteralFields.source_address,
    byte_length: zod_1.z.number().int().min(0).max(Number.MAX_SAFE_INTEGER),
    reason: zod_1.z
        .enum(["capacity", "unresolved_jump"])
        .describe("Why this candidate is omitted: capacity stopped decoding, or an unresolved jump left its use unknown."),
    registers: swiftStringLiteralFields.registers,
    words: swiftStringLiteralFields.words,
};
/** A Swift literal candidate omitted because decoding capacity or control flow left it unknown. */
exports.swiftStringLiteralOmissionSchema = zod_1.z.discriminatedUnion("representation", [
    zod_1.z.strictObject(__assign(__assign({}, swiftStringLiteralOmissionFields), { representation: zod_1.z.literal("small"), address: zod_1.z.null() })),
    zod_1.z.strictObject(__assign(__assign({}, swiftStringLiteralOmissionFields), { representation: zod_1.z.literal("large"), address: zod_1.z.string().describe("Address of the literal's bytes.") })),
]);
/** Observed endpoints with complete or partial reference classification evidence. */
exports.referenceEdgeSchema = zod_1.z
    .object({
    source_address: zod_1.z.string(),
    target_address: zod_1.z.string(),
    source_procedure: exports.procedureIdentitySchema.nullable(),
    target_procedure: exports.procedureIdentitySchema.nullable(),
    kind: exports.referenceKindSchema,
    call: zod_1.z
        .strictObject({
        classification: zod_1.z.enum(["none", "unknown", "direct", "objective_c"]),
        provider_type: zod_1.z.number().int(),
        provenance: zod_1.z.string().min(1),
    })
        .exactOptional(),
})
    .strict();
var facetAvailabilitySchema = zod_1.z.discriminatedUnion("available", [
    zod_1.z.object({ available: zod_1.z.literal(true) }).strict(),
    zod_1.z.object({ available: zod_1.z.literal(false), reason: zod_1.z.string().min(1) }).strict(),
]);
exports.functionDossierSchema = zod_1.z
    .object({
    procedure: exports.procedureIdentitySchema.safeExtend({
        signature: zod_1.z.string().nullable(),
        locals: zod_1.z.array(exports.localVariableSchema),
    }),
    pseudocode: zod_1.z.string(),
    assembly: zod_1.z.array(zod_1.z.string()),
    comments: zod_1.z.array(zod_1.z
        .object({
        address: zod_1.z.string(),
        kind: zod_1.z.enum(["comment", "inline"]),
        text: zod_1.z.string(),
    })
        .strict()),
    callers: zod_1.z.array(exports.procedureIdentitySchema),
    callees: zod_1.z.array(exports.procedureIdentitySchema),
    incoming_references: zod_1.z.array(exports.referenceEdgeSchema),
    outgoing_references: zod_1.z.array(exports.referenceEdgeSchema),
    unresolved_calls: zod_1.z.array(exports.unresolvedCallSchema).exactOptional(),
    referenced_strings: zod_1.z.array(exports.analysisStringSchema.extend({ source_address: zod_1.z.string() })),
    referenced_names: zod_1.z.array(zod_1.z
        .object({
        address: zod_1.z.string(),
        value: zod_1.z.string(),
        source_address: zod_1.z.string(),
    })
        .strict()),
    swift_string_literals: zod_1.z
        .array(exports.swiftStringLiteralSchema)
        .exactOptional()
        .describe("Swift String literals decoded from constant register values. Absent when the provider does not decode them for this target."),
    swift_string_literal_omissions: zod_1.z
        .array(exports.swiftStringLiteralOmissionSchema)
        .exactOptional()
        .describe("Literal candidates omitted for capacity or unresolved control flow. Present exactly when swift_string_literals is present; empty when all examined use sites were classified."),
    basic_blocks: zod_1.z.array(zod_1.z
        .object({
        start: zod_1.z.string(),
        end: zod_1.z.string(),
        successors: zod_1.z.array(zod_1.z.string()),
    })
        .strict()),
    native_api: nativeApiBoundary_js_1.nativeApiBoundarySchema.nullable(),
    native_value_flow: nativeValueFlow_js_1.nativeValueFlowSchema.nullable(),
    facet_availability: zod_1.z
        .object({
        pseudocode: facetAvailabilitySchema.exactOptional(),
        assembly: facetAvailabilitySchema.exactOptional(),
        comments: facetAvailabilitySchema.exactOptional(),
        callers: facetAvailabilitySchema.exactOptional(),
        callees: facetAvailabilitySchema.exactOptional(),
        references: facetAvailabilitySchema.exactOptional(),
        strings_names: facetAvailabilitySchema.exactOptional(),
        cfg: facetAvailabilitySchema.exactOptional(),
    })
        .strict()
        .exactOptional(),
    limitations: zod_1.z.array(zod_1.z.string()),
})
    .strict();
/** Strictly parse a complete provider-neutral function dossier. */
var parseFunctionDossier = function (value) {
    var parsed = exports.functionDossierSchema.safeParse(value);
    return parsed.success
        ? (0, result_js_1.ok)(parsed.data)
        : (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError("analyze_function", "provider output did not match the dossier contract", { cause: parsed.error }));
};
exports.parseFunctionDossier = parseFunctionDossier;
/** Parse a provider's direct or wrapped procedure map into stable entries. */
var parseProcedures = function (value, operation) {
    if (operation === void 0) { operation = "list_procedures"; }
    var parsed = procedureMapSchema.safeParse(unwrapProperty(value, "procedures"));
    return parsed.success
        ? (0, result_js_1.ok)(Object.entries(parsed.data).map(function (_a) {
            var address = _a[0], name = _a[1];
            return ({
                address: address,
                name: name,
            });
        }))
        : invalid(operation, "procedure map", parsed.error);
};
exports.parseProcedures = parseProcedures;
/** Parse a provider's direct or wrapped list of address/name records. */
var parseNames = function (value, operation) {
    if (operation === void 0) { operation = "list_names"; }
    var unwrapped = unwrapProperty(value, "names");
    var records = addressedNamesSchema.safeParse(unwrapped);
    if (records.success)
        return (0, result_js_1.ok)(records.data);
    var map = addressedNameMapSchema.safeParse(unwrapped);
    return map.success
        ? (0, result_js_1.ok)(Object.entries(map.data).map(function (_a) {
            var address = _a[0], name = _a[1];
            return ({ address: address, name: name });
        }))
        : invalid(operation, "name list", map.error);
};
exports.parseNames = parseNames;
/** Parse callee/caller strings from direct or wrapped provider results. */
var parseRelatedAddresses = function (value, relation, operation) {
    if (operation === void 0) { operation = relation === "callees"
        ? "procedure_callees"
        : "procedure_callers"; }
    var parsed = zod_1.z.array(zod_1.z.string()).safeParse(unwrapProperty(value, relation));
    return parsed.success
        ? (0, result_js_1.ok)(parsed.data)
        : invalid(operation, "".concat(relation, " list"), parsed.error);
};
exports.parseRelatedAddresses = parseRelatedAddresses;
/** Preserve reported address context in direct or wrapped provider segments. */
var parseSegments = function (value, operation) {
    if (operation === void 0) { operation = "list_segments"; }
    var parsed = zod_1.z
        .array(segmentSchema)
        .safeParse(unwrapProperty(value, "segments"));
    return parsed.success
        ? (0, result_js_1.ok)(parsed.data)
        : invalid(operation, "segment list", parsed.error);
};
exports.parseSegments = parseSegments;
/** Return a reported overview base only when every parsed segment agrees. */
var parseSegmentImageBase = function (segments) {
    var _a;
    var base = (_a = segments[0]) === null || _a === void 0 ? void 0 : _a.image_base;
    return base !== undefined &&
        segments.every(function (segment) { return segment.image_base === base; })
        ? base
        : undefined;
};
exports.parseSegmentImageBase = parseSegmentImageBase;
/** Parse direct or wrapped provider document names. */
var parseDocuments = function (value, operation) {
    if (operation === void 0) { operation = "list_documents"; }
    var parsed = zod_1.z
        .array(zod_1.z.string())
        .safeParse(unwrapProperty(value, "documents"));
    return parsed.success
        ? (0, result_js_1.ok)(parsed.data)
        : invalid(operation, "document list", parsed.error);
};
exports.parseDocuments = parseDocuments;
/** Parse a direct or wrapped list when only its cardinality is required. */
var parseListCount = function (value, property, operation) {
    if (operation === void 0) { operation = property === "procedures" ? "list_procedures" : "list_strings"; }
    var unwrapped = unwrapProperty(value, property);
    var list = zod_1.z.array(zod_1.z.unknown()).safeParse(unwrapped);
    if (list.success)
        return (0, result_js_1.ok)(list.data.length);
    var map = zod_1.z.record(zod_1.z.string(), zod_1.z.unknown()).safeParse(unwrapped);
    return map.success
        ? (0, result_js_1.ok)(Object.keys(map.data).length)
        : invalid(operation, "".concat(property, " list"), map.error);
};
exports.parseListCount = parseListCount;
var unwrapProperty = function (value, property) {
    var _a;
    if (typeof value === "object" &&
        value !== null &&
        !Array.isArray(value) &&
        property in value) {
        return (_a = value[property]) !== null && _a !== void 0 ? _a : null;
    }
    return value;
};
var invalid = function (operation, expected, cause) {
    return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, "Provider returned an invalid ".concat(expected), {
        cause: cause,
    }));
};
