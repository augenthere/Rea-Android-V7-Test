"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.goUtf8 = exports.isZeroFilledSpan = exports.mappedFileOffset = exports.declaredFileRange = exports.GoBinaryReader = exports.GoBinaryResourceFailure = exports.GoBinaryFormatFailure = void 0;
/** Distinguish corrupt recognized binaries from containers outside parser coverage. */
var GoBinaryFormatFailure = /** @class */ (function (_super) {
    __extends(GoBinaryFormatFailure, _super);
    function GoBinaryFormatFailure(kind, message) {
        var _this = _super.call(this, message) || this;
        _this.kind = kind;
        _this.name = "GoBinaryFormatFailure";
        return _this;
    }
    return GoBinaryFormatFailure;
}(Error));
exports.GoBinaryFormatFailure = GoBinaryFormatFailure;
/** Resource boundary exceeded while decoding metadata or native container structure. */
var GoBinaryResourceFailure = /** @class */ (function (_super) {
    __extends(GoBinaryResourceFailure, _super);
    function GoBinaryResourceFailure(boundary, maximum_bytes, message) {
        var _this = _super.call(this, message) || this;
        _this.boundary = boundary;
        _this.maximum_bytes = maximum_bytes;
        _this.name = "GoBinaryResourceFailure";
        return _this;
    }
    return GoBinaryResourceFailure;
}(Error));
exports.GoBinaryResourceFailure = GoBinaryResourceFailure;
/** Reader that checks every structural range before decoding numeric fields. */
var GoBinaryReader = /** @class */ (function () {
    function GoBinaryReader(bytes, little) {
        this.bytes = bytes;
        this.little = little;
    }
    GoBinaryReader.prototype.range = function (offset, size, label) {
        if (!Number.isSafeInteger(offset) ||
            !Number.isSafeInteger(size) ||
            offset < 0 ||
            size < 0 ||
            offset > this.bytes.length ||
            size > this.bytes.length - offset)
            throw new GoBinaryFormatFailure("malformed", "".concat(label, " range is truncated or outside the file"));
        return this.bytes.subarray(offset, offset + size);
    };
    GoBinaryReader.prototype.u16 = function (offset) {
        var value = this.range(offset, 2, "16-bit field");
        return this.little ? value.readUInt16LE() : value.readUInt16BE();
    };
    GoBinaryReader.prototype.u32 = function (offset) {
        var value = this.range(offset, 4, "32-bit field");
        return this.little ? value.readUInt32LE() : value.readUInt32BE();
    };
    GoBinaryReader.prototype.word = function (offset, bits) {
        if (bits === 32)
            return BigInt(this.u32(offset));
        var value = this.range(offset, 8, "64-bit field");
        return this.little ? value.readBigUInt64LE() : value.readBigUInt64BE();
    };
    GoBinaryReader.prototype.fileRange = function (offset, size, label) {
        if (offset > BigInt(this.bytes.length) ||
            size > BigInt(this.bytes.length) - offset)
            throw new GoBinaryFormatFailure("malformed", "".concat(label, " range is outside the file"));
        var result = { address: 0n, offset: Number(offset), size: Number(size) };
        this.range(result.offset, result.size, label);
        return result;
    };
    GoBinaryReader.prototype.table = function (offset, count, width, label) {
        var size = BigInt(count) * BigInt(width);
        if (size > 16n * 1024n * 1024n)
            throw new GoBinaryResourceFailure("structure", 16 * 1024 * 1024, "".concat(label, " exceeds the 16 MiB structural decoding budget"));
        return this.fileRange(offset, size, label).offset;
    };
    return GoBinaryReader;
}());
exports.GoBinaryReader = GoBinaryReader;
/** Admit a declared file span, or mark it unbacked when it leaves the file. */
var declaredFileRange = function (fileBytes, offset, size) {
    if (offset < 0n ||
        size < 0n ||
        offset > BigInt(Number.MAX_SAFE_INTEGER) ||
        size > BigInt(Number.MAX_SAFE_INTEGER) ||
        offset > BigInt(fileBytes) ||
        size > BigInt(fileBytes) - offset)
        return { offset: 0, size: 0, file_backed: false };
    return {
        offset: Number(offset),
        size: Number(size),
        file_backed: size > 0n,
    };
};
exports.declaredFileRange = declaredFileRange;
/** Map a virtual span without losing precision or selecting an ambiguous alias. */
var mappedFileOffset = function (mappings, address, size, zeroFills) {
    if (zeroFills === void 0) { zeroFills = []; }
    var found;
    for (var _i = 0, mappings_1 = mappings; _i < mappings_1.length; _i++) {
        var mapping = mappings_1[_i];
        var delta = address - mapping.address;
        if (delta < 0n ||
            delta > BigInt(mapping.size) ||
            BigInt(size) > BigInt(mapping.size) - delta)
            continue;
        var offset = mapping.offset + Number(delta);
        if (found !== undefined && found !== offset)
            throw new GoBinaryFormatFailure("malformed", "Virtual address has ambiguous file mappings");
        found = offset;
    }
    if (found === undefined)
        throw new GoBinaryFormatFailure("malformed", "Virtual address or string range is not file mapped");
    for (var _a = 0, zeroFills_1 = zeroFills; _a < zeroFills_1.length; _a++) {
        var zeroFill = zeroFills_1[_a];
        if (spansOverlap(address, BigInt(size), zeroFill.address, zeroFill.size))
            throw new GoBinaryFormatFailure("malformed", "Virtual address has ambiguous file and zero-fill mappings");
    }
    var end = address + BigInt(size);
    for (var _b = 0, mappings_2 = mappings; _b < mappings_2.length; _b++) {
        var mapping = mappings_2[_b];
        var start = address > mapping.address ? address : mapping.address;
        var mappingEnd = mapping.address + BigInt(mapping.size);
        var overlapEnd = end < mappingEnd ? end : mappingEnd;
        if (start >= overlapEnd)
            continue;
        if (BigInt(found) + start - address !==
            BigInt(mapping.offset) + start - mapping.address)
            throw new GoBinaryFormatFailure("malformed", "Virtual address has ambiguous file mappings");
    }
    return found;
};
exports.mappedFileOffset = mappedFileOffset;
/** Recognize a wholly zero-filled span while refusing even partial file aliases. */
var isZeroFilledSpan = function (mappings, zeroFills, address, size) {
    var bytes = BigInt(size);
    if (!zeroFills.some(function (mapping) {
        return address >= mapping.address &&
            address + bytes <= mapping.address + mapping.size;
    }))
        return false;
    for (var _i = 0, mappings_3 = mappings; _i < mappings_3.length; _i++) {
        var mapping = mappings_3[_i];
        if (spansOverlap(address, bytes, mapping.address, BigInt(mapping.size)))
            throw new GoBinaryFormatFailure("malformed", "Virtual address has ambiguous file and zero-fill mappings");
    }
    return true;
};
exports.isZeroFilledSpan = isZeroFilledSpan;
var spansOverlap = function (address, size, otherAddress, otherSize) {
    return size > 0n &&
        otherSize > 0n &&
        address < otherAddress + otherSize &&
        otherAddress < address + size;
};
/** Decode metadata text without replacing invalid bytes or stripping an initial BOM. */
var goUtf8 = function (bytes, label) {
    try {
        return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes);
    }
    catch (cause) {
        throw new GoBinaryFormatFailure("malformed", "".concat(label, " contains malformed UTF-8: ").concat(String(cause)));
    }
};
exports.goUtf8 = goUtf8;
