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
exports.isJvmClassFile = void 0;
/** Class-file identity used to disambiguate JVM CAFEBABE from Mach-O FAT. */
var ClassFileCursor = /** @class */ (function () {
    function ClassFileCursor(bytes) {
        this.bytes = bytes;
        this.offset = 0;
        this.view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    }
    Object.defineProperty(ClassFileCursor.prototype, "atEnd", {
        get: function () {
            return this.offset === this.bytes.byteLength;
        },
        enumerable: false,
        configurable: true
    });
    ClassFileCursor.prototype.u1 = function () {
        if (!this.has(1))
            return null;
        return this.bytes[this.offset++];
    };
    ClassFileCursor.prototype.u2 = function () {
        if (!this.has(2))
            return null;
        var value = this.view.getUint16(this.offset, false);
        this.offset += 2;
        return value;
    };
    ClassFileCursor.prototype.u4 = function () {
        if (!this.has(4))
            return null;
        var value = this.view.getUint32(this.offset, false);
        this.offset += 4;
        return value;
    };
    ClassFileCursor.prototype.skip = function (length) {
        if (!Number.isSafeInteger(length) || length < 0 || !this.has(length))
            return false;
        this.offset += length;
        return true;
    };
    ClassFileCursor.prototype.has = function (length) {
        return this.offset <= this.bytes.byteLength - length;
    };
    return ClassFileCursor;
}());
var readConstantPool = function (cursor, count) {
    var pool = {
        tags: Array.from({ length: count }, function () { return null; }),
        first: Array.from({ length: count }, function () { return null; }),
        second: Array.from({ length: count }, function () { return null; }),
    };
    for (var index = 1; index < count; index += 1) {
        var tag = cursor.u1();
        if (tag === null)
            return null;
        if (!readConstant(cursor, tag, index, pool))
            return null;
        if (tag === 5 || tag === 6)
            index += 1;
    }
    return pool;
};
var readConstant = function (cursor, tag, index, pool) {
    switch (tag) {
        case 1: {
            var length_1 = cursor.u2();
            if (length_1 === null || !cursor.skip(length_1))
                return false;
            break;
        }
        case 3:
        case 4:
            if (cursor.u4() === null)
                return false;
            break;
        case 5:
        case 6:
            if (index + 1 >= pool.tags.length || !cursor.skip(8))
                return false;
            break;
        case 7:
        case 8:
        case 16:
        case 19:
        case 20:
            pool.first[index] = cursor.u2();
            if (pool.first[index] === null)
                return false;
            break;
        case 9:
        case 10:
        case 11:
        case 12:
        case 17:
        case 18:
            pool.first[index] = cursor.u2();
            pool.second[index] = cursor.u2();
            if (pool.first[index] === null || pool.second[index] === null)
                return false;
            break;
        case 15:
            pool.first[index] = cursor.u1();
            pool.second[index] = cursor.u2();
            if (pool.first[index] === null || pool.second[index] === null)
                return false;
            break;
        default:
            return false;
    }
    pool.tags[index] = tag;
    return true;
};
var poolHasTag = function (pool, index) {
    var _a;
    var tags = [];
    for (var _i = 2; _i < arguments.length; _i++) {
        tags[_i - 2] = arguments[_i];
    }
    return Number.isInteger(index) && index > 0 && tags.includes((_a = pool.tags[index]) !== null && _a !== void 0 ? _a : -1);
};
var hasValidPoolReferences = function (pool, major) {
    var _a, _b, _c;
    for (var index = 1; index < pool.tags.length; index += 1) {
        var tag = (_a = pool.tags[index]) !== null && _a !== void 0 ? _a : null;
        var first = (_b = pool.first[index]) !== null && _b !== void 0 ? _b : null;
        var second = (_c = pool.second[index]) !== null && _c !== void 0 ? _c : null;
        if ([7, 8, 16, 19, 20].includes(tag !== null && tag !== void 0 ? tag : -1)) {
            if (first === null || !poolHasTag(pool, first, 1))
                return false;
            if ((tag === 16 && major < 51) ||
                ((tag === 19 || tag === 20) && major < 53))
                return false;
        }
        else if ([9, 10, 11].includes(tag !== null && tag !== void 0 ? tag : -1)) {
            if (first === null ||
                second === null ||
                !poolHasTag(pool, first, 7) ||
                !poolHasTag(pool, second, 12))
                return false;
        }
        else if (tag === 12) {
            if (first === null ||
                second === null ||
                !poolHasTag(pool, first, 1) ||
                !poolHasTag(pool, second, 1))
                return false;
        }
        else if (tag === 15 && !validMethodHandle(pool, first, second, major)) {
            return false;
        }
        else if (tag === 17 || tag === 18) {
            if (second === null ||
                !poolHasTag(pool, second, 12) ||
                major < (tag === 17 ? 55 : 51))
                return false;
        }
    }
    return true;
};
var validMethodHandle = function (pool, kind, reference, major) {
    if (kind === null || reference === null || kind < 1 || kind > 9 || major < 51)
        return false;
    if (kind <= 4)
        return poolHasTag(pool, reference, 9);
    if (kind === 5 || kind === 8)
        return poolHasTag(pool, reference, 10);
    if (kind === 6 || kind === 7)
        return poolHasTag.apply(void 0, __spreadArray([pool, reference], (major >= 52 ? [10, 11] : [10]), false));
    return poolHasTag(pool, reference, 11);
};
var readAttributes = function (cursor, pool, count) {
    for (var index = 0; index < count; index += 1) {
        var name_1 = cursor.u2();
        var length_2 = cursor.u4();
        if (name_1 === null ||
            !poolHasTag(pool, name_1, 1) ||
            length_2 === null ||
            !cursor.skip(length_2))
            return false;
    }
    return true;
};
var readMembers = function (cursor, pool) {
    var count = cursor.u2();
    if (count === null)
        return false;
    for (var index = 0; index < count; index += 1) {
        if (cursor.u2() === null)
            return false;
        var name_2 = cursor.u2();
        var descriptor = cursor.u2();
        var attributes = cursor.u2();
        if (name_2 === null ||
            descriptor === null ||
            !poolHasTag(pool, name_2, 1) ||
            !poolHasTag(pool, descriptor, 1) ||
            attributes === null ||
            !readAttributes(cursor, pool, attributes))
            return false;
    }
    return true;
};
/** Validate class-file framing and constant-pool references before FAT parsing. */
var isJvmClassFile = function (bytes) {
    var cursor = new ClassFileCursor(bytes);
    if (cursor.u4() !== 0xcafebabe)
        return false;
    var minor = cursor.u2();
    var major = cursor.u2();
    var poolCount = cursor.u2();
    if (minor === null ||
        major === null ||
        major < 45 ||
        poolCount === null ||
        poolCount === 0)
        return false;
    var pool = readConstantPool(cursor, poolCount);
    if (pool === null || !hasValidPoolReferences(pool, major))
        return false;
    if (cursor.u2() === null)
        return false;
    var thisClass = cursor.u2();
    var superClass = cursor.u2();
    if (thisClass === null ||
        !poolHasTag(pool, thisClass, 7) ||
        superClass === null ||
        (superClass !== 0 && !poolHasTag(pool, superClass, 7)))
        return false;
    var interfaces = cursor.u2();
    if (interfaces === null || !cursor.skip(interfaces * 2))
        return false;
    if (!readMembers(cursor, pool) || !readMembers(cursor, pool))
        return false;
    var attributes = cursor.u2();
    return (attributes !== null &&
        readAttributes(cursor, pool, attributes) &&
        cursor.atEnd);
};
exports.isJvmClassFile = isJvmClassFile;
