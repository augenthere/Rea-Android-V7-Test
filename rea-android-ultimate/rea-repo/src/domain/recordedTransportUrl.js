"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseUrlQueryParameterNames = exports.parseRecordedTransportUrl = void 0;
/**
 * Interpret transport URL syntax once for credential exclusion and recorded-path
 * projection. Never use URL.pathname: it removes observed dot segments.
 * Noncanonical spellings may have parsed credentials but no safe raw span.
 */
var parseRecordedTransportUrl = function (value, options) {
    var _a, _b, _c;
    if (options === void 0) { options = {}; }
    var prefix = /^[\x00-\x20]*(?:([A-Za-z][A-Za-z0-9+.-]*):)?\/\//u.exec(value);
    var absolute = URL.parse(value);
    // Resolve references only to recognize credentials (including WHATWG's
    // backslash/control-character spellings), never to supply a projected origin.
    var parsed = absolute !== null && absolute !== void 0 ? absolute : URL.parse(value, "https://rea.invalid");
    var hasCredentials = parsed !== null && (parsed.username !== "" || parsed.password !== "");
    var origin = absolute !== null && absolute.origin !== "null" ? absolute.origin : null;
    if (prefix === null)
        return {
            origin: origin,
            path: null,
            credentials: hasCredentials ? "ambiguous" : null,
        };
    var authorityStart = prefix[0].length;
    var protocol = (_a = parsed === null || parsed === void 0 ? void 0 : parsed.protocol) !== null && _a !== void 0 ? _a : "".concat((_c = (_b = prefix[1]) === null || _b === void 0 ? void 0 : _b.toLowerCase()) !== null && _c !== void 0 ? _c : "https", ":");
    var special = ["ftp:", "file:", "http:", "https:", "ws:", "wss:"].includes(protocol);
    var authorityEnd = authorityStart;
    while (authorityEnd < value.length &&
        !"/?#".includes(value[authorityEnd]) &&
        !(special && value[authorityEnd] === "\\"))
        authorityEnd += 1;
    var authority = value.slice(authorityStart, authorityEnd);
    var stableAuthority = authority.length > 0 && !/[\t\n\r]/u.test(authority);
    var at = authority.lastIndexOf("@");
    var credentials = !stableAuthority && hasCredentials
        ? "ambiguous"
        : at >= 0
            ? { start: authorityStart, end: authorityStart + at + 1 }
            : hasCredentials
                ? "ambiguous"
                : null;
    // Only an explicit, unpadded scheme://authority has a recorded absolute path.
    // Backslashes are authority/path separators for special schemes in WHATWG.
    if (origin === null ||
        !/^[A-Za-z][A-Za-z0-9+.-]*:\/\//u.test(value) ||
        !stableAuthority ||
        (special && value[authorityEnd] === "\\"))
        return { origin: origin, path: null, credentials: credentials };
    var query = options.includeQuery === true ? { query: absolute.search } : {};
    if (value[authorityEnd] !== "/")
        return __assign({ origin: origin, path: "/", credentials: credentials }, query);
    var pathEnd = authorityEnd;
    while (pathEnd < value.length && !"?#".includes(value[pathEnd]))
        pathEnd += 1;
    return __assign({ origin: origin, path: value.slice(authorityEnd, pathEnd), credentials: credentials }, query);
};
exports.parseRecordedTransportUrl = parseRecordedTransportUrl;
/** WHATWG form-query name decoding; preserve order, repeats and empty names. */
var parseUrlQueryParameterNames = function (query) { return new URLSearchParams(query).keys(); };
exports.parseUrlQueryParameterNames = parseUrlQueryParameterNames;
