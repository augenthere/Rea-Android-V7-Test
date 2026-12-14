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
exports.REVERSE_ENGINEERING_TOOL_CONTRACTS = void 0;
var zod_1 = require("zod");
var reverseEngineering_js_1 = require("../domain/reverseEngineering.js");
var toolOutputSchemaPrimitives_js_1 = require("./toolOutputSchemaPrimitives.js");
var toolEffects_js_1 = require("./toolEffects.js");
var commandObservationSchema = zod_1.z.strictObject({
    stdout: zod_1.z.string(),
    stderr: zod_1.z.string(),
    exit_code: zod_1.z.union([zod_1.z.string(), zod_1.z.number(), zod_1.z.null()]),
    signal: zod_1.z.string().nullable(),
    output_truncated: zod_1.z.boolean(),
    completion_status: zod_1.z.enum(["complete", "unknown"]),
    artifact_sha256_after: zod_1.z
        .string()
        .regex(/^[a-f0-9]{64}$/u)
        .nullable(),
    artifact_changed: zod_1.z.boolean().nullable(),
});
/** Caller-selected GNU objdump and Rizin observations. */
exports.REVERSE_ENGINEERING_TOOL_CONTRACTS = [
    __assign(__assign({ name: "inspect_with_objdump" }, (0, toolEffects_js_1.toolContractMetadata)("inspect_with_objdump")), { kind: "native-provider", description: "Run caller-selected GNU objdump inspection against a local artifact, or request operation=architectures without a path to list BFD targets advertised by the installed binary. Preserves decoded stdout and stderr inline with SHA-256 Evidence for artifact inspections, up to a shared 16 MiB combined limit; invalid UTF-8 bytes are represented by replacement characters and flagged in Evidence limitations. output_truncated reports output beyond that limit and completion_status is unknown if buffer enforcement terminated the process. The raw output is authoritative and REA does not claim a stable normalized format. DWARF does not follow local debug links by default. Set follow_debug_links to true to follow them; identities of external debug files are not bound to Evidence. REA clears DEBUGINFOD_URLS for objdump so DWARF processing does not make debuginfod network requests. Architecture output is subjectless and does not establish support for any artifact.", inputSchema: reverseEngineering_js_1.objdumpInputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(commandObservationSchema), examples: [
            {
                title: "Disassemble code sections",
                input: { path: "/tmp/program", operation: "disassemble" },
            },
            {
                title: "List advertised BFD targets",
                input: { operation: "architectures" },
            },
        ] }),
    __assign(__assign({ name: "execute_rizin_command" }, (0, toolEffects_js_1.toolContractMetadata)("execute_rizin_command")), { kind: "native-provider", description: "Execute one caller-selected Rizin command against a local artifact using the Rizin CLI profile that suppresses user settings and scripts while retaining plugins. Preserves decoded stdout and stderr inline with SHA-256 Evidence, up to a shared 16 MiB combined limit; invalid UTF-8 bytes are represented by replacement characters and flagged in Evidence limitations. output_truncated reports output beyond that limit and completion_status is unknown if buffer enforcement terminated the process. Rizin commands and retained plugins can execute foreign code, mutate files, access the network, and read files outside the selected artifact; identities and contents of those external inputs are not bound to Evidence. Command effects depend on the Rizin command and loaded plugins; JSON is command-specific and raw output remains authoritative. In a shared MCP server, this admitted command closes any active binary-analysis session; after its effects have settled, call open_binary before further analysis. Close an active Ghidra session explicitly first.", inputSchema: reverseEngineering_js_1.rizinInputSchema, outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(commandObservationSchema), examples: [
            {
                title: "Inspect binary information",
                input: { path: "/tmp/program", command: "iI" },
            },
        ] }),
];
