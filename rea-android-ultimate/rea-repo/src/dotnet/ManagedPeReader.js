"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.readManagedPeLayout = exports.managedCliIsMixedClrNative = exports.managedCli32BitRequirement = void 0;
var peMachine_js_1 = require("../domain/peMachine.js");
var ManagedReaderFailure_js_1 = require("./ManagedReaderFailure.js");
/**
 * How the CLI header constrains process bitness. 32BITREQUIRED and
 * 32BITPREFERRED are one two-bit field: required alone is x86-only, both set
 * is platform-neutral code that prefers a 32-bit process, and preferred alone
 * is reserved and constrains nothing.
 */
var managedCli32BitRequirement = function (flags) {
    var pair = flags & 131074;
    if (pair === 2)
        return "required";
    return pair === 131074 ? "preferred" : "none";
};
exports.managedCli32BitRequirement = managedCli32BitRequirement;
/**
 * crossgen2 clears ILONLY on ReadyToRun output, so only a clear ILONLY flag
 * without the ReadyToRun signature marks mixed CLR/native code.
 */
var managedCliIsMixedClrNative = function (cli) {
    return (cli.flags & 1) === 0 && !cli.readyToRunSignature;
};
exports.managedCliIsMixedClrNative = managedCliIsMixedClrNative;
var requireRange = function (bytes, offset, length, scope) {
    if (!Number.isSafeInteger(offset) ||
        !Number.isSafeInteger(length) ||
        offset < 0 ||
        length < 0 ||
        offset > bytes.length - length)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-directory", scope, "".concat(scope, " leaves the artifact byte range"), Number.isSafeInteger(offset) && offset >= 0 ? offset : null);
};
var add = function (left, right, scope) {
    var result = left + right;
    if (!Number.isSafeInteger(result) || result < left)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-directory", scope, "".concat(scope, " offset arithmetic overflowed"), left);
    return result;
};
var architectureFor = function (machine, managed) {
    var decoded = (0, peMachine_js_1.decodePeMachine)(machine);
    if (decoded === undefined || (decoded.nativeOsOverride && !managed))
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-directory", "pe.machine", "Unsupported PE machine 0x".concat(machine.toString(16).padStart(4, "0")));
    return decoded.architecture;
};
/** Resolve one section identity for both exact reads and available-byte queries. */
var resolveRva = function (mapping) {
    var bytes = mapping.bytes, sections = mapping.sections, rva = mapping.rva, size = mapping.size, scope = mapping.scope;
    if (!Number.isSafeInteger(rva) ||
        !Number.isSafeInteger(size) ||
        rva < 0 ||
        size < 0 ||
        rva > 4294967295 ||
        (size > 0 && size > 4294967296 - rva))
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-directory", scope, "".concat(scope, " has an invalid RVA range"));
    // VirtualSize owns RVA containment; raw size also includes alignment padding.
    var selected = sections.find(function (section) {
        var within = rva - section.virtualAddress;
        return (section.virtualSize > 0 &&
            within >= 0 &&
            within < section.virtualSize &&
            size <= section.virtualSize - within);
    });
    if (selected === undefined)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-directory", scope, "".concat(scope, " RVA is not covered by one PE section"));
    for (var _i = 0, sections_1 = sections; _i < sections_1.length; _i++) {
        var section = sections_1[_i];
        if (section === selected || section.virtualSize === 0)
            continue;
        var end = section.virtualAddress + section.virtualSize;
        var intersects = size === 0
            ? rva >= section.virtualAddress && rva < end
            : rva < end && rva + size > section.virtualAddress;
        if (intersects)
            throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-directory", scope, "".concat(scope, " RVA range has ambiguous overlapping PE section mappings"));
    }
    var within = rva - selected.virtualAddress;
    if (within > selected.rawSize || size > selected.rawSize - within)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-directory", scope, "".concat(scope, " occupies virtual bytes without file-backed data"));
    var offset = add(selected.rawOffset, within, scope);
    requireRange(bytes, offset, size, scope);
    var available = Math.min(selected.virtualSize - within, selected.rawSize - within, bytes.length - offset, 4294967296 - rva);
    // A future overlap ends the uniquely mapped extent even if the current byte is unique.
    for (var _a = 0, sections_2 = sections; _a < sections_2.length; _a++) {
        var section = sections_2[_a];
        if (section !== selected &&
            section.virtualAddress > rva &&
            section.virtualSize > 0)
            available = Math.min(available, section.virtualAddress - rva);
    }
    return { offset: offset, available: available };
};
var mapRva = function (mapping) {
    return mapping.rva === 0 && mapping.size === 0 ? 0 : resolveRva(mapping).offset;
};
var readDirectory = function (bytes, offset) {
    requireRange(bytes, offset, 8, "pe.data-directory");
    return {
        rva: bytes.readUInt32LE(offset),
        size: bytes.readUInt32LE(offset + 4),
    };
};
var readCliHeader = function (bytes, sections, directory) {
    if (directory.size < 72)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-cli-header", "cli.header", "CLI header is shorter than the required 72 bytes");
    var offset = mapRva({
        bytes: bytes,
        sections: sections,
        rva: directory.rva,
        size: 72,
        scope: "cli.header",
    });
    var headerSize = bytes.readUInt32LE(offset);
    if (headerSize < 72 || headerSize > directory.size)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-cli-header", "cli.header", "CLI header size is outside its PE data directory", offset);
    var metadata = readDirectory(bytes, offset + 8);
    if (metadata.rva === 0 || metadata.size === 0)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-cli-header", "cli.metadata", "CLI metadata directory is absent", offset + 8);
    var flags = bytes.readUInt32LE(offset + 16);
    var managedNativeHeader = readDirectory(bytes, offset + 64);
    var readyToRunSignature = false;
    if (managedNativeHeader.rva !== 0 && managedNativeHeader.size >= 4) {
        var nativeOffset = mapRva({
            bytes: bytes,
            sections: sections,
            rva: managedNativeHeader.rva,
            size: 4,
            scope: "cli.managed-native-header",
        });
        readyToRunSignature = bytes.readUInt32LE(nativeOffset) === 5395538;
    }
    return {
        headerOffset: offset,
        headerSize: headerSize,
        runtimeMajor: bytes.readUInt16LE(offset + 4),
        runtimeMinor: bytes.readUInt16LE(offset + 6),
        metadata: metadata,
        flags: flags,
        entryPoint: bytes.readUInt32LE(offset + 20),
        resources: readDirectory(bytes, offset + 24),
        strongName: readDirectory(bytes, offset + 32),
        managedNativeHeader: managedNativeHeader,
        readyToRunSignature: readyToRunSignature,
    };
};
var readCoffHeader = function (bytes) {
    var peOffset = bytes.readUInt32LE(0x3c);
    requireRange(bytes, peOffset, 24, "pe.coff-header");
    if (bytes.readUInt32LE(peOffset) !== 17744)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-directory", "pe.signature", "PE signature is invalid", peOffset);
    var coff = peOffset + 4;
    var machine = bytes.readUInt16LE(coff);
    var sectionCount = bytes.readUInt16LE(coff + 2);
    if (sectionCount === 0)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-directory", "pe.sections", "PE section count must be positive", coff + 2);
    var optionalSize = bytes.readUInt16LE(coff + 16);
    var characteristics = bytes.readUInt16LE(coff + 18);
    return { coff: coff, machine: machine, sectionCount: sectionCount, optionalSize: optionalSize, characteristics: characteristics };
};
var readOptionalHeader = function (bytes, coff) {
    var optionalOffset = coff.coff + 20;
    requireRange(bytes, optionalOffset, coff.optionalSize, "pe.optional-header");
    if (coff.optionalSize < 96)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-directory", "pe.optional-header", "PE optional header is too short", optionalOffset);
    var magic = bytes.readUInt16LE(optionalOffset);
    var optionalHeader = magic === 0x010b ? "pe32" : magic === 0x020b ? "pe32-plus" : undefined;
    if (optionalHeader === undefined)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-directory", "pe.optional-header", "PE optional header magic is unsupported", optionalOffset);
    return {
        optionalOffset: optionalOffset,
        optionalHeader: optionalHeader,
        directoryCountOffset: optionalOffset + (optionalHeader === "pe32" ? 92 : 108),
        directoryOffset: optionalOffset + (optionalHeader === "pe32" ? 96 : 112),
    };
};
var readSections = function (bytes, coff, optional) {
    var sectionOffset = add(optional.optionalOffset, coff.optionalSize, "pe.sections");
    requireRange(bytes, sectionOffset, coff.sectionCount * 40, "pe.sections");
    var sections = [];
    for (var index = 0; index < coff.sectionCount; index += 1) {
        var offset = sectionOffset + index * 40;
        var section = {
            virtualSize: bytes.readUInt32LE(offset + 8),
            virtualAddress: bytes.readUInt32LE(offset + 12),
            rawSize: bytes.readUInt32LE(offset + 16),
            rawOffset: bytes.readUInt32LE(offset + 20),
        };
        if (section.rawSize > 0)
            requireRange(bytes, section.rawOffset, section.rawSize, "pe.section-data");
        sections.push(section);
    }
    return sections;
};
var readCliDirectory = function (bytes, coff, optional) {
    var countOffset = optional.directoryCountOffset - optional.optionalOffset;
    if (countOffset + 4 > coff.optionalSize)
        return {
            kind: "unreadable",
            issue: {
                code: "invalid-directory",
                scope: "pe.optional-header",
                detail: "PE optional header does not contain its directory count",
                offset: optional.directoryCountOffset,
            },
        };
    var directoryCount = bytes.readUInt32LE(optional.directoryCountOffset);
    if (directoryCount <= 14)
        return { kind: "absent" };
    var availableDirectoryCount = Math.floor((coff.optionalSize - (optional.directoryOffset - optional.optionalOffset)) /
        8);
    if (availableDirectoryCount < 15)
        return {
            kind: "unreadable",
            issue: {
                code: "invalid-directory",
                scope: "pe.data-directories",
                detail: "PE data-directory count exceeds the optional-header extent",
                offset: optional.directoryCountOffset,
            },
        };
    var directory = readDirectory(bytes, optional.directoryOffset + 14 * 8);
    return directory.rva !== 0 || directory.size !== 0
        ? { kind: "present", directory: directory }
        : { kind: "absent" };
};
/** Parse the file-backed PE and CLI layout without loading target code. */
var readManagedPeLayout = function (bytes) {
    requireRange(bytes, 0, 64, "pe.dos-header");
    if (bytes[0] !== 0x4d || bytes[1] !== 0x5a)
        throw (0, ManagedReaderFailure_js_1.managedFailure)("invalid-directory", "pe.dos-header", "Artifact does not start with an MZ header", 0);
    var coff = readCoffHeader(bytes);
    var optional = readOptionalHeader(bytes, coff);
    var sections = readSections(bytes, coff, optional);
    var cliDirectoryRead = readCliDirectory(bytes, coff, optional);
    var cliDirectoryState = cliDirectoryRead.kind;
    var cli = null;
    var cliIssue = cliDirectoryRead.kind === "unreadable" ? cliDirectoryRead.issue : null;
    if (cliDirectoryRead.kind === "present") {
        try {
            cli = readCliHeader(bytes, sections, cliDirectoryRead.directory);
        }
        catch (cause) {
            if (!(cause instanceof ManagedReaderFailure_js_1.ManagedReaderFailure))
                throw cause;
            cliIssue = cause.issue;
        }
    }
    return {
        machine: coff.machine,
        architecture: architectureFor(coff.machine, cliDirectoryState !== "absent"),
        optionalHeader: optional.optionalHeader,
        sectionCount: coff.sectionCount,
        characteristics: coff.characteristics,
        sections: sections,
        cli: cli,
        cliDirectoryState: cliDirectoryState,
        cliIssue: cliIssue,
        rvaToOffset: function (rva, size, scope) {
            return mapRva({ bytes: bytes, sections: sections, rva: rva, size: size, scope: scope });
        },
        rvaAvailableBytes: function (rva, scope) {
            return resolveRva({ bytes: bytes, sections: sections, rva: rva, size: 1, scope: scope }).available;
        },
    };
};
exports.readManagedPeLayout = readManagedPeLayout;
