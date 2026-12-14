"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addressCoordinate = void 0;
/** Parse canonical native offsets without discarding their address space. */
var addressCoordinate = function (value) {
    var separator = value.lastIndexOf(":0x");
    if (separator === 0)
        return null;
    var space = separator < 0 ? null : value.slice(0, separator);
    var offset = separator < 0 ? value : value.slice(separator + 1);
    if (!/^0x[0-9a-f]+$/u.test(offset))
        return null;
    return { space: space, offset: BigInt(offset) };
};
exports.addressCoordinate = addressCoordinate;
