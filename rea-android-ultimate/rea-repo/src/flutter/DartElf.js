"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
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
exports.readSnapshotHeader = exports.readElfSymbols = exports.readElfHeader = exports.ELF_HEADER_MAX_BYTES = void 0;
var promises_1 = require("node:timers/promises");
var ElfLoadMap_js_1 = require("./ElfLoadMap.js");
var FlutterPayloadScan_js_1 = require("./FlutterPayloadScan.js");
var elfFixedHeader_js_1 = require("../domain/elfFixedHeader.js");
/** Bounds-checked little-endian reader over one loaded buffer. */
var BoundedReader = /** @class */ (function () {
    function BoundedReader(bytes) {
        this.bytes = bytes;
    }
    BoundedReader.prototype.u8 = function (offset) {
        return offset < this.bytes.length ? this.bytes.readUInt8(offset) : null;
    };
    BoundedReader.prototype.u16 = function (offset) {
        return offset + 2 <= this.bytes.length
            ? this.bytes.readUInt16LE(offset)
            : null;
    };
    BoundedReader.prototype.u32 = function (offset) {
        return offset + 4 <= this.bytes.length
            ? this.bytes.readUInt32LE(offset)
            : null;
    };
    BoundedReader.prototype.u64 = function (offset) {
        var low = this.u32(offset);
        var high = this.u32(offset + 4);
        if (low === null || high === null || high > 0x001fffff)
            return null;
        return high * 4294967296 + low;
    };
    BoundedReader.prototype.cString = function (offset, tableEnd) {
        if (offset < 0 || offset >= tableEnd || tableEnd > this.bytes.length)
            return null;
        var end = this.bytes
            .subarray(offset, Math.min(tableEnd, offset + 257))
            .indexOf(0);
        return end < 0
            ? null
            : this.bytes.subarray(offset, offset + end).toString("latin1");
    };
    return BoundedReader;
}());
var SHT_DYNSYM = 11;
var SHF_ALLOC = 2;
var PT_LOAD = 1;
var PT_DYNAMIC = 2;
/** Position-independent executable images carry PT_DYNAMIC. */
var ET_DYN = 3;
var DT_NULL = 0;
var DT_STRTAB = 5;
var DT_SYMTAB = 6;
var DT_STRSZ = 10;
var DT_SYMENT = 11;
/** ELF32 needs 52 bytes, ELF64 needs 64; retain at most this prefix. */
exports.ELF_HEADER_MAX_BYTES = 64;
/**
 * Decode the supported ELF header and validate its table extents against
 * the complete image size. The buffer may contain only the header prefix;
 * this does not validate table contents or symbol availability.
 */
var readElfHeader = function (bytes, totalBytes) {
    if (totalBytes === void 0) { totalBytes = bytes.length; }
    var reader = new BoundedReader(bytes);
    var fixedHeader = (0, elfFixedHeader_js_1.readElfFixedHeader)(bytes, totalBytes);
    if (!fixedHeader.ok)
        return { failure: { reason: fixedHeader.error } };
    var is64 = fixedHeader.value.elfClass === 64;
    var headerBytes = is64 ? exports.ELF_HEADER_MAX_BYTES : 52;
    if (fixedHeader.value.byteOrder !== "little")
        return { failure: { reason: "unsupported ELF byte order" } };
    if (fixedHeader.value.headerSize !== headerBytes)
        return { failure: { reason: "unsupported ELF header size" } };
    var e_type = reader.u16(0x10);
    if (e_type !== 1 && e_type !== 2 && e_type !== ET_DYN)
        return { failure: { reason: "unsupported ELF type" } };
    var e_shoff = is64 ? reader.u64(0x28) : reader.u32(0x20);
    var e_shentsize = reader.u16(is64 ? 0x3a : 0x2e);
    var e_shnum = reader.u16(is64 ? 0x3c : 0x30);
    var e_phoff = is64 ? reader.u64(0x20) : reader.u32(0x1c);
    var e_phentsize = reader.u16(is64 ? 0x36 : 0x2a);
    var e_phnum = reader.u16(is64 ? 0x38 : 0x2c);
    var tableFits = function (offset, width, count, minimumWidth) {
        return offset !== null &&
            width !== null &&
            count !== null &&
            offset >= headerBytes &&
            offset <= totalBytes &&
            width >= minimumWidth &&
            count > 0 &&
            count <= Math.floor((totalBytes - offset) / width);
    };
    var MIN_SHENT = is64 ? 64 : 40;
    // Section-stripped ET_DYN images keep their exported symbols reachable
    // through PT_DYNAMIC instead of section headers; every other shape still
    // needs a usable section header table.
    // A nonzero shoff with shnum=0 uses extended numbering, which this
    // parser does not support; it must not masquerade as a stripped image.
    var dynamicFallback = e_type === ET_DYN && e_shoff === 0 && e_shnum === 0;
    if (e_shoff === null ||
        e_shentsize === null ||
        e_shnum === null ||
        (!dynamicFallback && !tableFits(e_shoff, e_shentsize, e_shnum, MIN_SHENT)))
        return {
            failure: {
                reason: "ELF section header table is missing or out of bounds",
            },
        };
    var MIN_PHENT = is64 ? 56 : 32;
    if (e_phoff === null ||
        e_phentsize === null ||
        e_phnum === null ||
        e_phnum === 0xffff ||
        !tableFits(e_phoff, e_phentsize, e_phnum, MIN_PHENT))
        return {
            failure: {
                reason: "ELF program header table is missing or out of bounds",
            },
        };
    return {
        header: {
            is64: is64,
            dynamicFallback: dynamicFallback,
            e_shoff: e_shoff,
            e_shentsize: e_shentsize,
            e_shnum: e_shnum,
            e_phoff: e_phoff,
            e_phentsize: e_phentsize,
            e_phnum: e_phnum,
        },
    };
};
exports.readElfHeader = readElfHeader;
/** Decode the ELF tables once and resolve only the requested definitions. */
var readElfSymbols = function (bytes, symbolNames, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var failure, parsed, _a, is64, dynamicFallback, e_shoff, e_shentsize, e_shnum, e_phoff, e_phentsize, e_phnum, reader, entrySize, segments, dynamicSegment, index, base, type, vaddr, offset, filesz, toOffset, tables, sectionMappingFailure, index, header, offset, size, width, link, stringHeader, stringOffset, stringSize, symbolMapping, stringMapping, tags, dynamicEntrySize, terminated, base, tag, value, sym, str, stringSize, count, sysv, gnu, at, buckets, table, at, buckets, firstSymbol, bloomWords, prefixBytes, prefix, last, bucketsAt, index, value, index, span, range, chain, offset, stringOffset, wanted, symbols, ambiguous, unresolved, failures, _i, tables_1, table, index, base, nameOffset, sectionIndex, defined, name_1, value, size, offset, previous, _b, ambiguous_1, name_2, _c, unresolved_1, name_3, _d, wanted_1, name_4;
    return __generator(this, function (_e) {
        switch (_e.label) {
            case 0:
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                failure = function (reason) { return ({
                    symbols: [],
                    failures: [{ reason: reason }],
                }); };
                parsed = (0, exports.readElfHeader)(bytes);
                if (parsed.failure !== undefined)
                    return [2 /*return*/, failure(parsed.failure.reason)];
                _a = parsed.header, is64 = _a.is64, dynamicFallback = _a.dynamicFallback, e_shoff = _a.e_shoff, e_shentsize = _a.e_shentsize, e_shnum = _a.e_shnum, e_phoff = _a.e_phoff, e_phentsize = _a.e_phentsize, e_phnum = _a.e_phnum;
                reader = new BoundedReader(bytes);
                entrySize = is64 ? 24 : 16;
                segments = [];
                dynamicSegment = null;
                index = 0;
                _e.label = 1;
            case 1:
                if (!(index < e_phnum)) return [3 /*break*/, 5];
                if (!(index % 4096 === 0)) return [3 /*break*/, 3];
                return [4 /*yield*/, (0, promises_1.setImmediate)()];
            case 2:
                _e.sent();
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                _e.label = 3;
            case 3:
                base = e_phoff + index * e_phentsize;
                type = reader.u32(base);
                if (type !== PT_LOAD && type !== PT_DYNAMIC)
                    return [3 /*break*/, 4];
                vaddr = is64 ? reader.u64(base + 0x10) : reader.u32(base + 8);
                offset = is64 ? reader.u64(base + 8) : reader.u32(base + 4);
                filesz = is64 ? reader.u64(base + 0x20) : reader.u32(base + 0x10);
                if (vaddr === null ||
                    offset === null ||
                    filesz === null ||
                    !Number.isSafeInteger(vaddr + filesz) ||
                    offset > bytes.length ||
                    filesz > bytes.length - offset)
                    return [2 /*return*/, failure("ELF segment ".concat(String(index), " is not file-backed"))];
                if (type === PT_LOAD)
                    segments.push({ vaddr: vaddr, offset: offset, filesz: filesz });
                else if (dynamicSegment !== null)
                    return [2 /*return*/, failure("Multiple PT_DYNAMIC segments are ambiguous")];
                else
                    dynamicSegment = { offset: offset, filesz: filesz };
                _e.label = 4;
            case 4:
                index += 1;
                return [3 /*break*/, 1];
            case 5: return [4 /*yield*/, (0, ElfLoadMap_js_1.createElfLoadMap)(segments, signal)];
            case 6:
                toOffset = _e.sent();
                if (segments.length === 0)
                    return [2 /*return*/, failure("ELF image has no PT_LOAD segments")];
                tables = [];
                sectionMappingFailure = function (header, offset, size) {
                    var flags = is64 ? reader.u64(header + 8) : reader.u32(header + 8);
                    var address = is64
                        ? reader.u64(header + 0x10)
                        : reader.u32(header + 0x0c);
                    if (flags === null || address === null)
                        return "has an unrepresentable section header";
                    if ((flags & SHF_ALLOC) === 0)
                        return undefined;
                    var mapped = toOffset(address, size);
                    if (!mapped.ok)
                        return mapped.error.reason;
                    return mapped.value === offset
                        ? undefined
                        : "section offset disagrees with its PT_LOAD mapping";
                };
                if (!!dynamicFallback) return [3 /*break*/, 12];
                index = 0;
                _e.label = 7;
            case 7:
                if (!(index < e_shnum)) return [3 /*break*/, 11];
                if (!(index % 4096 === 0)) return [3 /*break*/, 9];
                return [4 /*yield*/, (0, promises_1.setImmediate)()];
            case 8:
                _e.sent();
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                _e.label = 9;
            case 9:
                header = e_shoff + index * e_shentsize;
                if (reader.u32(header + 4) !== SHT_DYNSYM)
                    return [3 /*break*/, 10];
                offset = is64
                    ? reader.u64(header + 0x18)
                    : reader.u32(header + 0x10);
                size = is64 ? reader.u64(header + 0x20) : reader.u32(header + 0x14);
                width = is64
                    ? reader.u64(header + 0x38)
                    : reader.u32(header + 0x24);
                link = reader.u32(header + (is64 ? 0x28 : 0x18));
                if (offset === null ||
                    size === null ||
                    width !== entrySize ||
                    offset > bytes.length ||
                    size > bytes.length - offset ||
                    size % entrySize !== 0)
                    return [2 /*return*/, failure("Dynamic symbol table is malformed")];
                if (link === null || link >= e_shnum)
                    return [2 /*return*/, failure("Dynamic symbol string section link is invalid")];
                stringHeader = e_shoff + link * e_shentsize;
                stringOffset = is64
                    ? reader.u64(stringHeader + 0x18)
                    : reader.u32(stringHeader + 0x10);
                stringSize = is64
                    ? reader.u64(stringHeader + 0x20)
                    : reader.u32(stringHeader + 0x14);
                if (reader.u32(stringHeader + 4) !== 3 ||
                    stringOffset === null ||
                    stringSize === null ||
                    stringOffset > bytes.length ||
                    stringSize > bytes.length - stringOffset)
                    return [2 /*return*/, failure("Dynamic symbol strings are out of bounds or not a string table")];
                symbolMapping = sectionMappingFailure(header, offset, size);
                if (symbolMapping !== undefined)
                    return [2 /*return*/, failure("Dynamic symbol table ".concat(symbolMapping))];
                stringMapping = sectionMappingFailure(stringHeader, stringOffset, stringSize);
                if (stringMapping !== undefined)
                    return [2 /*return*/, failure("Dynamic symbol string table ".concat(stringMapping))];
                tables.push({
                    offset: offset,
                    count: size / entrySize,
                    stringOffset: stringOffset,
                    stringSize: stringSize,
                });
                _e.label = 10;
            case 10:
                index += 1;
                return [3 /*break*/, 7];
            case 11: return [3 /*break*/, 30];
            case 12:
                if (!(dynamicSegment !== null)) return [3 /*break*/, 30];
                tags = new Map();
                dynamicEntrySize = is64 ? 16 : 8;
                terminated = false;
                base = dynamicSegment.offset;
                _e.label = 13;
            case 13:
                if (!(base + dynamicEntrySize <= dynamicSegment.offset + dynamicSegment.filesz)) return [3 /*break*/, 17];
                if (!((base - dynamicSegment.offset) % (4096 * dynamicEntrySize) === 0)) return [3 /*break*/, 15];
                return [4 /*yield*/, (0, promises_1.setImmediate)()];
            case 14:
                _e.sent();
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                _e.label = 15;
            case 15:
                tag = is64 ? reader.u64(base) : reader.u32(base);
                value = is64 ? reader.u64(base + 8) : reader.u32(base + 4);
                if (tag === null || value === null)
                    return [2 /*return*/, failure("Dynamic entry is not representable")];
                if (tag === DT_NULL) {
                    terminated = true;
                    return [3 /*break*/, 17];
                }
                if (![DT_SYMTAB, DT_STRTAB, DT_STRSZ, DT_SYMENT, 4, 0x6ffffef5].includes(tag))
                    return [3 /*break*/, 16];
                if (tags.has(tag) && tags.get(tag) !== value)
                    return [2 /*return*/, failure("Conflicting dynamic table tags")];
                tags.set(tag, value);
                _e.label = 16;
            case 16:
                base += dynamicEntrySize;
                return [3 /*break*/, 13];
            case 17:
                sym = tags.get(DT_SYMTAB);
                str = tags.get(DT_STRTAB);
                stringSize = tags.get(DT_STRSZ);
                if (!terminated ||
                    sym === undefined ||
                    str === undefined ||
                    stringSize === undefined ||
                    tags.get(DT_SYMENT) !== entrySize)
                    return [2 /*return*/, failure("Stripped ELF lacks a complete dynamic symbol-table description")];
                count = void 0;
                sysv = tags.get(4);
                gnu = tags.get(0x6ffffef5);
                if (!(sysv !== undefined)) return [3 /*break*/, 18];
                at = toOffset(sysv, 8);
                if (!at.ok)
                    return [2 /*return*/, failure("DT_HASH header ".concat(at.error.reason))];
                buckets = reader.u32(at.value);
                count = reader.u32(at.value + 4);
                table = toOffset(sysv, 8 + 4 * (buckets + count));
                if (!table.ok)
                    return [2 /*return*/, failure("DT_HASH table ".concat(table.error.reason))];
                return [3 /*break*/, 29];
            case 18:
                if (!(gnu !== undefined)) return [3 /*break*/, 28];
                at = toOffset(gnu, 16);
                if (!at.ok)
                    return [2 /*return*/, failure("DT_GNU_HASH header ".concat(at.error.reason))];
                buckets = reader.u32(at.value);
                firstSymbol = reader.u32(at.value + 4);
                bloomWords = reader.u32(at.value + 8);
                prefixBytes = 16 + bloomWords * (is64 ? 8 : 4) + buckets * 4;
                if (buckets === 0 || bloomWords === 0)
                    return [2 /*return*/, failure("DT_GNU_HASH buckets are malformed")];
                prefix = toOffset(gnu, prefixBytes);
                if (!prefix.ok)
                    return [2 /*return*/, failure("DT_GNU_HASH buckets ".concat(prefix.error.reason))];
                last = 0;
                bucketsAt = at.value + 16 + bloomWords * (is64 ? 8 : 4);
                index = 0;
                _e.label = 19;
            case 19:
                if (!(index < buckets)) return [3 /*break*/, 23];
                if (!(index % 4096 === 0)) return [3 /*break*/, 21];
                return [4 /*yield*/, (0, promises_1.setImmediate)()];
            case 20:
                _e.sent();
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                _e.label = 21;
            case 21:
                value = reader.u32(bucketsAt + index * 4);
                if (value !== 0 && value < firstSymbol)
                    return [2 /*return*/, failure("DT_GNU_HASH bucket precedes its first symbol")];
                last = Math.max(last, value);
                _e.label = 22;
            case 22:
                index += 1;
                return [3 /*break*/, 19];
            case 23:
                count = firstSymbol;
                if (!(last !== 0)) return [3 /*break*/, 27];
                index = last;
                _e.label = 24;
            case 24:
                if (!true) return [3 /*break*/, 27];
                if (!((index - last) % 4096 === 0)) return [3 /*break*/, 26];
                return [4 /*yield*/, (0, promises_1.setImmediate)()];
            case 25:
                _e.sent();
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                _e.label = 26;
            case 26:
                span = prefixBytes + (index - firstSymbol + 1) * 4;
                range = toOffset(gnu, span);
                if (!range.ok)
                    return [2 /*return*/, failure("DT_GNU_HASH chain ".concat(range.error.reason))];
                chain = reader.u32(at.value + span - 4);
                index += 1;
                if ((chain & 1) !== 0) {
                    count = index;
                    return [3 /*break*/, 27];
                }
                return [3 /*break*/, 24];
            case 27: return [3 /*break*/, 29];
            case 28: return [2 /*return*/, failure("Stripped ELF has no DT_HASH or DT_GNU_HASH symbol count")];
            case 29:
                offset = toOffset(sym, count * entrySize);
                stringOffset = toOffset(str, stringSize);
                if (!offset.ok)
                    return [2 /*return*/, failure("Dynamic symbol table ".concat(offset.error.reason))];
                if (!stringOffset.ok)
                    return [2 /*return*/, failure("Dynamic string table ".concat(stringOffset.error.reason))];
                tables.push({
                    offset: offset.value,
                    count: count,
                    stringOffset: stringOffset.value,
                    stringSize: stringSize,
                });
                _e.label = 30;
            case 30:
                wanted = new Set(symbolNames);
                symbols = new Map();
                ambiguous = new Set();
                unresolved = new Set();
                failures = new Set();
                _i = 0, tables_1 = tables;
                _e.label = 31;
            case 31:
                if (!(_i < tables_1.length)) return [3 /*break*/, 37];
                table = tables_1[_i];
                index = 0;
                _e.label = 32;
            case 32:
                if (!(index < table.count)) return [3 /*break*/, 36];
                if (!(index % 4096 === 0)) return [3 /*break*/, 34];
                return [4 /*yield*/, (0, promises_1.setImmediate)()];
            case 33:
                _e.sent();
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                _e.label = 34;
            case 34:
                base = table.offset + index * entrySize;
                nameOffset = reader.u32(base);
                sectionIndex = reader.u16(base + (is64 ? 6 : 14));
                defined = sectionIndex === 0xfff1 ||
                    (sectionIndex > 0 &&
                        sectionIndex < 0xff00 &&
                        (dynamicFallback || sectionIndex < e_shnum));
                if (!defined || nameOffset >= table.stringSize)
                    return [3 /*break*/, 35];
                name_1 = reader.cString(table.stringOffset + nameOffset, table.stringOffset + table.stringSize);
                if (name_1 === null || !wanted.has(name_1))
                    return [3 /*break*/, 35];
                value = is64 ? reader.u64(base + 8) : reader.u32(base + 4);
                size = is64 ? reader.u64(base + 16) : reader.u32(base + 8);
                if (value === null || size === null) {
                    failures.add("Symbol ".concat(name_1, " has unrepresentable bounds"));
                    unresolved.add(name_1);
                    return [3 /*break*/, 35];
                }
                offset = toOffset(value, size);
                if (!offset.ok) {
                    failures.add("Symbol ".concat(name_1, " ").concat(offset.error.reason));
                    unresolved.add(name_1);
                    return [3 /*break*/, 35];
                }
                previous = symbols.get(name_1);
                if (previous !== undefined &&
                    (previous.offset !== offset.value || previous.size !== size))
                    ambiguous.add(name_1);
                else
                    symbols.set(name_1, { name: name_1, offset: offset.value, size: size });
                _e.label = 35;
            case 35:
                index += 1;
                return [3 /*break*/, 32];
            case 36:
                _i++;
                return [3 /*break*/, 31];
            case 37:
                for (_b = 0, ambiguous_1 = ambiguous; _b < ambiguous_1.length; _b++) {
                    name_2 = ambiguous_1[_b];
                    symbols.delete(name_2);
                    failures.add("Symbol ".concat(name_2, " has conflicting definitions"));
                }
                for (_c = 0, unresolved_1 = unresolved; _c < unresolved_1.length; _c++) {
                    name_3 = unresolved_1[_c];
                    symbols.delete(name_3);
                }
                for (_d = 0, wanted_1 = wanted; _d < wanted_1.length; _d++) {
                    name_4 = wanted_1[_d];
                    if (!symbols.has(name_4) && !ambiguous.has(name_4) && !unresolved.has(name_4))
                        failures.add("symbol ".concat(name_4, " is not in the dynamic symbol table"));
                }
                return [2 /*return*/, {
                        symbols: __spreadArray([], symbols.values(), true),
                        failures: __spreadArray([], failures, true).map(function (reason) { return ({ reason: reason }); }),
                    }];
        }
    });
}); };
exports.readElfSymbols = readElfSymbols;
/** Read one Dart snapshot section header from its file offset. */
var readSnapshotHeader = function (bytes, offset) {
    var reader = new BoundedReader(bytes);
    // The Dart magic bytes f5 f5 dc dc read little-endian. Kind and length
    // fields are only meaningful in data-section headers; sections without
    // the magic (instructions carry a different layout) report nulls.
    var magic = reader.u32(offset);
    if (magic !== 0xdcdcf5f5)
        return {
            magicValid: false,
            kind: null,
            headerLength: null,
            hash: null,
            complete: false,
        };
    var headerLength = reader.u64(offset + 4);
    var kind = reader.u64(offset + 12);
    var candidate = bytes
        .subarray(offset + FlutterPayloadScan_js_1.SNAPSHOT_HASH_OFFSET, offset + FlutterPayloadScan_js_1.SNAPSHOT_HASH_OFFSET + FlutterPayloadScan_js_1.SNAPSHOT_HASH_LENGTH)
        .toString("latin1");
    var hash = FlutterPayloadScan_js_1.SNAPSHOT_HASH_PATTERN.test(candidate) ? candidate : null;
    // Dart's stored length excludes the four magic bytes and includes the
    // 20-byte fixed header and the version hash. Aligned data may follow it
    // inside the exported symbol, but the serialized snapshot must fit.
    // Kind 3 is FullAOT in the supported Dart 2.14 layout; enum values change
    // across SDK versions, so other kinds remain uninterpreted observations.
    var complete = headerLength !== null &&
        headerLength >= FlutterPayloadScan_js_1.SNAPSHOT_HASH_OFFSET + FlutterPayloadScan_js_1.SNAPSHOT_HASH_LENGTH - 4 &&
        headerLength <= bytes.length - offset - 4 &&
        kind === 3 &&
        hash !== null;
    return { magicValid: true, kind: kind, headerLength: headerLength, hash: hash, complete: complete };
};
exports.readSnapshotHeader = readSnapshotHeader;
