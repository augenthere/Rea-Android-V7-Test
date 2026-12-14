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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ghidraPinnedMipsLanguage = exports.ghidraMipsProfileParameters = exports.ghidraMipsSharedLimitations = exports.ghidraMipsRelocatableLimitations = exports.ghidraMipsSoftFloatLimitations = exports.ghidraMipsSoftFloatFailure = exports.isGhidraMipsSoftFloatTarget = exports.GHIDRA_MIPS_SOFT_FLOAT_STORAGE = exports.isLegacyMipsAdmission = exports.ghidraMipsUnsupportedReason = exports.ghidraMipsGnuAttributesUnsupportedReason = exports.ghidraMipsIncompleteDeclarationsReason = exports.ghidraMipsLanguageOverride = void 0;
var MIPS_FP_ABI_SOFT = 3;
var MIPS_ET_REL = 1;
var MIPS_ET_EXEC = 2;
var MIPS_ET_DYN = 3;
var MIPS16_HEADER_ASE = 0x04000000;
/** A distinct compressed shared-image shape; admission still checks every declaration. */
var isGhidraMips16SharedTarget = function (target) {
    return target.kind === "executable" &&
        target.architecture === "mips" &&
        target.mips.type === MIPS_ET_DYN &&
        (target.mips.flags & 0x0f000000) === MIPS16_HEADER_ASE;
};
/** Derive the verified MIPS32 import pin from this target's observed byte order. */
var ghidraMipsLanguageOverride = function (target) {
    return (isGhidraMips16SharedTarget(target) || hasLegacyMipsHeaderShape(target)) &&
        (0, exports.ghidraMipsUnsupportedReason)(target) === null &&
        target.architecture === "mips"
        ? {
            languageId: "MIPS:".concat(target.mips.byteOrder === "little" ? "LE" : "BE", ":32:default"),
            compilerSpecId: "default",
        }
        : undefined;
};
exports.ghidraMipsLanguageOverride = ghidraMipsLanguageOverride;
/**
 * Recordless legacy ELF32 MIPS admission: the header declares no ABI field and
 * carries no ABI flags record, so o32 is an analysis assumption derived from
 * ELF32/ET_EXEC structure, never a declared fact. Ghidra's header
 * auto-selection picks a 64-bit language for exactly these files, so the lane
 * pins the 32-bit language instead.
 */
var hasLegacyMipsHeaderShape = function (target) {
    if (target.kind !== "executable" ||
        target.architecture !== "mips" ||
        target.format !== "elf" ||
        target.mips === undefined)
        return false;
    var _a = target.mips, flags = _a.flags, abiFlags = _a.abiFlags, limitations = _a.limitations;
    var arch = flags & 0xf0000000;
    return (
    // The lane and its verification cover executable firmware images only;
    // recordless relocatable objects stay outside the inferred-o32 assumption.
    target.mips.elfClass === 32 &&
        target.mips.type === MIPS_ET_EXEC &&
        (arch === 0x50000000 || arch === 0x70000000) &&
        (flags & 0x0000f000) === 0 &&
        (flags & 0x20) === 0 &&
        // EF_MIPS_ABI_ON32 (bit 0x40) declares the old n32 ABI; it is not an
        // unspecified-ABI header and must not inherit the o32 assumption.
        (flags & 0x40) === 0 &&
        (flags & 0x100) === 0 &&
        // Undefined means the record was not inspected; only an inspected
        // absence establishes the recordless legacy admission. An inspection
        // that could not examine every declaration source stays unknown.
        abiFlags === null &&
        (limitations === undefined || limitations.length === 0));
};
/** Return a refusal for GNU ABI attributes this existing MIPS lane cannot model. */
/**
 * Every MIPS lane, including PSP, needs every ABI declaration source examined:
 * headers outside the captured file may hold declarations that would refuse it.
 */
var ghidraMipsIncompleteDeclarationsReason = function (metadata) {
    var _a, _b, _c;
    return ((_b = (_a = metadata.limitations) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0) > 0
        ? __spreadArray([
            "MIPS ABI declaration inspection is incomplete; unsupported attributes or conflicting declaration sources may remain unknown."
        ], ((_c = metadata.limitations) !== null && _c !== void 0 ? _c : []), true).join(" ")
        : null;
};
exports.ghidraMipsIncompleteDeclarationsReason = ghidraMipsIncompleteDeclarationsReason;
var ghidraMipsGnuAttributesUnsupportedReason = function (metadata) {
    var attributes = metadata.gnuAttributes;
    if (attributes === undefined)
        return "GNU MIPS ABI attribute inspection is unavailable; provider selection cannot treat it as absent.";
    if (attributes === null)
        return null;
    if (attributes.msa !== null && attributes.msa !== 0)
        return "The GNU MIPS MSA ABI attribute declares an unsupported or unknown vector argument ABI.";
    if (metadata.abiFlags === null &&
        attributes.fpAbi !== null &&
        attributes.fpAbi !== 0 &&
        attributes.fpAbi !== 1 &&
        attributes.fpAbi !== 5)
        return "Without a MIPS ABI flags record, the GNU floating-point ABI attribute must be absent, any, double-precision, or FPXX for the verified recordless lane.";
    return null;
};
exports.ghidraMipsGnuAttributesUnsupportedReason = ghidraMipsGnuAttributesUnsupportedReason;
/** Keep family recognition separate from the deliberately bounded Ghidra lane. */
var ghidraMipsUnsupportedReason = function (target) {
    var _a, _b, _c, _d, _e;
    if (target.kind !== "executable" || target.architecture !== "mips")
        return null;
    var metadata = target.mips;
    if (target.format !== "elf" || metadata === undefined)
        return "MIPS analysis requires ELF header metadata; a family name alone does not select an ISA or ABI.";
    var shared = isGhidraMips16SharedTarget(target);
    if (metadata.elfClass !== 32)
        return "This Ghidra MIPS lane supports ELF32 only; MIPS64 and n64 remain unsupported.";
    var gnuAttributesReason = (0, exports.ghidraMipsGnuAttributesUnsupportedReason)(metadata);
    if (gnuAttributesReason !== null)
        return gnuAttributesReason;
    if (metadata.type !== MIPS_ET_EXEC &&
        metadata.type !== MIPS_ET_REL &&
        !shared)
        return "This Ghidra MIPS lane supports ET_EXEC and ET_REL only; shared images and PSP PRX need separate load verification.";
    if ((metadata.flags & 0x0f000000) !== 0 && !shared)
        return "MIPS16, microMIPS and other ASE encodings are outside this standard-instruction MIPS lane.";
    if ((metadata.flags & 0x00ff0000) !== 0)
        return "Machine-specific MIPS variants, including PSP Allegrex, need a separately supported processor profile.";
    var arch = metadata.flags & 0xf0000000;
    if (arch !== 0x70000000 && arch !== 0x50000000)
        return "This Ghidra MIPS lane requires EF_MIPS_ARCH_32R2 or a recordless legacy EF_MIPS_ARCH_32 header; other ISA revisions need separate verification.";
    var recordlessShape = (metadata.flags & 0x0000f000) === 0 &&
        (metadata.flags & 0x20) === 0 &&
        metadata.abiFlags === null;
    if (recordlessShape) {
        if ((metadata.flags & 0x100) !== 0)
            return "EF_MIPS_32BITMODE declares code for a 64-bit processor in 32-bit mode; it is outside the recordless MIPS32 admission.";
        if ((metadata.flags & 0x40) !== 0)
            return "EF_MIPS_ABI_ON32 declares the n32 ABI; recordless headers carrying it are outside the recordless legacy admission.";
        if ((metadata.flags & 0x00000200) !== 0)
            return "EF_MIPS_FP64 requires separate verification of 64-bit floating-point register semantics in this Ghidra lane.";
        if ((metadata.flags & 0x00000400) !== 0)
            return "EF_MIPS_NAN2008 requires separate verification of NaN encoding semantics in this Ghidra lane.";
        if (hasLegacyMipsHeaderShape(target))
            return null;
        // A recordless relocatable object is not an incomplete inspection; the
        // lane is scoped to executable firmware images by design.
        if (metadata.type !== MIPS_ET_EXEC)
            return "The recordless legacy admission covers ET_EXEC firmware images only; recordless relocatable objects need their own verified build, and the declared-ABI lane requires an ABI flags record.";
        // The inspection could not examine every ABI declaration source, so the
        // recordless admission is not established for this header.
        return __spreadArray([
            "This recordless legacy admission requires a complete ABI-record inspection; ABI declarations in unavailable headers remain unknown."
        ], ((_a = metadata.limitations) !== null && _a !== void 0 ? _a : []), true).join(" ");
    }
    if ((metadata.flags & 0x0000f000) !== 0x00001000 ||
        (metadata.flags & 0x20) !== 0)
        return "This Ghidra MIPS lane requires an explicit o32 ABI or a recordless legacy header with an unspecified ABI; n32, EABI and mixed declarations remain unsupported.";
    if (arch !== 0x70000000)
        return "This Ghidra MIPS lane requires EF_MIPS_ARCH_32R2 for headers that declare an ABI; EF_MIPS_ARCH_32 headers are admitted only through the recordless legacy admission.";
    if ((metadata.flags & 0x00000200) !== 0)
        return "EF_MIPS_FP64 requires separate verification of 64-bit floating-point register semantics in this Ghidra lane.";
    if ((metadata.flags & 0x00000400) !== 0)
        return "EF_MIPS_NAN2008 requires separate verification of NaN encoding semantics in this Ghidra lane.";
    if (shared) {
        if ((metadata.flags & 0x40) !== 0)
            return "EF_MIPS_ABI_ON32 declares an unverified ABI for the MIPS16 shared-image lane.";
        var load = metadata.sharedLoad;
        if (load === undefined || load.status !== "complete")
            return "MIPS16 shared images require complete dynamic relocation inspection. ".concat((_b = load === null || load === void 0 ? void 0 : load.reason) !== null && _b !== void 0 ? _b : "The source declarations have not been inspected.");
        if (load.relocationTypes.some(function (type) { return type !== 0 && type !== 3; }))
            return "This MIPS16 shared-image lane verifies R_MIPS_NONE and R_MIPS_REL32 only; other dynamic relocation types require separate verification.";
        if (load.symbolRelativeCount !== 0)
            return "Symbol-bearing R_MIPS_REL32 is unsupported: Ghidra normalizes MIPS16 function addresses and can lose the source function-pointer mode tag. Symbol-index-zero REL32 is verified separately.";
    }
    var incomplete = (0, exports.ghidraMipsIncompleteDeclarationsReason)(metadata);
    if (incomplete !== null)
        return incomplete;
    var abi = metadata.abiFlags;
    if (shared && abi === null && ((_d = (_c = metadata.limitations) === null || _c === void 0 ? void 0 : _c.length) !== null && _d !== void 0 ? _d : 0) === 0)
        return null; // Inspected absence leaves FP semantics unknown, never inferred.
    if (abi === undefined || abi === null)
        return __spreadArray([
            "This Ghidra MIPS lane requires an inspected ABI flags record; header flags alone do not establish the floating-point ABI."
        ], ((_e = metadata.limitations) !== null && _e !== void 0 ? _e : []), true).join(" ");
    if (abi.version !== 0)
        return "This Ghidra MIPS lane requires ABI flags version 0; newer record semantics are unsupported.";
    if (abi.isaLevel !== 32 || abi.isaRevision !== 2)
        return "MIPS ABI flags must agree with the declared MIPS32r2 ISA.";
    if (abi.gprSize !== 1 || abi.cpr2Size !== 0)
        return "This Ghidra MIPS lane requires 32-bit GPRs and no CPR2; other register modes need separate verification.";
    var hardFloat = abi.cpr1Size === 1 && (abi.fpAbi === 1 || abi.fpAbi === 5);
    var softFloat = abi.cpr1Size === 0 && abi.fpAbi === MIPS_FP_ABI_SOFT;
    if (!hardFloat && !softFloat)
        return "This Ghidra MIPS lane admits double-precision or FPXX ABI declarations with 32-bit CPR1, or soft-float without CPR1; single-float, FP64 and unspecified modes need separate verification.";
    if (abi.isaExtension !== 0 || abi.ases !== (shared ? 0x400 : 0))
        return "MIPS ABI flags declare an ISA extension or ASE outside this profile's verified instruction declarations.";
    // MIPS_AFL_FLAGS1_ODDSPREG (bit 0) is the GCC and LLVM default for MIPS32 o32
    // whatever the FP ABI; soft-float objects from both carry it. With no CPR1 it
    // selects nothing, so it is accepted for soft-float as well as hard-float.
    if ((abi.flags1 & ~1) !== 0 || abi.flags2 !== 0)
        return "MIPS ABI flags contain unsupported general flags.";
    return null;
};
exports.ghidraMipsUnsupportedReason = ghidraMipsUnsupportedReason;
/** A legacy lane is established only after every MIPS declaration is admitted. */
var isLegacyMipsAdmission = function (target) {
    return hasLegacyMipsHeaderShape(target) &&
        (0, exports.ghidraMipsUnsupportedReason)(target) === null;
};
exports.isLegacyMipsAdmission = isLegacyMipsAdmission;
/** Soft-float prototype policy applied by ReaGhidraMipsSoftFloat.java after analysis. */
exports.GHIDRA_MIPS_SOFT_FLOAT_STORAGE = "o32-soft-float-prototype-v1";
/** Whether the admitted target declares the soft-float o32 ABI. */
var isGhidraMipsSoftFloatTarget = function (target) {
    var _a, _b;
    return target.kind === "executable" &&
        target.architecture === "mips" &&
        ((_b = (_a = target.mips) === null || _a === void 0 ? void 0 : _a.abiFlags) === null || _b === void 0 ? void 0 : _b.cpr1Size) === 0 &&
        target.mips.abiFlags.fpAbi === MIPS_FP_ABI_SOFT;
};
exports.isGhidraMipsSoftFloatTarget = isGhidraMipsSoftFloatTarget;
/** Fail closed unless soft-float storage ran exactly for soft-float targets. */
var ghidraMipsSoftFloatFailure = function (expected, report) {
    return expected === (report !== undefined)
        ? undefined
        : expected
            ? "The Ghidra session did not report the committed MIPS soft-float prototype."
            : "The Ghidra session reported MIPS soft-float storage that the profile did not commit.";
};
exports.ghidraMipsSoftFloatFailure = ghidraMipsSoftFloatFailure;
/** Keep REA's soft-float prototype distinct from Ghidra's hard-float o32 model. */
var ghidraMipsSoftFloatLimitations = function (expected, report) {
    return expected
        ? __spreadArray([
            "Soft-float o32: Ghidra's MIPS32 compiler specifications model hard-float o32 only. After analysis REA installs a program-specific `__rea_soft_float` prototype, derived from the default o32 model without its floating-point registers and rules, and assigns it to every function, external function and function-pointer definition whose declared types use float or double, so those values keep their types and use integer registers and stack slots."
        ], (report === undefined
            ? []
            : [
                "Soft-float prototype outcome: ".concat(report.functions, " functions and ").concat(report.definitions, " function-pointer definitions use __rea_soft_float."),
            ]), true) : [];
};
exports.ghidraMipsSoftFloatLimitations = ghidraMipsSoftFloatLimitations;
/** Ghidra-placed relocatable objects need coordinates and relocation caveats. */
var ghidraMipsRelocatableLimitations = function (target) {
    var _a;
    return target.kind === "executable" &&
        target.architecture === "mips" &&
        ((_a = target.mips) === null || _a === void 0 ? void 0 : _a.type) === MIPS_ET_REL
        ? [
            "Relocatable MIPS ELF: Ghidra assigns each allocated section an analysis address and applies the object's relocations there. Returned addresses are analysis coordinates, not the addresses a kernel or linker would choose at load time.",
            "Undefined symbols (for example kernel exports used by a module) are placed in Ghidra's EXTERNAL block; their definitions are outside this artifact. inspect_native_load_image reports each relocation with Ghidra's status; HI16 entries report PARTIAL because Ghidra applies them together with their paired LO16.",
        ]
        : [];
};
exports.ghidraMipsRelocatableLimitations = ghidraMipsRelocatableLimitations;
/** Shared-image results are analysis observations, not dynamic-loader execution. */
var ghidraMipsSharedLimitations = function (target) {
    return isGhidraMips16SharedTarget(target) && target.architecture === "mips"
        ? __spreadArray([
            "MIPS16 shared ELF: the endian-matched generic MIPS32 language uses the provider's per-address ISA_MODE context. The program language variant is not the instruction's encoding mode.",
            "Shared-image addresses are Ghidra analysis coordinates, not runtime addresses. The source bytes remain unchanged; inspect_native_load_image retains original relocation bytes, loaded memory bytes and provider relocation status. External GOT bindings remain unverified without their defining images."
        ], (target.mips.abiFlags === null
            ? [
                "No MIPS ABI flags record was found in the completely examined declaration tables. The header declares o32 but does not establish the floating-point ABI; the default compiler specification does not verify floating-point argument or return storage.",
            ]
            : []), true) : [];
};
exports.ghidraMipsSharedLimitations = ghidraMipsSharedLimitations;
/** Commit source ELF interpretation without confusing target ISA with host CPU. */
var ghidraMipsProfileParameters = function (target, languageOverride) {
    var _a;
    if (target.kind !== "executable" ||
        target.architecture !== "mips" ||
        target.mips === undefined)
        return {};
    var abi = target.mips.abiFlags;
    // A deliberate caller-selected language wins over the legacy pin; the pin
    // exists because header auto-selection misselects a 64-bit language.
    var legacy = (0, exports.isLegacyMipsAdmission)(target);
    var language = (0, exports.ghidraMipsLanguageOverride)(target);
    var pinnedLanguage = legacy && languageOverride === undefined && language !== undefined
        ? {
            language_id: language.languageId,
            compiler_spec_id: (_a = language.compilerSpecId) !== null && _a !== void 0 ? _a : "default",
            language_selection: "provider-pinned-v1",
        }
        : {};
    return __assign(__assign(__assign(__assign({ mips_elf: __assign(__assign(__assign(__assign({ elf_class: target.mips.elfClass, byte_order: target.mips.byteOrder, type: target.mips.type, flags: target.mips.flags }, (target.mips.limitations === undefined
            ? {}
            : { abi_flags_limitations: __spreadArray([], target.mips.limitations, true) })), { abi_flags: abi === undefined || abi === null
                ? null
                : {
                    version: abi.version,
                    isa_level: abi.isaLevel,
                    isa_revision: abi.isaRevision,
                    gpr_size: abi.gprSize,
                    cpr1_size: abi.cpr1Size,
                    cpr2_size: abi.cpr2Size,
                    fp_abi: abi.fpAbi,
                    isa_extension: abi.isaExtension,
                    ases: abi.ases,
                    flags1: abi.flags1,
                    flags2: abi.flags2,
                } }), (target.mips.gnuAttributes === undefined
            ? {}
            : {
                gnu_attributes: target.mips.gnuAttributes === null
                    ? null
                    : {
                        fp_abi: target.mips.gnuAttributes.fpAbi,
                        msa: target.mips.gnuAttributes.msa,
                    },
            })), (target.mips.sharedLoad === undefined
            ? {}
            : {
                shared_load: target.mips.sharedLoad.status === "complete"
                    ? {
                        status: "complete",
                        relocation_count: target.mips.sharedLoad.relocationCount,
                        relocation_types: __spreadArray([], target.mips.sharedLoad.relocationTypes, true),
                        symbol_relative_count: target.mips.sharedLoad.symbolRelativeCount,
                    }
                    : {
                        status: "unavailable",
                        reason: target.mips.sharedLoad.reason,
                    },
            })) }, ((0, exports.isGhidraMipsSoftFloatTarget)(target)
        ? { mips_soft_float_storage: exports.GHIDRA_MIPS_SOFT_FLOAT_STORAGE }
        : {})), { instruction_context_evidence: "per-address-isa-mode-v1", mips_support_lane: legacy
            ? "elf32-exec-arch32-legacy-pinned-v1"
            : isGhidraMips16SharedTarget(target)
                ? "elf32-dyn-o32-arch32r2-mips16-local-rel32-v1"
                : target.mips.type === MIPS_ET_REL
                    ? "elf32-rel-o32-arch32r2-standard-v1"
                    : "elf32-exec-o32-arch32r2-standard-v3" }), (legacy ? { mips_abi_basis: "inferred-o32-assumption-v1" } : {})), pinnedLanguage);
};
exports.ghidraMipsProfileParameters = ghidraMipsProfileParameters;
/** Read the provider-pinned import language back from a resolved legacy profile. */
var ghidraPinnedMipsLanguage = function (parameters) {
    if (parameters.language_selection !== "provider-pinned-v1")
        return undefined;
    var languageId = parameters.language_id;
    var compilerSpecId = parameters.compiler_spec_id;
    if (typeof languageId !== "string" || typeof compilerSpecId !== "string")
        return undefined;
    return compilerSpecId === "language-default"
        ? { languageId: languageId }
        : { languageId: languageId, compilerSpecId: compilerSpecId };
};
exports.ghidraPinnedMipsLanguage = ghidraPinnedMipsLanguage;
