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
exports.RIZIN_DEBUG_TOOL_CONTRACTS = void 0;
var zod_1 = require("zod");
var localPath_js_1 = require("../domain/localPath.js");
var toolOutputSchemaPrimitives_js_1 = require("./toolOutputSchemaPrimitives.js");
var toolEffects_js_1 = require("./toolEffects.js");
var sessionId = zod_1.z.string().uuid();
var commandResult = zod_1.z.strictObject({
    command: zod_1.z.string(),
    output: zod_1.z.string(),
    output_scope: zod_1.z.literal("command_and_interleaved_session_output"),
    output_truncated: zod_1.z.boolean(),
    output_invalid_utf8: zod_1.z.literal(true).optional(),
    completion_status: zod_1.z.enum(["complete", "unknown"]),
    backend: zod_1.z.string().nullable(),
});
/** Persistent Rizin debugger session contracts. */
exports.RIZIN_DEBUG_TOOL_CONTRACTS = [
    __assign(__assign({ name: "start_rizin_debug_session" }, (0, toolEffects_js_1.toolContractMetadata)("start_rizin_debug_session")), { kind: "native-provider", description: "Start a persistent Rizin debugger session using `-N` to suppress user settings and scripts while retaining plugins, `-0` for NUL framing, and `-d` with an optional caller-selected IO debugger backend. Requires a caller-selected Linux TTY for inferior stdout and stderr; the target may write directly to that terminal while running and after detach. REA verifies both destinations and `dbg.exitkills=false` before detaching. Backend and target capabilities depend on the installed build. The session lives in this REA MCP process. Persistent sessions require Linux `/proc` descriptor readback. In a shared MCP server, starting this session retires any active binary-analysis session; after target effects have settled, call open_binary before further analysis. Close an active Ghidra session explicitly first.", inputSchema: zod_1.z.strictObject({
            path: localPath_js_1.localPathStringSchema,
            inferior_tty: localPath_js_1.localPathStringSchema,
            backend: zod_1.z.string().min(1).optional(),
        }), outputSchema: zod_1.z.strictObject({
            session_id: sessionId,
            backend: zod_1.z.string().nullable(),
        }), examples: [
            {
                title: "Start Rizin debugger",
                input: { path: "/tmp/program", inferior_tty: "/dev/pts/7" },
            },
        ] }),
    __assign(__assign({ name: "rizin_debug_command" }, (0, toolEffects_js_1.toolContractMetadata)("rizin_debug_command")), { kind: "native-provider", description: "Execute one unrestricted command in a persistent Rizin debugger session. Returns raw output inline with Evidence, including backend output interleaved before the completion marker. If the command exceeds the output or frame limit, `output_truncated` is true and `completion_status` is `unknown`; retained partial output is returned and the owned debugger session is stopped. Unsolicited frames already queued before the command make the session unavailable because correlation is ambiguous. Commands can access local files, shell, network, plugins, and target state; effects depend on the active backend and target. In a shared MCP server, this admitted command closes any active binary-analysis session; after its effects have settled, call open_binary before further analysis. Close an active Ghidra session explicitly first.", inputSchema: zod_1.z.strictObject({
            session_id: sessionId,
            command: zod_1.z
                .string()
                .min(1)
                .refine(function (value) { return !/[\r\n]/u.test(value); }, "A single command line is required"),
        }), outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(commandResult), examples: [
            {
                title: "Inspect debugger state",
                input: {
                    session_id: "00000000-0000-4000-8000-000000000001",
                    command: "dr",
                },
            },
        ] }),
    __assign(__assign({ name: "rizin_debug_session_status" }, (0, toolEffects_js_1.toolContractMetadata)("rizin_debug_session_status")), { kind: "native-provider", description: "Return observed lifecycle state and bounded recent NUL-framed output and process diagnostics for one Rizin debugger session; truncation fields report discarded data, and output_invalid_utf8 reports whether invalid UTF-8 has been observed in session frame bytes; recent output may contain replacement characters.", inputSchema: zod_1.z.strictObject({ session_id: sessionId }), outputSchema: zod_1.z.strictObject({
            session_id: sessionId,
            state: zod_1.z.enum(["ready", "closed"]),
            inferior_tty: zod_1.z.string(),
            recent_output: zod_1.z.array(zod_1.z.string()),
            recent_output_truncated: zod_1.z.boolean(),
            diagnostics_truncated: zod_1.z.boolean(),
            output_invalid_utf8: zod_1.z.boolean(),
        }), examples: [
            {
                title: "Check Rizin session",
                input: { session_id: "00000000-0000-4000-8000-000000000001" },
            },
        ] }),
    __assign(__assign({ name: "close_rizin_debug_session" }, (0, toolEffects_js_1.toolContractMetadata)("close_rizin_debug_session")), { kind: "native-provider", description: "Close the REA-owned Rizin debugger only after verifying no inferior remains or detaching one with a verified caller-selected TTY output sink. A detached target may continue running and write to that TTY; target state is otherwise reported as unknown. REA never signals an inferior based on PID or path. In a shared MCP server, this admitted close retires any active binary-analysis session; after target effects have settled, call open_binary before further analysis. Close an active Ghidra session explicitly first.", inputSchema: zod_1.z.strictObject({ session_id: sessionId }), outputSchema: zod_1.z.strictObject({ target_state: zod_1.z.literal("unknown") }), examples: [
            {
                title: "Close Rizin debugger",
                input: { session_id: "00000000-0000-4000-8000-000000000001" },
            },
        ] }),
];
