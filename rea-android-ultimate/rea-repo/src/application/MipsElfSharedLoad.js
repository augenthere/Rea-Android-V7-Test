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
exports.readMipsElfSharedLoad = void 0;
var result_js_1 = require("../domain/result.js");
/** Source ELF facts only; the provider owns interpretation and admission. */
var readMipsElfSharedLoad = function (programHeaders, little, fileSize, read, checkCancelled, sections) { return __awaiter(void 0, void 0, void 0, function () {
    var u32, loads, dynamic, position, type, offset, size_1, address_1, memorySize, ranges, i, previous, mapped, dynamicMapping, chunkBytes, relevant, tags, terminated, offset, chunk, position, tag, address, size, stride, checkSections, emptyRelocations, mapping, fileOffset, sectionReason, symbolRelativeCount, types, offset, chunk, position, info, type, relocationAddress;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                u32 = function (bytes, offset) {
                    return little ? bytes.readUInt32LE(offset) : bytes.readUInt32BE(offset);
                };
                loads = [];
                for (position = 0; position < programHeaders.length; position += 32) {
                    checkCancelled();
                    type = u32(programHeaders, position);
                    offset = u32(programHeaders, position + 4);
                    size_1 = u32(programHeaders, position + 16);
                    if (type === 1) {
                        address_1 = u32(programHeaders, position + 8);
                        memorySize = u32(programHeaders, position + 20);
                        if (offset > fileSize - size_1 ||
                            size_1 > memorySize ||
                            address_1 + memorySize > 0x100000000)
                            return [2 /*return*/, (0, result_js_1.err)("invalid or incomplete MIPS PT_LOAD range")];
                        loads.push({ offset: offset, address: address_1, size: size_1, memorySize: memorySize });
                    }
                    if (type === 2) {
                        if (dynamic !== undefined)
                            return [2 /*return*/, (0, result_js_1.err)("duplicate MIPS PT_DYNAMIC tables")];
                        dynamic = { offset: offset, address: u32(programHeaders, position + 8), size: size_1 };
                    }
                }
                if (dynamic === undefined)
                    return [2 /*return*/, (0, result_js_1.err)("MIPS shared image has no PT_DYNAMIC table")];
                if (dynamic.size === 0 || dynamic.size % 8 !== 0)
                    return [2 /*return*/, (0, result_js_1.err)("invalid MIPS ELF32 dynamic table size")];
                if (dynamic.offset > fileSize - dynamic.size)
                    return [2 /*return*/, (0, result_js_1.err)("MIPS PT_DYNAMIC range extends beyond the file")];
                ranges = loads
                    .filter(function (load) { return load.memorySize > 0; })
                    .sort(function (left, right) { return left.address - right.address; });
                for (i = 1; i < ranges.length; i += 1) {
                    checkCancelled();
                    previous = ranges[i - 1];
                    if (ranges[i].address < previous.address + previous.memorySize)
                        return [2 /*return*/, (0, result_js_1.err)("overlapping MIPS PT_LOAD memory ranges require separate mapping verification")];
                }
                mapped = function (address, length, fileBacked) {
                    var low = 0;
                    var high = ranges.length;
                    while (low < high) {
                        var middle = Math.floor((low + high) / 2);
                        if (ranges[middle].address <= address)
                            low = middle + 1;
                        else
                            high = middle;
                    }
                    var range = ranges[low - 1];
                    return range !== undefined &&
                        address - range.address <=
                            (fileBacked ? range.size : range.memorySize) - length
                        ? range
                        : undefined;
                };
                dynamicMapping = mapped(dynamic.address, dynamic.size, true);
                if (dynamicMapping === undefined ||
                    dynamicMapping.offset + dynamic.address - dynamicMapping.address !==
                        dynamic.offset)
                    return [2 /*return*/, (0, result_js_1.err)("MIPS PT_DYNAMIC has no unique matching file-backed PT_LOAD range")];
                chunkBytes = 64 * 1024;
                relevant = new Set([2, 7, 8, 9, 17, 18, 19, 20, 23]);
                tags = new Map();
                terminated = false;
                offset = 0;
                _a.label = 1;
            case 1:
                if (!(offset < dynamic.size && !terminated)) return [3 /*break*/, 4];
                return [4 /*yield*/, read(dynamic.offset + offset, Math.min(chunkBytes, dynamic.size - offset), "dynamic table")];
            case 2:
                chunk = _a.sent();
                if (!chunk.ok)
                    return [2 /*return*/, chunk];
                for (position = 0; position < chunk.value.length; position += 8) {
                    checkCancelled();
                    tag = u32(chunk.value, position);
                    if (tag === 0) {
                        terminated = true;
                        break;
                    }
                    if (!relevant.has(tag))
                        continue;
                    if (tags.has(tag))
                        return [2 /*return*/, (0, result_js_1.err)("duplicate MIPS dynamic tag ".concat(tag))];
                    tags.set(tag, u32(chunk.value, position + 4));
                }
                _a.label = 3;
            case 3:
                offset += chunkBytes;
                return [3 /*break*/, 1];
            case 4:
                if (!terminated)
                    return [2 /*return*/, (0, result_js_1.err)("MIPS dynamic table has no DT_NULL terminator")];
                if ([2, 7, 8, 9, 23].some(function (tag) { var _a; return ((_a = tags.get(tag)) !== null && _a !== void 0 ? _a : 0) !== 0; }))
                    return [2 /*return*/, (0, result_js_1.err)("MIPS shared RELA or PLT relocation declarations require separate verification")];
                address = tags.get(17);
                size = tags.get(18);
                stride = tags.get(19);
                checkSections = function (offset, length) {
                    var observed = 0;
                    for (var _i = 0, sections_1 = sections; _i < sections_1.length; _i++) {
                        var section = sections_1[_i];
                        checkCancelled();
                        if (section.size === 0)
                            continue;
                        if (section.type !== 9 ||
                            section.entrySize !== 8 ||
                            section.offset !== offset ||
                            section.size !== length)
                            return "MIPS section relocation declarations outside the dynamic REL table require separate verification";
                        observed += 1;
                    }
                    return observed > 1
                        ? "duplicate MIPS section relocation declarations require separate verification"
                        : undefined;
                };
                emptyRelocations = function () {
                    var reason = checkSections(0, 0);
                    return reason === undefined
                        ? (0, result_js_1.ok)({
                            status: "complete",
                            relocationCount: 0,
                            relocationTypes: [],
                            symbolRelativeCount: 0,
                        })
                        : (0, result_js_1.err)(reason);
                };
                if (address === undefined && size === undefined && stride === undefined)
                    return [2 /*return*/, emptyRelocations()];
                if (address === undefined ||
                    size === undefined ||
                    stride !== 8 ||
                    size % 8 !== 0)
                    return [2 /*return*/, (0, result_js_1.err)("incomplete or invalid MIPS DT_REL/DT_RELSZ/DT_RELENT declaration")];
                if (size === 0)
                    return [2 /*return*/, emptyRelocations()];
                mapping = mapped(address, size, true);
                if (mapping === undefined)
                    return [2 /*return*/, (0, result_js_1.err)("MIPS DT_REL range has no unique complete file-backed PT_LOAD mapping")];
                fileOffset = mapping.offset + address - mapping.address;
                sectionReason = checkSections(fileOffset, size);
                if (sectionReason !== undefined)
                    return [2 /*return*/, (0, result_js_1.err)(sectionReason)];
                symbolRelativeCount = 0;
                types = new Set();
                offset = 0;
                _a.label = 5;
            case 5:
                if (!(offset < size)) return [3 /*break*/, 8];
                return [4 /*yield*/, read(fileOffset + offset, Math.min(chunkBytes, size - offset), "dynamic REL records")];
            case 6:
                chunk = _a.sent();
                if (!chunk.ok)
                    return [2 /*return*/, chunk];
                for (position = 0; position < chunk.value.length; position += 8) {
                    checkCancelled();
                    info = u32(chunk.value, position + 4);
                    type = info & 0xff;
                    relocationAddress = u32(chunk.value, position);
                    if (type === 3 && mapped(relocationAddress, 4, false) === undefined)
                        return [2 /*return*/, (0, result_js_1.err)("MIPS REL32 destination has no unique complete PT_LOAD memory range")];
                    types.add(type);
                    if (type === 3 && info >>> 8 !== 0)
                        symbolRelativeCount += 1;
                }
                _a.label = 7;
            case 7:
                offset += chunkBytes;
                return [3 /*break*/, 5];
            case 8: return [2 /*return*/, (0, result_js_1.ok)({
                    status: "complete",
                    relocationCount: size / 8,
                    relocationTypes: __spreadArray([], types, true).sort(function (left, right) { return left - right; }),
                    symbolRelativeCount: symbolRelativeCount,
                })];
        }
    });
}); };
exports.readMipsElfSharedLoad = readMipsElfSharedLoad;
