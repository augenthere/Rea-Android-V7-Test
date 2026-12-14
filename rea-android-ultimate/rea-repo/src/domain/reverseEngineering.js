"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rizinInputSchema = exports.objdumpInputSchema = void 0;
var zod_1 = require("zod");
var objdumpArtifactInputSchema = zod_1.z
    .object({
    path: zod_1.z.string().min(1),
    operation: zod_1.z.enum([
        "file_headers",
        "section_headers",
        "symbols",
        "relocations",
        "dwarf",
        "disassemble",
        "disassemble_all",
    ]),
    follow_debug_links: zod_1.z.boolean().default(false),
})
    .strict();
/** Caller-selected artifact facet or pathless provider capability query. */
exports.objdumpInputSchema = zod_1.z.discriminatedUnion("operation", [
    objdumpArtifactInputSchema,
    zod_1.z.strictObject({ operation: zod_1.z.literal("architectures") }),
]);
/** Caller-selected Rizin command against one local artifact. */
exports.rizinInputSchema = zod_1.z
    .object({
    path: zod_1.z.string().min(1),
    command: zod_1.z
        .string()
        .min(1)
        .refine(function (value) { return !/[\r\n\u0000]/u.test(value); }, "A single command line is required"),
})
    .strict();
