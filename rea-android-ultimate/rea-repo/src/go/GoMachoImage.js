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
exports.readGoMachoImage = void 0;
var GoBinaryContainer_js_1 = require("./GoBinaryContainer.js");
/** Read thin Mach-O images, retaining the slice's exact file-backed mappings. */
var readGoMachoImage = function (bytes) {
    var _a;
    var magic = bytes.readUInt32BE(0);
    var little = magic === 0xcefaedfe || magic === 0xcffaedfe;
    var bits = magic === 0xfeedfacf || magic === 0xcffaedfe ? 64 : 32;
    var reader = new GoBinaryContainer_js_1.GoBinaryReader(bytes, little);
    var headerSize = bits === 64 ? 32 : 28;
    reader.range(0, headerSize, "Mach-O header");
    var count = reader.u32(16);
    var commandBytes = reader.u32(20);
    var commandStart = reader.table(BigInt(headerSize), commandBytes, 1, "Mach-O load commands");
    if (count > Math.floor(commandBytes / 8))
        throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "Mach-O command count exceeds its load-command range");
    var mappings = [];
    var zeroFills = [];
    var sections = [];
    var named = [];
    var fallback = null;
    var offset = commandStart;
    var end = commandStart + commandBytes;
    for (var index = 0; index < count; index++) {
        var command = reader.u32(offset);
        var size = reader.u32(offset + 4);
        if (size < 8 || size % 4 !== 0 || size > end - offset)
            throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "Mach-O load command size is invalid or truncated");
        if (command === 1 || command === 0x19) {
            var wide = command === 0x19;
            if (wide !== (bits === 64))
                throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "Mach-O segment command does not match the header width");
            var segmentHeader = wide ? 72 : 56;
            var sectionWidth = wide ? 80 : 68;
            if (size < segmentHeader)
                throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "Mach-O segment header is truncated");
            var address = reader.word(offset + 24, bits);
            var memorySize = reader.word(offset + (wide ? 32 : 28), bits);
            var fileOffset = reader.word(offset + (wide ? 40 : 32), bits);
            var fileSize = reader.word(offset + (wide ? 48 : 36), bits);
            var maxProtection = reader.u32(offset + (wide ? 56 : 40));
            var protection = reader.u32(offset + (wide ? 60 : 44));
            var sectionCount = reader.u32(offset + (wide ? 64 : 48));
            var unmapped = memorySize === 0n && protection === 0;
            if ((!unmapped && fileSize > memorySize) ||
                address + memorySize > 1n << BigInt(bits))
                throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "Mach-O segment addresses or sizes are invalid");
            if (sectionCount > Math.floor((size - segmentHeader) / sectionWidth))
                throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "Mach-O section table exceeds its segment command");
            var fileRange = fileSize === 0n
                ? undefined
                : reader.fileRange(fileOffset, fileSize, "Mach-O segment");
            var mapping = unmapped || fileRange === undefined
                ? undefined
                : __assign(__assign({}, fileRange), { address: address });
            var name_1 = fixedName(reader.range(offset + 8, 16, "Mach-O segment name"));
            if (mapping !== undefined && name_1 !== "__PAGEZERO")
                mappings.push(mapping);
            if (memorySize > fileSize && name_1 !== "__PAGEZERO")
                zeroFills.push({
                    address: address + fileSize,
                    size: memorySize - fileSize,
                });
            if (fallback === null &&
                mapping !== undefined &&
                address !== 0n &&
                protection === 3 &&
                maxProtection === 3)
                fallback = mapping;
            for (var sectionIndex = 0; sectionIndex < sectionCount; sectionIndex++) {
                var section = offset + segmentHeader + sectionIndex * sectionWidth;
                var sectionName = fixedName(reader.range(section, 16, "Mach-O section name"));
                sections.push(machoImageSection({
                    reader: reader,
                    bits: bits,
                    wide: wide,
                    header: section,
                    name: "".concat(fixedName(reader.range(section + 16, 16, "Mach-O section segment")), ",").concat(sectionName),
                    protection: protection,
                    unmapped: unmapped || mapping === undefined,
                    segmentAddress: address,
                    segmentMemorySize: memorySize,
                    segmentFileOffset: fileOffset,
                    segmentFileSize: fileSize,
                }));
                if (sectionName !== "__go_buildinfo")
                    continue;
                if (unmapped)
                    throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "Mach-O build-info section is in an unmapped segment");
                if (mapping === undefined)
                    throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "Mach-O build-info section is not file mapped");
                var sectionFlags = reader.u32(section + (wide ? 64 : 56));
                if ([1, 0xc, 0x12].includes(sectionFlags & 0xff))
                    throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "Mach-O build-info section is zero-fill data");
                var sectionAddress = reader.word(section + 32, bits);
                var sectionSize = reader.word(section + (wide ? 40 : 36), bits);
                var sectionOffset = BigInt(reader.u32(section + (wide ? 48 : 40)));
                var info = __assign(__assign({}, reader.fileRange(sectionOffset, sectionSize, "Mach-O build-info section")), { address: sectionAddress });
                if ((0, GoBinaryContainer_js_1.mappedFileOffset)([mapping], sectionAddress, info.size) !== info.offset)
                    throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "Mach-O build-info section disagrees with its segment");
                named.push(info);
            }
        }
        offset += size;
    }
    if (offset !== end)
        throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "Mach-O load-command byte count does not match its commands");
    if (named.length > 1)
        throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "Mach-O has ambiguous build-info sections");
    var cpu = reader.u32(4);
    var names = new Map([
        [7, "386"],
        [0x01000007, "amd64"],
        [12, "arm"],
        [0x0100000c, "arm64"],
        [18, "ppc"],
        [0x01000012, "ppc64"],
    ]);
    return {
        format: "macho",
        architecture: (_a = names.get(cpu)) !== null && _a !== void 0 ? _a : "macho-cpu-".concat(cpu),
        bits: bits,
        byte_order: little ? "little" : "big",
        mappings: mappings,
        zero_fills: zeroFills,
        sections: sections,
        search: named.length > 0 ? named : fallback === null ? [] : [fallback],
    };
};
exports.readGoMachoImage = readGoMachoImage;
var machoImageSection = function (_a) {
    var reader = _a.reader, bits = _a.bits, wide = _a.wide, header = _a.header, name = _a.name, protection = _a.protection, unmapped = _a.unmapped, segmentAddress = _a.segmentAddress, segmentMemorySize = _a.segmentMemorySize, segmentFileOffset = _a.segmentFileOffset, segmentFileSize = _a.segmentFileSize;
    var flags = reader.u32(header + (wide ? 64 : 56));
    var zeroFill = [1, 0xc, 0x12].includes(flags & 0xff);
    var sectionAddress = reader.word(header + 32, bits);
    var sectionSize = reader.word(header + (wide ? 40 : 36), bits);
    var sectionOffset = BigInt(reader.u32(header + (wide ? 48 : 40)));
    var addressDelta = sectionAddress - segmentAddress;
    var fileDelta = sectionOffset - segmentFileOffset;
    var inSegmentMemory = addressDelta >= 0n &&
        addressDelta <= segmentMemorySize &&
        sectionSize <= segmentMemorySize - addressDelta;
    var inSegmentFile = fileDelta >= 0n &&
        fileDelta <= segmentFileSize &&
        sectionSize <= segmentFileSize - fileDelta;
    var range = unmapped
        ? { offset: 0, size: 0, file_backed: false }
        : (0, GoBinaryContainer_js_1.declaredFileRange)(reader.bytes.length, BigInt(reader.u32(header + (wide ? 48 : 40))), reader.word(header + (wide ? 40 : 36), bits));
    var fileBacked = range.file_backed && !zeroFill && inSegmentMemory && inSegmentFile;
    var readOnly = fileBacked &&
        (protection & 1) !== 0 &&
        (protection & 2) === 0 &&
        (flags & 0x80000400) === 0;
    return __assign(__assign({ name: name }, range), { file_backed: fileBacked, read_only: readOnly, compressed: false });
};
var fixedName = function (bytes) {
    var nul = bytes.indexOf(0);
    return bytes.subarray(0, nul < 0 ? bytes.length : nul).toString("latin1");
};
