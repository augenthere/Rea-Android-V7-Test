"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.nativeValueTraceSchema = exports.nativeValueTraceInputSchema = void 0;
var zod_1 = require("zod");
var nativeValueFlow_js_1 = require("./nativeValueFlow.js");
/** Work and output budgets for a static procedure-seeded dependency graph. */
exports.nativeValueTraceInputSchema = zod_1.z.strictObject({
    procedure: zod_1.z.string().min(1),
    max_depth: zod_1.z.number().int().min(0).max(16).default(3),
    max_functions: zod_1.z.number().int().min(1).max(64).default(16),
    max_call_sites: zod_1.z.number().int().min(1).max(4096).default(256),
    max_nodes: zod_1.z.number().int().min(1).max(20000).default(5000),
    max_edges: zod_1.z.number().int().min(1).max(40000).default(10000),
    offset: zod_1.z.number().int().min(0).default(0),
    limit: zod_1.z.number().int().min(1).max(5000).default(1000),
});
/** Def-use observations and call relationships retain separate authority. */
exports.nativeValueTraceSchema = zod_1.z.strictObject({
    seed: zod_1.z.string(),
    target_sha256: zod_1.z.string(),
    nodes: zod_1.z.array(zod_1.z.strictObject({
        id: zod_1.z.string(),
        procedure: zod_1.z.string(),
        evidence_id: zod_1.z.string(),
        kind: zod_1.z.enum(["operation", "parameter"]),
        operation: nativeValueFlow_js_1.nativePcodeOperationSchema.nullable(),
        parameter: zod_1.z
            .strictObject({
            ordinal: zod_1.z.number().int().nonnegative(),
            name: zod_1.z.string(),
            data_type: zod_1.z.string(),
        })
            .nullable(),
    })),
    edges: zod_1.z.array(zod_1.z.strictObject({
        source: zod_1.z.string(),
        target: zod_1.z.string(),
        input_index: zod_1.z.number().int().nonnegative().nullable(),
        kind: zod_1.z.enum([
            "def-use",
            "call",
            "parameter-use",
            "argument-binding",
            "return-binding",
        ]),
        status: zod_1.z.enum(["derived", "direct", "resolved-indirect", "candidate"]),
        evidence_id: zod_1.z.string(),
    })),
    procedures: zod_1.z.array(zod_1.z.strictObject({
        address: zod_1.z.string(),
        depth: zod_1.z.number().int().nonnegative(),
        evidence_id: zod_1.z.string(),
        provider: zod_1.z.string(),
        analysis_profile_digest: zod_1.z.string().nullable(),
    })),
    unknowns: zod_1.z.array(zod_1.z.strictObject({
        procedure: zod_1.z.string(),
        address: zod_1.z.string().nullable(),
        reason: zod_1.z.string(),
    })),
    total_nodes: zod_1.z.number().int().nonnegative(),
    total_edges: zod_1.z.number().int().nonnegative(),
    decompilations: zod_1.z.number().int().nonnegative(),
    next_offset: zod_1.z.number().int().nonnegative().nullable(),
    truncated: zod_1.z.boolean(),
    limitations: zod_1.z.array(zod_1.z.string()),
});
