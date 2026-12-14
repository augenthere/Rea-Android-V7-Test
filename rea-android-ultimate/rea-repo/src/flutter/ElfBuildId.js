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
exports.readElfBuildIds = void 0;
var promises_1 = require("node:timers/promises");
var DartElf_js_1 = require("./DartElf.js");
var MAX_METADATA_BYTES = 8 * 1024 * 1024;
var MAX_BUILD_IDS = 64;
// Range bookkeeping and separate positional reads need a budget independent
// of payload bytes: tiny/overlapping declarations can otherwise fan out I/O.
var MAX_NOTE_RANGES = 1024;
/** Read only ELF-declared PT_NOTE/SHT_NOTE ranges from one owned engine image. */
var readElfBuildIds = function (file, totalBytes, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var candidates, failures, failure, examined, read, prefix, parsed, h, ranges, _i, _a, table, bytes, index, base, offsetAt, sizeAt, offset, size, key, align4, _b, _c, range, notes, yieldedAt, at, namesz, descsz, type, descriptor, end, candidate;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                candidates = new Set();
                failures = [];
                failure = function (reason) { return ({
                    candidates: __spreadArray([], candidates, true),
                    failures: __spreadArray(__spreadArray([], failures, true), [{ reason: reason }], false),
                }); };
                examined = 0;
                read = function (offset, size) { return __awaiter(void 0, void 0, void 0, function () {
                    var bytes, copied, result;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                                if (!Number.isSafeInteger(offset) ||
                                    !Number.isSafeInteger(size) ||
                                    offset < 0 ||
                                    size < 0 ||
                                    size > totalBytes - offset ||
                                    size > MAX_METADATA_BYTES - examined)
                                    return [2 /*return*/, null];
                                examined += size;
                                bytes = Buffer.alloc(size);
                                copied = 0;
                                _a.label = 1;
                            case 1:
                                if (!(copied < size)) return [3 /*break*/, 3];
                                return [4 /*yield*/, file.read(bytes, copied, size - copied, offset + copied)];
                            case 2:
                                result = _a.sent();
                                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                                if (result.bytesRead === 0)
                                    return [2 /*return*/, null];
                                copied += result.bytesRead;
                                return [3 /*break*/, 1];
                            case 3: return [2 /*return*/, bytes];
                        }
                    });
                }); };
                return [4 /*yield*/, read(0, Math.min(totalBytes, DartElf_js_1.ELF_HEADER_MAX_BYTES))];
            case 1:
                prefix = _d.sent();
                if (prefix === null)
                    return [2 /*return*/, failure("ELF header could not be read")];
                parsed = (0, DartElf_js_1.readElfHeader)(prefix, totalBytes);
                if (parsed.failure !== undefined)
                    return [2 /*return*/, failure(parsed.failure.reason)];
                h = parsed.header;
                ranges = new Map();
                _i = 0, _a = [
                    {
                        offset: h.e_phoff,
                        width: h.e_phentsize,
                        count: h.e_phnum,
                        program: true,
                    },
                    {
                        offset: h.e_shoff,
                        width: h.e_shentsize,
                        count: h.e_shnum,
                        program: false,
                    },
                ];
                _d.label = 2;
            case 2:
                if (!(_i < _a.length)) return [3 /*break*/, 9];
                table = _a[_i];
                return [4 /*yield*/, read(table.offset, table.width * table.count)];
            case 3:
                bytes = _d.sent();
                if (bytes === null)
                    return [2 /*return*/, failure("ELF note tables exceed the 8 MiB metadata budget or are truncated")];
                index = 0;
                _d.label = 4;
            case 4:
                if (!(index < table.count)) return [3 /*break*/, 8];
                if (!(index % 4096 === 0)) return [3 /*break*/, 6];
                return [4 /*yield*/, (0, promises_1.setImmediate)()];
            case 5:
                _d.sent();
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                _d.label = 6;
            case 6:
                base = index * table.width;
                if (bytes.readUInt32LE(base + (table.program ? 0 : 4)) !==
                    (table.program ? 4 : 7))
                    return [3 /*break*/, 7];
                offsetAt = base + (table.program ? (h.is64 ? 8 : 4) : h.is64 ? 0x18 : 0x10);
                sizeAt = base + (table.program ? (h.is64 ? 0x20 : 0x10) : h.is64 ? 0x20 : 0x14);
                offset = h.is64
                    ? Number(bytes.readBigUInt64LE(offsetAt))
                    : bytes.readUInt32LE(offsetAt);
                size = h.is64
                    ? Number(bytes.readBigUInt64LE(sizeAt))
                    : bytes.readUInt32LE(sizeAt);
                if (!Number.isSafeInteger(offset) ||
                    !Number.isSafeInteger(size) ||
                    size > totalBytes - offset)
                    return [2 /*return*/, failure("ELF note range is not file-backed")];
                if (size === 0)
                    return [3 /*break*/, 7];
                key = "".concat(offset, ":").concat(size);
                if (ranges.has(key))
                    return [3 /*break*/, 7];
                if (ranges.size === MAX_NOTE_RANGES) {
                    failures.push({
                        reason: "ELF notes exceed the 1024-range note-range inventory/read budget",
                    });
                    return [3 /*break*/, 9];
                }
                ranges.set(key, { offset: offset, size: size });
                _d.label = 7;
            case 7:
                index += 1;
                return [3 /*break*/, 4];
            case 8:
                _i++;
                return [3 /*break*/, 2];
            case 9:
                align4 = function (value) { return Math.ceil(value / 4) * 4; };
                _b = 0, _c = ranges.values();
                _d.label = 10;
            case 10:
                if (!(_b < _c.length)) return [3 /*break*/, 17];
                range = _c[_b];
                return [4 /*yield*/, read(range.offset, range.size)];
            case 11:
                notes = _d.sent();
                if (notes === null)
                    return [2 /*return*/, failure("ELF notes exceed the 8 MiB metadata budget or are truncated")];
                yieldedAt = 0;
                at = 0;
                _d.label = 12;
            case 12:
                if (!(at < notes.length)) return [3 /*break*/, 16];
                if (!(at - yieldedAt >= 64 * 1024)) return [3 /*break*/, 14];
                return [4 /*yield*/, (0, promises_1.setImmediate)()];
            case 13:
                _d.sent();
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                yieldedAt = at;
                _d.label = 14;
            case 14:
                if (notes.length - at < 12) {
                    if (notes.subarray(at).some(function (byte) { return byte !== 0; }))
                        return [2 /*return*/, failure("ELF note header is truncated")];
                    return [3 /*break*/, 16];
                }
                namesz = notes.readUInt32LE(at);
                descsz = notes.readUInt32LE(at + 4);
                type = notes.readUInt32LE(at + 8);
                descriptor = at + 12 + align4(namesz);
                end = descriptor + descsz;
                if (end > notes.length)
                    return [2 /*return*/, failure("ELF note descriptor exceeds its declared note range")];
                if (namesz === 4 &&
                    type === 3 &&
                    notes.subarray(at + 12, at + 16).equals(Buffer.from("GNU\0"))) {
                    if (descsz < 4 || descsz > 64)
                        return [2 /*return*/, failure("GNU build-id descriptor exceeds the 4–64 byte projection")];
                    candidate = notes.subarray(descriptor, end).toString("hex");
                    if (!candidates.has(candidate) && candidates.size === MAX_BUILD_IDS)
                        return [2 /*return*/, failure("ELF build-id candidates exceed the 64-value evidence budget")];
                    candidates.add(candidate);
                }
                at = align4(end);
                _d.label = 15;
            case 15: return [3 /*break*/, 12];
            case 16:
                _b++;
                return [3 /*break*/, 10];
            case 17:
                signal === null || signal === void 0 ? void 0 : signal.throwIfAborted();
                return [2 /*return*/, { candidates: __spreadArray([], candidates, true), failures: failures }];
        }
    });
}); };
exports.readElfBuildIds = readElfBuildIds;
