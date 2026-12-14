"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.streamChunkToBuffer = void 0;
/** Parse a Node readable chunk without unchecked coercion. */
var streamChunkToBuffer = function (value) {
    if (Buffer.isBuffer(value))
        return value;
    if (value instanceof Uint8Array)
        return Buffer.from(value);
    if (typeof value === "string")
        return Buffer.from(value);
    throw new TypeError("Readable stream emitted a non-byte chunk");
};
exports.streamChunkToBuffer = streamChunkToBuffer;
