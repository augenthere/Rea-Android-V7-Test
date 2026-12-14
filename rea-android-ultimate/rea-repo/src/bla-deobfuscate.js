"use strict";
/**
 * String decryption module for BLA-encrypted strings.
 *
 * Reverses AST Span XOR + keystream encryption. Provides helpers to extract
 * candidate encrypted strings and decrypt them with a provided key/nonce.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.decryptBlaString = decryptBlaString;
exports.extractEncryptedStrings = extractEncryptedStrings;
function xorBytes(data, key) {
    var out = new Uint8Array(data.length);
    for (var i = 0; i < data.length; i++) {
        out[i] = data[i] ^ key[i % key.length];
    }
    return out;
}
function keystream(key, nonce, length) {
    var _a, _b;
    var stream = new Uint8Array(length);
    var state = 0x9e3779b9;
    for (var i = 0; i < length; i++) {
        state = (state * 31 + ((_a = key[i % key.length]) !== null && _a !== void 0 ? _a : 0) + ((_b = nonce[i % nonce.length]) !== null && _b !== void 0 ? _b : 0)) >>> 0;
        stream[i] = state & 0xff;
    }
    return stream;
}
function decryptBlaString(encrypted, key, nonce) {
    var _a, _b;
    try {
        if (!encrypted || !encrypted.cipher) {
            throw new Error("encrypted.cipher is required");
        }
        if (!key || key.length === 0) {
            throw new Error("decryption key is required");
        }
        var n = (_a = nonce !== null && nonce !== void 0 ? nonce : encrypted.nonce) !== null && _a !== void 0 ? _a : new Uint8Array([0]);
        var span = (_b = encrypted.span) !== null && _b !== void 0 ? _b : encrypted.cipher.length;
        var sliced = encrypted.cipher.slice(0, span);
        var stream = keystream(key, n, sliced.length);
        var xored = xorBytes(sliced, stream);
        var plaintext = new TextDecoder("utf-8", { fatal: false }).decode(xored);
        return { plaintext: plaintext, ok: true };
    }
    catch (err) {
        return { plaintext: "", ok: false, error: String(err) };
    }
}
function extractEncryptedStrings(text) {
    var pattern = /BLA_ENC\(([^)]+)\)/g;
    var results = [];
    var match;
    while ((match = pattern.exec(text)) !== null) {
        results.push(match[1]);
    }
    return results;
}
exports.default = decryptBlaString;
