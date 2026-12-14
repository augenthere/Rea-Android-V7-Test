"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.recordedCrashSchema = exports.recordedCrashPayloadSchema = exports.recordedCrashDebuggerSchema = exports.inspectRecordedCrashInputSchema = exports.RECORDED_LINUX_CORE_PROFILES = exports.RECORDED_LINUX_CORE_ARCHITECTURES = void 0;
var zod_1 = require("zod");
var localPath_js_1 = require("../localPath.js");
var stringPatterns_js_1 = require("../stringPatterns.js");
var recordedCrashNoteCoverage_js_1 = require("./recordedCrashNoteCoverage.js");
var hex = zod_1.z.string().regex(/^0x(?:0|[1-9a-f][0-9a-f]{0,15})$/);
var index = zod_1.z.number().int().nonnegative();
var signed32 = zod_1.z.number().int().min(-2147483648).max(2147483647);
var base64 = zod_1.z.string().regex(stringPatterns_js_1.CANONICAL_BASE64_PATTERN);
var range = zod_1.z.strictObject({ offset: hex, bytes: hex });
var diagnostics = zod_1.z.strictObject({
    stdout: zod_1.z.string(),
    stderr: zod_1.z.string(),
    truncated: zod_1.z.boolean(),
});
// Exact b"CORE\0"; a lossy display label cannot establish the Linux note ABI.
var LINUX_CORE_OWNER_BASE64 = "Q09SRQA=";
/** Complete register identities in the supported Linux amd64 PRSTATUS ABI order. */
var RECORDED_LINUX_AMD64_REGISTERS = [
    "r15",
    "r14",
    "r13",
    "r12",
    "rbp",
    "rbx",
    "r11",
    "r10",
    "r9",
    "r8",
    "rax",
    "rcx",
    "rdx",
    "rsi",
    "rdi",
    "orig_rax",
    "rip",
    "cs",
    "eflags",
    "rsp",
    "ss",
    "fs_base",
    "gs_base",
    "ds",
    "es",
    "fs",
    "gs",
];
var RECORDED_LINUX_AARCH64_REGISTERS = [
    "x0",
    "x1",
    "x2",
    "x3",
    "x4",
    "x5",
    "x6",
    "x7",
    "x8",
    "x9",
    "x10",
    "x11",
    "x12",
    "x13",
    "x14",
    "x15",
    "x16",
    "x17",
    "x18",
    "x19",
    "x20",
    "x21",
    "x22",
    "x23",
    "x24",
    "x25",
    "x26",
    "x27",
    "x28",
    "x29",
    "x30",
    "sp",
    "pc",
    "pstate",
];
/** Recorded-core architectures whose Linux note ABI is interpreted. */
exports.RECORDED_LINUX_CORE_ARCHITECTURES = [
    "x86_64-little-endian",
    "aarch64-little-endian",
];
/**
 * ABI facts for one recorded-core architecture, measured from unchanged pwntools
 * 4.15.0 `elf_prstatus_*` and `user_regs_struct_*` structures and mirrored by
 * `bridge/pwntools/recorded_crash_impl.py`. Both profiles place `pr_cursig` at
 * 12, `pr_pid` at 32 and the register window at 112; the ELF machine, the window
 * contents and the Evidence CPU family differ per profile.
 */
exports.RECORDED_LINUX_CORE_PROFILES = {
    "x86_64-little-endian": {
        machine: 62,
        evidenceArchitecture: "x86_64",
        registers: RECORDED_LINUX_AMD64_REGISTERS,
        registerBytes: 8,
        registerOffset: 112,
        prstatusBytes: 336,
    },
    "aarch64-little-endian": {
        machine: 183,
        evidenceArchitecture: "arm64",
        registers: RECORDED_LINUX_AARCH64_REGISTERS,
        registerBytes: 8,
        registerOffset: 112,
        prstatusBytes: 392,
    },
};
var recordedCoreRegisterSets = {
    "x86_64-little-endian": new Set(RECORDED_LINUX_AMD64_REGISTERS),
    "aarch64-little-endian": new Set(RECORDED_LINUX_AARCH64_REGISTERS),
};
/** Select an explicit recording and optionally request debugger-derived mapping context. */
exports.inspectRecordedCrashInputSchema = zod_1.z.strictObject({
    path: localPath_js_1.localPathStringSchema.describe("Absolute filesystem path to a supplied Linux ELF core"),
    include_debugger_context: zod_1.z
        .boolean()
        .default(false)
        .describe("Add core-only mapping candidates through caller-supplied GDB/pwndbg"),
});
/** Debugger map candidates preserve reported flags; zero does not establish absent permissions. */
exports.recordedCrashDebuggerSchema = zod_1.z.discriminatedUnion("status", [
    zod_1.z.strictObject({ status: zod_1.z.literal("not-requested") }),
    zod_1.z.strictObject({
        status: zod_1.z.literal("available"),
        gdb_version: zod_1.z.string().min(1),
        pwndbg_version: zod_1.z.string().min(1),
        connection: zod_1.z.literal("core"),
        executable: zod_1.z.null(),
        historical_pid: signed32,
        reported_limits: zod_1.z.strictObject({
            address_space_bytes: index,
            cpu_seconds: index,
            file_size_bytes: index,
        }),
        maps: zod_1.z.array(zod_1.z.strictObject({
            start: hex,
            end: hex,
            offset: hex,
            reported_flags: index,
            permissions: zod_1.z
                .strictObject({
                read: zod_1.z.boolean(),
                write: zod_1.z.boolean(),
                execute: zod_1.z.boolean(),
            })
                .nullable(),
            pathname_display: zod_1.z.string(),
            current_file_identity: zod_1.z.literal("unknown"),
        })),
        confidence: zod_1.z.literal("derived"),
        completeness: zod_1.z.literal("unknown"),
        diagnostics: diagnostics,
    }),
]);
/** Portable recorded observations; registers and source coordinates remain lossless. */
var recordedCrashObjectSchema = zod_1.z.strictObject({
    artifact: zod_1.z.strictObject({
        path: zod_1.z.string().min(1),
        sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/),
        bytes: index,
    }),
    format: zod_1.z.literal("elf-core"),
    architecture: zod_1.z.enum(exports.RECORDED_LINUX_CORE_ARCHITECTURES),
    target_execution: zod_1.z.literal("not-performed"),
    live_process_identity: zod_1.z.literal("unknown"),
    segments: zod_1.z.array(zod_1.z.strictObject({
        index: index,
        type: zod_1.z.union([zod_1.z.string(), index]),
        header_location: range,
        offset: hex,
        file_size: hex,
        memory_size: hex,
        virtual_address: hex,
        physical_address: hex,
        alignment: hex,
        flags: hex,
        file_backing: zod_1.z.enum(["file", "none"]),
    })),
    notes: zod_1.z.array(zod_1.z.strictObject({
        index: index,
        segment_index: index,
        type: zod_1.z.union([zod_1.z.string(), index]),
        location: range,
        owner_location: range,
        owner_bytes_base64: base64,
        owner_display: zod_1.z.string().nullable(),
        descriptor_location: range,
        descriptor_bytes_base64: base64,
    })),
    note_padding: zod_1.z.array(zod_1.z.strictObject({
        segment_index: index,
        location: range,
        bytes_base64: base64,
    })),
    threads: zod_1.z.array(zod_1.z.strictObject({
        note_index: index,
        historical_pid: signed32,
        recorded_current_signal: zod_1.z.number().int().min(-32768).max(32767),
        registers: zod_1.z.array(zod_1.z.strictObject({
            name: zod_1.z.string().min(1),
            value: hex,
            location: range,
        })),
    })),
    signals: zod_1.z.array(zod_1.z.strictObject({
        note_index: index,
        number: signed32,
        code: signed32,
        errno: signed32,
        fault_address: hex.nullable(),
        fault_address_meaning: zod_1.z.enum(["recorded-sigsegv-address", "unknown"]),
        thread_association: zod_1.z.literal("unknown"),
    })),
    debugger: exports.recordedCrashDebuggerSchema,
    note_interpretation_completeness: zod_1.z.literal("unknown"),
    decoder_diagnostics: diagnostics,
    diagnostics: diagnostics,
    limitations: zod_1.z.array(zod_1.z.string()),
});
/** Provider payload excludes identity and diagnostics bound by the owned snapshot boundary. */
exports.recordedCrashPayloadSchema = recordedCrashObjectSchema.omit({
    artifact: true,
    diagnostics: true,
    debugger: true,
    decoder_diagnostics: true,
});
/** Validate the next consumer's file ranges, note links and register representations. */
exports.recordedCrashSchema = recordedCrashObjectSchema.superRefine(function (value, context) {
    var _a, _b, _c;
    var fail = function (message) {
        return context.addIssue({ code: "custom", message: message });
    };
    var within = function (item, start, end) {
        if (start === void 0) { start = 0n; }
        if (end === void 0) { end = BigInt(value.artifact.bytes); }
        var offset = BigInt(item.offset);
        var bytes = BigInt(item.bytes);
        return offset >= start && offset <= end && bytes <= end - offset;
    };
    for (var _i = 0, _d = (0, recordedCrashNoteCoverage_js_1.recordedNoteCoverageIssues)(value.segments, value.notes, value.note_padding); _i < _d.length; _i++) {
        var issue = _d[_i];
        fail(issue);
    }
    for (var _e = 0, _f = value.segments.entries(); _e < _f.length; _e++) {
        var _g = _f[_e], position = _g[0], segment = _g[1];
        if (position !== segment.index || !within(segment.header_location))
            fail("Invalid original segment identity or header range.");
        if (segment.file_backing === "file" &&
            !within({ offset: segment.offset, bytes: segment.file_size }))
            fail("Recorded segment exceeds artifact bytes.");
        if (segment.type === "PT_LOAD" &&
            BigInt(segment.file_size) > BigInt(segment.memory_size))
            fail("Recorded PT_LOAD file size exceeds memory size.");
    }
    for (var _h = 0, _j = value.notes.entries(); _h < _j.length; _h++) {
        var _k = _j[_h], position = _k[0], note = _k[1];
        var segment = value.segments[note.segment_index];
        if (position !== note.index || (segment === null || segment === void 0 ? void 0 : segment.type) !== "PT_NOTE") {
            fail("Invalid original note identity or segment reference.");
            continue;
        }
        var decodedLength = function (raw) {
            return BigInt((raw.length / 4) * 3 -
                (raw.endsWith("==") ? 2 : raw.endsWith("=") ? 1 : 0));
        };
        if (decodedLength(note.owner_bytes_base64) !==
            BigInt(note.owner_location.bytes) ||
            decodedLength(note.descriptor_bytes_base64) !==
                BigInt(note.descriptor_location.bytes))
            fail("Raw note lengths differ from their source ranges.");
        var start = BigInt(segment.offset);
        var end = start + BigInt(segment.file_size);
        if (!within(note.location, start, end) ||
            !within(note.owner_location, BigInt(note.location.offset), BigInt(note.location.offset) + BigInt(note.location.bytes)) ||
            !within(note.descriptor_location, BigInt(note.location.offset), BigInt(note.location.offset) + BigInt(note.location.bytes)))
            fail("Note source ranges exceed their recorded segment.");
    }
    for (var _l = 0, _m = value.note_padding; _l < _m.length; _l++) {
        var padding = _m[_l];
        var segment = value.segments[padding.segment_index];
        if ((segment === null || segment === void 0 ? void 0 : segment.type) !== "PT_NOTE" ||
            !within(padding.location, BigInt(segment.offset), BigInt(segment.offset) + BigInt(segment.file_size)))
            fail("Invalid recorded note padding range.");
    }
    var _loop_1 = function (kind, rows) {
        var matchingNotes = value.notes.filter(function (note) {
            return note.type === kind &&
                note.owner_bytes_base64 === LINUX_CORE_OWNER_BASE64;
        });
        if (rows.length !== matchingNotes.length ||
            new Set(rows.map(function (_a) {
                var note_index = _a.note_index;
                return note_index;
            })).size !== rows.length)
            fail("Each supported raw note requires exactly one corresponding interpretation.");
    };
    for (var _o = 0, _p = [
        ["NT_PRSTATUS", value.threads],
        ["NT_SIGINFO", value.signals],
    ]; _o < _p.length; _o++) {
        var _q = _p[_o], kind = _q[0], rows = _q[1];
        _loop_1(kind, rows);
    }
    var profile = exports.RECORDED_LINUX_CORE_PROFILES[value.architecture];
    var profileRegisters = recordedCoreRegisterSets[value.architecture];
    for (var _r = 0, _s = value.threads; _r < _s.length; _r++) {
        var thread = _s[_r];
        var note = value.notes[thread.note_index];
        if ((note === null || note === void 0 ? void 0 : note.type) !== "NT_PRSTATUS" ||
            note.owner_display !== "CORE" ||
            note.owner_bytes_base64 !== LINUX_CORE_OWNER_BASE64) {
            fail("Thread references a different note kind.");
            continue;
        }
        if (thread.registers.length !== profile.registers.length ||
            !thread.registers.every(function (_a) {
                var name = _a.name;
                return profileRegisters.has(name);
            }) ||
            new Set(thread.registers.map(function (_a) {
                var name = _a.name;
                return name;
            })).size !==
                thread.registers.length)
            fail("Each recorded thread requires every supported register exactly once.");
        for (var _t = 0, _u = thread.registers; _t < _u.length; _t++) {
            var register = _u[_t];
            if (BigInt(register.location.bytes) !== BigInt(profile.registerBytes) ||
                !within(register.location, BigInt(note.descriptor_location.offset), BigInt(note.descriptor_location.offset) +
                    BigInt(note.descriptor_location.bytes)))
                fail("Register source exceeds its descriptor.");
        }
    }
    for (var _v = 0, _w = value.signals; _v < _w.length; _v++) {
        var signal = _w[_v];
        if (((_a = value.notes[signal.note_index]) === null || _a === void 0 ? void 0 : _a.type) !== "NT_SIGINFO" ||
            ((_b = value.notes[signal.note_index]) === null || _b === void 0 ? void 0 : _b.owner_display) !== "CORE" ||
            ((_c = value.notes[signal.note_index]) === null || _c === void 0 ? void 0 : _c.owner_bytes_base64) !==
                LINUX_CORE_OWNER_BASE64)
            fail("Signal references a different note kind.");
        var known = signal.number === 11 && (signal.code === 1 || signal.code === 2);
        if (known !== (signal.fault_address !== null) ||
            (signal.fault_address !== null) !==
                (signal.fault_address_meaning === "recorded-sigsegv-address"))
            fail("Signal union meaning does not match recorded SIGSEGV code.");
    }
    if (value.debugger.status === "available")
        for (var _x = 0, _y = value.debugger.maps; _x < _y.length; _x++) {
            var map = _y[_x];
            if (BigInt(map.end) < BigInt(map.start))
                fail("Debugger mapping end precedes its start.");
            if (map.permissions !== null &&
                (map.permissions.read !== Boolean(map.reported_flags & 4) ||
                    map.permissions.write !== Boolean(map.reported_flags & 2) ||
                    map.permissions.execute !== Boolean(map.reported_flags & 1)))
                fail("Mapping permissions differ from reported flags.");
            if ((map.reported_flags === 0 || map.reported_flags > 7) !==
                (map.permissions === null))
                fail("Unreported or unfamiliar map flags require unknown permissions.");
        }
});
