"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.boundedUtf8Text = void 0;
/** Keep a UTF-8 string within a byte budget without cutting a code point. */
var boundedUtf8Text = function (value, maximumBytes) {
    var bytes = 0;
    var end = 0;
    for (var _i = 0, value_1 = value; _i < value_1.length; _i++) {
        var codePoint = value_1[_i];
        var codePointBytes = Buffer.byteLength(codePoint, "utf8");
        if (bytes + codePointBytes > maximumBytes)
            return { text: value.slice(0, end), truncated: true };
        bytes += codePointBytes;
        end += codePoint.length;
    }
    return { text: value, truncated: false };
};
exports.boundedUtf8Text = boundedUtf8Text;
