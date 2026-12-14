"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.readGoBinaryContainer = exports.readGoBinaryImage = exports.GoBinaryResourceFailure = exports.GoBinaryFormatFailure = void 0;
var GoBinaryContainer_js_1 = require("./GoBinaryContainer.js");
var machoContainer_js_1 = require("../domain/apple/machoContainer.js");
var GoElfImage_js_1 = require("./GoElfImage.js");
var GoMachoImage_js_1 = require("./GoMachoImage.js");
var GoPeImage_js_1 = require("./GoPeImage.js");
var GoBinaryContainer_js_2 = require("./GoBinaryContainer.js");
Object.defineProperty(exports, "GoBinaryFormatFailure", { enumerable: true, get: function () { return GoBinaryContainer_js_2.GoBinaryFormatFailure; } });
Object.defineProperty(exports, "GoBinaryResourceFailure", { enumerable: true, get: function () { return GoBinaryContainer_js_2.GoBinaryResourceFailure; } });
var MAGIC = Buffer.from("ff20476f206275696c64696e663a", "hex");
var MODULE_START = Buffer.from("3077af0c9274080241e1c107e6d618e6", "hex");
var MODULE_END = Buffer.from("f932433186182072008242104116d8f2", "hex");
var MAX_BUILD_INFO_BYTES = 1024 * 1024;
var MAX_HEADER_SEARCH_BYTES = 256 * 1024 * 1024;
/** Inspect bounded executable bytes using native mappings, without loading or executing code. */
var readGoBinaryImage = function (bytes) {
    var _a;
    var container = (0, exports.readGoBinaryContainer)(bytes);
    var format = container.format, architecture = container.architecture, bits = container.bits, byte_order = container.byte_order;
    var selected = null;
    var searched = new Set();
    var remainingSearchBytes = MAX_HEADER_SEARCH_BYTES;
    for (var _i = 0, _b = container.search; _i < _b.length; _i++) {
        var search_1 = _b[_i];
        // Identical file spans and alignment inspect the same candidate bytes.
        // Partially overlapping spans still consume a cumulative work budget.
        var identity = "".concat(search_1.offset, ":").concat(search_1.size, ":").concat(search_1.address % 16n);
        if (searched.has(identity))
            continue;
        searched.add(identity);
        if (search_1.size > remainingSearchBytes)
            throw new GoBinaryContainer_js_1.GoBinaryResourceFailure("search", MAX_HEADER_SEARCH_BYTES, "Go build-info discovery exceeds the cumulative 256 MiB header-search budget");
        remainingSearchBytes -= search_1.size;
        var header_1 = findHeader(bytes, search_1);
        if (header_1 !== null) {
            selected = { search: search_1, header: header_1 };
            break;
        }
    }
    if (selected === null)
        return { format: format, architecture: architecture, bits: bits, byte_order: byte_order, build_info: null };
    var search = selected.search, header = selected.header;
    var verifyMapping = function (size) {
        var address = search.address + BigInt(header - search.offset);
        if ((0, GoBinaryContainer_js_1.mappedFileOffset)(container.mappings, address, size, container.zero_fills) !== header)
            throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "Go build-info bytes disagree with their virtual mapping");
    };
    verifyMapping(32);
    var reader = new GoBinaryContainer_js_1.GoBinaryReader(bytes, byte_order === "little");
    var ptrSize = bytes[header + 14];
    var flags = (_a = bytes[header + 15]) !== null && _a !== void 0 ? _a : 0;
    if ((flags & ~3) !== 0)
        throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("unsupported", "Go build-info flags contain an unsupported format bit");
    if ((flags & 2) === 0 && (flags & 1) !== (byte_order === "big" ? 1 : 0))
        throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "Go build-info byte order disagrees with the image");
    var encoding = (flags & 2) !== 0 ? "inline" : "pointer";
    var readInline = function (offset, remaining) {
        return readInlineString(reader, offset, remaining);
    };
    var sourceEnd = search.offset + search.size;
    var version;
    var module;
    if (encoding === "inline") {
        version = readInline(header + 32, sourceEnd - header - 32);
        var next = version.location.offset + version.location.bytes;
        module = readInline(next, sourceEnd - next);
        verifyMapping(module.location.offset + module.location.bytes - header);
    }
    else {
        if (ptrSize !== 4 && ptrSize !== 8)
            throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "Go build-info pointer width must be 4 or 8");
        if (ptrSize * 8 !== bits)
            throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "Go build-info pointer width disagrees with the image");
        var pointerBits = ptrSize === 8 ? 64 : 32;
        version = readPointerString(reader, container, reader.word(header + 16, pointerBits));
        var moduleField = header + 16 + ptrSize;
        module = readOptionalModuleString(reader, container, reader.word(moduleField, pointerBits), moduleField);
    }
    if (version.location.bytes + module.location.bytes > MAX_BUILD_INFO_BYTES)
        throw new GoBinaryContainer_js_1.GoBinaryResourceFailure("build-info", MAX_BUILD_INFO_BYTES, "Go build-info strings exceed the aggregate 1 MiB limit");
    if (version.bytes.length === 0)
        throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "Go build-info compiler version is empty");
    var goVersion = observedText(version.bytes);
    var moduleText = "";
    if (module.bytes.length !== 0) {
        if (module.bytes.length < 33 ||
            !module.bytes.subarray(0, 16).equals(MODULE_START) ||
            !module.bytes.subarray(-16).equals(MODULE_END) ||
            module.bytes[module.bytes.length - 17] !== 10)
            throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "Go module string framing is invalid");
        moduleText = observedText(module.bytes.subarray(16, -16));
    }
    return {
        format: format,
        architecture: architecture,
        bits: bits,
        byte_order: byte_order,
        build_info: {
            header_offset: header,
            encoding: encoding,
            go_version: goVersion,
            go_version_bytes_base64: version.bytes.toString("base64"),
            module_text: moduleText,
            module_bytes_base64: module.bytes.toString("base64"),
            version_location: version.location,
            module_location: module.location,
        },
    };
};
exports.readGoBinaryImage = readGoBinaryImage;
var observedText = function (bytes) {
    try {
        return (0, GoBinaryContainer_js_1.goUtf8)(bytes, "Go build string");
    }
    catch (cause) {
        if (cause instanceof GoBinaryContainer_js_1.GoBinaryFormatFailure)
            return null;
        throw cause;
    }
};
/** Identify an ELF, PE, or thin Mach-O image and its named file sections. */
var readGoBinaryContainer = function (bytes) {
    if (bytes.subarray(0, 4).equals(Buffer.from([0x7f, 0x45, 0x4c, 0x46])))
        return (0, GoElfImage_js_1.readGoElfImage)(bytes);
    if (bytes.subarray(0, 2).equals(Buffer.from("MZ")))
        return (0, GoPeImage_js_1.readGoPeImage)(bytes);
    if (bytes.length >= 4) {
        var magic = bytes.readUInt32BE();
        if ([0xcafebabe, 0xcafebabf, 0xbebafeca, 0xbfbafeca].includes(magic)) {
            var fatHeader = (0, machoContainer_js_1.readFatContainerHeader)(bytes, bytes.length);
            if (fatHeader.state === "malformed")
                throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", fatHeader.reason);
            var identity = fatHeader.state === "parsed"
                ? (0, machoContainer_js_1.classifyFatContainerIdentity)(fatHeader, function (offset) {
                    if (offset >= bytes.length)
                        return undefined;
                    if (offset + 4 > bytes.length)
                        return null;
                    return bytes.readUInt32BE(offset);
                })
                : undefined;
            // An invalid FAT-shaped table is not proof of a Mach-O container: JVM
            // constant-pool bytes can share both the magic and a known CPU value.
            var confirmedFatMachO = (identity === null || identity === void 0 ? void 0 : identity.state) === "mach-o";
            if (confirmedFatMachO)
                throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("unsupported", "Universal/fat Mach-O containers require selecting a thin slice");
        }
        if ([0xfeedface, 0xfeedfacf, 0xcefaedfe, 0xcffaedfe].includes(magic))
            return (0, GoMachoImage_js_1.readGoMachoImage)(bytes);
    }
    throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("unsupported", "Only ELF, PE, and thin Mach-O native images are supported");
};
exports.readGoBinaryContainer = readGoBinaryContainer;
var findHeader = function (bytes, search) {
    if (search.size === 0)
        return null;
    var end = search.offset + search.size;
    var selected = bytes.subarray(search.offset, end);
    var offset = Number((16n - (search.address % 16n)) % 16n);
    while (offset < selected.length) {
        var match = selected.indexOf(MAGIC, offset);
        if (match < 0)
            return null;
        var candidate = search.offset + match;
        var address = search.address + BigInt(candidate - search.offset);
        if (address % 16n === 0n) {
            if (end - candidate < 32)
                throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "Go build-info header is truncated");
            return candidate;
        }
        offset = match + 1;
    }
    return null;
};
var readInlineString = function (reader, offset, remaining) {
    var _a;
    var length = 0n;
    for (var index = 0; index < 10; index++) {
        if (index >= remaining)
            throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "Go build-info varint is truncated");
        var byte = (_a = reader.bytes[offset + index]) !== null && _a !== void 0 ? _a : 0;
        if (index === 9 && byte > 1)
            throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "Go build-info varint overflows 64 bits");
        length |= BigInt(byte & 127) << BigInt(index * 7);
        if ((byte & 128) === 0) {
            if (length > BigInt(MAX_BUILD_INFO_BYTES))
                throw new GoBinaryContainer_js_1.GoBinaryResourceFailure("build-info", MAX_BUILD_INFO_BYTES, "Go build-info string length exceeds the 1 MiB limit");
            var size = Number(length);
            if (size > remaining - index - 1)
                throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "Go build-info string range is truncated");
            var start = offset + index + 1;
            return {
                bytes: reader.range(start, size, "Go build-info string"),
                location: { offset: start, bytes: size },
            };
        }
    }
    throw new GoBinaryContainer_js_1.GoBinaryFormatFailure("malformed", "Go build-info varint is unterminated");
};
var readPointerString = function (reader, container, address) {
    var mappings = container.mappings, zeroFills = container.zero_fills, bits = container.bits;
    var width = bits / 8;
    var header = (0, GoBinaryContainer_js_1.mappedFileOffset)(mappings, address, width * 2, zeroFills);
    var valueAddress = reader.word(header, bits);
    var length = reader.word(header + width, bits);
    if (length > BigInt(MAX_BUILD_INFO_BYTES))
        throw new GoBinaryContainer_js_1.GoBinaryResourceFailure("build-info", MAX_BUILD_INFO_BYTES, "Go build-info pointer string length exceeds the 1 MiB limit");
    var size = Number(length);
    // Zero-length Go strings may carry a zero data pointer.
    var offset = size === 0 && valueAddress === 0n
        ? header
        : (0, GoBinaryContainer_js_1.mappedFileOffset)(mappings, valueAddress, size, zeroFills);
    return {
        bytes: reader.range(offset, size, "Go build-info pointer string"),
        location: { offset: offset, bytes: size },
    };
};
var readOptionalModuleString = function (reader, container, address, pointerField) {
    return (0, GoBinaryContainer_js_1.isZeroFilledSpan)(container.mappings, container.zero_fills, address, (container.bits / 8) * 2)
        ? { bytes: Buffer.alloc(0), location: { offset: pointerField, bytes: 0 } }
        : readPointerString(reader, container, address);
};
