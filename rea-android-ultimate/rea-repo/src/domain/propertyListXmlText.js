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
exports.decodeXmlPlistText = exports.XmlPlistTextDecodeError = void 0;
var XmlPlistTextDecodeError = /** @class */ (function (_super) {
    __extends(XmlPlistTextDecodeError, _super);
    function XmlPlistTextDecodeError(reason, message, declaredEncoding, options) {
        var _this = _super.call(this, message, options) || this;
        _this.reason = reason;
        _this.declaredEncoding = declaredEncoding;
        _this.name = "XmlPlistTextDecodeError";
        return _this;
    }
    return XmlPlistTextDecodeError;
}(TypeError));
exports.XmlPlistTextDecodeError = XmlPlistTextDecodeError;
/** Decode BOM-aware XML plist text and verify any declaration against its bytes. */
var decodeXmlPlistText = function (bytes) {
    var _a;
    var encoding = bytes[0] === 0xff && bytes[1] === 0xfe
        ? "utf-16le"
        : bytes[0] === 0xfe && bytes[1] === 0xff
            ? "utf-16be"
            : "utf-8";
    var text;
    try {
        text = new TextDecoder(encoding, { fatal: true }).decode(bytes);
    }
    catch (cause) {
        throw new XmlPlistTextDecodeError("invalid-bytes", "XML text bytes are invalid for the detected encoding", undefined, { cause: cause });
    }
    var declaration = (_a = /^<\?xml\s[^?]*\bencoding\s*=\s*["']([^"']+)["']/u.exec(text)) === null || _a === void 0 ? void 0 : _a[1];
    var declared = declaration === null || declaration === void 0 ? void 0 : declaration.toLowerCase();
    if (declared !== undefined &&
        !["utf-8", "utf-16", "utf-16le", "utf-16be"].includes(declared))
        throw new XmlPlistTextDecodeError("unsupported-encoding", "Unsupported XML encoding declaration: ".concat(declaration, ". Supported encodings are UTF-8 and BOM-marked UTF-16 in either byte order."), declaration);
    if (declared !== undefined &&
        declared !== encoding &&
        !(encoding !== "utf-8" && declared === "utf-16"))
        throw new XmlPlistTextDecodeError("encoding-mismatch", "XML encoding declaration disagrees with its bytes", declaration);
    return text;
};
exports.decodeXmlPlistText = decodeXmlPlistText;
