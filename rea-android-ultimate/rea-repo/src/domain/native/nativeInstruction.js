"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.nativeCallTargetsSchema = exports.nativeInstructionSchema = exports.nativeInstructionInputSchema = void 0;
var zod_1 = require("zod");
/** Exact code or data location within the active analysis program. */
exports.nativeInstructionInputSchema = zod_1.z.strictObject({
    address: zod_1.z.string().min(1),
    document: zod_1.z.string().optional(),
});
var reference = zod_1.z.strictObject({
    target_address: zod_1.z.string(),
    type: zod_1.z.string(),
    call: zod_1.z.boolean(),
    jump: zod_1.z.boolean(),
    indirect: zod_1.z.boolean(),
    computed: zod_1.z.boolean(),
    operand_index: zod_1.z.number().int(),
    source_address: zod_1.z.string().min(1).nullable().optional(),
    data: zod_1.z.boolean().nullable().optional(),
    read: zod_1.z.boolean().nullable().optional(),
    write: zod_1.z.boolean().nullable().optional(),
    primary: zod_1.z
        .boolean()
        .nullable()
        .optional()
        .describe("Provider primary-reference status, not proof of literal addressing or a runtime access. Null or omission means unavailable."),
    provenance: zod_1.z
        .string()
        .min(1)
        .nullable()
        .optional()
        .describe("Provider subsystem reporting this reference; null or omission means unavailable."),
    source: zod_1.z
        .string()
        .min(1)
        .nullable()
        .optional()
        .describe("Provider reference origin, such as analysis, default, imported or user_defined; null or omission means unavailable."),
});
/** Provider-decoded facts for one instruction; operand tokens preserve their native ordering. */
exports.nativeInstructionSchema = zod_1.z.strictObject({
    address: zod_1.z.string(),
    status: zod_1.z.enum([
        "decoded",
        "not-instruction-boundary",
        "data",
        "undecodable",
        "outside-memory",
    ]),
    procedure: zod_1.z.string().nullable(),
    architecture: zod_1.z.string(),
    mode: zod_1.z
        .string()
        .describe("Provider-reported mode label. Per-address decoder context, when available, is reported separately; a program-wide label does not establish runtime encoding mode."),
    decoder_context: zod_1.z
        .array(zod_1.z.strictObject({
        register: zod_1.z.string().min(1),
        value: zod_1.z.string().min(1).nullable(),
        source: zod_1.z.string().min(1),
    }))
        .optional()
        .describe("Observed per-address decoder context. Null means no value was available; omission means the provider or older capture does not expose this facet. The separate mode field retains the program language variant."),
    bytes: zod_1.z.string().nullable(),
    length: zod_1.z.number().int().positive().nullable(),
    mnemonic: zod_1.z.string().nullable(),
    raw_disassembly: zod_1.z.string().nullable(),
    operands: zod_1.z.array(zod_1.z.strictObject({
        index: zod_1.z.number().int().nonnegative(),
        raw: zod_1.z.string(),
        provider_type: zod_1.z.number().int(),
        components: zod_1.z.array(zod_1.z.strictObject({
            kind: zod_1.z.enum(["register", "immediate", "address", "unknown"]),
            text: zod_1.z.string(),
            value: zod_1.z.string().nullable(),
            bit_width: zod_1.z.number().int().nonnegative().nullable(),
        })),
        memory_addressing: zod_1.z.literal("unavailable"),
    })),
    flow: zod_1.z.strictObject({
        kind: zod_1.z.enum([
            "call",
            "jump",
            "return",
            "fallthrough",
            "terminal",
            "unavailable",
        ]),
        conditional: zod_1.z.boolean(),
        computed: zod_1.z.boolean(),
        direct_destinations: zod_1.z.array(zod_1.z.string()),
        classification_evidence: zod_1.z
            .array(zod_1.z.strictObject({
            source: zod_1.z.string().min(1),
            value: zod_1.z.string().min(1),
        }))
            .optional()
            .describe("Observed provider facts used to classify flow; older captures or other providers may omit them."),
    }),
    references: zod_1.z.array(reference),
    incoming_references: zod_1.z
        .array(reference)
        .nullable()
        .optional()
        .describe("Static references to this exact code or data address, excluding synthetic entry-point references. An empty array means the provider examined the address and found none; null or omission means unavailable. Analyzer references do not prove literal addressing or runtime access."),
    limitations: zod_1.z.array(zod_1.z.string()),
});
/** Static target resolution preserves provider references as evidence, never runtime certainty. */
exports.nativeCallTargetsSchema = zod_1.z.strictObject({
    call_site: zod_1.z.string(),
    procedure: zod_1.z.string().nullable(),
    status: zod_1.z.enum([
        "direct",
        "resolved-indirect",
        "ambiguous",
        "unresolved",
        "not-call",
        "unavailable",
    ]),
    mechanism: zod_1.z.enum(["direct", "computed", "indirect", "unavailable"]),
    targets: zod_1.z.array(zod_1.z.strictObject({
        address: zod_1.z.string(),
        procedure: zod_1.z.string().nullable(),
        status: zod_1.z.enum(["direct", "resolved-indirect", "candidate"]),
        basis: zod_1.z.literal("provider-reference"),
        references: zod_1.z.array(reference),
    })),
    limitations: zod_1.z.array(zod_1.z.string()),
});
