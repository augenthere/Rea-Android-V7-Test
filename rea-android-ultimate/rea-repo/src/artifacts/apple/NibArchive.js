"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.decodeNibArchive = void 0;
var appleArchiveFormat_js_1 = require("../../domain/apple/appleArchiveFormat.js");
var node_util_1 = require("node:util");
var InterfaceBuilderDecodeBudget_js_1 = require("./InterfaceBuilderDecodeBudget.js");
var DEFAULT_DECODE_BUDGET_BYTES = 128 * 1024 * 1024;
/** Decode Apple's length-prefixed NIBArchive representation without loading UI classes. */
var decodeNibArchive = function (bytes, budget) {
    if (budget === void 0) { budget = new InterfaceBuilderDecodeBudget_js_1.InterfaceBuilderDecodeBudget(DEFAULT_DECODE_BUDGET_BYTES); }
    if (bytes.length < 50 || !(0, appleArchiveFormat_js_1.hasNibArchiveSignature)(bytes))
        throw new TypeError("NIBArchive magic or header is invalid");
    var formatVersion = readU32(bytes, 10);
    var coderVersion = readU32(bytes, 14);
    if (formatVersion !== 1)
        throw new TypeError("Unsupported NIBArchive format version ".concat(formatVersion));
    var objectCount = readCount(bytes, 18, "object");
    var objectsOffset = readOffset(bytes, 22, bytes.length, "object");
    var keyCount = readCount(bytes, 26, "key");
    var keysOffset = readOffset(bytes, 30, bytes.length, "key");
    var valueCount = readCount(bytes, 34, "value");
    var valuesOffset = readOffset(bytes, 38, bytes.length, "value");
    var classCount = readCount(bytes, 42, "class");
    var classesOffset = readOffset(bytes, 46, bytes.length, "class");
    assertOrderedOffsets(bytes.length, [
        objectsOffset,
        keysOffset,
        valuesOffset,
        classesOffset,
    ]);
    var projectedFieldCount = preflightProjectedFieldCount(bytes, objectsOffset, keysOffset, objectCount, valueCount, classCount, budget.remainingBytes);
    budget.reserve(objectCount * 96 + projectedFieldCount * 96, "NIBArchive object and projected field counts exceed the aggregate Interface Builder decode budget");
    var objectRecords = parseObjects(bytes, objectsOffset, keysOffset, objectCount, valueCount, classCount);
    var keys = parseStrings(bytes, keysOffset, valuesOffset, keyCount, "key", budget);
    var classes = parseClasses(bytes, classesOffset, bytes.length, classCount, budget);
    var neededValues = valueIndexes(objectRecords, valueCount);
    var values = parseValues(bytes, valuesOffset, classesOffset, valueCount, keyCount, neededValues, budget);
    for (var _i = 0, _a = values.values(); _i < _a.length; _i++) {
        var value = _a[_i].value;
        if (typeof value === "object" &&
            value !== null &&
            !Array.isArray(value) &&
            typeof value.$nib_object_ref === "number" &&
            value.$nib_object_ref >= objectCount)
            throw new TypeError("NIBArchive object reference is outside the object table");
    }
    var objects = objectRecords.flatMap(function (object, id) {
        var className = classes[object.class_index];
        if (className === undefined)
            return [];
        var fields = {};
        for (var index = object.value_start; index < object.value_start + object.value_count; index += 1) {
            var value = values.get(index);
            if (value === undefined)
                continue;
            var key = keys[value.key_index];
            if (key !== undefined)
                // Archive keys are data, including the legacy __proto__ setter name.
                Object.defineProperty(fields, key, {
                    value: value.value,
                    enumerable: true,
                    configurable: true,
                    writable: true,
                });
        }
        return [{ id: id, class_name: className, values: fields }];
    });
    var connectionObjectCount = 0;
    for (var _b = 0, objects_1 = objects; _b < objects_1.length; _b++) {
        var object = objects_1[_b];
        if (/(?:Outlet|Connection|Segue|ActionConnection)/iu.test(object.class_name))
            connectionObjectCount += 1;
    }
    return {
        format_version: formatVersion,
        coder_version: coderVersion,
        object_count: objectCount,
        connection_object_count: connectionObjectCount,
        objects: objects,
        classes: classes,
        limitations: [
            "NIBArchive class extensions and unsupported value encodings are retained as unavailable fields.",
            "NIBArchive object relationships are decoded from serialized references; runtime object creation and execution are not performed.",
        ],
    };
};
exports.decodeNibArchive = decodeNibArchive;
var parseObjects = function (bytes, start, end, count, valueCount, classCount) {
    var cursor = { offset: start };
    var output = [];
    for (var index = 0; index < count; index += 1) {
        var classIndex = readVarint(bytes, cursor, end);
        var valueStart = readVarint(bytes, cursor, end);
        var countForObject = readVarint(bytes, cursor, end);
        if (classIndex >= classCount ||
            valueStart > valueCount ||
            countForObject > valueCount - valueStart)
            throw new TypeError("NIBArchive object ".concat(index, " references an invalid table range"));
        output.push({
            class_index: classIndex,
            value_start: valueStart,
            value_count: countForObject,
        });
    }
    if (cursor.offset > end)
        throw new TypeError("NIBArchive object table overlaps the next table");
    return output;
};
var preflightProjectedFieldCount = function (bytes, start, end, objectCount, valueCount, classCount, maxBytes) {
    if (objectCount * 96 > maxBytes)
        throw new InterfaceBuilderDecodeBudget_js_1.InterfaceBuilderDecodeBudgetExceeded("aggregate_decode_budget_exhausted", "NIBArchive object count exceeds the aggregate Interface Builder decode budget");
    var cursor = { offset: start };
    var projectedFields = 0;
    for (var index = 0; index < objectCount; index += 1) {
        var classIndex = readVarint(bytes, cursor, end);
        var valueStart = readVarint(bytes, cursor, end);
        var fieldCount = readVarint(bytes, cursor, end);
        if (classIndex >= classCount ||
            valueStart > valueCount ||
            fieldCount > valueCount - valueStart)
            throw new TypeError("NIBArchive object ".concat(index, " references an invalid table range"));
        projectedFields += fieldCount;
        if (!Number.isSafeInteger(projectedFields) ||
            projectedFields * 96 > maxBytes - objectCount * 96)
            throw new InterfaceBuilderDecodeBudget_js_1.InterfaceBuilderDecodeBudgetExceeded("aggregate_decode_budget_exhausted", "NIBArchive projected field ranges exceed the aggregate Interface Builder decode budget");
    }
    return projectedFields;
};
var parseStrings = function (bytes, start, end, count, label, budget) {
    var cursor = { offset: start };
    var output = [];
    for (var index = 0; index < count; index += 1) {
        var length_1 = readVarint(bytes, cursor, end);
        var next = checkedEnd(cursor.offset, length_1, end, "".concat(label, " ").concat(index));
        budget.reserve(32 + length_1 * 2, "NIBArchive ".concat(label, " strings exceed the aggregate Interface Builder decode budget"));
        var value = decodeUtf8(bytes, cursor.offset, next, "".concat(label, " ").concat(index));
        cursor.offset = next;
        output.push(value);
    }
    return output;
};
var parseClasses = function (bytes, start, end, count, budget) {
    var cursor = { offset: start };
    var output = [];
    for (var index = 0; index < count; index += 1) {
        var length_2 = readVarint(bytes, cursor, end);
        var extraCount = readVarint(bytes, cursor, end);
        if (extraCount > 16)
            throw new TypeError("NIBArchive class ".concat(index, " has too many extension values"));
        ensureRange(cursor.offset, extraCount * 4, end, "class ".concat(index, " extensions"));
        cursor.offset += extraCount * 4;
        var next = checkedEnd(cursor.offset, length_2, end, "class ".concat(index));
        budget.reserve(32 + length_2 * 2, "NIBArchive class names exceed the aggregate Interface Builder decode budget");
        var name_1 = decodeUtf8(bytes, cursor.offset, next, "class ".concat(index)).replace(/\0+$/u, "");
        cursor.offset = next;
        output.push(name_1);
    }
    return output;
};
var parseValues = function (bytes, start, end, count, keyCount, needed, budget) {
    var _a;
    var cursor = { offset: start };
    var output = new Map();
    for (var index = 0; index < count; index += 1) {
        var keyIndex = readVarint(bytes, cursor, end);
        if (keyIndex >= keyCount)
            throw new TypeError("NIBArchive value ".concat(index, " references an invalid key"));
        ensureRange(cursor.offset, 1, end, "value ".concat(index, " type"));
        var type = (_a = bytes[cursor.offset++]) !== null && _a !== void 0 ? _a : -1;
        if (!needed.has(index)) {
            skipValue(bytes, cursor, end, type, index);
            continue;
        }
        budget.reserve(64, "NIBArchive decoded values exceed the aggregate Interface Builder decode budget");
        var value = readValue(bytes, cursor, end, type, index, budget);
        output.set(index, { key_index: keyIndex, value: value });
    }
    if (cursor.offset > end)
        throw new TypeError("NIBArchive value table overlaps the next table");
    return output;
};
var readValue = function (bytes, cursor, end, type, index, budget) {
    switch (type) {
        case 0:
            ensureRange(cursor.offset, 1, end, "value ".concat(index));
            return bytes.readInt8(cursor.offset++);
        case 1:
            ensureRange(cursor.offset, 2, end, "value ".concat(index));
            {
                var value = bytes.readInt16LE(cursor.offset);
                cursor.offset += 2;
                return value;
            }
        case 2:
            ensureRange(cursor.offset, 4, end, "value ".concat(index));
            {
                var value = bytes.readInt32LE(cursor.offset);
                cursor.offset += 4;
                return value;
            }
        case 3:
            ensureRange(cursor.offset, 8, end, "value ".concat(index));
            {
                var value = bytes.readBigInt64LE(cursor.offset);
                cursor.offset += 8;
                return value <= BigInt(Number.MAX_SAFE_INTEGER) &&
                    value >= BigInt(Number.MIN_SAFE_INTEGER)
                    ? Number(value)
                    : value.toString();
            }
        case 4:
            return true;
        case 5:
            return false;
        case 6:
            ensureRange(cursor.offset, 4, end, "value ".concat(index));
            {
                var value = bytes.readFloatLE(cursor.offset);
                cursor.offset += 4;
                return Number.isFinite(value) ? value : null;
            }
        case 7:
            ensureRange(cursor.offset, 8, end, "value ".concat(index));
            {
                var value = bytes.readDoubleLE(cursor.offset);
                cursor.offset += 8;
                return Number.isFinite(value) ? value : null;
            }
        case 8: {
            var length_3 = readVarint(bytes, cursor, end);
            var next = checkedEnd(cursor.offset, length_3, end, "value ".concat(index, " data"));
            budget.reserve(32 + 4 * Math.ceil(length_3 / 3), "NIBArchive data value ".concat(index, " exceeds the aggregate Interface Builder decode budget"));
            var encoded = bytes.subarray(cursor.offset, next).toString("base64");
            cursor.offset = next;
            return { $nib_data_base64: encoded };
        }
        case 9:
            return null;
        case 10:
            ensureRange(cursor.offset, 4, end, "value ".concat(index, " reference"));
            {
                var objectIndex = bytes.readUInt32LE(cursor.offset);
                cursor.offset += 4;
                return { $nib_object_ref: objectIndex };
            }
        default:
            throw new TypeError("NIBArchive value ".concat(index, " has unsupported type ").concat(type));
    }
};
var skipValue = function (bytes, cursor, end, type, index) {
    switch (type) {
        case 0:
            ensureRange(cursor.offset, 1, end, "value ".concat(index));
            cursor.offset += 1;
            return;
        case 1:
            ensureRange(cursor.offset, 2, end, "value ".concat(index));
            cursor.offset += 2;
            return;
        case 2:
        case 10:
            ensureRange(cursor.offset, 4, end, "value ".concat(index));
            cursor.offset += 4;
            return;
        case 3:
        case 7:
            ensureRange(cursor.offset, 8, end, "value ".concat(index));
            cursor.offset += 8;
            return;
        case 6:
            ensureRange(cursor.offset, 4, end, "value ".concat(index));
            cursor.offset += 4;
            return;
        case 4:
        case 5:
        case 9:
            return;
        case 8: {
            var length_4 = readVarint(bytes, cursor, end);
            cursor.offset = checkedEnd(cursor.offset, length_4, end, "value ".concat(index, " data"));
            return;
        }
        default:
            throw new TypeError("NIBArchive value ".concat(index, " has unsupported type ").concat(type));
    }
};
var valueIndexes = function (objects, total) {
    var indexes = new Set();
    for (var _i = 0, objects_2 = objects; _i < objects_2.length; _i++) {
        var object = objects_2[_i];
        for (var index = object.value_start; index < object.value_start + object.value_count; index += 1)
            indexes.add(index);
    }
    if (indexes.size > total)
        throw new TypeError("NIBArchive object value ranges exceed the value table");
    return indexes;
};
var readCount = function (bytes, offset, label) {
    var count = readU32(bytes, offset);
    if (count > bytes.length)
        throw new TypeError("NIBArchive ".concat(label, " count exceeds the archive length"));
    return count;
};
var readOffset = function (bytes, offset, fileLength, label) {
    var value = readU32(bytes, offset);
    if (value < 50 || value > fileLength)
        throw new TypeError("NIBArchive ".concat(label, " table offset is invalid"));
    return value;
};
var readU32 = function (bytes, offset) {
    ensureRange(offset, 4, bytes.length, "header");
    return bytes.readUInt32LE(offset);
};
var decodeUtf8 = function (bytes, start, end, label) {
    try {
        // These are length-prefixed names, not standalone text documents.
        return new node_util_1.TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes.subarray(start, end));
    }
    catch (cause) {
        throw new TypeError("NIBArchive ".concat(label, " is not valid UTF-8"), {
            cause: cause,
        });
    }
};
var readVarint = function (bytes, cursor, end) {
    var _a;
    var value = 0;
    var shift = 0;
    for (var index = 0; index < 5; index += 1) {
        ensureRange(cursor.offset, 1, end, "variable integer");
        var byte = (_a = bytes[cursor.offset++]) !== null && _a !== void 0 ? _a : 0;
        value += (byte & 0x7f) * Math.pow(2, shift);
        if ((byte & 0x80) !== 0) {
            if (value > 2147483647)
                throw new TypeError("NIBArchive variable integer is out of range");
            return value;
        }
        shift += 7;
    }
    throw new TypeError("NIBArchive variable integer is too long");
};
var checkedEnd = function (start, length, limit, label) {
    if (!Number.isSafeInteger(length) || length < 0 || start + length > limit)
        throw new TypeError("NIBArchive ".concat(label, " exceeds its table"));
    return start + length;
};
var ensureRange = function (start, length, limit, label) {
    checkedEnd(start, length, limit, label);
};
var assertOrderedOffsets = function (length, offsets) {
    var previous = 50;
    for (var _i = 0, offsets_1 = offsets; _i < offsets_1.length; _i++) {
        var offset = offsets_1[_i];
        if (offset < previous || offset > length)
            throw new TypeError("NIBArchive table offsets are out of order");
        previous = offset;
    }
};
