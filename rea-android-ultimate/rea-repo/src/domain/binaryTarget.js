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
exports.parsePeCodeViewFromBuffer = exports.peRvaToFileOffset = exports.peDebugDirectoryEntry = exports.parseCodeViewData = exports.parsePeRecord = exports.parseExecutableHeader = void 0;
var result_js_1 = require("./result.js");
var elfFixedHeader_js_1 = require("./elfFixedHeader.js");
var dosMz_js_1 = require("./dosMz.js");
var peMachine_js_1 = require("./peMachine.js");
var machoContainer_js_1 = require("./apple/machoContainer.js");
/**
 * Parse supported executable headers without I/O. The caller supplies the host
 * architecture used for deterministic FAT Mach-O slice selection.
 */
var parseExecutableHeader = function (bytes, hostArchitecture, fileSize, mzWindowsHeaderSignature) {
    if (fileSize === void 0) { fileSize = bytes.length; }
    if (bytes.length >= 4 &&
        bytes.subarray(0, 4).equals(Buffer.from([0x7f, 0x45, 0x4c, 0x46])))
        return parseElf(bytes, fileSize);
    if (bytes.length >= 2 && bytes[0] === 0x4d && bytes[1] === 0x5a)
        return parseMz(bytes, fileSize, mzWindowsHeaderSignature);
    if (bytes.length < 8)
        return (0, result_js_1.err)("truncated or unsupported binary header");
    var magic = bytes.readUInt32BE(0);
    if ([0xfeedface, 0xfeedfacf, 0xcefaedfe, 0xcffaedfe].includes(magic))
        return parseThinMachO(bytes, magic, fileSize);
    var fatHeader = (0, machoContainer_js_1.readFatContainerHeader)(bytes, fileSize);
    if (fatHeader.state !== "not-fat")
        return parseFatMachO(bytes, hostArchitecture, fatHeader);
    return (0, result_js_1.err)("unsupported binary format");
};
exports.parseExecutableHeader = parseExecutableHeader;
var parseThinMachO = function (bytes, magic, fileSize) {
    var is64 = magic === 0xfeedfacf || magic === 0xcffaedfe;
    var headerSize = is64 ? 32 : 28;
    if (bytes.length < headerSize)
        return (0, result_js_1.err)("truncated Mach-O header: a ".concat(is64 ? 64 : 32, "-bit header needs ").concat(headerSize, " bytes; the file has ").concat(fileSize));
    var little = magic === 0xcefaedfe || magic === 0xcffaedfe;
    var read = function (offset) {
        return little ? bytes.readUInt32LE(offset) : bytes.readUInt32BE(offset);
    };
    var architecture = machArchitecture(read(4));
    if (architecture === undefined)
        return (0, result_js_1.err)("unsupported Mach-O architecture");
    var commandBytes = read(20);
    if (headerSize + commandBytes > fileSize)
        return (0, result_js_1.err)("truncated Mach-O load commands: the header declares ".concat(commandBytes, " bytes after its ").concat(headerSize, "-byte header; the file has ").concat(fileSize));
    return (0, result_js_1.ok)({
        format: "mach-o",
        architecture: architecture,
        availableArchitectures: [architecture],
    });
};
var parseFatMachO = function (bytes, host, header) {
    if (header.state === "needs-data")
        return (0, result_js_1.err)("truncated or invalid FAT architecture table");
    if (header.state === "malformed")
        return (0, result_js_1.err)(header.reason);
    var identityError = fatIdentityError(bytes, header);
    if (identityError !== null)
        return (0, result_js_1.err)(identityError);
    var architectures = [];
    var slices = new Map();
    for (var _i = 0, _a = header.slices; _i < _a.length; _i++) {
        var declaration = _a[_i];
        var architecture = machArchitecture(declaration.cpuType);
        if (architecture === undefined || architectures.includes(architecture))
            continue;
        architectures.push(architecture);
        slices.set(architecture, {
            offset: declaration.offset,
            size: declaration.size,
        });
    }
    var preferred = fatHostArchitecture(host);
    var slice = preferred === undefined ? undefined : slices.get(preferred);
    if (preferred === undefined || slice === undefined)
        return (0, result_js_1.err)("FAT binary has no host-compatible ".concat(host, " architecture"));
    var minimumHeaderSize = preferred === "arm64" || preferred === "x86_64" ? 32 : 28;
    if (slice.size < minimumHeaderSize)
        return (0, result_js_1.err)("FAT slice for ".concat(preferred, " is shorter than its Mach-O header"));
    return (0, result_js_1.ok)({
        format: "mach-o-universal",
        architecture: preferred,
        availableArchitectures: architectures,
        universalSlice: { offset: slice.offset, size: slice.size },
    });
};
var fatHostArchitecture = function (host) {
    switch (host) {
        case "arm64":
            return "arm64";
        case "x64":
            return "x86_64";
        case "ia32":
            return "x86";
        case "arm":
            return "arm";
        default:
            return undefined;
    }
};
var fatIdentityError = function (bytes, header) {
    var identity = (0, machoContainer_js_1.classifyFatContainerIdentity)(header, function (offset) {
        if (offset >= bytes.length)
            return undefined;
        if (offset + 4 > bytes.length)
            return null;
        return bytes.readUInt32BE(offset);
    });
    if (identity.state === "needs-slice-header")
        return "FAT slice identity is outside the bounded prefix";
    if (identity.state === "not-mach-o")
        return "FAT table does not identify a Mach-O image";
    if (identity.state === "malformed")
        return identity.reason;
    return null;
};
var parseElf = function (bytes, fileSize) {
    var fixedHeader = (0, elfFixedHeader_js_1.readElfFixedHeader)(bytes, fileSize);
    if (!fixedHeader.ok)
        return fixedHeader;
    var _a = fixedHeader.value, elfClass = _a.elfClass, byteOrder = _a.byteOrder;
    var little = byteOrder === "little";
    var machine = little ? bytes.readUInt16LE(18) : bytes.readUInt16BE(18);
    var architecture = elfArchitecture(machine);
    if (architecture === undefined)
        return (0, result_js_1.err)("unsupported ELF architecture");
    if (architecture === "mips" ||
        architecture === "riscv" ||
        architecture === "powerpc") {
        var flagsOffset = elfClass === 32 ? 36 : 48;
        var metadata = {
            elfClass: elfClass,
            byteOrder: little ? "little" : "big",
            type: little ? bytes.readUInt16LE(16) : bytes.readUInt16BE(16),
            flags: little
                ? bytes.readUInt32LE(flagsOffset)
                : bytes.readUInt32BE(flagsOffset),
        };
        if (architecture === "powerpc")
            return (0, result_js_1.ok)({
                format: "elf",
                architecture: architecture,
                availableArchitectures: [architecture],
                powerpc: metadata,
            });
        return architecture === "mips"
            ? (0, result_js_1.ok)({
                format: "elf",
                architecture: architecture,
                availableArchitectures: [architecture],
                mips: metadata,
            })
            : (0, result_js_1.ok)({
                format: "elf",
                architecture: architecture,
                availableArchitectures: [architecture],
                riscv: metadata,
            });
    }
    return (0, result_js_1.ok)({
        format: "elf",
        architecture: architecture,
        availableArchitectures: [architecture],
    });
};
var parseMz = function (bytes, fileSize, signatureAtOffset) {
    var windowsHeader = (0, dosMz_js_1.observeMzWindowsHeader)(bytes, fileSize, signatureAtOffset);
    if (windowsHeader.state === "header-needed" ||
        windowsHeader.state === "signature-needed")
        return (0, result_js_1.err)("Windows new-header pointer or signature is outside the bounded prefix");
    if (windowsHeader.state === "declared") {
        var offset = windowsHeader.offset;
        if (offset < 64 || offset > bytes.length - 24)
            return (0, result_js_1.err)("invalid or truncated Windows executable header in MZ image");
        if (["NE", "LE", "LX"].includes(windowsHeader.signature))
            return (0, result_js_1.err)("unsupported ".concat(windowsHeader.signature, " executable in MZ image"));
        if (windowsHeader.signature !== "PE")
            return (0, result_js_1.err)("invalid or truncated Windows executable header in MZ image");
        var codeView = (0, exports.parsePeCodeViewFromBuffer)(bytes, offset);
        return (0, exports.parsePeRecord)(bytes.subarray(offset), codeView);
    }
    var parsed = (0, dosMz_js_1.parseDosMzHeader)(bytes, fileSize, signatureAtOffset);
    return parsed.ok
        ? (0, result_js_1.ok)({
            format: "dos-mz",
            architecture: "x86",
            availableArchitectures: ["x86"],
        })
        : parsed;
};
/** Parse a bounded PE signature, COFF record, and optional header without I/O. */
var parsePeRecord = function (record, codeView) {
    if (record.length < 24 ||
        record.toString("binary", 0, 4) !== "PE\u0000\u0000")
        return (0, result_js_1.err)("invalid or truncated PE header");
    var machineType = record.readUInt16LE(4);
    var machine = (0, peMachine_js_1.decodePeMachine)(machineType);
    if (machine === undefined)
        return (0, result_js_1.err)("unsupported PE architecture (COFF machine 0x".concat(machineType.toString(16).padStart(4, "0"), ")"));
    var architecture = machine.architecture;
    var optionalHeaderSize = record.readUInt16LE(20);
    if (optionalHeaderSize > 4096 || record.length < 24 + optionalHeaderSize)
        return (0, result_js_1.err)("invalid or truncated PE optional header");
    var optionalHeader = record.subarray(24, 24 + optionalHeaderSize);
    var managed = peManagedStatus(optionalHeader, architecture);
    if (!managed.ok)
        return managed;
    if (machine.nativeOsOverride && !managed.value)
        return (0, result_js_1.err)("unsupported PE architecture");
    var characteristics = record.readUInt16LE(22);
    return (0, result_js_1.ok)(__assign({ format: "pe", peMachine: machineType, architecture: architecture, availableArchitectures: [architecture], executableRole: (characteristics & 0x0002) === 0
            ? "non-executable"
            : (characteristics & 0x2000) === 0
                ? "application"
                : "shared-library", managed: managed.value }, (codeView !== undefined ? { codeView: codeView } : {})));
};
exports.parsePeRecord = parsePeRecord;
/** Parse CodeView record data (RSDS or NB10) from raw data bytes. */
var parseCodeViewData = function (buffer, sizeOfData) {
    var _a;
    if (sizeOfData < 16 || buffer.length < 16)
        return undefined;
    var magic = buffer.subarray(0, 4).toString("binary");
    var pathOffset = magic === "RSDS" ? 24 : magic === "NB10" ? 16 : undefined;
    if (pathOffset === undefined ||
        sizeOfData <= pathOffset ||
        buffer.length <= pathOffset)
        return undefined;
    var end = buffer.indexOf(0, pathOffset);
    if (end <= pathOffset || end >= sizeOfData)
        return undefined;
    var pdbPath = buffer.toString("utf8", pathOffset, end);
    var pdbFileName = (_a = pdbPath.split(/[/\\]/u).pop()) !== null && _a !== void 0 ? _a : pdbPath;
    if (magic === "RSDS" && sizeOfData >= 24 && buffer.length >= 24) {
        var part1 = buffer.readUInt32LE(4).toString(16).padStart(8, "0");
        var part2 = buffer.readUInt16LE(8).toString(16).padStart(4, "0");
        var part3 = buffer.readUInt16LE(10).toString(16).padStart(4, "0");
        var part4 = buffer.subarray(12, 14).toString("hex");
        var part5 = buffer.subarray(14, 20).toString("hex");
        var guid = "".concat(part1, "-").concat(part2, "-").concat(part3, "-").concat(part4, "-").concat(part5);
        var age = buffer.readUInt32LE(20);
        return { pdbPath: pdbPath, pdbFileName: pdbFileName, guid: guid, age: age };
    }
    if (magic === "NB10") {
        var age = buffer.readUInt32LE(12);
        return { pdbPath: pdbPath, pdbFileName: pdbFileName, guid: null, age: age };
    }
    return undefined;
};
exports.parseCodeViewData = parseCodeViewData;
/** Locate the debug directory RVA and size from a PE optional header. */
var peDebugDirectoryEntry = function (optionalHeader) {
    if (optionalHeader.length < 2)
        return undefined;
    var magic = optionalHeader.readUInt16LE(0);
    if (magic !== 0x10b && magic !== 0x20b)
        return undefined;
    var directoryOffset = magic === 0x20b ? 112 : 96;
    var directoryCountOffset = directoryOffset - 4;
    if (optionalHeader.length < directoryCountOffset + 4)
        return undefined;
    var directoryCount = optionalHeader.readUInt32LE(directoryCountOffset);
    if (directoryCount <= 6)
        return undefined;
    var debugEntryOffset = directoryOffset + 6 * 8;
    if (optionalHeader.length < debugEntryOffset + 8)
        return undefined;
    var debugRva = optionalHeader.readUInt32LE(debugEntryOffset);
    var debugSize = optionalHeader.readUInt32LE(debugEntryOffset + 4);
    if (debugRva === 0 || debugSize < 28)
        return undefined;
    return {
        debugRva: debugRva,
        debugSize: debugSize,
        sizeOfHeaders: optionalHeader.readUInt32LE(60),
    };
};
exports.peDebugDirectoryEntry = peDebugDirectoryEntry;
/** Translate an RVA to an absolute file offset using the PE section table. */
var peRvaToFileOffset = function (rva, sectionTable, numberOfSections, sizeOfHeaders, size) {
    if (size === void 0) { size = 1; }
    if (rva < sizeOfHeaders && size <= sizeOfHeaders - rva)
        return rva;
    for (var i = 0; i < numberOfSections; i++) {
        var offset = i * 40;
        if (sectionTable.length < offset + 40)
            break;
        var virtualAddress = sectionTable.readUInt32LE(offset + 12);
        var sizeOfRawData = sectionTable.readUInt32LE(offset + 16);
        var pointerToRawData = sectionTable.readUInt32LE(offset + 20);
        if (pointerToRawData > 0 &&
            rva >= virtualAddress &&
            rva - virtualAddress < sizeOfRawData &&
            size <= sizeOfRawData - (rva - virtualAddress)) {
            return pointerToRawData + (rva - virtualAddress);
        }
    }
    return undefined;
};
exports.peRvaToFileOffset = peRvaToFileOffset;
/** Parse CodeView metadata from a bounded in-memory PE image buffer. */
var parsePeCodeViewFromBuffer = function (fileBytes, peOffset) {
    if (fileBytes.length < peOffset + 24)
        return undefined;
    var numberOfSections = fileBytes.readUInt16LE(peOffset + 6);
    var optionalHeaderSize = fileBytes.readUInt16LE(peOffset + 20);
    if (optionalHeaderSize > 4096 ||
        fileBytes.length < peOffset + 24 + optionalHeaderSize)
        return undefined;
    var optionalHeader = fileBytes.subarray(peOffset + 24, peOffset + 24 + optionalHeaderSize);
    var debugDir = (0, exports.peDebugDirectoryEntry)(optionalHeader);
    if (debugDir === undefined)
        return undefined;
    var sectionTableOffset = peOffset + 24 + optionalHeaderSize;
    var sectionTableSize = numberOfSections * 40;
    if (fileBytes.length < sectionTableOffset + sectionTableSize)
        return undefined;
    var sectionTable = fileBytes.subarray(sectionTableOffset, sectionTableOffset + sectionTableSize);
    var debugFileOffset = (0, exports.peRvaToFileOffset)(debugDir.debugRva, sectionTable, numberOfSections, debugDir.sizeOfHeaders, Math.min(debugDir.debugSize, 4096));
    if (debugFileOffset === undefined || fileBytes.length < debugFileOffset + 28)
        return undefined;
    var maxDebugBytes = Math.min(debugDir.debugSize, fileBytes.length - debugFileOffset);
    var numEntries = Math.floor(maxDebugBytes / 28);
    for (var j = 0; j < numEntries; j++) {
        var entryOffset = debugFileOffset + j * 28;
        var type = fileBytes.readUInt32LE(entryOffset + 12);
        if (type !== 2)
            continue; // IMAGE_DEBUG_TYPE_CODEVIEW
        var sizeOfData = fileBytes.readUInt32LE(entryOffset + 16);
        var pointerToRawData = fileBytes.readUInt32LE(entryOffset + 24);
        if (pointerToRawData === 0) {
            var addressOfRawData = fileBytes.readUInt32LE(entryOffset + 20);
            var mapped = (0, exports.peRvaToFileOffset)(addressOfRawData, sectionTable, numberOfSections, debugDir.sizeOfHeaders, Math.min(sizeOfData, 4096));
            if (mapped === undefined)
                continue;
            pointerToRawData = mapped;
        }
        if (sizeOfData < 16 ||
            fileBytes.length < pointerToRawData + Math.min(sizeOfData, 24))
            continue;
        var codeViewData = fileBytes.subarray(pointerToRawData, Math.min(fileBytes.length, pointerToRawData + sizeOfData));
        var parsed = (0, exports.parseCodeViewData)(codeViewData, sizeOfData);
        if (parsed !== undefined)
            return parsed;
    }
    return undefined;
};
exports.parsePeCodeViewFromBuffer = parsePeCodeViewFromBuffer;
var peManagedStatus = function (optionalHeader, architecture) {
    if (optionalHeader.length < 2)
        return (0, result_js_1.err)("truncated PE optional header");
    var magic = optionalHeader.readUInt16LE(0);
    var expectedMagic = architecture === "x86_64" || architecture === "arm64" ? 0x20b : 0x10b;
    if (magic !== expectedMagic)
        return (0, result_js_1.err)("PE optional-header magic does not match its architecture");
    var directoryOffset = magic === 0x20b ? 112 : 96;
    var directoryCountOffset = directoryOffset - 4;
    if (optionalHeader.length < directoryCountOffset + 4)
        return (0, result_js_1.err)("truncated PE optional header");
    var directoryCount = optionalHeader.readUInt32LE(directoryCountOffset);
    var requiredBytes = directoryOffset + directoryCount * 8;
    if (!Number.isSafeInteger(requiredBytes) ||
        requiredBytes > optionalHeader.length)
        return (0, result_js_1.err)("truncated PE data-directory table");
    if (directoryCount <= 14)
        return (0, result_js_1.ok)(false);
    var cliDirectory = directoryOffset + 14 * 8;
    return (0, result_js_1.ok)(optionalHeader.readUInt32LE(cliDirectory) !== 0 ||
        optionalHeader.readUInt32LE(cliDirectory + 4) !== 0);
};
var machArchitecture = function (cpu) {
    switch (cpu) {
        case 7:
            return "x86";
        case 0x01000007:
            return "x86_64";
        case 12:
            return "arm";
        case 0x0100000c:
            return "arm64";
    }
    return undefined;
};
var elfArchitecture = function (machine) {
    switch (machine) {
        case 3:
            return "x86";
        case 62:
            return "x86_64";
        case 8: // EM_MIPS: ISA, ABI and byte order remain separate ELF facts.
            return "mips";
        case 20: // EM_PPC; byte order and processor variant remain ELF declarations.
            return "powerpc";
        case 40:
            return "arm";
        case 183:
            return "arm64";
        case 243: // EM_RISCV: XLEN, byte order and e_flags remain separate ELF facts.
            return "riscv";
    }
    return undefined;
};
