"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.readPngHeaderDimensions = void 0;
var PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
var IHDR_TYPE = Buffer.from("IHDR");
/** Read screenshot dimensions from a byte-faithful PNG header, not a full image decode. */
var readPngHeaderDimensions = function (bytes) {
    if (bytes.byteLength < 24 ||
        !bytes.subarray(0, 8).equals(PNG_SIGNATURE) ||
        bytes.readUInt32BE(8) !== 13 ||
        !bytes.subarray(12, 16).equals(IHDR_TYPE))
        return undefined;
    var width = bytes.readUInt32BE(16);
    var height = bytes.readUInt32BE(20);
    return width === 0 ||
        height === 0 ||
        width > 2147483647 ||
        height > 2147483647
        ? undefined
        : { width: width, height: height };
};
exports.readPngHeaderDimensions = readPngHeaderDimensions;
