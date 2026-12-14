"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseMipsGnuAttributes = exports.MIPS_GNU_ATTRIBUTES_MAX_BYTES = void 0;
var result_js_1 = require("../domain/result.js");
/** Bound the section read before its declared size can drive allocation. */
exports.MIPS_GNU_ATTRIBUTES_MAX_BYTES = 4096;
var FORMAT_VERSION = 0x41;
var TAG_FILE = 1;
var TAG_GNU_MIPS_ABI_FP = 4;
var TAG_GNU_MIPS_ABI_MSA = 8;
/**
 * Read only GNU file-scope MIPS ABI attributes REA understands. Unknown
 * vendors, scopes and tags fail closed; their declarations are not skipped.
 */
var parseMipsGnuAttributes = function (bytes, littleEndian) {
    if (bytes.length === 0 || bytes[0] !== FORMAT_VERSION)
        return (0, result_js_1.err)("unsupported MIPS GNU attribute section format version");
    var readU32 = function (offset) {
        return littleEndian ? bytes.readUInt32LE(offset) : bytes.readUInt32BE(offset);
    };
    var readUleb = function (offset, end) {
        var value = 0;
        for (var index = 0; index < 5 && offset + index < end; index += 1) {
            var byte = bytes[offset + index];
            value += (byte & 0x7f) * Math.pow(2, (7 * index));
            if ((byte & 0x80) === 0)
                return value <= 0xffffffff
                    ? { value: value, next: offset + index + 1 }
                    : undefined;
        }
        return undefined;
    };
    var fpAbi = null;
    var msa = null;
    var vendorSeen = false;
    var position = 1;
    while (position < bytes.length) {
        if (bytes.length - position < 4)
            return (0, result_js_1.err)("truncated MIPS GNU attribute subsection length");
        var length_1 = readU32(position);
        if (length_1 < 4 || length_1 > bytes.length - position)
            return (0, result_js_1.err)("MIPS GNU attribute subsection length does not fit the section");
        var end = position + length_1;
        var vendorEnd = bytes.indexOf(0, position + 4);
        if (vendorEnd < 0 || vendorEnd >= end)
            return (0, result_js_1.err)("unterminated MIPS GNU attribute vendor name");
        if (bytes.toString("latin1", position + 4, vendorEnd) !== "gnu")
            return (0, result_js_1.err)("MIPS ELF declares non-GNU vendor attributes that REA does not inspect");
        if (vendorSeen)
            return (0, result_js_1.err)("duplicate MIPS GNU attribute vendor subsections");
        vendorSeen = true;
        var cursor = vendorEnd + 1;
        while (cursor < end) {
            var scopeStart = cursor;
            var scope = readUleb(cursor, end);
            if (scope === undefined)
                return (0, result_js_1.err)("malformed MIPS GNU attribute scope tag");
            if (scope.value !== TAG_FILE)
                return (0, result_js_1.err)("MIPS GNU attributes scoped to sections or symbols are not inspected by REA");
            if (end - scope.next < 4)
                return (0, result_js_1.err)("truncated MIPS GNU attribute scope length");
            var scopeLength = readU32(scope.next);
            if (scopeLength < scope.next + 4 - scopeStart ||
                scopeLength > end - scopeStart)
                return (0, result_js_1.err)("MIPS GNU attribute scope length does not fit its subsection");
            var scopeEnd = scopeStart + scopeLength;
            cursor = scope.next + 4;
            while (cursor < scopeEnd) {
                var tag = readUleb(cursor, scopeEnd);
                if (tag === undefined)
                    return (0, result_js_1.err)("malformed MIPS GNU attribute tag");
                if (tag.value !== TAG_GNU_MIPS_ABI_FP &&
                    tag.value !== TAG_GNU_MIPS_ABI_MSA)
                    return (0, result_js_1.err)("MIPS ELF declares GNU attribute tag ".concat(tag.value, ", which REA does not inspect"));
                var value = readUleb(tag.next, scopeEnd);
                if (value === undefined)
                    return (0, result_js_1.err)("malformed MIPS GNU attribute value");
                if (tag.value === TAG_GNU_MIPS_ABI_FP) {
                    if (fpAbi !== null)
                        return (0, result_js_1.err)("duplicate MIPS GNU floating-point ABI attributes");
                    fpAbi = value.value;
                }
                else {
                    if (msa !== null)
                        return (0, result_js_1.err)("duplicate MIPS GNU MSA ABI attributes");
                    msa = value.value;
                }
                cursor = value.next;
            }
            cursor = scopeEnd;
        }
        position = end;
    }
    return (0, result_js_1.ok)({ fpAbi: fpAbi, msa: msa });
};
exports.parseMipsGnuAttributes = parseMipsGnuAttributes;
