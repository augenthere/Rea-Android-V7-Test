"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.wasmInterfaceEntryRepresentationBytes = exports.WASM_INTERFACE_REPRESENTATION_BYTES = exports.wasmInterfaceSchema = void 0;
var zod_1 = require("zod");
var kind = zod_1.z.enum(["func", "table", "memory", "global", "tag", "unknown"]);
var valueType = zod_1.z.enum([
    "i32",
    "i64",
    "f32",
    "f64",
    "v128",
    "funcref",
    "externref",
]);
var limit = zod_1.z.string().regex(/^(?:0|[1-9][0-9]*)$/u);
var signature = zod_1.z.discriminatedUnion("kind", [
    zod_1.z.object({
        kind: zod_1.z.literal("func"),
        params: zod_1.z.array(valueType),
        results: zod_1.z.array(valueType),
    }),
    zod_1.z.object({
        kind: zod_1.z.literal("tag"),
        params: zod_1.z.array(valueType),
        results: zod_1.z.array(valueType),
    }),
    zod_1.z.object({
        kind: zod_1.z.literal("table"),
        element: zod_1.z.enum(["funcref", "externref"]),
        address_type: zod_1.z.enum(["i32", "i64"]),
        minimum: limit,
        maximum: limit.nullable(),
        shared: zod_1.z.boolean(),
    }),
    zod_1.z.object({
        kind: zod_1.z.literal("memory"),
        page_size: limit,
        address_type: zod_1.z.enum(["i32", "i64"]),
        minimum: limit,
        maximum: limit.nullable(),
        shared: zod_1.z.boolean(),
    }),
    zod_1.z.object({
        kind: zod_1.z.literal("global"),
        value_type: valueType,
        mutable: zod_1.z.boolean(),
    }),
]);
/** Typed observations decoded once at the WABT producer boundary. */
exports.wasmInterfaceSchema = zod_1.z.object({
    state: zod_1.z.enum(["complete", "partial"]),
    entries: zod_1.z.array(zod_1.z
        .object({
        direction: zod_1.z.enum(["import", "export"]),
        module: zod_1.z.string().nullable(),
        name: zod_1.z.string(),
        kind: kind,
        index: zod_1.z.number().int().nonnegative().max(4294967295).nullable(),
        signature: signature.nullable(),
        wat_form: zod_1.z.string(),
        issue: zod_1.z.string().nullable(),
    })
        .superRefine(function (entry, context) {
        if ((entry.direction === "export" && entry.module !== null) ||
            (entry.direction === "import" && entry.module === null))
            context.addIssue({
                code: "custom",
                message: "Interface direction does not match module-name presence",
            });
        if (entry.signature !== null && entry.signature.kind !== entry.kind)
            context.addIssue({
                code: "custom",
                message: "Interface kind does not match its typed signature",
            });
    })),
    issues: zod_1.z.array(zod_1.z.string()),
});
/** Bound eager typed output and repeated signature expansion independently of WAT bytes. */
exports.WASM_INTERFACE_REPRESENTATION_BYTES = 32 * 1024 * 1024;
/** Conservative JSON/retention charge; shared arrays still expand at every occurrence. */
var wasmInterfaceEntryRepresentationBytes = function (entry) {
    var bytes = 1024 +
        [entry.module, entry.name, entry.wat_form, entry.issue].reduce(function (sum, value) { var _a; return sum + ((_a = value === null || value === void 0 ? void 0 : value.length) !== null && _a !== void 0 ? _a : 0) * 6; }, 0);
    var signature = entry.signature;
    if ((signature === null || signature === void 0 ? void 0 : signature.kind) === "func" || (signature === null || signature === void 0 ? void 0 : signature.kind) === "tag")
        bytes += (signature.params.length + signature.results.length) * 16;
    else if (signature !== null)
        for (var _i = 0, _a = Object.values(signature); _i < _a.length; _i++) {
            var value = _a[_i];
            if (typeof value === "string")
                bytes += value.length * 6;
        }
    return bytes;
};
exports.wasmInterfaceEntryRepresentationBytes = wasmInterfaceEntryRepresentationBytes;
