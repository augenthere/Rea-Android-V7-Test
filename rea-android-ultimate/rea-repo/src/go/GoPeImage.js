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
exports.readGoPeImage = void 0;
var dosMz_js_1 = require("../domain/dosMz.js");
var GoBinaryContainer_js_1 = require("./GoBinaryContainer.js");
var peHeaderOffset = function (reader) {
    var windowsHeader = (0, dosMz_js_1.observeMzWindowsHeader)(reader.bytes);
    if (windowsHeader.state !== "declared") {
        var dos = (0, dosMz_js_1.parseDosMzHeader)(reader.bytes);
        if (!dos.ok)
            throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", dos.error);
        throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("unsupported", "DOS MZ images are outside the supported ELF, PE and thin Mach-O formats");
    }
    var pe = windowsHeader.offset;
    if (pe < 64)
        throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "PE signature overlaps the DOS header");
    reader.range(pe, 24, "PE signature and COFF header");
    if (["NE", "LE", "LX"].includes(windowsHeader.signature))
        throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("unsupported", "".concat(windowsHeader.signature, " images are outside the supported ELF, PE and thin Mach-O formats"));
    if (windowsHeader.signature !== "PE")
        throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "PE signature is invalid or overlaps the DOS header");
    return pe;
};
var optionalHeaderMagic = function (reader, offset, size) {
    reader.range(offset, size, "PE optional header");
    if (size < 2)
        throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "PE optional header is missing its complete magic field");
    return reader.u16(offset);
};
/** Read PE32/PE32+ native image mappings and the linker data section. */
var readGoPeImage = function (bytes) {
    var _a;
    var reader = new GoBinaryContainer_js_1.GoBinaryReader(bytes, true);
    var pe = peHeaderOffset(reader);
    var optional = pe + 24;
    var optionalSize = reader.u16(pe + 20);
    var magic = optionalHeaderMagic(reader, optional, optionalSize);
    var bits = magic === 0x10b ? 32 : magic === 0x20b ? 64 : null;
    if (bits === null)
        throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("unsupported", "Only PE32 and PE32+ image optional headers are supported");
    if (optionalSize < (bits === 64 ? 112 : 96))
        throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "PE optional header is truncated");
    var directoriesOffset = bits === 64 ? 112 : 96;
    var directories = reader.u32(optional + directoriesOffset - 4);
    if (directories * 8 > optionalSize - directoriesOffset)
        throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "PE data directories extend beyond the optional header");
    var imageBase = reader.word(optional + (bits === 64 ? 24 : 28), bits);
    var count = reader.u16(pe + 6);
    var start = reader.table(BigInt(optional + optionalSize), count, 40, "PE sections");
    var mappings = [];
    var zeroFills = [];
    var sections = [];
    var search = null;
    for (var index = 0; index < count; index++) {
        var entry = start + index * 40;
        var sectionName = peSectionName(reader.range(entry, 8, "PE section name"));
        var virtualSize = reader.u32(entry + 8);
        var virtualAddress = reader.u32(entry + 12);
        var size = reader.u32(entry + 16);
        var offset = reader.u32(entry + 20);
        var characteristics = reader.u32(entry + 36);
        // SizeOfRawData includes file-alignment padding. VirtualSize is the content.
        var contentSize = virtualSize === 0 ? size : Math.min(virtualSize, size);
        if (sectionName.length > 0)
            sections.push(peImageSection({
                reader: reader,
                name: sectionName,
                size: contentSize,
                offset: offset,
                characteristics: characteristics,
            }));
        var address = imageBase + BigInt(virtualAddress);
        if (address + BigInt(Math.max(size, virtualSize)) > 1n << BigInt(bits))
            throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "PE section virtual address overflows its address width");
        var mapping = __assign(__assign({}, (size === 0
            ? { offset: 0, size: 0 }
            : reader.fileRange(BigInt(offset), BigInt(size), "PE section"))), { address: address });
        if (size !== 0)
            mappings.push(mapping);
        if (virtualSize > size)
            zeroFills.push({
                address: address + BigInt(size),
                size: BigInt(virtualSize - size),
            });
        // Match debug/buildinfo's first initialized, readable, writable data section.
        if (search === null &&
            virtualAddress !== 0 &&
            size !== 0 &&
            (characteristics & ~0x00600000) >>> 0 === 0xc0000040) {
            search = __assign(__assign({}, mapping), { size: Math.min(size, virtualSize) });
        }
    }
    var machine = reader.u16(pe + 4);
    var names = new Map([
        [0x014c, "386"],
        [0x8664, "amd64"],
        [0x01c0, "arm"],
        [0x01c2, "arm"],
        [0x01c4, "arm"],
        [0xaa64, "arm64"],
    ]);
    return {
        format: "pe",
        architecture: (_a = names.get(machine)) !== null && _a !== void 0 ? _a : "pe-machine-".concat(machine),
        bits: bits,
        byte_order: "little",
        mappings: mappings,
        zero_fills: zeroFills,
        sections: sections,
        search: search === null ? [] : [search],
    };
};
exports.readGoPeImage = readGoPeImage;
var peSectionName = function (bytes) {
    var nul = bytes.indexOf(0);
    return bytes.toString("latin1", 0, nul < 0 ? bytes.length : nul);
};
var peImageSection = function (_a) {
    var reader = _a.reader, name = _a.name, size = _a.size, offset = _a.offset, characteristics = _a.characteristics;
    var range = (0, GoBinaryContainer_js_1.declaredFileRange)(reader.bytes.length, BigInt(offset), BigInt(size));
    var readOnly = range.file_backed &&
        (characteristics & 0x40000000) !== 0 &&
        (characteristics & 0x80000000) === 0 &&
        (characteristics & 0x20000000) === 0 &&
        (characteristics & 0x40) !== 0;
    return __assign(__assign({ name: name }, range), { read_only: readOnly, compressed: false });
};
