"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ghidraRiscvLimitations = exports.ghidraRiscvProfileParameters = exports.ghidraRiscvLanguageOverride = exports.ghidraRiscvUnsupportedReason = void 0;
/**
 * Ghidra's generic RISC-V languages model the double-float ABI: the shipped
 * `riscv.ldefs` maps `RISCV:LE:{32,64}:default` to the `riscv{32,64}-fp.cspec`
 * compiler specification. Soft, single and quad ABI declarations therefore need
 * their own verification rather than inheriting this lane.
 */
var EF_RISCV_RVC = 0x0001;
var EF_RISCV_FLOAT_ABI = 0x0006;
var EF_RISCV_FLOAT_ABI_DOUBLE = 0x0004;
var EF_RISCV_RVE = 0x0008;
var EF_RISCV_TSO = 0x0010;
var ET_REL = 1;
var ET_EXEC = 2;
var ET_DYN = 3;
/**
 * Bits this lane reads. Anything else in `e_flags` — reserved today or defined by
 * a newer psABI — is refused rather than assumed compatible.
 */
var EF_RISCV_DECLARED_BITS = EF_RISCV_RVC | EF_RISCV_FLOAT_ABI;
/** Header declarations outside the verified generic-language lane. */
var riscvUnsupportedFloatAbi = function (abi) {
    return abi === 0
        ? "unspecified (soft-float convention)"
        : abi === 0x0002
            ? "single-float"
            : "quad-float";
};
/**
 * Keep family recognition separate from the deliberately bounded Ghidra lane.
 *
 * Ghidra 12.1.4 selects `RISCV:LE:32:AndeStar_v5` for an ordinary RV32 ELF: its
 * `riscv.opinion` pins `variant="default"` for the 64-bit constraint and leaves
 * the 32-bit one with the comment that the loader "must choose between 'default'
 * and 'AndeStar' variants". The lane therefore pins the language instead of
 * accepting the header-based guess.
 */
var ghidraRiscvUnsupportedReason = function (target) {
    if (target.kind !== "executable" || target.architecture !== "riscv")
        return null;
    var metadata = target.riscv;
    if (target.format !== "elf")
        return "RISC-V analysis requires ELF header metadata; a family name alone does not select an ISA or ABI.";
    if (metadata.byteOrder !== "little")
        return "This Ghidra RISC-V lane supports little-endian images only; Ghidra 12.1.4 ships no big-endian RISC-V language.";
    if (metadata.elfClass !== 32 && metadata.elfClass !== 64)
        return "This Ghidra RISC-V lane requires ELF32 or ELF64; the class decides which generic language is pinned.";
    if ((metadata.flags & EF_RISCV_RVE) !== 0)
        return "EF_RISCV_RVE declares the embedded 15-register ABI, which needs its own processor specification and compiler verification.";
    if ((metadata.flags & EF_RISCV_TSO) !== 0)
        return "EF_RISCV_TSO declares the total-store-order memory model; this lane verifies the baseline model only.";
    if (metadata.type !== ET_EXEC)
        return "This Ghidra RISC-V lane supports fixed-address ET_EXEC only; ".concat(metadata.type === ET_REL
            ? "relocatable"
            : metadata.type === ET_DYN
                ? "shared and position-independent"
                : "e_type ".concat(metadata.type), " images need separate load verification. ET_EXEC alone does not establish static linkage, which this lane does not inspect.");
    var abi = metadata.flags & EF_RISCV_FLOAT_ABI;
    if (abi !== EF_RISCV_FLOAT_ABI_DOUBLE)
        return "This Ghidra RISC-V lane requires the EF_RISCV_FLOAT_ABI_DOUBLE declaration (".concat(riscvUnsupportedFloatAbi(abi), " observed); the pinned generic language uses the double-float compiler specification.");
    var unsupportedFlags = (metadata.flags & ~EF_RISCV_DECLARED_BITS) >>> 0;
    if (unsupportedFlags !== 0)
        return "RISC-V e_flags declares bits outside the verified lane (0x".concat(unsupportedFlags.toString(16), "); reserved or newer declarations are not treated as compatible with this profile.");
    return null;
};
exports.ghidraRiscvUnsupportedReason = ghidraRiscvUnsupportedReason;
/** Pin a language only for declarations admitted by the same lane boundary. */
var ghidraRiscvLanguageOverride = function (target) {
    return target.kind === "executable" &&
        target.architecture === "riscv" &&
        (0, exports.ghidraRiscvUnsupportedReason)(target) === null
        ? {
            languageId: "RISCV:LE:".concat(target.riscv.elfClass, ":default"),
            compilerSpecId: "gcc",
        }
        : undefined;
};
exports.ghidraRiscvLanguageOverride = ghidraRiscvLanguageOverride;
/** Commit source ELF interpretation without confusing target ISA with host CPU. */
var ghidraRiscvProfileParameters = function (target) {
    return target.kind === "executable" &&
        target.architecture === "riscv" &&
        target.riscv !== undefined
        ? {
            riscv_elf: {
                elf_class: target.riscv.elfClass,
                byte_order: target.riscv.byteOrder,
                type: target.riscv.type,
                flags: target.riscv.flags,
                float_abi_double: (target.riscv.flags & EF_RISCV_FLOAT_ABI) ===
                    EF_RISCV_FLOAT_ABI_DOUBLE,
                rvc_declared: (target.riscv.flags & EF_RISCV_RVC) !== 0,
                rve_declared: (target.riscv.flags & EF_RISCV_RVE) !== 0,
                tso_declared: (target.riscv.flags & EF_RISCV_TSO) !== 0,
            },
            riscv_support_lane: target.riscv.elfClass === 32
                ? "elf32-exec-le-double-float-generic-v1"
                : "elf64-exec-le-double-float-generic-v1",
        }
        : {};
};
exports.ghidraRiscvProfileParameters = ghidraRiscvProfileParameters;
/** The pinned language is an analysis convention, not proof of the producer. */
var ghidraRiscvLimitations = function (target) {
    return target.kind === "executable" && target.architecture === "riscv"
        ? [
            "RISC-V ELF: REA pins Ghidra's generic `RISCV:LE:".concat(target.riscv.elfClass, ":default` language with the `gcc` compiler specification instead of accepting the loader's header-based choice, which selects `RISCV:LE:32:AndeStar_v5` for ordinary RV32 images on Ghidra 12.1.4."),
            "The pinned generic language models the double-float ABI declared by `e_flags`; the declaration is recorded as an ELF fact and is not evidence of the original compiler or of verified instruction semantics.",
            "Admission reads `e_type` only: a fixed-address ET_EXEC declaration does not establish static linkage, and program headers (`PT_INTERP`, dynamic dependencies) are not inspected by this lane.",
        ]
        : [];
};
exports.ghidraRiscvLimitations = ghidraRiscvLimitations;
