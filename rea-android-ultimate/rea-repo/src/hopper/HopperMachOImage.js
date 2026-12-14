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
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.prepareHopperMachOImage = exports.resolveHopperMachOImage = exports.hopperMachOImageSchema = void 0;
var node_crypto_1 = require("node:crypto");
var promises_1 = require("node:fs/promises");
var zod_1 = require("zod");
var configurationErrors_js_1 = require("../domain/configurationErrors.js");
var analysisErrorCore_js_1 = require("../domain/analysisErrorCore.js");
var machoContainer_js_1 = require("../domain/apple/machoContainer.js");
var machoCpuIdentity_js_1 = require("../domain/apple/machoCpuIdentity.js");
var hopperErrors_js_1 = require("../domain/hopperErrors.js");
var result_js_1 = require("../domain/result.js");
/** Stable source coordinates committed before preparing an owned thin image. */
exports.hopperMachOImageSchema = zod_1.z.strictObject({
    method: zod_1.z.union([
        zod_1.z.literal("fat32_thin_slice"),
        zod_1.z.literal("fat64_thin_slice"),
    ]),
    architecture_count: zod_1.z.number().int().min(1).max(128),
    container_table_sha256: zod_1.z.string().regex(/^[a-f0-9]{64}$/u),
    source_offset: zod_1.z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER),
    byte_length: zod_1.z.number().int().positive().max(Number.MAX_SAFE_INTEGER),
    cpu_type: zod_1.z.number().int().nonnegative(),
    cpu_subtype: zod_1.z.number().int().nonnegative(),
});
/** Validate the selected FAT slice without depending on Apple's lipo tool. */
var resolveHopperMachOImage = function (target, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var invalid, file, cause_1, read, header, magic, isFatMagic, wide, littleEndian, entrySize, count, size, tableEnd, table, parsed, cpuTypes, matches, ranges, _i, _a, slice, rangeError, reserved, embedded, thinMagic, little, identity, identityError, index, previous, current, selected, cause_2;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                invalid = function (reason, cause) {
                    return (0, result_js_1.err)(new configurationErrors_js_1.BinaryTargetError(target.path, reason, cause === undefined ? undefined : { cause: cause }));
                };
                if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary"))];
                if (target.format !== "mach-o" && target.format !== "mach-o-universal")
                    return [2 /*return*/, invalid("Hopper FAT image preparation requires a Mach-O target")];
                _b.label = 1;
            case 1:
                _b.trys.push([1, 3, , 4]);
                return [4 /*yield*/, (0, promises_1.open)(target.path, "r")];
            case 2:
                file = _b.sent();
                return [3 /*break*/, 4];
            case 3:
                cause_1 = _b.sent();
                // Keep the OS error so a read-permission denial reports access_denied.
                return [2 /*return*/, invalid("Cannot read FAT source for Hopper image preparation: ".concat(cause_1 instanceof Error ? cause_1.message : String(cause_1)), cause_1)];
            case 4:
                _b.trys.push([4, 12, 13, 15]);
                read = function (offset, length) { return __awaiter(void 0, void 0, void 0, function () {
                    var bytes, bytesRead;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                bytes = Buffer.alloc(length);
                                return [4 /*yield*/, file.read(bytes, 0, length, offset)];
                            case 1:
                                bytesRead = (_a.sent()).bytesRead;
                                return [2 /*return*/, bytes.subarray(0, bytesRead)];
                        }
                    });
                }); };
                return [4 /*yield*/, read(0, 8)];
            case 5:
                header = _b.sent();
                magic = header.length === 8 ? header.readUInt32BE(0) : 0;
                isFatMagic = [
                    0xcafebabe, 0xcafebabf, 0xbebafeca, 0xbfbafeca,
                ].includes(magic);
                if (!isFatMagic)
                    return [2 /*return*/, invalid("FAT source header changed before Hopper image preparation")];
                wide = magic === 0xcafebabf || magic === 0xbfbafeca;
                littleEndian = magic === 0xbebafeca || magic === 0xbfbafeca;
                entrySize = wide ? 32 : 20;
                count = littleEndian
                    ? header.readUInt32LE(4)
                    : header.readUInt32BE(4);
                return [4 /*yield*/, file.stat()];
            case 6:
                size = (_b.sent()).size;
                tableEnd = 8 + count * entrySize;
                if (count === 0 || count > 128 || tableEnd > size)
                    return [2 /*return*/, invalid("FAT architecture table is truncated or exceeds the supported 128 entries")];
                return [4 /*yield*/, read(8, count * entrySize)];
            case 7:
                table = _b.sent();
                parsed = (0, machoContainer_js_1.readFatSliceDeclarations)(table, {
                    count: count,
                    wide: wide,
                    littleEndian: littleEndian,
                });
                if (parsed.status === "malformed")
                    return [2 /*return*/, invalid(parsed.reason)];
                cpuTypes = { x86: 7, x86_64: 0x1000007, arm: 12, arm64: 0x100000c };
                matches = [];
                ranges = [];
                _i = 0, _a = parsed.slices;
                _b.label = 8;
            case 8:
                if (!(_i < _a.length)) return [3 /*break*/, 11];
                slice = _a[_i];
                if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                    return [2 /*return*/, (0, result_js_1.err)(new analysisErrorCore_js_1.AnalysisCancelledError("open_binary"))];
                rangeError = (0, machoContainer_js_1.validateFatSlice)(slice, size, tableEnd);
                if (rangeError !== null)
                    return [2 /*return*/, invalid(rangeError)];
                if (wide) {
                    reserved = littleEndian
                        ? table.readUInt32LE(slice.index * 32 + 28)
                        : table.readUInt32BE(slice.index * 32 + 28);
                    if (reserved !== 0)
                        return [2 /*return*/, invalid("FAT64 architecture ".concat(slice.index, " has a nonzero reserved field"))];
                }
                if (slice.size < 12)
                    return [2 /*return*/, invalid("FAT architecture ".concat(slice.index, " has a truncated Mach-O header"))];
                return [4 /*yield*/, read(slice.offset, 12)];
            case 9:
                embedded = _b.sent();
                if (embedded.length !== 12)
                    return [2 /*return*/, invalid("FAT architecture ".concat(slice.index, " became truncated"))];
                thinMagic = embedded.readUInt32BE(0);
                if (![0xfeedface, 0xfeedfacf, 0xcefaedfe, 0xcffaedfe].includes(thinMagic))
                    return [2 /*return*/, invalid("FAT architecture ".concat(slice.index, " does not contain a Mach-O image"))];
                little = thinMagic === 0xcefaedfe || thinMagic === 0xcffaedfe;
                identity = {
                    cpuType: little ? embedded.readUInt32LE(4) : embedded.readUInt32BE(4),
                    cpuSubtype: little
                        ? embedded.readUInt32LE(8)
                        : embedded.readUInt32BE(8),
                };
                identityError = (0, machoContainer_js_1.validateFatSlice)(slice, size, tableEnd, identity);
                if (identityError !== null)
                    return [2 /*return*/, invalid(identityError)];
                ranges.push(slice);
                if (slice.cpuType === cpuTypes[target.architecture])
                    matches.push(slice);
                _b.label = 10;
            case 10:
                _i++;
                return [3 /*break*/, 8];
            case 11:
                ranges.sort(function (a, b) { return a.offset - b.offset; });
                for (index = 1; index < ranges.length; index++) {
                    previous = ranges[index - 1];
                    current = ranges[index];
                    if (previous !== undefined &&
                        current !== undefined &&
                        current.offset < previous.offset + previous.size)
                        return [2 /*return*/, invalid("FAT slices overlap")];
                }
                selected = selectHopperSlice(matches, target.architecture);
                if (selected === undefined)
                    return [2 /*return*/, invalid("FAT selection for ".concat(target.architecture, " is ").concat(matches.length === 0 ? "missing" : "ambiguous", "; extract the exact architecture into a thin image before opening it"))];
                return [2 /*return*/, (0, result_js_1.ok)({
                        method: wide ? "fat64_thin_slice" : "fat32_thin_slice",
                        architecture_count: count,
                        container_table_sha256: (0, node_crypto_1.createHash)("sha256")
                            .update(header)
                            .update(table)
                            .digest("hex"),
                        source_offset: selected.offset,
                        byte_length: selected.size,
                        cpu_type: selected.cpuType,
                        cpu_subtype: selected.cpuSubtype,
                    })];
            case 12:
                cause_2 = _b.sent();
                return [2 /*return*/, invalid("Cannot validate FAT image: ".concat(cause_2 instanceof Error ? cause_2.message : String(cause_2)))];
            case 13: return [4 /*yield*/, file.close()];
            case 14:
                _b.sent();
                return [7 /*endfinally*/];
            case 15: return [2 /*return*/];
        }
    });
}); };
exports.resolveHopperMachOImage = resolveHopperMachOImage;
/**
 * Plain arm64 (cpusubtype 0) and arm64e (cpusubtype 2) function-entry encodings
 * decode under Hopper's --aarch64; Apple's arm64e.x1 variant (cpusubtype 12)
 * does not, so it is selected only when it is the arm64 family's only candidate.
 * Every other ambiguity stays fail-closed.
 */
var selectHopperSlice = function (matches, architecture) {
    if (matches.length === 1)
        return matches[0];
    if (architecture !== "arm64")
        return undefined;
    var _loop_1 = function (cpuSubtype) {
        var preferred = matches.filter(function (slice) { return (0, machoCpuIdentity_js_1.machoCpuSubtypeBase)(slice.cpuSubtype) === cpuSubtype; });
        if (preferred.length === 1)
            return { value: preferred[0] };
        if (preferred.length > 1)
            return { value: undefined };
    };
    for (var _i = 0, _a = [0, 2]; _i < _a.length; _i++) {
        var cpuSubtype = _a[_i];
        var state_1 = _loop_1(cpuSubtype);
        if (typeof state_1 === "object")
            return state_1.value;
    }
    return undefined;
};
/** Copy a selected slice and verify the entire original source in the same pass. */
var prepareHopperMachOImage = function (sourcePath, sourceSha256, image, destination, signal) { return __awaiter(void 0, void 0, void 0, function () {
    var tableEntrySize, source, output, hash, tableHash, tableEnd, thinHeader, position, copied, _a, _b, _c, chunk, bytes, start, end, e_1_1, observed, header, magic, little, headerMatches, cause_3;
    var _d, e_1, _e, _f;
    return __generator(this, function (_g) {
        switch (_g.label) {
            case 0:
                if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                    return [2 /*return*/, (0, result_js_1.err)(new hopperErrors_js_1.HopperCancelledError())];
                tableEntrySize = image.method === "fat64_thin_slice" ? 32 : 20;
                _g.label = 1;
            case 1:
                _g.trys.push([1, 26, , 27]);
                return [4 /*yield*/, (0, promises_1.open)(sourcePath, "r")];
            case 2:
                source = _g.sent();
                _g.label = 3;
            case 3:
                _g.trys.push([3, , 23, 25]);
                return [4 /*yield*/, (0, promises_1.open)(destination, "wx", 384)];
            case 4:
                output = _g.sent();
                _g.label = 5;
            case 5:
                _g.trys.push([5, , 20, 22]);
                hash = (0, node_crypto_1.createHash)("sha256");
                tableHash = (0, node_crypto_1.createHash)("sha256");
                tableEnd = 8 + image.architecture_count * tableEntrySize;
                thinHeader = [];
                position = 0;
                copied = 0;
                _g.label = 6;
            case 6:
                _g.trys.push([6, 13, 14, 19]);
                _a = true, _b = __asyncValues(source.createReadStream({
                    autoClose: false,
                }));
                _g.label = 7;
            case 7: return [4 /*yield*/, _b.next()];
            case 8:
                if (!(_c = _g.sent(), _d = _c.done, !_d)) return [3 /*break*/, 12];
                _f = _c.value;
                _a = false;
                chunk = _f;
                if (signal === null || signal === void 0 ? void 0 : signal.aborted)
                    return [2 /*return*/, (0, result_js_1.err)(new hopperErrors_js_1.HopperCancelledError())];
                bytes = Buffer.from(chunk);
                hash.update(bytes);
                if (position < tableEnd)
                    tableHash.update(bytes.subarray(0, Math.min(bytes.length, tableEnd - position)));
                start = Math.max(0, image.source_offset - position);
                end = Math.min(bytes.length, image.source_offset + image.byte_length - position);
                if (!(end > start)) return [3 /*break*/, 10];
                if (copied < 12)
                    thinHeader.push(bytes.subarray(start, Math.min(end, start + 12 - copied)));
                return [4 /*yield*/, output.writeFile(bytes.subarray(start, end))];
            case 9:
                _g.sent();
                copied += end - start;
                _g.label = 10;
            case 10:
                position += bytes.length;
                _g.label = 11;
            case 11:
                _a = true;
                return [3 /*break*/, 7];
            case 12: return [3 /*break*/, 19];
            case 13:
                e_1_1 = _g.sent();
                e_1 = { error: e_1_1 };
                return [3 /*break*/, 19];
            case 14:
                _g.trys.push([14, , 17, 18]);
                if (!(!_a && !_d && (_e = _b.return))) return [3 /*break*/, 16];
                return [4 /*yield*/, _e.call(_b)];
            case 15:
                _g.sent();
                _g.label = 16;
            case 16: return [3 /*break*/, 18];
            case 17:
                if (e_1) throw e_1.error;
                return [7 /*endfinally*/];
            case 18: return [7 /*endfinally*/];
            case 19:
                observed = hash.digest("hex");
                header = Buffer.concat(thinHeader);
                magic = header.length === 12 ? header.readUInt32BE(0) : 0;
                little = magic === 0xcefaedfe || magic === 0xcffaedfe;
                headerMatches = header.length === 12 &&
                    [0xfeedface, 0xfeedfacf, 0xcefaedfe, 0xcffaedfe].includes(magic) &&
                    (little ? header.readUInt32LE(4) : header.readUInt32BE(4)) ===
                        image.cpu_type &&
                    (little ? header.readUInt32LE(8) : header.readUInt32BE(8)) ===
                        image.cpu_subtype;
                if (tableHash.digest("hex") !== image.container_table_sha256 ||
                    !headerMatches)
                    return [2 /*return*/, (0, result_js_1.err)(new hopperErrors_js_1.HopperStartError({
                            userMessage: "FAT source ".concat(sourcePath, " no longer agrees with its committed architecture table or selected Mach-O header. Open the stable source again."),
                        }))];
                if (observed !== sourceSha256 || copied !== image.byte_length)
                    return [2 /*return*/, (0, result_js_1.err)(new hopperErrors_js_1.HopperStartError({
                            userMessage: "FAT source ".concat(sourcePath, " changed before launch: expected SHA-256 ").concat(sourceSha256, ", observed ").concat(observed, "; copied ").concat(copied, " of ").concat(image.byte_length, " selected bytes. Open the stable source again."),
                        }))];
                return [2 /*return*/, (0, result_js_1.ok)(destination)];
            case 20: return [4 /*yield*/, output.close()];
            case 21:
                _g.sent();
                return [7 /*endfinally*/];
            case 22: return [3 /*break*/, 25];
            case 23: return [4 /*yield*/, source.close()];
            case 24:
                _g.sent();
                return [7 /*endfinally*/];
            case 25: return [3 /*break*/, 27];
            case 26:
                cause_3 = _g.sent();
                return [2 /*return*/, (signal === null || signal === void 0 ? void 0 : signal.aborted)
                        ? (0, result_js_1.err)(new hopperErrors_js_1.HopperCancelledError())
                        : (0, result_js_1.err)(new hopperErrors_js_1.HopperStartError({
                            cause: cause_3,
                            userMessage: "Cannot prepare the selected FAT image from ".concat(sourcePath, ": ").concat(cause_3 instanceof Error ? cause_3.message : String(cause_3)),
                        }))];
            case 27: return [2 /*return*/];
        }
    });
}); };
exports.prepareHopperMachOImage = prepareHopperMachOImage;
