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
exports.parseGhidraJavaProperties = void 0;
/** Parse Java Properties.load(InputStream) syntax from its ISO-8859-1 text. */
var parseGhidraJavaProperties = function (content) {
    var values = new Map();
    for (var _i = 0, _a = logicalPropertyLines(content); _i < _a.length; _i++) {
        var line = _a[_i];
        var start = 0;
        while (isPropertyWhitespace(line[start]))
            start += 1;
        if (start === line.length || line[start] === "#" || line[start] === "!")
            continue;
        var end = start;
        var escaped = false;
        while (end < line.length) {
            var character = line[end];
            if (!escaped &&
                (character === "=" ||
                    character === ":" ||
                    isPropertyWhitespace(character)))
                break;
            if (character === "\\")
                escaped = !escaped;
            else
                escaped = false;
            end += 1;
        }
        var valueStart = end;
        while (isPropertyWhitespace(line[valueStart]))
            valueStart += 1;
        if (line[valueStart] === "=" || line[valueStart] === ":")
            valueStart += 1;
        while (isPropertyWhitespace(line[valueStart]))
            valueStart += 1;
        var key = decodePropertyEscapes(line.slice(start, end));
        if (!key.ok)
            return key;
        var value = decodePropertyEscapes(line.slice(valueStart));
        if (!value.ok)
            return value;
        values.set(key.value, value.value);
    }
    return { ok: true, value: values };
};
exports.parseGhidraJavaProperties = parseGhidraJavaProperties;
var isPropertyWhitespace = function (value) {
    return value === " " || value === "\t" || value === "\f";
};
/** Join odd-backslash continuations while stripping leading continuation space. */
function logicalPropertyLines(content) {
    var physicalStart, logical, continuing, physicalEnd, line, leading, comment, continued, slashes, index;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                physicalStart = 0;
                logical = "";
                continuing = false;
                _a.label = 1;
            case 1:
                if (!(physicalStart <= content.length)) return [3 /*break*/, 4];
                physicalEnd = physicalStart;
                while (physicalEnd < content.length &&
                    content[physicalEnd] !== "\n" &&
                    content[physicalEnd] !== "\r")
                    physicalEnd += 1;
                line = content.slice(physicalStart, physicalEnd);
                leading = 0;
                while (isPropertyWhitespace(line[leading]))
                    leading += 1;
                comment = !continuing && (line[leading] === "#" || line[leading] === "!");
                if (continuing)
                    line = line.slice(leading);
                continued = false;
                if (!comment) {
                    slashes = 0;
                    for (index = line.length - 1; index >= 0 && line[index] === "\\"; index -= 1)
                        slashes += 1;
                    continued = slashes % 2 === 1;
                    logical += continued ? line.slice(0, -1) : line;
                }
                if (!!continued) return [3 /*break*/, 3];
                return [4 /*yield*/, logical];
            case 2:
                _a.sent();
                logical = "";
                _a.label = 3;
            case 3:
                continuing = continued;
                if (physicalEnd === content.length)
                    return [3 /*break*/, 4];
                physicalStart =
                    content[physicalEnd] === "\r" && content[physicalEnd + 1] === "\n"
                        ? physicalEnd + 2
                        : physicalEnd + 1;
                return [3 /*break*/, 1];
            case 4:
                if (!continuing) return [3 /*break*/, 6];
                return [4 /*yield*/, logical];
            case 5:
                _a.sent();
                _a.label = 6;
            case 6: return [2 /*return*/];
        }
    });
}
var decodePropertyEscapes = function (value) {
    var result = "";
    for (var index = 0; index < value.length; index += 1) {
        var character = value[index];
        if (character !== "\\") {
            result += character;
            continue;
        }
        var escaped = value[++index];
        if (escaped === undefined)
            return { ok: false, error: "Trailing escape in Java properties value" };
        if (escaped === "t")
            result += "\t";
        else if (escaped === "n")
            result += "\n";
        else if (escaped === "r")
            result += "\r";
        else if (escaped === "f")
            result += "\f";
        else if (escaped === "u") {
            var digits = value.slice(index + 1, index + 5);
            if (digits.length !== 4 || !/^[0-9a-f]{4}$/iu.test(digits))
                return {
                    ok: false,
                    error: "Malformed Unicode escape in Java properties file",
                };
            result += String.fromCharCode(Number.parseInt(digits, 16));
            index += 4;
        }
        else
            result += escaped;
    }
    return { ok: true, value: result };
};
