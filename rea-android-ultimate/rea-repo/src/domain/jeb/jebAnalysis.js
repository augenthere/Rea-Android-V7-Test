"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jebResultSchemas = exports.jebRequestSchema = exports.jebInputSchemas = void 0;
var zod_1 = require("zod");
var localPath_js_1 = require("../localPath.js");
/**
 * Caller intent for JEB-backed inspection, independent of the engine build.
 *
 * JEB resolves paths on the host running the JEB client that serves MCP; REA
 * never launches the engine or opens the target itself.
 */
exports.jebInputSchemas = {
    inspect_jeb_client: zod_1.z.strictObject({}),
    open_jeb_project: zod_1.z.strictObject({
        path: localPath_js_1.localPathStringSchema.describe("Artifact file or existing .jdb2 project database, resolved by the running JEB client"),
    }),
    list_jeb_units: zod_1.z.strictObject({
        filter: zod_1.z
            .string()
            .optional()
            .describe("Wildcard filter matched against unit paths; '*' allowed"),
        parent_unit_path: zod_1.z
            .string()
            .min(1)
            .optional()
            .describe("Restrict results to descendants of this unit path"),
        index: zod_1.z
            .number()
            .int()
            .nonnegative()
            .default(0)
            .describe("Zero-based index of the first result to return"),
        count: zod_1.z
            .number()
            .int()
            .min(1)
            .max(100)
            .default(100)
            .describe("Maximum results to return; the engine protocol caps pages at 100"),
    }),
    decompile_jeb_item: zod_1.z.strictObject({
        unit_path: zod_1.z
            .string()
            .min(1)
            .optional()
            .describe("Target code unit; the engine's first code unit in the project when omitted"),
        item_address: zod_1.z
            .string()
            .min(1)
            .describe("Type or method address within the unit, as listed by the engine"),
        item_kind: zod_1.z.enum(["type", "method"]).describe("Kind of item to decompile"),
    }),
};
/** Validate operation and input together so their types remain correlated. */
exports.jebRequestSchema = zod_1.z.discriminatedUnion("operation", [
    zod_1.z.strictObject({
        operation: zod_1.z.literal("inspect_jeb_client"),
        input: exports.jebInputSchemas.inspect_jeb_client,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("open_jeb_project"),
        input: exports.jebInputSchemas.open_jeb_project,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("list_jeb_units"),
        input: exports.jebInputSchemas.list_jeb_units,
    }),
    zod_1.z.strictObject({
        operation: zod_1.z.literal("decompile_jeb_item"),
        input: exports.jebInputSchemas.decompile_jeb_item,
    }),
]);
var engine = zod_1.z.strictObject({
    name: zod_1.z.string().min(1),
    version: zod_1.z.string().nullable(),
    endpoint: zod_1.z.string().min(1),
    gui_client: zod_1.z.boolean().nullable(),
});
var unit = zod_1.z.strictObject({
    unit_path: zod_1.z.string(),
    unit_type: zod_1.z.string(),
});
/** Portable JEB observations with explicit identity and coverage limitations. */
exports.jebResultSchemas = {
    inspect_jeb_client: zod_1.z.strictObject({
        engine: engine,
        startup_ts: zod_1.z.number().int().nonnegative().nullable(),
        message: zod_1.z.string().nullable(),
    }),
    open_jeb_project: zod_1.z.strictObject({
        engine: engine,
        project_name: zod_1.z.string().nullable(),
        creation_datetime: zod_1.z.string().nullable(),
        input_files: zod_1.z.array(zod_1.z.strictObject({
            file_name: zod_1.z.string(),
            file_size: zod_1.z.number().int().nonnegative(),
            contents_sha256_hash: zod_1.z.string(),
        })),
        units: zod_1.z.array(unit),
    }),
    list_jeb_units: zod_1.z.strictObject({
        engine: engine,
        filter: zod_1.z.string().nullable(),
        parent_unit_path: zod_1.z.string().nullable(),
        index: zod_1.z.number().int().nonnegative(),
        count: zod_1.z.number().int().positive(),
        units: zod_1.z.array(unit),
        coverage: zod_1.z.enum(["complete", "partial"]),
    }),
    decompile_jeb_item: zod_1.z.strictObject({
        engine: engine,
        unit_path: zod_1.z.string().nullable(),
        item_address: zod_1.z.string(),
        item_kind: zod_1.z.enum(["type", "method"]),
        text: zod_1.z.string(),
    }),
};
