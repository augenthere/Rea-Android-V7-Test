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
exports.FRIDA_TOOL_CONTRACTS = exports.FRIDA_KEEPALIVE_INTERVAL_DESCRIPTION = void 0;
var zod_1 = require("zod");
var localPath_js_1 = require("../domain/localPath.js");
var toolOutputSchemaPrimitives_js_1 = require("./toolOutputSchemaPrimitives.js");
var toolEffects_js_1 = require("./toolEffects.js");
var fridaRemoteAddress_js_1 = require("./fridaRemoteAddress.js");
exports.FRIDA_KEEPALIVE_INTERVAL_DESCRIPTION = "Remote keepalive interval in seconds";
var remoteConnection = zod_1.z.strictObject({
    address: zod_1.z.string().min(1).max(2048).refine(fridaRemoteAddress_js_1.isValidFridaRemoteAddress, {
        message: "Expected a Frida host address, optionally followed by a port",
    }),
    token: zod_1.z.string().min(1).optional(),
    certificate: zod_1.z.string().min(1).optional(),
    origin: zod_1.z.string().min(1).optional(),
    keepalive_interval: zod_1.z
        .number()
        .int()
        .positive()
        .describe(exports.FRIDA_KEEPALIVE_INTERVAL_DESCRIPTION)
        .optional(),
});
var deviceSelector = zod_1.z.strictObject({
    device_id: zod_1.z.string().min(1).optional(),
    remote: remoteConnection.optional(),
});
var exclusiveDeviceSelector = function (schema) {
    return schema.refine(function (value) {
        return !(typeof value === "object" &&
            value !== null &&
            "device_id" in value &&
            "remote" in value &&
            value.device_id !== undefined &&
            value.remote !== undefined);
    }, "Choose either device_id or remote, not both");
};
var sessionId = zod_1.z.string().uuid();
var sessionOutput = zod_1.z.strictObject({
    session_id: sessionId,
    device_id: zod_1.z.string(),
    target: zod_1.z.string(),
    pid: zod_1.z.number().int().nonnegative(),
    mode: zod_1.z.enum(["attach", "spawn"]),
    state: zod_1.z.enum(["paused", "running", "detached"]),
});
var scriptOutput = zod_1.z.strictObject({
    script_id: zod_1.z.string().uuid(),
    source_kind: zod_1.z.enum(["inline", "file"]),
    source_path: zod_1.z.string().nullable(),
    source_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    messages: zod_1.z.array(zod_1.z.unknown()),
    messages_truncated: zod_1.z.boolean(),
});
/** Caller-facing Frida device, process, and instrumentation-session contracts. */
exports.FRIDA_TOOL_CONTRACTS = [
    __assign(__assign({ name: "list_frida_devices" }, (0, toolEffects_js_1.toolContractMetadata)("list_frida_devices")), { kind: "native-provider", description: "List Frida devices currently available to this host, optionally connecting to the caller-selected remote Frida endpoint. Remote authentication options are used for this call only and are never returned or recorded.", inputSchema: zod_1.z.strictObject({ remote: remoteConnection.optional() }), outputSchema: zod_1.z.strictObject({
            devices: zod_1.z.array(zod_1.z.strictObject({
                device_id: zod_1.z.string(),
                name: zod_1.z.string(),
                type: zod_1.z.string(),
            })),
            cleanup_error: zod_1.z.string().nullable(),
        }), examples: [{ title: "List Frida devices", input: {} }] }),
    __assign(__assign({ name: "list_frida_processes" }, (0, toolEffects_js_1.toolContractMetadata)("list_frida_processes")), { kind: "native-provider", description: "List processes observed on a selected Frida device or caller-supplied remote endpoint. A remote connection is closed after discovery; authentication values are never returned or recorded.", inputSchema: exclusiveDeviceSelector(deviceSelector).refine(function (value) { return value.device_id !== undefined || value.remote !== undefined; }, "Select a device_id or a remote endpoint"), outputSchema: zod_1.z.strictObject({
            device_id: zod_1.z.string(),
            processes: zod_1.z.array(zod_1.z.strictObject({
                pid: zod_1.z.number().int().nonnegative(),
                name: zod_1.z.string(),
                identifier: zod_1.z.string().nullable(),
            })),
            cleanup_error: zod_1.z.string().nullable(),
        }), examples: [
            {
                title: "List local Frida processes",
                input: { device_id: "local" },
            },
        ] }),
    __assign(__assign({ name: "start_frida_session" }, (0, toolEffects_js_1.toolContractMetadata)("start_frida_session")), { kind: "native-provider", description: "Attach Frida to one selected process or spawn one selected target. Spawned targets remain paused until resume_frida_session, allowing scripts to load before execution. Closing a session detaches instrumentation; it does not kill the target.", inputSchema: zod_1.z
            .strictObject(__assign(__assign({ mode: zod_1.z.enum(["attach", "spawn"]) }, deviceSelector.shape), { pid: zod_1.z.number().int().positive().optional(), program: localPath_js_1.localPathStringSchema.optional(), argv: zod_1.z.array(zod_1.z.string()).optional() }))
            .refine(function (value) {
            return ((value.mode === "attach" &&
                value.pid !== undefined &&
                value.program === undefined &&
                value.argv === undefined) ||
                (value.mode === "spawn" &&
                    value.program !== undefined &&
                    value.pid === undefined)) &&
                !(value.device_id !== undefined && value.remote !== undefined);
        }, "Select one device; attach requires pid; spawn requires program and rejects pid"), outputSchema: sessionOutput, examples: [
            {
                title: "Attach to a process",
                input: { mode: "attach", device_id: "local", pid: 1234 },
            },
        ] }),
    __assign(__assign({ name: "load_frida_script" }, (0, toolEffects_js_1.toolContractMetadata)("load_frida_script")), { kind: "native-provider", description: "Load caller-supplied JavaScript into a Frida session. Scripts can read or change target memory and behavior and can access the target process's capabilities. Messages and script errors are returned inline as Evidence; source content is not persisted.", inputSchema: zod_1.z
            .strictObject({
            session_id: sessionId,
            source_kind: zod_1.z.enum(["inline", "file"]),
            source: zod_1.z.string().optional(),
            path: localPath_js_1.localPathStringSchema.optional(),
        })
            .refine(function (value) {
            return (value.source_kind === "inline" &&
                value.source !== undefined &&
                value.path === undefined) ||
                (value.source_kind === "file" &&
                    value.path !== undefined &&
                    value.source === undefined);
        }, "Inline source requires source; file source requires path"), outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(scriptOutput), examples: [
            {
                title: "Load an inline Frida script",
                input: {
                    session_id: "00000000-0000-4000-8000-000000000001",
                    source_kind: "inline",
                    source: "send(Process.id);",
                },
            },
        ] }),
    __assign(__assign({ name: "resume_frida_session" }, (0, toolEffects_js_1.toolContractMetadata)("resume_frida_session")), { kind: "native-provider", description: "Resume the process created by a paused Frida spawn session. Attached processes are already running and cannot be resumed through this operation.", inputSchema: zod_1.z.strictObject({ session_id: sessionId }), outputSchema: zod_1.z.strictObject({ state: zod_1.z.literal("running") }), examples: [
            {
                title: "Resume an instrumented process",
                input: { session_id: "00000000-0000-4000-8000-000000000001" },
            },
        ] }),
    __assign(__assign({ name: "unload_frida_script" }, (0, toolEffects_js_1.toolContractMetadata)("unload_frida_script")), { kind: "native-provider", description: "Unload one caller-selected Frida script from a live session. This removes that script's instrumentation from the target.", inputSchema: zod_1.z.strictObject({
            session_id: sessionId,
            script_id: zod_1.z.string().uuid(),
        }), outputSchema: zod_1.z.strictObject({ unloaded: zod_1.z.literal(true) }), examples: [
            {
                title: "Unload a script",
                input: {
                    session_id: "00000000-0000-4000-8000-000000000001",
                    script_id: "00000000-0000-4000-8000-000000000002",
                },
            },
        ] }),
    __assign(__assign({ name: "frida_session_status" }, (0, toolEffects_js_1.toolContractMetadata)("frida_session_status")), { kind: "native-provider", description: "Return observed Frida session state and queued script messages. Message history is bounded by the provider capture budget and reports truncation.", inputSchema: zod_1.z.strictObject({ session_id: sessionId }), outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.strictObject({
            session_id: sessionId,
            device_id: zod_1.z.string(),
            state: zod_1.z.enum(["paused", "running", "detached"]),
            target: zod_1.z.string(),
            pid: zod_1.z.number().int().nonnegative(),
            mode: zod_1.z.enum(["attach", "spawn"]),
            scripts: zod_1.z.array(zod_1.z.strictObject({ script_id: zod_1.z.string().uuid(), name: zod_1.z.string() })),
            messages: zod_1.z.array(zod_1.z.unknown()),
            messages_truncated: zod_1.z.boolean(),
        })), examples: [
            {
                title: "Check Frida session",
                input: { session_id: "00000000-0000-4000-8000-000000000001" },
            },
        ] }),
    __assign(__assign({ name: "close_frida_session" }, (0, toolEffects_js_1.toolContractMetadata)("close_frida_session")), { kind: "native-provider", description: "Unload session scripts and detach REA's Frida session. If a spawned process is still paused, resume it before detaching so it is not left suspended. REA never kills the target; its final state is reported as unknown.", inputSchema: zod_1.z.strictObject({ session_id: sessionId }), outputSchema: zod_1.z.strictObject({ target_state: zod_1.z.literal("unknown") }), examples: [
            {
                title: "Close Frida session",
                input: { session_id: "00000000-0000-4000-8000-000000000001" },
            },
        ] }),
    __assign(__assign({ name: "instrument_with_frida" }, (0, toolEffects_js_1.toolContractMetadata)("instrument_with_frida")), { kind: "native-provider", description: "Run one caller-authored Frida script against an explicitly selected process and detach when the observation window ends. The CLI and MCP share this ephemeral workflow; use MCP session operations for persistent sessions. Remote authentication is used only for this call and excluded from Evidence.", inputSchema: zod_1.z
            .strictObject(__assign(__assign({ mode: zod_1.z.enum(["attach", "spawn"]) }, deviceSelector.shape), { pid: zod_1.z.number().int().positive().optional(), program: localPath_js_1.localPathStringSchema.optional(), argv: zod_1.z.array(zod_1.z.string()).optional(), source_kind: zod_1.z.enum(["inline", "file"]), source: zod_1.z.string().optional(), path: localPath_js_1.localPathStringSchema.optional(), duration_ms: zod_1.z.number().int().min(0).max(60000).default(1000) }))
            .refine(function (value) {
            return !(value.device_id !== undefined && value.remote !== undefined) &&
                ((value.mode === "attach" &&
                    value.pid !== undefined &&
                    value.program === undefined &&
                    value.argv === undefined) ||
                    (value.mode === "spawn" &&
                        value.program !== undefined &&
                        value.pid === undefined)) &&
                ((value.source_kind === "inline" &&
                    value.source !== undefined &&
                    value.path === undefined) ||
                    (value.source_kind === "file" &&
                        value.path !== undefined &&
                        value.source === undefined));
        }, "Select one device and provide fields matching the mode and source_kind"), outputSchema: (0, toolOutputSchemaPrimitives_js_1.evidenceResultOf)(zod_1.z.strictObject(__assign(__assign({}, sessionOutput.shape), { scripts: zod_1.z.array(zod_1.z.strictObject({ script_id: sessionId, name: zod_1.z.string() })), messages: zod_1.z.array(zod_1.z.unknown()), messages_truncated: zod_1.z.boolean(), source_kind: zod_1.z.enum(["inline", "file"]), source_path: zod_1.z.string().nullable(), source_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u), cleanup_error: zod_1.z.string().nullable() }))), examples: [
            {
                title: "Instrument a selected process briefly",
                input: {
                    mode: "attach",
                    device_id: "local",
                    pid: 1234,
                    source_kind: "inline",
                    source: "send(Process.id);",
                    duration_ms: 1000,
                },
            },
        ] }),
];
