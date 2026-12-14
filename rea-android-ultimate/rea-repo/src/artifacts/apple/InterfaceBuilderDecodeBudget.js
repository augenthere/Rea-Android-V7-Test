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
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _InterfaceBuilderDecodeBudget_initialBytes, _InterfaceBuilderDecodeBudget_remainingBytes;
Object.defineProperty(exports, "__esModule", { value: true });
exports.estimateBinaryPlistExpansion = exports.preflightPropertyListDecode = exports.InterfaceBuilderDecodeBudget = exports.InterfaceBuilderDecodeBudgetExceeded = void 0;
var propertyListXmlText_js_1 = require("../../domain/propertyListXmlText.js");
var appleArchiveFormat_js_1 = require("../../domain/apple/appleArchiveFormat.js");
/** A named resource-limit failure that keeps budget exhaustion out of decode errors. */
var InterfaceBuilderDecodeBudgetExceeded = /** @class */ (function (_super) {
    __extends(InterfaceBuilderDecodeBudgetExceeded, _super);
    function InterfaceBuilderDecodeBudgetExceeded(reason, message) {
        var _this = _super.call(this, message) || this;
        _this.reason = reason;
        _this.name = "InterfaceBuilderDecodeBudgetExceeded";
        return _this;
    }
    return InterfaceBuilderDecodeBudgetExceeded;
}(Error));
exports.InterfaceBuilderDecodeBudgetExceeded = InterfaceBuilderDecodeBudgetExceeded;
/** Shared byte budget for decoder records and projected archive data. */
var InterfaceBuilderDecodeBudget = /** @class */ (function () {
    function InterfaceBuilderDecodeBudget(maxBytes) {
        _InterfaceBuilderDecodeBudget_initialBytes.set(this, void 0);
        _InterfaceBuilderDecodeBudget_remainingBytes.set(this, void 0);
        __classPrivateFieldSet(this, _InterfaceBuilderDecodeBudget_initialBytes, maxBytes, "f");
        __classPrivateFieldSet(this, _InterfaceBuilderDecodeBudget_remainingBytes, maxBytes, "f");
    }
    Object.defineProperty(InterfaceBuilderDecodeBudget.prototype, "remainingBytes", {
        /** Representation bytes still available for the current inspection. */
        get: function () {
            return __classPrivateFieldGet(this, _InterfaceBuilderDecodeBudget_remainingBytes, "f");
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(InterfaceBuilderDecodeBudget.prototype, "usedBytes", {
        /** Representation bytes reserved so far. */
        get: function () {
            return __classPrivateFieldGet(this, _InterfaceBuilderDecodeBudget_initialBytes, "f") - __classPrivateFieldGet(this, _InterfaceBuilderDecodeBudget_remainingBytes, "f");
        },
        enumerable: false,
        configurable: true
    });
    /** Reserve representation bytes before allocation, or report exhaustion. */
    InterfaceBuilderDecodeBudget.prototype.reserve = function (bytes, message) {
        if (!Number.isSafeInteger(bytes) ||
            bytes < 0 ||
            bytes > __classPrivateFieldGet(this, _InterfaceBuilderDecodeBudget_remainingBytes, "f"))
            throw new InterfaceBuilderDecodeBudgetExceeded("aggregate_decode_budget_exhausted", message);
        __classPrivateFieldSet(this, _InterfaceBuilderDecodeBudget_remainingBytes, __classPrivateFieldGet(this, _InterfaceBuilderDecodeBudget_remainingBytes, "f") - bytes, "f");
    };
    /** Return a reservation whose representation was rejected and not retained. */
    InterfaceBuilderDecodeBudget.prototype.release = function (bytes) {
        __classPrivateFieldSet(this, _InterfaceBuilderDecodeBudget_remainingBytes, Math.min(__classPrivateFieldGet(this, _InterfaceBuilderDecodeBudget_initialBytes, "f"), __classPrivateFieldGet(this, _InterfaceBuilderDecodeBudget_remainingBytes, "f") + bytes), "f");
    };
    /** Reserve an upper bound for one JSON-serialized string occurrence. */
    InterfaceBuilderDecodeBudget.prototype.reserveJsonStringOccurrence = function (value) {
        // JSON escaping uses at most six ASCII bytes per UTF-16 code unit, plus
        // quotes. Count occurrences even when the source string is shared.
        this.reserve(value.length * 6 + 2, "projected JSON strings exceed the aggregate Interface Builder decode budget");
    };
    /** Reserve the exact JSON string length for a base64 value from Buffer. */
    InterfaceBuilderDecodeBudget.prototype.reserveBase64JsonStringOccurrence = function (value) {
        // Buffer's base64 alphabet contains no JSON-escaped characters.
        this.reserve(value.length + 2, "projected NIB base64 values exceed the aggregate Interface Builder decode budget");
    };
    /** Reserve an upper bound for one JSON object property name occurrence. */
    InterfaceBuilderDecodeBudget.prototype.reserveJsonPropertyNameOccurrence = function (value) {
        this.reserve(value.length * 6 + 3, "projected JSON property names exceed the aggregate Interface Builder decode budget");
    };
    /** Reserve bytes for an optional projection without throwing on exhaustion. */
    InterfaceBuilderDecodeBudget.prototype.tryReserve = function (bytes) {
        if (!Number.isSafeInteger(bytes) ||
            bytes < 0 ||
            bytes > __classPrivateFieldGet(this, _InterfaceBuilderDecodeBudget_remainingBytes, "f"))
            return false;
        __classPrivateFieldSet(this, _InterfaceBuilderDecodeBudget_remainingBytes, __classPrivateFieldGet(this, _InterfaceBuilderDecodeBudget_remainingBytes, "f") - bytes, "f");
        return true;
    };
    return InterfaceBuilderDecodeBudget;
}());
exports.InterfaceBuilderDecodeBudget = InterfaceBuilderDecodeBudget;
_InterfaceBuilderDecodeBudget_initialBytes = new WeakMap(), _InterfaceBuilderDecodeBudget_remainingBytes = new WeakMap();
/** Preflight the representation created by the pinned plist decoder. */
var preflightPropertyListDecode = function (bytes, maxBytes, xmlText, options) {
    if (options === void 0) { options = {}; }
    var _a = options.numberProjection, numberProjection = _a === void 0 ? false : _a;
    var expansion = (0, appleArchiveFormat_js_1.hasBinaryPlistSignature)(bytes)
        ? (0, exports.estimateBinaryPlistExpansion)(bytes, maxBytes, { numberProjection: numberProjection })
        : {
            estimatedBytes: estimateXmlPlistExpansion(bytes, maxBytes, xmlText, numberProjection),
            binaryPrototypeKeyObserved: false,
        };
    if (expansion.estimatedBytes > maxBytes)
        throw new InterfaceBuilderDecodeBudgetExceeded("aggregate_decode_budget_exhausted", "plist representation exceeds the aggregate Interface Builder decode budget");
    return expansion;
};
exports.preflightPropertyListDecode = preflightPropertyListDecode;
var estimateXmlPlistExpansion = function (bytes, maxBytes, xmlText, numberProjection) {
    if (numberProjection === void 0) { numberProjection = false; }
    var xml = xmlText !== null && xmlText !== void 0 ? xmlText : (0, propertyListXmlText_js_1.decodeXmlPlistText)(bytes);
    var decodedSourceBytes = xml.length * 2;
    var elementCount = 0;
    // Reserve room for numeric source metadata and the projected attribute copy.
    var elementBytes = numberProjection ? 256 : 128;
    // Value nesting is bounded by the shared plist parser, which counts plist
    // value depth; raw element depth would also count the envelope and keys.
    for (var _i = 0, _a = xmlPreflightTokens(xml); _i < _a.length; _i++) {
        var token = _a[_i];
        if (token.doctype) {
            // Only a declaration outside opaque text can introduce an internal
            // subset. Brackets in quoted external identifiers are literal text.
            if (token.internalSubset)
                throw new InterfaceBuilderDecodeBudgetExceeded("aggregate_decode_budget_exhausted", "XML plist internal entity expansion exceeds the aggregate Interface Builder decode budget");
            continue;
        }
        elementCount += 1;
        if (decodedSourceBytes * 2 + elementCount * elementBytes > maxBytes)
            return maxBytes + 1;
    }
    return decodedSourceBytes * 2 + elementCount * elementBytes;
};
/** Consume each XML span once; malformed tokens cannot restart suffix scans. */
function xmlPreflightTokens(xml) {
    var cursor, start, opaqueEnd, end_1, doctype, element, quote, internalSubset, end, character;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                cursor = 0;
                _a.label = 1;
            case 1:
                if (!(cursor < xml.length)) return [3 /*break*/, 4];
                start = xml.indexOf("<", cursor);
                if (start < 0)
                    return [2 /*return*/];
                opaqueEnd = xml.startsWith("<!--", start)
                    ? "-->"
                    : xml.startsWith("<![CDATA[", start)
                        ? "]]>"
                        : xml.startsWith("<?", start)
                            ? "?>"
                            : undefined;
                if (opaqueEnd !== undefined) {
                    end_1 = xml.indexOf(opaqueEnd, start + 2);
                    if (end_1 < 0)
                        return [2 /*return*/];
                    cursor = end_1 + opaqueEnd.length;
                    return [3 /*break*/, 1];
                }
                doctype = /^<!DOCTYPE\b/iu.test(xml.slice(start, start + 10));
                element = /^<\/?[A-Za-z]/u.test(xml.slice(start, start + 4));
                quote = void 0;
                internalSubset = false;
                end = start + 1;
                for (; end < xml.length; end += 1) {
                    character = xml[end];
                    if (quote !== undefined) {
                        if (character === quote)
                            quote = undefined;
                    }
                    else if (character === '"' || character === "'")
                        quote = character;
                    else if (character === ">")
                        break;
                    else if (doctype && character === "[")
                        internalSubset = true;
                }
                if (end === xml.length)
                    return [2 /*return*/];
                cursor = end + 1;
                if (!(doctype || element)) return [3 /*break*/, 3];
                return [4 /*yield*/, { doctype: doctype, internalSubset: internalSubset }];
            case 2:
                _a.sent();
                _a.label = 3;
            case 3: return [3 /*break*/, 1];
            case 4: return [2 /*return*/];
        }
    });
}
var interfaceBuilderBudgetFailure = function (_kind, message) {
    return new InterfaceBuilderDecodeBudgetExceeded("aggregate_decode_budget_exhausted", message);
};
var PROTOTYPE_KEY = "__proto__";
/**
 * Count every expanded binary-plist reference before calling plist.parseBinary,
 * which recurses on each reference and copies shared containers. Malformed
 * structure throws TypeError; budget, depth, and cycle failures use `fail`.
 */
var estimateBinaryPlistExpansion = function (bytes, maxBytes, _a) {
    var _b, _c, _d, _e, _f, _g, _h;
    var _j = _a === void 0 ? {} : _a, _k = _j.budget, budget = _k === void 0 ? "the aggregate Interface Builder decode budget" : _k, _l = _j.fail, fail = _l === void 0 ? interfaceBuilderBudgetFailure : _l, _m = _j.bounds, bounds = _m === void 0 ? "strict" : _m, _o = _j.numberProjection, numberProjection = _o === void 0 ? false : _o;
    if (bytes.length < 40)
        throw new TypeError("binary plist trailer is truncated");
    var trailer = bytes.length - 32;
    var offsetSize = (_b = bytes[trailer + 6]) !== null && _b !== void 0 ? _b : 0;
    var referenceSize = (_c = bytes[trailer + 7]) !== null && _c !== void 0 ? _c : 0;
    if (![1, 2, 4, 8].includes(offsetSize) ||
        ![1, 2, 4, 8].includes(referenceSize))
        throw new TypeError("binary plist trailer integer sizes are invalid");
    var readInteger = function (offset, size) {
        var _a;
        if (offset < 0 || size < 1 || offset + size > bytes.length)
            return -1;
        var value = 0;
        for (var index = 0; index < size; index += 1)
            value = value * 256 + ((_a = bytes[offset + index]) !== null && _a !== void 0 ? _a : 0);
        return Number.isSafeInteger(value) ? value : -1;
    };
    var objectCount = readInteger(trailer + 8, 8);
    var topObject = readInteger(trailer + 16, 8);
    var offsetTable = readInteger(trailer + 24, 8);
    var tableEnd = bounds === "strict" ? trailer : bytes.length;
    var objectsEnd = bounds === "strict" ? offsetTable : bytes.length;
    if (objectCount < 1 ||
        topObject < 0 ||
        topObject >= objectCount ||
        offsetTable < 8 ||
        offsetTable + objectCount * offsetSize > tableEnd)
        throw new TypeError("binary plist trailer or object table is invalid");
    // Metadata covers the full object table; projected values may repeat through references.
    var objectBytes = numberProjection ? 144 : 16;
    var expandedNodeBytes = numberProjection ? 224 : 96;
    // Number projection may require a same-sized parser-compatible input copy
    // for wide integers. Reserve for it before the caller allocates that copy.
    var estimate = bytes.length * (numberProjection ? 3 : 2) + objectCount * objectBytes;
    var binaryPrototypeKeyObserved = false;
    if (estimate > maxBytes)
        throw fail("expansion", "binary plist object table exceeds ".concat(budget));
    var active = new Set();
    var pending = [{ object: topObject, depth: 0, exit: false, dictionaryKey: false }];
    var pendingObjectCount = 1;
    while (pending.length > 0) {
        var entry = pending.pop();
        if (entry === undefined)
            break;
        if (entry.exit) {
            active.delete(entry.object);
            continue;
        }
        pendingObjectCount -= 1;
        if (entry.depth > 128)
            throw fail("depth", "binary plist nesting exceeds ".concat(budget));
        if (active.has(entry.object))
            throw fail("cycle", "binary plist reference cycle exceeds ".concat(budget));
        estimate += expandedNodeBytes;
        if (estimate > maxBytes)
            throw fail("expansion", "binary plist reference expansion exceeds ".concat(budget));
        var offset = readInteger(offsetTable + entry.object * offsetSize, offsetSize);
        if (offset < 8 || offset >= objectsEnd)
            throw new TypeError("binary plist object offset is invalid");
        var marker = (_d = bytes[offset]) !== null && _d !== void 0 ? _d : 0;
        var type = marker >> 4;
        if (entry.dictionaryKey && type !== 5 && type !== 6)
            throw new TypeError("binary plist dictionary key is not a string");
        var size = marker & 0x0f;
        var cursor = offset + 1;
        if (size === 0x0f && type !== 0 && type !== 8) {
            var extMarker = (_e = bytes[cursor]) !== null && _e !== void 0 ? _e : 0;
            if (extMarker >> 4 !== 1 || (extMarker & 0x0f) > 3)
                throw new TypeError("binary plist extended object size is invalid");
            cursor += 1;
            var integerSize = 1 << (extMarker & 0x0f);
            size = readInteger(cursor, integerSize);
            cursor += integerSize;
            if (size < 0 || cursor > objectsEnd)
                throw new TypeError("binary plist extended object size is invalid");
        }
        if (type === 4 || type === 5 || type === 6) {
            var byteLength = type === 6 ? size * 2 : size;
            if (cursor + byteLength > objectsEnd)
                throw new TypeError("binary plist scalar object is truncated");
            if (!binaryPrototypeKeyObserved &&
                entry.dictionaryKey &&
                (type === 5 || type === 6) &&
                size === PROTOTYPE_KEY.length) {
                var matches = true;
                for (var index = 0; index < PROTOTYPE_KEY.length; index += 1) {
                    var codeUnit = type === 5
                        ? ((_f = bytes[cursor + index]) !== null && _f !== void 0 ? _f : 0)
                        : (((_g = bytes[cursor + index * 2]) !== null && _g !== void 0 ? _g : 0) << 8) |
                            ((_h = bytes[cursor + index * 2 + 1]) !== null && _h !== void 0 ? _h : 0);
                    if (codeUnit !== PROTOTYPE_KEY.charCodeAt(index)) {
                        matches = false;
                        break;
                    }
                }
                if (matches)
                    binaryPrototypeKeyObserved = true;
            }
            estimate += type === 4 ? size + 4 * Math.ceil(size / 3) : byteLength * 2;
            if (estimate > maxBytes)
                throw fail("expansion", "binary plist scalar expansion exceeds ".concat(budget));
            continue;
        }
        if (type !== 10 && type !== 13)
            continue;
        var childCount = type === 13 ? size * 2 : size;
        var refsEnd = cursor + childCount * referenceSize;
        if (!Number.isSafeInteger(refsEnd) || refsEnd > objectsEnd)
            throw new TypeError("binary plist reference table is truncated");
        var availableNodes = Math.floor((maxBytes - estimate) / expandedNodeBytes);
        if (childCount > availableNodes - pendingObjectCount)
            throw fail("expansion", "binary plist reference expansion exceeds ".concat(budget));
        active.add(entry.object);
        pending.push({
            object: entry.object,
            depth: entry.depth,
            exit: true,
            dictionaryKey: false,
        });
        for (var index = childCount - 1; index >= 0; index -= 1) {
            var reference = readInteger(cursor + index * referenceSize, referenceSize);
            if (reference < 0 || reference >= objectCount)
                throw new TypeError("binary plist reference is invalid");
            pending.push({
                object: reference,
                depth: entry.depth + 1,
                exit: false,
                dictionaryKey: type === 13 && index < size,
            });
        }
        pendingObjectCount += childCount;
    }
    return { estimatedBytes: estimate, binaryPrototypeKeyObserved: binaryPrototypeKeyObserved };
};
exports.estimateBinaryPlistExpansion = estimateBinaryPlistExpansion;
