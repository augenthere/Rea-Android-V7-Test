"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.evmInterfaceSchema = exports.inspectEvmInterfaceInputSchema = void 0;
var zod_1 = require("zod");
var localPath_js_1 = require("../localPath.js");
var solidityMetadata_js_1 = require("./solidityMetadata.js");
var byteOffset = zod_1.z.number().int().nonnegative();
var sha256 = zod_1.z.string().regex(/^[a-f0-9]{64}$/);
/** Select the carrier representation explicitly; no RPC or deployed-contract lookup is implied. */
exports.inspectEvmInterfaceInputSchema = zod_1.z.strictObject({
    path: localPath_js_1.localPathStringSchema.describe("Absolute path to caller-selected local bytecode carrier"),
    encoding: zod_1.z
        .enum(["raw", "hex"])
        .describe("Raw bytes or UTF-8 hex with optional 0x prefix and outer ASCII whitespace"),
});
/** Recovered interface candidates are inferences, independently of observed byte identity. */
exports.evmInterfaceSchema = zod_1.z
    .strictObject({
    artifact: zod_1.z.strictObject({
        path: zod_1.z.string().min(1),
        sha256: sha256,
        bytes: byteOffset,
        encoding: zod_1.z.enum(["raw", "hex"]),
    }),
    bytecode: zod_1.z.strictObject({
        sha256: sha256,
        bytes: byteOffset,
        hex: zod_1.z.string().regex(/^(?:[0-9a-f]{2})*$/),
        digest_algorithm: zod_1.z.literal("sha256"),
        kind: zod_1.z.literal("unknown"),
        deployment_authenticity: zod_1.z.literal("unknown"),
        hardfork: zod_1.z.literal("unknown"),
        metadata: solidityMetadata_js_1.solidityMetadataSchema.nullable().default(null),
    }),
    evidence_kind: zod_1.z.literal("inferred"),
    functions: zod_1.z.array(zod_1.z.strictObject({
        selector: zod_1.z.string().regex(/^0x[0-9a-f]{8}$/),
        bytecode_offset: byteOffset,
        dispatch: zod_1.z.enum(["abi", "fallback"]),
        inferred_arguments: zod_1.z.string().nullable(),
        inferred_state_mutability: zod_1.z.string().nullable(),
    })),
    discovery_completeness: zod_1.z.literal("unknown"),
    runtime_execution: zod_1.z.literal("not-performed"),
    diagnostics: zod_1.z.strictObject({
        stdout: zod_1.z.string(),
        stderr: zod_1.z.string(),
        truncated: zod_1.z.boolean(),
    }),
    limitations: zod_1.z.array(zod_1.z.string()),
})
    .superRefine(function (value, context) {
    if (value.bytecode.hex.length !== value.bytecode.bytes * 2)
        context.addIssue({
            code: "custom",
            path: ["bytecode"],
            message: "Selected byte count does not match the bytecode hex representation.",
        });
    var metadata = value.bytecode.metadata;
    if (metadata !== null &&
        metadata.status !== "unavailable" &&
        (metadata.bytecode_offset === null ||
            metadata.cbor_bytes === null ||
            metadata.bytecode_offset + metadata.cbor_bytes + 2 !==
                value.bytecode.bytes ||
            metadata.cbor_bytes !==
                Number.parseInt(value.bytecode.hex.slice(-4), 16)))
        context.addIssue({
            code: "custom",
            path: ["bytecode", "metadata"],
            message: "Metadata range must match the terminal length suffix in selected bytecode.",
        });
    for (var _i = 0, _a = value.functions.entries(); _i < _a.length; _i++) {
        var _b = _a[_i], index = _b[0], fn = _b[1];
        if (fn.bytecode_offset >= value.bytecode.bytes)
            context.addIssue({
                code: "custom",
                path: ["functions", index, "bytecode_offset"],
                message: "Inferred body offset lies outside the selected bytecode.",
            });
    }
});
