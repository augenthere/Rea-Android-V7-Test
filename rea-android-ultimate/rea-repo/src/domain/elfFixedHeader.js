"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.readElfFixedHeader = void 0;
var result_js_1 = require("./result.js");
/**
 * Validate the common, fixed ELF header commitments.
 *
 * `bytes` may be a bounded prefix. `totalBytes` is the containing file size,
 * so the declared header extent is checked against the file without requiring
 * the whole declared extent to be present in this prefix.
 */
var readElfFixedHeader = function (bytes, totalBytes) {
    if (totalBytes === void 0) { totalBytes = bytes.length; }
    if (bytes.length >= 4 && bytes.toString("hex", 0, 4) !== "7f454c46")
        return (0, result_js_1.err)("not an ELF image");
    if (bytes.length < 16)
        return (0, result_js_1.err)("ELF identification is truncated");
    var classByte = bytes[4];
    if (classByte !== 1 && classByte !== 2)
        return (0, result_js_1.err)("unsupported ELF class");
    var dataByte = bytes[5];
    if (dataByte !== 1 && dataByte !== 2)
        return (0, result_js_1.err)("unsupported ELF endianness");
    if (bytes[6] !== 1)
        return (0, result_js_1.err)("unsupported ELF identification version");
    var elfClass = classByte === 1 ? 32 : 64;
    var minimumSize = elfClass === 32 ? 52 : 64;
    if (!Number.isSafeInteger(totalBytes) ||
        totalBytes < bytes.length ||
        totalBytes < minimumSize ||
        bytes.length < minimumSize)
        return (0, result_js_1.err)("truncated ELF header: an ELF".concat(elfClass, " header needs ").concat(minimumSize, " bytes; the file has ").concat(totalBytes));
    var littleEndian = dataByte === 1;
    var readU16 = function (offset) {
        return littleEndian ? bytes.readUInt16LE(offset) : bytes.readUInt16BE(offset);
    };
    var readU32 = function (offset) {
        return littleEndian ? bytes.readUInt32LE(offset) : bytes.readUInt32BE(offset);
    };
    if (readU32(20) !== 1)
        return (0, result_js_1.err)("unsupported ELF header version");
    var headerSize = readU16(elfClass === 32 ? 40 : 52);
    if (headerSize < minimumSize || headerSize > totalBytes)
        return (0, result_js_1.err)("invalid ELF header size");
    return (0, result_js_1.ok)({
        elfClass: elfClass,
        byteOrder: littleEndian ? "little" : "big",
        headerSize: headerSize,
    });
};
exports.readElfFixedHeader = readElfFixedHeader;
