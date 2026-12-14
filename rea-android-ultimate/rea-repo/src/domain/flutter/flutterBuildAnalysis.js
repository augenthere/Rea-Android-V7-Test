"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.flutterResultSchemas = exports.flutterRequestSchema = exports.dartAotInspectionInputSchema = exports.flutterInputSchemas = void 0;
var zod_1 = require("zod");
var localPath_js_1 = require("../localPath.js");
var digests_js_1 = require("../digests.js");
/**
 * Caller intent for Flutter build identification. This family is pure
 * parsing: it reads an APK's `lib/<abi>/libapp.so` and `libflutter.so`
 * directly and runs no engine, tool, or device.
 */
exports.flutterInputSchemas = {
    identify_flutter_build: zod_1.z.strictObject({
        path: localPath_js_1.localPathStringSchema.describe("Local APK file to inspect"),
    }),
    inspect_dart_aot: zod_1.z.strictObject({
        path: localPath_js_1.localPathStringSchema.describe("Local APK file carrying a Flutter AOT payload"),
        abi: zod_1.z
            .string()
            .min(2)
            .max(16)
            .regex(/^[a-z0-9_\x2d]+$/u, "ABI name as it appears under lib/, e.g. arm64-v8a")
            .optional()
            .describe("ABI to inspect; defaults to arm64-v8a, x86_64, x86, armeabi-v7a, then remaining ABIs alphabetically"),
    }),
};
/** Retained delivery is selected independently of the provider's ABI request. */
exports.dartAotInspectionInputSchema = exports.flutterInputSchemas.inspect_dart_aot.extend({
    detail: zod_1.z.enum(["complete", "summary"]).optional(),
});
/** Validate operation and input together so their types remain correlated. */
exports.flutterRequestSchema = zod_1.z.discriminatedUnion("operation", [
    zod_1.z.strictObject({
        operation: zod_1.z.literal("identify_flutter_build"),
        input: exports.flutterInputSchemas.identify_flutter_build,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("inspect_dart_aot"),
        input: exports.flutterInputSchemas.inspect_dart_aot,
    }),
]);
/** One hardware ABI's Flutter payload inside the APK. */
exports.flutterResultSchemas = {
    identify_flutter_build: zod_1.z.strictObject({
        target: zod_1.z.strictObject({
            path: localPath_js_1.localPathStringSchema,
            bytes: zod_1.z.number().int().nonnegative(),
            sha256: digests_js_1.digestSchema,
        }),
        flutter_detected: zod_1.z.boolean(),
        abis: zod_1.z.array(zod_1.z.strictObject({
            abi: zod_1.z.string().min(1),
            libapp: zod_1.z.strictObject({
                present: zod_1.z.boolean(),
                bytes: zod_1.z.number().int().nonnegative().nullable(),
                sha256: digests_js_1.digestSchema.nullable(),
                /** Supported ELF header with table extents inside the library; table contents are not validated. */
                elf_header_valid: zod_1.z.boolean().nullable(),
                /** Number of Dart snapshot sections found (vm + isolate). */
                snapshot_hash_sources: zod_1.z.number().int().nonnegative(),
                /** Distinct hashes found; more than one means the sections disagree. */
                snapshot_hash_candidates: zod_1.z.array(zod_1.z.string().regex(/^[0-9a-f]{32}$/u)),
                /** The single hash when every snapshot section agrees. */
                snapshot_hash: zod_1.z
                    .string()
                    .regex(/^[0-9a-f]{32}$/u)
                    .nullable(),
            }),
            libflutter: zod_1.z.strictObject({
                present: zod_1.z.boolean(),
                bytes: zod_1.z.number().int().nonnegative().nullable(),
                sha256: digests_js_1.digestSchema.nullable(),
                build_id: zod_1.z
                    .string()
                    .regex(/^[0-9a-f]{8,128}$/u)
                    .nullable()
                    .describe("The single GNU build ID when ELF note coverage is complete and unambiguous"),
                build_id_candidates: zod_1.z
                    .array(zod_1.z.string().regex(/^[0-9a-f]{8,128}$/u))
                    .max(64)
                    .describe("Distinct GNU build IDs observed in ELF-owned note ranges; conflicting IDs remain explicit"),
                dart_version: zod_1.z
                    .string()
                    .nullable()
                    .describe("Labeled 'Dart VM version' string, when a build carries one"),
                toolchain_lines: zod_1.z.array(zod_1.z.string().min(1)),
                /** Dart labels omitted by grammar or single-version projection bounds. */
                dart_version_capped: zod_1.z.boolean(),
                /** Toolchain labels omitted by grammar or projection bounds. */
                toolchain_capped: zod_1.z.boolean(),
            }),
        })),
        coverage: zod_1.z.enum(["complete", "partial"]),
    }),
    inspect_dart_aot: zod_1.z.strictObject({
        target: zod_1.z.strictObject({
            path: localPath_js_1.localPathStringSchema,
            bytes: zod_1.z.number().int().nonnegative(),
            sha256: digests_js_1.digestSchema,
        }),
        abi: zod_1.z.string().min(1),
        libapp: zod_1.z.strictObject({
            coverage: zod_1.z
                .enum(["complete", "partial"])
                .describe("Coverage of ELF symbols, independent data headers, AOT kind, extents and agreeing hashes"),
            bytes: zod_1.z.number().int().nonnegative(),
            sha256: digests_js_1.digestSchema,
            snapshot_hash: zod_1.z
                .string()
                .regex(/^[0-9a-f]{32}$/u)
                .nullable(),
            /** Distinct hashes found; more than one means the sections disagree. */
            snapshot_hash_candidates: zod_1.z.array(zod_1.z.string().regex(/^[0-9a-f]{32}$/u)),
            /** Distinct exported data headers with a valid hash at the header's fixed offset. */
            snapshot_hash_sources: zod_1.z.number().int().nonnegative(),
            /** Snapshot symbols read from the dynamic symbol table. */
            sections: zod_1.z.array(zod_1.z.strictObject({
                name: zod_1.z.string().min(1),
                offset: zod_1.z.number().int().nonnegative(),
                size: zod_1.z.number().int().nonnegative(),
                magic_valid: zod_1.z.boolean(),
                kind: zod_1.z.number().int().nonnegative().nullable(),
                /** Raw declared snapshot length, excluding the four magic bytes. */
                header_length: zod_1.z.number().int().nonnegative().nullable(),
            })),
        }),
        string_pool: zod_1.z.strictObject({
            coverage: zod_1.z
                .enum(["complete", "partial"])
                .describe("Coverage of the bounded printable-run projection; independent of snapshot header validity"),
            /** Distinct package: source URIs, sorted, bounded. */
            package_uris: zod_1.z.array(zod_1.z.string().min(1)),
            package_uri_count_at_least: zod_1.z.number().int().nonnegative(),
            /** Distinct dart: SDK URIs, sorted, bounded. */
            dart_uris: zod_1.z.array(zod_1.z.string().min(1)),
            dart_uri_count_at_least: zod_1.z.number().int().nonnegative(),
            /** Identifier-like tokens, bounded; includes incidental matches. */
            class_like_tokens: zod_1.z.array(zod_1.z.string().min(1)),
            class_like_token_count_at_least: zod_1.z.number().int().nonnegative(),
            printable_run_count: zod_1.z.number().int().nonnegative(),
        }),
        coverage: zod_1.z.enum(["complete", "partial"]),
    }),
};
