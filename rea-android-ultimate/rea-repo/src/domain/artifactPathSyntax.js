"use strict";
/**
 * Pure string predicates for artifact path syntax. The local artifact
 * resolver, the Electron native specifier check, and (by reference) the
 * live-DOM and source-map URL handling share these character-level rules.
 *
 * Policy divergence (deliberate, not yet unified):
 * - Local artifact paths resolve against an inventoried container root and
 *   report rejected | external | not-found. Confinement is lexical
 *   (normalizeJoinedLogicalPath must stay inside the root).
 * - Live DOM destinations resolve against the document base URL and report
 *   approved | outside_policy | unsupported against allowedOrigins
 *   (see CdpCaptureDocuments.domDestination).
 * - Source-map fetches require exact-origin http(s) without credentials
 *   (see WebSourceMapFetcher.approvedUrl).
 * Unifying those outcome vocabularies is a separate, observable change.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.percentDecodeUrlPath = exports.htmlUrlText = exports.admitsCanonicalPathSyntax = exports.stripQueryAndFragment = exports.looksExternal = exports.hasScheme = void 0;
/** Whether a reference carries a URI scheme (`https:`, `file:`, …). */
var hasScheme = function (value) {
    return /^[A-Za-z][A-Za-z0-9+.-]*:/u.test(value);
};
exports.hasScheme = hasScheme;
/** Whether a reference is scheme-qualified or protocol-relative. */
var looksExternal = function (value) {
    return (0, exports.hasScheme)(value) || value.startsWith("//");
};
exports.looksExternal = looksExternal;
/** Drop any query string and fragment from a declared reference. */
var stripQueryAndFragment = function (value) { var _a, _b; return (_b = (_a = value.split("#", 1)[0]) === null || _a === void 0 ? void 0 : _a.split("?", 1)[0]) !== null && _b !== void 0 ? _b : ""; };
exports.stripQueryAndFragment = stripQueryAndFragment;
/** Path syntax admitted for a canonical artifact path. */
var admitsCanonicalPathSyntax = function (value) {
    return !value.includes("\0") &&
        !value.includes("\\") &&
        !/%(?:2e|2f|5c)/iu.test(value);
};
exports.admitsCanonicalPathSyntax = admitsCanonicalPathSyntax;
/** C0 controls and space, which the URL parser strips around its input. */
var isUrlTrimmed = function (code) { return code <= 0x20; };
/**
 * The URL text a browser parses from an HTML URL attribute: HTML strips
 * surrounding ASCII whitespace, and the URL parser strips surrounding C0
 * controls and spaces and removes every tab and newline.
 */
var htmlUrlText = function (value) {
    var start = 0;
    var end = value.length;
    while (start < end && isUrlTrimmed(value.charCodeAt(start)))
        start += 1;
    while (end > start && isUrlTrimmed(value.charCodeAt(end - 1)))
        end -= 1;
    return value.slice(start, end).replace(/[\t\n\r]/gu, "");
};
exports.htmlUrlText = htmlUrlText;
var UTF8 = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
var UTF8_ENCODER = new TextEncoder();
/**
 * Percent-decode a URL path as the URL standard does: valid `%XX` sequences
 * become bytes and any other `%` stays literal. Returns null when the bytes
 * are not UTF-8 or include NUL, because no canonical artifact path can match
 * them. Callers refuse encoded dot and separator bytes before decoding.
 */
var percentDecodeUrlPath = function (value) {
    var _a;
    if (!/%[0-9a-f]{2}/iu.test(value))
        return value;
    var bytes = [];
    for (var index = 0; index < value.length;) {
        var escape_1 = value.slice(index, index + 3);
        if (/^%[0-9a-f]{2}$/iu.test(escape_1)) {
            bytes.push(Number.parseInt(escape_1.slice(1), 16));
            index += 3;
            continue;
        }
        var character = String.fromCodePoint((_a = value.codePointAt(index)) !== null && _a !== void 0 ? _a : 0);
        bytes.push.apply(bytes, UTF8_ENCODER.encode(character));
        index += character.length;
    }
    try {
        var decoded = UTF8.decode(new Uint8Array(bytes));
        return decoded.includes("\0") ? null : decoded;
    }
    catch (cause) {
        // Invalid UTF-8 cannot name an inventoried path.
        void cause;
        return null;
    }
};
exports.percentDecodeUrlPath = percentDecodeUrlPath;
