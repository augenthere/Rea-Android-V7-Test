"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateRecordedCrashStructure = validateRecordedCrashStructure;
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var recordedCrash_js_1 = require("../../domain/native/recordedCrash.js");
// Exact amd64/core enum projections in the pinned pyelftools 0.33 profile.
var segmentKinds = new Map([
    [0, "PT_NULL"],
    [1, "PT_LOAD"],
    [2, "PT_DYNAMIC"],
    [3, "PT_INTERP"],
    [4, "PT_NOTE"],
    [5, "PT_SHLIB"],
    [6, "PT_PHDR"],
    [7, "PT_TLS"],
    [0x60000000, "PT_LOOS"],
    [0x6fffffff, "PT_HIOS"],
    [0x6474e550, "PT_GNU_EH_FRAME"],
    [0x6474e551, "PT_GNU_STACK"],
    [0x6474e552, "PT_GNU_RELRO"],
    [0x6474e553, "PT_GNU_PROPERTY"],
]);
var noteKinds = new Map([
    [1, "NT_PRSTATUS"],
    [2, "NT_FPREGSET"],
    [3, "NT_PRPSINFO"],
    [4, "NT_TASKSTRUCT"],
    [6, "NT_AUXV"],
    [0x53494749, "NT_SIGINFO"],
    [0x46494c45, "NT_FILE"],
]);
var matchesKind = function (raw, reported, kinds) {
    var known = kinds.get(raw);
    return typeof reported === "string"
        ? reported === known
        : known === undefined && reported === raw;
};
var segmentMatches = function (segment, raw) {
    var type = raw.readUInt32LE(0);
    return (matchesKind(type, segment.type, segmentKinds) &&
        BigInt(segment.flags) === BigInt(raw.readUInt32LE(4)) &&
        segment.file_backing ===
            (type === 0 || raw.readBigUInt64LE(32) === 0n ? "none" : "file") &&
        [
            [segment.offset, 8],
            [segment.virtual_address, 16],
            [segment.physical_address, 24],
            [segment.file_size, 32],
            [segment.memory_size, 40],
            [segment.alignment, 48],
        ].every(function (_a) {
            var field = _a[0], relative = _a[1];
            return BigInt(field) === raw.readBigUInt64LE(relative);
        }));
};
/** Bind coverage-bearing ELF and note headers to the same snapshot as their payloads. */
function validateRecordedCrashStructure(report, snapshot, diagnostics) {
    var _a;
    var fail = function () {
        throw new analysisErrorCore_js_1.AnalysisOutputError("inspect_recorded_crash", "Reported core structure differs from its original ELF/note headers.", { capturedOutput: diagnostics });
    };
    var bytesAt = function (offset, bytes) {
        if (offset < 0n || offset > BigInt(snapshot.length - bytes))
            return fail();
        return snapshot.subarray(Number(offset), Number(offset) + bytes);
    };
    var header = bytesAt(0n, 64);
    var expectedMachine = recordedCrash_js_1.RECORDED_LINUX_CORE_PROFILES[report.architecture].machine;
    if (!header
        .subarray(0, 6)
        .equals(Buffer.from([0x7f, 0x45, 0x4c, 0x46, 2, 1])) ||
        header[6] !== 1 ||
        header.readUInt32LE(20) !== 1 ||
        ![0, 3].includes((_a = header[7]) !== null && _a !== void 0 ? _a : -1) ||
        header[8] !== 0 ||
        header.readUInt16LE(16) !== 4 ||
        header.readUInt16LE(18) !== expectedMachine)
        fail();
    var table = header.readBigUInt64LE(32);
    var entryBytes = header.readUInt16LE(54);
    var count = header.readUInt16LE(56);
    if (count === 0xffff) {
        if (header.readUInt16LE(58) < 64)
            return fail();
        count = bytesAt(header.readBigUInt64LE(40), 64).readUInt32LE(44);
    }
    if (count !== report.segments.length || (count > 0 && entryBytes < 56))
        fail();
    for (var _i = 0, _b = report.segments; _i < _b.length; _i++) {
        var segment = _b[_i];
        var offset = table + BigInt(segment.index) * BigInt(entryBytes);
        if (BigInt(segment.header_location.offset) !== offset ||
            BigInt(segment.header_location.bytes) !== BigInt(entryBytes))
            fail();
        var raw = bytesAt(offset, entryBytes);
        if (!segmentMatches(segment, raw))
            fail();
    }
    for (var _c = 0, _d = report.notes; _c < _d.length; _c++) {
        var note = _d[_c];
        var raw = bytesAt(BigInt(note.location.offset), 12);
        if (BigInt(note.owner_location.bytes) !== BigInt(raw.readUInt32LE(0)) ||
            BigInt(note.descriptor_location.bytes) !== BigInt(raw.readUInt32LE(4)) ||
            !matchesKind(raw.readUInt32LE(8), note.type, noteKinds))
            fail();
        var owner = bytesAt(BigInt(note.owner_location.offset), raw.readUInt32LE(0));
        var terminator = owner.indexOf(0);
        var display = owner.length === 0
            ? null
            : owner.subarray(0, terminator).toString("utf8");
        if ((owner.length > 0 && terminator < 0) || note.owner_display !== display)
            fail();
    }
}
