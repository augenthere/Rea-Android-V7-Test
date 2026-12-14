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
Object.defineProperty(exports, "__esModule", { value: true });
exports.androidResultSchemas = exports.dexDescriptorSchema = exports.androidRequestSchema = exports.androidPackageInspectionInputSchema = exports.androidInputSchemas = void 0;
var zod_1 = require("zod");
var localPath_js_1 = require("../localPath.js");
var target = {
    path: localPath_js_1.localPathStringSchema.describe("Local APK path; the target is never executed"),
};
var classTarget = __assign(__assign({}, target), { class_name: zod_1.z.string().min(1).describe("Exact fully qualified class name") });
/** Caller intent for static Android inspection, independent of its engine. */
exports.androidInputSchemas = {
    inspect_android_package: zod_1.z.strictObject(target),
    search_android_classes: zod_1.z.strictObject(__assign(__assign({}, target), { query: zod_1.z
            .string()
            .describe("Case-sensitive class-name substring; empty lists all classes") })),
    inspect_android_class: zod_1.z.strictObject(classTarget),
    inspect_android_method: zod_1.z.strictObject(__assign(__assign({}, classTarget), { method_name: zod_1.z.string().min(1), overload_index: zod_1.z
            .number()
            .int()
            .nonnegative()
            .optional()
            .describe("Explicit index among same-name methods; required when ambiguous") })),
    trace_android_references: zod_1.z.strictObject(__assign(__assign({}, classTarget), { method_name: zod_1.z
            .string()
            .min(1)
            .optional()
            .describe("Omit for class references; select ambiguous methods with overload_index"), overload_index: zod_1.z
            .number()
            .int()
            .nonnegative()
            .optional()
            .describe("Index among same-name methods from inspect_android_class; requires method_name") })),
};
/** Optional retained delivery is separate from the engine's APK request. */
exports.androidPackageInspectionInputSchema = exports.androidInputSchemas.inspect_android_package.extend({
    detail: zod_1.z.enum(["complete", "summary"]).optional(),
});
/** Validate operation and input together so their types remain correlated. */
exports.androidRequestSchema = zod_1.z.discriminatedUnion("operation", [
    zod_1.z.strictObject({
        operation: zod_1.z.literal("inspect_android_package"),
        input: exports.androidInputSchemas.inspect_android_package,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("search_android_classes"),
        input: exports.androidInputSchemas.search_android_classes,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("inspect_android_class"),
        input: exports.androidInputSchemas.inspect_android_class,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("inspect_android_method"),
        input: exports.androidInputSchemas.inspect_android_method,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("trace_android_references"),
        input: exports.androidInputSchemas.trace_android_references,
    }),
]);
var textCoverage = zod_1.z.strictObject({
    status: zod_1.z.enum(["complete", "partial"]),
    text: zod_1.z.string(),
    reported_total_bytes: zod_1.z.number().int().nonnegative().nullable(),
});
/** A DEX prototype; hex parentheses also keep the advertised class valid in v mode. */
exports.dexDescriptorSchema = zod_1.z
    .string()
    .regex(/^\((?:\[*(?:[ZBSCIJFD]|L[^;\x28\x29]+;))*\)(?:V|\[*(?:[ZBSCIJFD]|L[^;\x28\x29]+;))$/u);
var method = zod_1.z.strictObject({
    name: zod_1.z.string(),
    reported_signature: zod_1.z.string(),
    overload_index: zod_1.z.number().int().nonnegative(),
    is_constructor: zod_1.z.boolean(),
    dex_descriptor: exports.dexDescriptorSchema,
});
var engine = zod_1.z.strictObject({
    name: zod_1.z.string().min(1),
    version: zod_1.z.string().nullable(),
    artifact_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    source_revision: zod_1.z.string().nullable(),
    worker_count: zod_1.z.number().int().positive(),
    heap_limit_mib: zod_1.z.number().int().positive().nullable(),
});
var common = { engine: engine };
/** Portable observations with explicit decompiler and identity limitations. */
exports.androidResultSchemas = {
    inspect_android_package: zod_1.z.strictObject(__assign(__assign({}, common), { package_name: zod_1.z.string().nullable(), version_name: zod_1.z.string().nullable(), version_code: zod_1.z.string().nullable(), min_sdk: zod_1.z.string().nullable(), target_sdk: zod_1.z.string().nullable(), permissions: zod_1.z.array(zod_1.z.string()), manifest: textCoverage, class_count: zod_1.z.number().int().nonnegative(), resource_count: zod_1.z.number().int().nonnegative(), signature_verification: zod_1.z.literal("not_performed") })),
    search_android_classes: zod_1.z.strictObject(__assign(__assign({}, common), { query: zod_1.z.string(), total_classes: zod_1.z.number().int().nonnegative(), matches: zod_1.z.array(zod_1.z.string()), duplicate_names: zod_1.z.array(zod_1.z.strictObject({
            name: zod_1.z.string(),
            occurrences: zod_1.z.number().int().min(2),
        })), coverage: zod_1.z.literal("complete") })),
    inspect_android_class: zod_1.z.strictObject(__assign(__assign({}, common), { class_name: zod_1.z.string(), methods: zod_1.z.array(method), fields: zod_1.z.array(zod_1.z.strictObject({ name: zod_1.z.string(), reported_type: zod_1.z.string() })), inner_classes: zod_1.z.array(zod_1.z.string()) })),
    inspect_android_method: zod_1.z.strictObject(__assign(__assign({}, common), { class_name: zod_1.z.string(), method: method, overload_count: zod_1.z.number().int().positive(), representation: zod_1.z.enum(["java", "smali"]), body_status: zod_1.z.enum(["available", "not_available"]), fell_back: zod_1.z.boolean(), markers: zod_1.z.array(zod_1.z.string()), source: textCoverage })),
    trace_android_references: zod_1.z.strictObject(__assign(__assign({}, common), { class_name: zod_1.z.string(), method_name: zod_1.z.string().nullable(), overload_index: zod_1.z.number().int().nonnegative().nullable(), reported_signature: zod_1.z.string().nullable(), dex_descriptor: exports.dexDescriptorSchema.nullable(), total: zod_1.z.number().int().nonnegative(), references: zod_1.z.array(zod_1.z.strictObject({
            kind: zod_1.z.string(),
            name: zod_1.z.string(),
            reported_full_name: zod_1.z.string(),
            containing_class: zod_1.z.string(),
            top_class: zod_1.z.string(),
            source_line: zod_1.z.null(),
            dex_offset: zod_1.z.null(),
            /** false means transport-bounded instruction evidence; null is unknown. */
            direct_invokes_exhaustive: zod_1.z.boolean().nullable(),
            /** Raw direct invoke instructions inside this using node, when available. */
            direct_invokes: zod_1.z
                .array(zod_1.z.strictObject({
                dex_entry: zod_1.z.string().min(1),
                source_raw_method_id: zod_1.z.string().min(1),
                dex_code_unit_offset: zod_1.z.number().int().nonnegative(),
                dex_method_index: zod_1.z.number().int().nonnegative(),
                opcode: zod_1.z.string().regex(/^INVOKE_/u),
            }))
                .nullable(),
        })), coverage: zod_1.z.literal("complete"), reference_unit: zod_1.z.literal("using_node") })),
};
