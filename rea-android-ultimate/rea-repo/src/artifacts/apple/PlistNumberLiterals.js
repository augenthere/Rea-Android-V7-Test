"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.decodeBinaryPlistNumbers = exports.scanBinaryPlistNumberLiterals = exports.xmlPlistNumberLiterals = void 0;
var propertyListKeys_js_1 = require("../../domain/propertyListKeys.js");
var appleArchiveFormat_js_1 = require("../../domain/apple/appleArchiveFormat.js");
var collector = function () {
    var integers = new Map();
    var reals = new Set();
    var unsafeIntegerLiterals = 0;
    var incompleteMetadata = false;
    return {
        integer: function (literal) {
            var _a;
            if (!/^[+-]?\d+$/u.test(literal)) {
                incompleteMetadata = true;
                return;
            }
            var exact = BigInt(literal);
            if (exact >= BigInt(Number.MIN_SAFE_INTEGER) &&
                exact <= BigInt(Number.MAX_SAFE_INTEGER))
                return;
            unsafeIntegerLiterals += 1;
            var rounded = Number(exact);
            integers.set(rounded, ((_a = integers.get(rounded)) !== null && _a !== void 0 ? _a : new Set()).add(exact.toString()));
        },
        real: function (value) {
            reals.add(value);
        },
        markIncomplete: function () {
            incompleteMetadata = true;
        },
        result: function (incomplete) {
            if (incomplete === void 0) { incomplete = false; }
            return ({
                incomplete: incomplete || incompleteMetadata,
                integers: integers,
                reals: reals,
                unsafeIntegerLiterals: unsafeIntegerLiterals,
            });
        },
    };
};
// Consume quoted tag attributes and opaque comment/CDATA tokens whole.
var XML_TOKEN = /<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<(?:[^>"']|"[^"]*"|'[^']*')*>/gu;
var OPAQUE_ELEMENTS = new Set(["string", "key", "data", "date"]);
/** Observe plist number element types without interpreting strings or class code. */
var xmlPlistNumberLiterals = function (xml) {
    var output = collector();
    var elements = [];
    var number;
    var cursor = 0;
    for (var _i = 0, _a = xml.matchAll(XML_TOKEN); _i < _a.length; _i++) {
        var match = _a[_i];
        var index = match.index;
        if (number !== undefined)
            number.text += xml.slice(cursor, index);
        var token = match[0];
        cursor = index + token.length;
        if (token.startsWith("<!--") || token.startsWith("<![CDATA[")) {
            if (number !== undefined) {
                number.plainText = false;
                output.markIncomplete();
            }
            continue;
        }
        var tag = /^<\s*(\/?)\s*([\w:-]+)/u.exec(token);
        if (tag === null) {
            if (number !== undefined) {
                number.plainText = false;
                output.markIncomplete();
            }
            continue;
        }
        var closing = tag[1] === "/";
        var name_1 = tag[2];
        if (name_1 === undefined)
            continue;
        if (closing) {
            if (number !== undefined &&
                number.kind === name_1 &&
                number.depth === elements.length) {
                if (number.plainText) {
                    var text = (0, propertyListKeys_js_1.decodeXmlText)(number.text).trim();
                    if (number.kind === "integer")
                        output.integer(text);
                    else
                        output.real(Number.parseFloat(text));
                }
                number = undefined;
            }
            elements.pop();
            continue;
        }
        // The pinned decoder reads only the first child for integers and only text
        // nodes for reals. Mixed content cannot establish an exact association.
        if (number !== undefined) {
            number.plainText = false;
            output.markIncomplete();
        }
        if (/\/\s*>$/u.test(token))
            continue;
        if (number === undefined &&
            (name_1 === "integer" || name_1 === "real") &&
            !elements.some(function (parent) { return OPAQUE_ELEMENTS.has(parent); }))
            number = {
                kind: name_1,
                text: "",
                depth: elements.length + 1,
                plainText: true,
            };
        elements.push(name_1);
    }
    return output.result();
};
exports.xmlPlistNumberLiterals = xmlPlistNumberLiterals;
var binaryObjectEnd = function (bytes, offset, objectEnd, referenceWidth) {
    var _a;
    var marker = bytes[offset];
    if (marker === undefined)
        return undefined;
    var type = marker >> 4;
    var length = marker & 0x0f;
    var cursor = offset + 1;
    if (length === 0x0f && type !== 0 && type !== 8) {
        var extendedMarker = bytes[cursor];
        if (extendedMarker === undefined || extendedMarker >> 4 !== 1)
            return undefined;
        var width = 1 << (extendedMarker & 0x0f);
        if (width > 8 || cursor + 1 + width > objectEnd)
            return undefined;
        cursor += 1;
        var extendedLength = 0n;
        for (var index = 0; index < width; index += 1)
            extendedLength =
                (extendedLength << 8n) | BigInt((_a = bytes[cursor + index]) !== null && _a !== void 0 ? _a : 0);
        if (extendedLength > BigInt(Number.MAX_SAFE_INTEGER))
            return undefined;
        length = Number(extendedLength);
        cursor += width;
    }
    var payloadLength;
    if (type === 0)
        payloadLength = 0;
    else if (type === 1 || type === 2) {
        if ((marker & 0x0f) > 4)
            return undefined;
        payloadLength = 1 << (marker & 0x0f);
    }
    else if (type === 3) {
        if (marker !== 0x33)
            return undefined;
        payloadLength = 8;
    }
    else if (type === 4 || type === 5 || type === 7) {
        payloadLength = length;
    }
    else if (type === 6) {
        payloadLength = length * 2;
    }
    else if (type === 8) {
        payloadLength = (marker & 0x0f) + 1;
    }
    else if (type === 10 || type === 11 || type === 12) {
        payloadLength = length * referenceWidth;
    }
    else if (type === 13) {
        payloadLength = length * 2 * referenceWidth;
    }
    else
        return undefined;
    var end = cursor + payloadLength;
    return Number.isSafeInteger(end) && end <= objectEnd ? end : undefined;
};
/** Observe bounded binary number markers without changing primary decode acceptance. */
var scanBinaryPlistNumberLiterals = function (bytes) {
    var _a, _b, _c, _d;
    var output = collector();
    var wideIntegers = [];
    if (bytes.length < 40 || !(0, appleArchiveFormat_js_1.hasBinaryPlistSignature)(bytes))
        return { literals: output.result(true), wideIntegers: wideIntegers };
    var view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    var trailer = bytes.length - 32;
    var offsetWidth = (_a = bytes[trailer + 6]) !== null && _a !== void 0 ? _a : 0;
    if (![1, 2, 4, 8].includes(offsetWidth))
        return { literals: output.result(true), wideIntegers: wideIntegers };
    var countRaw = view.getBigUint64(trailer + 8);
    var tableRaw = view.getBigUint64(trailer + 24);
    var safeMaximum = BigInt(Number.MAX_SAFE_INTEGER);
    if (countRaw === 0n || countRaw > safeMaximum || tableRaw > safeMaximum)
        return { literals: output.result(true), wideIntegers: wideIntegers };
    if (tableRaw < 8n || tableRaw >= BigInt(trailer))
        return { literals: output.result(true), wideIntegers: wideIntegers };
    var offsetTable = Number(tableRaw);
    var capacity = Math.floor((trailer - offsetTable) / offsetWidth);
    if (countRaw > BigInt(capacity))
        return { literals: output.result(true), wideIntegers: wideIntegers };
    var count = Number(countRaw);
    var referenceWidth = (_b = bytes[trailer + 7]) !== null && _b !== void 0 ? _b : 0;
    if (![1, 2, 4, 8].includes(referenceWidth))
        return { literals: output.result(true), wideIntegers: wideIntegers };
    var unsigned = function (offset) {
        if (offset < offsetTable || offset + offsetWidth > trailer)
            return undefined;
        if (offsetWidth === 1)
            return view.getUint8(offset);
        if (offsetWidth === 2)
            return view.getUint16(offset);
        if (offsetWidth === 4)
            return view.getUint32(offset);
        var value = view.getBigUint64(offset);
        return value > safeMaximum ? undefined : Number(value);
    };
    var objectOffsets = [];
    for (var index = 0; index < count; index += 1) {
        var offset = unsigned(offsetTable + index * offsetWidth);
        if (offset === undefined || offset < 8 || offset >= offsetTable)
            return { literals: output.result(true), wideIntegers: wideIntegers };
        objectOffsets.push(offset);
    }
    var sortedOffsets = __spreadArray([], new Set(objectOffsets), true).sort(function (a, b) { return a - b; });
    for (var index = 0; index < sortedOffsets.length; index += 1) {
        var offset = sortedOffsets[index];
        if (offset === undefined)
            continue;
        var nextOffset = (_c = sortedOffsets[index + 1]) !== null && _c !== void 0 ? _c : offsetTable;
        if (binaryObjectEnd(bytes, offset, nextOffset, referenceWidth) === undefined)
            return { literals: output.result(true), wideIntegers: [] };
    }
    for (var _i = 0, objectOffsets_1 = objectOffsets; _i < objectOffsets_1.length; _i++) {
        var offset = objectOffsets_1[_i];
        var marker = (_d = bytes[offset]) !== null && _d !== void 0 ? _d : 0;
        var type = marker >> 4;
        if (type !== 1 && type !== 2)
            continue;
        var width = Math.pow(2, (marker & 0xf));
        if (offset + 1 + width > offsetTable)
            return { literals: output.result(true), wideIntegers: wideIntegers };
        if (type === 1 && width === 8)
            output.integer(view.getBigInt64(offset + 1).toString());
        else if (type === 1 && width === 16) {
            var value = BigInt.asIntN(128, (view.getBigUint64(offset + 1) << 64n) | view.getBigUint64(offset + 9));
            output.integer(value.toString());
            wideIntegers.push({ offset: offset, value: value });
        }
        else if (type === 1 && width > 4)
            return { literals: output.result(true), wideIntegers: wideIntegers };
        else if (type === 2 && width === 4)
            output.real(view.getFloat32(offset + 1));
        else if (type === 2 && width === 8)
            output.real(view.getFloat64(offset + 1));
        else if (type === 2)
            return { literals: output.result(true), wideIntegers: wideIntegers };
    }
    return { literals: output.result(), wideIntegers: wideIntegers };
};
exports.scanBinaryPlistNumberLiterals = scanBinaryPlistNumberLiterals;
/** Preserve 16-byte integers through plist@5's Number-only parser. */
var decodeBinaryPlistNumbers = function (bytes, metadata) {
    if (metadata.wideIntegers.length === 0)
        return bytes;
    var compatible = Buffer.from(bytes);
    for (var _i = 0, _a = metadata.wideIntegers; _i < _a.length; _i++) {
        var _b = _a[_i], offset = _b.offset, value = _b.value;
        // Convert only the decoder's input copy to a double. Exact integer metadata
        // from the original bytes restores decimal text after the structural parse.
        compatible[offset] = 0x23;
        compatible.writeDoubleBE(Number(value), offset + 1);
    }
    return compatible;
};
exports.decodeBinaryPlistNumbers = decodeBinaryPlistNumbers;
