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
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.jsonParts = jsonParts;
exports.canonicalJsonParts = canonicalJsonParts;
exports.bufferedJsonParts = bufferedJsonParts;
/** Encode ordinary JSON as bounded string parts without a document-sized allocation. */
function jsonParts(value, pretty) {
    if (pretty === void 0) { pretty = false; }
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [5 /*yield**/, __values(encodeValue(value, pretty, false))];
            case 1:
                _a.sent();
                return [2 /*return*/];
        }
    });
}
/** Encode validated JSON with canonical key ordering without allocating the whole document. */
function canonicalJsonParts(value) {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [5 /*yield**/, __values(encodeValue(value, false, true))];
            case 1:
                _a.sent();
                return [2 /*return*/];
        }
    });
}
/** Buffer JSON parts while preserving complete UTF-16 surrogate pairs. */
function bufferedJsonParts(parts) {
    var buffer, _i, parts_1, part;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                buffer = "";
                _i = 0, parts_1 = parts;
                _a.label = 1;
            case 1:
                if (!(_i < parts_1.length)) return [3 /*break*/, 5];
                part = parts_1[_i];
                if (!(buffer.length + part.length > 64 * 1024 && buffer !== "")) return [3 /*break*/, 3];
                return [4 /*yield*/, buffer];
            case 2:
                _a.sent();
                buffer = "";
                _a.label = 3;
            case 3:
                buffer += part;
                _a.label = 4;
            case 4:
                _i++;
                return [3 /*break*/, 1];
            case 5:
                if (!(buffer !== "")) return [3 /*break*/, 7];
                return [4 /*yield*/, buffer];
            case 6:
                _a.sent();
                _a.label = 7;
            case 7: return [2 /*return*/];
        }
    });
}
function encodeString(value) {
    var start, end, last, next;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                if (!(value.length <= 8192)) return [3 /*break*/, 2];
                return [4 /*yield*/, JSON.stringify(value)];
            case 1:
                _a.sent();
                return [2 /*return*/];
            case 2: return [4 /*yield*/, '"'];
            case 3:
                _a.sent();
                start = 0;
                _a.label = 4;
            case 4:
                if (!(start < value.length)) return [3 /*break*/, 7];
                end = Math.min(start + 8192, value.length);
                last = value.charCodeAt(end - 1);
                next = value.charCodeAt(end);
                // Keep a surrogate pair in the same JSON.stringify and UTF-8 write.
                if (end < value.length &&
                    last >= 0xd800 &&
                    last <= 0xdbff &&
                    next >= 0xdc00 &&
                    next <= 0xdfff)
                    end -= 1;
                return [4 /*yield*/, JSON.stringify(value.slice(start, end)).slice(1, -1)];
            case 5:
                _a.sent();
                start = end;
                _a.label = 6;
            case 6: return [3 /*break*/, 4];
            case 7: return [4 /*yield*/, '"'];
            case 8:
                _a.sent();
                return [2 /*return*/];
        }
    });
}
/** Encoded text accumulated before it is yielded as one part. */
var PART_CHARACTERS = 16 * 1024;
var indentation = [];
var indent = function (depth) { var _a; return ((_a = indentation[depth]) !== null && _a !== void 0 ? _a : (indentation[depth] = "\n".concat("  ".repeat(depth)))); };
/** Encoded text of a scalar, or undefined for a container or a long string. */
var scalarText = function (value) {
    if (typeof value === "string")
        return value.length <= 8192 ? JSON.stringify(value) : undefined;
    if (value === null)
        return "null";
    if (typeof value === "boolean")
        return String(value);
    if (typeof value === "number" && Number.isFinite(value))
        return String(value);
    return undefined;
};
var openContainer = function (value, depth, ancestors, canonical) {
    var _a;
    if (typeof value !== "object" || value === null)
        throw new TypeError("JSON output requires ordinary JSON values");
    if (ancestors.has(value))
        throw new TypeError("JSON output contains a circular reference");
    var array = Array.isArray(value);
    if (!array && Object.prototype.toString.call(value) !== "[object Object]")
        throw new TypeError("JSON output requires ordinary JSON objects");
    ancestors.add(value);
    var keys = array ? undefined : Object.keys(value);
    if (canonical)
        keys === null || keys === void 0 ? void 0 : keys.sort();
    var count = array ? value.length : ((_a = keys === null || keys === void 0 ? void 0 : keys.length) !== null && _a !== void 0 ? _a : 0);
    return { value: value, array: array, keys: keys, count: count, depth: depth, index: 0, written: 0 };
};
/** The next written member of a container, skipping values JSON omits. */
var nextMember = function (frame) {
    var _a;
    while (frame.index < frame.count) {
        var index = frame.index;
        frame.index += 1;
        if (frame.array)
            return { key: undefined, item: Reflect.get(frame.value, index) };
        var key = (_a = frame.keys) === null || _a === void 0 ? void 0 : _a[index];
        if (key === undefined)
            throw new TypeError("JSON object changed during serialization");
        var item = Reflect.get(frame.value, key);
        // Incur's filter can select inherited methods. Match native JSON's
        // omission without eagerly reading the rest of a bounded result.
        if (item !== undefined &&
            typeof item !== "function" &&
            typeof item !== "symbol")
            return { key: key, item: item };
    }
    return undefined;
};
/**
 * Encode iteratively into bounded parts. Recursive `yield*` delegation passed
 * every token through one generator frame per nesting level, which dominated
 * the cost of writing large nested results.
 */
function encodeValue(root, pretty, canonical) {
    var ancestors, stack, buffer, pending, hasPending, text, frame_1, frame, member, key;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                ancestors = new Set();
                stack = [];
                buffer = "";
                pending = root;
                hasPending = true;
                _a.label = 1;
            case 1:
                if (!true) return [3 /*break*/, 16];
                if (!hasPending) return [3 /*break*/, 7];
                hasPending = false;
                text = scalarText(pending);
                if (!(text !== undefined)) return [3 /*break*/, 2];
                buffer += text;
                return [3 /*break*/, 7];
            case 2:
                if (!(typeof pending === "string")) return [3 /*break*/, 6];
                if (!(buffer !== "")) return [3 /*break*/, 4];
                return [4 /*yield*/, buffer];
            case 3:
                _a.sent();
                _a.label = 4;
            case 4:
                buffer = "";
                return [5 /*yield**/, __values(encodeString(pending))];
            case 5:
                _a.sent();
                return [3 /*break*/, 7];
            case 6:
                frame_1 = openContainer(pending, stack.length, ancestors, canonical);
                stack.push(frame_1);
                buffer += frame_1.array ? "[" : "{";
                _a.label = 7;
            case 7:
                if (!(buffer.length >= PART_CHARACTERS)) return [3 /*break*/, 9];
                return [4 /*yield*/, buffer];
            case 8:
                _a.sent();
                buffer = "";
                _a.label = 9;
            case 9:
                frame = stack.at(-1);
                if (frame === undefined)
                    return [3 /*break*/, 16];
                member = nextMember(frame);
                if (member === undefined) {
                    if (pretty && frame.written > 0)
                        buffer += indent(frame.depth);
                    buffer += frame.array ? "]" : "}";
                    ancestors.delete(frame.value);
                    stack.pop();
                    return [3 /*break*/, 1];
                }
                if (frame.written > 0)
                    buffer += ",";
                if (pretty)
                    buffer += indent(frame.depth + 1);
                if (!(member.key !== undefined)) return [3 /*break*/, 15];
                key = scalarText(member.key);
                if (!(key !== undefined)) return [3 /*break*/, 10];
                buffer += key;
                return [3 /*break*/, 14];
            case 10:
                if (!(buffer !== "")) return [3 /*break*/, 12];
                return [4 /*yield*/, buffer];
            case 11:
                _a.sent();
                _a.label = 12;
            case 12:
                buffer = "";
                return [5 /*yield**/, __values(encodeString(member.key))];
            case 13:
                _a.sent();
                _a.label = 14;
            case 14:
                buffer += pretty ? ": " : ":";
                _a.label = 15;
            case 15:
                frame.written += 1;
                pending = member.item;
                hasPending = true;
                return [3 /*break*/, 1];
            case 16:
                if (!(buffer !== "")) return [3 /*break*/, 18];
                return [4 /*yield*/, buffer];
            case 17:
                _a.sent();
                _a.label = 18;
            case 18: return [2 /*return*/];
        }
    });
}
