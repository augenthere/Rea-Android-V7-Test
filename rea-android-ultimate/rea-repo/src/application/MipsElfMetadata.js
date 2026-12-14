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
Object.defineProperty(exports, "__esModule", { value: true });
exports.readMipsElfMetadata = void 0;
var elfFixedHeader_js_1 = require("../domain/elfFixedHeader.js");
var result_js_1 = require("../domain/result.js");
var MipsElfSharedLoad_js_1 = require("./MipsElfSharedLoad.js");
var MipsGnuAttributes_js_1 = require("./MipsGnuAttributes.js");
var SHT_GNU_ATTRIBUTES = 0x6ffffff5;
/**
 * Read ELF32 MIPS ABI and shared-load declarations from the caller's already-open file.
 * Inspect both typed tables (not section names), including records beyond the
 * initial header probe. A missing record is unknown, not a default FP ABI.
 * The caller supplies its cancellation check so its tagged error is preserved.
 */
var readMipsElfMetadata = function (handle, metadata, checkCancelled) { return __awaiter(void 0, void 0, void 0, function () {
    var fileSize, read, header, bytes, fixedHeader, little, u16, u32, tables, record, sharedLoad, programHeaders, relocationSections, limitations, gnuAttributes, _i, tables_1, table, count, contents, found, i, position, type, size_1, section, parsed, offset, size, candidate, shared_1, shared, abiFlags;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                checkCancelled();
                if (metadata.elfClass !== 32)
                    return [2 /*return*/, (0, result_js_1.err)("MIPS ABI record inspection currently supports ELF32 only")];
                return [4 /*yield*/, handle.stat()];
            case 1:
                fileSize = (_a.sent()).size;
                checkCancelled();
                read = function (offset, length, label) { return __awaiter(void 0, void 0, void 0, function () {
                    var bytes, total, observed;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                checkCancelled();
                                if (!Number.isSafeInteger(fileSize) ||
                                    offset < 0 ||
                                    length < 0 ||
                                    offset > fileSize - length)
                                    return [2 /*return*/, (0, result_js_1.err)("MIPS ".concat(label, " lies outside the file"))];
                                bytes = Buffer.alloc(length);
                                total = 0;
                                _a.label = 1;
                            case 1:
                                if (!(total < length)) return [3 /*break*/, 3];
                                checkCancelled();
                                return [4 /*yield*/, handle.read(bytes, total, length - total, offset + total)];
                            case 2:
                                observed = _a.sent();
                                checkCancelled();
                                if (observed.bytesRead === 0)
                                    return [2 /*return*/, (0, result_js_1.err)("truncated MIPS ".concat(label))];
                                total += observed.bytesRead;
                                return [3 /*break*/, 1];
                            case 3: return [2 /*return*/, (0, result_js_1.ok)(bytes)];
                        }
                    });
                }); };
                return [4 /*yield*/, read(0, 52, "ELF32 header")];
            case 2:
                header = _a.sent();
                if (!header.ok)
                    return [2 /*return*/, header];
                bytes = header.value;
                fixedHeader = (0, elfFixedHeader_js_1.readElfFixedHeader)(bytes, fileSize);
                if (!fixedHeader.ok)
                    return [2 /*return*/, fixedHeader];
                little = metadata.byteOrder === "little";
                u16 = function (data, offset) {
                    return little ? data.readUInt16LE(offset) : data.readUInt16BE(offset);
                };
                u32 = function (data, offset) {
                    return little ? data.readUInt32LE(offset) : data.readUInt32BE(offset);
                };
                if (fixedHeader.value.elfClass !== 32 ||
                    fixedHeader.value.byteOrder !== metadata.byteOrder ||
                    u16(bytes, 18) !== 8 ||
                    u16(bytes, 16) !== metadata.type ||
                    u32(bytes, 36) !== metadata.flags)
                    return [2 /*return*/, (0, result_js_1.err)("MIPS ELF header no longer matches the resolved identity")];
                if (fixedHeader.value.headerSize !== 52)
                    return [2 /*return*/, (0, result_js_1.err)("invalid MIPS ELF32 version or header size")];
                tables = [
                    {
                        label: "program header table",
                        offset: u32(bytes, 28),
                        count: u16(bytes, 44),
                        stride: u16(bytes, 42),
                        entrySize: 32,
                        typeOffset: 0,
                        dataOffset: 4,
                        sizeOffset: 16,
                        recordType: 0x70000003, // PT_MIPS_ABIFLAGS
                        optional: false,
                    },
                    {
                        label: "section header table",
                        offset: u32(bytes, 32),
                        count: u16(bytes, 48),
                        stride: u16(bytes, 46),
                        entrySize: 40,
                        typeOffset: 4,
                        dataOffset: 16,
                        sizeOffset: 20,
                        recordType: 0x7000002a, // SHT_MIPS_ABIFLAGS
                        optional: true,
                    },
                ];
                // Extended numbering needs a separate section-zero reader. Refuse it rather
                // than silently treating an unexamined table as having no ABI declarations.
                if (u16(bytes, 44) === 0xffff || u16(bytes, 48) >= 0xff00)
                    return [2 /*return*/, (0, result_js_1.err)("extended or reserved MIPS ELF table numbering is unsupported")];
                relocationSections = [];
                limitations = [];
                gnuAttributes = null;
                _i = 0, tables_1 = tables;
                _a.label = 3;
            case 3:
                if (!(_i < tables_1.length)) return [3 /*break*/, 11];
                table = tables_1[_i];
                if (table.count === 0) {
                    if (table.offset !== 0)
                        return [2 /*return*/, (0, result_js_1.err)("unsupported extended or inconsistent MIPS ".concat(table.label))];
                    return [3 /*break*/, 10];
                }
                if (table.offset < 52 || table.stride !== table.entrySize)
                    return [2 /*return*/, (0, result_js_1.err)("invalid MIPS ".concat(table.label, " offset or entry size"))];
                count = table.optional
                    ? Math.min(table.count, Math.max(0, Math.floor((fileSize - table.offset) / table.entrySize)))
                    : table.count;
                if (count < table.count)
                    limitations.push("MIPS ".concat(table.label, " at file offset ").concat(table.offset, " extends beyond the captured file: examined ").concat(count, " of ").concat(table.count, " complete headers. ABI declarations in unavailable headers remain unknown."));
                if (count === 0)
                    return [3 /*break*/, 10];
                return [4 /*yield*/, read(table.offset, count * table.entrySize, table.label)];
            case 4:
                contents = _a.sent();
                if (!contents.ok)
                    return [2 /*return*/, contents];
                if (!table.optional && metadata.type === 3)
                    programHeaders = contents.value;
                found = false;
                i = 0;
                _a.label = 5;
            case 5:
                if (!(i < count)) return [3 /*break*/, 10];
                checkCancelled();
                position = i * table.entrySize;
                type = u32(contents.value, position + table.typeOffset);
                if (!(table.optional && type === SHT_GNU_ATTRIBUTES)) return [3 /*break*/, 7];
                if (gnuAttributes !== null)
                    return [2 /*return*/, (0, result_js_1.err)("duplicate MIPS GNU attribute sections")];
                size_1 = u32(contents.value, position + 20);
                if (size_1 === 0 || size_1 > MipsGnuAttributes_js_1.MIPS_GNU_ATTRIBUTES_MAX_BYTES)
                    return [2 /*return*/, (0, result_js_1.err)("MIPS GNU attribute section size ".concat(size_1, " is outside REA's inspected bound of ").concat(MipsGnuAttributes_js_1.MIPS_GNU_ATTRIBUTES_MAX_BYTES, " bytes"))];
                return [4 /*yield*/, read(u32(contents.value, position + 16), size_1, "GNU attribute section")];
            case 6:
                section = _a.sent();
                if (!section.ok)
                    return [2 /*return*/, section];
                parsed = (0, MipsGnuAttributes_js_1.parseMipsGnuAttributes)(section.value, little);
                if (!parsed.ok)
                    return [2 /*return*/, parsed];
                gnuAttributes = parsed.value;
                return [3 /*break*/, 9];
            case 7:
                if (metadata.type === 3 && table.optional && (type === 4 || type === 9))
                    relocationSections.push({
                        type: type,
                        offset: u32(contents.value, position + 16),
                        size: u32(contents.value, position + 20),
                        entrySize: u32(contents.value, position + 36),
                    });
                if (type !== table.recordType)
                    return [3 /*break*/, 9];
                if (found)
                    return [2 /*return*/, (0, result_js_1.err)("duplicate MIPS ABI records in ".concat(table.label))];
                found = true;
                offset = u32(contents.value, position + table.dataOffset);
                size = u32(contents.value, position + table.sizeOffset);
                if (size !== 24)
                    return [2 /*return*/, (0, result_js_1.err)("unsupported MIPS ABI record size; expected 24 bytes")];
                return [4 /*yield*/, read(offset, 24, "ABI record")];
            case 8:
                candidate = _a.sent();
                if (!candidate.ok)
                    return [2 /*return*/, candidate];
                if (record !== undefined && !record.equals(candidate.value))
                    return [2 /*return*/, (0, result_js_1.err)("conflicting MIPS program/section ABI declarations")];
                record = candidate.value;
                _a.label = 9;
            case 9:
                i += 1;
                return [3 /*break*/, 5];
            case 10:
                _i++;
                return [3 /*break*/, 3];
            case 11:
                if (!(metadata.type === 3 && programHeaders !== undefined)) return [3 /*break*/, 14];
                if (!(limitations.length > 0)) return [3 /*break*/, 12];
                sharedLoad = {
                    status: "unavailable",
                    reason: "MIPS shared-image relocation declaration sources are incomplete. ".concat(limitations.join(" ")),
                };
                return [3 /*break*/, 14];
            case 12: return [4 /*yield*/, (0, MipsElfSharedLoad_js_1.readMipsElfSharedLoad)(programHeaders, little, fileSize, read, checkCancelled, relocationSections)];
            case 13:
                shared_1 = _a.sent();
                sharedLoad = shared_1.ok
                    ? shared_1.value
                    : { status: "unavailable", reason: shared_1.error };
                _a.label = 14;
            case 14:
                shared = metadata.type === 3
                    ? {
                        sharedLoad: sharedLoad !== null && sharedLoad !== void 0 ? sharedLoad : {
                            status: "unavailable",
                            reason: "MIPS shared image has no inspected program header table",
                        },
                    }
                    : {};
                if (record === undefined)
                    return [2 /*return*/, (0, result_js_1.ok)(__assign({ abiFlags: null, gnuAttributes: gnuAttributes, limitations: limitations }, shared))];
                abiFlags = {
                    version: u16(record, 0),
                    isaLevel: record.readUInt8(2),
                    isaRevision: record.readUInt8(3),
                    gprSize: record.readUInt8(4),
                    cpr1Size: record.readUInt8(5),
                    cpr2Size: record.readUInt8(6),
                    fpAbi: record.readUInt8(7),
                    isaExtension: u32(record, 8),
                    ases: u32(record, 12),
                    flags1: u32(record, 16),
                    flags2: u32(record, 20),
                };
                if (gnuAttributes !== null &&
                    gnuAttributes.fpAbi !== null &&
                    gnuAttributes.fpAbi !== 0 &&
                    gnuAttributes.fpAbi !== abiFlags.fpAbi)
                    return [2 /*return*/, (0, result_js_1.err)("conflicting MIPS ABI flags and GNU floating-point ABI declarations")];
                return [2 /*return*/, (0, result_js_1.ok)(__assign({ abiFlags: abiFlags, gnuAttributes: gnuAttributes, limitations: limitations }, shared))];
        }
    });
}); };
exports.readMipsElfMetadata = readMipsElfMetadata;
