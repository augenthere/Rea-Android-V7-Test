"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.decodePeMachine = void 0;
var architectureForMachine = function (machine) {
    switch (machine) {
        case 0x014c:
            return "x86";
        case 0x8664:
            return "x86_64";
        case 0x01c0:
        case 0x01c2:
        case 0x01c4:
            return "arm";
        case 0xaa64:
            return "arm64";
    }
    return undefined;
};
/**
 * ReadyToRun images compiled for a non-Windows OS store the COFF machine XORed
 * with IMAGE_FILE_MACHINE_NATIVE_OS_OVERRIDE (dotnet/runtime
 * src/coreclr/inc/pedecoder.h): Apple, FreeBSD, OpenBSD, Linux, NetBSD, SunOS.
 */
var NATIVE_OS_OVERRIDES = [0x4644, 0xadc4, 0xadc5, 0x7b79, 0x1993, 0x1992];
/**
 * Decode a COFF machine. Only managed images carry an OS override, so callers
 * must reject `nativeOsOverride` when the image has no CLI header.
 */
var decodePeMachine = function (machine) {
    var direct = architectureForMachine(machine);
    if (direct !== undefined)
        return { architecture: direct, nativeOsOverride: false };
    for (var _i = 0, NATIVE_OS_OVERRIDES_1 = NATIVE_OS_OVERRIDES; _i < NATIVE_OS_OVERRIDES_1.length; _i++) {
        var override = NATIVE_OS_OVERRIDES_1[_i];
        var architecture = architectureForMachine(machine ^ override);
        if (architecture !== undefined)
            return { architecture: architecture, nativeOsOverride: true };
    }
    return undefined;
};
exports.decodePeMachine = decodePeMachine;
