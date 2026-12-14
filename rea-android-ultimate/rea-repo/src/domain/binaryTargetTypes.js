"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isMachOFormat = exports.isElfMetadataArchitecture = exports.ELF_METADATA_ARCHITECTURES = exports.RAW_ONLY_ARCHITECTURES = exports.BINARY_ARCHITECTURES = void 0;
/** Provider-neutral CPU families detected from headers or explicitly selected raw loads. */
exports.BINARY_ARCHITECTURES = [
    "x86",
    "x86_64",
    "arm",
    "arm64",
    "mips",
    "6502",
    "riscv",
    "powerpc",
    "m68k",
];
/**
 * Families admitted only by explicit raw-binary selection. Header detection
 * never yields them, so detected targets and Evidence subjects exclude them.
 */
exports.RAW_ONLY_ARCHITECTURES = [
    "6502",
    "m68k",
];
/** Families whose parsed target variant carries `ElfFamilyMetadata`. */
exports.ELF_METADATA_ARCHITECTURES = [
    "mips",
    "riscv",
    "powerpc",
];
/** Families whose ISA and ABI need a separate ELF declaration to be admitted. */
var isElfMetadataArchitecture = function (architecture) {
    return exports.ELF_METADATA_ARCHITECTURES.includes(architecture);
};
exports.isElfMetadataArchitecture = isElfMetadataArchitecture;
/** Whether an executable target contains a thin or universal Mach-O image. */
var isMachOFormat = function (format) {
    return format === "mach-o" || format === "mach-o-universal";
};
exports.isMachOFormat = isMachOFormat;
