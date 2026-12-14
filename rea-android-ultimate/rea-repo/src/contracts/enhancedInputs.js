"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.enhancedInputSchemas = void 0;
var zod_1 = require("zod");
var nativeValueTrace_js_1 = require("../domain/native/nativeValueTrace.js");
var traceLiteralInputSchema = zod_1.z.strictObject({
    query: zod_1.z.string().min(1),
    case_sensitive: zod_1.z.boolean().default(false),
});
/** Input schemas shared by MCP registration and enhanced application dispatch. */
exports.enhancedInputSchemas = {
    trace_native_values: nativeValueTrace_js_1.nativeValueTraceInputSchema,
    inspect_native_dispatch_metadata: zod_1.z.strictObject({
        max_records: zod_1.z.number().int().min(1).max(20000).default(5000),
    }),
    get_objc_classes: zod_1.z.strictObject({ pattern: zod_1.z.string().default("") }),
    get_objc_protocols: zod_1.z.strictObject({}),
    batch_decompile: zod_1.z.strictObject({
        addresses: zod_1.z
            .array(zod_1.z.string().describe("A provider-normalized procedure address"))
            .default([]),
    }),
    get_call_graph: zod_1.z.strictObject({
        address: zod_1.z
            .string()
            .describe("A procedure symbol or address to resolve to its canonical entry"),
        direction: zod_1.z.enum(["forward", "backward"]).default("forward"),
    }),
    analyze_swift_types: zod_1.z.strictObject({
        category: zod_1.z
            .enum(["classes", "structs", "enums", "protocols", "extensions", "other"])
            .optional()
            .describe("Limit categorized results to one Swift category; unresolved category observations remain in unclassified."),
        pattern: zod_1.z
            .string()
            .optional()
            .describe("Case-sensitive literal filter applied to provider procedure names and their supporting Swift manglings."),
    }),
    find_xrefs_to_name: zod_1.z.strictObject({ name: zod_1.z.string() }),
    binary_overview: zod_1.z.strictObject({}),
    analyze_function: zod_1.z.strictObject({
        procedure: zod_1.z.string().describe("A procedure name or address"),
    }),
    inspect_native_api: zod_1.z.strictObject({
        procedure: zod_1.z.string().describe("A procedure name or address"),
    }),
    trace_feature: traceLiteralInputSchema,
    trace_call_path: zod_1.z.strictObject({
        start: zod_1.z.string().describe("A starting procedure symbol or address"),
        goal: zod_1.z
            .string()
            .describe("An optional destination procedure symbol or address")
            .optional(),
        direction: zod_1.z.enum(["forward", "backward"]).default("forward"),
    }),
    trace_native_ui_action: zod_1.z.strictObject({
        action: zod_1.z
            .string()
            .min(1)
            .describe("A unique compiled UI action selector, interface object ID, native symbol or exact function address"),
        max_depth: zod_1.z.number().int().min(0).max(32).default(8),
        max_nodes: zod_1.z.number().int().min(1).max(2000).default(250),
        max_edges: zod_1.z.number().int().min(1).max(5000).default(500),
    }),
};
