"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireAddressArray = exports.requireFunctionDossierOracle = exports.requireFunctionDossier = exports.requirePseudocode = exports.firstProcedureAddress = void 0;
var zod_1 = require("zod");
var addressSchema = zod_1.z.string().regex(/^0x[0-9a-f]+$/iu);
var identitySchema = zod_1.z.object({ address: addressSchema, name: zod_1.z.string() });
/** Extract one real procedure address from the complete inline inventory. */
var firstProcedureAddress = function (input) {
    var first = zod_1.z
        .array(zod_1.z.object({ address: addressSchema }))
        .min(1)
        .parse(input)[0];
    if (first === undefined)
        throw new TypeError("Procedure inventory was empty");
    return first.address;
};
exports.firstProcedureAddress = firstProcedureAddress;
/** Reject empty and success-shaped embedded decompilation failures. */
var requirePseudocode = function (input, operation) {
    if (typeof input !== "string" || input.trim().length === 0)
        throw new TypeError("".concat(operation, " returned empty pseudocode"));
    if (input === "No output" || input.startsWith("Error:"))
        throw new TypeError("".concat(operation, " returned an embedded failure: ").concat(input));
    return input;
};
exports.requirePseudocode = requirePseudocode;
/** Validate a complete Hopper function dossier semantically. */
var requireFunctionDossier = function (input, expectedAddress) {
    var value = objectValue(input, "analyze_function returned no function dossier");
    var procedure = identitySchema.parse(value.procedure);
    if (procedure.address !== expectedAddress)
        throw new TypeError("analyze_function returned the wrong procedure");
    if (procedure.name.trim().length === 0)
        throw new TypeError("analyze_function omitted the procedure name");
    (0, exports.requirePseudocode)(value.pseudocode, "analyze_function");
    for (var _i = 0, COLLECTION_FIELDS_1 = COLLECTION_FIELDS; _i < COLLECTION_FIELDS_1.length; _i++) {
        var field = COLLECTION_FIELDS_1[_i];
        list(value, field);
    }
    for (var _a = 0, _b = ["callers", "callees"]; _a < _b.length; _a++) {
        var field = _b[_a];
        zod_1.z.array(identitySchema).parse(list(value, field));
    }
    validateBlocks(list(value, "basic_blocks"));
    return value;
};
exports.requireFunctionDossier = requireFunctionDossier;
/** Reject a structurally valid dossier that omits fixture-proven semantics. */
var requireFunctionDossierOracle = function (input, oracle) {
    var value = (0, exports.requireFunctionDossier)(input, oracle.procedure_address);
    if (oracle.callee_address !== undefined) {
        var callees = zod_1.z.array(identitySchema).parse(list(value, "callees"));
        if (!callees.some(function (_a) {
            var address = _a.address;
            return address === oracle.callee_address;
        }))
            throw new TypeError("analyze_function omitted the expected fixture callee");
        var references = zod_1.z
            .array(zod_1.z.object({
            source_address: addressSchema,
            target_address: addressSchema,
        }))
            .parse(list(value, "outgoing_references"));
        if (!references.some(function (_a) {
            var target_address = _a.target_address;
            return target_address === oracle.callee_address;
        }))
            throw new TypeError("analyze_function omitted the expected fixture reference");
    }
    if (oracle.caller_address !== undefined) {
        var callers = zod_1.z.array(identitySchema).parse(list(value, "callers"));
        if (!callers.some(function (_a) {
            var address = _a.address;
            return address === oracle.caller_address;
        }))
            throw new TypeError("analyze_function omitted the expected fixture caller");
    }
    if (oracle.referenced_string !== undefined)
        requireReferencedValue(value, "referenced_strings", oracle.referenced_string, function (candidate) { return candidate; });
    if (oracle.referenced_name !== undefined)
        requireReferencedValue(value, "referenced_names", oracle.referenced_name, function (candidate) { return candidate.replace(/^_+/u, ""); });
    if (oracle.comment !== undefined) {
        var comments = zod_1.z
            .array(zod_1.z.object({
            address: addressSchema,
            kind: zod_1.z.enum(["comment", "inline"]),
            text: zod_1.z.string(),
        }))
            .parse(list(value, "comments"));
        if (!comments.some(function (_a) {
            var address = _a.address, kind = _a.kind, text = _a.text;
            return address === oracle.procedure_address &&
                kind === "comment" &&
                text === oracle.comment;
        }))
            throw new TypeError("analyze_function omitted the verifier comment");
    }
    if (oracle.require_assembly === true && list(value, "assembly").length === 0)
        throw new TypeError("analyze_function omitted fixture assembly");
    if (oracle.require_cfg_successor) {
        var blocks = zod_1.z
            .array(zod_1.z.object({ successors: zod_1.z.array(addressSchema) }))
            .parse(list(value, "basic_blocks"));
        if (!blocks.some(function (_a) {
            var successors = _a.successors;
            return successors.length > 0;
        }))
            throw new TypeError("analyze_function omitted a real CFG successor");
    }
    return value;
};
exports.requireFunctionDossierOracle = requireFunctionDossierOracle;
var referencedValueSchema = zod_1.z.object({
    address: addressSchema,
    value: zod_1.z.string(),
    source_address: addressSchema,
});
var referenceEdgeSchema = zod_1.z.object({
    source_address: addressSchema,
    target_address: addressSchema,
});
var requireReferencedValue = function (dossier, field, expected, normalize) {
    var values = zod_1.z.array(referencedValueSchema).parse(list(dossier, field));
    var references = zod_1.z
        .array(referenceEdgeSchema)
        .parse(list(dossier, "outgoing_references"));
    var found = values.some(function (_a) {
        var address = _a.address, value = _a.value, sourceAddress = _a.source_address;
        return normalize(value) === expected &&
            references.some(function (_a) {
                var source_address = _a.source_address, target_address = _a.target_address;
                return source_address === sourceAddress && target_address === address;
            });
    });
    if (!found)
        throw new TypeError("analyze_function omitted the expected fixture ".concat(field === "referenced_strings" ? "string" : "name"));
};
/** Require every relationship to be an actual hexadecimal address. */
var requireAddressArray = function (input, operation) {
    var parsed = zod_1.z.array(addressSchema).parse(input);
    if (parsed.some(function (address) { return address.length === 0; }))
        throw new TypeError("".concat(operation, " returned an invalid address list"));
    return parsed;
};
exports.requireAddressArray = requireAddressArray;
var COLLECTION_FIELDS = [
    "assembly",
    "comments",
    "callers",
    "callees",
    "incoming_references",
    "outgoing_references",
    "referenced_strings",
    "referenced_names",
    "basic_blocks",
];
var list = function (value, field) {
    return zod_1.z.array(zod_1.z.unknown()).parse(value[field]);
};
var validateBlocks = function (items) {
    for (var _i = 0, items_1 = items; _i < items_1.length; _i++) {
        var block = items_1[_i];
        if (!Array.isArray(objectValue(block, "Invalid basic block").successors))
            throw new TypeError("analyze_function omitted CFG successor evidence");
    }
};
var objectValue = function (input, message) {
    var parsed = zod_1.z.record(zod_1.z.string(), zod_1.z.unknown()).safeParse(input);
    if (!parsed.success)
        throw new TypeError(message);
    return parsed.data;
};
