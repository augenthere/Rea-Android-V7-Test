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
exports.decodeEvmBytecodeCarrier = exports.EvmCarrierFailure = void 0;
/** Expected carrier encoding failure, independent of the analysis engine. */
var EvmCarrierFailure = /** @class */ (function (_super) {
    __extends(EvmCarrierFailure, _super);
    function EvmCarrierFailure() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    return EvmCarrierFailure;
}(Error));
exports.EvmCarrierFailure = EvmCarrierFailure;
/** Decode only the explicitly selected representation; source carrier bytes are retained separately. */
var decodeEvmBytecodeCarrier = function (bytes, encoding) {
    if (encoding === "raw")
        return Uint8Array.from(bytes);
    var text;
    try {
        text = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes);
    }
    catch (cause) {
        throw new EvmCarrierFailure("Hex carrier must be valid UTF-8.", { cause: cause });
    }
    var code = text
        .replace(/^[\x09-\x0d\x20]+|[\x09-\x0d\x20]+$/g, "")
        .replace(/^0x/i, "");
    if (!/^(?:[a-fA-F0-9]{2})*$/.test(code))
        throw new EvmCarrierFailure("Hex carrier requires complete hexadecimal byte pairs, an optional 0x prefix and outer ASCII whitespace; interior separators are invalid.");
    return Uint8Array.from(Buffer.from(code, "hex"));
};
exports.decodeEvmBytecodeCarrier = decodeEvmBytecodeCarrier;
