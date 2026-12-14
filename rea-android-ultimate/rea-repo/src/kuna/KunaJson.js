"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseKunaJson = exports.kunaAddressFromJsonNumber = void 0;
/** Read a numeric u64 address from its exact JSON token, before rounding. */
var kunaAddressFromJsonNumber = function (source, key) {
    if (source === undefined ||
        source.length > 20 ||
        !/^(?:0|[1-9][0-9]*)$/u.test(source))
        throw new Error("invalid numeric address in ".concat(key));
    var exact = BigInt(source);
    if (exact > 0xffffffffffffffffn)
        throw new Error("address in ".concat(key, " exceeds u64"));
    return "0x".concat(exact.toString(16));
};
exports.kunaAddressFromJsonNumber = kunaAddressFromJsonNumber;
/** Parse numeric u64 addresses from their exact JSON tokens, before rounding. */
var parseKunaJson = function (text, limit, addressKeys) {
    if (Buffer.byteLength(text) > limit)
        throw new Error("Kuna JSON exceeds its buffered capacity");
    return JSON.parse(text, function (key, value, context) {
        if (!addressKeys.has(key) || value === null)
            return value;
        if (typeof value !== "number")
            throw new Error("invalid numeric address in ".concat(key));
        return (0, exports.kunaAddressFromJsonNumber)(context === null || context === void 0 ? void 0 : context.source, key);
    });
};
exports.parseKunaJson = parseKunaJson;
