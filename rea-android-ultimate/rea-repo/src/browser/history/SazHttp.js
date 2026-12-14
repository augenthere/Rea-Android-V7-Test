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
exports.decodeSazHttp = void 0;
var CaptureFormatError_js_1 = require("./CaptureFormatError.js");
/** Preserve ordered HTTP fields and the stored body; never dechunk, decompress or fetch. */
var decodeSazHttp = function (bytes, request) {
    var _a, _b, _c, _d, _e, _f, _g;
    var crlfSplit = bytes.indexOf("\r\n\r\n");
    // Once a CRLF separator is found, only an earlier LF separator can win.
    // Avoid searching an otherwise unrelated large body a second time.
    var lfSplit = bytes
        .subarray(0, crlfSplit < 0 ? bytes.length : crlfSplit)
        .indexOf("\n\n");
    // The first separator ends the headers. Later separators belong to the
    // stored body, which may use different line endings or contain binary data.
    var split = crlfSplit >= 0 && (lfSplit < 0 || crlfSplit < lfSplit) ? crlfSplit : -1;
    var boundary = split < 0 ? lfSplit : split;
    if (boundary < 0)
        throw new CaptureFormatError_js_1.CaptureFormatError("format", "SAZ HTTP message has no header/body separator.");
    var lines = bytes
        .subarray(0, boundary)
        .toString("latin1")
        .split(split < 0 ? "\n" : "\r\n");
    var first = (_a = lines.shift()) !== null && _a !== void 0 ? _a : "";
    var fields = request
        ? /^(\S+) +(\S+) +(HTTP\/\d+(?:\.\d+)?)$/.exec(first)
        : /^(HTTP\/\d+(?:\.\d+)?) +(\d{3})(?: (.*))?$/.exec(first);
    if (fields === null)
        throw new CaptureFormatError_js_1.CaptureFormatError("format", "SAZ HTTP start line is malformed.");
    var headers = [];
    for (var _i = 0, lines_1 = lines; _i < lines_1.length; _i++) {
        var line = lines_1[_i];
        if (/^[ \t]/.test(line)) {
            var previous = headers.at(-1);
            if (previous === undefined)
                throw new CaptureFormatError_js_1.CaptureFormatError("format", "SAZ HTTP header continuation has no field.");
            previous.value += "".concat(split < 0 ? "\n" : "\r\n").concat(line);
            continue;
        }
        var colon = line.indexOf(":");
        // HTTP/2 pseudo-headers use the second colon as the delimiter.
        var delimiter = colon === 0 ? line.indexOf(":", 1) : colon;
        if (delimiter < 1)
            throw new CaptureFormatError_js_1.CaptureFormatError("format", "SAZ HTTP header is malformed.");
        var name_1 = line.slice(0, delimiter);
        if (!/^:?[!#$%&'*+.^_`|~0-9A-Za-z-]+$/.test(name_1))
            throw new CaptureFormatError_js_1.CaptureFormatError("format", "SAZ HTTP header name is malformed.");
        headers.push({ name: name_1, value: line.slice(delimiter + 1) });
    }
    var start = request
        ? {
            method: (_b = fields[1]) !== null && _b !== void 0 ? _b : "",
            url: (_c = fields[2]) !== null && _c !== void 0 ? _c : "",
            http_version: (_d = fields[3]) !== null && _d !== void 0 ? _d : "",
        }
        : {
            http_version: (_e = fields[1]) !== null && _e !== void 0 ? _e : "",
            status: (_f = fields[2]) !== null && _f !== void 0 ? _f : "",
            reason: (_g = fields[3]) !== null && _g !== void 0 ? _g : "",
        };
    return __assign(__assign({}, start), { headers: headers, body: bytes.subarray(boundary + (split < 0 ? 2 : 4)) });
};
exports.decodeSazHttp = decodeSazHttp;
