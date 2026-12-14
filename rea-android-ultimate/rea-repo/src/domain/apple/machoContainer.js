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
exports.validateFatSliceIdentity = exports.inspectFatSliceRange = exports.validateFatSlice = exports.readFatSliceDeclarations = exports.classifyFatContainerIdentity = exports.readFatContainerHeader = void 0;
var jvmClassFile_js_1 = require("./jvmClassFile.js");
var FAT_MAGIC = 0xcafebabe;
var FAT_MAGIC_64 = 0xcafebabf;
var FAT_CIGAM = 0xbebafeca;
var FAT_CIGAM_64 = 0xbfbafeca;
var MAX_FAT_ARCHITECTURES = 128;
var KNOWN_MACHO_CPU_TYPES = [
    7, 0x01000007, 12, 0x0100000c, 0x0200000c, 18, 0x01000012,
];
var MACHO_HEADER_MAGICS = [
    0xfeedface, 0xfeedfacf, 0xcefaedfe, 0xcffaedfe,
];
/** Parse a bounded FAT header and table without treating the magic alone as proof. */
var readFatContainerHeader = function (bytes, fileSize) {
    if (bytes.byteLength < 4)
        return { state: "not-fat" };
    var view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    var magic = view.getUint32(0, false);
    if (![FAT_MAGIC, FAT_MAGIC_64, FAT_CIGAM, FAT_CIGAM_64].includes(magic))
        return { state: "not-fat" };
    if (!Number.isSafeInteger(fileSize) || fileSize < bytes.byteLength)
        return {
            state: "malformed",
            reason: "FAT file size is invalid or contradicts retained bytes",
        };
    if (bytes.byteLength === fileSize && (0, jvmClassFile_js_1.isJvmClassFile)(bytes))
        return { state: "not-fat" };
    if (bytes.byteLength < 8) {
        return fileSize < 8
            ? { state: "malformed", reason: "FAT header is truncated" }
            : { state: "needs-data", requiredBytes: 8 };
    }
    var littleEndian = magic === FAT_CIGAM || magic === FAT_CIGAM_64;
    var wide = magic === FAT_MAGIC_64 || magic === FAT_CIGAM_64;
    var count = view.getUint32(4, littleEndian);
    if (count === 0)
        return {
            state: "malformed",
            reason: "FAT header declares no architectures",
        };
    if (count > MAX_FAT_ARCHITECTURES)
        return { state: "not-fat" };
    var tableEnd = 8 + count * (wide ? 32 : 20);
    if (tableEnd > fileSize)
        return { state: "not-fat" };
    if (tableEnd > bytes.byteLength)
        return { state: "needs-data", requiredBytes: tableEnd };
    var declarations = (0, exports.readFatSliceDeclarations)(bytes.subarray(8, tableEnd), {
        count: count,
        wide: wide,
        littleEndian: littleEndian,
    });
    return declarations.status === "parsed"
        ? {
            state: "parsed",
            magic: magic,
            count: count,
            wide: wide,
            littleEndian: littleEndian,
            tableEnd: tableEnd,
            slices: declarations.slices,
            rangeIssues: declarations.slices.map(function (slice) {
                return (0, exports.inspectFatSliceRange)(slice, fileSize, tableEnd);
            }),
        }
        : { state: "malformed", reason: declarations.reason };
};
exports.readFatContainerHeader = readFatContainerHeader;
/** Confirm FAT identity from architecture records and observed slice headers. */
var classifyFatContainerIdentity = function (header, sliceHeaderAt) {
    var hasKnownCpu = header.slices.some(function (_a) {
        var cpuType = _a.cpuType;
        return KNOWN_MACHO_CPU_TYPES.includes(cpuType);
    });
    var invalidRange = header.rangeIssues.find(function (issue) { return issue !== null; });
    if (hasKnownCpu)
        return invalidRange === undefined
            ? { state: "mach-o" }
            : __assign({ state: "malformed" }, invalidRange);
    var validRanges = header.slices.filter(function (_slice, index) { return header.rangeIssues[index] === null; });
    var missingHeaders = [];
    var observedMachO = false;
    for (var _i = 0, validRanges_1 = validRanges; _i < validRanges_1.length; _i++) {
        var slice = validRanges_1[_i];
        var magic = sliceHeaderAt(slice.offset);
        if (magic === undefined)
            missingHeaders.push(slice.offset);
        else if (magic !== null && MACHO_HEADER_MAGICS.includes(magic))
            observedMachO = true;
    }
    if (observedMachO) {
        return invalidRange === undefined
            ? { state: "mach-o" }
            : __assign({ state: "malformed" }, invalidRange);
    }
    if (missingHeaders.length > 0)
        return { state: "needs-slice-header", offsets: missingHeaders };
    return { state: "not-mach-o" };
};
exports.classifyFatContainerIdentity = classifyFatContainerIdentity;
/** Decode FAT table entries once so artifact and native readers share identity facts. */
var readFatSliceDeclarations = function (tableBytes, options) {
    var count = options.count, wide = options.wide, littleEndian = options.littleEndian;
    var entrySize = wide ? 32 : 20;
    if (tableBytes.byteLength < count * entrySize)
        return { status: "malformed", reason: "FAT table is truncated" };
    var view = new DataView(tableBytes.buffer, tableBytes.byteOffset, tableBytes.byteLength);
    var slices = [];
    for (var index = 0; index < count; index++) {
        var base = index * entrySize;
        var offset = wide
            ? safeNumber(view.getBigUint64(base + 8, littleEndian))
            : view.getUint32(base + 8, littleEndian);
        var size = wide
            ? safeNumber(view.getBigUint64(base + 16, littleEndian))
            : view.getUint32(base + 12, littleEndian);
        if (offset === null || size === null)
            return {
                status: "malformed",
                reason: "FAT offset or size exceeds the safe range",
            };
        slices.push({
            index: index,
            offset: offset,
            size: size,
            alignmentExponent: view.getUint32(base + (wide ? 24 : 16), littleEndian),
            cpuType: view.getUint32(base, littleEndian),
            cpuSubtype: view.getUint32(base + 4, littleEndian),
        });
    }
    return { status: "parsed", slices: slices };
};
exports.readFatSliceDeclarations = readFatSliceDeclarations;
/** Validate byte-range and table/header identity facts shared by Mach-O readers. */
var validateFatSlice = function (declaration, containerSize, tableEnd, embedded) {
    var rangeIssue = (0, exports.inspectFatSliceRange)(declaration, containerSize, tableEnd);
    if (rangeIssue !== null)
        return rangeIssue.reason;
    return embedded === undefined
        ? null
        : (0, exports.validateFatSliceIdentity)(declaration, embedded);
};
exports.validateFatSlice = validateFatSlice;
/** Validate table placement, container bounds, and alignment with a typed failure. */
var inspectFatSliceRange = function (declaration, containerSize, tableEnd) {
    var index = declaration.index, offset = declaration.offset, size = declaration.size, alignmentExponent = declaration.alignmentExponent;
    if (!Number.isSafeInteger(offset) ||
        !Number.isSafeInteger(size) ||
        size <= 0 ||
        offset < tableEnd)
        return {
            category: "malformed",
            reason: "FAT architecture ".concat(index, " has an invalid slice range"),
        };
    if (offset > containerSize || size > containerSize - offset)
        return {
            category: "malformed",
            reason: "FAT architecture ".concat(index, " slice range extends beyond the file"),
        };
    if (!Number.isInteger(alignmentExponent) ||
        alignmentExponent < 0 ||
        alignmentExponent > 52)
        return {
            category: "unsupported",
            reason: "FAT architecture ".concat(index, " alignment exponent ").concat(alignmentExponent, " is unsupported"),
        };
    if (offset % Math.pow(2, alignmentExponent) !== 0)
        return {
            category: "malformed",
            reason: "FAT architecture ".concat(index, " offset is not aligned to 2^").concat(alignmentExponent),
        };
    return null;
};
exports.inspectFatSliceRange = inspectFatSliceRange;
/** Validate only the identity claim after the owner has validated its range. */
var validateFatSliceIdentity = function (declaration, embedded) {
    return embedded.cpuType === declaration.cpuType &&
        embedded.cpuSubtype === declaration.cpuSubtype
        ? null
        : "FAT architecture ".concat(declaration.index, " CPU type/subtype disagrees with its Mach-O header");
};
exports.validateFatSliceIdentity = validateFatSliceIdentity;
var safeNumber = function (value) {
    return value > BigInt(Number.MAX_SAFE_INTEGER) ? null : Number(value);
};
