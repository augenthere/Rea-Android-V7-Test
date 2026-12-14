"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.projectEvmoleInterface = exports.evmoleInterfaceReplySchema = void 0;
var zod_1 = require("zod");
var offset = zod_1.z.number().int().nonnegative();
var reportedMetadata = zod_1.z.strictObject({
    bytecodeOffset: offset,
    cborLength: offset,
    entries: zod_1.z.array(zod_1.z.strictObject({
        key: zod_1.z.string(),
        value: zod_1.z.discriminatedUnion("type", [
            zod_1.z.strictObject({ type: zod_1.z.literal("string"), value: zod_1.z.string() }),
            zod_1.z.strictObject({
                type: zod_1.z.literal("integer"),
                // Reported integers can exceed the safe range; fractions still violate the tag.
                value: zod_1.z.number().refine(Number.isInteger, "Expected an integer"),
            }),
            zod_1.z.strictObject({ type: zod_1.z.literal("bytes"), value: zod_1.z.string() }),
            zod_1.z.strictObject({ type: zod_1.z.literal("bool"), value: zod_1.z.boolean() }),
            zod_1.z.strictObject({ type: zod_1.z.literal("undecoded"), value: zod_1.z.string() }),
        ]),
    })),
});
/** Parse the exact producer representation before assigning portable field names. */
exports.evmoleInterfaceReplySchema = zod_1.z.strictObject({
    // The unchanged JS binding exposes disabled facets as own undefined keys.
    // Their JSON transport representation is absence; actual facet values are
    // outside this interface-only profile and must still fail validation.
    storage: zod_1.z.undefined().optional(),
    transientStorage: zod_1.z.undefined().optional(),
    disassembled: zod_1.z.undefined().optional(),
    basicBlocks: zod_1.z.undefined().optional(),
    controlFlowGraph: zod_1.z.undefined().optional(),
    // Upstream also extracts metadata when selectors are requested, regardless
    // of its metadata flag. Retain its reported values without precision claims.
    metadata: reportedMetadata.optional(),
    functions: zod_1.z
        .array(zod_1.z.strictObject({
        selector: zod_1.z.string().regex(/^[a-f0-9]{8}$/),
        bytecodeOffset: offset,
        dispatch: zod_1.z.enum(["abi", "fallback"]),
        arguments: zod_1.z.string().optional(),
        stateMutability: zod_1.z.string().optional(),
    }))
        .optional(),
});
/** Preserve inference strings and unknown absence; selectors use the conventional 0x display prefix. */
var projectEvmoleInterface = function (raw) {
    var _a;
    var producer = exports.evmoleInterfaceReplySchema.parse(raw);
    return {
        raw: producer,
        functions: ((_a = producer.functions) !== null && _a !== void 0 ? _a : []).map(function (fn) {
            var _a, _b;
            return ({
                selector: "0x".concat(fn.selector),
                bytecode_offset: fn.bytecodeOffset,
                dispatch: fn.dispatch,
                inferred_arguments: (_a = fn.arguments) !== null && _a !== void 0 ? _a : null,
                inferred_state_mutability: (_b = fn.stateMutability) !== null && _b !== void 0 ? _b : null,
            });
        }),
    };
};
exports.projectEvmoleInterface = projectEvmoleInterface;
