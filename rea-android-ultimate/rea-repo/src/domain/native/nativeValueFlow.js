"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.nativeValueFlowSchema = exports.nativePcodeEffectSchema = exports.nativePcodeDefUseSchema = exports.nativePcodeOperationSchema = exports.nativeVarnodeSchema = void 0;
var zod_1 = require("zod");
/** A decompiler p-code varnode location or literal value. */
exports.nativeVarnodeSchema = zod_1.z.strictObject({
    kind: zod_1.z.enum(["constant", "address", "register", "unique", "other"]),
    size_bytes: zod_1.z.number().int().nonnegative(),
    location: zod_1.z.string().nullable(),
    constant_hex: zod_1.z
        .string()
        .regex(/^[0-9a-f]+$/u)
        .nullable(),
});
/** One high-p-code operation recovered for a single function. */
exports.nativePcodeOperationSchema = zod_1.z.strictObject({
    id: zod_1.z.string().min(1),
    address: zod_1.z.string().min(1),
    sequence: zod_1.z.number().int().nonnegative(),
    opcode: zod_1.z.string().min(1),
    is_dead: zod_1.z.boolean(),
    block_membership: zod_1.z.enum(["member", "detached", "unavailable"]),
    inputs: zod_1.z.array(exports.nativeVarnodeSchema),
    output: exports.nativeVarnodeSchema.nullable(),
});
/** A def-use relation between operations in one recovered HighFunction. */
exports.nativePcodeDefUseSchema = zod_1.z.strictObject({
    definition: zod_1.z.string().min(1),
    use: zod_1.z.string().min(1),
    input_index: zod_1.z.number().int().nonnegative(),
});
/** Memory and branch operations as directly named by Ghidra p-code. */
exports.nativePcodeEffectSchema = zod_1.z.strictObject({
    operation: zod_1.z.string().min(1),
    kind: zod_1.z.enum([
        "memory_read",
        "memory_write",
        "conditional_branch",
        "indirect_branch",
        "direct_call",
        "indirect_call",
    ]),
    operand_input: zod_1.z.number().int().nonnegative().nullable(),
    value_input: zod_1.z.number().int().nonnegative().nullable(),
});
/** Bounded data-flow observations; STORE is not necessarily a persistent/global write. */
exports.nativeValueFlowSchema = zod_1.z.discriminatedUnion("available", [
    zod_1.z.strictObject({
        available: zod_1.z.literal(true),
        provenance: zod_1.z.literal("ghidra-high-pcode"),
        operations: zod_1.z.array(exports.nativePcodeOperationSchema),
        def_use: zod_1.z.array(exports.nativePcodeDefUseSchema),
        effects: zod_1.z.array(exports.nativePcodeEffectSchema),
        parameters: zod_1.z.array(zod_1.z.strictObject({
            ordinal: zod_1.z.number().int().nonnegative(),
            name: zod_1.z.string(),
            data_type: zod_1.z.string(),
        })),
        parameter_uses: zod_1.z.array(zod_1.z.strictObject({
            ordinal: zod_1.z.number().int().nonnegative(),
            use: zod_1.z.string(),
            input_index: zod_1.z.number().int().nonnegative(),
        })),
        truncated: zod_1.z.boolean(),
        omitted_operations_lower_bound: zod_1.z.number().int().nonnegative(),
        known_omitted_inputs: zod_1.z.number().int().nonnegative(),
        known_omitted_edges: zod_1.z.number().int().nonnegative(),
        limitations: zod_1.z.array(zod_1.z.string().min(1)),
    }),
    zod_1.z.strictObject({
        available: zod_1.z.literal(false),
        reason: zod_1.z.string().min(1),
        limitations: zod_1.z.array(zod_1.z.string().min(1)),
    }),
]);
