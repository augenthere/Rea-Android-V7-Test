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
exports.readGoElfImage = void 0;
var GoBinaryContainer_js_1 = require("./GoBinaryContainer.js");
var elfFixedHeader_js_1 = require("../domain/elfFixedHeader.js");
/** Read ELF build-info sections and file-backed program mappings. */
var readGoElfImage = function (bytes) {
    var fixedHeader = (0, elfFixedHeader_js_1.readElfFixedHeader)(bytes);
    if (!fixedHeader.ok)
        throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", fixedHeader.error);
    var _a = fixedHeader.value, bits = _a.elfClass, headerSize = _a.headerSize;
    var reader = new GoBinaryContainer_js_1.GoBinaryReader(bytes, fixedHeader.value.byteOrder === "little");
    var wide = bits === 64;
    var phOffset = reader.word(wide ? 32 : 28, bits);
    var shOffset = reader.word(wide ? 40 : 32, bits);
    var phWidth = reader.u16(wide ? 54 : 42);
    var shWidth = reader.u16(wide ? 58 : 46);
    var phCount = reader.u16(wide ? 56 : 44);
    var shCount = reader.u16(wide ? 60 : 48);
    var namesIndex = reader.u16(wide ? 62 : 50);
    if ((phCount !== 0 && phOffset < BigInt(headerSize)) ||
        (shOffset !== 0n && shOffset < BigInt(headerSize)))
        throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "ELF header table overlaps the native header");
    if (shOffset !== 0n &&
        (shCount === 0 || phCount === 0xffff || namesIndex === 0xffff)) {
        if (shWidth < (wide ? 64 : 40))
            throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "ELF extended section header width is invalid");
        var first = reader.fileRange(shOffset, BigInt(shWidth), "ELF section zero").offset;
        if (reader.u32(first + 4) !== 0)
            throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "ELF initial section for extended numbering must have SHT_NULL type");
        if (shCount === 0) {
            var count = reader.word(first + (wide ? 32 : 20), bits);
            if (count < 0xff00n || count > BigInt(Number.MAX_SAFE_INTEGER))
                throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "ELF extended section count is invalid");
            shCount = Number(count);
        }
        if (phCount === 0xffff) {
            phCount = reader.u32(first + (wide ? 44 : 28));
            if (phCount < 0xffff)
                throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "ELF extended program count is below its reserved range");
        }
        if (namesIndex === 0xffff) {
            namesIndex = reader.u32(first + (wide ? 40 : 24));
            if (namesIndex < 0xff00)
                throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "ELF extended section name index is below its reserved range");
        }
    }
    else if (shOffset === 0n &&
        (shCount !== 0 || namesIndex !== 0 || phCount === 0xffff)) {
        throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "ELF section table is missing");
    }
    if (phCount !== 0 && phWidth < (wide ? 56 : 32))
        throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "ELF program header width is invalid");
    var phStart = reader.table(phOffset, phCount, phWidth, "ELF program headers");
    var mappings = [];
    var zeroFills = [];
    var sections = [];
    var fallback = [];
    for (var index = 0; index < phCount; index++) {
        var offset = phStart + index * phWidth;
        if (reader.u32(offset) !== 1)
            continue;
        var flags = reader.u32(offset + (wide ? 4 : 24));
        var fileOffset = reader.word(offset + (wide ? 8 : 4), bits);
        var address = reader.word(offset + (wide ? 16 : 8), bits);
        var size = reader.word(offset + (wide ? 32 : 16), bits);
        var memorySize = reader.word(offset + (wide ? 40 : 20), bits);
        if (size > memorySize || address + memorySize > 1n << BigInt(bits))
            throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "ELF load segment sizes or addresses are invalid");
        var mapping = __assign(__assign({}, (size === 0n
            ? { offset: 0, size: 0 }
            : reader.fileRange(fileOffset, size, "ELF load segment"))), { address: address });
        if (mapping.size !== 0)
            mappings.push(mapping);
        if (memorySize > size)
            zeroFills.push({ address: address + size, size: memorySize - size });
        if (mapping.size !== 0 && (flags & 3) === 2)
            fallback.push(mapping);
    }
    var search = null;
    if (shCount !== 0) {
        if (shWidth < (wide ? 64 : 40) || namesIndex >= shCount)
            throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "ELF section width or name-table index is invalid");
        var shStart = reader.table(shOffset, shCount, shWidth, "ELF section headers");
        if (namesIndex !== 0) {
            var namesHeader = shStart + namesIndex * shWidth;
            if (reader.u32(namesHeader + 4) !== 3)
                throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "ELF section name table is not a string table");
            var names = reader.fileRange(reader.word(namesHeader + (wide ? 24 : 16), bits), reader.word(namesHeader + (wide ? 32 : 20), bits), "ELF section names");
            for (var index = 0; index < shCount; index++) {
                var offset = shStart + index * shWidth;
                var nameOffset = reader.u32(offset);
                if (nameOffset >= names.size)
                    throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "ELF section name offset is outside its string table");
                recordElfSection(sections, {
                    bytes: bytes,
                    names: names,
                    nameOffset: nameOffset,
                    reader: reader,
                    bits: bits,
                    wide: wide,
                    header: offset,
                });
                // Comparing the complete fixed name avoids quadratic scans through malicious string tables.
                var expectedName = Buffer.from(".go.buildinfo\0");
                if (expectedName.length > names.size - nameOffset ||
                    !bytes
                        .subarray(names.offset + nameOffset, names.offset + nameOffset + expectedName.length)
                        .equals(expectedName))
                    continue;
                if (search !== null)
                    throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "ELF contains ambiguous build-info sections");
                if (reader.u32(offset + 4) !== 1)
                    throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "ELF build-info section is not file-backed data");
                if ((reader.word(offset + 8, bits) & 0x800n) !== 0n)
                    throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("unsupported", "Compressed ELF build-info sections are unsupported");
                var address = reader.word(offset + (wide ? 16 : 12), bits);
                search = __assign(__assign({}, reader.fileRange(reader.word(offset + (wide ? 24 : 16), bits), reader.word(offset + (wide ? 32 : 20), bits), "ELF build-info section")), { address: address });
                if ((0, GoBinaryContainer_js_1.mappedFileOffset)(mappings, address, search.size, zeroFills) !==
                    search.offset)
                    throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "ELF build-info section disagrees with its load mapping");
            }
        }
    }
    var machine = reader.u16(18);
    return {
        format: "elf",
        architecture: elfArchitecture(machine),
        bits: bits,
        byte_order: reader.little ? "little" : "big",
        mappings: mappings,
        zero_fills: zeroFills,
        sections: sections,
        search: search === null ? fallback : [search],
    };
};
exports.readGoElfImage = readGoElfImage;
var recordElfSection = function (sections, input) {
    var decoded = elfSectionName(input.bytes, input.names, input.nameOffset);
    var header = {
        reader: input.reader,
        bits: input.bits,
        wide: input.wide,
        header: input.header,
    };
    switch (decoded.status) {
        case "named":
            sections.push(elfImageSection(__assign(__assign({}, header), { name: decoded.name })));
            return;
        case "truncated": {
            // Names past this window stay out of .dep-v0 matching. Read-only
            // bytes can still hold the only compiler path.
            var section = elfImageSection(__assign(__assign({}, header), { name: "" }));
            if (section.read_only)
                sections.push(section);
            return;
        }
        case "unnamed":
            return;
        default: {
            var unreachable = decoded;
            return unreachable;
        }
    }
};
var elfSectionName = function (bytes, names, nameOffset) {
    var start = names.offset + nameOffset;
    var limit = Math.min(start + 64, names.offset + names.size);
    var nul = bytes.subarray(start, limit).indexOf(0);
    if (nul === 0)
        return { status: "unnamed" };
    if (nul < 0)
        return { status: "truncated" };
    return {
        status: "named",
        name: bytes.toString("latin1", start, start + nul),
    };
};
var elfImageSection = function (_a) {
    var reader = _a.reader, bits = _a.bits, wide = _a.wide, header = _a.header, name = _a.name;
    var type = reader.u32(header + 4);
    var flags = reader.word(header + 8, bits);
    var declared = (0, GoBinaryContainer_js_1.declaredFileRange)(reader.bytes.length, reader.word(header + (wide ? 24 : 16), bits), reader.word(header + (wide ? 32 : 20), bits));
    // SHT_NOBITS offsets and sizes do not describe stored bytes.
    var range = type === SHT_NOBITS ? __assign(__assign({}, declared), { file_backed: false }) : declared;
    var compressed = (flags & 0x800n) !== 0n;
    var readOnly = type === 1 &&
        range.file_backed &&
        !compressed &&
        (flags & 1n) === 0n &&
        (flags & 4n) === 0n &&
        (flags & 2n) !== 0n;
    return __assign(__assign({ name: name }, range), { read_only: readOnly, compressed: compressed });
};
var SHT_NOBITS = 8;
var elfArchitecture = function (machine) {
    var _a;
    var names = new Map([
        [3, "386"],
        [8, "mips"],
        [20, "ppc"],
        [21, "ppc64"],
        [22, "s390"],
        [40, "arm"],
        [62, "amd64"],
        [183, "arm64"],
        [243, "riscv"],
        [258, "loongarch"],
    ]);
    return (_a = names.get(machine)) !== null && _a !== void 0 ? _a : "elf-machine-".concat(machine);
};
