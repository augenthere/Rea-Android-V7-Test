"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.compareKunaAddresses = exports.normalizeKunaAddress = void 0;
/** Normalize a u64 selector without allocating a BigInt for unbounded digits. */
var normalizeKunaAddress = function (value) {
    if (typeof value !== "string")
        return undefined;
    var match = /^0x0*([0-9a-f]{1,16})$/iu.exec(value);
    return (match === null || match === void 0 ? void 0 : match[1]) === undefined
        ? undefined
        : "0x".concat(BigInt("0x".concat(match[1])).toString(16));
};
exports.normalizeKunaAddress = normalizeKunaAddress;
/** Sort canonical hexadecimal addresses numerically without BigInt allocations. */
var compareKunaAddresses = function (left, right) {
    return left.length - right.length || (left < right ? -1 : left > right ? 1 : 0);
};
exports.compareKunaAddresses = compareKunaAddresses;
