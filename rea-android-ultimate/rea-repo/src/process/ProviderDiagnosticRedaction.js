"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.redactCapturedTransportCredential = void 0;
/** Redact explicit transport credentials from complete and budget-cut output. */
var redactCapturedTransportCredential = function (stream, token, replacement) {
    if (token === undefined || token.length === 0)
        return stream.text;
    var text = stream.text;
    var cutOff = stream.observedBytes > stream.bytes;
    if (cutOff && !text.endsWith(token)) {
        var maximumPrefixLength = Math.min(text.length, token.length - 1);
        for (var prefixLength = maximumPrefixLength; prefixLength > 0; prefixLength -= 1) {
            if (text.endsWith(token.slice(0, prefixLength)))
                return "".concat(text
                    .slice(0, text.length - prefixLength)
                    .replaceAll(token, replacement)).concat(replacement);
        }
    }
    return text.replaceAll(token, replacement);
};
exports.redactCapturedTransportCredential = redactCapturedTransportCredential;
