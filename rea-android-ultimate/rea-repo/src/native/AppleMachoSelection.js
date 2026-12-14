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
exports.parseMachoLayout = exports.selectMachoSlice = exports.fatHeaderFormat = void 0;
var MachoArchitectureSelection_js_1 = require("./MachoArchitectureSelection.js");
var machoCpuIdentity_js_1 = require("../domain/apple/machoCpuIdentity.js");
var machoContainer_js_1 = require("../domain/apple/machoContainer.js");
var hex = function (value) { return "0x".concat(value.toString(16)); };
/** Classify a FAT magic word; thin Mach-O returns null. */
var fatHeaderFormat = function (magic) {
    switch (magic) {
        case 0xcafebabe:
            return { littleEndian: false, fat64: false };
        case 0xcafebabf:
            return { littleEndian: false, fat64: true };
        case 0xbebafeca:
            return { littleEndian: true, fat64: false };
        case 0xbfbafeca:
            return { littleEndian: true, fat64: true };
        default:
            return null;
    }
};
exports.fatHeaderFormat = fatHeaderFormat;
/** Select the thin Mach-O slice for `architecture` inside a FAT or thin container. */
var selectMachoSlice = function (bytes, architecture) {
    var magic = bytes.readUInt32BE(0);
    var header = (0, exports.fatHeaderFormat)(magic);
    if (header === null)
        return { slice: 0, sliceEnd: bytes.length };
    var littleEndian = header.littleEndian, fat64 = header.fat64;
    var stride = fat64 ? 32 : 20;
    var readUInt32 = littleEndian
        ? function (offset) { return bytes.readUInt32LE(offset); }
        : function (offset) { return bytes.readUInt32BE(offset); };
    var byteOrder = littleEndian ? "little-endian" : "big-endian";
    var malformed = function (reason) {
        return new RangeError("".concat(reason, " (FAT header byte order: ").concat(byteOrder, ")"));
    };
    var invalid = function (reason) {
        return new TypeError("".concat(reason, " (FAT header byte order: ").concat(byteOrder, ")"));
    };
    if (bytes.length < 8)
        throw malformed("Malformed FAT architecture table");
    var count = readUInt32(4);
    var headerEnd = 8 + count * stride;
    if (count > 128 || headerEnd > bytes.length)
        throw malformed("Malformed FAT architecture table");
    var policy = MachoArchitectureSelection_js_1.MACHO_ARCHITECTURE_POLICIES[architecture];
    if (policy === undefined)
        throw invalid("Requested FAT architecture is absent");
    var declarations = (0, machoContainer_js_1.readFatSliceDeclarations)(bytes.subarray(8, headerEnd), {
        count: count,
        wide: fat64,
        littleEndian: littleEndian,
    });
    if (declarations.status !== "parsed")
        throw malformed(declarations.reason);
    var best;
    var bestRank = Number.POSITIVE_INFINITY;
    var ambiguous = false;
    for (var _i = 0, _a = declarations.slices; _i < _a.length; _i++) {
        var declaration = _a[_i];
        var issue = (0, machoContainer_js_1.validateFatSlice)(declaration, bytes.length, headerEnd);
        if (issue !== null)
            throw malformed(issue);
        if (declaration.cpuType !== policy.cpuType)
            continue;
        var rank = (0, MachoArchitectureSelection_js_1.machoSubtypeRank)(policy, declaration.cpuSubtype);
        if (best !== undefined && rank >= bestRank) {
            // Equal ranks keep FAT table order unless the slices share a subtype.
            if (rank === bestRank &&
                (0, machoCpuIdentity_js_1.machoCpuSubtypeBase)(declaration.cpuSubtype) ===
                    (0, machoCpuIdentity_js_1.machoCpuSubtypeBase)(best.cpuSubtype))
                ambiguous = true;
            continue;
        }
        best = declaration;
        bestRank = rank;
        ambiguous = false;
    }
    if (best === undefined)
        throw invalid("Requested FAT architecture is absent");
    if (ambiguous)
        throw invalid("Ambiguous FAT architecture slice");
    var selected = {
        slice: best.offset,
        sliceEnd: best.offset + best.size,
        fatDeclaration: __assign(__assign({}, best), { tableEnd: headerEnd }),
    };
    if (selected.slice + 4 > bytes.length)
        throw malformed("Truncated Mach-O header");
    var sliceMagic = bytes.readUInt32LE(selected.slice);
    if (sliceMagic === MH_MAGIC || sliceMagic === MH_CIGAM)
        throw invalid("Unsupported 32-bit Mach-O metadata for requested CPU type ".concat(architecture));
    return selected;
};
exports.selectMachoSlice = selectMachoSlice;
var MH_MAGIC = 0xfeedface;
var MH_CIGAM = 0xcefaedfe;
/** Parse segments/sections for a little-endian 64-bit Mach-O architecture slice. */
var parseMachoLayout = function (bytes, architecture) {
    var _a;
    if (bytes.length < 4)
        throw new RangeError("Truncated Mach-O header");
    var selection = (0, exports.selectMachoSlice)(bytes, architecture);
    var slice = selection.slice, sliceEnd = selection.sliceEnd;
    if (slice === 0 && sliceEnd === bytes.length && bytes.length < 32)
        throw new RangeError("Truncated Mach-O header");
    if (slice + 32 > sliceEnd || bytes.readUInt32LE(slice) !== 0xfeedfacf)
        throw new TypeError("Only little-endian 64-bit Mach-O metadata is supported");
    var fat = selection.fatDeclaration;
    if (fat !== undefined) {
        var issue = (0, machoContainer_js_1.validateFatSlice)(fat, bytes.length, fat.tableEnd, {
            cpuType: bytes.readUInt32LE(slice + 4),
            cpuSubtype: bytes.readUInt32LE(slice + 8),
        });
        if (issue !== null)
            throw new TypeError(issue);
    }
    var commands = bytes.readUInt32LE(slice + 16);
    var commandEnd = slice + 32 + bytes.readUInt32LE(slice + 20);
    if (commands > 4096 || commandEnd > sliceEnd)
        throw new RangeError("Malformed Mach-O command bounds");
    var state = {
        slice: slice,
        sliceEnd: sliceEnd,
        segments: [],
        sections: [],
        dylibs: [],
        binds: [],
        rebases: [],
        chained: null,
        baseAddress: undefined,
    };
    var cursor = slice + 32;
    for (var index = 0; index < commands; index++) {
        if (cursor + 8 > commandEnd)
            throw new RangeError("Truncated load command");
        var command = {
            cursor: cursor,
            kind: bytes.readUInt32LE(cursor),
            size: bytes.readUInt32LE(cursor + 4),
        };
        if (command.size < 8 || cursor + command.size > commandEnd)
            throw new RangeError("Invalid load command size");
        if (command.kind === 0x19)
            collectSegment(bytes, command, state);
        else
            collectFixupCommand(bytes, command, state);
        cursor += command.size;
    }
    var segments = state.segments, sections = state.sections, chained = state.chained, binds = state.binds, rebases = state.rebases, dylibs = state.dylibs;
    var offset = function (address, size) {
        if (size === void 0) { size = 1; }
        var matches = segments.filter(function (segment) {
            return address >= segment.address &&
                address + BigInt(size) <= segment.address + segment.size;
        });
        if (matches.length !== 1)
            throw new RangeError("Unmapped or ambiguous metadata pointer ".concat(hex(address)));
        var segment = matches[0];
        if (segment === undefined)
            throw new RangeError("Missing metadata segment");
        return segment.offset + Number(address - segment.address);
    };
    return {
        segments: segments,
        sections: sections,
        offset: offset,
        fixups: { chained: chained, binds: binds, rebases: rebases, dylibs: dylibs },
        baseAddress: (_a = state.baseAddress) !== null && _a !== void 0 ? _a : 0n,
    };
};
exports.parseMachoLayout = parseMachoLayout;
/** Record an `LC_SEGMENT_64` and its section table. */
var collectSegment = function (bytes, _a, state) {
    var _b;
    var cursor = _a.cursor, size = _a.size;
    if (size < 72)
        throw new RangeError("Truncated segment command");
    var address = bytes.readBigUInt64LE(cursor + 24), fileSize = bytes.readBigUInt64LE(cursor + 48), fileOffset = bytes.readBigUInt64LE(cursor + 40);
    if (fileOffset + fileSize > BigInt(state.sliceEnd - state.slice))
        throw new RangeError("Segment file range exceeds target bytes");
    state.segments.push({
        address: address,
        size: fileSize,
        offset: state.slice + Number(fileOffset),
        executable: (bytes.readUInt32LE(cursor + 60) & 4) !== 0,
    });
    if (fileOffset === 0n && fileSize > 0n)
        (_b = state.baseAddress) !== null && _b !== void 0 ? _b : (state.baseAddress = address);
    var count = bytes.readUInt32LE(cursor + 64);
    if (72 + count * 80 > size)
        throw new RangeError("Truncated section table");
    for (var section = 0; section < count; section++) {
        var position = cursor + 72 + section * 80;
        var sectionSize = bytes.readBigUInt64LE(position + 40);
        if (sectionSize > BigInt(Number.MAX_SAFE_INTEGER))
            throw new RangeError("Section size exceeds exact numeric range");
        state.sections.push({
            name: bytes
                .subarray(position, position + 16)
                // ASCII decoding masks high bits and can fabricate known metadata names.
                .toString("latin1")
                .replace(/\0.*$/u, ""),
            address: bytes.readBigUInt64LE(position + 32),
            size: Number(sectionSize),
        });
    }
};
var LC_DYLD_INFO = 0x22;
var LC_DYLD_INFO_ONLY = 0x80000022;
var LC_DYLD_CHAINED_FIXUPS = 0x80000034;
var DYLIB_COMMANDS = [
    0xc, 0x80000018, 0x8000001f, 0x20, 0x80000023,
];
/** Record fixup data ranges and dylib install names from one load command. */
var collectFixupCommand = function (bytes, _a, state) {
    var cursor = _a.cursor, kind = _a.kind, size = _a.size;
    var range = function (at) {
        var offset = state.slice + bytes.readUInt32LE(at);
        var length = bytes.readUInt32LE(at + 4);
        if (offset + length > state.sliceEnd)
            throw new RangeError("Fixup data exceeds the Mach-O slice");
        return { offset: offset, size: length };
    };
    if (kind === LC_DYLD_CHAINED_FIXUPS) {
        if (size < 16)
            throw new RangeError("Truncated chained-fixups command");
        state.chained = range(cursor + 8);
    }
    else if (kind === LC_DYLD_INFO || kind === LC_DYLD_INFO_ONLY) {
        if (size < 48)
            throw new RangeError("Truncated dyld-info command");
        var rebase = range(cursor + 8);
        if (rebase.size > 0)
            state.rebases.push(rebase);
        for (var _i = 0, _b = [
            [cursor + 16, "bind"],
            [cursor + 24, "weak"],
            [cursor + 32, "lazy"],
        ]; _i < _b.length; _i++) {
            var _c = _b[_i], at = _c[0], stream = _c[1];
            var bound = range(at);
            if (bound.size > 0)
                state.binds.push(__assign(__assign({}, bound), { stream: stream }));
        }
    }
    else if (DYLIB_COMMANDS.includes(kind)) {
        if (size < 24)
            throw new RangeError("Truncated dylib command");
        var nameOffset = bytes.readUInt32LE(cursor + 8);
        if (nameOffset < 24 || nameOffset >= size)
            throw new RangeError("Dylib install name is outside its load command");
        var end = bytes.indexOf(0, cursor + nameOffset);
        if (end < 0 || end >= cursor + size)
            throw new RangeError("Unterminated dylib install name");
        state.dylibs.push(bytes.toString("utf8", cursor + nameOffset, end));
    }
};
