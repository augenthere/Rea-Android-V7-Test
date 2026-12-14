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
exports.parseGhidraFunctionResult = exports.parseGhidraFunctionInput = exports.isGhidraFunctionOperation = exports.GHIDRA_FUNCTION_OPERATIONS = void 0;
var zod_1 = require("zod");
var nativeFunctionAnnotations_js_1 = require("../domain/native/nativeFunctionAnnotations.js");
var nativeDataType_js_1 = require("../domain/native/nativeDataType.js");
var nativeInstruction_js_1 = require("../domain/native/nativeInstruction.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var hopperValues_js_1 = require("../domain/hopperValues.js");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var nativeApiBoundary_js_1 = require("../domain/native/nativeApiBoundary.js");
var nativeValueFlow_js_1 = require("../domain/native/nativeValueFlow.js");
var relationshipCoverage_js_1 = require("../domain/relationshipCoverage.js");
var result_js_1 = require("../domain/result.js");
var inputIssueProjection_js_1 = require("../domain/inputIssueProjection.js");
var GhidraInventoryValues_js_1 = require("./GhidraInventoryValues.js");
/** Function analysis and annotation operations admitted by the Ghidra adapter. */
exports.GHIDRA_FUNCTION_OPERATIONS = [
    "annotate_native_function",
    "inspect_native_data_type",
    "inspect_native_instruction",
    "resolve_native_call_targets",
    "analyze_function",
    "procedure_assembly",
    "procedure_callees",
    "procedure_callers",
    "procedure_info",
    "procedure_pseudo_code",
    "read_function_instructions",
    "procedure_references",
    "xrefs",
];
var operationSet = new Set(exports.GHIDRA_FUNCTION_OPERATIONS);
/** Narrow an application operation to the Ghidra function-analysis surface. */
var isGhidraFunctionOperation = function (operation) { return operationSet.has(operation); };
exports.isGhidraFunctionOperation = isGhidraFunctionOperation;
var document = GhidraInventoryValues_js_1.ghidraIdentifierSchema.nullable().default(null);
var procedure = GhidraInventoryValues_js_1.ghidraIdentifierSchema;
var directProcedure = { document: document, procedure: procedure };
var inputSchemas = {
    annotate_native_function: nativeFunctionAnnotations_js_1.nativeFunctionAnnotationsInputSchema,
    inspect_native_data_type: zod_1.z
        .object({
        document: document,
        type: zod_1.z.string().min(1).nullable().default(null),
        address: GhidraInventoryValues_js_1.ghidraInputAddressSchema.nullable().default(null),
    })
        .strict()
        .refine(function (value) { return (value.type === null) !== (value.address === null); }, "Supply exactly one of type or address"),
    inspect_native_instruction: zod_1.z
        .object({ document: document, address: GhidraInventoryValues_js_1.ghidraInputAddressSchema })
        .strict(),
    resolve_native_call_targets: zod_1.z
        .object({ document: document, address: GhidraInventoryValues_js_1.ghidraInputAddressSchema })
        .strict(),
    analyze_function: zod_1.z.object({ procedure: procedure }).strict(),
    procedure_assembly: zod_1.z.object(directProcedure).strict(),
    procedure_callees: zod_1.z.object(directProcedure).strict(),
    procedure_callers: zod_1.z.object(directProcedure).strict(),
    procedure_info: zod_1.z.object(directProcedure).strict(),
    procedure_pseudo_code: zod_1.z.object(directProcedure).strict(),
    read_function_instructions: zod_1.z.object(directProcedure).strict(),
    procedure_references: zod_1.z
        .object(__assign(__assign({}, directProcedure), { direction: zod_1.z.enum(["incoming", "outgoing"]).default("outgoing") }))
        .strict(),
    xrefs: zod_1.z.object({ document: document, address: GhidraInventoryValues_js_1.ghidraInputAddressSchema }).strict(),
};
/** Validate and default one function request before it crosses the socket. */
var parseGhidraFunctionInput = function (operation, value) {
    var parsed = inputSchemas[operation].safeParse(value);
    return parsed.success
        ? (0, result_js_1.ok)(jsonValue_js_1.jsonObjectSchema.parse(Object.fromEntries(Object.entries(parsed.data).filter(function (_a) {
            var value = _a[1];
            return value !== undefined;
        }))))
        : (0, result_js_1.err)((0, inputIssueProjection_js_1.analysisInputErrorFromIssues)(operation, parsed.error.issues, value, {
            cause: parsed.error,
        }));
};
exports.parseGhidraFunctionInput = parseGhidraFunctionInput;
var localVariable = zod_1.z
    .object({
    description: zod_1.z.string(),
    provenance: zod_1.z.literal("ghidra-function-database"),
})
    .strict();
var referenceKind = zod_1.z
    .object({
    available: zod_1.z.literal(true),
    provenance: zod_1.z.literal("ghidra-reference-manager"),
    type: zod_1.z.string().min(1),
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
var referenceEdge = zod_1.z
    .object({
    source_address: GhidraInventoryValues_js_1.ghidraCanonicalAddressSchema,
    target_address: GhidraInventoryValues_js_1.ghidraCanonicalAddressSchema,
    source_procedure: GhidraInventoryValues_js_1.ghidraProcedureIdentitySchema.nullable(),
    target_procedure: GhidraInventoryValues_js_1.ghidraProcedureIdentitySchema.nullable(),
    kind: referenceKind,
})
    .strict();
var procedureReferences = zod_1.z
    .object({
    procedure: GhidraInventoryValues_js_1.ghidraProcedureIdentitySchema,
    direction: zod_1.z.enum(["incoming", "outgoing"]),
    references: zod_1.z.array(referenceEdge),
    reference_kinds_available: zod_1.z.boolean(),
    unresolved_calls: zod_1.z.array(zod_1.z.strictObject({
        address: GhidraInventoryValues_js_1.ghidraCanonicalAddressSchema,
        reason: zod_1.z.string(),
    })),
})
    .strict();
var procedureInfo = zod_1.z
    .object({
    name: zod_1.z.string().min(1),
    entrypoint: GhidraInventoryValues_js_1.ghidraCanonicalAddressSchema,
    basicblock_count: zod_1.z.number().int().min(0),
    length: zod_1.z.number().int().min(0),
    signature: zod_1.z.string().nullable(),
    locals: zod_1.z.array(localVariable),
    classification: GhidraInventoryValues_js_1.ghidraFunctionClassificationSchema,
    body: GhidraInventoryValues_js_1.ghidraFunctionBodySchema,
})
    .strict()
    .superRefine(function (value, context) {
    if (!(0, hopperValues_js_1.functionBodyEntryAgrees)(value.body, value.entrypoint) ||
        (value.body.available &&
            (value.length !== value.body.total_bytes ||
                (!value.classification.external && !value.body.contains_entry))))
        context.addIssue({
            code: "custom",
            message: "Ghidra function body disagrees with entry point or length",
        });
});
var ghidraNativeApiBoundary = nativeApiBoundary_js_1.nativeApiBoundarySchema.superRefine(function (value, context) {
    if (!value.available)
        return;
    if (value.provenance !== "ghidra-high-function")
        context.addIssue({
            code: "custom",
            message: "Ghidra native API observations require HighFunction provenance",
        });
    var addresses = value.jump_tables.flatMap(function (table) { return __spreadArray(__spreadArray(__spreadArray([
        table.dispatch_address
    ], table.data_sources.map(function (_a) {
        var address = _a.address;
        return address;
    }), true), table.mappings.map(function (_a) {
        var target_address = _a.target_address;
        return target_address;
    }), true), table.default_targets.map(function (_a) {
        var target_address = _a.target_address;
        return target_address;
    }), true); });
    if (addresses.some(function (address) { return !GhidraInventoryValues_js_1.ghidraCanonicalAddressSchema.safeParse(address).success; }))
        context.addIssue({
            code: "custom",
            message: "Ghidra native API observation contains a non-canonical address",
        });
});
var ghidraNativeValueFlow = nativeValueFlow_js_1.nativeValueFlowSchema.superRefine(function (value, context) {
    if (!value.available)
        return;
    var operations = value.operations;
    var addresses = operations.flatMap(function (operation) {
        var _a;
        return __spreadArray(__spreadArray([
            operation.address
        ], operation.inputs.flatMap(function (_a) {
            var location = _a.location;
            return location === null ? [] : [location];
        }), true), (((_a = operation.output) === null || _a === void 0 ? void 0 : _a.location) == null
            ? []
            : [operation.output.location]), true);
    });
    if (addresses.some(function (address) { return !GhidraInventoryValues_js_1.ghidraCanonicalAddressSchema.safeParse(address).success; }))
        context.addIssue({
            code: "custom",
            message: "Ghidra p-code flow contains a non-canonical address",
        });
    var operationIds = new Set(operations.map(function (_a) {
        var id = _a.id;
        return id;
    }));
    if (operationIds.size !== operations.length)
        context.addIssue({
            code: "custom",
            message: "Ghidra p-code operation identifiers are not unique",
        });
    if (value.def_use.some(function (_a) {
        var definition = _a.definition, use = _a.use;
        return !operationIds.has(definition) || !operationIds.has(use);
    }) ||
        value.effects.some(function (_a) {
            var operation = _a.operation;
            return !operationIds.has(operation);
        }))
        context.addIssue({
            code: "custom",
            message: "Ghidra p-code relationship references a missing operation",
        });
    if (value.truncated !==
        (value.omitted_operations_lower_bound > 0 ||
            value.known_omitted_inputs > 0 ||
            value.known_omitted_edges > 0))
        context.addIssue({
            code: "custom",
            message: "Ghidra p-code truncation flag contradicts omitted counts",
        });
});
var ghidraFunctionDossier = hopperValues_js_1.functionDossierSchema
    .extend({
    procedure: hopperValues_js_1.functionDossierSchema.shape.procedure.safeExtend({
        classification: GhidraInventoryValues_js_1.ghidraFunctionClassificationSchema,
        body: GhidraInventoryValues_js_1.ghidraFunctionBodySchema,
    }),
    native_api: ghidraNativeApiBoundary,
    native_value_flow: ghidraNativeValueFlow,
})
    .strict()
    .superRefine(function (value, context) {
    var _a, _b, _c;
    if ((value.swift_string_literals === undefined) !==
        (value.swift_string_literal_omissions === undefined))
        context.addIssue({
            code: "custom",
            message: "Ghidra dossier must record Swift literals and their omissions together",
        });
    var addresses = __spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray(__spreadArray([
        value.procedure.address
    ], value.comments.map(function (_a) {
        var address = _a.address;
        return address;
    }), true), value.callers.map(function (_a) {
        var address = _a.address;
        return address;
    }), true), value.callees.map(function (_a) {
        var address = _a.address;
        return address;
    }), true), ((_a = value.unresolved_calls) !== null && _a !== void 0 ? _a : []).map(function (_a) {
        var address = _a.address;
        return address;
    }), true), value.incoming_references.flatMap(referenceAddresses), true), value.outgoing_references.flatMap(referenceAddresses), true), value.referenced_strings.flatMap(function (_a) {
        var address = _a.address, source_address = _a.source_address;
        return [
            address,
            source_address,
        ];
    }), true), value.referenced_names.flatMap(function (_a) {
        var address = _a.address, source_address = _a.source_address;
        return [
            address,
            source_address,
        ];
    }), true), ((_b = value.swift_string_literals) !== null && _b !== void 0 ? _b : []).flatMap(function (_a) {
        var address = _a.address, source_address = _a.source_address;
        return address === null ? [source_address] : [address, source_address];
    }), true), ((_c = value.swift_string_literal_omissions) !== null && _c !== void 0 ? _c : []).flatMap(function (_a) {
        var address = _a.address, source_address = _a.source_address;
        return address === null ? [source_address] : [address, source_address];
    }), true), value.basic_blocks.flatMap(function (_a) {
        var start = _a.start, end = _a.end, successors = _a.successors;
        return __spreadArray([
            start,
            end
        ], successors, true);
    }), true);
    if (addresses.some(function (address) { return !GhidraInventoryValues_js_1.ghidraCanonicalAddressSchema.safeParse(address).success; }))
        context.addIssue({
            code: "custom",
            message: "Ghidra dossier contains a non-canonical address",
        });
    var identities = __spreadArray(__spreadArray(__spreadArray(__spreadArray([
        value.procedure
    ], value.callers, true), value.callees, true), value.incoming_references.flatMap(referenceProcedures), true), value.outgoing_references.flatMap(referenceProcedures), true);
    if (identities.some(function (identity) {
        var _a;
        return !GhidraInventoryValues_js_1.ghidraFunctionClassificationSchema.safeParse(identity.classification).success ||
            !GhidraInventoryValues_js_1.ghidraFunctionBodySchema.safeParse(identity.body).success ||
            !(0, hopperValues_js_1.functionBodyEntryAgrees)(identity.body, identity.address) ||
            (identity.body.available &&
                ((_a = identity.classification) === null || _a === void 0 ? void 0 : _a.external) === false &&
                !identity.body.contains_entry);
    }))
        context.addIssue({
            code: "custom",
            message: "Ghidra dossier omitted function classification",
        });
    if (value.procedure.locals.some(function (variable) { return !localVariable.safeParse(variable).success; }) ||
        __spreadArray(__spreadArray([], value.incoming_references, true), value.outgoing_references, true).some(function (_a) {
            var kind = _a.kind;
            return !referenceKind.safeParse(kind).success;
        }))
        context.addIssue({
            code: "custom",
            message: "Ghidra dossier contains invalid provenance",
        });
    if (!value.limitations.some(function (item) { return /indirect|computed/u.test(item); }) ||
        !value.limitations.some(function (item) { return /provider|Ghidra|Hopper/u.test(item); }))
        context.addIssue({
            code: "custom",
            message: "Ghidra dossier omitted required uncertainty limitations",
        });
});
var ghidraFunctionInstructionWindow = hopperValues_js_1.functionInstructionWindowSchema
    .extend({ procedure: GhidraInventoryValues_js_1.ghidraProcedureIdentitySchema })
    .strict();
var resultSchemas = {
    annotate_native_function: nativeFunctionAnnotations_js_1.nativeFunctionAnnotationsSchema.safeExtend({
        dossier: ghidraFunctionDossier,
    }),
    analyze_function: ghidraFunctionDossier,
    procedure_assembly: zod_1.z.string(),
    procedure_callees: zod_1.z.array(GhidraInventoryValues_js_1.ghidraCanonicalAddressSchema),
    procedure_callers: zod_1.z.array(GhidraInventoryValues_js_1.ghidraCanonicalAddressSchema),
    procedure_info: procedureInfo,
    procedure_pseudo_code: zod_1.z.string().nullable(),
    read_function_instructions: ghidraFunctionInstructionWindow,
    inspect_native_instruction: nativeInstruction_js_1.nativeInstructionSchema,
    inspect_native_data_type: nativeDataType_js_1.nativeDataTypeSchema,
    resolve_native_call_targets: nativeInstruction_js_1.nativeCallTargetsSchema,
    procedure_references: procedureReferences,
    xrefs: zod_1.z.array(GhidraInventoryValues_js_1.ghidraCanonicalAddressSchema),
};
var functionBoundaryObservationOperations = new Set([
    "analyze_function",
    "procedure_assembly",
    "procedure_callees",
    "procedure_callers",
    "procedure_info",
    "procedure_pseudo_code",
    "procedure_references",
    "read_function_instructions",
]);
var functionObservationEnvelope = zod_1.z.strictObject({
    value: zod_1.z.unknown(),
    limitations: zod_1.z.array(zod_1.z.string()),
    relationship_coverage: relationshipCoverage_js_1.relationshipCoverageSchema.exactOptional(),
    selection: zod_1.z
        .strictObject({
        file_offset: zod_1.z.number().int().min(0).max(Number.MAX_SAFE_INTEGER),
        mapped_address: GhidraInventoryValues_js_1.ghidraCanonicalAddressSchema,
        procedure_address: GhidraInventoryValues_js_1.ghidraCanonicalAddressSchema,
    })
        .exactOptional(),
});
/** Require exact, bounded Java-bridge function output before creating Evidence. */
var parseGhidraFunctionResult = function (operation, value) {
    var observation;
    if (functionBoundaryObservationOperations.has(operation)) {
        var envelope = functionObservationEnvelope.safeParse(value);
        if (!envelope.success ||
            (operation !== "analyze_function" &&
                operation !== "procedure_callers" &&
                operation !== "procedure_callees" &&
                envelope.data.relationship_coverage !== undefined) ||
            (operation !== "procedure_pseudo_code" &&
                envelope.data.selection !== undefined))
            return (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, "Ghidra bridge returned an invalid function observation envelope for this operation", envelope.success ? undefined : { cause: envelope.error }));
        observation = envelope.data;
    }
    else {
        observation = { value: value, limitations: [] };
    }
    var parsed = resultSchemas[operation].safeParse(observation.value);
    return parsed.success
        ? (0, result_js_1.ok)(__assign(__assign({ value: jsonValue_js_1.jsonValueSchema.parse(parsed.data), limitations: observation.limitations }, (observation.relationship_coverage === undefined
            ? {}
            : { relationshipCoverage: observation.relationship_coverage })), (observation.selection === undefined
            ? {}
            : {
                locations: [
                    {
                        kind: "file-offset",
                        offset: observation.selection.file_offset,
                    },
                    {
                        kind: "address",
                        address: observation.selection.mapped_address,
                    },
                    {
                        kind: "address",
                        address: observation.selection.procedure_address,
                    },
                ],
            })))
        : (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisOutputError(operation, "Ghidra bridge output did not match the function-analysis contract", { cause: parsed.error }));
};
exports.parseGhidraFunctionResult = parseGhidraFunctionResult;
var referenceAddresses = function (edge) { return __spreadArray(__spreadArray([
    edge.source_address,
    edge.target_address
], (edge.source_procedure === null ? [] : [edge.source_procedure.address]), true), (edge.target_procedure === null ? [] : [edge.target_procedure.address]), true); };
var referenceProcedures = function (edge) { return __spreadArray(__spreadArray([], (edge.source_procedure === null ? [] : [edge.source_procedure]), true), (edge.target_procedure === null ? [] : [edge.target_procedure]), true); };
