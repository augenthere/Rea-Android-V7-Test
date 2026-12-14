"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateRecordedCrashSources = validateRecordedCrashSources;
var analysisErrorCore_js_1 = require("../../domain/analysisErrorCore.js");
var recordedCrash_js_1 = require("../../domain/native/recordedCrash.js");
/** Bind interpreted values and register identities to recorded source bytes. */
function validateRecordedCrashSources(report, snapshot, diagnostics) {
    var profile = recordedCrash_js_1.RECORDED_LINUX_CORE_PROFILES[report.architecture];
    var registerOffsets = new Map(profile.registers.map(function (name, index) { return [
        name,
        profile.registerOffset + index * profile.registerBytes,
    ]; }));
    var fail = function () {
        throw new analysisErrorCore_js_1.AnalysisOutputError("inspect_recorded_crash", "Reported PID or signal value differs from its recorded ".concat(report.architecture, " source bytes."), { capturedOutput: diagnostics });
    };
    var descriptor = function (noteIndex, minimumBytes) {
        var note = report.notes[noteIndex];
        if (note === undefined)
            return fail();
        var start = Number(BigInt(note.descriptor_location.offset));
        var length = Number(BigInt(note.descriptor_location.bytes));
        if (length < minimumBytes)
            return fail();
        return snapshot.subarray(start, start + length);
    };
    // Offsets come from unchanged pwntools 4.15.0 elf_prstatus_amd64 /
    // elf_prstatus_aarch64 and elf_siginfo_64 through the shared domain profile.
    for (var _i = 0, _a = report.threads; _i < _a.length; _i++) {
        var thread = _a[_i];
        var bytes = descriptor(thread.note_index, profile.prstatusBytes);
        if (thread.historical_pid !== bytes.readInt32LE(32) ||
            thread.recorded_current_signal !== bytes.readInt16LE(12))
            fail();
        var note = report.notes[thread.note_index];
        if (note === undefined)
            return fail();
        for (var _b = 0, _c = thread.registers; _b < _c.length; _b++) {
            var register = _c[_b];
            var offset = registerOffsets.get(register.name);
            if (offset === undefined ||
                BigInt(register.location.offset) !==
                    BigInt(note.descriptor_location.offset) + BigInt(offset))
                throw new analysisErrorCore_js_1.AnalysisOutputError("inspect_recorded_crash", "Reported register source does not match its ".concat(report.architecture, " register identity."), { capturedOutput: diagnostics });
        }
    }
    for (var _d = 0, _e = report.signals; _d < _e.length; _d++) {
        var signal = _e[_d];
        var bytes = descriptor(signal.note_index, 32);
        if (signal.number !== bytes.readInt32LE(0) ||
            signal.errno !== bytes.readInt32LE(4) ||
            signal.code !== bytes.readInt32LE(8) ||
            (signal.fault_address !== null &&
                BigInt(signal.fault_address) !== bytes.readBigUInt64LE(16)))
            fail();
    }
}
