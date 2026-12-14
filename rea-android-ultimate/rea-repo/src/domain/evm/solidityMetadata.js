"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.solidityMetadataSchema = exports.solidityMetadataScalarSchema = void 0;
var zod_1 = require("zod");
/** Scalar view of CBOR; uninterpreted containers remain in original bytecode. */
exports.solidityMetadataScalarSchema = zod_1.z.discriminatedUnion("kind", [
    zod_1.z.strictObject({ kind: zod_1.z.literal("text"), value: zod_1.z.string().max(65535) }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("integer"),
        value: zod_1.z
            .string()
            .max(21)
            .regex(/^-?(?:0|[1-9][0-9]*)$/),
    }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("bytes"),
        value: zod_1.z
            .string()
            .max(131070)
            .regex(/^(?:[a-f0-9]{2})*$/),
    }),
    zod_1.z.strictObject({ kind: zod_1.z.literal("boolean"), value: zod_1.z.boolean() }),
    zod_1.z.strictObject({ kind: zod_1.z.literal("null") }),
    zod_1.z.strictObject({
        kind: zod_1.z.literal("uninterpreted"),
        container: zod_1.z.enum(["array", "map"]),
    }),
]);
/** A trailer candidate, not authentication of Solidity origin or deployment. */
exports.solidityMetadataSchema = zod_1.z
    .strictObject({
    profile: zod_1.z.literal("terminal-cbor-scalars-v1"),
    status: zod_1.z.enum(["unavailable", "decoded", "partial", "not-decoded"]),
    bytecode_offset: zod_1.z.number().int().nonnegative().nullable(),
    cbor_bytes: zod_1.z.number().int().positive().max(65535).nullable(),
    entries: zod_1.z
        .array(zod_1.z.strictObject({
        key: exports.solidityMetadataScalarSchema,
        value: exports.solidityMetadataScalarSchema,
    }))
        .max(32767),
    compiler_version: zod_1.z
        .strictObject({
        representation: zod_1.z.enum(["release-bytes", "prerelease-text"]),
        value: zod_1.z.string().min(1).max(65535),
    })
        .nullable(),
    diagnostic: zod_1.z.string().max(512).nullable(),
})
    .superRefine(function (value, context) {
    var unavailable = value.status === "unavailable";
    if (unavailable
        ? value.bytecode_offset !== null || value.cbor_bytes !== null
        : value.bytecode_offset === null || value.cbor_bytes === null)
        context.addIssue({
            code: "custom",
            message: "Only unavailable metadata omits the candidate range.",
        });
    var unexamined = unavailable || value.status === "not-decoded";
    if (unexamined &&
        (value.entries.length !== 0 || value.compiler_version !== null))
        context.addIssue({
            code: "custom",
            message: "Unavailable interpretation cannot report decoded entries or compiler identity.",
        });
    var uninterpreted = value.entries.some(function (_a) {
        var key = _a.key, entryValue = _a.value;
        return key.kind === "uninterpreted" || entryValue.kind === "uninterpreted";
    });
    if ((value.status === "decoded" && uninterpreted) ||
        (value.status === "partial" && !uninterpreted))
        context.addIssue({
            code: "custom",
            message: "Scalar coverage must preserve uninterpreted containers.",
        });
});
