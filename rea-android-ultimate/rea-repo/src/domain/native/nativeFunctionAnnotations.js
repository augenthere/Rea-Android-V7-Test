"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.nativeFunctionAnnotationsSchema = exports.nativeFunctionAnnotationsInputSchema = void 0;
var zod_1 = require("zod");
var hopperValues_js_1 = require("../hopperValues.js");
/** One explicit function's analyst-authored metadata changes. */
exports.nativeFunctionAnnotationsInputSchema = zod_1.z
    .strictObject({
    procedure: zod_1.z.string().min(1),
    name: zod_1.z.string().min(1).optional(),
    comment: zod_1.z
        .string()
        .optional()
        .describe("Regular entry comment; empty text clears it"),
    inline_comment: zod_1.z
        .string()
        .optional()
        .describe("Inline entry comment; empty text clears it"),
})
    .refine(function (value) {
    return value.name !== undefined ||
        value.comment !== undefined ||
        value.inline_comment !== undefined;
}, "Supply at least one annotation change");
/** Readback and refreshed analysis after one atomic metadata edit. */
exports.nativeFunctionAnnotationsSchema = zod_1.z
    .strictObject({
    annotations: zod_1.z.strictObject({
        address: zod_1.z.string().min(1),
        name: zod_1.z.string().min(1),
        comment: zod_1.z.string().nullable(),
        inline_comment: zod_1.z.string().nullable(),
    }),
    dossier: hopperValues_js_1.functionDossierSchema,
    effects: zod_1.z.strictObject({
        scope: zod_1.z.literal("session-analysis-database"),
        source_bytes_modified: zod_1.z.literal(false),
        persists_after_close: zod_1.z.literal(false),
    }),
})
    .superRefine(function (value, context) {
    if (value.annotations.address !== value.dossier.procedure.address ||
        value.annotations.name !== value.dossier.procedure.name)
        context.addIssue({
            code: "custom",
            message: "Annotation readback disagrees with refreshed function identity",
        });
});
