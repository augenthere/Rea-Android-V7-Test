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
exports.CUTTER_TOOL_CONTRACTS = exports.cutterDiscoverySchema = exports.cutterCommandResultSchema = exports.cutterSessionSchema = exports.cutterCommandInputSchema = exports.cutterListInputSchema = void 0;
var zod_1 = require("zod");
var jsonValue_js_1 = require("../domain/jsonValue.js");
var toolOutputSchemaPrimitives_js_1 = require("./toolOutputSchemaPrimitives.js");
var toolEffects_js_1 = require("./toolEffects.js");
/** List live Cutter plugin bridge sessions. */
exports.cutterListInputSchema = zod_1.z.strictObject({});
/** Execute a command in a selected live Cutter instance and observed document generation. */
exports.cutterCommandInputSchema = zod_1.z.strictObject({
    session_id: zod_1.z.string().uuid(),
    expected_generation: zod_1.z.number().int().nonnegative(),
    command: zod_1.z
        .string()
        .min(1)
        .refine(function (value) { return !/[\r\n]/u.test(value); }, "A single Rizin command line is required"),
    json: zod_1.z.boolean().default(false),
});
exports.cutterSessionSchema = zod_1.z.strictObject({
    session_id: zod_1.z.string().uuid(),
    pid: zod_1.z.number().int().positive(),
    document_generation: zod_1.z.number().int().nonnegative(),
    current_file: zod_1.z.string().nullable(),
    cutter_version: zod_1.z.string().nullable(),
    identity_status: zod_1.z.literal("partial"),
});
exports.cutterCommandResultSchema = zod_1.z.strictObject({
    command: zod_1.z.string(),
    output: jsonValue_js_1.jsonValueSchema.nullable(),
    execution_state: zod_1.z.enum(["not_started", "complete", "failed", "unknown"]),
    error: zod_1.z.string().nullable(),
    message: zod_1.z.string().nullable(),
    output_truncated: zod_1.z.boolean(),
    cutter_version: zod_1.z.string().nullable(),
    current_file: zod_1.z.string().nullable(),
    document_generation: zod_1.z.number().int().nonnegative(),
    identity_status: zod_1.z.literal("partial"),
});
exports.cutterDiscoverySchema = zod_1.z.strictObject({
    sessions: zod_1.z.array(exports.cutterSessionSchema),
    bridge_directory: zod_1.z.string(),
    discovery_status: zod_1.z.enum([
        "sessions_found",
        "no_live_bridge_found",
        "bridge_directory_unavailable",
        "bridge_directory_insecure",
        "bridge_directory_capacity_exceeded",
    ]),
    bridge_directory_security: zod_1.z.enum([
        "private_verified",
        "not_private",
        "unverified_platform_acl",
        "not_checked",
    ]),
});
/** Live Cutter discovery and arbitrary Rizin command contracts. */
exports.CUTTER_TOOL_CONTRACTS = [
    __assign(__assign({ name: "list_cutter_sessions" }, (0, toolEffects_js_1.toolContractMetadata)("list_cutter_sessions")), { kind: "native-provider", description: "List live REA bridge sessions hosted by upstream Cutter instances, including observed document identity and bridge-directory security status. Discovery admits at most 256 descriptor candidates (16 MiB at the descriptor byte limit), reads and probes at most eight concurrently, and reports bridge_directory_capacity_exceeded rather than claiming no sessions when that budget is exceeded.", inputSchema: exports.cutterListInputSchema, outputSchema: exports.cutterDiscoverySchema, examples: [{ title: "List open Cutter instances", input: {} }] }),
    __assign(__assign({ name: "cutter_command" }, (0, toolEffects_js_1.toolContractMetadata)("cutter_command")), { kind: "native-provider", description: "Run one arbitrary Rizin command in a selected live Cutter session. Commands may edit and persist analysis state or execute plugin-provided effects; completion uncertainty is returned as Evidence and must not be retried automatically. In a shared MCP server, this admitted command closes any active binary-analysis session; after its effects have settled, call open_binary before further analysis. Close an active Ghidra session explicitly first.", inputSchema: exports.cutterCommandInputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(exports.cutterCommandResultSchema), examples: [
            {
                title: "Inspect active binary metadata",
                input: {
                    session_id: "00000000-0000-4000-8000-000000000001",
                    expected_generation: 0,
                    command: "ij",
                    json: true,
                },
            },
        ] }),
];
