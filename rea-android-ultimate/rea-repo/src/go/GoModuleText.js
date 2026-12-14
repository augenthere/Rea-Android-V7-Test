"use strict";
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseGoModuleBytes = exports.parseGoModuleText = void 0;
var utf8 = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
var escapes = new Map([
    ["a", 7],
    ["b", 8],
    ["f", 12],
    ["n", 10],
    ["r", 13],
    ["t", 9],
    ["v", 11],
    ["\\", 92],
    ['"', 34],
]);
var quoted = function (input) {
    if (input.startsWith("`")) {
        var end = input.indexOf("`", 1);
        return end < 0
            ? null
            : { value: input.slice(1, end).replace(/\r/g, ""), end: end + 1 };
    }
    if (!input.startsWith('"'))
        return null;
    var output = Buffer.alloc(input.length * 3);
    var length = 0;
    for (var index = 1; index < input.length;) {
        var character = input[index];
        if (character === '"') {
            try {
                return {
                    value: utf8.decode(output.subarray(0, length)),
                    end: index + 1,
                };
            }
            catch (_a) {
                return null;
            }
        }
        if (character === "\n")
            return null;
        if (character !== "\\") {
            var point = input.codePointAt(index);
            if (point === undefined)
                return null;
            length += output.write(String.fromCodePoint(point), length, "utf8");
            index += point > 0xffff ? 2 : 1;
            continue;
        }
        var escaped = input[index + 1];
        if (escaped === undefined)
            return null;
        var simple = escapes.get(escaped);
        if (simple !== undefined) {
            output[length++] = simple;
            index += 2;
            continue;
        }
        var digits = escaped === "x" ? 2 : escaped === "u" ? 4 : escaped === "U" ? 8 : 0;
        if (digits > 0) {
            var encoded = input.slice(index + 2, index + 2 + digits);
            if (encoded.length !== digits || !/^[a-f\d]+$/i.test(encoded))
                return null;
            var point = Number.parseInt(encoded, 16);
            if (escaped === "x")
                output[length++] = point;
            else {
                if (point > 0x10ffff || (point >= 0xd800 && point <= 0xdfff))
                    return null;
                length += output.write(String.fromCodePoint(point), length, "utf8");
            }
            index += 2 + digits;
            continue;
        }
        var octal = input.slice(index + 1, index + 4);
        if (!/^[0-7]{3}$/.test(octal))
            return null;
        var byte = Number.parseInt(octal, 8);
        if (byte > 255)
            return null;
        output[length++] = byte;
        index += 4;
    }
    return null;
};
var setting = function (input) {
    var key;
    var rawValue;
    if (input.startsWith('"') || input.startsWith("`")) {
        var decoded = quoted(input);
        if (decoded === null || input[decoded.end] !== "=")
            return null;
        key = decoded.value;
        rawValue = input.slice(decoded.end + 1);
    }
    else {
        var separator = input.indexOf("=");
        if (separator < 1)
            return null;
        key = input.slice(0, separator);
        if (/[= \t\r\n"`]/.test(key))
            return null;
        rawValue = input.slice(separator + 1);
    }
    if (rawValue.startsWith('"') || rawValue.startsWith("`")) {
        var decoded = quoted(rawValue);
        return decoded !== null && decoded.end === rawValue.length
            ? { key: key, value: decoded.value }
            : null;
    }
    return /[ \t\r\n"`]/.test(rawValue) ? null : { key: key, value: rawValue };
};
var moduleLine = function (fields) {
    var _a;
    var path = fields[0], version = fields[1];
    if ((fields.length !== 2 && fields.length !== 3) ||
        path === undefined ||
        version === undefined)
        return null;
    return { path: path, version: version, sum: (_a = fields[2]) !== null && _a !== void 0 ? _a : null, replacement: null };
};
function moduleSourceLines(source) {
    var start, newline, end, line, bytes;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                start = 0;
                _a.label = 1;
            case 1:
                if (!(start < source.length)) return [3 /*break*/, 3];
                newline = typeof source === "string"
                    ? source.indexOf("\n", start)
                    : source.indexOf(10, start);
                end = newline < 0 ? source.length : newline;
                line = void 0;
                if (typeof source === "string")
                    line = source.slice(start, end);
                else {
                    bytes = source.subarray(start, end);
                    try {
                        line = utf8.decode(bytes);
                    }
                    catch (_b) {
                        line = bytes;
                    }
                }
                return [4 /*yield*/, { line: line, terminated: newline >= 0 }];
            case 2:
                _a.sent();
                if (newline < 0)
                    return [2 /*return*/];
                start = newline + 1;
                return [3 /*break*/, 1];
            case 3: return [2 /*return*/];
        }
    });
}
var modulePrefixes = ["mod\t", "dep\t", "=>\t"].map(function (prefix) {
    return Buffer.from(prefix);
});
var parseModuleRecords = function (source) {
    var path = null;
    var main = null;
    var dependencies = [];
    var settings = [];
    var unparsed_lines = [];
    var unparsed_line_bytes_base64 = [];
    var last = null;
    var _loop_1 = function (line, terminated) {
        if (typeof line !== "string") {
            unparsed_line_bytes_base64.push(line.toString("base64"));
            if (modulePrefixes.some(function (prefix) {
                return line.subarray(0, prefix.length).equals(prefix);
            }))
                last = null;
            return "continue";
        }
        if (line === "")
            return "continue";
        if (!terminated) {
            unparsed_lines.push(line);
            return "continue";
        }
        if (line.startsWith("path\t") && path === null) {
            path = line.slice(5);
            return "continue";
        }
        if (line.startsWith("mod\t") || line.startsWith("dep\t")) {
            var value = moduleLine(line.slice(4).split("\t"));
            last = null;
            if (value !== null && (!line.startsWith("mod\t") || main === null)) {
                if (line.startsWith("mod\t"))
                    main = value;
                else
                    dependencies.push(value);
                last = value;
                return "continue";
            }
        }
        else if (line.startsWith("=>\t")) {
            var fields = line.slice(3).split("\t");
            var value = moduleLine(fields);
            if (fields.length === 3 && value !== null && last !== null) {
                last.replacement = {
                    path: value.path,
                    version: value.version,
                    sum: value.sum,
                };
                last = null;
                return "continue";
            }
            last = null;
        }
        else if (line.startsWith("build\t")) {
            var value = setting(line.slice(6));
            if (value !== null) {
                settings.push(value);
                return "continue";
            }
        }
        unparsed_lines.push(line);
    };
    for (var _i = 0, _a = moduleSourceLines(source); _i < _a.length; _i++) {
        var _b = _a[_i], line = _b.line, terminated = _b.terminated;
        _loop_1(line, terminated);
    }
    return {
        path: path,
        main: main,
        dependencies: dependencies,
        settings: settings,
        unparsed_lines: unparsed_lines,
        unparsed_line_bytes_base64: unparsed_line_bytes_base64,
        complete: unparsed_lines.length + unparsed_line_bytes_base64.length === 0,
    };
};
/** Decode Go's module records while preserving unsupported/malformed source lines. */
var parseGoModuleText = function (text) {
    return parseModuleRecords(text);
};
exports.parseGoModuleText = parseGoModuleText;
/** Decode an unframed Go module body while retaining non-UTF-8 line bytes exactly. */
var parseGoModuleBytes = function (bytes) {
    return parseModuleRecords(bytes);
};
exports.parseGoModuleBytes = parseGoModuleBytes;
